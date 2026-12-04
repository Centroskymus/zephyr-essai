(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const eB="modulepreload",tB=function(e,t){return new URL(e,t).href},O3={},Dx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=tB(f,o),f in O3)return;O3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":eB,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},s0=[];function nB(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function oB(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function dr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&oB(i.target)?!1:e(i),priority:n};return s0.push(s),s0.sort((i,a)=>a.priority-i.priority),()=>{const i=s0.indexOf(s);i>=0&&s0.splice(i,1)}}let U3=!1;function rB(){U3||(U3=!0,document.addEventListener("keydown",e=>{for(const t of s0)if(!(t.section!==null&&!nB(t.section))&&t.handler(e)===!0)return},!0))}function Zo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function im(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Bl=null,y1=null;const cf=new Map;function Bx(e){Bl=e,cf.clear(),y1=e===null?null:Zo(im(`${e}:depart`))}function N3(){return Bl!==null}function Hi(e){if(Bl===null)return;const t=cf.get(e)??0;cf.set(e,t+1),y1=Zo(im(`${Bl}:${e}:${t}`))}function b1(e){if(Bl===null)return Math.random;const t=cf.get(e)??0;return cf.set(e,t+1),Zo(im(`${Bl}:${e}:${t}`))}function qe(){return y1?y1():Math.random()}const v8="zephyr:",M8=new Map;function yu(e){try{return localStorage.getItem(v8+e)}catch{return M8.get(e)??null}}function bu(e,t){try{localStorage.setItem(v8+e,t)}catch{M8.set(e,t)}}function S0(e){const t=yu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function k2(e,t){const n=Math.max(0,Math.floor(t));return n<=S0(e)?!1:(bu(`best:${e}`,String(n)),!0)}function w8(e){const t=yu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function sB(){return w8("reussis")}function iB(e){bu("reussis",JSON.stringify(e))}function aB(){return yu("reussis")!==null}function cB(){return w8("bandes")}function lB(e){const t=yu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function uB(e,t){bu(`vus:${e}`,JSON.stringify(t))}function fB(){const e=yu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function dB(e){bu("carnet",JSON.stringify(e))}function hB(){const e=yu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function Q3(e){bu("jour",JSON.stringify(e))}function pB(e){bu("modeTube",e)}const Rl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function id(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const mB=.2,Nt=3;function A8(e,t){const n=Math.max(0,Nt-Math.max(0,Math.floor(t)));return Math.round(e*n/Nt)}const Yi=Nt;function fc(e,t=Yi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function dc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Ms(e){return e.length>=Yi}function xu(e){return Ms(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Fu=null;const $g=new Set;function L2(e,t=null){if(de.active)for(const n of $g)n({signal:e,cible:t})}const Vc=new Map;function j3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Rl.includes(n)||o-t<1||Vc.set(n,id(o-t))}aB()?j3(sB(),0):j3(cB(),1);function G3(){iB(Object.fromEntries(Vc))}let E2=!1;const X={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Vc.get(e)??0},jour(e){E2=e},get duJour(){return E2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Nt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Fu?.verdict(e),L2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Nt,de.erreurs+Math.max(1,Math.floor(n))),Fu?.entame(de.erreurs)),L2(e,t)},ecouter(e){return $g.add(e),()=>$g.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!E2&&de.level>(Vc.get(de.game)??0)&&(Vc.set(de.game,de.level),G3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Vc.clear(),G3()},setPresenter(e){Fu=e},showDiamonds(e){de.active&&Fu?.diamonds(e)},showTime(e){if(!de.active)return;Fu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=mB;t!==de.chronoBas&&(de.chronoBas=t,L2(t?"chrono-bas":"chrono-repris"))}},C8=["pixele","carte"],gB=5,Ig=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),qg=()=>Array.from({length:gB},Ig),Xr=new Map,Jc=new Map,da={pixele:[],carte:[]};let ds=null,ui={n:0,nuls:0},oa=null;function Hn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function z3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function yB(e){if(!Array.isArray(e))return Ig();const t=Hn(e[0]);if(t===0)return Ig();const n=Hn(e[2]),o=n>0?z3(e[3]):0;return{joues:t,gagnes:Math.min(t,Hn(e[1])),n,somme:o,meilleur:n>0?Math.min(z3(e[4]),o/n):0}}function bB(){const e=fB(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Rl.includes(i)||!Array.isArray(a))continue;const c=Hn(a[0]);c!==0&&Xr.set(i,{ramassees:c,gagnees:Math.min(c,Hn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Rl.includes(i)||!Array.isArray(a))continue;const c=qg().map((l,f)=>yB(a[f]));c.some(l=>l.joues>0)&&Jc.set(i,c)}const o=e.vol;Array.isArray(o)&&(ds={duree:Hn(o[0]),score:Hn(o[1]),distance:Hn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Hn(r[0]);ui={n:i,nuls:Math.min(i,Hn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of C8){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");da[i]=[...new Set(c)].slice(-600)}}bB();function Ac(){dB({reliques:Object.fromEntries([...Xr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Jc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...ds?{vol:[ds.duree,ds.score,ds.distance]}:{},...ui.n>0?{vols:[ui.n,ui.nuls]}:{},reconnus:da})}const At={ramasser(e,t=1){const n=Xr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Xr.set(e,n);let o=null;if(!X.duJour){const r=Jc.get(e)??qg();Jc.set(e,r),o=r[id(t)-1]??null,o&&o.joues++}oa={jeu:e,cumul:o},Ac()},clore(e){const t=oa;if(oa=null,!t||!e)return;const n=Xr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Ac()},mesurer(e,t){const n=oa?.jeu===e?oa.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Ac())},reconnaitre(e,t){oa?.jeu!==e||da[e].includes(t)||(da[e]=[...da[e],t].slice(-600),Ac())},compte(e){return Xr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Jc.get(e)??qg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Xr.get(e)?.ramassees??0)>0},noterVol(e){ds={duree:Hn(e.duree),score:Hn(e.score),distance:Hn(e.distance)},ui.n++,ds.score===0&&ui.nuls++,Ac()},get vols(){return{...ui}},get dernierVol(){return ds},get ramassees(){let e=0;for(const t of Xr.values())e+=t.ramassees;return e},reconnus(e){return da[e]},oublier(){Xr.clear(),Jc.clear(),ds=null,ui={n:0,nuls:0};for(const e of C8)da[e]=[];oa=null,Ac()}};function L(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function sr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function ao(e,t=document){return Array.from(t.querySelectorAll(e))}function Ga(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Rx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function V3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function xB(e){return im(`zephyr:${e}`)}function J3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function S2(e){const t=hB();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:J3(t.meilleur),essais:J3(t.essais)}}let Wr=null;const wi={get actif(){return Wr!==null},armer(e=new Date){Wr=V3(e)},quitter(){Wr=null},commencer(){if(Wr===null)return null;const e=S2(Wr);return Q3({...e,essais:e.essais+1}),xB(Wr)},finir(e){if(Wr===null)return!1;const t=S2(Wr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(Q3({...t,meilleur:n}),!0)},resultat(e=new Date){return S2(Wr??V3(e))}},vB=.5;function MB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*vB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function wB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function x1(e,t,n,o=qe){const r=lB(e),s=MB(t,n,N3()?W3(e):r,o);return N3()&&W3(e).push(n(s)),uB(e,wB(r,n(s))),s}const _g=new Map;function W3(e){let t=_g.get(e);return t||_g.set(e,t=[]),t}function AB(){_g.clear()}const CB=520,kB=460;function Fx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||CB,d=e.clientHeight||kB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let k8=null;function zae(e){k8=e}function L8(){return k8}const co=60,Wc=1e3/co,H3=5,LB=600,Y3=.01,EB=1e-6;function SB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function PB(e){const t=SB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=Wc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<Y3*i)return Wc/i;const a=r/Wc,c=Math.round(a);return c>=2&&Math.abs(a-c)<Y3*c?Wc*c:r}function Xi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=LB;)s-=r.shift();const h=PB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Wc+EB);g>H3?(g=H3,o=0):o=Math.max(0,o-g*Wc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function TB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const Og=new Set;let X3=!1;function K3(){for(const e of Og)e()}function $x(e){return Og.add(e),DB(),()=>Og.delete(e)}function DB(){X3||(X3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&K3()}),window.addEventListener("blur",K3))}const Re=7,Bt=4,ye=36,un=0,Ai=3,E8=.7,lf={largeur:655,hauteur:323,min:.85,max:1.5},Ma={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Ix={reaction:12,allure:.8},Ug={garde:40},ot={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},v1={attente:300,descente:800,lecture:700},at={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},S8=58,qx=460,fn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},Z3={pas:30,devant:40},e5=.35,BB=1.6,RB=6,Rh=70,FB=55,$B=1.4,Zd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},P8=6,Mn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Kt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},ra={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},te={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},Ng=5,IB=1500,qB=2400,_B=1e3,OB=1300,UB=1.2,NB=.82,QB=1200,T8=1200,jB=60,GB=60,zB=8,VB=80,mn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},D8=26,M1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],B8={devant:.55,teinte:.87},Xe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},yt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},R8="500",JB=46,WB=.78,F8="0.022em",W="#16160F",He="#FBFBF9",HB="#0F6435",_x="#962F11",YB="#006467",qi="#9468BF",_i="#12649A",vu="#008A8E",za="#44A766",Va="#BB8D0C",am=1.9,jr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Sr={...jr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Mu="#AF484D",Ci={large:.9,encre:.25,opacite:.6},cm={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},t5=14.4,XB=240,KB=2700,Qg={jusqua:25,ecart:.15,voisins:2},ZB=25,ln={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},xr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},w1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},to={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},fi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},De={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},P2={bouffees:3,ecart:6},et={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Ox=22,Kn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},nt="#9A9A90",Ux=360,P0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},eR=1800,tR=2700,zt={dur:Ux,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},tt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ee={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ut={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},oo={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},nR={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},oR={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ft={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Cn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Vt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},$t={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},vn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},gs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},oe={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},gt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},$8={a:360,garde:40},Et={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},n5={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:n5,cadre:{debut:n5.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Fl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ws={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},rR={irregulier:.45,lent:1.6},je={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},T0={bouchee:.35,pouls:.012,poulsMax:1.2},Io={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ne={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ue={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},qr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Fh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ct={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:qr.reforme*qr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},q={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},rn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},sR=42,Eo={evenements:3,pentes:.4,douceur:11,droit:sR,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},bo={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Gr={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,souffle:70,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},As={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},I8={fondu:.4,etiquette:{vient:.25,part:.6,roule:{de:.4,duree:.5}}},ze={cartes:{rentrent:.45,efface:.55,marques:.3},carte:{de:.35,en:.5},tour:{de:.25,en:.5},balle:{de:.8,eclat:{avant:.05,haut:.03,apres:.6}},verre:{de:.9,en:1.2},lignes:{de:.9,entre:.2,vol:.9,long:.4,prend:.6},joints:{etale:.6,vol:.9},fond:.35},dn={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,halo:1.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3,etoiles:{pas:5,arrivee:.9,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4},trait:{de:.95,en:.35},fond:{de:.75,en:.55},eclat:{de:1.3,haut:1.38,en:2.8,halo:12,rais:14,force:.55}}}},se={prime:240,parait:1.3,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Be={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function ad(e,t=qe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Xt(e){return ad(e.slice())}function iR(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[qe()*e.length|0]}function qo(e,t){return e+(qe()*(t-e+1)|0)}function ro(e,t){return e+qe()*(t-e)}const aR=Math.PI*2,q8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],A1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function _8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function O8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return _8();const o=A1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function U8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function cR(e){const t=A1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=A1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=q8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function lm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function um(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=q8(r,s);return[i[0]/q.boule,i[1]/q.boule,i[2]/q.boule]}function jg(e,t,n,o=0){U8(O8(t,n),e,e),o%60===0&&cR(e)}function lR(e,t,n){const o=new Float64Array(9);return U8(O8(t,-n),e,o),o}function o5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const T2=(()=>{const e=rn.couture.forme,t=1-e,n=[];for(let o=0;o<rn.points;o++){const r=o/rn.points*aR;n.push(A1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function uR(e){return e<.25?0:e<.55?1:2}function fR(e,t){const n=[[],[],[]],o=T2.length;let r=o5(e,T2[o-1]);for(let s=0;s<o;s++){const i=o5(e,T2[s]);i[2]>0&&r[2]>0&&n[uR(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function K(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const hl=dn,Ja=hl.depart.etoiles,cd=1/60,N8=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Q8(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function dR(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function Nx(e,t){return Math.max(0,Math.ceil((t-hl.avant-e.s0)/(e.v0*cd)-1e-9))}function j8(e){return dR(e,e.pas*cd).s-q.profondeur}function Qx(e,t=!1){if(e<0)return{verre:1};const n=e*cd,{verre:o,efface:r}=hl.depart;if(t)return{verre:1-N8((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function fm(e){return Math.round(e.fin*997)+31*e.iVrai}const r5=Ja.allume+Ja.joints.etale;function D0(e,t){const n=K(12,e,21,t);let o=0;for(let r=0;r<q.paroi.lignes.n;r++){if(r===e)continue;const s=K(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(r5,r5+Ja.entre*(o+(K(12,e,22,t)-.5)*.6))}function hR(e,t,n,o,r=!1){return r?Qx(t,!0).verre:e<0?1:1-N8((e*cd-D0(n,o))/Ja.defait)}const G8=Math.max(hl.depart.efface.de+hl.depart.efface.en,hl.depart.verre);function pR(e,t){const n=Math.max(0,Math.min(1,(t-e)*q.longueur/q.loin));return Ja.allume+Ja.joints.etale*(1-n)}function z8(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*cd>=pR(n,t)||o<Ja.joints.pres?"parti":"la"}const s5=1,i5=5;function ns(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const mR=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],gR=(e,t)=>(e%t+t)%t;function yR(e,t,n,o){const r=t.length,s=[],i=[],a=(c,l)=>{const f=c<0?n:c>0?o:t;return!!f&&f[gR(l,r)]===1};for(let c=0;c<r;c++)t[c]===1&&mR.forEach(([l,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+l+(d-l)*M,b=M=>f+(h-f)*M;for(let M=0;M<s5;M++){const x=(M+.25+.5*ns(e,c,g,M))/s5,A=.06+.05*ns(e,c,g,M+7),w=.12+.2*ns(e,c,g,M+3),C=y(x)+(c+.5-y(x))*w*2,E=b(x)+(.5-b(x))*w*2;s.push(y(x-A),b(x-A),C,E,y(x+A),b(x+A))}for(let M=0;M<i5;M++){const x=(M+ns(e,c,g+30,M))/i5,A=y(x),w=b(x),C=c+.5-A,E=.5-w,k=Math.hypot(C,E)||1,P=(ns(e,c,g+40,M)-.5)*1.1,T=Math.cos(P),S=Math.sin(P),R=(C*T-E*S)/k,F=(C*S+E*T)/k,I=.06+.12*ns(e,c,g+50,M);i.push(A,w,A+R*I,w+F*I);for(const $ of[.4,.7]){const B=A+R*I*$,O=w+F*I*$;for(const U of[-.7,.7]){const J=Math.cos(U),V=Math.sin(U);i.push(B,O,B+(R*J-F*V)*I*.35,O+(R*V+F*J)*I*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const jx=Math.PI/2,Gx=Math.PI/4,V8=e=>Eo.douceur*Math.abs(e)/jx;function bR(e){return e.k==="g"?V8(e.a):e.a>0?bo.bosseLong:bo.plongeLong}function J8(e){return(e.a>0?bo.bosse+bo.fond:-8)*Math.PI/180}const eh=12;function W8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*se.droit/Eo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=V8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=se.relief,a=(t?i.long:bR(s))/eh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:J8(s);for(let l=0;l<eh;l++){const f=c*(Math.sin(Math.PI*(l+1)/eh)-Math.sin(Math.PI*l/eh));n.push({len:a,dth:0,dps:f/a})}}}return n}function xR(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:l,dth:f,dps:d}of W8(e,o)){const h=Math.max(1,Math.ceil(l/t)),p=l/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function zx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return xR(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function H8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const vR=()=>[Gx,jx];function Y8(e){const t=vR();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function X8(e){const t={k:"p",a:e()<bo.bosses?1:-1};return t.a=J8(t),t}const K8=e=>e()<Eo.pentes?X8(e):Y8(e);function MR(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function a5(e,t,n){const o=t?.evenements??Eo.evenements,r=i=>t&&i>0?t.droit:Eo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(K8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=X8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=Y8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!H8(zx(s,.5,!0)))return s}return MR(s),s}const Gg=e=>e.k==="g"?`g${Math.round(e.a/Gx)}`:e.a>0?"m":"d";function c5(e){return e.v.map(Gg).join(",")}const $u=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),$h=(e,t)=>e[Math.floor(t()*e.length)];function D2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function l5(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const u5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function wR(e,t,n){switch(e){case"miroir":{const o=$u(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>Gg(t.v[s])!==Gg(t.v[s+1]));if(!o.length)return null;const r=$h(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(D2(t,Math.floor(n()*t.v.length)),t);case"plus":return l5(t,Math.floor(n()*(t.v.length+1)),K8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=$u(t,"g");if(!o.length)return null;const r=t.v[$h(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Gx:jx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=$u(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=$u(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())D2(t,r);return t}case"deplacee":{const o=$u(t,"p");if(!o.length||t.v.length<2)return null;const r=$h(o,n),s=t.v[r];D2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return l5(t,i,s),t}}}const AR=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function CR(e,t){const n=new Set([c5(e)]),o=[],r=ad([...u5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:$h(u5,t),a=wR(i,AR(e),t);if(!a)continue;const c=c5(a);n.has(c)||H8(zx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const th=.05;function kR(e){const t=W8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/th)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*th<=a+f;i++){const p=Math.max(0,i*th-a);r[i]=c+d*p,s[i]=l+h*p}a+=f,c+=d*f,l+=h*f}for(;i<o;i++)r[i]=c,s[i]=l;return{caps:r,pentes:s,ds:th,longueur:n}}function Z8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function zg(e,t){return Z8(e.caps,e.ds,t)}function C1(e,t){return Z8(e.pentes,e.ds,t)}const eC=Math.PI/180,B2=.05;function LR(e,t){return C1(e,t)-bo.fond*eC}function ER(e,t){const n=q.vitesse,o=bo.allureFond*n,r=bo.gravite*Math.sin(bo.fond*eC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=bo.plancher*n,a=bo.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function SR(e,t,n){const o=t-q.profondeur,r=Math.max(2,Math.ceil(o/B2)+2),s=new Float64Array(r);let i=0,a=q.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+ER(a,LR(e,f+q.profondeur-q.entree))*n);for(;c+1<r&&(c+1)*B2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:B2,pas:l}}function $l(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const _=1/60,k1=Math.PI*2,ys=(e,t)=>(e%t+t)%t,dm=(e,t,n)=>Math.max(t,Math.min(n,e));function PR(e=q.vitesse){const t=e/q.longueur;return q.rotation*q.cases/t*q.marge}function f5(e,t=!1,n=0,o=null){const r=o?a5(e,Eo.retenir,o):a5(e),s=CR(r,e).map(h=>h.chemin),i=ad([r,...s],e),a=kR(r),c=q.entree+a.longueur,l=SR(a,c,_);let f=q.sansTrou;for(let h=Math.round(n/_);h>0;h--)f+=$l(l,f-q.sansTrou)*_;const d={avance:0,vitesse:q.vitesse,tour:0,vitesseTour:0,roulis:0,balle:_8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(tC(d)),ld(d),d}function Pr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Cc(e,t,n){const o=Pr(e,t);return!!o&&o.trous[ys(Math.floor(n),q.cases)]===1}function tC(e){return ys(-Math.PI/2+e.roulis-e.tour,k1)/(k1/q.cases)}function nC(e){return(e.avance+q.profondeur)/q.longueur}function oC(e){return e.avance+q.profondeur-q.entree}function TR(e,t){const n=q.densite,o=FR(n),r=RR(n),s=qR(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<q.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<q.parts.epars+q.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=d5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max(q.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:d5(e,l)*f});const d=BR(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const DR=.7;function BR(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function RR(e){return(.08+.22*e)*q.epars}function FR(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function $R(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||IR(n))return;const o=q.cases,r=Math.floor(o/2),s=1+q.ecart,i=Math.round(e.sure),a=ys(i-t+r,o)-r,c=ys(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function d5(e,t){const n=e.ouvertes[0],o=q.cases,r=Math.floor(o/2),s=n?ys(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function IR(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function qR(e){return dm(Math.round(1.6-1.2*(e-.5)),0,3)}function _R(e,t){const n=q.cases,o=new Uint8Array(n),r=t*q.longueur;if(e.sansTrous||r<Math.max(q.entree,e.sansTrou)||r>e.fin-Eo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=$l(e.allure,r-q.profondeur),i=PR(s);e.motifs.length||TR(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<q.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=q.immobile-q.prevenance&&$R(e,l.c);const f=a.motif.type==="epars"?i*DR:i;if(e.sure+=dm(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ys(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=q.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ys(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ys(c+b,n);e.ouvertes.some(x=>x.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=q.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function rC(e,t){const n=Pr(e,t);n&&(n.givre=yR(t,n.trous,Pr(e,t-1)?.trous??null,Pr(e,t+1)?.trous??null))}function ld(e){const t=q.longueur;for(;e.suivante*t<e.avance+q.loin+t;)e.rangees.push(_R(e,e.suivante)),e.suivante++,rC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+q.proche;)e.rangees.shift(),e.base++}function OR(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),hm(t,e.avance)}function Vx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function hm(e,t){t>e.avance&&(e.avance=t,ld(e))}function UR(e,t=q.roulis){return Math.max(-.5,Math.min(q.roulisMax,e*t))}const vr=1-q.boule,NR=Math.round(qr.duree/_),QR=e=>{const t=dm(e,0,1);return t*t*(3-2*t)};function jR(e,t){const n=-Math.PI/2+t*_;e.elan={x:vr*Math.cos(n),y:vr*Math.sin(n),vx:t*vr*Math.sin(n),vy:-t*vr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function Vg(e){const t=qr,n=QR((e.pas*_-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-vr-e.y)*n}}function GR(e,t){const n=qr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<vr)return;const r=e.x/o,s=e.y/o;e.x=r*vr,e.y=s*vr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const zR=.03;function VR(e,t){const n=Vg(t),o=Math.max(1,Math.round(_/qr.pas));for(let i=0;i<o;i++)GR(t,_/o);t.pas++;const r=Vg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ys(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,k1)-Math.PI,s>vr-zR){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/_;t.w=um(e.vitesse,-i,e.roulis)}t.pas>=NR&&(e.elan=null,e.roulis=0)}function JR(e){if(!e.elan)return vr;const t=Vg(e.elan);return Math.hypot(t.x,t.y)}function Jx(e){return e.elan?e.elan.w:um(e.vitesse,e.vitesseTour,e.roulis)}function WR(e,t){t.pas++,e.avance=Math.max(e.avance,j8(t)),ld(e),e.vitesse=t.v0;const n=1-Math.exp(-_/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*_,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,jg(e.balle,um(t.v0,e.vitesseTour,e.roulis),_,e.age),e.sortie=Math.max(-1,t.pas-1-Nx(t,e.fin)),e.eclat<0?sC(e):e.eclat++}function sC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+q.loin)/q.longueur)}function HR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-dn.avant-q.profondeur;const o=Math.round(t/_);for(let r=0;r<o;r++)n-=$l(e.allure,n)*_;Vx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/q.vitesse/_)),hm(e,n),e.vitesse=$l(e.allure,e.avance)}function YR(e){if(e.sortie>=0)return;const t=Math.max(e.fin-dn.avant,e.avance+q.profondeur);e.arret??=Q8(t,$l(e.allure,t-q.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,j8(e.arret)),ld(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(dn.etoilesAvant/_))}const h5=Math.ceil(q.grace*q.vitesse*bo.plafond*_/q.longueur)+2;function XR(e,t){for(let n=t-1;n<=t+h5;n++)Pr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+h5+1;n++)rC(e,n)}function KR(e,t){const n=dm(t,-1,1);if(e.age++,e.arret){WR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?As.arret:As.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-_/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=$l(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*_,ld(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+q.profondeur+e.vitesse*dn.etoilesAvant>=e.fin-dn.avant&&sC(e),!e.elan&&(e.eclat>=0&&e.eclat*_>=dn.envol||e.avance+q.profondeur>=e.fin-dn.avant)){e.arret=Q8(e.avance+q.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*q.rotation*k1,i=1-Math.exp(-_/q.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*_,r?(jg(e.balle,r.w,_,e.age),VR(e,r)):(e.roulis+=(UR(e.vitesseTour)-e.roulis)*(1-Math.exp(-_/.15)),jg(e.balle,um(e.vitesse,e.vitesseTour,e.roulis),_,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=nC(e),c=Math.floor(a),l=a-c,f=tC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=q.peur;y++)if(Cc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-_/.12)),e.elan)return;if(e.chute>=0){++e.chute>=q.chute&&(XR(e,c),e.chute=-1,e.grace=q.grace);return}if(e.grace>0||!Cc(e,c,d))return;const m=q.tolerance;h<m&&!Cc(e,c,d-1)||h>1-m&&!Cc(e,c,d+1)||l<m&&!Cc(e,c-1,d)||l>1-m&&!Cc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=q.eclair,e.grace=q.graceImmortel):e.chute=0)}function Wx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:L1(Ne.fils.bleue),rouge:L1(Ne.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function L1(e){return Math.round(e*oe.montee/_)}const E1=L1(1)-1;function iC(e){return Math.min(E1,L1(e))}function ZR(e){const t=Ne.eclats,n=[];for(let o=0;o<t.n;o++)n.push(iC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function eF(e,t,n,o,r){const s=Ne.bandeau,i=[],a=c=>{i.push({c,t:iC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function aC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const tF=["tn","dl","sv"];function Hx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function S1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-$8.garde*co}function Yx(e){return Hx(e)||S1(e)}function nF(e,t){const n=tF.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function oF(e,t=!1){const[n,o]=t?[Zd.premierMin,Zd.premierMax]:[Zd.ecartMin,Zd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function ud(e,t,n=qe){Hi("evenement");const o=nF(t,n),r=oF(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const fd="(hover: none) and (pointer: coarse)";let R2=null;function wu(){return R2===null&&(R2=typeof matchMedia=="function"&&matchMedia(fd).matches),R2}function Jg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(lf.max,Math.max(lf.min,n)):1}function cC(e){return wu()?E8*Jg(e,lf.largeur):1}function rF(e,t){return wu()?E8*Jg(e,lf.largeur)*Jg(t,lf.hauteur):1}function sF(){return wu()?OB:_B}function iF(e){return wu()?1+2*e/Ai:1}const vo=3,Xx=4,u=lC();function lC(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:vo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:QB,motesRejetees:[],ondes:[],braise:null,braiseTimer:IB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:$8.a*co,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Wx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return ud(e,null),e}function pm(){u.birdX=u.width/3,u.birdY=u.height*.5}function aF(){const{width:e,height:t}=u;Object.assign(u,lC()),u.width=e,u.height=t,pm(),u.currentSpeed=u.targetSpeed=2.4*cC(e)}function z(e,t,n){return e<t?t:e>n?n:e}function P1(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function Wg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function Kx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Zx(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function uC(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Da(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function $s(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,un,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-un]}),s}function dd(e,t){return $s(e,t).map(n=>n.rect)}function fC(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const dC={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function uf(){return u.flightFrames/co}function hC(e){return u.flightFrames>=dC[e]*co}const T1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Vae=Math.max(...Object.values(dC),...T1.paliers.map(e=>e.a+T1.montee))*co;function cF(e){let t=1;for(const n of T1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/T1.montee);t+=(n.vitesse-t)*o}return t}const Ro=e=>e*Math.PI/180,Hg=[[Ro(-60),0,Ro(60)],[0,Ro(120),Ro(240)],[Ro(90),Ro(180),Ro(270)],[0,Ro(75),Ro(165)],[0,Ro(100),Ro(195)]],lF=Math.PI*(3-Math.sqrt(5)),uF=7,p5=4;function D1(e){const t=u.fuseTurn++,n=Hg[t%Hg.length],o=t%uF*lF,r=hC(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%p5===p5-1}}function Yg(e){return e.dirs??Hg[0]}function fF(e,t){const n=t-e;return Math.abs(n)<P0.seuil?t:e+n*(n<0?P0.entree:P0.sortie)}function m5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const dF=1.4;function hF(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-dF*Math.max(-1,Math.min(1,n)),ouv:Math.min(m5(e%197),m5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function pF(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const mm=.4;function g5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function mF(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(Ng-2));return fi.premier+(fi.plafond-fi.premier)*t}function y5(e,t,n){const o=mF(n),r=o>=e?fi.montee:fi.retour;return(e+(o-e)*(r<=0?1:g5(t/r)))*(1-g5((t-fi.tenue)/fi.effacement))}function gF(){return u.mult!==u.traineeMult?(u.traineeDe=y5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,y5(u.traineeDe,u.traineeAge,u.traineeMult)}const pC=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),yF=pC(nt),bF=pC(qi);function xF(e){return e<=0?nt:`rgb(${ev(e).join(",")})`}function ev(e){const t=Math.max(0,Math.min(1,e));return yF.map((n,o)=>Math.round(n+((bF[o]??n)-n)*t))}function mC(e,t){return`rgba(${ev(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function gC(e,t){return e*(1+(fi.encre/mm-1)*Math.max(0,Math.min(1,t)))}function vF(e=0){return[-11,.75*e]}const MF={haut:[-3,-10],bas:[-3,10]};function gm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function wF(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function hd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function AF(e){e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const yC=800,CF=1.3,kF=8,LF=46,bC=54,xC=36;function b5(e){const t=z(e,0,1);return t*t*(3-2*t)}function F2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function EF(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=te.dur-u.bouT-te.ondeImplo,t=b5(e/te.vitIn),n=b5((u.bouT-(te.endWin-te.vitOut))/te.vitOut);return 1+(te.vit-1)*t*n}function tv(e,t){u.bouChocs.push({an:e,t:0,f:z(t,0,1)}),u.bouChocs.length>kF&&u.bouChocs.shift()}function SF(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=F2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=F2(e,i+l),h=F2(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function B0(e,t,n,o,r,s,i){u.bouParts.length>=yC||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function ff(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);B0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;B0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;B0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function x5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;B0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function PF(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=te.r*(1+Math.random()*.15);B0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function vC(){return te.dur-u.bouT}function MC(){const e=vC(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function nv(){const e=vC(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return te.penteMin+(te.penteMax-te.penteMin)*z(.5+.5*t,0,1)}function TF(){if(u.bouOnde>=0&&u.bouOnde<te.ondeImplo)return;const e=MC(),t=z((u.bouVit-1)/(te.vit-1),0,1),n=te.pluie*CF*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=nv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=yC)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function DF(){const e=u.currentSpeed*u.slowMul,t=nv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function ov(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=te.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:te.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:bC})}}function BF(){return u.bouTroph.filter(e=>!e.lache)}function rv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=bC}}function RF(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function FF(){const e=EF();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(PF(),TF()),DF(),RF();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<LF);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>te.ondeImplo+te.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>xC&&(u.bouPop=-1)}function $F(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const IF=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Il=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ki(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const sv=e=>Math.max(0,Math.min(1,e)),B1=(e,t)=>(e%t+t)%t,R1=[228,233,246],qF=[174,185,224],_F=[185,166,204],Cs=375,OF=[.05,.15],Xg={retard:30,duree:300},Wa={alea:Zo($t.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function UF(e){return ki((e-.3)/.6)}function pd(){return Wa.presence*$t.charge}function NF(e,t){return e<0?0:e<t.monte?ki((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Ih(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*NF(e.age-o.d,o));return n}function ym(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function v5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),ym(e)}function QF(e,t){const n=Cs*.27,o=Cs*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function jF(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Cs*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=QF(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*$t.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return ym(s)}function GF(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Cs*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return ym(o)}function zF(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*$t.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return ym({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Cs*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function VF(e,t,n,o=!1){const r=Wa;r.presence=UF(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Xg.retard+Xg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<$t.lointains/3600*s){const d=GF(i,t,n);r.eclairs.push(a?v5(d):d)}if(!o&&r.calme>$t.ecart&&l<$t.eclairs/3600*s*s*1.6){const d=jF(i,t,f<$t.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(v5(d));else{r.eclairs.push(d);const h=Math.round($t.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(zF(i,d,t))}}}function JF(){let e=0;for(const t of Wa.traits){const n=(t-Xg.retard)/60;n>0&&(e+=.6*ki(n/.8)*(1-ki((n-1.5)/3.5)))}return $t.pluie*(.8*Wa.presence+Math.min(1,e))}function WF(){return Wa.eclairs.length>0}function HF(e,t){const n=[];if(e<=0)return n;for(const o of Wa.eclairs){const r=Ih(o)*$t.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ki(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function YF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const iv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function XF(e){return 1-iv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Hc=3;function KF(e,t,n){const o=Zo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Cs/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=sv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=B1(h,r),x=B1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function $2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([KF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return sv((l/i-.5)*2.4+.5)}}function ZF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Cs*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ki(a)*Math.min(1,.45+.75*r),l=1-ki((i-o)/120),f=ki(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function e$(e){return{corps:$2(e.graine,e.periode,260,5),detail:$2(e.graine+7,e.periode,70,4),bord:$2(e.graine+13,e.periode,340,3)}}let nh=null,M5=!1;function t$(){if(nh||M5)return nh;const e=[];for(const t of iv){const n=Math.ceil(Cs*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Hc),r=Math.ceil(n/Hc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return M5=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=e$(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=ZF(t,f,h*Hc,d*Hc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return nh=e,nh}let kc=null;function wC(e,t){if(kc&&kc.W===e&&kc.H===t)return kc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Hc),a.height=Math.ceil(t/Hc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(kc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},kc)}function AC(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function CC(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let w5=[];function n$(e,t,n){const o=Il(n),r=w5[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),LC(i,t.width,t.height,n),w5[e]={cle:o,toile:s},s):null}let A5=null,Iu=null,oh=0;const o$=.5/255;function Kg(e,t,n,o,r,s){if(!o.length)return;const i=wC(t,n);if(i){if(A5!==o){A5=o,Iu=null,oh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?_F:qF;oh=Math.min(1,oh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Iu=AC(Iu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,Il(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Iu&&oh*s>=o$&&CC(e,i.c,t,n,Iu,s)}}function r$(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),kC(e,t,n,o,r,s,i,a)}function kC(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-B1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function LC(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Il(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function s$(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=t$(),l=wC(t,n);if(!c||!l)return;const f=n/Cs,d=-(1-Wa.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=AC(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const E=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),iv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=n$(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-B1(A,x);E<t;E+=x)e.drawImage(w,E,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,kC(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),r$(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),LC(C,l.b.width,l.b.height,R1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&CC(e,l.d,t,n,h)}function i$(e){const t=Ih(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Ih(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Ih(e,n=>!!n.premier)+3*t),avance:e.age<0?sv((e.age+5)/5):1}}const EC=[[9,.05],[4,.13],[1.5,.9]];function SC(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of EC)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Il(r,0)),d.addColorStop(1,Il(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let C5=new WeakMap;function k5(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=EC[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),SC(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function PC(e,t,n,o,r,s,i){const a=Math.min(1,$t.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=i$(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?IF(R1,r,.25):R1;if(e.save(),e.translate(f.x-(s-f.defile0)*OF[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;SC(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${Il(y)}|${b}|${g}`;let x=C5.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:k5(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:k5(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},C5.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const F1={actif:!1};function TC(){return F1.actif&&u.lives<=1}const qu=.17,I2=.43,Gs=.83,R0=e=>Math.max(0,Math.min(1,e)),Mt=e=>{const t=R0(e);return t*t*(3-2*t)},L5=e=>{const t=R0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function a$(e){const t=Mt(e/qu),n=R0((e-qu)/(Gs-qu)),o=.8*Mt((e-qu)/(I2-qu))+.2*Mt((e-Gs)/((1-Gs)*.7)),r=1-Mt((e-Gs)/((1-Gs)*.6)),s=R0((e-I2)/(Gs-I2)),i=R0((e-Gs)/(1-Gs)),c=-.3*t*(1-L5(n*3))+3*Math.PI*L5(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function av(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function c$(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*Mt(r);e.save(),e.strokeStyle=nt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=xr,_o=26,Yt=_o,hs=j.detache+j.elan,Yc=j.hisse+j.coups*j.coup,Oi=Yc+j.pose,DC=Oi+j.formation,ir=DC+j.tient,BC=ir+j.retrait,pl=BC,ha=pl+j.fane,di={mue:Oi,mueFin:DC,lache:ir,retraitFin:BC,vol:ir+j.reprise,feuille:ha,fin:ha+j.feuille},l$=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function u$(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function RC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-Mt((n-.5)/.5),u:n}}const f$=e=>Mt((e-Oi)/j.efface);function d$(e){return e<ir||e>=di.vol?0:-3*Math.sin(Math.PI*(e-ir)/j.reprise)}function E5(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Yt),qy:new Float32Array(Yt),qxAvant:new Float32Array(Yt),qyAvant:new Float32Array(Yt),nee:!1,chute:null,glisse:0}}function FC(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function h$(e,t,n,o){const{poids:r,bas0:s,haut:i}=FC(e.e,o),a=r/j.raideur,c=C=>{const E=l$[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=Yc){const C=t>=pl?i+j.descend*Mt((t-pl)/j.fane):i;return{x:n/3,y:C,k:j.raideur,ecrase:0,effort:0}}const l=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-l*j.coup)/j.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<j.coups?j.cede*e.e:0,m=d.y+p(l),g=j.creux*e.e,y=h.y-j.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=Mt(f/.2),b=m+g*A,M=d.x,x=j.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-Mt(C/.3);const E=Mt(C);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,x=j.raideur*1.5}else b=y+(h.y+p(l+1)-y)*Mt((f-.74)/.26),M=h.x,x=j.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function p$(e,t,n,o){const{L:r,poids:s}=FC(e.e,n),i=t>=j.accroche&&t<ir;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<Oi){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(b*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function m$(e,t){return e<j.arret?t*Mt((e-hs)/(j.arret-hs)):e<ir?t-7:Math.max(.01,(t-7)*(1-Mt((e-ir)/j.retrait)))}function g$(e,t,n,o,r,s){if(t<j.accroche||t>=ir)return null;if(t<Oi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*Mt((t-Oi)/j.formation)]}function y$(e,t,n,o,r,s){if(t<hs)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=j.queue*e.e,d=m$(t,f)/(Yt-1),h=g$(e,t,n,o,r,s);for(let p=1;p<Yt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Yt-7;g<Yt;g++){const y=(g-(Yt-8))/7;i[g]=be(i,g)+z((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+z((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Yt-1]=h[0],a[Yt-1]=h[1];else for(let p=1;p<Yt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Yt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===Yt-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<ir))for(let p=1;p<Yt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function S5(e,t,n){const o=z((t-hs)/(j.arret-hs),0,1),r=n-j.tenue*e.e;return u$([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function $C(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=be(e.qx,Yt-1),e.by=be(e.qy,Yt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<hs){const g=Mt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=S5(e,o,n),[b,M]=S5(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+j.gonfle);e.largeur=x+(j.largeur-x)*Mt((o-hs)/(j.arret-hs))}else if(o<ha){const g=h$(e,o,t,n);r=g.ecrase,s=g.effort,p$(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=RC(o-ha,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<ir,l=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=Mt((o-pl)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=pl&&o<ha&&(e.largeur=j.largeur*(1-.12*f));const d=z((o-j.hisse)/(Yc-j.hisse),0,1)*j.coute;if(o<pl?e.terni=d:o<ha?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<ha){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=Yc?Mt((o-Yc)/(Oi-Yc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;y$(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=hs&&e.y>=j.largeur*.75&&(e.relais=o)}function b$(e,t,n){return e.t<Oi?[e.vuX,e.vuY]:[t/3,n/2+d$(e.t)]}const bt=xr;function Zg(e,t,n){return Math.max(t,Math.min(n,e))}function ey(e){const t=Zg(e,0,1);return t*t*(3-2*t)}function P5(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const x$=bt.dessous-bt.detache-bt.elan;function q2(e,t,n,o){const r=Zg((e-bt.elan)/x$,0,1),s=r*r,i=[0,-6*bt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=P5(i,a,c,l,s),[h,p]=P5(i,a,c,l,Math.max(0,s-.03)),m=Zg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+bt.gonfle+(o-1-bt.gonfle)*ey(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function v$(e,t,n,o){if(e<bt.elan){const m=ey(e/bt.elan),g=1+bt.gonfle*m;return{dx:0,dy:-6*bt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=bt.flanche-bt.detache;if(e<r)return q2(e,t,n,o);const s=q2(r,t,n,o),i=q2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=bt.tombeDernier-bt.detache,l=Math.min(e,c)-r,f=ey(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+bt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=RC(e-c,bt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function M$(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/bt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function w$(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=E5(u.width-30,-20,bt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+bt.sous-c,bas:i.bottom,porte:bt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=E5(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Nc=null;function A$(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function IC(e){return e.dernier?v$(e.age,e.cx,e.cy,e.porte):M$(e)}function qC(){const e=u.sauveur,t=e?IC(e):null;if(!e||!t){Nc?.remove(),Nc=null;return}Nc??=A$(),Nc.style.height=`${e.bas}px`;const n=Nc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function C$(){const e=u.sauveur;e&&(e.age++,IC(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||$C(t,u.width,u.height),t.t>di.feuille&&(t.glisse+=w1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=di.fin&&(u.porteur=null)),(Nc||u.sauveur)&&qC()}function k$(){u.sauveur=null,u.porteur=null,qC()}const df=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],T5=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function L$(e){let t=T5[0]?.parts??{};for(const n of T5)e>=n.a&&(t=n.parts);return t}function E$(e,t){const n=df.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of df){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function D5(e,t){const n=df.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of df){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const _2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",B5=e=>e==="porte"||e==="serie";function bm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function _C(e){return Math.max(0,e-Bt)/2}function S$(e,t){return Math.max(0,e)*Ai*Ix.allure+_C(t)}function P$(e,t){return Math.max(0,e-_C(t))/(Ai*Ix.allure)}function T$(e){return e==="haut"?"bas":"haut"}function ty(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function D$(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<ot.apres||n)return!1;u.dernierFendu=!0;const o=qe()<.5?"haut":"bas",r=t===1?ro(ot.distMin,ot.distMax):ro(ot.foncerMin,ot.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function B$(e,t){if(e.x-t.dist<=u.birdX+Bt+ot.gardeFonce)return!1;const n=e.x-t.dist-ot.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function R$(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-ot.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=P$(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Bt-c*bm())}return r}function R5(e,t){return t.sens===-1&&!B$(e,t)&&(t.sens=1,t.dist=ro(ot.distMin,ot.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,R$(e,t)),t.dist>=ot.reculMin)}function F$(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-ty(t.t/ot.recul))*t.dist}function F5(e){return e.x>u.birdX+Bt+ot.garde}function $5(){return!u.injecting&&u.tnPhase==="none"}function $$(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<ot.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:ot.eclatVie})}}function I$(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=T$(t.cote),t.etat="fini",$$(e,t.cote)}function q$(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?ot.declicFonce:ot.declic;if(t.x+o/2>u.width*r)continue;$5()&&F5(t)&&R5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<ot.presage)continue;$5()&&F5(t)&&R5(t,n)?I$(t,n,e):n.etat="fini"}else{const o=ty(n.t/ot.recul);n.t=Math.min(ot.recul,n.t+u.slowMul),t.x+=(ty(n.t/ot.recul)-o)*n.dist*(n.sens??1),n.t>=ot.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const ny=["dot","square","diamond","bar"];function OC(e,t){const n=ny[qe()*ny.length|0];if(n==="bar"){const o=ro(22,50),r=ro(8,16);return qe()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function _$(e=!1){const t=8+Math.min(8,u.progress*.015)+qe()*12,n=22,o=OC(n+qe()*(u.height-2*n),t);N$(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function O$(e,t){const{width:n,height:o}=u,r=bm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-Bt)continue;const y=F$(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Bt))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-Bt))/r:0,l=a-Math.max(Ix.reaction,c),f=s?s.cy??o/2:u.birdY,d=S$(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function oy(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function UC(e){return!e.dead&&!e.bouncy&&ny.includes(e.t)}function U$(e,t,n){const o=Ug.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function N$(e,t){const[n,o,r,s]=Da(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!U$(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Bt,g+y/2+i+Bt])}const c=uf()<Qg.jusqua?Q$():[];if(!a.length&&!c.length)return;const l=u.height,f=Qg.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=oy(d,t,l-t,[...a,...h])??oy(d,t,l-t,a);p!==null&&(e.y=p)}function Q$(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<Qg.voisins;t--){const n=u.obs[t];!n||!UC(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function ry(e,t){const[n,o]=O$(e,t),r=qe(),s=u.width,i=u.obs.filter(l=>{if(!UC(l))return!1;const[f,,d]=Da(l);return d>s-Ug.garde&&f<s+ye+Ug.garde}),a=i.map(l=>{const[,f,,d]=Da(l);return[f-e-Bt,d+e+Bt]}),c=oy(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Da(l);if(d<=c-e-Bt||f>=c+e+Bt)continue;const h=c-e-Bt-d,p=c+e+Bt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function j$(e=null){const t=z(u.currentGap+(qe()-.5)*20,60,180),o=ry(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=D$(r,e);return u.obs.push(r),s}function G$(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=ro(50,100),m=h/2+20,g=f===null?ry(h/2,m+o):z(f+(qe()<.5?-1:1)*ro(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=XB,u.serieCD=KB;return}let r=130-Math.min(70,u.progress*.05)-qe()*55;r=z(r,40,130);const i=r/2+20,a=ry(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const NC=2;function QC(){const e=z(jC(40),50,110),t=Math.max(40,e-60);return ro(t,e)}function jC(e){return(u.width-(u.birdX+e))/bm()-NC}function I5(e,t){return Math.max(1,Math.min(ro(45,90),GC(e,t)))}function GC(e,t){const n=bm()+Math.max(0,-t);return(e-(u.birdX+40))/n-NC}function zC(e){const t=Math.max(1,GC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function VC(e,t){const n=e+qe()*(u.height-2*e);return t?t.hauteur(n,e):n}function qh(e="simple",t){const{dirs:o}=D1("bomb");u.obs.push({t:"bomb",x:u.width,y:VC(22,t),life:0,fuse:t?t.meche():QC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function _h(e="simple",t){const{dirs:o}=D1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:VC(30,t),life:0,fuse:t?t.meche():QC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function q5(e=!1){u.obs.push({t:"heart",x:u.width,y:22+qe()*(u.height-44),s:e?t5*ln.taille:t5,...e?{rare:!0,battu:0}:{}})}function z$(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const O2=.02,V$=.03*ln.part;function J$(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=uf()+ZB),uf()<u.coeurApres}function W$(){Hi("decor");const e=qe(),t=J$();if(e<O2)return u.lives<vo&&!t?q5():u.lives===vo&&e<V$&&hC("coeurRare")?q5(!0):U5(O5(e/O2));U5(O5(JC(e,O2,1)))}function JC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const _5=3;function O5(e){const t=L$(uf()),n=D5(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return _2(n)&&u.mursDus.length<_5&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=B5(n)&&!r(n)?n:null,l}const s=l=>_2(l)&&u.couloirCD>0||B5(l)&&u.porteCD>0||r(l);if(!s(n))return n;_2(n)?u.mursDus.length<_5&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of df)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=E$(n,t);return D5(JC(e,a,c),i)}function U5(e){switch(e){case"flottant":case"retour":return _$(e==="retour");case"porte":case"serie":return G$(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=j$(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return qh("simple");case"gigogne":return qh("gigogne");case"muette":return qh("muette");case"carree":return _h("simple");case"carreeGigogne":return _h("gigogne");case"carreeMuette":return _h("muette")}}function H$(e){const{tn:t}=u;if(!t)return;Hi("afflux");const n=26,o=n+qe()*(u.height-2*n),r=OC(o,e*ro(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(qe()<.5?-1:1)*ro(.42,.84),c=Math.atan2(i,s)+a,l=ro(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function sy(e){return e.trem!==void 0}function cv(e,t=jr){const n=sy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function WC(e,t=jr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Oh(e,t=Va,n=jr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(nt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function HC(e,t=jr,n=Va){for(const o of cv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const Y$=Math.max(jr.terniT,Sr.terniT);function X$(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<Y$&&t.terni++}const K$=[1,1.5,2];let xm=1;function Jae(){return xm}function Wae(e){K$.includes(e)&&(xm=e)}function YC(e){return e*xm}function Z$(e){return e/Math.sqrt(xm)}let XC=je.echos;function eI(){return XC}function Hae(e){XC=e}const tI={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let iy={...tI};function KC(){return iy}function Yae(e){iy={...iy,...e}}const ZC=4,ml=512,mo=96,ek=1.5,N5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],nI=7,oI=9.4,tk=.9,nk=1.6,Q5=Math.PI*2,vm=rR;function rI(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function sI(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const iI=1+vm.irregulier*(tk+nk),j5=new Map;function aI(e){let t=j5.get(e);if(t)return t;t=new Float32Array(ml*mo);const n=N5.map(([s,i],a)=>({m:s,a:i,p:K(7,e,a,0)*Q5,w:(K(7,e,a,1)-.5)*oI})),o=N5.reduce((s,[,i])=>s+i,0),r=Array.from({length:nI},(s,i)=>({th:K(7,e,10+i,0)*Q5,l:.12+K(7,e,10+i,1)*.25,u0:K(7,e,10+i,2),ul:.25+K(7,e,10+i,3)*.4}));for(let s=0;s<ml;s++){const i=sI(s/ml*4);for(let a=0;a<mo;a++){const c=a/(mo-1)*ek;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*mo+a]=1+vm.irregulier*(tk*l/o+nk*f)}}return j5.set(e,t),t}function cI(e,t,n,o){const r=aI(e),s=rI(t,n)/4*ml,i=Math.min(mo-1.001,Math.max(0,o/ek*(mo-1))),a=Math.floor(s)%ml,c=(a+1)%ml,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*mo+l]+(r[c*mo+l]-r[a*mo+l])*f,p=r[a*mo+l+1]+(r[c*mo+l+1]-r[a*mo+l+1])*f;return h+(p-h)*d}function lI(e,t,n,o){return Math.min(1,ok(e,t,n,o))**(1/vm.lent)}function ok(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(cI(o,e,t,r/n)*n)}function uI(e,t){return Math.min(1,Math.max(0,e)/(iI*t))**(1/vm.lent)}const fI=32,hf=4,Ye=Math.round(je.de/_),dI=Math.round(je.fin/_)-Ye,hi=(()=>{const e=je.accelere,t=Math.max(_,e.fin-Ye*_),n=dI*_,o=Math.LN2/e.doublement,r=c=>je.elan.part*-Math.expm1(-c/je.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*_);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function rk(e){const t=Math.min(1,Math.max(0,e));let n=0,o=hi.length-1;for(;o-n>1;){const i=n+o>>1;hi[i]<=t?n=i:o=i}const r=hi[n],s=hi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function hI(e){const t=e-Ye;if(t<=0)return 0;const n=hi.length-1;if(t>=n)return 1;const o=Math.floor(t);return hi[o]+(hi[o+1]-hi[o])*(t-o)}function sk(e){return Ye+Math.round(rk(e))}function pI(e){return Ye+Math.floor(rk(e)-1e-6)}function Tr(){return sk(1)}const ik=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function ak(e){return je.pas*e/375}function ck(e,t,n,o,r){const s=e>0&&e<n?(K(hf,e,t,0)-.5)*je.bouge*r:0,i=t>0&&t<o?(K(hf,e,t,1)-.5)*je.bouge*r:0;return[e*r+s,t*r+i]}function mI(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const _u=new Map;function lv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=_u.get(o);if(r!==void 0)return r;let s=mI(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,ok(l-n.x,f-n.y,s,ZC))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return _u.size>=4&&_u.delete(_u.keys().next().value),_u.set(o,s),s}function G5(e,t,n){const o=Math.min(1,e/je.elan.part),r=je.proche*e+(1-je.proche)*o*K(hf,t,n,2);return sk(r)}function uv(e){return Et.point.coeur*e/oe.ecranRef}function z5(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return lI(g*M,y*M,i,ZC)}function*lk(e,t,n,o,r,s,i=1/0){const a=e.ny,c=je.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=z5(e,t,l,f,c,n,o,r);if(d>=je.morceaux){const h=G5(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,G5(z5(e,t,h,p,1,n,o,r),h,p),1)}}}function gI(e){for(;;){const t=e.next();if(t.done)return t.value}}const Ou=new Map,yI=4;function bI(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Ou.get(o);if(r)return r;const s=ak(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=lv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=ck(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);gI(lk({ny:a,sx:l,sy:f},i,n,c,uv(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Ou.size>=yI&&Ou.delete(Ou.keys().next().value),Ou.set(o,h),h}function xI(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function vI(e,t,n,o,r,s=!1){const i=bI(n,o,r),a=xI(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*MI(e,t,n,o,r,s=2e3){const i=ak(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[T,S]=ck(k,P,a,c,i);f[k*(c+1)+P]=T,d[k*(c+1)+P]=S}}const p=Ye,m=Tr()-p,g=lv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*lk({ny:c,sx:f,sy:d},a,n,g,uv(t),(k,P,T,S)=>{y[k*c+P]=T,b[k*c+P]=S},Math.max(1,Math.floor(s/(je.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),T=k-P*c,S=P*(c+1)+T,R=(P+1)*(c+1)+T,F=(f[S]+f[R]+f[R+1]+f[S+1])/4;(d[S]+d[R]+d[R+1]+d[S+1])/4;const I=y[k];if(b[k]){const $=b[k]===1?x*je.envolFin:x;M[k]=K(hf,P,T,3)<$?1:0}T===c-1&&Math.abs(F-e/2)<fI+i&&(A=Math.max(A,I))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),E=new Uint32Array(l);for(let k=0;k<l;k++)E[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function uk(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function wI(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function AI(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ye+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function CI(e,t){const n=Math.floor(t/e.ny);return Math.floor(K(hf,n,t-n*e.ny,4)*4294967296)}function kI(e){if(e<Ye)return 0;const t=Math.max(je.lisere.min/_,je.lisere.part*(Tr()-Ye));return ik((e-Ye)/t)}function fk(e){return e<Ye?0:ik((e-Ye)/(je.zephyr/_))}function LI(e,t){return t>=e.basFini}function EI(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;uk(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const gl=(e,t,n)=>Math.max(t,Math.min(n,e)),Uu=(e,t,n)=>e+(t-e)*n,$1=e=>{const t=gl(e,0,1);return t*t*(3-2*t)},Is=Math.round(oe.montee/_),dk=Math.round((oe.montee+oe.effondrement)/_);function SI(e){const t=1-oe.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(oe.accel*o)-1)/(Math.exp(oe.accel)-1)}const V5=(()=>{const t=1-(1-(1-oe.douceur))/2;return oe.accel/(Math.expm1(oe.accel)*t)})(),PI=Math.round(je.de/_)*_/oe.montee,hk=1.3;function pk(e,t){const o=hk*(1-t)/((1-PI)*oe.montee)*Ha/Math.max(1e-6,e);return gl((o-V5)/(1-V5),0,1)}function mk(e,t){return t*e+(1-t)*SI(e)}function TI(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;mk(s,t)<e?n=s:o=s}return(n+o)/2}const Ha=oe.effondrement+oe.entree;function DI(){const e=oe.seuil,t=oe.ecranRef,n=md({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/oe.rMontee),r=Math.log(e.r*n/oe.rMontee)/o,s=oe.montee+Ha,i=pk(o,Et.point.coeur/oe.rMontee),a=Math.min(oe.montee+TI(r,i)*Ha,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/_);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*_,ajout:c}}const Tt=DI(),zr=Math.round((oe.montee+Ha)/_)+Tt.ajout;function Ct(e){const t=e*_;if(t<=Tt.a)return e;const n=t-Tt.a;if(n>=Tt.horloge)return e-Tt.ajout;const o=Tt.duree/Tt.horloge,r=Math.PI*n/Tt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Tt.a+Tt.duree*i/Math.PI)/_}const Lc={milieu:Tt.milieu,b:Tt.a+Tt.duree};function BI(e){const t=Ct(e)*_-Tt.a;return t>0&&t<Tt.duree?Math.sin(Math.PI*t/Tt.duree)**2:0}const hc=Math.round((Tt.a+Tt.horloge/2)/_);function gk(e){const t=Ct(e)*_;return 1-$1((t-(Tt.milieu-oe.seuil.eteint))/oe.seuil.eteint)}const ay=Math.round(je.de/_);function yk(e){return $1((Ct(e)*_-oe.montee)/Ha)}function RI(e){const t=Ct(e)*_;if(t<oe.montee)return{phase:"montee",part:Math.max(0,t/oe.montee)};const n=t-oe.montee;if(n<oe.effondrement)return{phase:"effondrement",part:n/oe.effondrement};const o=n-oe.effondrement;return o<oe.entree?{phase:"entree",part:o/oe.entree}:{phase:"tube",part:0}}function ar(e){const t=Ct(e)*_;return{montee:gl(t/oe.montee,0,1),effondrement:gl((t-oe.montee)/oe.effondrement,0,1),entree:gl((t-oe.montee-oe.effondrement)/oe.entree,0,1)}}function md(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function FI(e,t,n){const o=ar(e).montee,r=t.h/oe.ecranRef,s=oe.rMontee*r,i=md(t,n),a=ar(ay).montee;let c=e>=ay?Uu(Et.point.coeur*r,s,((o-a)/(1-a))**hk):0;const l=gl((Ct(e)*_-oe.montee)/Ha,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*mk(l,pk(g,Et.point.coeur/oe.rMontee)))}const f=$1(hI(e))**2,d=Uu(t.x+t.w*oe.x,t.x+t.w/2,f),h=Uu(t.y+t.h*oe.y,t.y+t.h/2,f),p=Tr()*_,m=$1((Ct(e)*_-p)/Math.max(_,oe.montee+Ha-p));return{x:Uu(d,n.x,m),y:Uu(h,n.y,m),r:c}}const cy=Ne.cadre,$I=(e,t,n)=>Math.max(t,Math.min(n,e)),rh=(e,t,n)=>e+(t-e)*n,yl=Ye,bk=zr-Math.round(cy.avance/_),xk=zr-1,II=1.5;function qI(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=$I(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:rh(d,p,y/g),y0:rh(h,m,y/g),x1:rh(d,p,(y+1)/g),y1:rh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function _I(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function OI(e,t,n,o){return e.map((r,s)=>{const i=_I(r);return{...r,tb:Math.min(xk,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:K(5,s,0,1)<Math.min(1,cy.envol*YC(cy.densite))}})}function UI(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(xk,Math.max(i.tb,n))}})}function NI(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ki=(e,t,n)=>Math.max(t,Math.min(n,e)),QI=(e,t,n)=>e+(t-e)*n,en=e=>{const t=Ki(e,0,1);return t*t*(3-2*t)};function jI(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const GI=jI(.2,.7,.3,1),Li=xe.monts,Wn=xe.zephyr,ly=Li.traversee+Li.descente,fv=[0,1,2,3].map(e=>Li.debut+e*Li.ecart),uy=Wn.naissanceDebut,fy=uy+Wn.naissanceDuree,dy=fy+Wn.voyage,vk=dy+Wn.deroule,Au=vk+Wn.plane,zI=xe.ciel.debut+xe.ciel.duree,Mr=Math.max(fv[3]+ly+Li.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,Au+.3,zI+xe.page.lavage+xe.page.retardVrai),VI=Ki(xe.reserve.extinction,Au,Mr-.3),Mk={main:Au},JI=Math.round(Mr*60);function I1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ki((e-n.debut)/n.duree,0,1),a=.7*i+.3*en(i);return{y:r+(s-r)*a,e:a}}function WI(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(I1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;I1(i,t).y<e?o=i:r=i}return r}function dv(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const q1=Math.PI*2,HI=q1*dv(5,1,2,3),YI=q1*dv(5,4,5,6);function XI(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(q1*e/(60*t)+HI)+2/3*Math.sin(q1*e/(220*t)+YI))}function wk(e){return en((e-xe.ciel.debut)/xe.ciel.duree)}function Ak(e){return 1-wk(e)}function KI(e,t,n,o,r){const s=fv[e];if(t<s)return null;const i=(t-s-ly)/Li.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ki((t-s)/ly,0,1),l=a*Li.traversee/Li.descente,f={D:(a+l)*(1-Math.pow(1-c,1.6)),K:l/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:en(i),seche:!0}}function ZI(e,t){return Ki((t-fv[e])/.5,0,1)}function J5(e,t,n,o){const r=WI(t,n)+(o?xe.page.retardVrai:0);return Ki((e-r)/xe.page.lavage,0,1)}function hy(e){return 1-en((e-.15)/.4)}const eq=10.5;function tq(e){if(e>=Mr)return null;const t=VI,n=1-en((e-t)/(.6*(Mr-t))),o=1-en((e-(t+.3*(Mr-t)))/(.7*(Mr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function nq(e,t,n,o,r=1){if(e<uy)return null;const s=Wn.naissanceRayon/eq,i=tq(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),l={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Wn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-l.x),y=a.y-m+.3*(a.y-l.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<fy){const p=en((e-uy)/Wn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=en(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Wn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<dy){const p=en((e-fy)/Wn.voyage),m=1-p,g=m*m*t.x+2*m*p*l.x+p*p*a.x,y=m*m*t.y+2*m*p*l.y+p*p*a.y;return{...d,x:g,y,echelle:QI(s,1,p),peur:Wn.peur*(1-p),regard:f(g,y)}}if(e<vk){const p=(e-dy)/Wn.deroule,m=en(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Wn.souffle*r*Math.sin(Math.PI*Ki(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Au?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function oq(e,t,n){const o=en((e-.6)/.4);if(o<=0)return null;const r=1-en((e-(Mr-.3))/.3),s=xe.reserve,i=e<Au?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Mr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function rq(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:GI((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function Ck(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:en((e-n.debut)/n.fondu)}function sq(e){return Ki((e-Au)/xe.stick,0,1)}function iq(e){return e<xe.rampe?0:en((e-xe.rampe)/(Mr-xe.rampe))}function aq(e){return 1-en((e-(Mr-xe.pluie))/xe.pluie)}function qs(e=u){return e.gcPhase!=="none"}function wa(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function cq(e=u){return e.gcPhase==="montee"&&e.gcT>=ay||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function _r(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function hr(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*_:0}function py(e=u){return e.gcPhase==="retour"&&hr(e)>=Mk.main}const U2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pf(e){const t=ar(e),n=Ue.zephyr,o=Math.max(U2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,U2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*U2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function lq(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return iq(hr(e));case"effondrement":return 1-ar(e.gcT).effondrement;default:return 0}}function ks(e=u){return e.gcPhase==="retour"?wk(hr(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-yk(e.gcT)}function uq(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=yl+Ne.relais;case"retour":return Ck(hr(e),t)<1;default:return!0}}function ql(e,t=u){return wa(t)||qs(t)&&t.gcPremier.coupe[e]}function fq(e,t=u){const n=t.gcPremier.depart[e];if(!qs(t)||n<0)return null;const o=(t.gcT-n)*_/Ne.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function _l(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(He.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Mm(){return Math.min(u.width,u.height)}function Zt(){return Mm()*fn.coeur/qx}function dq(){return Mm()*.174}function hv(){return Mm()*fn.portee/qx}function W5(){return Mm()*fn.rupture/qx}function hq(){return u.currentSpeed*(fn.vit/2.4)}function Ol(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=z((e-t.x)/dq(),0,1);return n+(1-n)*o}function Ls(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function pq(e,t,n){uC(e,t,n)}function kk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function my(e,t){const n=e.w??ye,o=dd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(kk(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Es(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function H5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Ol(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Es(x)}function mq(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(H5(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(H5(e,n,(c+l)/2,e.w??ye,l-c,-1))}function wm(){const{braise:e}=u;e&&(Sr.tremble>0?e.trem=0:Lk())}function Lk(){const{braise:e}=u;if(!e)return;const t=Sr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Es({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Es({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}HC(e,t,qi),u.braise=null}function gq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Es({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function pc(){const{relic:e}=u;e&&(jr.tremble>0?e.trem=0:Ek())}function Ek(){const{relic:e}=u;if(!e)return;const t=jr,n=e.s*.6-am/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Es({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Es({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}HC(e),u.relic=null}function yq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Yx(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,pc(),wm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Rh),s=e+Zt()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=fn.fond*r*u.slowMul;u.birdX=Math.min(e-Re,u.birdX+a/l*f),u.birdY=z(u.birdY+c/l*f,un+Re,t-un-Re);const d=Math.min(1,u.tnWarn/Rh);u.tnScroll=1-(1-e5)*(1-(1-d)*(1-d)),u.tnWarn>=Rh&&(u.tn={x:e+Zt()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=hq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=z(o,-.5,fn.chase)*u.slowMul,n.y=z(n.y,Zt(),t-Zt()),n.ring+=.05*u.slowMul,n.x<-Zt()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/FB)),u.tnScroll=1-(1-e5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",ud(u,"tn"))}function bq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/hv()),c=Math.max(0,fn.force-fn.fond),l=(fn.fond+c*Math.pow(a,fn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=z(u.birdX,Re,n-Re),u.birdY=z(u.birdY,un+Re,o-un-Re),i<Zt()?u.invulnTimer>0||F1.actif?(u.birdX=z(u.birdX-r/i*(Zt()+6),Re,n-Re),u.birdY=z(u.birdY-s/i*(Zt()+6),un+Re,o-un-Re),!1):(e(),!0):!1}function Y5(e,t,n){uC(e,t,n)}function xq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||_r(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Da(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||_r(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of dd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(Y5(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&zC(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(Y5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Da(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function vq(){const{tn:e}=u;if(!e)return;const t=hv()*1.1,n=Zt(),o=[];for(const r of u.obs){if(r.dead||Ls(r))continue;const s=e.x-Kx(r),i=e.y-Zx(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){X5(r)&&(my(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*fn.frag*.06*u.slowMul,(a<W5()||r.fat>=1||X5(r))&&(my(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){gq(r,o),r.dead=!0;continue}}}else pq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<W5()){mq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function X5(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+Z3.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=Z3.pas)}function Mq(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(H$(Zt()),u.tnAffluxT=RB):u.tnAffluxT=0}const sh=()=>{},mc={onDeath:sh,onLaunch:sh,onRelicCaptured:sh,onStake:sh};function Sk(e){Object.assign(mc,e)}const Pk={relics:!1};function F0(e){return`Niveau ${e}`}const Tk=[1,1.5,2,2.5,3];function mf(e){return Tk[e-1]??1}function Ul(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const wq=120,Dk=wq+350,Aq=600,Cq=1e3,kq=Dk+Aq+Cq,ih=new WeakMap;function Lq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function Eq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&ih.set(e,(ih.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=F0(t),o.append(r),o.setAttribute("aria-label",n?`${F0(t)} réussi`:F0(t)),!(e instanceof HTMLElement))return;const s=e,i=ih.get(s)??0,a=()=>ih.get(s)===i&&s.isConnected;Lq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},Dk)})}function Sq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function _s(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function gc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=X.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&Eq(o,X.active?X.level:null,t)}let gy=-1,_1=-1,gf=-1,yy=null,Xc=vo;const Se={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Mo=null;const Ya=()=>D("taw")?.querySelector(".g-head h2")??null;function Dr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Se.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function Pq(){gy=-1,_1=-1,gf=-1,yy=null,Xc=vo,mv()}function Am(){const e=Math.floor(u.score);e!==gy&&(gy=e,Dr("tawScore",e));const t=Math.floor(u.souffle);t!==_1&&(_1=t,Dr("tawSouffle",t));const n=u.avale.rougit>0;n!==yy&&(yy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==gf&&(gf=o,Ui())}function Ui(){const e=Math.max(0,u.lives);e>vo&&(Xc=Xx),_s("tawLives",e,Xc,Xc-vo),pv(),Xc>vo&&e<=vo&&Rq()}function pv(){const e=D("tawLives");if(!e||!Se.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Se.coeurs.has(t.length-1-o)))}function Bk(){const e=Ya();if(!e)return[];if(Mo===null){Mo=e.textContent??"",e.setAttribute("aria-label",Mo),ae(e);for(const t of Mo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function by(e){switch(e.sorte){case"coeur":Se.coeurs.add(e.rang),pv();return;case"lettre":{Se.lettres.add(e.rang),Bk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Se.chiffres.get(e.id)??new Set;t.add(e.rang),Se.chiffres.set(e.id,t);const n=D(e.id);n&&Dr(e.id,n.textContent??"");return}case"case":Se.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Se.nom=!0,Ya()?.classList.add("parti");return}}function Rk(){return[...Mo??Ya()?.textContent??""].length}function Tq(e){switch(e.sorte){case"coeur":return Se.coeurs.has(e.rang);case"lettre":return Se.nom||Se.lettres.has(e.rang);case"chiffre":return Se.cases.has(e.id)||!!Se.chiffres.get(e.id)?.has(e.rang);case"case":return Se.cases.has(e.id);case"nom":return Se.nom}}function Dq(){return Se.coeurs}function gd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function yd(e){if(e.sorte==="lettre"){const t=Ya();if(!t||e.rang<0)return null;if(Mo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Se.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function Bq(e,t=!0){if(!Se.coeurs.delete(e)||(gf=Math.max(0,u.lives),Ui(),!t))return;const n=gd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function K5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Fk(){return Se.coeurs.size>0||Se.lettres.size>0||Se.chiffres.size>0||Se.cases.size>0||Se.nom}function mv(){if(!Fk())return;const e=Se.coeurs.size>0,t=[...Se.chiffres.keys()];if(Se.coeurs.clear(),Se.lettres.clear(),Se.chiffres.clear(),e&&pv(),Mo!==null){const n=Ya();n&&(n.textContent=Mo,n.removeAttribute("aria-label")),Mo=null}for(const n of t){const o=D(n);o&&Dr(n,o.textContent??"")}for(const n of Se.cases)K5(D(n));Se.cases.clear(),Se.nom&&K5(Ya()),Se.nom=!1}const N2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Q2=!1;function $k(e){if(e===null){if(!Q2)return;Q2=!1;for(const s of N2)D(s)?.style.removeProperty("opacity");const r=Ya();r&&Mo!==null&&!Fk()&&(r.textContent=Mo,r.removeAttribute("aria-label"),Mo=null);return}Q2=!0;const t=Bk(),n=t.length+N2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),N2.forEach((r,s)=>o(D(r),t.length+s))}function Rq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Xc=vo,Ui()},{once:!0}))}function Fq(){gf=Math.max(0,u.lives),Ui();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>vo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function i0(e){_1=e,Dr("tawSouffle",e)}function $q(){const e=D("tawSouffle");e&&(Ga(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function bd(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Ga(t,"bump"))}function Ik(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||wa(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!ql("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!ql("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Iq=60;function qq(){const e=pd(),t=gS(Yl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e);return{jour:Vy(t,yS),gris:Vy(t,oz),nuit:t.nuit,teinte:bS(t.nuit)}}let yf=1;function Os(){return yf}function gv(e,t=1){const n=e.canvas;yf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-yf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let Z5=-1;function _q(e=document.documentElement){const t=qq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Iq),r=t.nuit>0;if(o===Z5&&r===e.classList.contains("nuit"))return;if(Z5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);yf=1;return}const s=Yl(Q.heure,{trou:0,defi:Q.etats.defi},0,pd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),yf=Number((t.teinte*100).toFixed(1))/100}const O1=new Map;function yv(e,t=Os()){const n=Math.min(1,B8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=O1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,O1.set(o,r)),r}function Cm(e,t=Os()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function wn(e,t=Os()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=O1.get(n);return o||(o=`#${Cm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,O1.set(n,o)),o}function bv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!ql("bleue")}function xv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!ql("rouge")}function U1(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function ah(e,t){return e+Math.random()*(t-e)}function Oq(e){if(e<0||e>=ut.duree)return 0;if(e<ut.montee)return e/ut.montee;const t=(e-ut.montee)/(ut.duree-ut.montee);return 1-t*t*(3-2*t)}function Uq(e){const t=Math.round(ah(ut.vieMin,ut.vieMax)),n=ah(ut.elanMin,ut.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:ah(-.15,.15),vie:t,vieMax:t,r:ah(ut.rMin,ut.rMax),cote:e}}function bl(e){if(e<0)return 0;const t=Math.min(1,e/ut.course);return(1-Math.cos(Math.PI*t))/2}function e4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ut.course&&(r=-1,o=0)):o>=0&&(o++,n=Oq(o),o>=ut.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ut.tombe)),{presence:n,t:o,pret:t,c:r}}function t4(e,t){if(!(t<0||t>=ut.emission))for(let n=0;n<ut.debit;n++)u.nueeGrains.push(Uq(e))}function Nq(){const e=wu(),t=e4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(bv()||U1(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=e4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(xv()||U1(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,t4("bleue",u.nueeBleueT),t4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ut.frein,s.vy=Math.max(-.35,Math.min(ut.erranceMax,s.vy+(Math.random()-.5)*ut.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const n4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Qq={bleue:n4(_i),rouge:n4(vu)};function pa(e,t=1){const[n,o,r]=Cm(Qq[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const xy=tt.coudeTrait,Nu=xy*.9;function j2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function o4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Xa(e,t+(n-t)*i/s,o));return r}function jq(e,t,n){const o=vv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(j2(e,o4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),pa(t.cote),xy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));j2(e,o4(t,t.sBas,i,o),pa(t.cote),xy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Kc(t,i,n),l=Kc(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?Xa(t,t.sBas,o):[a.x,a.y],h=l?Xa(t,t.sHaut,o):[f.x,f.y];let p=pa(t.cote),m=Nu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=pa(t.cote,1-.75*Math.min(1,g)),m=Nu+(.5-Nu)*Math.min(1,g)}else{const g=Qk(t,i,n);g>0&&(p=pa(t.cote,1-.5*g),m=Nu+(.6-Nu)*g)}j2(e,[d,h],p,m)}}function Gq(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)jq(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=pa(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=pa(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function lt(e,t){return e+Math.random()*(t-e)}const rt={w:tt.ref,bord:0,r:tt.coudeR,cote:tt.coudeCote,rb:tt.coinBas,bas:tt.basLong};function zq(e){Object.assign(rt,e)}function xd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function qk(e=rt){const t=xd(e);return t.total>0?t.droit/t.total:1}function Vq(e=rt){const t=xd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function Jq(e,t=rt){const n=xd(t),o=n.droit+n.arc+n.cote*tt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Ba(e,t,n=rt){const o=xd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function Wq(e,t){return Ba(e,bl(t)).x/rt.w}function Hq(e,t){return Ba(e,bl(t)).y}function km(e){u.filetGrains.length<tt.max&&u.filetGrains.push(e)}function Yq(e,t){const n=Wq(e,t),o=Hq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<tt.traineeDebit;s++){const i=Math.round(lt(22,46));km({cote:e,u:n,y:o+lt(-1,1),vx:r*lt(0,.35),vy:lt(-.25,.45),vie:i,vieMax:i,r:lt(.6,1.5)})}}function Xq(e){const t=Ba(e,1),n=t.x/rt.w,o=e==="bleue"?1:-1;for(let r=0;r<tt.bris;r++){const s=Math.round(lt(20,40));km({cote:e,u:n,y:t.y,vx:o*lt(.2,1.4),vy:lt(-.8,1.4),vie:s,vieMax:s,r:lt(.8,1.8)})}}function Kq(e){if(e_(e),Math.random()>tt.fumee)return;const t=Math.round(lt(50,95)),n=lt(.01,.49);km({cote:e,u:e==="bleue"?n:1-n,y:lt(-1,1),vx:lt(-.12,.12),vy:lt(-.22,.22),vie:t,vieMax:t,r:lt(.6,1.7)})}function Zq(e,t){const n=rt.bord+t;return{u:(e==="bleue"?n:rt.w-n)/rt.w,y:rt.r+Math.random()*rt.cote}}function e_(e){if(rt.cote<=0||Math.random()>tt.fumeeCote)return;const t=Math.random()<.5,n=Zq(e,t?-lt(1,3):lt(1,4)),o=Math.round(lt(50,95)),r=e==="bleue"?1:-1;km({cote:e,u:n.u,y:n.y,vx:r*(t?-lt(.02,.1):lt(.05,.3)),vy:lt(-.15,.15),vie:o,vieMax:o,r:lt(.6,1.7),pale:t?1:tt.dedans})}function t_(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,bl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-tt.coudeTombe),r.a===0&&(r.e=0))}function n_(e){if(u.injecting)return null;const t=fq(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function o_(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(t_(n,o,r,n_(n)),e)continue;o>0&&Yq(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&Xq(n),r&&o<0&&Kq(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/tt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const r4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),r_={bleue:r4(_i),rouge:r4(vu)};function Aa(e,t){const[n,o,r]=Cm(r_[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let s4=null,_k=0,ss=null,N1=!1;function s_(){if(!ss)return null;const e=ss.y0-ss.oy;return{yF:e,r:rt.r,haut:e+rt.r,bas:e+rt.r+rt.cote,xG:rt.bord-ss.ox,xD:rt.w-rt.bord-ss.ox}}let ch=null;function i_(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;_k=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(ss={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return zq({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(tt.basLong,(t/2-m-f)/2))}),d}function a_(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=i_(e,t,n);if(e!==s4&&(s4=e,ch=e.getContext("2d"),N1=!1),!ch)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,N1=!1),ch.setTransform(r,0,0,r,0,0),{c:ch,w:t,h:n,y0:o}}function i4(e,t,n,o){const r=Ba(t,bl(n)),s=r.x,i=o+r.y,a=bl(n),c=bl(Math.max(0,n-tt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Ba(t,c+(a-c)*y/l),M=Ba(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=Aa(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Or();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Aa(t,1)),h.addColorStop(.45,Aa(t,.55)),h.addColorStop(1,Aa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Q1(e){const t=u.coudes[e];return t.a>0&&t.e>qk()}function c_(){return!Q1("bleue")&&!Q1("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function a4(e,t,n){const o=u.coudes[t],r=qk();if(!Q1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=Vq(),c=xd(rt),l=(c.droit+c.arc+c.cote*tt.fonduDepuis)/c.total,f=(A,w,C)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=E;P++){const T=Ba(t,A+(w-A)*P/E);k.push({x:T.x,y:n+T.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Or(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=tt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Aa(t,s),e.lineWidth=tt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-Jq(w),E=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=tt.coudeGomme,d(E),e.stroke(),e.strokeStyle=Aa(t,s*C),e.lineWidth=tt.coudeTrait,d(E),e.stroke()}}function c4(e,t){if(!e)return;const n=Q1(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(rt.bord+rt.r-_k).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function l4(){const e=a_();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");c4(s,"bleue"),c4(i,"rouge");const a=c_()||wa();if(!(a&&!N1)&&(t.clearRect(0,0,n,o),N1=!a,!a)){a4(t,"bleue",r),a4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*tt.grainAlpha*(c.pale??1);t.fillStyle=Aa(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&i4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&i4(t,"rouge",u.nueeRougeC,r),ss&&Gq(t,ss.ox,ss.oy),gv(t)}}function l_(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function vy(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,E]=vd(M,x,A,w,s,i),k=Math.hypot(C-s,E-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],E=x[x.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Lm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function My(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function bf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function vd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function G2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const u_=[];function Ok(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:u_}function $0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function f_(e,t,n){const o=e/2,r=t/2;let s=t*Kt.hauteur/2,i=s*Kt.rapport;i>e*Kt.largeur/2&&(i=e*Kt.largeur/2,s=i/Kt.rapport);const a=[];for(let p=2;p<=Kt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+Kt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function d_(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function h_(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function u4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const f4=(e,t)=>(e+1048576)*2097152+(t+1048576);function p_(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function m_(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Kt.desordre)*t,i+(y+.5+(n()-.5)*Kt.desordre)*t])}const d=Kt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],T)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(T)});const E=[];return f.map((k,P)=>{let T=[[r,i],[s,i],[s,a],[r,a]],S=[-1,-1,-1,-1];const R=Math.floor(k[0]/d),F=Math.floor(k[1]/d);E.length=0;for(let $=-1;$<=1;$++)for(let B=-1;B<=1;B++){const O=R+$-y,U=F+B-b;if(O<0||U<0||O>=A||U>=w)continue;const J=C[U*A+O];for(const V of J){const H=f[V];V!==P&&Math.abs(H[0]-k[0])<=d&&Math.abs(H[1]-k[1])<=d&&E.push(V)}}E.sort(($,B)=>$-B);let I=u4(T,k);for(const $ of E){const B=f[$];if(T.length<3||Math.hypot(B[0]-k[0],B[1]-k[1])<1e-6)continue;const O=B[0]-k[0],U=B[1]-k[1];O*O+U*U>4*I*(1+1e-9)+1e-6||([T,S]=h_(T,S,k,B,$),I=u4(T,k))}return{x:k[0],y:k[1],poly:T,nb:S}})};let p=h();for(let y=0;y<Kt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?p_(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const E=m.get(f4(M+w,x+C));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(f4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function g_(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function Uk(e,t){return Math.max(Kt.passage*e,2*t+1+2*Kt.ploieMin)}const Nk=e=>e/2-1,lh=3;function d4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function y_(e,t,n,o,r,s,i,a=Kt.voronoi){const c=f_(e,t,r),l=o==="voronoi"?m_(c,n*a,r):d_(c,e,t,n),f=l.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=Uk(o==="voronoi"?n*a:n,s),h=(G,N)=>{const Y=l[G],ee=Y.nb[N];return ee>=0&&!!f[ee]&&g_(Y,N)>=d},p=(G,N)=>{const Y=l[G].nb[N];return Y<0||!f[Y]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((G,N)=>{if(!f[N]||m[N]>=0)return;const Y=g.length;let ee=0;m[N]=Y;for(const ie=[N];ie.length;ee++){const me=ie.pop();l[me].nb.forEach((Ce,Pe)=>{h(me,Pe)&&m[Ce]<0&&(m[Ce]=Y,ie.push(Ce))})}g.push(ee)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((G,N)=>{if(!f[N]||m[N]!==y)return;const Y=G.poly.length,ee=ie=>{const[me,Ce]=G.poly[ie],[Pe,kt]=G.poly[(ie+1)%Y];return p(N,ie)&&Ce-kt>=Math.abs(Pe-me)&&Ce>kt};for(let ie=0;ie<Y;ie++){if(!ee(ie)||ee((ie-1+Y)%Y))continue;let me=ie;for(;ee((me+1)%Y)&&(me+1)%Y!==ie;)me=(me+1)%Y;const Ce=G.poly[ie],Pe=G.poly[(me+1)%Y],kt=Ce[1]-Pe[1],ke=Nk(n);if(ke<i+2||kt<2*ke+2||Math.abs(Pe[0]-Ce[0])>.6*kt)continue;const bn=Math.min(Math.max(G.y,Pe[1]+ke+1),Ce[1]-ke-1),Me=(Ce[0]+Pe[0])/2+Math.abs(bn-t/2)*3;if(Me>=A)continue;const Le=Vr=>[Ce[0]+(Pe[0]-Ce[0])*(Ce[1]-Vr)/kt,Vr],_e=Le(bn-ke),En=Le(bn+ke),Sn=Math.max(_e[0],En[0])+ke+1;S(G.poly,Sn,_e[1],En[1])&&T(N,ie,me,Math.min(_e[0],En[0])-.5,bn-ke-lh,bn+ke+lh)&&(A=Me,b=N,M=ie,x=me,w=[_e,En],C=Sn)}}),b<0)return null;{const G=l[b],N=G.poly.length;if(x!==M){const Y=[];for(let me=0;me<N;me++)(M<=x?me>M&&me<=x:me>M||me<=x)||Y.push(me);const ee=Y.map(me=>G.poly[me]),ie=Y.map(me=>me===M?-1:G.nb[me]);M=Y.indexOf(M),G.poly=ee,G.nb=ie}}const E=new Uint8Array(l.length);E[b]=1;for(const G=[b];G.length;){const N=G.pop();l[N].nb.forEach((ee,ie)=>{h(N,ie)&&!E[ee]&&(E[ee]=1,G.push(ee))})}l.forEach((G,N)=>{E[N]||(f[N]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((G,N)=>{f[N]&&(k[N]=P.length,P.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function T(G,N,Y,ee,ie,me){for(let Ce=0;Ce<l.length;Ce++){if(!f[Ce]||m[Ce]!==y)continue;const Pe=l[Ce],kt=Pe.poly.length;for(let ke=0;ke<kt;ke++)if(!h(Ce,ke)&&!(Ce===G&&(N<=Y?ke>=N&&ke<=Y:ke>=N||ke<=Y))&&d4(Pe.poly[ke],Pe.poly[(ke+1)%kt],ee,ie,me))return!1}return!0}function S(G,N,Y,ee){return[Y+s,(Y+ee)/2,ee-s].every(ie=>bf(G,N,ie)&&x_(G,N,ie)>=s)}const R=[];l.forEach((G,N)=>{if(!f[N])return;const Y=k[N];P[Y].nb=G.nb.map((ee,ie)=>h(N,ie)?k[ee]:(ee>=0&&f[ee]&&ee>N&&R.push({base:[G.poly[ie],G.poly[(ie+1)%G.poly.length]],cases:[Y,k[ee]]}),-1))});const F=[],I=l[b],$=I.poly[M],B=I.poly[(M+1)%I.poly.length];l.forEach((G,N)=>{f[N]&&G.poly.forEach((Y,ee)=>{!p(N,ee)||N===b&&ee===M||F.push({a:Y,b:G.poly[(ee+1)%G.poly.length],i:k[N],pris:!1})})});const O=(G,N)=>Math.abs(G[0]-N[0])<.01&&Math.abs(G[1]-N[1])<.01,U=[$,B];let J=B,V=[B[0]-$[0],B[1]-$[1]];for(let G=0;G<=F.length&&!O(J,$);G++){let N=null,Y=1/0;for(const ee of F){if(ee.pris||!O(ee.a,J))continue;const ie=[ee.b[0]-ee.a[0],ee.b[1]-ee.a[1]],me=Math.atan2(V[0]*ie[1]-V[1]*ie[0],V[0]*ie[0]+V[1]*ie[1]);me<Y&&(Y=me,N=ee)}if(!N)return null;N.pris=!0,U.push(N.b),J=N.b,V=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!O(J,$))return null;U[U.length-1]=$;for(const G of F)G.pris||R.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:H,bas:ne}=vy(U,w),ce=[H,ne].map(G=>{const[N,Y,ee]=G,ie=Math.hypot(Y[0]-N[0],Y[1]-N[1])<Kt.recolle,[me,Ce]=ie?[Y,ee]:[N,Y];return Ce&&Ce[0]-me[0]<-.5*Math.abs(Ce[1]-me[1])?null:me});if(!ce[0]||!ce[1]||(w=[ce[0],ce[1]],!S(I.poly,C,w[0][1],w[1][1])))return null;{const G=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-lh,Y=w[1][1]+lh;for(let ee=1;ee<U.length;ee++)if(d4(U[ee-1],U[ee],G,N,Y))return null}return{cases:P,cote:n,entree:k[b],contour:v_(U,r),bouche:w,xEntree:C,fixes:R,grille:null,creusage:{suite:Kt.suite,porte:Kt.porte}}}function b_(e,t,n,o,r,s){const i=n,a=Nk(n);if(a<r+2)return null;const c=Uk(n,o),l=Math.min(t*ra.hauteur/2,e*ra.largeur/2),f=Math.max(2,Math.floor(l/i-ra.coeur)),d=B=>(ra.coeur+B-1)*i,h=[1,ra.premier];for(let B=2;B<=f;B++){const O=h[B-1],U=2*Math.PI*(d(B)+i/2)/O,J=2*d(B)*Math.sin(Math.PI/(2*O));h.push(U>ra.dedouble*i&&J>=c?O*2:O)}const p=[0];for(let B=1;B<=f;B++)p.push(p[B-1]+h[B-1]);const m=h[f],g=(B,O)=>{const U=h[B];return p[B]+(O%U+U)%U},y=B=>m/h[B],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=B=>A+(B%m+m)%m*x,C=(B,O)=>{const U=w(O);return[b+B*Math.cos(U),M+B*Math.sin(U)]},E=(B,O)=>[b+B*Math.cos(O),M+B*Math.sin(O)],k=(B,O,U)=>{const J=Math.max(2,Math.ceil((U-O)*x*B/4)),V=w(O),H=[C(B,O)];for(let ne=1;ne<J;ne++)H.push(E(B,V+(U-O)*x*ne/J));return H.push(C(B,U)),H},P=d(f+1),T=Math.asin(a/P),S=E(P,Math.PI-T),R=E(P,Math.PI+T),F=()=>{const B=Math.max(1,Math.ceil((x/2-T)*P/4)),O=w(0),U=w(1),J=[C(P,0)];for(let V=1;V<B;V++)J.push(E(P,O+(Math.PI-T-O)*V/B));J.push(S,R);for(let V=1;V<B;V++)J.push(E(P,Math.PI+T+(U-Math.PI-T)*V/B));return J.push(C(P,1)),J},I=[];{const B=d(1),O=y(1),U=Array.from({length:ra.premier},(J,V)=>k(B,V*O,(V+1)*O));I.push({x:b,y:M,poly:U.map(J=>J[0]),nb:U.map((J,V)=>g(1,V)),arcs:U,fin:U.flatMap(J=>J.slice(0,-1))})}for(let B=1;B<=f;B++){const O=h[B],U=y(B),J=d(B),V=d(B+1);for(let H=0;H<O;H++){const ne=H*U,ce=ne+U,G=[],N=[],Y=[];if(B===f){const Pe=B===f&&H===0?F():k(V,ne,ce);G.push(Pe[0]),N.push(-1),Y.push(Pe)}else{const Pe=h[B+1]/O,kt=y(B+1);for(let ke=0;ke<Pe;ke++){const bn=k(V,ne+ke*kt,ne+(ke+1)*kt);G.push(bn[0]),N.push(g(B+1,H*Pe+ke)),Y.push(bn)}}G.push(C(V,ce)),N.push(g(B,H+1)),Y.push(null),G.push(C(J,ce)),N.push(B===1?0:g(B-1,Math.floor(H*h[B-1]/O))),Y.push(k(J,ne,ce).reverse()),G.push(C(J,ne)),N.push(g(B,H-1)),Y.push(null);const ee=[];G.forEach((Pe,kt)=>{const ke=Y[kt];ke?ee.push(...ke.slice(0,-1)):ee.push(Pe)});const ie=w(ne)+U*x/2,[me,Ce]=E((J+V)/2,ie);I.push({x:me,y:Ce,poly:G,nb:N,arcs:Y,fin:ee})}}const $=[];for(let B=0;B<m;B++){const O=I[g(f,B)].arcs?.[0];$.push({base:O,graine:s(),chute:s(),rebours:!1})}return{cases:I,cote:n,entree:g(f,0),contour:$,bouche:[R,S],xEntree:Math.max(R[0],S[0])+a+1,fixes:[],grille:null}}function x_(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=vd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function v_(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function M_(){const e=s_();if(e)return e;const t=u.width,n=u.height,o=tt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-We,xD:t+We}}let j1=0;const wy=(e,t,n)=>e+(t-e)*n,w_=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},wt=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Nl=e=>e.cote==="bleue"?-1:1;function A_(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function C_(e){let t=Ql(e);const n=Av(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Cv(t,n),o++;return Math.max(1,o)}function vv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+We;const t=u.dlLab,n=u.width+We;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function Xa(e,t,n){if(t<e.arc){const o=-Math.PI/2+Nl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Kc(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function k_(e,t){return w_(e.necrose,e.cede,t)}function Qk(e,t,n){return t>=Ee.jonction||n>=e.cede?0:k_(e,n)*(1-t/Ee.jonction*.6)}function L_(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ee.points,c=u.dlFilD,l=Math.round((o<0?Ee.cedeBleue:Ee.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Ee.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Xa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(wt(Ee.boutMin,Ee.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function E_(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=C_(e),u.dlRetrait={bleue:!1,rouge:!1},j1=u.dlS,Z())return;const t=M_();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(L_(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function S_(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Em(e){u.dlGrains.length<Ee.grains&&u.dlGrains.push(e)}function h4(e,t,n){Em({k:"fibre",cote:e.cote,x:t-Nl(e),y:n,vx:-Nl(e)*wt(15,65)/60,vy:wt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function jk(e,t,n,o,r){const s=Math.round(wt(30,42));Em({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:wt(.6,1.3)})}function Ay(e,t,n,o){Em({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(o?-30:-18,o?30:18)/60,vy:(wt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:wt(.45,1)})}function P_(e,t,n,o){const r=Math.round(wt(Ee.poussiereTientMin,Ee.poussiereTientMax)),s=r+36;Em({k:"cendre",cote:e.cote,x:t,y:n,vx:wt(-6,6)/60,vy:(wt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:wt(.5,1.1),tient:r,suit:o})}function Cy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Gk(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Ee.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Nl(e):-Nl(e);s.px=s.x-a*Ee.fouet*i*n}}function Gk(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+wt(Ee.boutVieMin,Ee.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function T_(e,t,n){const o=u.height,r=u.dlS,s=vv(e),i=t.xPente-Ad(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:wy(Md(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:wy(wd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&Gk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Cy(e,n))}function D_(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(wt(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(wt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+wy(Ee.defaitMin,Ee.defaitMax,z(i,0,1))*wt(.85,1)}}function B_(e,t){const n=u.dlS,o=u.dlXG,r=u.width+We,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Ad(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Md,wd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function R_(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function F_(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=j1-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+We;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&bf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of B_(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(R_([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ee.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?P_(e,y+wt(-1.2,1.2),b+wt(-1.2,1.2),a):Ay(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=wt(10,50)/60;jk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function $_(e,t,n){const o=e.pts.length-1,r=Nl(e),s=1/(60*Ee.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Ee.sous;f++){for(let d=0;d<=o;d++){if(Kc(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ee.bombe:-r*Ee.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Ee.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Ee.tordY*Math.sin(9.1*l+C)}const b=p?Ee.amortiChute:Ee.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Ee.g+y)*i}for(let d=0;d<Ee.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*Qk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Ee.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);Kc(e,h,t)?[p.x,p.y]=Xa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Kc(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Ee.lisse,g=((d.y+p.y)/2-h.y)*Ee.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);Kc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function I_(e,t,n){const o=vv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*A_(t/Math.max(1,Ee.decolle*u.dlFilD)),e.sHaut>=e.long&&Cy(e,t)):n?T_(e,n,t):Cy(e,t),e.lache<0)){const[s,i]=Xa(e,e.sHaut,o);if(e.sHaut>0&&h4(e,s,i),e.sBas<e.long){const[a,c]=Xa(e,e.sBas,o);h4(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&D_(e,t);const r=e.pts.map(s=>[s.x,s.y]);if($_(e,t,o),e.cote==="rouge"&&n&&F_(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Ee.jonction));jk(e,s.x,s.y,wt(-18,18)/60,wt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Ay(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Ay(e,c,l,!0)}}function q_(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function __(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)I_(r,e,t);u.dlFils=u.dlFils.filter(r=>!q_(r,e));const n=u.dlS-j1;j1=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Sm=6,zk=Math.PI/6,p4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Uh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function m4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function g4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Vk(e,t,n,o,r){const s=m4(e,t,n),i=m4(e,t,o),a=g4(e,t,n),c=g4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Mv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const O_=Math.PI/9;function G1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Mv(e[a-n],e[a],e[a+n]),s>O_))break}return r}function y4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Mv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Uh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(G1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(G1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...Vk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function b4(e,t,n=Sm){const o=Uh(e),r=Uh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,G1(a,c,-1,l),G1(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Uh(a),h=Vk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const x4=()=>!1;function U_(e,t=Sm,n=!1,o=zk,r=x4,s=x4){const i=[];for(const a of e){const c=i[i.length-1];(!c||!p4(c,a))&&i.push(a)}if(n){for(;i.length>2&&p4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return y4([d,...h,d],t,o,r,s)}return i.length<3?i:y4(i,t,o,r,s)}const N_=.12,v4=.14;function M4(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function Jk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Q_(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function j_(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Q_(Jk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-v4,Math.min(v4,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*N_}}}const We=.75,cr=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function Ka(){return re.boule+.75}function G_(e){return Math.max(0,(e-2*Ka()-1)/2)}function z_(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+We,xPente:Math.min(l-n,Math.max(n,e*re.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function w4(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=$0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+We,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const V_=["rectangle","grille","voronoi","rond"];function J_(e,t=qe){const n=V_.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*W_(e,t,n,o,r){if(o==="rond"){const i=b_(e,t,n,Ka(),Re,r);if(i)return{plan:w4(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=y_(e,t,n,o,r,Ka(),Re);if(a)return{plan:w4(e,t,a),forme:a};yield}const s=z_(e,t,n);return{plan:s,forme:l_(s)}}let Wk=null;function Xae(e){Wk=e}function Md(e,t,n){return n>=e.xBouche?null:Hk(e,n,t/2-e.demi,e.milieu-e.g)}function wd(e,t,n){return n>=e.xBouche?null:Hk(e,n,t/2+e.demi,e.milieu+e.g)}function Ad(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Hk(e,t,n,o){const r=Ad(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const xl=e=>1<<e;function wv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function A4(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of wv(e,s))e.ouvert[s]&xl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Za(e,t){const n=e.cases[t];return[n.x,n.y]}function H_(e,t){return wv(e,t).filter(([,n])=>e.ouvert[t]&xl(n)).length}function Y_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],T=wv(e,P).filter(([F])=>!l[F]);if(!T.length){f.splice(k,1);continue}const[S,R]=T[Math.floor(t()*T.length)];c[P]=c[P]|xl(R),c[S]=c[S]|xl(s[S].nb.indexOf(P)),l[S]=1,f.push(S)}const d=A4({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&H_({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=A4({cases:s,ouvert:c},p),g=My(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=$0(g),A={x0:y,y0:b,x1:M,y1:x},w=vy(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((T,S)=>{if(!(c[P]&xl(S)))return;const R=k.poly[(S+1)%k.poly.length];C=Math.min(C,Math.hypot(R[0]-T[0],R[1]-T[1]))})});const E={cases:s,cote:e.cote,ploie:G_(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:G2(s.map(k=>$0(k.fin??k.poly)),A,e.cote,0),seauxMurs:G2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=eO(E,e.fixes,t),E.joints=X_(E.murs,g),e.grille||(E.contour=Z_(e.contour,E.joints),E.enroule=vy(My(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=G2(E.murs.map(k=>$0(k.base)),A,e.cote,2*Ka()+E.ploie),E}function X_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=vd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function K_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Yk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Z_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function eO(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=Za(e,e.entree),[d,h]=Za(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=E[0],[T,S]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(T-d,S-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&xl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function ec(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const T=Math.pow(Math.sin(Math.PI*P),1.3),S=Math.sin(Math.PI*P+o*.03+t*6);return r*n*T*(.8*x+.2*S)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const T=P/s,S=A(T);w.push([i+f*T+p*S,a+d*T+m*S])}return w}const C=[0];for(let P=1;P<e.length;P++){const[T,S]=e[P-1],[R,F]=e[P];C.push(C[P-1]+Math.hypot(R-T,F-S))}const E=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const T=P/s,S=T*E;for(;k<e.length-1&&C[k]<S;)k++;const[R,F]=e[k-1],[I,$]=e[k],B=Math.hypot(I-R,$-F)||1,O=P===s?1:(S-C[k-1])/B,U=A(T);w.push([R+(I-R)*O-($-F)/B*U,F+($-F)*O+(I-R)/B*U])}return w}function Cd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(z((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function Xk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function C4(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=Xk(e,t,s,i,a,c);l&&o(l)}}function Kk(e){return Math.ceil(Lm(e)/4)}function tO(e,t,n,o,r){const s=Ka(),i=e.ploie,a=Ok(e.seauxMurs,t.x,t.y);for(const c of e.contour)C4(t,s,ec(c.base,c.graine,n,o,i,Kk(c.base)),r);for(const c of a){const l=e.murs[c];C4(t,s,ec(l.base,l.graine,n,o,i),r)}nO(e,t,s)}function nO(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=vd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=bf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function oO(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,tO(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*l,i.vy-=(1+re.rebond)*d*f)});return i}function Ra(e){return e.cote*.42}function rO(e,t,n){const[o,r]=Za(e,e.sortie);return Math.hypot(t-o,n-r)<Ra(e)}function z1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>ec(l.base,l.graine,t,n,o,Kk(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Yk(e,g[0],g[1])||Mv(p[p.length-2],g,m[1])<=zk)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=b4(s[f],s[l]);continue}const[y,b]=b4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Zk(e,t,n){return My(z1(e,t,n),e.contour.map(o=>o.rebours))}function eL(e,t,n){const o=re.sortie,r=Ra(e);if(n<o.effaceFin){const[a,c]=Za(e,e.sortie),l=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*cr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Pm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return sO(h)}function sO(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function iO(e,t,n){return t+n>=e.xGoulot}function aO(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return cr(Math.min(1,e/re.paniqueMonte))}return 0}function cO(e){return e.xEntree-Ka()+.5}function tL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Md(e,t,f+m),y=wd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[l,p]}function Av(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function Cv(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function kd(e){const t=1-u.dlS/Ql(e);return z((t-.45)/.5,0,1)}function nL(e,t){return cr((e-.1-.6*t)/.3)}function lO(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,xn=null,pc(),wm()}let xn=null;function uO(){const e=u.width,t=u.height;if(xn&&(xn.W!==e||xn.H!==t)&&(xn=null),!xn){const n=b1("formeDedale"),o=Wk??J_(u.dlForme,n),r=b1("dedale");xn={W:e,H:t,forme:o,rng:r,essais:W_(e,t,oL(re.cases),o,r),trace:null}}if(!xn.trace){const n=xn.essais.next();return n.done&&(xn.trace=n.value),!1}return!0}function oL(e){return e[Math.min(u.dlCompte,e.length-1)]}function fO(){const e=uO(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<re.blanc||!e||!xn?.trace)return;const{plan:o,forme:r}=xn.trace;u.dlForme=xn.forme,u.dlPlan=o,u.dlLab=Y_(r,xn.rng),xn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Ql(o),u.dlXG=-We,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(oL(re.chrono)*60),u.dlChrono=u.dlChronoMax,E_(o)}function Ql(e){return u.width+We-e.xPente+Ad(e)+10}function Ld(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,S_(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,ud(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=S8,u.invulnTimer=90)}function dO(e){(u.dlBoule>0||hO(u.dlS,Av(Ql(e),u.currentSpeed))<=re.mue+re.roulade||iO(e,u.birdX-u.dlS,Re))&&rL()}function hO(e,t){let n=0;for(;e>0&&n<1e4;)e=Cv(e,t),n++;return n}function rL(){const e=u.dlBoule+1/re.mue;u.dlBoule=e>1-1e-9?1:e}function pO(){return Re+(Ka()-Re)*u.dlBoule}function mO(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Md(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:wd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function gO(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const l=Math.hypot(c.vx,c.vy);l>re.vMax&&(c.vx*=re.vMax/l,c.vy*=re.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of mO(e,t,n,o,c.x,a)){const w=Xk(c,a,b,M,x,A);w&&f(w)}const[h,p]=tL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function yO(e,t,n,o){const r=u.birdX,s=u.birdY;dO(e);const i=pO();if(u.dlBoule>0){const a=o>1?1/o:1,c=gO(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Pm(u.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=Ai*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=tL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function bO(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Yx(u)&&(u.dlTimer--,u.dlTimer<=0&&lO());return}if(u.dlPeurT++,u.dlPhase==="calme"){fO();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Ld(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=Cv(u.dlS,Av(Ql(o),u.currentSpeed));const i=1-u.dlS/Ql(o);u.dlXG=-We+(cO(o)+We)*i,yO(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/re.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){rL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=oO(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Cd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Pm(u.dlRot,l.x-a,l.y-c,re.boule),rO(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*re.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=Za(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-cr((s/re.porte-.05)/.4),s>=re.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,wO(r));return}if(u.dlPhase==="teleporte"){AO(r,s);return}xO(s)}function xO(e){const t=xr;if(e===t.detache&&(TC()||(u.lives--,u.lives>0&&u.coups++),w$(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){kv(e),e>=t.finPartie&&(u.lives=0,Ui(),Ld(!1),mc.onDeath());return}e>=t.detache&&!Z()&&u.porteur?vO(e):MO(e)}function vO(e){const t=xr,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)$C(n,o,r);if(e<t.accroche){kv(e);return}const[s,i]=b$(n,o,r);e>t.accroche&&(u.dlRot=Pm(u.dlRot,s-u.birdX,i-u.birdY,re.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+re.boule*3?0:1,e>=di.mue&&(u.dlBoule=Math.max(0,1-(e-di.mue)/t.formation)),e>=di.mueFin&&(u.lookX=0,u.lookY=-1),e>=di.vol&&Ld(!0)}function MO(e){const t=xr.repli;if(e<t.remonte){kv(e);return}u.dlEchelle=1,pm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Ld(!0)}function kv(e){e<=re.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+re.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function wO(e){const t=Cd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...z1(e,t,n).map((r,s)=>M4(r,e.contour[s].chute)),...e.murs.map(r=>M4(ec(r.base,r.graine,t,n,o,10),r.graine))]}function AO(e,t){const n=re.sortie,o=eL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+We+.5}:null;for(const a of u.dlDebris)j_(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ra(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Pm(u.dlRot,c-u.birdX,0,re.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Ld(!0)}const Tm=-1,sL=-2,k4=new WeakMap;function Ni(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function CO(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const uh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function kO(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=vd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function LO(e,t){const n=t[0],o=t[t.length-1],r=CO(t);for(const a of Ok(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(uh(l,n)&&uh(f,o)||uh(l,o)&&uh(f,n))return a}let s=sL,i=.05;return e.contour.forEach((a,c)=>{const l=kO(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function EO(e,t){const n=Lm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function iL(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ni(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function aL(e,t,n,o){const r=iL(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function cL(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function lL(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function L4(e,t,n){const o=Ni(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const SO=.7;function E4(e,t,n){const o=Ni(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>SO*Math.abs(i-r)}function Ed(e){const t=k4.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Lm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Tm:LO(e,Ni(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=$0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=aL(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:EO(Ni(l,h[1].k),1.5),yc:h[1].y})}),k4.set(e,a),a}function Sd(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-re.effondre):0}function S4(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return kd(e)>0;case"jeu":case"porte":return!0;case"effondre":return Sd()===0;default:return!1}}function Dm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return cr(kd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-cr(Sd()/(Cn.retombee*60));default:return 0}}function PO(){const e=u.dlLab,t=Dm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Ed(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||bf(l,f-n,d)||bf(l,f-n,d-h))}}const fh=0,ky=1,a0=2,vl=3,mr=Cn.gouttes*2,TO=169,P4=1.2,DO=.035;function uL(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const fL=(()=>{const e=uL(53);return Array.from({length:mr},()=>({l:4+e()*5,v:e()}))})();function BO(){return{lab:null,alea:uL(4321),x:new Float32Array(mr),y:new Float32Array(mr),al:new Float32Array(mr),mode:new Uint8Array(mr).fill(vl),dir:new Int8Array(mr),cible:new Float32Array(mr),ici:new Int16Array(mr),bord:new Int16Array(mr)}}function dL(e){return Math.min(mr,Math.round(Cn.gouttes*e.cases.length/TO))}function hL(e,t,n,o){return ec(e.base,e.graine,t,n,o,e.n)}function pL(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=hL(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:cL(h,t)}function mL(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(L4(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Tm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return L4(f,p,d)?{i:l,k:p,passe:!0}:null}function RO(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(E4(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=mL(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(E4(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Tm)return{d:b,ligne:Ni(A,x.k)};if(w===sL)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=FO(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const T4=1.5;function FO(e,t){const[n,o]=lL(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-T4){a=d;continue}a=f===h?l:l+(d-l)*(i-T4-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function D4(e){e.lab=null,e.mode.fill(vl),e.al.fill(0)}function $O(e){const t=u.dlLab;if(!t){e.lab&&D4(e);return}e.lab!==t&&(D4(e),e.lab=t);const n=Dm(),o=Sd()>0,r=Ed(t),{cases:s}=t,i=dL(t),a=Cd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>pL(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+fL[p].v*.8)*Cn.chute;if(m===vl){if(n<=0||o||e.alea()>DO)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),E=iL(s[M],C)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,E.y):E.y)+2,e.mode[p]=fh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?vl:fh;continue}if(m===fh){const M=e.x[p];let x=e.y[p]+y;const A=aL(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=a0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-P4;if(x>=C){x=C;const E=RO(t,r,b,A.k,e.alea);E?(e.mode[p]=ky,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=a0}}else x>=A.y&&(w===Tm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=a0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===ky){const M=e.dir[p],x=e.x[p]+M*Cn.glisse;let A=b,w=e.bord[p],C=!1;for(let E=0;E<32;E++){const[k,P]=lL(Ni(s[A],w));if(M<0?x>=k:x<P)break;const T=mL(t,r,A,w,M);if(!T){C=!0;break}A=T.i,w=T.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=a0;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,x,cL(Ni(s[A],w),x))-P4);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=fh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=vl)}}}function IO(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?kd(e):1,s:t?u.dlS:0,tau:Sd(),mol:Cd(),q:u.dlJeuT,reduit:Z()}}const B4=14;function qO(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Lm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function _O(e,t){const n=Ed(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:nL(t.f,a.rang);d>.001&&i.push(qO(a.base,d));continue}const c=hL(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=B4*(1-Math.exp(-l/B4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const gL=5;function OO(e,t,n,o){const r=Ed(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:pL(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Cn.respire*.35*Math.sin(n*.021+i*1.7),p=Cn.brumeHaut*e.cote*h*(1-o/gL),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function UO(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Zk(e,t.mol,t.q)]}const Pn=16,z2=8,V2=4;let Kr=null;function NO(e,t){if(!Kr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Kr={c:n,x:o}}return(Kr.c.width!==e||Kr.c.height!==t)&&(Kr.c.width=e,Kr.c.height=t),Kr.x}function Qu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function QO(e,t){const n=u.dlLab,o=u.dlPlan,r=Dm();if(!n||!o||r<=.001)return;const s=Ed(n),i=IO(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Zk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:UO(n,i))Qu(e,[F],m,g),e.fill();e.globalAlpha=1;const b=c>0?cr(c/(Cn.retombee*60)):0,M=l?1:1+(Cn.resserre-1)*(1-r),x=Cn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Cn.flou,C=Math.ceil((h+2*Pn)*w),E=Math.ceil((p+2*Pn)*w),k=NO(C,E);if(!k||!Kr)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,E),k.setTransform(w,0,0,w,(Pn-f)*w,(Pn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),Qu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:T,debout:S}=_O(n,i);for(let F=0;F<z2;F++){const I=(F+1)*x/z2;k.globalAlpha=.04+.42*(1-F/z2),k.lineWidth=I,Qu(k,T,0,I/2),k.stroke()}for(let F=0;F<V2;F++){const I=(F+1)*x*.5/V2;k.globalAlpha=(.06+.5*(1-F/V2))*Cn.debout,k.lineWidth=I,Qu(k,S,-I/2,0),k.stroke()}for(let F=0;F<gL;F++)k.globalAlpha=Cn.brume*.24*(a?r:1),Qu(k,OO(n,i,t.image,F)),k.fill();P&&k.restore();const R=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,I)=>R.addColorStop(I/Math.max(1,t.teintes.length-1),F)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=R,k.fillRect(f-Pn,d-Pn,h+2*Pn,p+2*Pn),e.globalAlpha=A,e.drawImage(Kr.c,0,0,(h+2*Pn)*w,(p+2*Pn)*w,m+f-Pn+i.s,g+d-Pn,h+2*Pn,p+2*Pn),e.globalAlpha=1}function jO(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Sd()>0?1:Dm();if(a<=0)return;const c=dL(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===vl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=fL[p].l;e.moveTo(g,y),t.mode[p]===ky?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===a0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Cn.encreGouttes*a*d/f),e.stroke())}}const J2=2026,GO=7e3,zO=2200,dh=1500,R4=10,Ml=.4,VO=2,JO=8e6;function WO(e,t,n){return n*Ml+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function HO(e,t,n){const o=e*2*t*(1+2*Ml),r=Math.min(VO,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(JO/o)):r}function*YO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Ml),i=HO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=Zo(J2),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Be.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+C,0,b+E,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-x,M+C-x,2*x,2*x)}},h=b=>WO(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Be.nebuleuses[0]:Be.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Be.lueurs[0]:Be.lueurs[1],.07),b%R4===R4-1&&(yield)}for(let b=0;b<GO;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Be.etoiles[0]:Be.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%dh===dh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Be.poussiere,.5)}yield;for(let b=0;b<zO;b++){c.fillStyle=`rgba(${Be.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%dh===dh-1&&(yield)}const p=r*.3,m=n*Ml+n*.22,g=n*.07;XO(c,r,s,{x:p,y:m,r:g},Zo(J2+1)),yield,KO(c,p,m,g,i,Zo(J2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Ml,densite:i}:null}function XO(e,t,n,o,r){const s=Be.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Be.etoiles[0]:Be.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function KO(e,t,n,o,r,s){const i=Be.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Be.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Be.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,E=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Zr=Be.filantes;function ZO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Zr.periode),r=Math.max(0,Zr.periode-Zr.duree),s=o*Zr.periode+K(8,o,0,0)*r,i=(e-s)/Zr.duree;if(i<0||i>1)return null;const a=K(8,o,1,0)<.5?-1:1,c=.25+K(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Zr.course*t,h=a>0?t*(.08+K(8,o,3,0)*.55):t*(.37+K(8,o,3,0)*.55),p=n*(.06+K(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=Zr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function eU(e,t,n,o,r,s){const i=ZO(t,r,s);if(!i||i.eclat<=.01)return;const a=Be.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Zr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=Zr.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const Ly=375,tU=(e,t,n)=>e+(t-e)*n,nU=(e,t)=>(e%t+t)%t,V1=4;function yL(){return{debut:Ye,fin:Tr()}}const oU=Array.from({length:V1},yL);function Lv(e){return oU[e]??yL()}function rU(e,t){const{debut:n,fin:o}=Lv(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function sU(e,t){return t>=Lv(e).fin}function bL(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function iU(e,t,n,o,r){return r.vit[e]*(n.d0+bL(o,t))/n.s0}function aU(e,t,n){const o=e.cretes[t],r=nU(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return tU(o[s],o[s+1],r-s)}function cU(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function lo(e){const t=e.y+e.h*q.horizon,n=e.y+e.h*q.bas,o=q.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-q.boule),zb:o}}function Fa(e,t){const n=(t-e.za)/q.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Bm(e,t){const n=q.longueur,o=Math.floor((e+q.proche)/n-1)+1,r=Math.ceil((e+q.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+q.profondeur,f=oC({avance:e}),d=zg(c,f),h=C1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=M=>M*n+n/2-q.entree,g=M=>Eo.courbe*(zg(c,m(M))-d),y=M=>Eo.courbe*(C1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(l-p*n),i[b(p)]=-y(p)*(l-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max(q.proche,l),d=Math.min(q.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/q.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Ev(e,t){const n=oC(e),o=-(zg(e.table,n)/(Math.PI/2)*t.w*Eo.glisse),r=C1(e.table,n)/(Math.PI/4)*t.h*Eo.leve*Eo.glisse,s=Ml*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Rm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*_:0,r=JR(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*q.boule/s}}function lU(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*_):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const mt=(e,t)=>`rgba(${e.join(",")},${t})`,F4=4,$4=.03,ju=3,uU=.012,c0=(e,t)=>(e%t+t)%t,Ss=10.5,Sv=.4,xL=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Pv=xL(W),ma=xL(He),fU=Pv.map((e,t)=>Math.round(e+(ma[t]-e)*.42)),dU=Pv.map((e,t)=>Math.round(e+(ma[t]-e)*.21));function Fm(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-rn.ecrase,1+rn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(W);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,mt(fU,.85*rn.volume)),l.addColorStop(.45,mt(dU,.5*rn.volume)),l.addColorStop(1,mt(Pv,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?lR(r.balle,r.w,_*rn.flou*y):r.balle,M=rn.couture.force*(y?.4:1)/(f>1?1.25:1);fR(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=rn.couture.large*o*[.55,.8,1][A],e.strokeStyle=mt(ma,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,mt(q.sombre,0)),l.addColorStop(1,mt(q.sombre,.85*rn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,mt(q.lumiere,.55*rn.verre)),l.addColorStop(1,mt(q.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,mt(ma,.35*rn.reflet)),l.addColorStop(1,mt(ma,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,mt(ma,.9*rn.reflet)),l.addColorStop(1,mt(ma,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Sv,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function hU(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=lm(e.roulis),s=nC(e)%1*q.longueur/e.vitesse,i=Math.max(0,1-9*s),a=rn.cahots*t*Math.sin(Math.PI*i),c=rn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function pU(e,t,n){return new DOMMatrix().translateSelf(t.x+c0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function mU(){return q.voile*q.paroi.voile}function Ey(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:Qx(t.sortie,r).verre,a=fm(t),c=s?[...s.lignes]:Array.from({length:q.paroi.lignes.n},($,B)=>hR(t.eclat,t.sortie,B,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map($=>$/l),h=d.every($=>$===d[0]),p=t,m=lo(n),{cx:g,cy:y,f:b}=m,M=q.cases,x=q.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=q.paroi,E=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=($,B,O,U=1)=>g+b*(U*Math.cos($)+O)/B,P=($,B,O,U=1)=>y-b*(U*Math.sin($)+O)/B,T=[],S=Bm(p.avance,p);for(const $ of S){const{k:B,z0:O,z1:U,fondu:J}=$;if(o&&b/U>o.rayonMax)continue;const[V,H]=Fa($,O),[ne,ce]=Fa($,U),G=Pr(p,B),N=Pr(p,B-1),Y=Me=>!!G&&G.trous[c0(Me,M)]===1,ee=Me=>!!N&&N.trous[c0(Me,M)]===1,ie=Me=>{const Le=Me*A+p.tour,_e=Le+A;e.moveTo(k(Le,O,V),P(Le,O,H)),e.lineTo(k(_e,O,V),P(_e,O,H)),e.lineTo(k(_e,U,ne),P(_e,U,ce)),e.lineTo(k(Le,U,ne),P(Le,U,ce)),e.closePath()};e.beginPath();for(let Me=0;Me<M;Me++)Y(Me)||ie(Me);e.fillStyle=mt(q.verre,mU()*J*f),e.fill();const me=Math.pow(Math.max(0,1-O/q.loin),E.fuite)*J;for(const Me of h?[-1]:d.map((Le,_e)=>_e)){const Le=d[Math.max(0,Me)];if(me*Le<=.01)continue;const _e=Sn=>{e.beginPath();for(let Vr=0;Vr<E.n;Vr++){if(Me>=0&&Vr!==Me)continue;const na=p.tour+(Vr+.5)*Math.PI*2/E.n+Sn;Y(Math.floor(c0(na-p.tour,Math.PI*2)/A))||(e.moveTo(k(na,O,V),P(na,O,H)),e.lineTo(k(na,U,ne),P(na,U,ce)))}},En=Math.max(E.fine,Math.min(E.epaisse,E.largeur/O));_e(0),e.lineWidth=En,e.strokeStyle=mt(q.clair,E.force*me*Le),e.stroke(),_e(E.filet.ecart),e.lineWidth=Math.max(E.fine*.7,En*E.filet.largeur),e.strokeStyle=mt(q.clair,E.filet.force*me*Le),e.stroke()}const Ce=B*x-p.avance,Pe=(O+U)/2;if(G?.givre&&Ce>q.proche&&Pe<q.givre){const Me=Math.min(1,(q.givre-Pe)/2)*J*f,Le=1/Ce,_e=1/(Ce+x),En=($.xb-$.xa)/x,Sn=($.yb-$.ya)/x,Vr=$.xa-En*$.za,na=$.ya-Sn*$.za,Du=(Te,Ru)=>g+b*En+b*(Math.cos(Te*A+p.tour)+Vr)*(Le+(_e-Le)*Ru),Bu=(Te,Ru)=>y-b*Sn-b*(Math.sin(Te*A+p.tour)+na)*(Le+(_e-Le)*Ru),{pointes:Gn,cristaux:Jr}=G.givre;e.beginPath();for(let Te=0;Te+5<Gn.length;Te+=6)e.moveTo(Du(Gn[Te],Gn[Te+1]),Bu(Gn[Te],Gn[Te+1])),e.lineTo(Du(Gn[Te+2],Gn[Te+3]),Bu(Gn[Te+2],Gn[Te+3])),e.lineTo(Du(Gn[Te+4],Gn[Te+5]),Bu(Gn[Te+4],Gn[Te+5])),e.closePath();e.fillStyle=mt(q.pointe,.18*Me),e.fill(),e.lineWidth=.8,e.strokeStyle=mt(q.pointeTrait,.6*Me),e.stroke(),e.beginPath();for(let Te=0;Te+3<Jr.length;Te+=4)e.moveTo(Du(Jr[Te],Jr[Te+1]),Bu(Jr[Te],Jr[Te+1])),e.lineTo(Du(Jr[Te+2],Jr[Te+3]),Bu(Jr[Te+2],Jr[Te+3]));if(e.strokeStyle=mt(q.cristal,.85*Me),e.stroke(),Pe>.5){const[Te,Ru]=Fa($,Pe);for(let Kd=0;Kd<M;Kd++)Y(Kd)&&T.push([B,Kd,Pe,Te,Ru])}}const kt=c0(B,C.joint)===0&&(s?s.joint($.za):z8(p.eclat,p.jointsAvant,B,$.za,r)==="la"),ke=Me=>{e.beginPath();for(let Le=0;Le<M;Le++){const _e=Le*A+p.tour;!Me&&Y(Le)!==Y(Le-1)&&(e.moveTo(k(_e,O,V),P(_e,O,H)),e.lineTo(k(_e,U,ne),P(_e,U,ce))),(Me?!(Y(Le)&&ee(Le)):Y(Le)!==ee(Le))&&(e.moveTo(k(_e,O,V),P(_e,O,H)),e.lineTo(k(_e+A,O,V),P(_e+A,O,H)))}},bn=Math.max(.3,Math.min(2.4,1.4/O));for(const Me of kt?[!1,!0]:[!1]){const Le=Me?C.jointForce:1;ke(Me),e.lineWidth=(Me?bn*.6:bn)+1.4,e.strokeStyle=mt(q.clair,q.lisere*Le*J*f),e.stroke(),e.lineWidth=Me?bn*.6:bn,e.strokeStyle=mt(q.sombre,.95*Le*J*f),e.stroke()}}if(T.length&&!Z()){const $=p.age*_,B=Array.from({length:F4*ju},()=>[]);let O=0,U=0;const J=(H,ne,ce,G)=>{const N=Math.max(q.proche,ne);G.push(k(H,N,O,ce),P(H,N,U,ce))};for(const[H,ne,ce,G,N]of T){O=G,U=N;const Y=(ne+.5)*A+p.tour,ee=Math.pow(Math.max(0,1-ce/q.loin),1.2)*.45*q.brume;for(let ie=0;ie<q.filets;ie++){const me=ns(H,ne,20,ie),Ce=ns(H,ne,21,ie),Pe=ns(H,ne,22,ie),kt=($*.42+ie/q.filets+Pe)%1,ke=.42*Math.sin(Math.PI*kt)*ee*Math.min(1,ce/3);if(ke<uU)continue;const bn=Math.max(.8,Math.min(3.5,5/ce))*(.6+Ce),Me=[];for(const En of[Math.max(0,kt-.05),kt])if(En<.72){const Sn=Mt(En/.72);J(Y+(me-.5)*A*5*(1-Sn),ce+(Ce*1.6-.3)*x*5*(1-Sn),.97,Me)}else{const Sn=(En-.72)/.28;J(Y+(Pe-.5)*A*.8*Sn,ce+(Pe-.5)*x*Sn,1+Sn*.9,Me)}if(Math.hypot(Me[2]-Me[0],Me[3]-Me[1])<1)continue;const Le=Math.min(F4-1,Math.floor(ke/$4)),_e=Math.min(ju-1,Math.floor(bn/1.4));B[Le*ju+_e].push(...Me)}}e.lineCap="round",e.strokeStyle=mt(q.brumeTeinte,1);const V=e.globalAlpha;B.forEach((H,ne)=>{if(H.length){e.globalAlpha=V*f*(Math.floor(ne/ju)+.5)*$4,e.lineWidth=(ne%ju+.5)*1.4,e.beginPath();for(let ce=0;ce+3<H.length;ce+=4)e.moveTo(H[ce],H[ce+1]),e.lineTo(H[ce+2],H[ce+3]);e.stroke()}}),e.globalAlpha=V,e.lineCap="butt"}const R=Rm(p,m),F=lU(p,Z()),I=e.globalAlpha;if(e.globalAlpha=I*F*f,F>0&&(o?.zephyr??!0)){const $=Z(),B=hU(p,R.r,$||p.chute>=0),O=R.x+B.x,U=R.y+B.y,J=R.r,V=()=>Fm(e,O,U,J,{balle:p.balle,w:Jx(p),contact:lm(p.roulis),lisere:p.eclair>0?_x:He});o?.balle?o.balle(e,O,U,J,V):V()}e.globalAlpha=I,e.restore()}const xf=Math.PI*2,vL=(e,t,n)=>Math.max(t,Math.min(n,e)),Sy=e=>{const t=vL(e,0,1);return t*t*(3-2*t)};function gU(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function ML(e,t,n,o=!1){const r=lo(n);return FI(o?Math.min(e,dk):e,t,{x:r.cx,y:r.cy})}function yU(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=lo(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-zr)*_;return{...a,couvre:!0,decal:I4(e,n,o),ciel:c}}case"retour":return{...a,decal:I4(e,n,o)};default:{const c=ar(e.gcT),l=ML(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=l.r>0?(1-Sy((l.r-.85*d)/(.25*d)))*gk(e.gcT)*(1-c.entree):0;return{...a,sphere:l.r>0?l:null,echelle:l.r/md(t,i),couvre:f>=1||l.r>0&&gU(l,t),fondu:f,anneau:Math.min(1,Fl.anneau*h*(1+r)),largeur:Et.point.contour*t.h/oe.ecranRef,fil:Fl.fil*(1-Sy(c.entree/.6))}}}}function I4(e,t,n){const o=e.gcTube,r=o?Ev(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-zr)*_*q.derive)+r.x,y:r.y}}function wL(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Fl.pluie;return Sy((e.gcT*_-t)/(n-t))}case"retour":return aq(Math.max(0,e.gcRetour)*_);default:return 1}}function Tv(e=u){return e.gcPhase!=="none"}const Gu=3;function bU(e=u,t=null){const n=o=>Math.round(vL(o,0,1)*8)*Gu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Gu]:sU(V1-1,e.gcT)?[3*Gu]:[];case"tube":case"choix":return[Gu];case"retour":return[2*Gu,n(Ak(Math.max(0,e.gcRetour)*_))];default:return[]}}const AL=[1024,512,256,128,64];let Br=null,l0=null,J1="",jl=[],Nh="",Qc=null;function Dv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(pU(e,{x:0,y:0},r)))}function*xU(e,t,n){const o=[];let r=null;for(const s of AL){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Dv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,xf),a.fill(),r=i,o.unshift(i),yield}CL(jl),jl=o}function CL(e){for(const t of e)t.width=0}function vU(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==J1&&(J1=r,Nh="",Qc=null,l0=YO(e,t.w,t.h,o)),l0){const a=l0.next();a.done&&(Br=a.value,l0=null);return}if(!Br||!n.sphere)return;const s=md(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Nh&&(Nh=i,Qc=xU(Br,n.fond,s)),Qc&&Qc.next().done&&(Qc=null)}function MU(){Br=null,l0=null,J1="",CL(jl),jl=[],Nh="",Qc=null}function wU(e,t,n,o,r=0){if(u.gcPhase==="none")return J1&&MU(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=yU(u,s,i,Z(),r);return a&&vU(e,s,a),a}function Bv(e,t,n,o,r,s,i,a){Br?(Dv(Br,n,o,t.fond,t.decal),e.fillStyle=Br.motif):e.fillStyle=Be.fond,e.fillRect(r,s,i,a)}function AU(e,t,n){e.fillStyle=Be.fond,e.fillRect(0,0,t,n)}function CU(e,t,n,o){const r=t.sphere;Bv(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&eU(e,t.ciel,0,0,n,o)}function kU(e,t,n,o){Bv(e,t,t.fond,1,0,0,n,o)}function LU(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=jl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=AL[0]&&!jl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,xf),Br&&!c?(Dv(Br,s,t.echelle,t.fond,t.decal),e.fillStyle=Br.motif):e.fillStyle=Be.fond,e.fill()}if(t.anneau>.004&&EU(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Fl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,xf),e.lineWidth=Fl.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Bv(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function EU(e,t,n,o){const[r,s,i]=Fl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,xf),e.arc(t.x,t.y,t.r,0,xf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const q4=Math.PI*2,Qh=(e,t,n)=>Math.max(t,Math.min(n,e)),_4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],jh=(e,t=1)=>`rgba(${Math.round(Qh(e[0],0,255))},${Math.round(Qh(e[1],0,255))},${Math.round(Qh(e[2],0,255))},${t})`,an=4,W2=3;function SU(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const l=q4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(l*t+q4*dv(e,c,31,7))}),r*xe.monts.ondulation*o}function PU(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-an;f<=t+an;f+=an){const d=f+o.dec;c.push(o.crete(d)+SU(o.i,d,o.per,s)+i-a*f)}const l=(f,d)=>{e.beginPath(),d&&e.moveTo(-an,n+20),c.forEach((h,p)=>e.lineTo(-an+p*an,h+f)),d&&(e.lineTo(t+an,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<W2;h++){const p=1-(h+1)/W2;e.globalAlpha=d>0?1-p/d:1,d=p,l(f*(h/(W2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=jh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,l(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function TU(e,t,n,o,r,s,i,a,c){const l=e.globalAlpha;if(a){const C=Ak(o);if(C<=0)return;e.globalAlpha=l*C,c(e),e.globalAlpha=l;return}const f=n/375,d=I1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=C=>{const E=[];for(let k=-an;k<=t+an;k+=an)E.push(d.y+XI(k,f)+C);return E},y=(C,E)=>{if(e.beginPath(),C.forEach((k,P)=>e.lineTo(-an+P*an,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-an+k*an,E[k]);else e.lineTo(t+an,n+2),e.lineTo(-an,n+2);e.closePath()},b=_4(r,s,Qh(d.y/n,0,1)),M=_4(b,i,-.6),x=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,jh(M,0)),A.addColorStop(1,jh(M,1)),e.fillStyle=A,y(g(-p-m),x),e.fill();const w=g(0);e.fillStyle=jh(M),y(x,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const O4=Math.PI*2,DU=(e,t,n)=>Math.max(t,Math.min(n,e)),Ec=e=>{const t=DU(e,0,1);return t*t*(3-2*t)},hh=oe.montee+oe.effondrement+oe.entree;function BU(e,t=!1){const n=Ct(e)*_,o=oe.montee,r=ar(e).montee,s=BI(e),i=n>=0&&n<hh,a=1-Ec((n-Lc.b)/Math.max(.05,hh-Lc.b)),c=Ec((n-o)/Math.max(.1,Lc.milieu-o)),l=(.25*Ec((r-.3)/.7)+.75*c)*a,f=i?gt.noircit*(1-gk(e)):0,d=i?gt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,gt.ondule/3),p=hh-gt.tourDuree,m=(n-p)/gt.tourDuree,g=m>0&&m<1&&gt.tours>0,y=oe.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:gt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:gt.allonge*Ec((n-(Lc.milieu-y))/y)*(1-Ec((n-Lc.milieu)/Math.max(.1,hh-Lc.milieu))),angle:g?gt.tours*O4*Ec(m):0,vit:g?gt.tours*O4*6*m*(1-m)/gt.tourDuree:0}}function RU(e,t,n,o,r=gt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function FU(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}function $U(){return{x:0,y:0,w:Q.largeur,h:Q.hauteur}}function IU(){return{x:Q.origine.x,y:Q.origine.y,w:u.width,h:u.height}}function Cu(e=u.gcT,t=Z()){const n=Q.origine,o=`${e}|${+t}|${Q.largeur}|${Q.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=zu.get(o);if(r)return r;const s=ML(e,$U(),IU(),t);return zu.size>=qU&&zu.delete(zu.keys().next().value),zu.set(o,s),s}const qU=8,zu=new Map;function Gl(e=u.gcT,t=Z()){const n=Cu(e,t);return{x:n.x-Q.origine.x,y:n.y-Q.origine.y,r:n.r}}const _U=2;function jo(){return{x:-Q.origine.x,y:-Q.origine.y,w:Q.largeur,h:Q.hauteur}}function kL(){const e=lo({x:0,y:0,w:u.width,h:u.height});return md(jo(),{x:e.cx,y:e.cy})}function Rv(e=Z()){return{sphere:t=>Gl(t,e),rFin:kL(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function OU(){const e=Q.origine;return`${Q.largeur}|${Q.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const UU=Math.PI*2,Sc=Be.fondRgb.join(","),NU=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Fv(e=u,t=Z()){if(!NU(e))return null;const n=BU(e.gcT,t),o=KC(),r=Math.max(0,Math.min(1,(n.t-oe.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const W1={copie:0,pose:0,appels:0};function $m(e,t,n){W1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),W1.appels++}const U4=new WeakMap;function LL(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=U4.get(t);n||(n=document.createElement("canvas"),U4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),W1.copie+=n.width*n.height,n):null}function EL(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const SL=()=>(Q.hauteur||375)/oe.ecranRef;function PL(e,t,n,o,r,s,i){const a=SL();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=LL(e);if(!c)return;const l=c.height/n,f=Q.hauteur||n,d=s.ondule*a,h=RU(f,o.y+r,d,s.t,d<gt.onduleFine?gt.bandes/2:gt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),EL(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),$m(e.canvas,c.width,M))}e.restore()}const N4=new WeakMap;function TL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=N4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},N4.set(s,i));const a=Math.max(1,Math.round(s.width*gt.traineReduite)),c=Math.max(1,Math.round(s.height*gt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),EL(l,o.x,o.y,-r.vit*.025,1+r.allonge/gt.echos),l.globalAlpha=.24*(1-1/(gt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=gt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),W1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),$m(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function Q4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function QU(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=SL();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Sc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Sc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Sc},0)`),e.fillStyle=a,Q4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Sc},${i})`),c.addColorStop(.6,`rgba(${Sc},${.6*i})`),c.addColorStop(1,`rgba(${Sc},0)`),e.fillStyle=c,Q4(e,t,n,o,a)}}function jU(e,t,n,o,r){!o||!r||o.r<=0||(PL(e,t,n,o,0,r,!1),TL(e,t,n,o,r))}function GU(e,t,n){const o=Fv();if(!o||!KC().surLeVol)return;const r=Cu();if(r.r<=0)return;const s=Q.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,PL(e,t,n,i,s.y,o,!0),TL(e,t,n,i,o),e.restore()}let u0=!1;function zU(){return u0}function VU(e=document.body){const t=Fv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-UU*gt.tours)<1e-4){u0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),u0=!1);return}const o=Cu(),r=Q.largeur,s=Q.hauteur,i=FU(n,o.x,o.y,r,s);u0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,u0=!0}let Py=null,Gh=null;function j4(){Py=null,Gh=null}const JU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function WU(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Gh&&j4(),null;const s=u.gcDefile;Gh!==s&&(j4(),Gh=s);const i=u.gcT,a=n();Py??={d0:t-bL(s,i),s0:e/Ly};const c=Py,l=e/Ly,f=Array.from({length:V1},(h,p)=>iU(p,i,c,s,a)*l),d=i>=Lv(V1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-JU(rU(p,i)):1)}}const HU="nom-juste",Ps=1200,zl=1e3,DL=Math.round(je.de*co),BL=Math.round(Et.duree*co)-DL,ii=[0,1,2].map(e=>Et.calme+e*(Et.onde.fin+Et.entre)-(e===2?Et.point.monte:0));function RL(e){for(let t=0;t<ii.length-1;t++)if(e<ii[t]+Et.onde.fin)return ii[t];return ii[ii.length-1]}function YU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*_;return t-RL(t)}const G4=Math.atan(Math.PI)/Math.PI,XU=1/(Math.sin(Math.PI*G4)*Math.exp(-G4));function KU(e,t,n){const o=Et.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function zh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Et.onde.queue||t<=0)return 0;const o=e.creux*XU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function ZU(e,t,n=Et.onde.couture){const o=[],r=Math.max(0,e.R-Et.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=zh(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=zh(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=zh(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const I0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};ii[1]+Et.onde.fin;function eN(e,t=Et.point.coeurAcoup){const n=Et.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*I0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*I0(e/n.monte):t+(1-t)*I0((e-n.monte)/n.retombe)}function tN(e,t,n=!1){const o=Et.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<DL?BL+(e.gcT??0):-1;if(r<0)return null;const s=r*_,i=I0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*I0(s/o.grandit),c=RL(s),l=c===ii[ii.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*eN(s-c,l)}}function FL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const nN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function oN(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=Gr,s=r.disperse*(1-r.ecart),i=nN((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}function rN(e,t){const n=Math.max(0,Math.min(1,t)),o=Gr.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}const sN="Esquive et retiens le chemin.";function $L(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:K(11,o,1,0),v:K(11,o,2,0),allume:K(11,o,3,0),depart:K(11,o,4,0),phase:K(11,o,5,0)*Math.PI*2,taille:K(11,o,6,0),angle:K(11,o,7,0)*Math.PI*2,elan:K(11,o,8,0)}))}function $v(){const e=Gr,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function iN(e,t=!1){const n=Gr,o=e*_,r=$v();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function H2(e,t,n,o,r,s,i=Gr.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function aN(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,sN,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return FL(n,d)},retirer(){t.remove()}}}function IL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null}}function z4(e,t){return t(Zo(e.graine))}function qL(e){return 1+e.chutes+e.refaits}function _L(e,t){const n=qL(t);if(n<=1)return e;const o=ad(e.traces.map((r,s)=>s),Zo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function OL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*_}function cN(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,OL(e,t)/I8.fondu)}function UL(e){return!e||e.depuis<0}function lN(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1};const o=OL(e,t),{vient:r,part:s,roule:i}=I8.etiquette,a=$v().lu,c=qL(e),l=`Essai ${c}`,f=String(c-1);if(o>=a+s)return{texte:l,alpha:0,avant:f,roule:1};if(n)return{texte:l,alpha:1,avant:f,roule:1};const d=o<r?o/r:o<=a?1:1-(o-a)/s,h=Math.max(0,Math.min(1,(o-i.de)/i.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h)}}const uN={beta:0,el:se.regard};function NL(e){return{beta:se.tour.cote*e,el:se.regard*(1-e)}}const Im=(e,t,n)=>Math.max(t,Math.min(n,e)),Zc=e=>{const t=Im(e,0,1);return t*t*(3-2*t)};function QL(e,t=!1){const n=e.traces.map(o=>zx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const Iv=e=>e.sortie<0?-1/0:e.sortie*_,qv=se.parait+se.couche+se.coucheEn;function fN(e,t=!1){const n=Iv(e);return t?n>=qv?1:0:Zc((n-se.parait-se.couche)/se.coucheEn)}const dN=.12;function hN(e,t,n=!1){const o=Iv(e);if(n)return o>=qv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-se.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Zc((i-.1)/se.ecrit),alpha:1,marques:Zc(i/se.vient)}}const r=o-se.parait-dN-(t-1)*se.decale,s=Zc(r/se.vient);return{part:Zc((r-se.vient*.6)/se.ecrit),alpha:s,marques:s}}function pN(e){return Iv(e)>=qv}function V4(e,t,n,o=uN){return jL(o)(e,t,n)}function jL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Ca(e){const t=se.carte,n=e.y+se.haut+t.dessus,o=Math.max(t.hMin,e.h-se.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const J4=new WeakMap,mN=24;function gN(e,t,n,o=0){let r=J4.get(e);r||J4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=NL(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=V4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=V4(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*se.carte.remplit/Math.max(y-g,1),n*se.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=mN&&r.clear(),r.set(s,f),f}function GL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Zc(e.bascule*_/se.carte.bascule))-e.glisse}function yc(e,t,n){const o=se.carte,r=Ca(n),s=t-GL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=gN(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function yN(e,t,n,o,r){const s=se.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=_v(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const R of f)h.push(l(R,R.z),l(R,d));const p=h.reduce((R,F)=>R+F[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y={x:m-o/2,y:g+a,w:o,h:r},b={x:m-a-o,y:g-r/2,w:o,h:r},M={x:m+a,y:g-r/2,w:o,h:r},x={x:m-a-o,y:g+a*.6,w:o,h:r},A={x:m+a,y:g+a*.6,w:o,h:r},w={x:m-o/2,y:g-a-r,w:o,h:r},E=[y,...p?[b,x,M,A]:[M,A,b,x],w],k=n.boite,P=se.carte.numero.marge*i;let T=y,S=1/0;for(const R of E){let I=R.x<k.x+P||R.y<k.y+P||R.x+R.w>k.x+k.w-P||R.y+R.h>k.y+k.h-P?1e3:0;for(const[$,B]of h)$>R.x-c&&$<R.x+R.w+c&&B>R.y-c&&B<R.y+R.h+c&&I++;if(I===0)return R;I<S&&([T,S]=[R,I])}return T}function zL(e){const t=se.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function _v(e,t,n){const o=e.pts[t],r=e.sols[t],s=jL(NL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function bN(e,t,n,o){const r=yc(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const Ov=e=>e.pts.length;function Uv(e,t){const n=Im(Math.round(t),0,Ov(e)-1);e.de=GL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function W4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===Ov(e)-1&&t<0;e.glisse=n?t*se.carte.resiste:t}function xN(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>se.carte.seuil||Math.abs(t)>se.carte.vite?n<0?1:-1:0;Uv(e,e.ici+o)}function H1(e,t,n=e.pan){e.zoom=Im(t,se.zoomMin,se.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function vN(e,t){const n=Im(e.zoom*t,se.zoomMin,se.zoomMax),o=n/e.zoom;H1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function MN(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function wN(e){H1(e,1)}function VL(e,t=e.ici){e.verdict>=0||t<0||t>=Ov(e)||(e.coche=e.coche===t?-1:t)}function JL(e){return e.verdict<0&&e.coche>=0}function WL(e){return JL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&Uv(e,e.choisi),!0):!1}const AN="Quel tunnel as-tu parcouru ?",CN="Non : c’était celui en vert.";function kN(e){return e.verdict<0||Zi(e)||e.cache?"":CN}function Zi(e){return e.choisi>=0&&e.choisi===e.iVrai}function LN(e,t){Uv(e,e.ici+t)}function EN(e){e.verdict>=0||(e.coche>=0?WL(e):VL(e))}function SN(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*_>=se.carte.bascule&&(e.bascule=-1)}function PN(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*_/se.encre)}function HL(e){return e.verdict>=0&&!Zi(e)&&!e.cache}function TN(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&HL(e)?1:.45,faux:t===e.choisi&&!Zi(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const qt=dn.depart.etoiles,gn=dn.depart.carte,Rr=Math.PI*2,Ei=(e,t)=>(e%t+t)%t,vf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Je=12;function YL(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=lo(t),a=q.cases,c=Rr/a,l=q.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Bm(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Pr(e,g),A=C=>!!x&&x.trous[Ei(C,a)]===1,w=Math.pow(Math.max(0,1-y/q.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const E=e.tour+(C+.5)*Rr/l.n;if(A(Math.floor(Ei(E-e.tour,Rr)/c)))continue;const[k,P]=Fa(m,y),[T,S]=Fa(m,b),R=Math.hypot(h(E,b,T)-h(E,y,k),p(E,b,S)-p(E,y,P)),F=Math.max(1,Math.round(R/qt.ligne));for(let I=0;I<F;I++){const $=(I+K(Je,g,C,I))/F,B=1/(1/y+(1/b-1/y)*$),[O,U]=Fa(m,B),J=h(E,B,O),V=p(E,B,U);d(J,V)&&f.push({x:J,y:V,force:w,ligne:C})}}}return f}function DN(e,t,n,o=0,r=qt.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>K(Je,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=D0(c.ligne,o)+qt.long*Math.min(1,.85*f+.15*K(Je,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+K(Je,l,8,0)*n.w,y1:n.y+K(Je,l,9,0)*n.h,allume:d,depart:d+qt.tenue*(.6+.8*K(Je,l,14,0)),vol:qt.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:K(Je,l,12,0),phase:K(Je,l,13,0)*Rr}})}function XL(e,t,n,o,r,s=Math.ceil(qt.max/q.paroi.lignes.n)){const{cx:i,cy:a,f:c}=lo(t),l=q.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Pr(e,f),m=Pr(e,f-1),g=w=>!!p&&p.trous[Ei(w,l)]===1&&!!m&&m.trous[Ei(w,l)]===1,[y,b]=Fa(o,d),M=Math.max(1,Math.round(Rr*c/d/qt.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+K(Je,f,30,w))/M;if(g(Math.floor(C*l)))continue;const E=e.tour+C*Rr,k=i+c*(Math.cos(E)+y)/d,P=a-c*(Math.sin(E)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+Ei(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>K(Je,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+K(Je,w.i,8,0)*n.w,y1:n.y+K(Je,w.i,9,0)*n.h,allume:r-.3,depart:r+qt.tenue*(.6+.8*K(Je,w.i,14,0)),vol:qt.vol,cadre:!1,force:A,taille:K(Je,w.i,12,0),phase:K(Je,w.i,13,0)*Rr}))}function H4(e){const t=Ca(e);return{boite:{x:t.x,y:t.y,w:t.w,h:t.h},rayon:se.carte.rayon}}function Nv(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=Ei(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function BN(e){return Math.max(8,Math.round(Nv(e).long/gn.etoiles.pas))}function KL(e,t){return Ei(K(Je,0,35,t)+e*.6180339887498949,1)}function ZL(e){return(e.arret?(e.eclat+Nx(e.arret,e.fin)+1-e.arret.pas)*_:dn.etoilesAvant)+gn.etoiles.arrivee}function RN(e,t){return Math.max(gn.etoiles.volMin,Math.min(gn.etoiles.vol,t-e))}let Ht=null;function FN(e,t,n=t,o=e.eclat*_,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=fm(e);(!Ht||Ht.tube!==e||Ht.cle!==i)&&(Ht={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:Nv(r).point,graine:a,auMoins:BN(r),pris:0,extra:[],ciel:$N(e)}:null});const{cx:c,cy:l}=lo(t),f=q.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>D0(p,a)-D0(m,a)||p-m);for(const p of d){if(Ht.lignes.has(p)||o<D0(p,a))continue;const m=YL(e,t,n,p);let g=DN(m,{x:c,y:l},n,a,Math.ceil(qt.max/f));const y=Ht.lignes.size>=f-1;Ht.cadre&&(g=Y2(Ht.cadre,g,y,e,n,o)),Ht.lignes.set(p,g)}for(const p of Bm(e.avance,e)){if(Ei(p.k,q.paroi.joint)!==0||Ht.joints.has(p.k)||z8(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=XL(e,t,n,p,o);Ht.joints.set(p.k,Ht.cadre?Y2(Ht.cadre,m,!1,e,n,o):m)}const h=[];for(const p of Ht.lignes.values())h.push(...p);for(const p of Ht.joints.values())h.push(...p);if(Ht.cadre){const p=Ht.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...Y2(p,[IN(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function $N(e){const t=Math.max(qt.allume,ZL(e)-gn.etoiles.vol-gn.etoiles.attend);return Array.from({length:gn.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:qt.allume+(t-qt.allume)*K(Je,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function IN(e,t,n){return{x0:n.x+K(Je,e,8,0)*n.w,y0:n.y+K(Je,e,9,0)*n.h,x1:0,y1:0,allume:t,depart:t+gn.etoiles.attend,vol:qt.vol,cadre:!0,force:1,taille:K(Je,e,12,0),phase:K(Je,e,13,0)*Rr}}function Y2(e,t,n,o,r,s){const i=ZL(o),a=l=>{const f=e.point(KL(e.pris++,e.graine));return{...l,x1:f.x,y1:f.y,cadre:!0,force:1,vol:RN(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+K(Je,f,8,0)*r.w,y0:r.y+K(Je,f,9,0)*r.h,x1:0,y1:0,allume:s,depart:s+.15,vol:qt.vol,cadre:!0,force:1,taille:K(Je,f,12,0),phase:K(Je,f,13,0)*Rr}))}return c}function qN(e,t){const n=vf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const o=vf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Rr-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=.85+.15*Math.sin(t*3+e.phase);let f=qt.r*(.7+.8*e.taille)*(.9+.2*r),d=qt.calme+(qt.vif-qt.calme)*r;return e.cadre&&(f+=(gn.etoiles.r-f)*o,d+=(gn.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f,alpha:n*e.force*d*l,eclat:r}}function Qv(e,t=!1){return e<0||t?-1:e*_}function _N(e,t=!1){if(!e.arret||t)return-1;const n=(Nx(e.arret,e.fin)+1)*_;return Math.min(1,e.arret.pas*_/(n+gn.pose))}function eE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function ON(e){const t=gn.eclat;return e<=t.de||e>=t.en?0:e<t.haut?vf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function tE(e){return vf((e-gn.trait.de)/gn.trait.en)}function UN(e){return vf((e-gn.fond.de)/gn.fond.en)}const NN=se.parait,nE=Math.PI*2,Mf=q.paroi.lignes.n,wr=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Xs=13,oE=ze.lignes.de+ze.lignes.entre*Mf,rE=oE+ze.joints.etale+ze.joints.vol;function Pd(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*_;return o<rE?o:-1}function QN(e,t){const n=K(Xs,e,1,t);let o=0;for(let r=0;r<Mf;r++){if(r===e)continue;const s=K(Xs,r,1,t);(s<n||s===n&&r<e)&&o++}return o}function sE(e,t){return ze.lignes.de+ze.lignes.entre*QN(e,t)}function jN(e,t,n){return wr((e-sE(t,n)-ze.lignes.vol)/ze.lignes.prend)}function iE(e){const t=Math.max(0,Math.min(1,e/q.loin));return oE+ze.joints.etale*(1-t)+ze.joints.vol}function GN(e){return wr((e-ze.verre.de)/ze.verre.en)}function zN(e,t){const n=fm(t);return{verre:GN(e),lignes:Array.from({length:Mf},(o,r)=>jN(e,r,n)),joint:o=>e>=iE(o)}}function VN(e){const t=ze.cartes;return{carte:1-wr((e-ze.carte.de)/ze.carte.en),trace:1-wr(e/t.efface),marques:1-wr(e/t.marques),pile:1-wr(e/t.rentrent)}}function JN(e){return e<ze.balle.de?-1:Math.min(1,(e-ze.balle.de)/(rE-ze.balle.de))}function WN(e,t,n,o){const r=eE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function HN(e){const{de:t}=ze.balle,{avant:n,haut:o,apres:r}=ze.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?wr((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function YN(e,t){const n=yc(e,e.ici,t);return{boite:n.boite,rayon:se.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}let Vu=null;function XN(e,t,n,o){const r=o.boite,s=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${r.x}|${r.y}|${r.w}|${r.h}|${o.rayon}`;if(Vu&&Vu.tube===e&&Vu.cle===s)return Vu.etoiles;const i=fm(e),a=Nv(o).point,{cx:c,cy:l}=lo(t),f=Math.ceil(dn.depart.etoiles.max/Mf),d=[];let h=0;const p=(m,g,y,b,M)=>{const x=a(KL(h++,i));return{x0:x.x,y0:x.y,x1:g,y1:y,allume:ze.tour.de+ze.tour.en*K(Xs,m,2,i),depart:b,arrivee:M,taille:K(Xs,m,3,0),phase:K(Xs,m,4,0)*nE}};for(let m=0;m<Mf;m++){let g=YL(e,t,n,m);if(g.length>f){const x=f/g.length;g=g.filter((A,w)=>K(Xs,m*10007+w,5,0)<x).slice(0,f)}const y=x=>Math.hypot(x.x-c,x.y-l),b=Math.max(1,...g.map(y)),M=sE(m,i);g.forEach((x,A)=>{const w=m*10007+A,C=y(x)/b,E=M+ze.lignes.long*Math.min(1,.85*C+.15*K(Xs,w,6,0));d.push(p(w,x.x,x.y,E,E+ze.lignes.vol))})}for(const m of Bm(e.avance,e)){if((m.k%q.paroi.joint+q.paroi.joint)%q.paroi.joint!==0)continue;const g=iE(m.za);for(const[y,b]of XL(e,t,n,m,0).entries()){const M=1e6+(m.k&4095)*1009+y,x=ze.joints.vol*(.8+.2*K(Xs,M,6,0));d.push(p(M,b.x0,b.y0,g-x,g))}}return Vu={tube:e,cle:s,etoiles:d},d}function KN(e,t){const n=dn.depart.etoiles,o=dn.depart.carte.etoiles,r=wr((t-e.allume)/.3),s=wr((t-e.arrivee)/ze.fond);if(r<=0||s>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0};const i=wr((t-e.depart)/Math.max(.001,e.arrivee-e.depart)),a=Math.sin(i*Math.PI)*(e.phase/nE-.5)*60,c=e.x1-e.x0,l=e.y1-e.y0,f=Math.hypot(c,l)||1,d=.85+.15*Math.sin(t*3+e.phase),h=n.r*(.7+.8*e.taille),p=o.r+(h-o.r)*i,m=o.vif+(n.vif-o.vif)*i;return{x:e.x0+c*i-l/f*a,y:e.y0+l*i+c/f*a,r:p,alpha:r*m*d*(1-s),eclat:i*(1-s)}}const ZN=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],eQ=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function jv(e){return e.etape==="meme"?eQ:ZN}function Y4(e,t){const n=As.couleurs;return e==="meme"&&t?n[t]:n[e]}function tQ(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function aE(e){return e!=="retenir"}function qm(e){return e!=="esquiver"}const nQ=1/60,oQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function rQ(e,t,n,o=!1){const r=As,s=((n-e.debut)*nQ-t*r.entre)/r.allume;return o?s>=0?1:0:oQ(s)}const _m=(e,t,n)=>Math.max(t,Math.min(n,e)),ga=(e,t,n)=>e+(t-e)*n,wf=e=>{const t=_m(e,0,1);return t*t*(3-2*t)},X2=Math.PI*2,sQ=(e,t)=>(e%t+t)%t,tc=Is+Math.round(Ue.zephyr.spirale*oe.effondrement/_);function cE(e){return 1-(1-_m((Ct(e)-tc)/(Ct(zr)-tc),0,1))**2}function iQ(e){const t=ar(e).effondrement,n=Ue.zephyr;return wf((t-n.rouleDe)/n.rouleEn)}function K2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function lE(e){const t=lo(e);return{...Rm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function aQ(e,t){const n=t.sphere(e),o=lE(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Ss,s:n}}function cQ(e,t,n){const o=Ue.zephyr,r=lE(n.cadre).r/Ss,s=wf((Ct(e)-tc)*_/o.retrecit),i=n.sphere(Is).r,a=i>0&&n.rFin>i&&t.r>0?_m(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return ga(ga(1,o.fond,s),r,wf((a-.25)/.75))}function uE(e,t){const n=Ue.zephyr,o=t.sphere(tc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=sQ(Math.PI/2-i,X2)+X2*n.tours,l=lQ,f=Math.min(n.prise,l),[d,h]=fE(f,l,l);let p=2*X2*qr.elan/qr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const lQ=Math.max(.1,(Ct(zr)-Ct(tc))*_);function fE(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function uQ(e,t){const n=_m((Ct(t)-Ct(tc))*_,0,e.duree),[o,r]=fE(Math.min(Ue.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function X4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function Gv(e,t,n,o=!1){const r=ar(e);if(e<Is||r.entree>=1)return null;const s=Ue.zephyr,i=iQ(e);if(o){const I=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:fk(e),regard:1,alpha:1-r.entree,croise:!0,sx:I.x,sy:I.y}}const a=cE(e),c=n.sphere(e),l=wf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=uE(t,n),d=aQ(e,n),h=ga(s.plat,1,a),p=ga(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+uQ(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=cQ(e,c,n),M=wf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=I=>ga(Math.min(Math.max(0,I),x),x,M),C=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let T=p;if(c.x>C&&c.x<E&&c.y>k&&c.y<P){const I=X4(c,g,y,C,E,k,P),$=n.sphere(tc),B=Math.min(Math.max(0,t.x-A.x),x),O=Math.min(Math.max(0,A.x+A.w-t.x),x),U=Math.min(Math.max(0,t.y-A.y),x),J=Math.min(Math.max(0,A.y+A.h-t.y),x),V=X4($,Math.cos(f.a0),Math.sin(f.a0),A.x+B,A.x+A.w-O,A.y+U,A.y+A.h-J),H=ga(Math.max(1,f.d0/V),1,M);T=Math.max(0,K2(p,-1e9,I*H,s.borneDouce*M))}const S=K2(c.x+g*T,C,E,s.borneDouce*M),R=K2(c.y+y*T,k,P,s.borneDouce*M),F=ga(1,s.regardTube,r.entree);return{x:S,y:R,echelle:b,roule:i,lisere:l,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const zo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function fQ(e,t,n){const o=e-t<zo.memoire,r=e-n<zo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const dQ=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],is=[];let pr=null,K4=!1;function hQ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pQ(){pr||(pr=document.createElement("canvas"),pr.className="etincelles",pr.setAttribute("aria-hidden","true"),document.body.appendChild(pr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(pr.width!==Math.round(t*e)||pr.height!==Math.round(n*e))&&(pr.width=Math.round(t*e),pr.height=Math.round(n*e));const o=pr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function mQ(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function sn(e,t){return e+Math.random()*(t-e)}function An(e,t){const[n,o,r]=dE(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function dE(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function gQ(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=zo.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,An(o,.85*r)),l.addColorStop(.35,An(o,.35*r)),l.addColorStop(1,An(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=zo.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,An(o,.45*r)),h.addColorStop(1,An(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,An(o,.9*r)),p.addColorStop(1,An(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function yQ(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+sn(-.4,.4),n+sn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function Z4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function bQ(e,t,n,o){const r=n?1:-1,s=Math.floor(zo.debit*o+Math.random());for(let i=0;i<s&&is.length<zo.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?sn(30,48):c==="gerbe"?sn(16,26):sn(zo.vieMin,zo.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;is.push({x:e,y:t,vx:d?sn(-.4,.9)*r:sn(1.2,3.4)*r*f,vy:d?h*sn(1.1,2.3)*f:sn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&is.length<zo.max+8){const i=Math.round(sn(34,56));is.push({x:e,y:t-1,vx:sn(.15,.35)*r,vy:sn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function xQ(e){e.lineCap="round";const t=[];for(let n=is.length-1;n>=0;n--){const o=is[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=sn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){is.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=Z4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(sn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+sn(-.5,.5),vy:o.vy*.5+sn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=Z4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)is.length<zo.max+12&&is.push(n);e.globalAlpha=1}function hE(e){requestAnimationFrame(hE);const t=pQ();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of dQ){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&mQ(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>zo.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=fQ(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;gQ(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(yQ(t,l,f,o.meche),bQ(l,f,o.bout==="droite",o.meche))}xQ(t)}function vQ(){K4||hQ()||typeof requestAnimationFrame!="function"||(K4=!0,requestAnimationFrame(hE))}function MQ(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function pE(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function zv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function wQ(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function mE(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function AQ(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:pE(r,i).trim(),boite:c,st:i})}return t}function Om(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:pE(n,i),boite:s,st:i}}function gE(e,t){if(typeof requestAnimationFrame!="function")return null;const n=AQ(e);if(!n.length)return null;const o=Math.min(...n.map(S=>S.boite.left)),r=Math.max(...n.map(S=>S.boite.right)),s=Math.min(...n.map(S=>S.boite.top)),i=Math.max(...n.map(S=>S.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const S of[y,M.canvas])S.width=f,S.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:S,boite:R,st:F}of n){M.font=zv(F),"letterSpacing"in M&&(M.letterSpacing=wQ(F)),M.fillStyle=F.color;const I=M.measureText(S),$=parseFloat(F.fontSize)||16;M.fillText(S,R.left,mE(I,$,R.top,R.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,E=-1/0,k=1/0,P=-1/0;for(let S=0;S<d;S++)for(let R=0;R<f;R++)(x[(S*f+R)*4+3]??0)<=8||(A.push(R),w.push(S),S<C&&(C=S),S>E&&(E=S),R<k&&(k=R),R>P&&(P=R));if(!A.length)return null;const T=MQ(n.map(({boite:S})=>({haut:(S.top-p)*a,bas:(S.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:E,gauche:k,droite:P,lignes:T}}function yE(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Vl=Ne.fil;function CQ(e,t,n,o,r,s,i,a,c,l){const f=Vl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function kQ(e){const t=Vl.effrite;return t.de+e/Math.max(1,Vl.points-1)*t.duree}function LQ(e,t){const n=(t-1-e.tb)*_;if(n<0)return[];const o=[];for(let r=0;r<Vl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<kQ(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function ew(e){return e.manges.every(Boolean)}function bE(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*_/Vl.minceEn));return e.larg*(1+(Vl.mince-1)*n)}const xE=Math.PI*2;function Vv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ea(e){return Math.abs(Vv(e))}function bc(e){if(Vv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Jv(e){return Math.max(Ue.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Wv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function EQ(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function vE(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Hv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*xE;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Y1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function SQ(e){return Z$(Ue.pas)*e}function ME(e,t){return{parts:Math.max(Ue.partsMin.rond,Math.round(xE*e/t)),anneaux:Math.max(Ue.anneauxMin,Math.round(e/t))}}function PQ(e,t,n,o){const{parts:r}=ME(n,o);return Hv(e,t,n,Math.max(Jv(n),3*r))}function wE(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ue.bougeX*a:0,m=h%s?(i()-.5)*Ue.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function AE(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function TQ(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const DQ=1e-6;function BQ(e,t){const n=t.length/2,o=Vv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<DQ)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const RQ=1e-6,FQ=64;function Ty(e,t,n,o){const[r,s,i,a]=vE(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of wE(r,s,i,a,c,l,o)){const h=BQ(d,e);h.length&&ea(h)>RQ&&f.push(h)}if(f.length>=n||c*l>=FQ)return f;c++,l++}}function $Q(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function tw(e,t,n,o){if(TQ(e))return Ty(e,t,n,o);const[r,s]=Wv(e),i=Math.max(n,Math.round($Q(e)/t)),a=Math.max(Ue.anneauxMin,Math.round(Math.sqrt(ea(e)/Math.PI)/t));return AE(r,s,e,i,a,o)}function nw(e,t,n,o,r){const{parts:s,anneaux:i}=ME(n,o);return AE(e,t,PQ(e,t,n,o),s,i,r)}function Um(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function IQ(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Um(e)&&!e.ar}function qQ(e){return Um(e)&&!!e.ar||e.t==="heart"}const Yv=2;function X1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Td(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Dd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function _Q(e,t,n,o){return OQ(e,t,SQ(n),o).map(bc)}function OQ(e,t,n,o){const r=e.y??0,s=Ue.partsMin;if(e.t==="dot"&&!e.ar)return nw(e.x,r,(e.s??0)*.5,n,o);if(Um(e)&&!e.ar)return tw(CE(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of $s(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...wE(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Ty(f,n,s.forme,o),...Ty(d,n,s.forme,o)]}case"bomb":return nw(e.x,r,Td(e),n,o);case"bombsq":{const i=Dd(e),a=Y1(e.x-i,r-i,2*i,2*i,3,Ue.pointsCoin);return tw(a,n,s.carre,o)}default:return[]}}function CE(e){return bc(kE(e))}function kE(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Hv(e.x,t,n*.5,Jv(n*.5));case"square":return Y1(e.x-n/2,t-n/2,n,n,4,Ue.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Y1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ue.pointsCoin)}default:return[]}}function UQ(e,t){const n=e.y??0;if(Um(e))return[kE(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of $s(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=LE(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Td(e);return[Hv(e.x,n,o,Jv(o))]}case"bombsq":{const o=Dd(e);return[Y1(e.x-o,n-o,2*o,2*o,3,Ue.pointsCoin)]}default:return[]}}function LE(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const ow=24,NQ=22,Dy=[12,21],EE=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Dy.join(" ")}${EE.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function SE(e,t,n,o){const r=o/ow,s=a=>t+(a[0]-ow/2)*r,i=a=>n+(a[1]-NQ/2)*r;e.moveTo(s(Dy),i(Dy));for(const[a,c,l]of EE)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const Xv=1.2;function Af(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Bd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(W.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function PE(e,t,n,o,r,s,i=cm.lavis,a=Ci.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Af(r,i.centre)),f.addColorStop(.75,Af(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),SE(e,t,n,o),e.fill(),e.globalAlpha=l*s*Ci.opacite,e.strokeStyle=Bd(r,Ci.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const QQ=(e,t,n)=>e+(t-e)*n,jQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Bo(e,t,n,o,r,s,i){const a=Io.duree/_*(.7+.6*r())*(o.sorte==="obstacle"?Io.obstacle:1),c=(r()-.5)*2*Io.ecart,l=Io.loin*s*(.4+.6*r()),f=(r()-.5)*2*Io.tourne,d=n*_/Io.grandit,h=i===void 0?1:Io.grain*QQ(Io.petit,1,jQ(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function TE(e){return!1}function DE(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Io.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function GQ(e,t){return 0}function rw(e,t){return 0}function uo(e){return e/oe.ecranRef}const pi=Ue.obstacles;function Si(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function ku(e,t){if(e.t==="couloir")return $s(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function BE(e,t,n){return ku(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function zQ(e,t){let n=1/0;for(const[o,r,s,i]of ku(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function sw(e,t,n){let o=n?1/0:-1/0;for(const r of ku(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function VQ(e,t,n){return ku(e,n).every(o=>o[2]<=t)}function Us(){const e=Gl(Ye,!1),t=Q.origine,n=Q.largeur||u.width,o=Q.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:lv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Rd(e,t,n){return nc(e,t+e.ox,n+e.oy)}function nc(e,t,n){return vI(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const By=3;let ph=null;function JQ(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(ph&&ph.cle===o)return ph.t;const r=Math.max(1,Math.ceil(n/By)),s=[];for(let a=0;a<=r;a++)s.push(Rd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ue.bordNoir*s.length)-1)];return ph={cle:o,t:i},i}function iw(){return u.gcPhase!=="montee"||u.gcT<Ye?!1:u.gcT>=JQ(Us())}function WQ(e,t,n){const o=[];for(const[r,s,i,a]of ku(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/By)),p=Math.max(1,Math.ceil((d-l)/By));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function HQ(e,t){let n=1/0;for(const[r,s,i,a]of ku(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=je.proche*uI(n-uv(t.H),t.dmax);return pI(o)}function YQ(e,t,n=u.gcT,o=!1,r=0){const s=HQ(e,t);if(s>n+r)return s;const i=WQ(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Rd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function el(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Si(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Si(e):Si(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function RE(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?el(e,"palit",o,o,n):IQ(e)?el(e,"fendu",o,-1,n):qQ(e)&&!(e.t==="heart"&&e.rare)?el(e,"entier",o,-1,n):el(e,"palit",o,o,n)}function FE(e){if((e.t==="bomb"||e.t==="bombsq")&&X1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function XQ(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||FE(o),!o.gc)){if(!BE(o,e,t)){o.dead=!0;continue}o.gc=RE(o,n,!1)}}function KQ(e,t,n){FE(e),t.x0=e.x,t.y0=Si(e);for(const o of _Q(e,u.height,uo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function $E(){return 1-(1-Os())*ks()}function Ry(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function ZQ(e){return e.t==="gate"?(e.flash??0)>0?za:nt:W}function Fy(e,t){const n=Gl(u.gcT,!1);return n.r>pi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-pi.margeSphere}function IE(e,t,n,o,r,s,i=0){const a=u.height,c=qE(t,-o,-r),l=i?c:EQ(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=Wv(l),h=$E();return u.gcPremier.pieces.push({sorte:"eclat",p:Bo(f+Q.origine.x,d+Q.origine.y,n,{sorte:"obstacle"},s,uo(a),ea(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ne.elan*o,encre:Ry(ZQ(e),h),terne:Ry(nt,h),trait:i}),!0}function ej(e,t,n,o,r){const s=$E(),i=Ry(Mu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Bo(n+Q.origine.x,o+Q.origine.y,t,{sorte:"obstacle"},r,uo(u.height)),rang:-1,larg:(e.s??0)*Xv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Ci.large})}function tj(e){const[t,n,o,r]=vE(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function qE(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function nj(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Us();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=el(c,"palit",t,t);else if(BE(c,n,o)&&VQ(c,n,o))c.gc=RE(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Si(c);if(l.px=c.x,l.py=Si(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!_r(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=YQ(c,a,t,!m,m?Ue.fleches/_:0);m?g-t<=Ue.fleches/_&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ue.fleches/_)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=sw(c,o,l.sorte==="entier"),p=s&&(zQ(c,o)<pi.pres||f>0&&h<pi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*_>=Ne.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*_>=pi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&KQ(c,l,e);const m=c.x-l.x0,g=Si(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=qE(M.poly,m,g),[w,C]=Wv(A);if(M.tb===1/0&&t>=l.tb&&(b||Rd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Fy(w,C))M.avale=t;else{const E=IE(c,A,t,f,d,e);M.cache=E?t+Ne.relais:t}}!(M.avale>=0&&(t-M.avale)*_>=pi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!oj(c,l,t,f,d,e)&&f>0&&sw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||_r(c))&&(c.flash=(c.flash??0)-1)}function oj(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Xv/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(Fy(e.x,i)?t.avale=n:(ej(e,n,e.x-o,i-r,s),t.cache=n+Ne.relais),!0)}const a=CE(e);return tj(a)?(Fy(e.x,i)?t.avale=n:(IE(e,a,n,o,r,s,e.ar?Yv:0),t.cache=n+Ne.relais),!0):!1}function rj(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=el(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function sj(){for(const e of u.obs)e.gc&&(_r(e)?e.dead=!0:delete e.gc)}function ij(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function Kv(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*_/pi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*_/Ne.palit)):1}function aj(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*_/pi.avale))}function _E(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ue.fleches/_,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Cf=(e,t,n)=>Math.max(t,Math.min(n,e)),tl=(e,t,n)=>e+(t-e)*n,Zv=e=>{const t=Cf(e,0,1);return t*t*(3-2*t)},cj=Math.PI*2,Vh=6,$a=.001,kf=.999,lj=Ye,wl=Ct(hc),OE=Ct(zr)+ct.reforme/_,uj=Math.ceil(zr+ct.reforme/_);function $y(e,t=!1){return 0}function fj(e){const t=Ct(e);return t<wl?t>=Tr()?1:0:(1-Cf((t-wl)/(OE-wl),0,1))**2}function aw(e,t=!1){return t?0:e>=hc?1:0}function UE(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const NE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ct.boite,r=ct.pas,{queue:s,bec:i}=ct.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Cf((d-s)/(i-s),0,1),m=Cf(ct.hasard*K(Vh,l,f,0)+(1-ct.hasard)*p,.001,.999),g=UE(lj,hc,b=>fj(b)>=m),y=wl+(1-Math.sqrt(m))*(OE-wl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Ss,tr:y,an:cj*K(Vh,l,f,1),loin:ct.loin+ct.plusLoin*K(Vh,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of NE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function dj(e){return[]}const QE=[0,1].map(e=>{const t=ct.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ct.oeilDe+ct.oeilEn*K(Vh,100+e,o,r)});return n});function eM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const mi=2/ct.oeil;function hj(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Ss,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function pj(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function mj(e,t=!1){return[]}function tM(e){const t=ar(e).effondrement;return Zv((t-Ue.zephyr.rouleDe-ct.detacheApres)/ct.detacheEn)}function gj(e){const t=ct.rentre/_;return Zv((Ct(e)-(wl-t))/t)}const Iy=UE(Is,hc,e=>tM(e)>0);function yj(e,t){const n=hc-Iy+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Gv(Iy+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function bj(e,t){const n=Cf(t-Iy,0,e.long.length-1);return e.long[Math.floor(n)]}function xj(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:tl(e.xs[r],e.xs[s],i),y:tl(e.ys[r],e.ys[s],i)}}const Nm=e=>3.5*(1+.75*e);function vj(e,t,n,o){const r=tM(e),s=gj(e);if(r<=.01||s>=kf)return null;const i=bj(o,e),a=Ss*t.echelle,c=Nm(t.peur)*t.echelle,l=ct.chevauche,f=1-Zv(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=xj(o,m),[y,b]=n[h];return{x:tl(tl(g.x,y,f),t.x,s),y:tl(tl(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function cw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const jE=2*De.aller+De.tenue,Mj=Math.max(jE,De.retard+1);function wj(e){return e<0||e>=jE?0:e<De.aller?cw(e/De.aller):e<De.aller+De.tenue?1:1-cw((e-De.aller-De.tenue)/De.aller)}function Aj(e){const t=Math.hypot(1,De.haut);return[e*De.portee/t,-.35*De.portee/t]}function K1(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=wj(s),[a,c]=Aj(r);return[e+(a-e)*i,t+(c-t)*i]}function GE(e){return e<0?_i:vu}const Cj=9;function kj(e){u.smoke.push({x:u.birdX+e*Cj,y:u.birdY-2,vx:e*De.elan,vy:-1.6*De.monte,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,pouvoir:e})}function lw(e,t){return e<0?-1:(e===De.retard&&kj(t),e+1>=Mj?-1:e+1)}function Lj(){if(u.apercu)return;const e=bv()||U1(u.pretBleu,u.slowGauge,u.slowActive),t=xv()||U1(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:lw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:lw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function nM(){return u.gcPhase==="montee"&&u.gcT>=Ye}const Lf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),qy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function zE(){return 1-(1-Os())*ks()}function VE(e,t,n,o,r,s,i,a){const c=o/2,l=bc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Bo(t+Q.origine.x,n+Q.origine.y,r,{sorte:"vol"},a,uo(u.height),ea(l)),poly:l,v:0,encre:s,terne:i})}function uw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const fw=new Map;function JE(e){const t=fw.get(e);if(t)return t;const n=Fh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;uw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:uw(c,l,e)})}const s={pas:n,c:r};return fw.set(e,s),s}function Ej(e,t,n=u.gcT,o=Us(),r=Math.random){const{pas:s,c:i}=JE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Lf(qi),d=qy(Lf(nt),zE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Rd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&VE(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function WE(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ne.relais}function Sj(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!WE(e,n,t))return!1;return!0}function Pj(e){return e.porte?Lf(za):e.pouvoir!==void 0?Lf(GE(e.pouvoir)):ev(e.glycine??0)}function Tj(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Fh.fil!==0)return;const s=t.fil!==void 0?gM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=Pj(t),a=t.pouvoir!==void 0||!!t.porte;VE(e,t.x,t.y,Math.max(Fh.grainMin,Math.min(Fh.grainMax,s)),n,a?i:qy(i,o),qy(Lf(nt),o),r)}let Ju=new Uint8Array(64);function Dj(e,t=u.gcT,n=Us(),o=Math.random){const r=u.smoke;if(!r.length)return;Ju.length<r.length&&(Ju=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Rd(n,d.x,d.y)<=t?1:0;Ju[f]=h,s+=h}if(!s)return;const i=Z(),a=zE(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Ju[f]===1;if(h&&!i&&Tj(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Ju[d]!==1)}const Bj=T0.bouchee/_;function Rj(e=Math.random){u.gcPremier=Wx(),u.gcPremier.heuresEclats=ZR(e),u.gcPremier.bandeau=eF(Rk(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Xx,e),Fj(u.gcPremier)}function Fj(e){const t=Us(),n=Ns(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=nc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>E1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=yd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Om(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(gd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,nc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>E1?1/0:l}}function HE(){u.gcPremier=Wx()}function $j(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?Ij(t,n,e):u.gcPhase==="effondrement"&&Yj(t,n,e),u.gcPhase==="montee"&&Zj(t),Gj(t,n),nM()&&Dj(t,n),Kj(t,n),zj(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of LQ(s,n))Qj(t,s,a,i,n,e)}t.fils.some(ew)&&(t.fils=t.fils.filter(s=>!ew(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+Bj>=n&&(o[r++]=i)}o.length=r}function Ij(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=Uj(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Jl(e,s)||_y(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Jl(e,s)&&yd(s)&&_y(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&dw(e,t,n,"tawFerveur")}else dw(e,t,n,"tawPauseBtn")}qj(e,t,n),_j(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&XE(e,t,o);for(const o of e.heuresEclats)o===t&&jj(e,t,n)}function qj(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=yd(i),f=l?Om(l.n,l.i)?.boite:null,d=Ns();c=f&&f.width>0?nc(Us(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Jl(e,i)&&_y(e,t,n,i)}}}function _j(e,t,n){if(e.heuresCoeurs.size)for(const o of aC(Math.max(0,u.lives),oM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=gd(o)?.getBoundingClientRect(),i=Ns();r=s&&s.width>0?nc(Us(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&YE(e,t,n,o)}}function dw(e,t,n,o){const r={sorte:"case",id:o};if(!Jl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of ZE(r,Ns())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Bo(i,a,t,{sorte:"bandeau"},n,uo(u.height))})}}}function Ns(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function Oj(){return Cu(u.gcT,!1)}function oM(e){const t=new Set(Dq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function Uj(e,t,n){const o=aC(Math.max(0,u.lives),oM(e));return o.length?(YE(e,t,n,o[0]),!0):!1}function YE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=gd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Ns();e.pieces.push({sorte:"coeur",p:Bo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,uo(u.height)),rang:o,larg:s.width,couleur:eS(getComputedStyle(r).color)??Mu})}function _y(e,t,n,o){const r=yd(o);e.aCacher.push({piece:o,des:t});const s=r?Om(r.n,r.i):null;if(!s)return;const i=Ns(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Bo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,uo(u.height)),ch:s.ch,police:zv(s.st),couleur:Ef(Qi(s.st.color)??so(W)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function XE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ne.fil.vide)return;const f=Ns(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(CQ(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,Oj(),uo(Q.hauteur),n==="bleue"?_i:vu,Q.largeur>0?Nj(Us()):void 0))}const Nj=e=>(t,n)=>Math.min(E1,nc(e,t,n));function Qj(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=bE(t,r)*Ne.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Bo(a,c,r,{sorte:"cadre"},s,t.s,ea(b)),poly:bc(b),v:0,encre:Qi(t.couleur)??so(t.couleur),terne:so(nt)})}function hw(e,t){return _r(e)||!!e.gc&&t>=e.gc.tb}function jj(e,t,n){const o=Ne.eclats,r=ye/o.mur,s=o.bout*r,i=uo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ls(x)||hw(x,t)))for(const A of $s(x,u.height)){const[w,C,E,k]=A.rect;(c(w)||c(E))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ls(x)||x.bouncy||x.libre||hw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const E=n()<.5;d=(c(x)&&(E||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Ol(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Td(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Dd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=bc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Os();e.pieces.push({sorte:"eclat",p:Bo(y+Q.origine.x,b+Q.origine.y,t,{sorte:"bordDeMur"},n,i,ea(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ne.elan*m,encre:Al(so(W),M),terne:Al(so(nt),M)})}function Gj(e,t){const n=dj();if(nM()&&ct.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=Gv(t,{x:u.birdX,y:u.birdY},Rv(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Lu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=hj(a,c.queue),g=ks(),y=1-(1-Os())*g,b=Al(so(W),y),M=Al(so(nt),y),x=Qi(_l(Or(),g))??so(W),A=Ef(Al(x,y)),w=uo(u.height),C=(k,P)=>{const T=k*h,S=P*p;return[r+T*f-S*d,s+T*d+S*f]},E=k=>{if(!pj(k.x,k.y,m))return;const[P,T]=C(k.x,k.y),S=P+Q.origine.x,R=T+Q.origine.y,F=k.s*i/2,I=bc([-F,-F,F,-F,F,F,-F,F]);let $=0;const B=()=>K(6,k.i,50,$++);e.pieces.push({sorte:"miette",p:Bo(S,R,t,{sorte:"zephyr"},B,w,ea(I)),poly:I,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function zj(e,t,n){const o=KE(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&Jj(e,t,n,r,o)}function KE(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<yl-1)return null;const n=u.gcCadre,o=Q.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=Vj(n,e)}function Vj(e,t){const n=Q.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:II),c=e?.encre??(s&&Qi(s.borderTopColor))??so(W),l=Al(so(nt),Os()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Ns(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=qI(m,Math.max(0,p-a/2),Ne.cadre.pas),y=Us();d=OI(g,(b,M)=>nc(y,b,M),yl,bk),e&&(d=UI(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function Jj(e,t,n,o,r){const s=bc(NI(o,r.largeur));e.pieces.push({sorte:"eclat",p:Bo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,uo(u.height),ea(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function Wj(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Jl(e,t){return Tq(t)||e.aCacher.some(n=>Wj(n.piece,t))}function pw(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function mw(e,t,n){const o=Om(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:zv(o.st),couleur:Ef(Qi(o.st.color)??so(W)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function ZE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=yd(e),o=n?mw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=gd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...pw(o,t),rang:e.rang,larg:o.width,couleur:eS(getComputedStyle(n).color)??Mu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=mw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...pw(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Ef(Qi(r.borderTopColor)??so(W)),barres:Ef(Qi(r.color)??so(W))}]}default:return[]}}function Hj(e=Math.random){Am();const t=u.gcPremier,n=Ns(),o=[],r=d=>{if(Jl(t,d))return;const h=ZE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=Rk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ue.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:Is+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*oe.effondrement/_),fait:!1}))}function Yj(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||XE(e,t,r.cote);continue}if(!Jl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Bo(i,a,t,{sorte:"bandeau"},n,uo(u.height))})}}}}function Xj(){for(const e of u.gcPremier.restes)e.fait=!0}function Kj(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ne.relais?!0:(by(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function Zj(e){const t=Math.max(0,u.lives);for(const n of oM(e))n>=t&&eG(e,n,!1)}function eG(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):Bq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Qi(e){return dE(e)}function eS(e){const t=Qi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function so(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Al(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Ef(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const tS=["montee","effondrement","entree","tube","choix","retour"],Wo=e=>tS.indexOf(e),tG=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function nG(){if(!qs()){if(u.gcOuverture>=0){++u.gcOuverture>=BL&&rG();return}!u.gcGarde&&S1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&pc()),u.flightFrames>=u.gcA&&!Hx(u)&&oG()}}function oG(){qs()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&pc())}function rG(){qs()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=IL(Math.floor(b1("tube")()*2**32)),u.gcTube=Qm(),u.gcTube.avance=sS(Is),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,Rj(),pc())}function Qm(){const e=u.gcEssais??(u.gcEssais=IL(Math.floor(b1("tube")()*4294967296)));let n=z4(e,o=>f5(o,F1.actif,qr.duree));if(Wl()==="retenir"){const o=n.chemin;n=z4({graine:(e.graine^1540483477)>>>0},r=>f5(r,F1.actif,qr.duree,o))}return aE(Wl())||Vx(n),n}function nS(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!qm(Wl())?null:(Z2?.tube!==e&&(Z2={tube:e,ch:QL(_L(e,u.gcEssais),!0)}),Z2.ch)}let Z2=null;function Wl(){return u.gcQuestion?.mode??null}function rM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=tQ(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&pB(r.mode),n.attend=!1,r.mode==="retenir"){const s=Qm();OR(n,s),s.attend=!1,u.gcTube=s}else aE(r.mode)||Vx(n)}const sG={effondrement:Is,entree:dk,tube:zr};function iG(e){u.gcPhase=e;const t=sG[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{XQ(),Hj(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&wm(),u.relic&&u.relic.trem===void 0&&pc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,rv(.4));break}case"entree":rj(),Xj();for(const n of tG)by({sorte:"case",id:n});by({sorte:"nom"});break;case"tube":{HE(),ij();const n=u.gcTube??(u.gcTube=Qm());if(hm(n,0),n.peur=Ue.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};jR(n,uE(o,Rv(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&qm(Wl())&&(u.gcChoix=QL(_L(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,pm(),mv(),D("tawStick")?.classList.add("on");break}}function oS(e){D("taw")?.classList.toggle("cadre-casse",e)}function rS(){return D("taw")?.querySelector(".g-cadre")??null}let nl=-1;function aG(e){const t=rS();if(e>=1){nl>=0&&t?.style.removeProperty("border-color"),nl=-1;return}const n=Math.round(Math.max(0,e)*100);n!==nl&&(nl=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Oy(){const e=Z();u.gcPhase==="retour"&&aG(Ck(hr(),e)),oS(uq(u,e))}function cG(){oS(!1),nl>=0&&rS()?.style.removeProperty("border-color"),nl=-1}function ol(e){for(;Wo(u.gcPhase)<Wo(e);)iG(tS[Wo(u.gcPhase)+1])}function lG(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*_;return Zi(e)?t>=se.encre+Ps/1e3:t>=Gr.disperse}function gw(e){const t=u.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube",u.gcTube=Qm(),Pd(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on"))}function uG(){jm();const e=P8*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const fG=Is;function sS(e){return(Ct(e)+1-Ct(zr))*q.vitesse*_}function dG(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>fG||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function hG(){const e=u.gcChoix;if(qm(Wl())&&(!e||!Zi(e)))return;const t=se.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function pG(e){if(!qs())return;u.gcT++,dG(),Wo(u.gcPhase)<Wo("tube")&&(ol(RI(u.gcT).phase),$j(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(hm(u.gcTube,sS(u.gcT)),u.gcTube.peur=pf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;t.chute>=0&&t.chute+1>=q.chute?gw(!1):Pd(n,u.gcT,Z())>=0||(n?.cartes&&(n.cartes=null),KR(t,e),t.sortie>=0&&ol("choix"),!qm(Wl())&&t.sortie*_>=G8&&ol("retour"),u.gcChoix&&SN(u.gcChoix),lG()&&(Zi(u.gcChoix)?ol("retour"):gw(!0)))}if(u.gcPhase==="retour"){const n=py();if(++u.gcRetour,!n&&py()&&hG(),u.gcRetour>=JI){uG();return}}Oy()}function mG(e){if(!(!qs()||Wo(u.gcPhase)>=Wo(e))){if(e==="choix"){ol("tube"),Oy(),rM("deux",!1),YR(u.gcTube);return}ol(e),KE(),Oy()}}const gG=6;function Kae(){!qs()||Wo(u.gcPhase)>Wo("tube")||(Wo(u.gcPhase)<Wo("tube")&&mG("tube"),rM("deux",!1),HR(u.gcTube,gG))}function jm(){sj(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,HE(),mv(),$k(null),D("tawStick")?.style.removeProperty("opacity"),cG();for(const e of Uy)e()}const Uy=[];function Fd(e){Uy.includes(e)||Uy.push(e)}const Ny=Math.PI*2,Jh=()=>(Q.hauteur||oe.ecranRef)/oe.ecranRef;function iS(e){const t=Cu(0,e);return{x:t.x,y:t.y}}function yG(e,t){const n=Q.largeur,o=Q.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function sM(e){if(e)return null;const t=YU(u);if(t<0||!Q.largeur||!Q.hauteur)return null;const n=iS(e),o=yG(n.x,n.y),r=KU(t,o,Jh());return r?{o:r,x:n.x,y:n.y,anneaux:ZU(r,o)}:null}function eg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const yw=new WeakMap;function bG(e){let t=yw.get(e);return t||(t=document.createElement("canvas"),yw.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function aS(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Ny),o>0&&e.arc(t,n,o,0,Ny,!0)}function bw(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),aS(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const E=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),T=Math.min(C,M);if(P-E<.5||T-k<.5)continue;const S=r+(E-r)/h,R=s+(k-s)/h;e.drawImage(t,S*p,R*m,(P-E)/h*p,(T-k)/h*m,E,k,P-E,T-k),$m(e.canvas,(P-E)*p,(T-k)*m)}e.restore()}function cS(e,t,n,o,r,s,i){if(!s.length)return;const a=LL(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];bw(e,a,t,n,o,r,g,0,eg(o,r,g.a,g.b,t,n))}e.restore();return}const c=bG(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=eg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)bw(c,a,t,n,o,r,m,m.a,eg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",aS(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),$m(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function xG(e,t,n,o){const r=Et.point,s=tN(u,Jh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Ny);const i=Math.min(1,s.coeur/(r.coeur*Jh()));e.lineWidth=2*r.contour*Jh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function vG(e,t,n,o=Z()){if(u.gcOuverture<0)return;const r=sM(o);r&&cS(e,t,n,r.x,r.y,r.anneaux,!1)}function MG(e,t,n){if(u.gcOuverture<0)return;const o=sM(Z());if(!o)return;const r=Q.origine;cS(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const wG="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",q0=new Map;function xw(){for(const e of q0.keys())e.style.removeProperty("translate");q0.clear()}function AG(){const e=u.gcOuverture>=0?sM(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){q0.size&&xw();return}const n=t.getBoundingClientRect();for(const o of ao(wG)){let r=q0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},q0.set(o,r),Fd(xw)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?zh(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function CG(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=iS(t);xG(e,n.x-Q.origine.x,n.y-Q.origine.y,t)}const kG=60,LG=5e3;let iM="",Qy=null,jc=null,Ar=null,st=null,aM=null,Sf=null,cM="",Hl=-1/0,jy=-1/0,Ia=null,Pf=!1,vw=0,Mw=0,ww=!1;const wo=[],rl=[];function Gy(){st&&(st.width=0),st=null,aM=null,Sf=null,cM="",Ar=null,jc=null,iM="",Qy=null,Hl=-1/0,jy=-1/0,Ia=null,wo.length=0,rl.length=0}const EG=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function SG(){return EG()&&u.gcT>=Ye-kG?!0:(iM&&Gy(),!1)}const PG=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function lS(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function Aw(e,t,n){st||(st=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);st.width=Math.max(1,Math.ceil(e*o)),st.height=Math.max(1,Math.ceil(t*o));const r=st.getContext("2d");if(!r){st=null;return}r.setTransform(o,0,0,o,0,0),aM=n.peindre(r),Sf=n.teinte,cM=lS(Sf(e/2,t/2)),Ar&&EI(Ar,n.astres),Hl=Ye-1,wo.length=0,rl.length=0}const nn=new Float32Array(8),TG={};function DG(e,t){const n=Ar,{i0:o,i1:r}=AI(n,Hl,e);if(Hl=e,r<=o||!st)return;const s=st.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=uo(t);for(let a=o;a<r;a++){const c=n.ordre[a];uk(n,c,nn),s.moveTo(nn[0],nn[1]);for(let y=2;y<8;y+=2)s.lineTo(nn[y],nn[y+1]);if(s.closePath(),!n.envol[c])continue;wI(n,c,nn);const l=(nn[0]+nn[2]+nn[4]+nn[6])/4,f=(nn[1]+nn[3]+nn[5]+nn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=nn[y]-l,h[y+1]=nn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Bo(l,f,d,{sorte:"ciel"},Zo(CI(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||wo.push({p:m,poly:h,couleur:lS(Sf?Sf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function BG(e){let t=0;for(const r of wo)r.fin>e?wo[t++]=r:rl.push(r.p);wo.length=t;const n=T0.bouchee/_;let o=0;for(const r of rl)r.tb+r.T>e-n&&(rl[o++]=r);rl.length=o}function RG(e,t,n,o){ww||(Fd(Gy),ww=!0);const r=u.gcT;if((Qy!==u.gcDefile||e!==vw||t!==Mw)&&(Gy(),Qy=u.gcDefile,vw=e,Mw=t,iM=`${e}x${t}`),!Ar){if(jc||(jc=MI(e,t,Cu(Ye),TG,YC(je.envol*je.densite),LG)),r>=Ye){for(let i=jc.next();;i=jc.next())if(i.done){Ar=i.value;break}}else if(r!==jy){jy=r;const i=jc.next();i.done&&(Ar=i.value)}}return Ia=r,Pf=o,r<Ye||!Ar?{pouls:0,peint:!1}:r>Tr()&&!wo.length?(st&&(st.width=0),st=null,{pouls:rw(),peint:!0}):((!st&&r<=Tr()||st&&r<Hl)&&Aw(e,t,n()),!o&&st&&r>Hl&&DG(Math.min(r,Tr()),t),BG(r),{pouls:rw(),peint:!0})}const FG=[...ws.echos,[0,Io.opacite]],$G={x:0,y:0,e:0,rot:0,u:0,vers:0},Pc=new Map;function IG(e,t,n,o,r){const s=o.e*(1+ws.etire*o.u*o.u)*n,i=o.e*(1-ws.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function Cw(e,t,n,o){const r=Ia;let s=0;for(const i of t){if(o&&(r-i.p.tb<ws.echoDes*i.p.T||!TE(i.p)))continue;const a=DE(i.p,r-o*i.p.T,n.x,n.y,$G);a&&(s||e.beginPath(),IG(e,i.poly,1,a,0),s++)}return s>0}function kw(){return!Pf&&st?st:null}function qG(e,t,n,o){const r=Ia??u.gcT;if(AU(e,t,n),st){const s=e.globalAlpha;Pf&&(e.globalAlpha=s*(1-PG((r-Ye)/(Tr()-Ye)))),e.drawImage(st,0,0,st.width,st.height,0,0,t,n),e.globalAlpha=s}return o&&!Pf&&wo.length&&_G(e,o),aM}function _G(e,t){for(const s of Pc.values())s.length=0;for(const s of wo){let i=Pc.get(s.couleur);i||(i=[],Pc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Pc)i.length||Pc.delete(s);const n=cM||wo[wo.length>>1].couleur,o=e.globalAlpha,r=eI();for(const[s,i]of FG)if(!(s&&!r)){if(e.globalAlpha=o*i,s){Cw(e,wo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Pc)Cw(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function OG(){return!Ar||Ia===null?null:Pf?Ia>=Tr():LI(Ar,Ia)}const UG={x:0,y:0,e:0,rot:0,u:0,vers:0},Tf=[...ws.echos,[0,Io.opacite]],Lw=new WeakMap;function NG(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(T0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=GQ(s.p))}return Math.min(T0.poulsMax,e+o*T0.pouls)}function QG(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)YG(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*_/Ne.palit;i<=0||(e.globalAlpha=i,tg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){GG();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-en((r-s.p.tb)*_/Ne.efface);if(i<=0)continue;e.globalAlpha=i,tg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}TE(s.p);for(let i=0;i<Tf.length;i++){const[a,c]=Tf[i];if(a)continue;const l=DE(s.p,r-a*s.p.T,t.x,t.y,UG);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){zG(i,a>0,s,l,f);continue}e.globalAlpha=c,tg(e,s,l,f)}}VG(e)}e.restore()}function jG(e,t){const n=u.gcCadre,o=u.gcT,r=u.gcPhase;if(!n||!n.segs.length||o<yl||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-en((o-yl)/(bk-yl)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const lM=Tf.map(()=>[new Map,new Map,new Map]),uS=new WeakMap;function GG(){for(const e of lM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function zG(e,t,n,o,r){const s=WG(n),i=HG(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=lM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&uS.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+ws.etire*o.u*o.u),d=o.e*(1-ws.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function VG(e){for(let t=0;t<Tf.length;t++){const n=Tf[t][1],o=lM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=Yv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?uS.get(s):void 0;l&&(e.globalAlpha=n*ct.lisereA,e.lineWidth=ct.lisere,e.strokeStyle=l,e.stroke())}}}}function tg(e,t,n,o){const r=n.e*(1+ws.etire*n.u*n.u),s=n.e*(1-ws.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Lw.get(t);i===void 0&&(i=mE(e.measureText(t.ch),t.corps,-t.h/2,t.h),Lw.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":PE(e,0,0,t.larg,t.couleur,1,cm.cueilli,t.bord??Ne.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const ng=8,Ew=new WeakMap,mh=new Map,JG=512;function WG(e){let t=Ew.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},Ew.set(e,t)),t}function HG(e,t,n){const o=Math.max(0,Math.min(ng-1,Math.floor(n*ng)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=mh.get(s),r===void 0){const i=o/(ng-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,mh.size>=JG&&mh.clear(),mh.set(s,r)}t.crans[o]=r}return r}function YG(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*_/Ne.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=bE(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Lt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Dt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function er(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ji(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Cl=1-Vt.part,Sw=Math.min(Vt.passage,Vt.part/2),Z1={midi:Cl/2,crepuscule:Cl,minuit:Cl+Vt.part/2},gh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:Z1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:Z1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Lt(e.haut),bas:Lt(e.bas),encre:Lt(e.encre),soleil:Lt(e.soleil)}));function fS(e){let t=0;for(;t<gh.length-2&&e>gh[t+1].h;)t++;const n=gh[t],o=gh[t+1],r=er((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function $d(e){return e<=Cl?0:Math.min(er((e-Cl)/Sw),er((1-e)/Sw))}const dS=Lt("#EEF1F5"),hS=Lt("#1E2947"),XG=pe(dS,hS,Vt.haut),KG=pe(dS,hS,Vt.horizon),pS=Lt("#141A33");function Yl(e,t,n,o=0){const r=tz(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:zy(r.haut,ZG,$t.fonceHaut*o,$t.encreCiel),bas:zy(r.bas,ez,$t.fonceBas*o,$t.encreCiel),contraste:r.contraste*(1+.15*o)}}const ZG=Lt("#0F1426"),ez=Lt("#232B45"),Pw=Lt(W);function zy(e,t,n,o){if(Tw(Pw,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;Tw(Pw,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function mS(e){return zy(e,pS,$t.nuee,$t.encreMin)}function gS(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,mS(e.haut),XF(t))}}function tz(e,t,n){const o=fS(e),{trou:r}=t;let s=pe(o.haut,Lt("#F2D6CC"),n*gs.force),i=pe(o.bas,Lt("#F7E4DC"),n*gs.force*.8),a=pe(o.encre,Lt("#5C1A10"),n*gs.encre);s=pe(s,Lt("#D9D7CF"),r*.9),i=pe(i,Lt("#E6E4DD"),r*.7),a=pe(a,Lt("#0B0B07"),r);const c=$d(e),l=Ft.contraste*(1+.6*r)*(1-uM(t))*(1+(Vt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,XG),bas:f(o.bas,i,KG),encre:f(o.encre,a,pS),soleil:o.soleil,contraste:l,hautJour:s}}function ep(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function Tw(e,t){const n=ep(e),o=ep(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const nz=fS(Z1.midi).haut;function Vy(e,t){const n=(ep(e.haut)+.05)/(ep(nz)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Vt.suit*(1-Dw(o)/Dw(t))}function Dw(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const yS=.28,oz=.163;function bS(e){return 1-Vt.teinte*Math.min(1,Math.max(0,e))}function Or(){const e=pd(),t=gS(Yl(Q.heure,{trou:0,defi:Q.etats.defi},0,e),e),n=Vy(t,yS)/bS(t.nuit);return Lt(He).map(o=>Math.min(255,Math.round(o*n)))}function rz(e,t){const n=((e+t)/Vt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const So=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function sz(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function uM(e){const{paliDefi:t,paliDedale:n}=Ft;return e.defi*(t+(n-t)*(e.dedale??0))}const fM=667,Id=375,xS=16,ka=Math.ceil(Math.max(xS,he.trait.long)*he.rouge.couchee*1.3)+4,vS=4,iz=Math.max(xS,he.trait.long*1.5)+4;function az(e){return 1+he.profondeur*(e-.5)}const cz=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),Jy=10,tp=31,go=(()=>{const e=ji(tp),t=ji(tp+2);return Array.from({length:cz},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:az(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function lz(){const e=go.length,t=ji(tp+1),n=ji(tp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:MS(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function MS(e){return he.coups.tous*60*(.5+e())}const Q={defile:0,image:0,heure:Ft.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:ji(Ft.graine+1),allure:Ft.allureCalme,largeur:fM,hauteur:Id,pouvoirs:{bleu:0,rouge:0},pluie:lz(),couloirs:BO(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Wy(e=Date.now()){const t=e/1e3/Ft.duree;Hy=Yy!==void 0?Yy:uz()?Z1.minuit:null,Q.heure=Hy??t%1,Q.jours=Math.floor(t)%Vt.lunaison}let Hy=null,Yy;function Zae(e,t=Date.now()){Yy=e,Wy(t)}function uz(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function wS(e){const{monte:t,tient:n,retombe:o}=gs;return e<0?0:e<t?er(e/t):e<t+n?1:1-er((e-t-n)/o)}function fz(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:X.active||X.injecting||u.injecting||S4()?1:0,dedale:S4()?1:0}}function dz(){const e=Q.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});Q.vols.push({x:Q.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function hz(e,t){const n=Q.hauteur,o=So[e],r=hM(n)[e].pts,s=PS(t+Q.defile*o.vit,pM(e,n))/(n/Id);return r[Math.min(r.length-1,Math.round(s/2))].y}function pz(){const e=Q,t=ji(Ft.graine+2+u.defisGagnes),n=vn.plan,o=[.7,1,1.4][n],r=e.largeur*vn.depuis,s=Math.ceil((vn.oiseaux-1)/2)*12*o,i=Array.from({length:vn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:hz(n+1,r-m*vn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(fM*(1-vn.depuis)+40+s),l=Math.round(vn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*vn.cime,duree:l,oiseaux:i}}function mz(e,t,n){const o=n-t.rang*vn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=er(r*3),c=vn.serre+(1-vn.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(vn.battement-1)*l*(1-Math.exp(-o/l))/6,encre:er(o/14)*er((e.duree-o)/10)}}function gz(){const e=Q;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=vn.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Tv()?pz():e.fete&&++e.fete.age>vn.etale+e.fete.duree&&(e.fete=null)}function yz(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:Ft.allureCalme}function bz(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function AS(e,t){return{lx:e+2*ka,ly:t+vS+iz}}function CS(){const e=Math.min(2,Q.largeur*Q.hauteur/(fM*Id));return Math.min(go.length,Math.round(he.gouttes*e*(1+JF())))}function xz(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function Xy(e,t){return er((e-t*he.tour)/(1-he.tour))}function vz(){const e=Q.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:Q.largeur+ka+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function kS(e){let t=0;for(const n of Q.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function LS(e){const t=he.rideaux.largeur,n=(e+Q.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+Q.image*7e-4)}function Mz(e,t){let o=0;for(let r=0;r<48;r++)o+=LS(e+(r+.5)/48*t);return o/48}function og(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function ES(){return Math.min(go.length,Math.ceil(CS()*(1+he.rideaux.part))+Jy)}function wz(e){const t=Q,n=t.pluie,o=1/(he.fondu*60),r=bz();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=xz(t.image),i=.55+.45*MC(),a=(nv()-te.penteMin)/(te.penteMax-te.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=AS(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(vz(),n.prochainCoup=MS(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ka)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=CS(),p=Mz(-ka,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=ES();for(let b=0;b<y;b++){const M=go[b],x=Xy(t.pouvoirs.bleu,M.tour),A=Xy(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-ka,E=n.coups.length?kS(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+he.ecartPente*.3*M.dp+.9*E,T=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),S=1.2+M.v,R=w*k+A*i*S,F=w*(T-P*k)-A*i*c*S,I=w*(1+he.profondeur*(1.2*M.z-.6))+A,$=F+(x*he.bleu.remonte-I*he.emport)*e,B=n.x[b]+$/l,O=n.y[b]+R/f;n.x[b]=B-Math.floor(B),n.y[b]=O-Math.floor(O),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=R>.01?F/R:0;const U=he.rideaux.part*(LS(n.x[b]*l-ka)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+U)+Jy/2-b)/Jy))}}function Az(){const e=Q;e.image++;const t=1/(Ft.passage*60),n=fz();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=gs.monte+gs.tient+gs.retombe&&(e.coupAge=-1)),e.allure+=(yz()-e.allure)*Ft.lissage;const o=e.allure*(1-Ft.freinDefi*e.etats.defi);e.defile+=o,e.heure=Hy??e.heure+1/(Ft.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Vt.lunaison);const r=Tv();VF($d(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<Ft.vols/3600&&!r&&dz();for(const s of e.vols)s.x-=.35+o*So[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),gz(),wz(o),$O(e.couloirs)}let Hr=null;function dM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function Bw(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let yh=null;function hM(e){if(yh&&yh.H===e)return yh.plans;const t=ji(Ft.graine),n=So.map((o,r)=>{const s=sz(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return yh={H:e,plans:n},n}const Cz=14,kz=e=>(30+150*(1-Ft.brume))*(e/375),Lz=()=>.06+.3*(1-Ft.brume);function Ez(e){return 1+Ft.flou*e.flouMul*.5}function Sz(e,t,n){const o=Ez(e),r=dM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])Bw(i,a,h,0,n),i.fill();const c=Cz,l=kz(n),f=Lz(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])Bw(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function Pz(e,t){if(Hr&&Hr.W===e&&Hr.H===t)return Hr;const n=dM(e,t);if(!n)return null;let o=Hr&&Hr.H===t?Hr.masques:null;if(!o){const r=hM(t);o=[];for(let s=0;s<So.length;s++){const i=Sz(So[s],r[s],t);if(!i)return null;o.push(i)}}return Hr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Hr}let bh=null;function SS(e){if(bh&&bh.H===e)return bh.m;const t=e/Id,n=hM(e),o={vit:So.map(r=>r.vit),periode:So.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return bh={H:e,m:o},o}function pM(e,t){return So[e].periode*(t/Id)}const PS=(e,t)=>(e%t+t)%t;function kl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:l,H:f,bx:d}=t,h=pM(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,l,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-PS(o,h);m<l;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Dt(r),d.fillRect(0,0,l,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,l,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,l,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,l,f)}let rg=null;const sg=new WeakMap;function TS(e){if(!sg.has(e)){if(!rg){const t=dM(160,160);if(!t)return null;const n=ji(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);rg=t[0]}sg.set(e,e.createPattern(rg,"repeat"))}return sg.get(e)??null}const Tz=Lt(_i),Dz=Lt(vu);function DS(e,t,n,o){const r=Q.pluie,s=ES(),{lx:i,ly:a}=AS(t,n),c=w=>r.x[w]*i-ka,l=w=>r.y[w]*a-vS,f=(w,C,E=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*E,P-C)},d=PO(),{x:h,y:p}=Q.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,go[w].l*go[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=wL();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Xy(y,go[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:E}=og(w);e.lineWidth=E,e.strokeStyle=Dt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=go[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Dt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=go[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const E=go[w],{encre:k,epaisseur:P}=og(E.plan),T=m(w)?1-(d?.k??0):1;T<=0||(e.lineWidth=P,e.strokeStyle=Dt(o,k*C*T),e.beginPath(),f(w,E.l*E.kz,T),e.stroke())}if(Q.pouvoirs.bleu<=0&&Q.pouvoirs.rouge<=0)return;const M=pe(o,Tz,he.pigment),x=pe(o,Dz,he.pigment),A=he.bleu.point;e.strokeStyle=Dt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,go[w].l);e.stroke(),e.fillStyle=Dt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),E=l(w);e.moveTo(C+A,E),e.arc(C,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||C===0&&E===0||(C===1||E===1)&&k===1)continue;const P=go[w],T=og(P.plan),S=1-C-E,R=pe(pe(o,M,C),x,C<1?E/(1-C):0),F=k*(S*T.encre+C*he.bleu.encre+E*he.rouge.encre),I=P.l*(S*P.kz+E);I>.3&&(e.strokeStyle=Dt(R,F),e.lineWidth=S*T.epaisseur+C*.7+E*.9,e.beginPath(),f(w,I),e.stroke()),C>0&&(e.fillStyle=Dt(R,F),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function Bz(e,t,n,o){const r=t.k;e.strokeStyle=Dt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=Q.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function Rz(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=mz(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Dt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function BS(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Cl));return{sx:e*.72,sy:t*(.42-.22*o+.3*$d(n)),mx:e*.2,my:t*.2}}function Fz(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function $z(){return!!u.dlLab||Tv()||u.gcOuverture>=0}function Iz(){const e=Z()?0:wS(Q.coupAge),t=Yl(Q.heure,Q.etats,e,pd());return[...t.bas,...t.encre,255*uM(Q.etats),...bU(u,OG())]}function qz(e){return e<.7?er(e/.7):er((1-e)/.3)}function RS(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Ll(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=RS(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Dt(r,.55*Ft.brume*qz(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function _z(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),DS(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function Oz(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=RS(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Ll(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function Uz(e,t,n,o,r,s,i,a){const{W:c,H:l}=t,f=So[n],d=Q.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=ZI(n,o);if(A<=0)return;kl(e,t,n,d,h,0,A),Ll(e,f,c,l,r,A);return}const p=SS(l),m=l/Ly,g=KI(n,o,c,l,cU(p,n)*m);if(!g)return;if(g.sec){kl(e,t,n,d,h),Ll(e,f,c,l,r);return}const y=xe.monts,b=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),x={i:n,dec:d,per:pM(n,l),crete:A=>aU(p,n,A/m)*m,perle:M,grain:null};kl(e,t,n,d,b,0,1,A=>PU(A,c,l,{...x,grain:TS(A)},g)),Ll(e,f,c,l,r,g.brume)}function FS(e,t,n,o,r,s,i,a){const c=Q,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Dt(g)),A.addColorStop(1,Dt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=$d(c.heure),{sx:C,sy:E,mx:k,my:P}=BS(n,o,c.heure);if(w<.99&&(e.fillStyle=Dt(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Vt.lueur>0){const S=Vt.lueurPortee*p,R=e.createRadialGradient(k,P,6*p,k,P,S);for(let F=0;F<=8;F++)R.addColorStop(F/8,Dt(Df,.55*Vt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=R,e.fillRect(k-S,P-S,S*2,S*2)}const T=pe(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Dt(pe(T,Df,m)),Fz(e,k,P,16*p,rz(c.jours,c.heure)),e.fill(),Kg(e,n,o,l,p,1),kl(e,t,1,c.defile*.04,pe(y,b,Math.min(1,x*.35)),o*.7),s$(e,n,o,l,mS(g),a,c.defile,c.image),PC(e,l,p,0,y,c.defile,f),A}const ig=8;function Nz(e,t,n,o,r,s,i){const a=Q,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=$d(a.heure),{sx:y,sy:b,mx:M,my:x}=BS(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),Df,c),P=Vt.lueurPortee*m;return{peindre:T=>FS(T,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(T,S)=>{const R=(Math.min(ig-1,Math.floor(Math.max(0,S/n)*ig))+.5)/ig;let F=pe(l,f,R);A>0&&Math.hypot(T-y,S-b)<A&&(F=pe(F,C,E));const I=Math.hypot(T-M,S-x);return c>.01&&Vt.lueur>0&&I<P&&(F=pe(F,Df,.55*Vt.lueur*c*Math.pow(1-I/P,2))),I<16*m&&(F=k),F},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function Qz(e,t,n){if(t<1||n<1)return;const o=Pz(t,n);if(!o)return;const r=Q,s=Z(),{trou:i}=r.etats,a=uM(r.etats),c=a/Ft.paliDedale,l=s?0:wS(r.coupAge),f=pd(),d=Yl(r.heure,r.etats,l,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=WU(n,r.defile,()=>SS(n),s),M=SG()?RG(t,n,()=>Nz(o,t,n,l?Yl(r.heure,r.etats,0,f):d,c,i,f),s):null,x=wU(e,t,n,r.origine,NG(M?.pouls??0,s));if(x?.couvre){e.save(),CU(e,x,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-$t.defi*r.etats.defi),C=HF(w,A),E=M?.peint?qG(e,t,n,x?.sphere??null)??e.createLinearGradient(0,0,0,n):FS(e,o,t,n,d,{lueurs:C,attenue:w},{ef:c,et:i},f),k=u.gcPhase==="retour"?hr():null;for(let S=0;S<So.length;S++){const R=So[S];if(k!==null)Uz(e,o,S,k,m,g,y,s);else if(!b)kl(e,o,S,r.defile*R.vit,pe(m,g,Math.min(1,y*R.prof))),Ll(e,R,t,n,m);else if(!b.parti[S]){const I=pe(m,g,Math.min(1,y*R.prof)),{dec:$,opacite:B}=b,O=kw();kl(e,o,S,$[S],I,0,B[S],null,O),O?Oz(e,o,R,m,B[S],O):Ll(e,R,t,n,m,B[S])}const F=pe(m,g,Math.min(1,y*(R.prof+.25)));for(const I of r.vols)I.plan===S&&Bz(e,I,n,F);r.fete&&r.fete.plan===S&&Rz(e,r.fete,pe(m,g,Math.min(1,y*(R.prof+.25)*vn.encre))),S===0?(Kg(e,t,n,C,A,.35),PC(e,C,A,1,m,r.defile,w)):S===1&&Kg(e,t,n,C,A,.12)}const P=y/(1-a)*Cn.encre;if(QO(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:So.map(S=>Dt(pe(m,g,Math.min(1,P*S.prof)))),image:r.image}),!s){const S=pe(pe(m,g,Math.min(1,y*1.8)),R1,.5*YF(C)),R=b?kw():null;R?wL()<1&&_z(e,o,S,R):DS(e,t,n,S);const F=pe(m,g,Math.min(1,y/(1-a)*1.8));jO(e,r.couloirs,r.origine.x,r.origine.y,I=>Dt(F,I))}const T=TS(e);if(T&&(e.fillStyle=T,e.fillRect(0,0,t,n)),x){jG(e,s),QG(e,x.sphere,s);const S=Fv(u,s);QU(e,t,n,x.sphere,S),LU(e,x,t,n,Dt(g)),jU(e,t,n,x.sphere,S)}if(vG(e,t,n,s),i>.01){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}if(l*gs.bords>.005){const S=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);S.addColorStop(0,"rgba(150,30,20,0)"),S.addColorStop(1,`rgba(150,30,20,${(.18*l*gs.bords).toFixed(3)})`),e.fillStyle=S,e.fillRect(0,0,t,n)}k!==null&&x&&TU(e,t,n,k,p,m,Df,s,S=>kU(S,x,t,n)),e.restore()}const Df=Lt(He),Fe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Lu(){return hF(u.smokeTimer,u.agite,u.penche)}function jz(e){const t=Math.abs(e),{min:n}=Fe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function Gz(e){const[t,n]=vF(e);return[t+Fe.recul,n*(1-Fe.recul/4)]}function zz(e){const t=Lu(),[n,o]=e==="queue"?Gz(t.queue):MF[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function Rw(e,t,n,o,r){const[s,i]=zz(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function Vz(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),Rw("queue",o.queue,Fe.vie,Fe.eventail,n);const r=jz(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Fe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Fe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);Rw(r.de,o.filPointe,i,a,n)}function Xl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function mM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $S(e){const t=Fe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function IS(e){return 1-mM((Xl(e)-$S(e))/Fe.bascule.fondu)}function qS(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function Jz(e){return mM(qS(e))}function Wz(){const e=Fe.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=$S(n);if(Xl(n)<o)continue;n.defait=!0;const r=n.large??Fe.eventail,s=e.chance*(r/Fe.eventail)*(n.dePointe?Fe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=gM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Fe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Fe.eventail)*Math.max(e.col,_S(n))-i),a:mm*(n.life/n.maxLife)*e.densite,fondu:Fe.bascule.fondu*n.maxLife,avance:(Xl(n)-o)/Fe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function Hz(e){return Math.min(1,(e.debut??Fe.bascule.debut)+(e.avance??0)*Fe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function Yz(e){return Q.pluie.coups.length?kS(e+(Q.largeur-u.width)/2):0}function Xz(){if(Z())return;const e=Fe.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?Hz(n):Xl(n),e.depart),r=Yz(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Fe.coup.agite*r)*i*o,n.x-=Fe.coup.etire*r*o,n.bulle){const a=mM(qS(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function gM(e){const t=e.large??Fe.eventail,n=e.dePointe?Fe.pointe.trait:Fe.trait;return(n+(t-n)*Math.pow(Xl(e),Fe.courbe))*_S(e)*(1-Fe.bascule.amincit*(1-IS(e)))}function Kz(e,t){const n=Fe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function _S(e){const t=Fe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Xl(e),t.depart)*(2*r-1)}function Zz(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=gM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let It=Bt;function OS(e,t){const n=It;It=e;const o=t();return It=n,o}function gr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Kx(e),s=Zx(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=It;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,It=h/n;const p=t();return u.birdX=f,u.birdY=d,It=h,p}function US(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return P1(u.birdX,u.birdY,It,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return P1(u.birdX,u.birdY,It,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(It+n)*(It+n)}function NS(){const{birdX:e,birdY:t}=u,n=It*.7;return[[e,t],[e-It,t],[e+It,t],[e,t-It],[e,t+It],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function yM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of NS())if(Wg(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||Wg(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function eV(e){const t=fC(e);for(const[n,o]of NS())if(Wg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function bM(e){return dd(e,u.height).some(([t,n,o,r])=>P1(u.birdX,u.birdY,It,t,n,o-t,r-n))}function Fw(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(It+t)*(It+t)}function tV(e,t){return P1(u.birdX,u.birdY,It,e.x-t,(e.y??0)-t,t*2,t*2)}function QS(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+qe()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+qe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function nV(){Hi("ramassable");const e=u.width+22;u.relic={x:e,y:QS(e,13),s:13,bob:0,rot:0}}function oV(){Hi("ramassable");const e=u.width+22;u.braise={x:e,y:QS(e,11),s:11,bob:0,rot:0}}const Ky={taille:15,pousse:2.4};function rV(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Ky.taille}function sV(e){if(!gr(e,()=>US(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Bt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Es(e),e.vx0=r*Ky.pousse,e.vy0=s*Ky.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function iV(){if(u.svPhase==="none"){Yx(u)||(u.svTimer--,u.svTimer<=0&&aV());return}u.svT++,u.svPhase==="salve"&&u.svT>=Mn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=Mn.repit&&(u.svPhase="none",u.svT=0,ud(u,"sv"))}function aV(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,pc(),wm()}function cV(){return u.svPhase==="repit"}function lV(e){return Math.max(Mn.intervalleMin,Math.round(e/Mn.cadence))}function uV(){return Math.max(Mn.mecheMin,jC(ro(Mn.pres,Mn.loin)))}function fV(e){const t=e<Mn.carrees,n=t?e/Mn.carrees:(e-Mn.carrees)/(1-Mn.carrees),o=n<Mn.gigognes?"gigogne":n<Mn.gigognes+Mn.muettes?"muette":"simple";return{carree:t,variante:o}}function dV(e,t,n,o,r=Mn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function hV(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const $w={meche:uV,hauteur:(e,t)=>dV(e,hV(),t,u.height-t)};function pV(){Hi("decor");const{carree:e,variante:t}=fV(qe());e?_h(t,$w):qh(t,$w)}function mV(){u.bouOn=!1,u.bouT=0,u.bouPh=0,$F()}function gV(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=te.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function jS(){xv()&&gV()}function Zy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function yV(e){return OS(te.r,()=>gr(e,()=>e.t==="gate"?yM(e):bM(e)))}function GS(e){const t=e.w??ye,n=z(u.birdX,e.x,e.x+t),o=e.t==="couloir"?dd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function xM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:YB})}function bV(e){const[t,n]=GS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},tv(Math.atan2(n-u.birdY,t-u.birdX),.75),ff(t,n,Math.sign(t-u.birdX)||1,0,.35)}function xV(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(kk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function zS(e,t){const[n,o]=GS(e),r=t.length;e.t==="couloir"?my(e,t):xV(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(te.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),x5(a.x,a.y??0),x5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;ff(n,o,s,0,1),tv(Math.atan2(o-u.birdY,n-u.birdX),1),ov(n,o,te.trophMur),xM(te.ptsMur,n,o)}function vV(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Es(e),e.tnTouche=1,e.vx0=t*te.push,e.vy0=n*te.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*te.r,s=u.birdY+n*te.r,i=!e.bouCompte&&e.bouLife===void 0;tv(Math.atan2(n,t),i?.6:.25),ff(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,ov(r,s,te.trophObjet),xM(te.ptsObjet,r,s))}function MV(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ls(t)||_r(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&yV(t)&&bV(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=te.r+Zy(t);r>=s||vV(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function wV(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function AV(){const e=BF().length,t=Math.min(te.popRMax,te.popR0+te.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ls(o)||_r(o)||!wV(o))continue;if(o.t==="couloir"||o.t==="gate"){OS(t,()=>gr(o,()=>o.t==="gate"?yM(o):bM(o)))&&zS(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Zy(o))continue;if(i<t*te.popDetruit){o.dead=!0,ff(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(ov(o.x,o.y??0,te.trophObjet),xM(te.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Es(o),o.tnTouche=1;const a=1-i/(t+Zy(o));o.vx0=r/i*te.push*(.8+.9*a),o.vy0=s/i*te.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,te.popRepit),rv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;ff(u.birdX+Math.cos(r)*te.r,u.birdY+Math.sin(r)*te.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/te.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function CV(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,rv(.4)):(u.bouPh+=te.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/te.dur),MV(),u.bouT<=0&&(u.bouOn=!1,AV())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=te.fisDur&&zS(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));FF()}function kV(){u.slowWave=zt.dur,u.slowGraine=Math.random()}function Kl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function np(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=zt,a=u.height,c=Kl(e/i)*Kl((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function VS(e){const{veines:t,veineL:n}=zt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function JS(){return zt.dur-u.slowWave}const LV=new Set(["mote","dislo","bcercle","betoile","batt"]);function WS(e,t,n,o){return Kl((u.width-e)/n)*Kl(t/o)}function EV(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||LV.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of $s(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=WS(o.x,i,zt.ecluseAmont,zt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=Iw(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Da(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:Iw(r,i,c)})}return{ecluses:t,cailloux:n}}function Iw(e,t,n){const o=n+zt.caillouPad;return WS(e,t,o*zt.caillouAmont,o*zt.caillouAval)}function eb(e,t,n,o,r){return e<t?Kl(1-(t-e)/o):e>n?Kl(1-(e-n)/r):1}function tb(e,t,n){const o=zt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*eb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*eb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:vM(t,r,n)}}function SV(e,t,n){const o=(e+t)/n-t,r=Math.min(o,zt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function vM(e,t,n){const o=zt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-eb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function HS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=zt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function PV(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=zt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function TV(e){const{seedRate:t,moteMax:n,seedSpeed:o}=zt,r=PV(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=JS();let p=f;for(let b=0;b<3;b++)p=f-np(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+np(p,l,h),y=tb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:HS(VS(p),m,h)*vM(l,f+y.y-g,e)})}}function DV(e,t){const{caillouPousse:n,caillouPousseR:o}=zt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function BV(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=zt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=JS();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=VS(g.ligne),b=tb(g.ligne+np(g.ligne,g.hx,m),g.hx,t),M=SV(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=tb(g.ligne+np(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(zt.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=HS(y,g.ph,m)/M.tasse;const T=g.x-u.birdX,S=g.y-u.birdY,R=T*T+S*S;if(e&&R<d&&R>.01){const F=Math.sqrt(R),I=(1-F/r)*s;g.vx+=T/F*I,g.vy+=S/F*I}e&&DV(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=vM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function RV(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=EV();e&&(TV(t),u.slowWave--),BV(e,t)}const YS=Math.PI/180;function Ho(e,t=0,n=1){return e<t?t:e>n?n:e}function qw(e){const t=Ho(e);return t*t*(3-2*t)}function Gm(e=et.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=Zt(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return Ho(1-(o-n)/Math.max(1,r-n))*t.fade}function FV(e){return et.loin*Math.pow(et.pres/et.loin,Ho(e))}function XS(){if(u.apercu)return 0;if(u.tnPhase==="warn")return et.pressent*Math.min(1,u.tnWarn/Rh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(et.pressent+(1-et.pressent)*Gm())}function KS(e=!1){return e?XS():u.peur.effroi}function $V(e,t,n=!1){const o=KS(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+Zt()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return ZS(e,t,a/l,c/l,o)}function ZS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const _0=["Non","!"],op=.3,e9=5,t9=3.5,n9=Ox,Cr=3,_w=56,Ow=20;function nb(e,t,n,o){return e*(t+n+o*op)+Math.max(0,e-1)*2*o*op}function IV(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*op,i:1}),s+=t+n+3*o*op;return r}function o9(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function Uw(e){if(Math.cos(e)<-.9)return!1;const t=n9+o9(e,_w,Ow)+et.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Cr+_w/2,s=Cr+Ow/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function qV(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*et.eventail*YS;let c=a;if(!Uw(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&Uw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function _V(e=Math.random){const{peur:t}=u;t.effroi+=(XS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Gm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/FV(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<et.maxi&&qV(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<et.duree)}}function OV(e,t,n,o){const r=Ho(e.age/et.duree),s=1+et.grossit*e.p,i=et.corps*s,a=t*s+2*e9,c=i+2*t9,l=1-Math.pow(1-r,3),f=qw(e.age/5),d=n9+o9(e.a,a,c)*f+et.elan*e.loin*l;return{x:Ho(e.x+Math.cos(e.a)*d,Cr+a/2,n-Cr-a/2),y:Ho(e.y+Math.sin(e.a)*d,Cr+c/2,o-Cr-c/2),l:a,h:c,corps:i,echelle:f*(1+et.rebond*Math.sin(Math.PI*Ho(e.age/11))),rot:e.penche*et.penche*YS*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-qw((r-.6)/.4))}}function UV(e){return e<=0?0:e<.34?1:e<.67?2:3}function r9(e,t,n,o){const r=et.corps+2*t9,s=t-18-r<Cr,i=e+12+n>o-Cr;return{x:Ho(i?e-12-n/2:e+12+n/2,Cr+n/2,o-Cr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const NV=e9;function QV(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=Ho(r-c-5,0,7);if(l<1.5)return null;const f=a?Ho(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Ho(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Bf(e,t=0,n=1){return e<t?t:e>n?n:e}function ag(e){const t=Bf(e);return t*t*(3-2*t)}function jV(){return u.injecting||u.dlLock?0:Gm(Qt.portee)}function GV(e){return Qt.videLoin*Math.pow(Qt.videPres/Qt.videLoin,Bf(e))}function zV(e){return Qt.cadLoin*Math.pow(Qt.cadPres/Qt.cadLoin,Bf(e))}function VV(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Zt()*1.5,r-Ox),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function JV(){return Math.floor(Qt.plafond*u.avale.entree)}function WV(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=jV();o>0&&n.entree===0&&(n.entree=u.souffle);const r=JV(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/GV(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/zV(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Qt.maxi&&(n.charge=Math.max(0,n.charge-1),VV(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Qt.chute)}function HV(e){const t=Bf(e.age/Qt.chute),n=Zt()*fn.dessin*.7,o=Qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Qt.tours*2*Math.PI*Math.pow(r,1.2),a=ag(e.age/5)*(1+.3*Math.sin(Math.PI*Bf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=Ox+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Qt.corps*(1+Qt.grossit*e.q),echelle:a*(1-.85*ag((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-ag((t-.82)/.18)}}function s9(e){return`−${e}`}function YV(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Qt.corps,o),texte:s9(t.perdu)}}function MM(e,t=0,n=1){return e<t?t:e>n?n:e}function i9(){return Zt()*fn.dessin*1.3}function XV(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=i9()+Kn.plein,o=Math.max(n+1,Kn.portee*Zt());return Math.pow(MM(1-(t-n)/(o-n)),Kn.monte)*e.fade}function KV(e){const t=u.happe;t.age++;const n=XV(),o=n>t.e,r=o?Kn.tension:Kn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Kn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=MM(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const ZV=-3;function eJ(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-ZV,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Kn.partie)*Math.min(1,y/8);let M=o*Kn.longueur*b;if(M>0){const w=Math.max(0,r-s-Kn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*Kn.pince*f*b*(.4+.6*MM(M/10));return A-=Kn.courbe*M*M/28,a||(A+=Kn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function tJ(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return eJ({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:i9(),age:o.age,reduit:t})}const nJ=9;function oJ(){u.serieAge=0,$q()}function rJ(){u.smoke.push({x:u.birdX-nJ,y:u.birdY,vx:-1.6,vy:0,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,porte:!0})}function sJ(){const e=u.serieAge;e<0||(e%P2.ecart===0&&rJ(),u.serieAge=e+1>(P2.bouffees-1)*P2.ecart?-1:e+1)}function iJ(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function aJ(e){const t=(e%ln.cadence+ln.cadence)%ln.cadence/ln.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function cJ(e){return 1+ln.ampleur*aJ(e)}const Nw=8;function lJ(e){const t=[];for(const n of[0,ln.anneau*ln.second]){const o=(e-n)/ln.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Nw+(ln.rayon-Nw)*r,encre:ln.encre*(1-iJ(o)),trait:ln.trait*(1-.6*o)})}return t}const uJ=Math.ceil(ln.anneau*(1+ln.second));function a9(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Qw=8;function fJ(e){const t=e/to.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:Qw+(to.rayon-Qw)*n,encre:to.encre*(1-a9(t)),trait:to.trait*(1-.6*t)}}function dJ(e){return e<0||e>=to.rentre?null:a9(e/to.rentre)}function hJ(e){return e>=to.yeuxApres&&e<to.yeuxApres+to.yeux}const pJ=Math.max(to.anneau,uJ,to.rentre,to.yeuxApres+to.yeux);function cg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function c9(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=w1;if(e<t){const g=cg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*cg(h),a:f*(h<d?1:1-cg((h-d)/(1-d)))}}function mJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function gJ(){if(mJ())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Gc=[];function yJ(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function l9(){const e=u.coeursPerdus;for(;Gc.length>e.length;)Gc.shift()?.remove();for(;Gc.length<e.length;)Gc.push(yJ());e.forEach((t,n)=>{const o=c9(t.age),r=Gc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function bJ(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>w1.elan&&(t.glisse+=w1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>c9(t.age)!==null)}(Gc.length||u.coeursPerdus.length)&&l9()}function wM(){u.coeursPerdus=[],l9(),k$()}const xJ=8;function u9(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>xJ,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const E=w*t+C;(C-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let E=Math.max(0,C);E<Math.min(n,C+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,T=Math.floor(k/t);m+=P,g+=T,P<y&&(y=P),T<b&&(b=T),P>M&&(M=P),T>x&&(x=T)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>E&&(E=P)}return{pixels:h,cx:w,cy:C,rayon:E+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function vJ(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const MJ=2;function f9(e,t=1024){const n=MJ,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function wJ(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function ob(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(wJ(e,t,n,o,r)),i.putImageData(a,0,0),s}function d9(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Wh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function AJ(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Xe.lancer*(1-Math.exp(-r/Xe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=Wh(1-o/Xe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(Wh(o/.14),Wh((1-o)/.45))}}function h9(e){return e*Xe.ecart}function CJ(e){return h9(Math.max(0,e-1))+Xe.effrite+Xe.vie[1]}const kJ={cote:40,haut:220,bas:20};function lg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const rp=new Set;function LJ(){for(const e of rp)e.boucle.stop(),e.cv.remove();rp.clear()}function EJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function p9(e,t,n){if(EJ())return!1;const o=gE(e,kJ);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let T=0;T<c.length;T++)f.push(l[T]*i+c[T]);const{morceaux:d}=u9(a,i,o.ch,f,{forme:"rond",petite:Xe.petite*s,grande:Xe.grande*s},Math.random),h=d9(a,i,f,o);if(!h||!d.length)return!1;const p=f9(d),m=ob(a,i,d,p);if(!m)return!1;const g=[];d.forEach((T,S)=>{const R=T.cx/s,F=T.cy/s,I=vJ(T.cy,o.lignes),$=o.lignes[I],B=$?($.haut+$.bas)/2/s:F,O=(o.gauche+o.droite)/2/s,U=Math.atan2(F-B,R-O)+(Math.random()-.5)*.8,J=Xe.eclat[0]+Math.random()*(Xe.eclat[1]-Xe.eclat[0]),V=Math.max(1.2,2*T.rayon/s),H=Wh((V-Xe.petite)/Math.max(.5,Xe.grande-Xe.petite));g.push({b:{x:R,y:F,d:V,depart:h9(I)+Math.random()*Xe.effrite,vie:Xe.vie[0]+Math.random()*(Xe.vie[1]-Xe.vie[0]),ex:Math.cos(U)*J,ey:Math.sin(U)*J,vitesse:Xe.montee*(.7+.6*H)*(.85+.3*Math.random()),balance:Xe.balance*(.5+.5*H)*(.7+.6*Math.random()),rythme:Xe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:T,place:p.places[S]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=T=>T.pixels.length<s*s,b=An(lg("--muted"),Xe.cerne.gris),M=An(lg("--bad"),Xe.cerne.faux),x=lg("--surface"),A=An(x,Xe.reflet),w=An(x,0),C=CJ(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:T,m:S,place:R,faux:F}of g){const I=AJ(T,E);if(!I)continue;const $=T.d*I.s/2;if(I.encre>0){r.globalAlpha=I.encre;const J=S.x1-S.x0+1,V=S.y1-S.y0+1,H=J/s*I.s,ne=V/s*I.s;r.drawImage(m,R.x,R.y,J,V,I.x+(S.x0/s-T.x)*I.s,I.y+(S.y0/s-T.y)*I.s,H,ne)}if(y(S)||I.cerne<=0)continue;r.globalAlpha=.9*I.cerne;const B=I.x-.36*$,O=I.y-.4*$,U=r.createRadialGradient(B,O,0,B,O,$*.6);U.addColorStop(0,A),U.addColorStop(.6,A),U.addColorStop(1,w),r.fillStyle=U,r.beginPath(),r.arc(I.x,I.y,$,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:b,r.lineWidth=.75,r.beginPath(),r.arc(I.x,I.y,Math.max(.1,$-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Xi({step(){E+=1e3/co;for(const T of g)T.parti||E<T.b.depart||(T.parti=!0,h.retirer(T.m));return E<C?!0:(P.boucle.stop(),P.cv.remove(),rp.delete(P),!1)},draw:k}),yE(o,n),k(),rp.add(P),P.boucle.start(),!0}let we=null,m9=null,zm=0,ai=0,Vm=!1,sp=1,rb=[],Hh=0;const g9=560,y9=320,SJ=g9+y9,b9=1e3;function Rf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function PJ(e,t){A9(),zm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();m9=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Ul(t),s.style.setProperty("--mult-l",`${BJ(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),v1.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;Rf(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function TJ(){return we}function x9(e,t){we&&(we.classList.add("en-paire"),Rf(we,e,t))}function DJ(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&x9(t.left+t.width/2,t.top)}function BJ(e){return Math.max(Ul(Math.max(1,e)).length,...Tk.map(t=>Ul(t).length))}function RJ(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,Rf(we,n.left+n.width/2,n.top)}function FJ(){return m9}function $J(){we?.classList.add("withmult")}function v9(e){if(Vm){sp=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Ul(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Jm()&&(n.offsetWidth,n.classList.add("saut"))}const M9=840;function Jm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function IJ(e){AM(),we&&(Vm=!0,rb=[setTimeout(()=>CM(e,!0),v1.descente+v1.lecture)])}function AM(){for(const e of rb)clearTimeout(e);rb=[],Vm=!1,sp=1}function qJ(e){w9(e),AM();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(CM(e),!0)}function CM(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Hh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==Hh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Vm=!1;const f=sp;sp=1,f>1&&v9(f)};if(Jm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(we!==n||r!==Hh)return;const f=Math.min(1,(performance.now()-c)/M9),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function _J(){we?.classList.add("acquis")}function w9(e){zm=Math.max(0,Math.floor(e))}const OJ=620;function UJ(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=A8(zm,e),r=parseInt(n.textContent??"",10)||0;if(ai&&cancelAnimationFrame(ai),ai=0,Jm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),jw(n,{nombre:5,retard:80,teinte:"faux"}),jw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/OJ),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ai=a<1?requestAnimationFrame(i):0};ai=requestAnimationFrame(i)}function NJ(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const zn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function jw(e,t={}){if(Jm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??zn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=zn.min+Math.pow(Math.random(),1.6)*(zn.max-zn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=zn.eclatMin+Math.random()*(zn.eclatMax-zn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(zn.monteeMin+Math.random()*(zn.monteeMax-zn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*zn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*zn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+zn.etalement+50)}}function QJ(){if(!we)return;const e=we;we=null,p9(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},b9)}function A9(){ai&&cancelAnimationFrame(ai),ai=0,AM(),Hh++,zm=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function jJ(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Rf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Rf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},y9)},g9)}const dt={setMult:v9,start:PJ,toEl:RJ,origine:FJ,showMult:$J,porterFerveur:IJ,valider:qJ,fondre:CM,miser:w9,entamer:UJ,acquire:_J,setValue:NJ,bloc:TJ,placer:x9,suivre:DJ,evaporate:QJ,kill:A9,home:jJ};function C9(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function Gw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const k9=e=>Math.min(5,Math.max(1,e));function L9(e){return id(Math.round(k9(e.p)))}function E9(e){return e.mode==="ressort"?e.cible:L9(e)}function GJ(e,t,n){e.v=t,e.cible=id(Math.round(k9(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function zJ(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Wm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const zw=4;function VJ(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/zw;for(let i=0;i<zw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Wm(e,e.cible),!1):!0}function JJ(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const WJ=1/60;let Ve=C9(),sb=null,O0=!1,Ff=!1,ib=1,Hm=0,ab=[],S9=()=>{},sl=null,ug=0,Vw=0,Tc=1,zs=[],kr=0;function kM(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const LM=()=>Hm*at.repere,U0=()=>at.ecart;function HJ(e){ae(e),ab=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),ab.push({el:n,u:t})}}function YJ(){const e=D("tiLuCorps");e&&!kM()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(at.vibre)}catch{}}function P9(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=F0(e)),n&&(n.textContent=Ul(mf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${F0(e)}, mise ${Ul(mf(e))}`)}function $f(){const e=LM();for(const n of ab){const o=JJ(n.u,Ve.p,at.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/at.fondu),i=e-o.y*U0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=L9(Ve);t!==ib&&(ib=t,P9(t),YJ(),S9(t))}function Yh(){sb??=Xi({step:()=>VJ(Ve,WJ,at.raideur,at.amorti),draw:$f}),sb.start()}function cb(e){if(GJ(Ve,e,at.elan),kM()){Wm(Ve,Ve.cible),$f();return}Yh()}function XJ(e,t){const n=e-t.getBoundingClientRect().top,o=at.rayon,r=Math.max(-1,Math.min(1,(LM()-n)/(o*U0())));return id(Math.round(Math.min(5,Math.max(1,Ve.p+o*Math.asin(r)))))}function KJ(e){e.addEventListener("pointerdown",n=>{if(!(!O0||Ff)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}sl=n.pointerId,Ve.mode="tire",Ve.v=0,Tc=Ve.p,ug=Vw=n.clientY,zs=[{t:n.timeStamp,y:n.clientY}],Yh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==sl||Ve.mode!=="tire")return;const o=n.clientY-ug;for(ug=n.clientY,Tc+=o*at.sensibilite/U0(),Ve.p=Gw(Tc,at.elastique),zs.push({t:n.timeStamp,y:n.clientY});zs.length>2&&n.timeStamp-(zs[0]?.t??0)>100;)zs.shift()});const t=n=>{if(n.pointerId!==sl||(sl=null,Ve.mode!=="tire"))return;if(Math.abs(n.clientY-Vw)<4){zJ(Ve,XJ(n.clientY,e)),kM()?(Wm(Ve,Ve.cible),$f()):Yh();return}const o=zs[0],r=zs[zs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),cb(s*at.sensibilite/U0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{O0&&(Hm=e.clientHeight,T9(),$f())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!O0||Ff)return;Ve.mode!=="tire"&&(Tc=Ve.p),Ve.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Tc-=o*at.molette/U0(),Ve.p=Gw(Tc,at.elastique),Yh(),kr&&clearTimeout(kr),kr=setTimeout(()=>{kr=0,cb(0)},130)},{passive:!1})}let Jw=!1;function T9(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${at.largeur}px`),t("--repere",`${LM()}px`),t("--lu-echelle",String(at.badge)),t("--cran-echelle",String(at.cranEchelle)),t("--cran-ms",`${at.cranMs}ms`),t("--jouer-d",`${at.bouton}px`),t("--jouer-y",`${Hm*at.boutonHaut}px`),t("--jouer-bord",`${at.boutonBord}px`)}function ZJ(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(Jw||(Jw=!0,KJ(t)),S9=e,Hm=t.clientHeight,T9(),HJ(n),Ve=C9(1),ib=1,Ff=!1,O0=!0,P9(1),$f(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function eW(){kr&&(clearTimeout(kr),kr=0),Ve.mode==="tire"&&cb(0),Ff=!0,sl=null;const e=E9(Ve);return D("tiRoulette")?.classList.add("valide"),e}function tW(){return E9(Ve)}function nW(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function D9(){O0=!1,Ff=!1,sl=null,kr&&clearTimeout(kr),kr=0,sb?.stop(),Wm(Ve,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=oo.vitrail,Oe=oR,Gi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Oo=(e,[t,n])=>Gi((e-t)/(n-t)),tr=e=>{const t=Gi(e);return t*t*(3-2*t)},ip=e=>{const t=Gi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},lb=e=>1-(1-Gi(e))**3;function fg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function oW(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Gi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const La=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function rW(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const Ww=(1+Math.sqrt(5))/2,sW=(()=>{const e=[];for(const t of[-1,1])for(const n of[-Ww,Ww])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Pi=e=>sW[e],EM=(()=>{const e=(r,s)=>{const i=Pi(r),a=Pi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function B9(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const zc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Go=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],as=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ap=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],R9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],N0=e=>as(e,1/(Math.hypot(...e)||1));function Hw(e,t,n,o){const r=zc(e,t),s=Math.cos(o),i=Math.sin(o);return Go(t,Go(Go(as(r,s),as(R9(n,r),i)),as(n,ap(n,r)*(1-s))))}function ub(e,t){const[n,o,r]=EM[e],s=[Pi(n),Pi(o),Pi(r)].map(c=>B9(c,t.a)),i=N0(Go(Go(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function iW(e,t,n,o,r,s){const i=Oe.petale,[a,c,l]=EM[e],[f,d,h]=[Pi(a),Pi(c),Pi(l)].map(U=>B9(U,t.a)),p=(U,J)=>{const V=as(Go(U,J),.5);return as(V,1+(1/Math.hypot(...V)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=U=>[t.cx+U[0]*t.r*t.sx,t.cy+U[1]*t.r*t.sy],M=(U,J,V)=>{const H=N0(R9(zc(J,U),zc(V,U)));return ap(H,Go(Go(U,J),V))<0?as(H,-1):H},x=Math.floor(La(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],E=N0(zc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*La(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*La(e+.8)));let P=i.angle*o+k;Math.hypot(...Hw(C,A,E,.1))<Math.hypot(...C)&&(P=-P);const T=U=>{const J=zc(U,A),V=zc(J,as(E,ap(J,E)));return Hw(Go(U,as(V,i.pointe*s+i.effile*o)),A,E,P)},[S,R,F,I,$,B]=[f,d,h,m,g,y].map(T),O=(U,J,V)=>({pts:[b(U),b(J),b(V)],n:M(U,J,V)});return{faces:[O(S,I,B),O(I,R,$),O(B,$,F),O(I,$,B)],bord:[S,I,R,$,F,B].map(b),bord0:[f,m,d,g,h,y].map(b),n:N0(Go(Go(f,d),h))}}function F9(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function Yw(e){return 1-(1-tr(Oo(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function Eu(e,t){const n=Yw(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*ip(Oo(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*Yw(r)}}function Xw(e,t){if(t<0||t>=fe.casse)return null;const n=Eu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Kw(e,t){const n=Eu(e,t);return[n.cx,n.cy]}const Ym=e=>e-fe.pose[0];function fb(e){const t=Ym(e);if(t<=0)return 0;const n=e-(fe.casse-2*Oe.souffle.periode);return tr(t/Oe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Oe.souffle.periode))}function aW(e,t){const n=Ym(t),o=n<=0?0:tr(n/Oe.murmure.entree);let r=0,s=0,i=0;for(const a of Oe.murmure.vagues){const c=a.tour*n+a.ph,l=N0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=ap(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Oe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function cW(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function lW(e,t){const n=M1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function uW(e,t){const n=fe.escortes,[o,r]=e.p0,s=lW(n,t),i={...Eu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=ub(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return EM.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function $9(e,t,n,o){const r=Ym(o),s=tr((o-t.arrivee)/12),i=.42+.58*ip(Oo(o,fe.ferme)),a=lb((o-t.arrivee)/Oe.nait),c=(Oe.petale.min+(1-Oe.petale.min)*fb(o))*s,l=iW(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=aW(l.n,o),m=1+(Oe.souffle.ampl*fb(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Oe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Oe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=tr(r/Oe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*La(A))+6.28*La(A+.3))+.4*Math.sin(r*(.11+.05*La(A+.7))+6.28*La(A+.9)),C=Math.max(0,w-Oe.chaos.seuil)/(1-Oe.chaos.seuil)*y*Oe.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const T=Math.hypot(k,P)||1,S=k/T*C,R=P/T*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(F=>{const I=g(F);return[I[0]+S,I[1]+R]}),col:t.col,a:Gi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function fW(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=Eu(t,n);for(const s of e.escortes)n>=s.arrivee&&$9(o,s,r,n);return o}function dW(e,t,n){const o=fe.casse-1,r=Eu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=$9(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function hW(e){const t=Oe.feuille;e.t++;const n=tr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Oe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function I9(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function pW(e,t){const n=Oe.rond;e.touche&&(e.x-=e.vent*tr(e.t/45));const o=I9(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function mW(e,t,n,o){const r=Ym(n);if(n>=fe.casse||r<=10)return;const s=Oe.miette,i=n-(fe.casse-2*Oe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Oe.souffle.periode===Oe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Eu(t,n),l=1+Oe.souffle.ampl*fb(n),f=e.escortes.filter(d=>n>=d.arrivee&&ub(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=ub(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function gW(e,t,n,o,r){Number.isFinite(o)&&mW(e,n,o,r),o===fe.casse&&e.escortes.length&&dW(e,n,r);for(const i of e.feuilles)hW(i),e.rond&&pW(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Oe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function yW(e,t){const n=[];for(const o of e.feuilles){const r=I9(o).flat(),s=oW(o.teinte,o.col,tr(o.t/20));n.push({pts:r,col:s,a:Gi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:rW(o.x,o.y,o.s,o.rot),col:o.col,a:Gi((t.hauteur-6-o.y)/40)});return n}function bW(e,t,n,o){const r=F9(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=Kw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Oo(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Oo(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=ip(Oo(t,fe.elan));s.th=n.th+fg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const E=lb(Oo(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*tr(Oo(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=Kw(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+Oe.pese/2*f*f],p=b=>r.thTouche+fg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+Oe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let E=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=ip(Oo(t,fe.raccord));E+=(c-E)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const T=Math.PI/2-E;m.th=T+fg(T,p(f))*.65**b;const S=A*(1-k)/x;m.sx=1+.1*Math.max(0,S)-.05*Math.max(0,-S),m.sy=1-.06*Math.max(0,S)+.04*Math.max(0,-S)}const g={...o.q};if(t<fe.lance[1]){const b=lb(Oo(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=tr(Oo(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-tr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const If=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ft=(e,t,n)=>e+(t-e)*n,xt=e=>{const t=If(e);return t*t*(3-2*t)},Pt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),il=(e,t,n=10)=>e<=0||e>=t?0:Math.min(xt(e/n),xt((t-e)/n)),Zw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,xW=e=>Math.min(Zw((e%197+197)%197),Zw((e%431+431)%431-14)),Xm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function q9(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function _9(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function eA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Wu=3,Hu=20,cp=3.5,vW=oo.debut,MW=oo.arrivee,Ts=oo.vitrail.debut,qf=Ts+oo.vitrail.duree,wW=128,O9=e=>e>=qf?e-(qf-wW):e,SM=e=>e>=Ts&&e<qf;function Km(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Qo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:cp,ext:1,extTours:1,ondule:0,ph:0,...t}}function Ks(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function _f(e,t){if(SM(t))return bW(e,t-Ts,_f(e,Ts-1),_f(e,qf));const n=O9(t),o=Km(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Pt(f,0,10);return Ks(o,s,d,ft(24,i,xt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Qo(s,{tours:2.5,R:2.6-.5*Pt(f,0,12)}),o.peur=.3*(1-xt(f/30)),o.reg=Xm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=il(f,20,6);return Ks(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-xt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Qo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=xt(f/14);return Ks(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Qo(s,{tours:ft(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*xt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=xt((f-9)/5);return o.q={...Qo([ft(h[0],s[0],p),ft(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Ks(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Qo(s,{tours:1.5,extTours:xt(f/6),R:2.4}),o.peur=ft(.9,.2,xt(f/22)),o.reg=[0,-1],o.oG=1-.95*Pt(f,26,33),o.oD=1-.95*Pt(f,29,36),o}if(n<266+Wu*Hu){const f=n-266,d=Math.floor(f/Hu),h=f%Hu/Hu,p=d%2?1:-1,m=c-4,g=(m-i)/Wu,y=(cp-1.5)/Wu,b=xt(h/.6),M=m-g*(d+b);Ks(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Pt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Qo(s,{tours:1.5+y*(d+b),R:ft(2.4,2.1,(d+b)/Wu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+Wu*Hu);return Ks(o,s,0,i),o.sx=1+.04*Pt(l,0,6)-.05*Pt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Pt(l,1,14),o.q=Qo(s),o.reg=[0,0],o}function AW(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=eA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:vW,v:0,pose:Km(),fumee:[],rnd:o,vitrail:cW(),chemin:null,rndVerre:eA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=al(r),r}function CW(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<oo.suitGeste?e.geste:e.geo.centre}function kW(e){let t=0;for(const n of e.inclins)t+=n.a*il(e.v-n.v0,n.d,10);return t}function U9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function LW(e){const t=Km(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=xW(n),t.reg=e.regard,e.reduit)return Ks(t,r,0,o.tige),t.q=Qo(r,{tours:cp}),t.rieur=e.content||e.reactions.some(g=>EW(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=kW(e),c=o.tige,l=2.1,f=cp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Pt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=xt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-xt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Pt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*If(y/2)),c+=2*Pt(y,0,8),t.peur=Math.max(t.peur,.75*If(y/2)*(1-xt((y-4)/18))),l-=.3*Pt(y,2,22);const b=il(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,ft(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*il(M,50,8),t.douteY=2*xt(M/12))}else if(g.type==="penche"&&y<80){const b=il(y,76,16);a+=.22*b;const M=Pt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Pt(y,34,42)+Pt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*il(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Pt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Pt(y,34,52)+Pt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=xt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=ft(l,1.8,m),f+=.8*m,t.sx=ft(t.sx,.965,m),t.sy=ft(t.sy,1.02,m),t.oG=ft(t.oG,.72,m),t.oD=ft(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<U9(g.type))&&(t.rieur=1),Ks(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Qo(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function EW(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function SW(e){const t=Km(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=xt(n/8);return t.cx=ft(r.cx,i[0],a),t.cy=ft(r.cy,i[1],a),t.th=ft(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Qo(s)),t.reg=Xm(o[0]-t.cx,o[1]-t.cy),t}if(n<oo.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=xt((n-8)/48),f=q9(i,a,c,o,l),d=_9(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=ft(ft(Math.PI/2,h,xt((n-8)/10)),0,xt((l-.75)/.25));const p=Pt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-xt((n-10)/16);return s&&m>0&&(t.q=Qo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function al(e){if(e.mode==="arrivee"){const t=_f(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?SW(e):LW(e)}function Ti(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const db=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function qa(e,t=.3){return(e.rnd()-.5)*2*t}function Xh(e,t,n,o){Ti(e,[t.cx+qa(e,3),t.cy+12],n+qa(e),o+qa(e),{vie:20,r0:2.2,a:.32})}function tA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ti(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function PW(e,t){if(e.t<Ts&&e.t%3===0){const o=db(t);Ti(e,[o[0],o[1]+qa(e,1.5)],-.5,0)}if(SM(e.t))return;const n=O9(e.t);n===150&&Ti(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Xh(e,t,0,1.3),(n===328||n===332||n===336)&&Ti(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function TW(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Xh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?tA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Xh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Xh(e,t,.2,1),o===76&&tA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ti(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function DW(e,t){const n=e.retourU;if(n>=9&&n<13&&Ti(e,db(t),-1.3*Math.cos(t.th)+qa(e),-1.3*Math.sin(t.th)+qa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=db(t);Ti(e,[o[0],o[1]+qa(e,1.5)],-.6,0)}}function nA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Ts:1/0;if(t===0&&!e.vitrail.choisi){const n=_f(e.geo,Ts-1),o=_f(e.geo,qf);e.chemin=F9(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=uW(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||gW(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function BW(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<U9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=CW(e),o=e.pose,r=n==="joueur"?[0,0]:Xm(n[0]-o.cx,n[1]-o.cy);e.regard=[ft(e.regard[0],r[0],.3),ft(e.regard[1],r[1],.3)]}function RW(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Ts;if(t<oo.vitrail.ferme[1])return null;const n=Xw(e.chemin,t);if(!n)return null;const o=Xw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function FW(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&nA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=MW?(e.mode="vie",e.regard=[0,0],e.pose=al(e)):(e.pose=al(e),PW(e,e.pose)),nA(e)):e.mode==="vie"?(BW(e),e.pose=al(e),TW(e,e.pose)):(e.retourU++,e.retourU>=oo.retour&&(e.mode="fini"),e.pose=al(e),e.mode==="retour"&&DW(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,N9(e)):e.attente--))}function N9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=al(e)}function $W(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function Q9(e,t){e.geste=t,e.gesteDepuis=e.v}function IW(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-oo.retour-1;o<0?N9(e):e.attente=o}function qW(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=He,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=He,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=W,e.lineWidth=.4,e.stroke()),e.fillStyle=W,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=He,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function _W(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=W,gm(e,t.queue),e.fill(),qW(e,t),e.restore()}function OW(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=q9(i,l,f,a,x),w=_9(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=Xm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*E,y:A[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=If(1-(c-13)/60,.55,1),y=M=>d[M].helice?ft(1.3,2.4,If((m-1-M)/10)):ft(3,2.4,M/h)*ft(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),W)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Or().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=W,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),W)}}function UW(e,t){e.fillStyle=nt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function NW(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=W,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function dg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=yv(t.col),e.fill(),e.globalAlpha=1}}function QW(e,t){const n=t.pose;UW(e,t);const o=t.mode==="arrivee"&&SM(t.t)&&t.chemin?fW(t.vitrail,t.chemin,t.t-Ts):null;if(o)for(const r of o.dos)dg(e,r);if(OW(e,n,t.geo.K0[1]),_W(e,n),NW(e,n),o)for(const r of o.devant)dg(e,r,B8.devant);for(const r of yW(t.vitrail,t.geo))dg(e,r)}const gi=16,jW=30,j9=e=>Math.max(gi,Math.min(jW,Math.floor(e)));let tn=null,St=null,yi=null,hb=null,pb=[0,0];function GW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function qd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function G9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function zW(){const e=qd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function z9(e,t){const n=qd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function V9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?z9(t.left+t.width/2,t.top+t.height/2):null}function lp(e){if(!tn||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=z9(e.clientX,e.clientY);t&&Q9(tn,t)}function J9(){if(!tn)return;const e=V9(document.activeElement);e&&Q9(tn,e)}function VW(e){tn&&$W(tn,e.signal,V9(e.cible))}function JW(e){if(!St||!yi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=j9(e.top),o=Math.round(e.width+2*gi),r=Math.round(e.height+gi+n),s=`${e.left-gi}px`,i=`${e.top-n}px`;St.style.left!==s&&(St.style.left=s),St.style.top!==i&&(St.style.top=i),(St.width!==Math.round(o*t)||St.height!==Math.round(r*t))&&(St.width=Math.round(o*t),St.height=Math.round(r*t),St.style.width=`${o}px`,St.style.height=`${r}px`),yi.setTransform(t,0,0,t,t*gi,t*n)}function WW(){const e=tn;if(!e)return;const t=qd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Su();return}if(yi&&St){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};JW(n);const o=j9(n.top);yi.clearRect(-gi,-o,n.width+2*gi,n.height+gi+o),QW(yi,e),gv(yi)}}function HW(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=qd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const W9=Xi({step(){tn&&(tn.vitrail.rond=tn.vitrail.feuilles.length?HW():null,FW(tn))},draw:WW});function YW(){const e=tn?RW(tn):null;return e?{...e,x:e.x-pb[0],y:e.y-pb[1]}:null}function XW(e,t){Su();const[n,o]=G9();pb=[n,o];const{w:r,h:s}=zW(),i=wu()?oo.coinTel:oo.coin,a=qd()?.r.top??125;tn=AW({F:[e+n,t+o],K0:[i,.75],tige:oo.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:GW()}),u.spectateur=!0,St=document.createElement("canvas"),St.className="zspectateur",St.setAttribute("aria-hidden","true"),document.body.appendChild(St),yi=St.getContext("2d"),hb=X.ecouter(VW),document.addEventListener("pointerdown",lp,{capture:!0,passive:!0}),document.addEventListener("pointermove",lp,{capture:!0,passive:!0}),document.addEventListener("keydown",J9,{capture:!0}),W9.start()}function KW(e,t,n){if(!tn)return;if(!(n>0)){Su();return}const[o,r]=G9();IW(tn,[e+o,t+r],n/1e3*60)}function Su(){W9.stop(),hb?.(),hb=null,document.removeEventListener("pointerdown",lp,{capture:!0}),document.removeEventListener("pointermove",lp,{capture:!0}),document.removeEventListener("keydown",J9,{capture:!0}),St?.remove(),St=null,yi=null,tn=null,u.spectateur=!1}const cn=nR;function oA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const hg=e=>Math.abs(e)<.001?0:e;function pg(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=hg(t.bx*cn.amorti),t.by=hg(t.by*cn.amorti),t.bs=hg(t.bs*cn.amorti))}function ZW(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=cn.amorti,n.by*=cn.amorti,n.bs*=cn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function eH(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*cn.biais*Math.abs(m)*i,f+=h*g*cn.biais*Math.abs(m)*i,[l,f]}function tH(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<cn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+cn.epaisseur+o.s*.5;if(a>=c+cn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=eH(d,h,l,f,a,c),g=oA(o);g.bx+=p*cn.prise,g.by+=m*cn.prise,g.bs+=z((p*-f+m*l)*cn.prise*cn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(cn.sortieMax,c-a);if(r!==null){const m=oA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Of=e=>{const t=z(e,0,1);return t*t*(3-2*t)},mb=e=>1-(1-z(e,0,1))**3;function nH(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const H9=2.5*mn.depassement;function oH(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(mn.etalement*z(o,0,1))}function rH(e){const t=mn.elan*mn.trajet/(3+H9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function sH(e,t,n){const o=e.arc;if(!o)return;const r=z(t/mn.trajet,0,1),s=nH(r,H9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*mb(r);const l=o.r0+(e.spin??.08)*mn.trajet*.6*mb(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Of((r-.6)/.4)}function Y9(e){return 1-Of(e/mn.trajet)}function gb(e){const t=(e+3)/mn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:mn.tache*mb(t),pigment:mn.pigment*.32*(1-Of(t*.9-.1)),eclat:1-Of(t*1.5)}}const X9=e=>e+mn.diffusion;function iH(e,t){const n=mn.diffusion*.35;return Of((e-(t-n))/n)}function aH(e){const t=e/mn.bondPas;return t<=0||t>=1?1:1+mn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Bn=[],ya=null,Q0=null;function cH(){const e=new URLSearchParams(location.search).get("defi");return Rl.find(t=>t===e)??null}function ece(e){Q0=e}function K9(){Bn=[],ya=null,Q0=cH()}function lH(){Hi("sac"),Bn=Xt(Rl);const e=Bn[Bn.length-1];if(Bn.length>1&&e===ya){const t=qe()*(Bn.length-1)|0;Bn[Bn.length-1]=Bn[t],Bn[t]=e}}function uH(){return Bn.length||lH(),Q0?(ya=Q0,Q0=null,Bn=Bn.filter(e=>e!==ya),ya):(ya=Bn.pop(),ya)}const yb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let po=null,qn=null,Yn=null,Jn=null,Vo=null,on=null;const Z9=1.2,eP=1.4;let up=2.4,bb=0,tP=0,xb=!1,nP={x:0,y:0};function fH(){qn=null}function dH(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Kh(e,t){return`${R8} ${e}px ${t}`}function vb(e){try{e.letterSpacing=F8}catch{}}function hH(e,t,n,o){try{const r=dH(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,JB));vb(i),i.font=Kh(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*WB);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=Kh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;vb(i),i.font=Kh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function oP(){return M1[Math.random()*M1.length|0]}function pH(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,nP={x:e.x,y:e.y},u.shards=[])}function mH(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of dd(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:oP()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function gH(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??oP()})}}function yH(){if(!po)return;const e=z(u.shards.length,170,460),t=hH(u.injName,po.w,po.h,e);if(!t||!t.points.length){u.shards=[];return}up=Math.max(1.6,t.step*.68),qn={cx:po.cx,cy:po.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Yn=document.createElement("canvas"),Yn.width=Math.round(t.pw*Z9*n),Yn.height=Math.round(t.ph*eP*n),Jn=Yn.getContext("2d"),Vo=document.createElement("canvas"),Vo.width=Yn.width,Vo.height=Yn.height,on=Vo.getContext("2d")}catch{Yn=null,Jn=null,Vo=null,on=null}gH(u.shards,t.points.length,u.width,u.height,nP);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=po.cx+m[0],p.ty=po.cy+m[1],p.keep=!0,p.cf=p.col??W,p.depart=oH(m[0],c,Math.random()),p.pose=p.depart+mn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-po.cy,d.x-po.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}bb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),xb=cP(),tP=X9(bb)+(xb?0:mn.bondPas)}const mg=new Map;function rA(e,t){const n=`${e}${t?"+":""}`;if(mg.has(n))return mg.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return mg.set(n,o),o}function rP(e,t,n,o){vb(e),e.font=Kh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=W,e.fillText(t.txt,n,o)}function bH(e){if(qn){if(u.injPhase==="mot"){xH(e,qn);return}u.injPhase==="tirage"&&(e.save(),rP(e,qn,qn.cx,qn.cy),e.restore())}}function xH(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=gb(n-h.pose);if(p.pigment<=.005)continue;const m=rA(h.cf??W,!1);if(!m)continue;const g=up*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=rA("#000000",!0);if(!on||!Vo||!Jn||!Yn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*Z9,i=t.ph*eP,a=t.cx-s/2,c=t.cy-i/2,l=X9(bb);Jn.setTransform(1,0,0,1,0,0),Jn.clearRect(0,0,Yn.width,Yn.height),Jn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=up*gb(n-h.pose).rayon;p<=0||Jn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=iH(n,l);f>0&&(Jn.globalAlpha=f,Jn.fillStyle="#000",Jn.fillRect(0,0,s,i),Jn.globalAlpha=1),on.setTransform(1,0,0,1,0,0),on.globalCompositeOperation="source-over",on.clearRect(0,0,Vo.width,Vo.height),on.setTransform(r,0,0,r,0,0);const d=xb?1:aH(n-l);on.translate(s/2,i/2),on.scale(d,d),rP(on,t,0,0),on.globalCompositeOperation="destination-in",on.setTransform(1,0,0,1,0,0),on.drawImage(Yn,0,0),on.globalCompositeOperation="source-over",e.drawImage(Vo,a,c,s,i)}function sP(){D("tiScoreSlot")?.classList.remove("on"),D9(),u.tapArm=!1}function vH(){D("tawInject")?.classList.add("on")}function MH(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function wH(){sP();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}po={cx:r,cy:s,w:n,h:o}}let _a=0,El=0,Uf=!1;const AH=v1.attente;function iP(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function CH(e,t,n){return Math.floor(iP(e,t)*mf(n))}function aP(){_a&&clearTimeout(_a),El&&clearTimeout(El),_a=0,El=0}function cP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function lP(){_a&&clearTimeout(_a),_a=0,!(Uf||!u.injecting)&&(Uf=!0,D("tiScoreSlot")?.classList.add("on"),mc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),mf(tW())))}function kH(e){Uf&&dt.setMult(mf(e))}function LH(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(ZJ(kH),aP(),Uf=!1,u.tapArm=!0,_a=setTimeout(lP,AH))}function sA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function EH(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function iA(e){const t=YW();t&&tH(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?Y9(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function SH(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/zB);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=GB&&(u.relic=null,mH(),XW(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)sA(n,.994,e,t),pg(n);if(iA(null),u.injT>=VB){wH();const n=uH();u.chosenKey=n,u.injName=yb[n].toUpperCase(),yH(),sP(),vH(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){EH(o,n),pg(o);continue}const r=o.depart??0;if(n<r){sA(o,.95,e,t),pg(o);continue}o.arc||rH(o),sH(o,n-r,up),ZW(o,Y9(n-r)),o.a=gb(n-(o.pose??0)).eclat}iA(n),n>=tP&&(u.shards=[],Yn=null,Jn=null,Vo=null,on=null,po=null,LH())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<D8),u.injPhase!=="tirage"}function PH(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=eW();lP(),u.mise=CH(u.souffle,u.mult,e);const t=dt.valider(u.mise),n=u.chosenKey,o=()=>{if(El=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){El=setTimeout(o,400);return}mc.onLaunch(n,e)}},r=cP()?0:at.lancer+(t?M9:0);return r>0?El=setTimeout(o,r):o(),!0}function uP(){aP(),D9(),Uf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,po=null,qn=null,Yn=null,Jn=null,Vo=null,on=null}function TH(){const e=D("tawCanvas");if(!qn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:qn.txt,fs:qn.fs,fam:qn.fam,weight:R8,track:F8,x:t.left+qn.cx,y:t.top+qn.cy}}catch{return null}}const Ke={active:!1,dx:0,dy:0,cote:0},Nf=Math.PI/180;function fP(e,t){const n=e*Nf,o=t*Nf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function dP(e,t){const n=t*Nf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function hP(e){return{pitch:Math.atan2(e.y,e.z)/Nf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Nf}}function Mb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function wb(e){const t=(Math.abs(e)-Ma.mort)/Ma.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Ma.courbe)}function DH(e,t){let n=wb(Mb(e.roll,t.roll)),o=wb(Mb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function pP(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function mP(){return(Math.round(pP())%360+360)%360}const Zl=new Map;let aA=null,ba=[],cA=0;function gP(){Zl.clear(),ba=[],Ke.dx=0,Ke.dy=0,Ke.cote=0}function BH(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Zh(e){D("taw")?.classList.toggle("prise",e)}function RH(e,t,n=performance.now()){if(e===null||t===null)return;const o=mP(),r=hP(dP(fP(e,t),o));o!==aA&&(aA=o,ba=[],Ke.dx=0,Ke.dy=0,Ke.cote=0,Zh(!1));let s=Zl.get(o);if(!s){if(ba.length||(cA=n,Zh(!0)),ba.push(r),n-cA<Ma.prise){lA();return}s=BH(ba),Zl.set(o,s),ba=[],Zh(!1)}const i=DH(r,s);Ke.dx+=(i.dx-Ke.dx)*Ma.lissage,Ke.dy+=(i.dy-Ke.dy)*Ma.lissage,Ke.cote+=(wb(Mb(r.roll,s.roll))-Ke.cote)*Ma.lissage,Math.abs(Ke.dx)<.02&&(Ke.dx=0),Math.abs(Ke.dy)<.02&&(Ke.dy=0),Math.abs(Ke.cote)<.02&&(Ke.cote=0),lA()}function lA(){Ke.active||(Ke.active=!0,D("taw")?.classList.add("tilt"))}let uA=!1,fA=!1,sa=null;const fp=new Set;function dA(){fA||(fA=!0,window.addEventListener("deviceorientation",FH))}function FH(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(fp.size){const n=hP(dP(fP(e.beta,e.gamma),pP()));for(const o of fp)o(n,t)}RH(e.beta,e.gamma,t)}function dp(){if(sa)return sa;if(typeof matchMedia!="function"||!matchMedia(fd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(dA(),sa=Promise.resolve(!0),sa):(sa=t.call(e).then(n=>(n==="granted"&&dA(),n==="granted")).catch(()=>(sa=null,!1)),sa)}function yP(e){return fp.add(e),()=>fp.delete(e)}function $H(e){Zl.clear(),Zl.set(mP(),{...e}),ba=[],Zh(!1)}function bP(){return Zl.size>0}function IH(){if(uA||(uA=!0,!matchMedia(fd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){dp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||dp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Fn={u:!1,d:!1,l:!1,r:!1},$n={active:!1,dx:0,dy:0};function qH(){let e=0,t=0,n=0;const o=Fn.l||Fn.r||Fn.u||Fn.d;return $n.active?(e=$n.dx,t=$n.dy,n=e):o||!Ke.active?(Fn.l&&(e-=1),Fn.r&&(e+=1),Fn.u&&(t-=1),Fn.d&&(t+=1),n=e):(e=Ke.dx,t=Ke.dy,n=Ke.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Zm(){Fn.u=!1,Fn.d=!1,Fn.l=!1,Fn.r=!1,$n.active=!1,$n.dx=0,$n.dy=0}function hA(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let pA=!1;function _H(e){pA||(pA=!0,dr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return jS(),t.preventDefault(),!0;const n=hA(t);return n?(Fn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=hA(t);n&&(Fn[n]=!1)}),$x(Zm),IH(),UH(),OH(e),NH(e))}function OH(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function UH(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?($n.dx=0,$n.dy=0):($n.dx=l/d,$n.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}$n.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,$n.active=!1,$n.dx=0,$n.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function NH(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():jS()})}function Dc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:TC()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(gJ(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,bd(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:_x})),u.lives<=0?(mc.onDeath(),!0):!1)}function QH(){const e=Math.floor(u.souffle);u.souffle=0,i0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:_x}),u.mult>1&&(u.mult=1,bd(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,mc.onDeath()}function jH(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*cF(uf())*cC(u.width)*lq(),u.targetGap=z(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function GH(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Ol(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function zH(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Ol(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<un+s?(a=2*(un+s)-a,r<0&&(r=-r)):a>t-un-s&&(a=2*(t-un-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ls(l)||_r(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],E=d[3]-a,k=Math.min(A,w,C,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&zC(e)}const Zs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function VH(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*Zs.ecart+0,y:u.birdY+t*Zs.ecart+o,vx:e*Zs.elan,vy:t*Zs.elan,life:Zs.vie,maxLife:Zs.vie,r0:2,a:.26,glycine:n})}function mA(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=qH();bO(e,t,n);const r=!u.apercu&&!u.dlLock&&(!wa()||py())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=Ai*(u.injecting?.45:1)*Math.min(1,n),C=x<0?iF(u.currentSpeed*u.slowMul):1,E=u.birdX,k=u.birdY;u.birdX=z(u.birdX+x*w*C,Re,u.width-Re),u.birdY=z(u.birdY+A*w,un+Re,u.height-un-Re),s=(u.birdX-E)/(Ai*C),i=(u.birdY-k)/Ai}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=pF(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=gF();r&&u.smokeTimer%Zs.tous===0&&s<-.35&&VH(1,0,c),Xz(),Wz();for(const x of u.smoke)x.vx===void 0?x.x-=Fe.derive:(x.x+=x.vx-(x.derive??Zs.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),Vz(r,i,c),RV(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/Ux),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!ql("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/eR)),!u.injecting&&!u.dlLock&&!ql("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/tR)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?P0.relique:u.slowActive?P0.ralenti:1;if(u.frein=fF(u.frein,l),u.slowMul=u.frein*u.bouVit,jH(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(yq(),bq(QH))return!1;iV(),nG(),pG(o)}Am(),Ik();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=z((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(BB-1)*x*u.tn.fade}const d=f*u.bouVit*rF(u.width,u.height)*(u.apercu?NB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),Mq();const h=u.progress+sF(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*UB),g=!u.injecting&&!Hx(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!iw());g&&!S1(u)&&Pk.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=jB&&(nV(),u.relicTimer=T8)),y&&u.mult<Ng&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(oV(),u.braiseTimer=qB)),u.spawnTimer<=0&&(!u.injecting&&z$()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!cV()&&!wa()&&!iw()&&(u.svPhase==="salve"?pV():W$()),u.spawnTimer=u.svPhase==="salve"?lV(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)GH(x);else if(x.bouncy)zH(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Ol(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Ol(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(q$(),vq(),xq(),CV(),cq()&&nj(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&!wa()){for(const x of u.obs)if(!(x.dead||x.inerte||Ls(x)||_r(x))){if(x.t==="gate"){if(gr(x,()=>yM(x))&&Dc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;u.progress+=E,u.souffle+=E,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${E}`,life:42,col:za}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:za}),oJ()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(gr(x,()=>eV(x))&&Dc())return!1}else if(x.t==="couloir"){if(gr(x,()=>bM(x))&&Dc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,gr(x,()=>Fw(x,7))&&Dc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];Yg(x).map((C,E)=>[(A[E]??4)*Math.cos(C),(A[E]??4)*Math.sin(C)]).forEach((C,E)=>{x.nested&&E===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:I5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...D1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,gr(x,()=>tV(x,8))&&Dc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];Yg(x).map((C,E)=>[(A[E]??8.5)*Math.cos(C),(A[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(x.nested&&E===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:I5(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...D1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),gr(x,()=>Fw(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Xx:vo);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Fq())}}else if(rV(x))sV(x);else if(gr(x,()=>US(x))&&Dc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),bJ(),C$(),u.cueillette&&++u.cueillette.age>=pJ&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!wa()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(nM()&&Ej(b,x)||b.noir)Sj(b)&&(u.braise=null);else if(sy(b))b.trem=(b.trem??0)+1,b.rot+=Sr.vrille*b.trem/Math.max(1,Sr.tremble),b.trem>=Sr.tremble&&Lk();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Bt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(Ng,u.mult+1),bd(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:qi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(sy(M))M.trem=(M.trem??0)+1,M.trem>=jr.tremble&&Ek();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Bt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!qs()&&!S1(u)&&mc.onRelicCaptured()}return X$(),Nq(),Lj(),sJ(),_V(),WV(Z()),KV(Z()),o_(),__(),SH()}let gA=null,xa=null,yA=!1;function bA(e,t){t!==yA&&(yA=t,e?.classList.toggle("plie",t))}function JH(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==gA&&(gA=e,xa=e.getContext("2d")),!xa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return xa.setTransform(s,0,0,s,0,0),xa.clearRect(0,0,o.width,o.height),xa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ei(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function PM(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function xA(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Ab(e,t,n,o){if(o<=n||e.length<2)return[];const r=[xA(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(xA(e,t,o)),r}function yr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function WH(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=PM(e);return Ab(e,r,0,r[r.length-1]*t)}function vA(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function MA(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:yr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function HH(e,t,n,o,r,s,i){const a=Math.min(o+We,t.boite.x1+r),c=Ad(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,E)=>C-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...MA(h,r,d),...vA(h,r,a).slice(1)),g.push(...MA(p,r,d),...vA(p,r,a).slice(1));break}C>f-d||(m.push([C,Md(e,n,E)]),g.push([C,wd(e,n,E)]))}const M=e.xPente-c+r,x=C=>C>=Sm?C:0,A=x(z(M-s,0,i)),w=x(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function YH(e,t,n,o,r,s,i){const a=l=>Yk(t,l[0]-r,l[1]),c=t.grille?void 0:l=>K_(t,l[0]-r,l[1]);return U_(XH(HH(e,t,n,o,r,s,i)),Sm,!0,void 0,a,c)}function XH(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...yr(i,[0,-1],[1,0],o),...s(t,e.nH),...yr(a,[1,0],[0,1],r),...yr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...yr(c,[-1,0],[0,-1],o),yr(i,[0,-1],[1,0],o)[0]]}function KH(e,t,n){const o=-We,r=e+We,s=-We,i=t+We,a=Math.max(0,n-We),c=[[o,t/2],...yr([o,s],[0,-1],[1,0],a),...yr([r,s],[1,0],[0,1],a),[r,t/2]],l=PM(c),f=l[l.length-1];return c.push(...yr([r,i],[0,1],[-1,0],a),...yr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+We-a+Math.PI*a/2}}function ZH(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=KH(t,n,o),c=PM(s),l=c[c.length-1],f=(1-r)*a,d=[Ab(s,c,f,i-f),Ab(s,c,i+f,l-f)];for(const h of d)ei(e,h)}function eY(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),bA(t,!1);return}e.style.display="block";const r=JH(e,t);if(!r||!xa)return;bA(t,!0);const s=xa,{width:i,height:a}=u;s.strokeStyle=W,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Cd(),h=o.ploie,p=Math.max(0,r.rayon-We);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ei(s,YH(n,o,a,i,u.dlS,g,p));const y=m?1:kd(n);for(const b of o.murs){const M=nL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ei(s,WH(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of z1(o,d,f))ei(s,m);for(const m of o.murs)ei(s,ec(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ei(s,Jk(g));const m=re.sortie;wA(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...z1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[ec(g.base,g.graine,d,f,h,10),g.graine])];if(l-re.effondre<tY)for(const[g,y]of m)ei(s,xP(g,y));u.lives>0&&l>=xr.recadre&&wA(s,i,a,r.rayon,(l-xr.recadre)/(xr.recadreFin-xr.recadre));return}}const tY=120;function wA(e,t,n,o,r){const s=cr(r/.45),i=cr((r-.4)/.45),a=Math.max(0,o-We);if(i<=0&&s>0){const c=(t/2+We-a)*s;for(const l of[-We,n+We])ei(e,[[t/2-c,l],[t/2+c,l]])}i>0&&ZH(e,t,n,o,i)}function xP(e,t){const n=Math.max(0,u.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function nY(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){sY(e,t);return}let[o,r]=Za(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:z(kd(m)*1.5,0,1)}else n==="porte"?i=cr((u.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=xP([[o,r]],.5)[0]);if(s<=.01)return;const a=Ra(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?W:He,p=h===W?He:W;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=He,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=W,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const oY=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function rY(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=nt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function sY(e,t){const n=u.dlT,o=re.sortie,r=Z(),s=eL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*cr(n/30):.7;rY(e,s.x,s.y,s.r,s.tourne,f,W,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...iY(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ra(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=W,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ra(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ra(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=W,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=nt;for(const d of oY){const h=f+2+d.v*(1-(1-z(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=nt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function iY(e){const[t,n]=Za(e,e.sortie);return{x:t,y:n}}const aY=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function cY(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=W,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=W,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=nt;const i=a=>r[a];for(const[a,c,l]of aY){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Cb=xr,kb=di,Tn=(e,t)=>e[t];function lY(e,t){return Ci.large*(1-t*(1-z((1-e)/.2,.35,1)))}const xh=new Float32Array(_o),vh=new Float32Array(_o);function uY(e,t,n){const o=t.t;if(o>=kb.retraitFin)return;const r=Tn(t.qx,0),s=Tn(t.qy,0),i=Tn(t.qx,_o-1),a=Tn(t.qy,_o-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Cb.accroche?1:Mt((o-kb.lache)/8);for(let p=0;p<_o;p++){const m=p/(_o-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);xh[p]=Tn(t.qx,p)+l*g,vh[p]=Tn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(_o-1,p+1),b=Tn(xh,y)-Tn(xh,g),M=Tn(vh,y)-Tn(vh,g),x=Math.hypot(b,M)||1,A=m*lY(p/(_o-1),d)/2;return[Tn(xh,p)-M/x*A,Tn(vh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<_o;p++)e.lineTo(...h(p,1));for(let p=_o-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function fY(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function vP(e,t,n,o){if(t.t<Cb.accroche||t.t>=kb.mue+Cb.efface)return;e.save(),e.globalAlpha*=1-f$(t.t);const r=Tn(t.qx,0)-t.vuX,s=Tn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])fY(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Ci.large,o);e.restore()}function dY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,uY(e,t,n),vP(e,t,!1,n),e.restore())}function hY(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,vP(e,t,!0,n),e.restore())}function pY(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let l=o/2;l<r.height;l+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(l)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,l-r.height/2]);return c}const Mh=new Map;function mY(e){const t=`${e.police}|${e.texte}`;let n=Mh.get(t);return n||(n=$L(pY(e.texte,e.police,e.corps,Math.max(2,e.corps*Gr.pas))),Mh.size>8&&Mh.clear(),Mh.set(t,n)),n}const AA=(e,t)=>(e%t+t)%t,Bc=8;function MP(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=Gr,a=mY(t);if(!a.length)return;const c=Array.from({length:Bc},()=>new Path2D),l=Array.from({length:Bc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=oN(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,x=rN(d,h),A=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40+x.dx,w=y+(M-y)*h+x.dy,C=h>0?o.x+AA(A+r.dx*h-o.x,o.w):A,E=h>0?o.y+AA(w+r.dy*h-o.y,o.h):w,k=.85+.15*Math.sin(n*5+d.phase),P=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,T=(i.etoile.force*h+k*p)*m,S=Math.min(Bc-1,Math.floor(T*Bc));if(!(S<=0)&&(l[S].moveTo(C+P,E),l[S].arc(C,E,P,0,Math.PI*2),p>.05)){const R=i.eclat.halo*p;c[S].moveTo(C+R,E),c[S].arc(C,E,R,0,Math.PI*2)}}const f=Be.etoiles[0];for(let d=1;d<Bc;d++){const h=(d+.5)/Bc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(l[d])}}let f0=null,d0=null;function gY(e,t,n){const o=Ev(e,t);return{x:(Z()?0:-n*_*q.derive)+o.x,y:o.y}}function yY(e,t,n,o,r){if(Z())return;const s=$v(),i=t.age*_,a=Math.round(s.lu/_),c=gY(t,n,t.age);(t.age<a||d0?.tube!==t)&&(d0={tube:t,...c}),!(i<s.lu)&&(f0?.tube!==t&&(f0={tube:t,texte:r()}),f0.texte&&MP(e,f0.texte,i-s.lu,o,{dx:c.x-d0.x,dy:c.y-d0.y}))}function bY(){f0=null,d0=null}let e1=null;function xY(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=jv({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*As.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*As.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:$L(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function vY(e,t){const n=Math.round(t.h*As.corps),o=`${e}|${n}`;return e1?.cle!==o&&(e1={cle:o,texte:xY(e,n)}),e1.texte}let hp=[],Vn=null;function MY(){return hp}const CA=(e,t)=>(e%t+t)%t,Yu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Rc=8;function wY(e,t,n,o,r,s){if(hp=[],!n){Vn=null;return}const i=Gr,a=As,c=Z(),l=o*_,f=n.repondu>=0?n.repondu*_:1/0,d=Ev(t,r),h={x:(c?0:-t.age*_*q.derive)+d.x,y:d.y};l<f||!Vn?Vn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Vn.tube!==t?Object.assign(Vn,{tube:t,x:h.x,y:h.y}):(Vn.dx+=h.x-Vn.x,Vn.dy+=h.y-Vn.y,Vn.x=h.x,Vn.y=h.y);const{dx:p,dy:m}=Vn,g=vY(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=jv(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=lo(r),C=M.map((S,R)=>rQ(n,R,o,c)),E=Array.from({length:Rc},()=>new Path2D),k=Array.from({length:Rc},()=>new Path2D);g.etoiles.forEach((S,R)=>{const F=C[g.ligne[R]];if(F<=0)return;const I=c?F:Yu((F-S.allume*.75)/.25);let $=0;if(l>=f){const ie=i.disperse*(1-i.ecart);$=c?1:Yu((l-f-S.depart*i.disperse*i.ecart)/ie)}if(I<=.01)return;const B=1-$,O=H2(x+S.tx,A+S.ty,x,y,w.cx,w.cy,a.fuite),U=s.x+S.u*s.w,J=s.y+S.v*s.h,V=O.x+(U-O.x)*$+Math.sin($*Math.PI)*(S.v-.5)*40,H=O.y+(J-O.y)*$,ne=$>0?s.x+CA(V+p*$-s.x,s.w):V,ce=$>0?s.y+CA(H+m*$-s.y,s.h):H,G=.85+.15*Math.sin(l*5+S.phase),N=i.etoile.r*(.6+.8*S.taille)*$+i.eclat.r*O.s*B,Y=(i.etoile.force*$+G*B)*I,ee=Math.min(Rc-1,Math.floor(Y*Rc));if(!(ee<=0)&&(k[ee].moveTo(ne+N,ce),k[ee].arc(ne,ce,N,0,Math.PI*2),B>.05)){const ie=i.eclat.halo*O.s*B;E[ee].moveTo(ne+ie,ce),E[ee].arc(ne,ce,ie,0,Math.PI*2)}});const P=CY(n),T=P&&l>=f?kY(Be.etoiles[0],Y4(P,n.precedent),Yu((l-f)/a.teinte)):Be.etoiles[0];for(let S=1;S<Rc;S++){const R=(S+.5)/Rc;e.fillStyle=`rgba(${T},${(R*i.eclat.force).toFixed(3)})`,e.fill(E[S]),e.fillStyle=`rgba(${T},${R.toFixed(3)})`,e.fill(k[S])}l>=f+i.disperse||M.forEach((S,R)=>{if(!S.reponse)return;const F=C[R];if(F<=0)return;const I=g.lignes[R],$=H2(x+I.g-a.ecart*b,A+I.y,x,y,w.cx,w.cy,a.fuite),B=H2(x+I.d,A+I.y,x,y,w.cx,w.cy,a.fuite),O=S.reponse===P;let U=F,J=1;if(l>=f){const ie=(l-f)/i.disperse;O?(J=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),U*=1-Yu((ie-.4)/.6)):U*=1-Yu(ie*3)}const V=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+R),H=Math.max(2.5,a.etoile.r*b*$.s)*V*J,ne=Math.max(8,a.etoile.halo*b*$.s)*V*J,ce=Y4(S.reponse,n.precedent);U>.01&&AY(e,$.x,$.y,H,ne,ce,U);const G=b*a.interligne*Math.min($.s,B.s),N=a.cible,Y=Math.min($.x-ne,B.x)-N,ee=Math.max(B.x,$.x+ne)+N;hp.push({reponse:S.reponse,texte:S.texte,x:$.x,y:$.y,r:H,boite:{x:Y,y:($.y+B.y)/2-G/2,w:ee-Y,h:G},ouverte:F>=1&&!n.mode})})}function AY(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=As.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Be.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function CY(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function kY(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function LY(){e1=null,hp=[],Vn=null}const wP=Math.PI*2,{trait:j0,juste:kA,faux:wh}=se.couleurs;function LA(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=_v(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],h);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*se.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=se.filsPas){const C=d[w];if(C.z-h<.4)continue;const[E,k]=p(C,h),[P,T]=p(C,C.z);e.moveTo(E,k),e.lineTo(P,T)}e.globalAlpha=g*se.fils*c,e.lineWidth=se.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,E]=p(d[w],d[w].z);w>0?e.lineTo(C,E):e.moveTo(C,E)}e.globalAlpha=g*se.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,AP(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,wP),e.fillStyle=o,e.fill(),e.globalAlpha=g}function AP(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,wP),e.fillStyle=Be.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function EY(e,t,n){const o=e.pts[t],r=o[o.length-1];return _v(e,t,n)(r,r.z)}function pp(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[SY,PY,TY]=Be.fondRgb,CP=`rgba(${SY},${PY},${TY},${se.carte.fond})`;function mp(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=se.carte,c=e.globalAlpha;for(let l=t.pts.length-1;l>=0;l--){const f=yc(t,l,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(l):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=TN(t,l),p=s?s(l,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Ca(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),pp(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=CP,e.fill();const M=h.tenu,x=M&&t.verdict>=0?h.faux?wh:kA:null;e.strokeStyle=x??j0,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,LA(e,t,l,h.faux?wh:j0,2.2,d.part,f,m,g,y,!0),l===t.iVrai&&HL(t)&&(e.globalAlpha=b*f.trace,LA(e,t,l,kA,3,PN(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);if(A>0){const w=x===wh?wh:j0;RY(e,zL(f),M,w,A),DY(e,l+1,f,w,A),f.trace>0&&(e.save(),pp(e,f.boite,a.rayon*f.s),e.clip(),BY(e,t,l,f,w,A*f.trace),e.restore())}e.restore()}e.globalAlpha=c}function DY(e,t,n,o,r){const s=se.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function BY(e,t,n,o,r,s){const i=se.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(EA).width,l=yN(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(EA,l.x,l.y)}const EA="Départ";function RY(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:se.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,pp(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const Xu=8;function gg(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*_,a=FN(t,n,o,i,r);if(!a.length)return;const c=Qv(t.sortie),l=c<0?1:1-tE(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=qN(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}kP(e,f)}function kP(e,t){const n=dn.depart.etoiles,o=Array.from({length:Xu},()=>[]);for(const i of t){const a=Math.min(Xu-1,Math.floor(i.alpha*Xu));a<=0||o[a].push(i.x,i.y,i.r,i.eclat>.05?n.halo*i.eclat:0)}const r=Be.etoiles[0],s=(i,a)=>{e.beginPath();for(let c=0;c+3<i.length;c+=4){const l=a?i[c+3]:i[c+2];l<=0||(e.moveTo(i[c]+l,i[c+1]),e.arc(i[c],i[c+1],l,0,Math.PI*2))}e.fill()};for(let i=1;i<Xu;i++){const a=o[i];if(!a.length)continue;const c=(i+.5)/Xu;e.fillStyle=`rgba(${r},${(c*.12).toFixed(3)})`,s(a,!0),e.fillStyle=`rgba(${r},${c.toFixed(3)})`,s(a,!1)}}const Lb=2.2*1.6;function FY(e,t,n,o,r,s=!1){const i=_N(t,s),a=Qv(t.sortie,s);if(i<0||a>=NN)return;const c=se.carte,l=yc(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),pp(e,l.boite,f);const h=UN(a)*l.alpha;h>0&&(e.globalAlpha=d*h,e.fillStyle=CP,e.fill());const p=tE(a)*l.alpha;p>0&&(e.globalAlpha=d*p*c.bord,e.strokeStyle=j0,e.lineWidth=1,e.stroke());const m=Rm(t,lo(o)),g=eE(i,m,{x:l.ax,y:l.ay},Lb);g.point>0&&(e.globalAlpha=d*g.point*l.alpha,e.strokeStyle=j0,AP(e,l.ax,l.ay,Lb)),g.balle>0&&(e.globalAlpha=d*g.balle,Fm(e,g.x,g.y,g.r,{balle:t.balle,w:Jx(t),contact:lm(t.roulis),lisere:He,liseA:Math.min(1,g.r/m.r)})),e.restore(),e.globalAlpha=d}function $Y(e,t,n,o,r=!1){const s=ON(Qv(t.sortie,r));if(s<=0)return;const i=yc(n,0,o);LP(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Be.etoiles[0])}function LP(e,t,n,o,r,s){const i=dn.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}function IY(e,t,n,o){const r=VN(o);mp(e,t,n,r.carte,!1,null,s=>s===t.ici?{part:r.trace,alpha:1,marques:r.marques}:s>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0})}function qY(e,t,n,o,r,s,i){const a=YN(n,s);kP(e,XN(t,r,i,a).map(m=>KN(m,o)));const{x:c,y:l}=a.depart,f=HN(o);f>0&&LP(e,c,l,f,e.globalAlpha,Be.etoiles[0]);const d=JN(o);if(d<=0||d>=1)return;const h=Rm(t,lo(r)),p=WN(d,h,a.depart,Lb);Fm(e,p.x,p.y,p.r,{balle:t.balle,w:Jx(t),contact:lm(t.roulis),lisere:He,liseA:Math.min(1,p.r/h.r)})}let h0=null;function EP(e,t,n,o,r=!1){r||t.verdict<0||(h0?.ch!==t&&(h0={ch:t,texte:o()}),h0.texte&&MP(e,h0.texte,t.verdict*_,n,void 0,t.cache&&!Zi(t)))}function _Y(){h0=null}const OY=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},UY=8,NY=350,QY=.0015;function Vs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function jY(e){const t=Vs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Vs("div","tc-tete"),o=Vs("div","tc-textes"),r=Vs("p","tc-question",AN),s=Vs("p","tc-verdict");s.setAttribute("role","status");const i=Vs("p","tc-aide");o.append(r,s,i);const a=Vs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Vs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&VL(l)}),a.addEventListener("click",()=>{l&&WL(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Zi(g),C=A?g.verdict*_:-1,E=Z(),k=A?E?Math.max(0,1-C/Gr.disperse):0:1;m(r,k);const P=se.question,T=A?E?C>=P.verdictDe?1:0:OY((C-P.verdictDe)/P.verdictEn):0,S=kN(g);d(s,S,()=>{s.textContent=S}),m(s,T);const R=A?x:"";d(i,R,()=>{i.textContent=R}),m(i,T);const F=JL(g);d(a,`${A},${F},${M}`,()=>{h(a,M&&!A),a.disabled=!F});const I=A?g.choisi===g.ici:g.coche===g.ici,$=g.bascule<0&&g.glisse===0,B=zL(yc(g,g.ici,y)),O=$?`${B.x-y.x},${B.y-y.y},${B.w}`:"part";d(c,`${I},${A},${w},${O}`,()=>{c.setAttribute("aria-checked",String(I)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,$),$&&Object.assign(c.style,{left:`${B.x-y.x}px`,top:`${B.y-y.y}px`,width:`${B.w}px`,height:`${B.h}px`})})},mesurerQuestion(g){return FL(r,g)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function GY(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Ca(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),W4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),E=r.z0*A.d/Math.max(r.d0,1);H1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-C-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>UY&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){H1(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){W4(g,M/Ca(y).ecart);return}MN(g,(s.dernierY-m.clientY)/(Ca(y).h*se.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;xN(y,(m.clientX-g.x)/Ca(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!bN(y,b,x,A))return;const w=performance.now();w-i<NY?(wN(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),vN(g,Math.exp(-m.deltaY*QY)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const SP=.05;function gp(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of NE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+SP;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function PP(e,t,n,o,r=SP,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=QE[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-mi/2)*o-r,c+(d.v-mi/2)*o-r,mi*o+2*r,mi*o+2*r)}}e.clip()}function zY(e,t,n,o,r){if(t.echelle<=.01)return;const s=Nm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>$a){e.beginPath();for(const c of QE[n])c.h<=r||e.rect(t.x+(c.u-mi/2)*s-.1,t.y+(c.v-mi/2)*s-.1,mi*s+.2,mi*s+.2);e.clip()}e.fillStyle=He,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=W,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=W,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function TP(e,t,n,o,r,s,i,a=!1){const c=mj(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=W,e.fill(),e.globalAlpha*=ct.lisereA,e.lineWidth=ct.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let t1=null;function VY(e,t,n){const o=`${e.x}|${e.y}|${n}`;return t1?.cle!==o&&(t1={cle:o,ch:yj(e,t)}),t1.ch}Fd(()=>{t1=null});let On=null,cs=null,cl=null,Eb=null,G0=null;const Yr=(e,t)=>({x:0,y:0,w:e,h:t});function DP(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const BP=()=>DP().y;function RP(e,t){const{x:n,y:o}=DP();return{x:n,y:0,w:e,h:t+o}}const ps=(e,t)=>{const n=BP();return{x:0,y:-n,w:e,h:t+n}};function FP(){const e=u.gcTube,t=!!e&&!!e.arret&&!!nS()&&!Z(),n=Pd(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:jo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:zN(n,e)};const o={rogne:jo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<uj&&!Z()?{...o,balle:JY}:o}function JY(e,t,n,o,r){const s=u.gcT,i=o/Ss;TP(e,s,t,n,i,u.height,He);const a=$y(s);if(!(a>=kf)){if(a<=$a){r();return}e.save(),gp(e,a,t,n,i),r(),e.restore()}}let Dn=null;function WY(){const e=D("cassureFond"),t=Q.largeur,n=Q.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Dn||Dn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Dn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Dn.l!==t||Dn.h!==n||Dn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Dn.l=t,Dn.h=n,Dn.dpr=o);const{ctx:r}=Dn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function $P(){Dn&&(Dn.canvas.width=0,Dn.canvas.height=0,Dn=null)}function HY(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(Qx(n.sortie,r).verre>0||s||n.sortie*_<G8)||o==="retour"&&s&&!!u.gcChoix&&!YY();if(!n||!i){$P();return}const a=WY();if(!a)return;if(a.translate(Q.origine.x,Q.origine.y),o==="effondrement"||o==="entree"){XY(a,e,t);return}if(o==="retour"){const p=TM(hr()),m=jo();a.save(),a.beginPath(),a.rect(m.x,p,m.w,m.y+m.h-p),a.clip(),gg(a,n,Yr(e,t),m,H4(ps(e,t))),a.restore();return}const c=a.globalAlpha;a.globalAlpha=c*cN(u.gcEssais,u.gcT,r),u.gcQuestion&&wY(a,n,u.gcQuestion,u.gcT,Yr(e,t),jo()),Ey(a,n,Yr(e,t),FP());const l=Pd(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&qY(a,n,f,l,Yr(e,t),ps(e,t),jo());const d=H4(ps(e,t));r||gg(a,n,Yr(e,t),jo(),d,"ciel");const h=nS();h&&FY(a,n,h,Yr(e,t),ps(e,t),r),r||gg(a,n,Yr(e,t),jo(),d,"cadre"),!u.gcQuestion&&UL(u.gcEssais)&&yY(a,n,Yr(e,t),jo(),()=>{const p=D("tawCanvas");return cs&&p?cs.mesurerAnnonce(p):null}),a.globalAlpha=c}Fd($P);function YY(){const e=jo();return TM(hr())>=e.y+e.h}function XY(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Yr(t,n),i=e.globalAlpha;if(Z()){const S=ar(r).entree;if(S<=0)return;e.globalAlpha=i*S,Ey(e,o,s,FP()),e.globalAlpha=i;return}const a=yk(r);if(a<KY)return;const c=Gl(r,!1),l=Gl(Math.max(Is,r-_U),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=lo(s),d=c.r/kL(),h=jo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(S,R)=>[f.cx+(S-c.x)/d,f.cy+(R-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ey(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+ZY),zephyr:!1,lueur:cE(r)}),e.restore();const C=h.x-l.x,E=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(E,k),Math.hypot(C,P),Math.hypot(E,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const KY=.01,ZY=.05;function TM(e){const t=D("lavisFond")?.clientHeight||u.height;return I1(e,t).y-Q.origine.y}function eX(e,t,n){const o=u.gcChoix;if(u.gcPhase!=="retour"||!o)return;const r=hr();if(Z()){mp(e,o,ps(t,n),hy(r),!0);return}const i=D("lavisFond")?.clientHeight||u.height,a=Q.origine.y,c=ps(t,n),l=J5(r,a+c.y+se.haut/2,i,!1);if(l<1&&u.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-l),EP(e,o,c,IP),e.globalAlpha=f}mp(e,o,c,1,!1,(f,d)=>J5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function tX(e,t){const n=u.gcChoix;if(!n)return null;const o=yc(n,n.iVrai,ps(e,t)),[r,s]=EY(n,n.iVrai,o);return{x:r,y:s}}let ca={masque:"",stick:"",bandeau:""};function nX(e,t,n){if(u.gcPhase!=="retour")return;const o=hr(),r=Z(),s=u.gcChoix,i=D("tawCanvas");if(On&&s&&i){const l=TM(o),f=xe.page.masque,d=r?hy(o)<=0:l-f>=n,h=BP();On.poser(s,RP(t,n),d?0:r?Math.round(hy(o)*100)/100:1,!1);const p=r||d||l+h<=0?"":`linear-gradient(to bottom, transparent ${(l+h-f).toFixed(1)}px, #000 ${(l+h).toFixed(1)}px)`;p!==ca.masque&&(ca.masque=p,On.racine.style.maskImage=p,On.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==ca.bandeau&&(ca.bandeau=a,$k((l,f)=>rq(l,f,o,r)));const c=(r?o>=Mk.main?1:0:sq(o)).toFixed(2);if(c!==ca.stick){ca.stick=c;const l=D("tawStick");l&&(l.style.opacity=c==="1.00"?"":c)}}function oX(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=ps(t,n),s=u.gcChoix,i=Z();if(sX(),rX(UL(u.gcEssais)?!u.gcQuestion&&!s?iN(o.age,i):0:null,lN(u.gcEssais,u.gcT,i)),!s){On?.cacher();const l=Pd(u.gcEssais,u.gcT,i),f=u.gcEssais?.cartes;return l>=0&&f&&IY(e,f,r,l),!0}const a=fN(o,i);EP(e,s,r,IP,i),mp(e,s,r,1,i,null,l=>hN(o,l,i)),$Y(e,o,s,r,i);const c=D("tawCanvas");return c&&iX(c).poser(s,RP(t,n),a,n1()),!0}function IP(){const e=D("tawCanvas");return On&&e?On.mesurerQuestion(e):null}function rX(e,t){if(!(!cs&&(e??0)<=0&&t.alpha<=0)){if(!cs){const n=D("tawStage");if(!n)return;cs=aN(n)}cs.annonce(e),cs.etiquette(t.texte,t.alpha,t)}}function sX(){const e=u.gcQuestion,t=MY(),n=D("tawCanvas");if(!e||!n||!t.length&&!cl)return;if(!cl){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),cl={racine:l,boutons:new Map,ecrit:""}}const o=cl,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",jv(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),rM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function iX(e){return On||(On=jY(D("tawStage")??e.parentElement??document.body),Eb=GY(e,()=>({ch:u.gcChoix,b:ps(u.width,u.height),ouvert:n1()})),G0=t=>{const n=u.gcChoix;if(!(!n||!n1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")LN(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||EN(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",G0,!0),On.racine.addEventListener("click",t=>{n1()||(t.preventDefault(),t.stopPropagation())},!0),On)}function n1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&pN(u.gcTube)}function aX(){On?.retirer(),On=null,cl?.racine.remove(),cl=null,cs?.retirer(),cs=null,bY(),_Y(),LY(),Eb?.(),Eb=null,G0&&window.removeEventListener("keydown",G0,!0),G0=null}function cX(){aX(),ca={masque:"",stick:"",bandeau:""}}Fd(cX);let v,o1=null;function $o(e){return o1??e}function lX(e){v=e}let SA=!1,PA=!1;function uX(e,t){if(e===SA&&t===PA)return;SA=e,PA=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function yp(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function fX(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;yp(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;yp(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function qP(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function _P(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);qP(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function OP(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);qP(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Sb(e,t){v.fillStyle=e;for(let n=0;n<4;n++)_P(t,n);v.fillStyle=Bd(e,.35);for(let n=0;n<4;n++)OP(t,n)}function dX(e,t,n){v.fillStyle=e,_P(t,n),v.fillStyle=Bd(e,.35),OP(t,n)}function UP(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function hX(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function Pb(e,t){if(e.muet)return;const n=Yg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*Sl;v.save(),v.globalAlpha=o,v.strokeStyle=W,v.fillStyle=W,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*hX(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Ah(e){return e==="mote"?Va:qi}function pX(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-am/2)}function NP(e,t,n,o,r,s=cm.lavis){PE(v,e,t,n,o,r,s)}function QP(e){const{couleur:t,alpha:n}=Oh(e*jr.terniT,Mu);return{couleur:t,alpha:n,queue:Bd(t,Ci.encre),alphaQueue:n*Ci.opacite}}function mX(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=QP(e.terni);dY(v,e,t,n)}function gX(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=QP(e.terni);hY(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,NP(0,0,e.largeur,t,e.a*n),v.restore())}function Tb(e){const t=e.y??0;if(e.t==="bomb"){const o=Td(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Dd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function yX(e){const t=e.gc,n=Kv(e),o=u.gcT,r=e.x-t.x0,s=Si(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?za:$o(nt):$o(W),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&TA(a.poly,r,s);v.fill();for(let a=i?Oa:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||jP(aj(l))!==a||(c||v.beginPath(),TA(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Oa,v.fill())}v.globalAlpha=n,Sl=n*_E(e),(e.t==="bomb"||e.t==="bombsq")&&Sl>0&&Pb(e,Tb(e)),Sl=1,v.globalAlpha=1}const Oa=8;function jP(e){return Math.max(0,Math.min(Oa,Math.round(e*Oa)))}function TA(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Sl=1,p0=1;function Db(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?za:$o(nt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),Sb(wn(Ah("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Oh(e.terni,wn(qi),Sr),o=n?n.couleur:wn(Ah("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Oh(e.terni,wn(qi),Sr),o=n?n.couleur:wn(Ah("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?dX(o,s,e.branche):Sb(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:wn(Ah("mote")),alpha:1}:Oh(e.terni,wn(Va)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=am,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=$o(nt);const n=fC(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=$o(W);for(const{cote:n,rect:o}of $s(e,u.height)){const[r,s,i,a]=o,c=LE(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=$o(W),v.strokeStyle=$o(W),v.lineWidth=2;const n=Td(e);v.beginPath(),v.arc(e.x,t,n,0,7),X1(e)?v.stroke():v.fill(),Pb(e,Tb(e));return}if(e.t==="bombsq"){v.fillStyle=$o(W),v.strokeStyle=$o(W),v.lineWidth=2;const n=Dd(e);yp(e.x-n,t-n,n*2,n*2,3),X1(e)?v.stroke():v.fill(),Pb(e,Tb(e));return}if(e.t==="heart"){const n=e.rare?Va:Mu,o=e.rare&&!Z()?cJ(e.battu??0):1,r=(e.s??0)*Xv*o;NP(e.x,t,r,n,1,cm.cueilli),e.rare&&(v.globalAlpha=.75*p0,v.strokeStyle=Bd(n,.35),v.lineWidth=.8,v.beginPath(),SE(v,e.x,t,r+ln.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=$o(W),v.strokeStyle=$o(W),v.lineWidth=2,fX(e)}function bX(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function DA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*bX(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const BA=new WeakMap;function xX(e){const t=Zt()*fn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*fn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=W;const i=t*$B+hv()*fn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(BA.get(e)??0)+1;BA.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,DA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,DA(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function RA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=He,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=W,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=W,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function GP(e,t,n=1){RA(2,-5,e,t,n),RA(2,5,e,t,n)}function vX(){v.strokeStyle=He,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function FA(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=W,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Af(He,et.papier),yp(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=QV(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=He,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=DM(r),v.fillStyle=W,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(_0[0]).width,M=v.measureText(_0[1]).width,x=-nb(s,b,M,r)/2;for(const A of IV(s,b,M,r))v.fillText(_0[A.i],x+A.x,.5);v.restore()}function DM(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function MX(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?UV(Gm()):0;if(t?n===0:e.length===0)return;v.save(),v.font=DM(et.corps);const o=v.measureText(_0[0]).width,r=v.measureText(_0[1]).width;if(t){const s=nb(n,o,r,et.corps)+2*NV,i=r9(u.birdX,u.birdY,s,u.width);FA(i.x,i.y,s,i.h,et.corps,n,0,1,1,i.tx,i.ty)}else{const s=nb(1,o,r,et.corps);for(const i of e){const a=OV(i,s,u.width,u.height);FA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function $A(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=DM(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=He,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=W,v.fillText(e,0,.5),v.restore()}function wX(){if(!u.apercu){if(Z()){const e=YV(r9(u.birdX,u.birdY,0,u.width).h);e&&$A(e.texte,e.x,e.y,Qt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=HV(e);$A(s9(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function AX(){const e=u.cueillette;if(!e||Z())return;const t=dJ(e.age);t!==null&&Db({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Va:Mu,o=fJ(e.age);for(const r of e.rare?lJ(e.age):o?[o]:[])v.strokeStyle=Af(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Fc=[2,80,87],r1=[40,171,186],CX=[74,145,159],Qf=()=>Cm(CX),Bb=[1,99,111],IA=[24,102,113],zP=[15,109,122],kX=[171,211,235],LX=[3,79,88],kn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,EX=18;function hn(e,t){const n=1/(Os()||1),o=Math.min(255,(Fc[0]+(r1[0]-Fc[0])*e)*n),r=Math.min(255,(Fc[1]+(r1[1]-Fc[1])*e)*n),s=Math.min(255,(Fc[2]+(r1[2]-Fc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function BM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function bi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?SF(l,r,s):[0,0],h=e*(1+t*(.5+.5*BM(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function bp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function xi(e,t=!0){const n=e.length,o=bp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=bp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function qA(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=z((.5+.5*BM(l-n*1.7,t*1.4))*o,0,1),d=bp(e,a===0?i-1:a-1,a),h=bp(e,a,c),p=e[a];v.strokeStyle=hn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let yg=null;function SX(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function PX(){if(u.bouOn){const e=u.bouPh,t=te.r,n=te.dur-u.bouT-(Z()?0:te.ondeImplo),o=z(n/EX,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=te.endWin){const x=u.bouT/te.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,kn(Qf(),0)),h.addColorStop(.66,kn(Qf(),(.06*r).toFixed(3))),h.addColorStop(.88,kn(Bb,(.18*r).toFixed(3))),h.addColorStop(1,kn(Bb,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=bi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=hn(.06,.2*r),xi(y),xi(bi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=bi(t*p,.3+a,e*.85+.6,m,g,f),M=bi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=hn(.22,.42*r),xi(b),xi(M,!1),v.fill("evenodd"),qA(b,e*.85,m,i,r,1.1),qA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*BM(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,E=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=z(w*i,0,1);v.strokeStyle=hn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const T=A+k,S=(C+E)/2;v.quadraticCurveTo(Math.cos(T)*S,Math.sin(T)*S,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),v.stroke()}yg??=SX();for(const x of yg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=z((A-.76)/.4,0,1)*i;v.fillStyle=hn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else yg=null;_X(),UX(),NX(),jX()}function TX(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=kn(Qf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,kn(IA,0)),r.addColorStop(1,kn(IA,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const DX={bleue:_i,rouge:vu};function BX(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Af(wn(DX[e.cote]),Number((ut.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function RX(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,te.r*.8,u.birdX,u.birdY,te.chaleurR);return e.addColorStop(0,kn(r1,.95)),e.addColorStop(.25,kn(Qf(),.8)),e.addColorStop(.6,kn(Bb,.35)),e.addColorStop(1,kn(zP,0)),e}function FX(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function $X(e){const t=te.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(z(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function IX(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function qX(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/te.fisDur,0,1),o=e.w??ye,r=IX(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of $s(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=hn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function _X(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=te.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<te.ondeImplo){const a=u.bouOnde/te.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(xi(bi(f,.08,s*.9,s*.3)),v.strokeStyle=hn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,kn(kX,(.85*d).toFixed(3))),h.addColorStop(.5,kn(Qf(),(.45*d).toFixed(3))),h.addColorStop(1,kn(zP,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-te.ondeImplo)/te.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;xi(bi(l,.1,s*.9,s*.3)),v.fillStyle=hn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=hn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);xi(bi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=hn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function OX(e,t){if(e===0){UP(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function UX(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),OX(e.forme,e.s),v.globalAlpha=t,v.fillStyle=W,v.fill(),v.fillStyle=hn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function NX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=hn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=nt):(v.globalAlpha=1,v.fillStyle=hn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function QX(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?kn(LX,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function jX(){if(u.bouPop<0)return;const e=u.bouPop/xC,t=1-(1-e)*(1-e)*(1-e),n=te.r+(u.bouPopR*1.05-te.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=hn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),xi(bi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=hn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function GX(){const{braise:e}=u;if(!e)return;v.save();const t=wn(qi);v.fillStyle=t;const n=e.noir?[]:cv(e,Sr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?WC(e.trem,Sr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=JE(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{WE(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}Sb(t,e.s),v.restore()}function zX(){const{relic:e}=u;if(!e)return;v.save();const t=wn(Va);if(!u.injecting){v.fillStyle=t;for(const r of cv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?WC(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=pX(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=am,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function VX(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=wn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=wn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function JX(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function WX(){if(u.shards.length){v.save();for(const e of u.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of JX(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?yv(e.col):W,v.fill(),v.restore()}}v.restore()}}function HX(){if(u.pulses.length){v.save(),v.strokeStyle=W,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/D8;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function YX(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let bg=!1;function XX(){v.globalAlpha=1;for(const e of Zz(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>mC(i.glycine??0,i.life/i.maxLife*IS(i)*gC(mm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function KX(){const e=u.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=kI(u.gcT);if(t<=.01)return;const n=_l(Or(),ks()),o=je.lisere.largeur;for(let r=Oa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ls(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?jP(Kv(a)):Oa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&X1(a))!==s)){for(const l of UQ(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=je.lisere.force*t*r/Oa,v.lineWidth=s?Yv+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function VP(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=W,v.strokeStyle=W,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(ZX()||tK()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!bg){bg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),VP(e),v.restore(),bg=!1;return}const n=aO();if(u.dlBoule>0||n>0){lK(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/S8:1;if(u.rebuildT>0){v.save(),v.fillStyle=W;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),UP(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Lu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?JP(u.gcT,i):0,c=u.gcPhase==="montee"?RM(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ne.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>$a||d;g&&(v.save(),gp(v,a,0,0,1,h));const y=tJ(s.rot,i);y?(v.beginPath(),wF(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):gm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?fk(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=Sv,v.strokeStyle=_l(Or(),ks()),v.stroke(),v.globalAlpha=x,v.strokeStyle=W,v.lineWidth=1.5}g&&v.restore();const M=c>$a||p;if(M){v.save();const x=u.gcPhase==="montee"?pf(u.gcT):0;PP(v,c,eM(x),Nm(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=W,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&hJ(u.cueillette.age),A=u.gcPhase==="montee",w=A?pf(u.gcT):KS(i);if(x)vX();else if(w>.01){const C=A?WP(Gl(u.gcT,i),u.birdX,u.birdY,1,w):$V(...K1(u.lookX,u.lookY),i),E=y?(k,P)=>{const[T,S]=y([k,P],Kn.yeux);return[T-k,S-P]}:void 0;hd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:et.yeux),C,E)}else{const[C,E]=K1(u.lookX,u.lookY);GP(C,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function JP(e,t){return e<hc?$y(Math.max(0,e-Ne.relais),t):$y(e,t)}function RM(e,t){return e<hc?aw(Math.max(0,e-Ne.relais),t):aw(e,t)}function ZX(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=Rv(e),o=Gv(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&xg(o,0,o.alpha*(1-o.roule)),o.roule>0&&xg(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=_l(Or(),ks());TP(v,r,o.x,o.y,o.echelle,u.height,s);const i=tM(r)>.01;return xg(o,o.roule,o.alpha,JP(r,!1),i),i&&eK(o,t,n),!0}function eK(e,t,n){const o=u.gcT,r=pf(o),s=Lu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=eM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=VY(t,n,OU()),p=vj(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=RM(o,!1);m>=kf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>zY(v,g,y,r,m)),v.restore())}function tK(){if(u.gcPhase!=="retour")return!1;const e=hr(),t={x:u.width/3,y:u.height*.5},n={x:u.birdX,y:u.birdY},o=Z()?oq(e,t,n):nq(e,tX(u.width,u.height)??t,t,n);return o&&nK(o),!0}function nK(e){const t=Lu();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),gm(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,av(v,e.roule,Ss,t.queue)}v.fillStyle=W,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,v.strokeStyle=W,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=Or();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=K1(u.lookX,u.lookY);GP(r,s,t.ouv)}else hd(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function xg(e,t,n,o=0,r=!1){if(o>=kf)return;const s=Lu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>$a;a&&(v.save(),gp(v,o)),v.fillStyle=W,av(v,t,Ss,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Sv/e.echelle,v.strokeStyle=_l(Or(),ks()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:ar(u.gcT).entree,l=pf(u.gcT),f=e.croise?0:RM(u.gcT,!1);c<1&&!r&&f<kf&&(v.globalAlpha=n*(1-c),f>$a&&(v.save(),PP(v,f,eM(l),Nm(l))),hd(v,Math.max(s.ouv,Math.min(1,l*3)),l,WP({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>$a&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&gp(v,o,e.x,e.y,e.echelle),Fm(v,e.x,e.y,Ss*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:_l(Or(),ks()),liseA:e.lisere}),v.restore())}function WP(e,t,n,o,r){const[s,i]=K1(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return ZS(s,i,a/l*o,c/l*o,r)}function Ch(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const oK=[-2.05,-1.35,-.7,-.05,.6,1.25],rK=[-1.75,-.85,.25],sK=10,iK=8,aK=60;function cK(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=W,v.lineCap="round",v.lineWidth=1,oK.forEach((s,i)=>{if((Math.floor(o/iK)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,rK.forEach((s,i)=>{const a=aK,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=He,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function lK(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=a$(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Ch(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Ch(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/sK),b=Ch(y)*Math.PI*2,M=.55+.45*Ch(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(c$(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=W,av(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),hd(v,1-o,h,x),v.restore()}v.restore(),cK(m,g,h),a>0&&cY(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function e2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),HY(e,t),oX(v,e,t)){l4();return}eX(v,e,t),TX(e,t),QX(),BX(),MX();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),KX();const o=RX();for(const r of u.obs){if(r.dead||Ls(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){yX(r);continue}r.gc&&(p0=Kv(r),Sl=p0*_E(r),v.globalAlpha=p0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Kx(r),c=Zx(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}Db(r);const i=r.bouChaud??0;if(i>0||o&&FX(r)&&$X(r)){const a=v.globalAlpha;i>0?(o1=hn(i,1),v.globalAlpha=a*i):(o1=o,v.globalAlpha=a*u.bouFond),Db(r),o1=null,v.globalAlpha=a}r.bouFis&&qX(r),s&&v.restore(),r.gc&&(p0=1,Sl=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=z(r.life/ot.eclatVie,0,1),v.fillStyle=W,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&xX(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=wn(_i),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),uX(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),VX(),GX(),zX(),bH(v),WX(),HX(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||HB,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",XX();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?za:r.pouvoir===void 0?xF(i):wn(GE(r.pouvoir));const a=r.bulle?Jz(r):1,c=r.life/r.maxLife*a*gC(r.a??mm,i);if(r.bulle){const l=Kz(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,mC(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}YX(u.slowMotes,wn(_i)),nY(v),mX(),AX(),wX(),GU(v,e,t),VP(n),gX(),PX(),l4(),MG(v,e,t),AG(),eY(),gv(v,ks()),CG(v),nX(v,e,t)}const _A=24,OA=8;function uK(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Re+_A,c=n-Re-_A;for(let l=t*.2;l<=t*.4;l+=OA)for(let f=a;f<=c;f+=OA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,fK(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function fK(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of $s({...e,x:t},r))a=Math.min(a,dK(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Re,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/Ai*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Re}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Re}function dK(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Re}let ia=null,UA=null;function HP(){if(ia)return ia;const e=L("tawCanvas");return ia=Fx(e,(t,n)=>{u.width=t,u.height=n,u.birdX=z(u.birdX,Re,t-Re),u.birdY=z(u.birdY,un+Re,n-un-Re)}),lX(ia.ctx),u.width=ia.width,u.height=ia.height,ia}const YP=TB(()=>XP());function hK(){const e=L8(),t=e?performance.now():0;e2(),e?.("vol",performance.now()-t)}function Do(){return UA??=Xi({step:YP.pas,draw:hK}),UA}const NA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function XP(){if(!u.apercu)return mA();const e=NA.map(n=>u[n]),t=mA();return NA.forEach((n,o)=>{u[n]=e[o]}),t}const pK=40;function mK(e){qM({garderTenue:!0},!0),t2(),u.apercu=!0,e&&gK(e(u.width,u.height)),Do().start()}function gK({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+pK)/t),e2()}function yK(e){if(!u.apercu)return;const t=uK(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function bK({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,r7(),(wi.actif||$M!==null)&&(ud(u,null),K9()),(!e||!bP())&&gP(),IM(),Am())}function FM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function KP(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Do().stop(),Zm(),D("tawPauseOverlay")?.classList.add("on"),FM(!0))}function ZP(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),FM(!1),Do().start())}function Rb(){u.injecting||u.apercu||(u.phase==="play"?KP():u.phase==="paused"&&ZP())}function tce(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Do().stop(),Zm(),!0)}function nce(){u.phase==="paused"&&(u.phase="play",Do().start())}function oce(){return u.phase!=="paused"||(u.phase="play",XP(),e2(),u.phase!=="play")?!1:u.injecting?(Do().start(),!1):(u.phase="paused",!0)}function rce(e){YP.regler(e)}let $M=null;function sce(e){$M=e}function xK(){u.apercu||bv()&&(u.slowActive=!0,u.slowTimer=Ux,kV())}let s1=0;const vK=["left","top","width","height"];function e7(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function t7(e){for(const t of vK)e.style.removeProperty(t)}function xp(){s1&&window.clearTimeout(s1),s1=0;const e=L("tawStage");e.classList.remove("part","revient"),t7(e)}function MK(){xp();const e=L("tawStage"),t=()=>{xp(),e.classList.remove("show"),t2()};if(!e7(e))return t();e.classList.add("part");const n=Rx(e);if(!(n>1))return t();s1=window.setTimeout(t,n)}let i1=0;function z0(){i1&&window.clearTimeout(i1),i1=0;const e=L("tawResult");e.classList.remove("part"),t7(e)}function wK(){z0();const e=L("tawResult"),t=e.classList.contains("show")&&e7(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Rx(e);return n>1?(i1=window.setTimeout(z0,n),!0):(z0(),!1)}const n7="distance",o7="duree",QA={libre:"Vol terminé",jour:"Vol du jour"};function AK(){u.phase="over",u.live=!1,Do().stop(),wM(),jm(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(L("tawScoreFinal").textContent=`Score ${e}`,wi.actif){const n=wi.finir(e);sr("#tawResult .g-over-title").textContent=QA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${wi.resultat().meilleur}`)}else{const n=k2("zephyr",e);k2(n7,u.progress);const o=Math.floor(u.dureePas/co);k2(o7,o),At.noterVol({duree:o,score:e,distance:u.progress}),sr("#tawResult .g-over-title").textContent=QA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${S0("zephyr")}`)}MK(),z0(),L("tawResult").classList.add("show")}function t2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function IM(){D("tawStick")?.classList.add("on")}function CK(){Do().stop(),Su(),wM(),jm(),Bx(null),X.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,Zm(),xp(),z0(),L("tawStage").classList.remove("show"),L("tawResult").classList.remove("show"),t2()}function r7(){const e=wi.commencer();Bx(e??$M),X.jour(e!==null),AB()}function kK(){Bx(null)}function qM({garderTenue:e=!1}={},t=!1){const n=wK();xp();const o=L("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=HP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Su(),wM(),jm(),t?kK():r7(),aF(),mV(),Pq(),uP(),K9(),u.phase="play",u.live=!0,(!e||!bP())&&gP(),Dr("tawScore",0),Dr("tawSouffle",0),bd(!1),Ui(),Ik(),IM(),D("tawPauseOverlay")?.classList.remove("on"),FM(!1)}function s7(){Do().start()}function i7(e={}){qM(e),s7()}function LK(){const e=L("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function EK(){fH(),e2()}function SK(){Do().stop(),u.phase="suspended"}function PK(e,t=0,n=0,o=e){MH(),D("tiScoreSlot")?.classList.remove("on"),uP();const r=o?A8(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Ui(),u.relicTimer=T8,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,pm(),KW(u.birdX,u.birdY,t);const i=Math.round(P8*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),L("tawStage").classList.add("show"),L("tawResult").classList.remove("show"),IM(),Do().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Do().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,bd(!1)),!o){i0(0),Dr("tawScore",Math.floor(u.score)),Ui(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");i0(r),m&&dt.suivre(m);const g=t>0?Math.max(200,t-SJ):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Dr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(dt.setValue(w),i0(w),m&&dt.suivre(m),x<1){requestAnimationFrame(b);return}Dr("tawScore",p),dt.setValue(0),i0(0),dt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let jA=!1;function TK(){if(jA)return;jA=!0,HP(),Sk({onDeath:AK,onRelicCaptured:pH,onStake:(t,n,o)=>{t2(),dt.start(t,n),requestAnimationFrame(()=>dt.toEl("tiScoreSlot")),n>1?dt.porterFerveur(iP(t,n)):dt.setMult(o)}}),_H({togglePause:Rb,activateSlow:xK,fireTirage:PH}),L("tawAgainBtn").addEventListener("click",()=>i7());const e=L("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Rb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),ZP())}),$x(()=>{u.phase==="play"&&KP()}),Am()}function DK(e){u.gaugesHeld=e}const Jt={install:TK,start:i7,preparer:qM,envol:s7,placeDeDepart:LK,apercu:mK,choisirDepart:yK,finApercu:bK,stop:CK,suspend:SK,togglePause:Rb,resumeFromInjection:PK,arreterSpectateur:Su,holdGauges:DK,nameInfo:TH,hideName:EK,features:Pk};function Un(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Fb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function BK(e,t,n){return n?!!(Un(e)===n||t.some(o=>Un(o)===n)||n.length>=4&&(Fb(n,Un(e))<=2||t.some(o=>{const r=Un(o);return r.length>=4&&Fb(n,r)<=2}))):!1}function RK(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function a7(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const FK=5,$K=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ta(e){return Math.max(1,Math.min(FK,e|0))}function IK(e,t){e&&(t!=null&&(e.textContent=String(t)),Ga(e,"juice-pop"))}function qK(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function _M(e){return e?.querySelector(":scope > .juice-combo")??null}function _d(e,t,n=!1){if(!e)return;let o=_M(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ta(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Ga(o,"bump"),n&&Ga(o,"shake")}function c7(e,t){_M(e)?.classList.toggle("warn",t)}function xc(e){const t=_M(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function _K(e){if(X.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function vc(e){const t=e.combo??0,n=ta(t);if(e.scoreEl&&e.scoreValue!=null&&IK(e.scoreEl,e.scoreValue),e.host&&_d(e.host,t,e.perfect??!1),X.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&qK(o,r,s);const i=$K.find(a=>a.at===t);i&&_K(i.label)}let vg=null;function l7(){return vg??=Dx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw vg=null,e}),vg}const OK=`[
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
]`,UK=`{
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
}`,NK=`{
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
`,br=JSON.parse(OK),QK=JSON.parse(UK),jK=JSON.parse(NK);function u7(e){return QK[e]??null}function GK(e){return jK[e]??null}function m0(e){return e!==""&&e!=="—"}function zK(e){return m0(e)?e.split(" et "):[]}const GA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function VK(e,t){return GA[e.kind]===GA[t.kind]}function zA(e,t){return Un(e.title)===t||e.accepted.some(n=>Un(n)===t)}function JK(e,t,n){return BK(e.title,e.accepted,t)?zA(e,t)?!0:!n.some(o=>o!==e&&zA(o,t)):!1}function Mc(e,t){L(e).addEventListener("click",()=>{X.active||t()})}const vp=new Set;function f7(e){return vp.add(e),()=>vp.delete(e)}function ice(e){for(const t of vp)e?t.figer():t.rendre()}function ace(){for(const e of[...vp])e.ecouler()}function Od({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}X.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return f7({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Mg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],WK=["1","2","3","4","5","6","7","8","9","0"],HK=["W","X","C","V","B","N","'","-"],OM="⌫",VA="123",YK="ABC";function XK(e,t){return t===OM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function $c(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===OM&&n.setAttribute("aria-label","Effacer"),n}function kh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function d7(e,t){const n=kh(Mg[0].map(c=>$c(c))),o=$c(VA,"large");e.append(n,kh(Mg[1].map(c=>$c(c))),kh([...HK.map(c=>$c(c)),$c(OM,"large")]),kh([o,$c(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?WK:Mg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?YK:VA};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=XK(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(fd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const KK="(orientation: landscape) and (max-height: 500px)",Fr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},h7=42,ZK=24,Pl=e=>Math.min(1,Math.max(0,e)),$b=e=>e*e*(3-2*e),p7=e=>1-(1-e)**3;function Ea(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function m7(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function g7(){return matchMedia(KK).matches}function eZ(e,t,n,o=Fr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Pl((e-t*s)/r)}function tZ(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,h7-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function y7(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function b7(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function UM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function nZ(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function x7(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Fr.duree):Math.max(n,t-c/Fr.retour)},i=Xi({step(){return s(1e3/co),t!==n},draw:r}),a=c=>{n=c,m7()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){g7()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Fr.retour):0,pas(c){s(c),r()}}}function oZ(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Ea(e,s,1)*t,y:Ea(e,s,2)*n,rayon:n*.5+Ea(e,s,4)*n*.45,retard:Ea(e,s,3)*.32}))}function rZ(e,t){const{style:n}=e.el;if(t<=0){v7(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-$b(Pl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Fr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),UM(n);return}n.filter=`blur(${($b(Pl(t*1.7))*Fr.flou).toFixed(2)}px)`,b7(n,y7(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*p7(Pl((t-o.retard)/.62))}))))}function v7(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),UM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function M7(e,t){let n=[];return x7({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=tZ(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:oZ(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>rZ(r,eZ(o,s,n.length)))},rendre(){for(const o of n)v7(o),o.eau.remove();n=[]}})}function sZ(e,t,n=ZK){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Ea(f,d,7)*.4)*a,p=r+(f+.3+Ea(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function iZ(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function aZ(e,t){let n=null,o=[];return x7({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=sZ(r,iZ(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,h7-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Ea(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Fr.ecart);n.style.opacity=(1-$b(Pl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Fr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),b7(n.style,y7(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*p7(Pl((r-i.d*Fr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),UM(n.style),delete n.dataset.eau),n=null,o=[]}})}const Mp=new WeakMap;function w7(e){const t=Mp.get(e);t!==void 0&&clearTimeout(t),Mp.delete(e)}function A7(e){w7(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function n2(e,t=!1){w7(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!g7()||m7()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Mp.set(e,setTimeout(()=>{Mp.delete(e),e.classList.remove("part"),ae(e)},Fr.listePart))}const cZ={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function lZ(e,t,n,o=Math.random){const r=cZ,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Lh=2e4,C7=45e3,JA=4e3,WA=.45,uZ=2400,fZ=2600,dZ=3800,hZ=2e3,pZ=2400,mZ=[0,.2,.4,.55,.7];let o2=!1,la=[],lr=null,V0=0,ms=0,io=!1,J0=0,es=0,W0=3,wp=0,Yo=!1,Lr=0,Ap=!0,NM=0,Ze=!1,vi=[],Cp=0,ti=0,Ib=[],r2=[],jf=0,ni=[];const kp=new Set,oc=M7(()=>L("stage"),()=>ni.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function gZ(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function yZ(){const e=Ze?mZ[Math.min(4,Math.max(0,X.level-1))]:Math.min(1,NM/8);return{cap:WA-(WA-.2)*e,start:JA+(8e3-JA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function bZ(){if(Ze){const t=br.filter(n=>n.tier===X.level);return x1("pixele",t.length?t:br,n=>n.title)}la.length||(la=Xt(br.map((t,n)=>n)));let e=la.pop();return lr&&br[e].title===lr.title&&la.length&&(la.unshift(e),e=la.pop()),br[e]}function xZ(e){const t=L("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=lZ(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const vZ=/[a-z0-9\u00c0-\u024f]/i;function k7(e){return vZ.test(e)}function MZ(e){const t=[...e].map(k7),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Xt(n.filter(i=>!o(i)));return r.concat(s)}function wZ(e,t){return t>0&&e>=t?1:0}function AZ(e){Ib=[...e].map(n=>({ch:n,letter:k7(n)})),r2=MZ(e),jf=0;const t=L("amask");t.style.setProperty("--mask-n",String(Ib.length)),t.classList.remove("rate")}function qb(){const e=new Set(r2.slice(0,jf)),t=L("amask");ae(t),Ib.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function CZ(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),kp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);kp.add(a)})}function L7(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function QM(){for(const e of kp)clearInterval(e);kp.clear()}function kZ(e){const t=document.createElement("span");t.className="flag";const n=GK(e);return n?(t.innerHTML=n,t):(l7().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function LZ(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=u7(e.val)??"";else if(e.kind==="pays")t.append(...zK(e.val).map(kZ),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?a7(n):n}return t}function H0(){lr=bZ();const e=lr;cancelAnimationFrame(ms),io=!0,L("result").textContent="",L("result").className="result";const t=L("answer");t.value="",t.disabled=!1,L("go").disabled=!1,L("go").textContent="Valider",rc(),oc.oublier(),t.focus(),AZ(e.title),qb();const n=RK(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(m0),r=[];n.forEach((y,b)=>{const M=n.length>1?uZ*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:fZ}),m0(e.year)&&r.push({kind:"year",val:e.year,at:dZ}),m0(e.studio)&&r.push({kind:"studio",val:e.studio,at:hZ}),u7(e.title)&&r.push({kind:"motif",val:e.title,at:pZ}),m0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Lh-6e3,a=Xt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),QM();const c=L("stage");ae(c),ni=[{kind:"categorie",val:a7(e.kind),at:0},...a].map(y=>{const b=LZ(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),xZ(ni);const f=yZ(),d=Ze?0:Math.floor(r2.length*f.cap);let h=!1;V0=performance.now();let p=0,m=V0;const g=y=>{if(ti){m=y,ms=requestAnimationFrame(g);return}const b=y-V0,M=Math.min(1,b/Lh),x=oc.enCours();x||(p+=y-m),m=y;let A=0;Ze?A=E7(y):L("timebar").style.width=`${100-M*100}%`;const w=L("score").parentElement;if(c7(w,io&&(Ze?A:M)>.82&&es>=2),!x)if(b>=Lh-f.finalWin){if(!h){h=!0;for(const k of ni)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&L7(k.el,k.val)}}else for(const k of ni)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+gZ(k.kind)*f.flashMul,k.kind==="year"&&CZ(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,E=Ze?wZ(ni.filter(k=>k.shown).length,ni.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(Lh-f.start))));if(E>jf&&(jf=E,qb()),Ze?A>=1:M>=1){eu(!1);return}io&&(ms=requestAnimationFrame(g))};ms=requestAnimationFrame(g)}function E7(e){const t=Math.min(1,(e-Cp)/C7);return L("timebar").style.width=`${100-t*100}%`,X.showTime(1-t),t}function S7(e){!ti&&E7(e)>=1||(ms=requestAnimationFrame(S7))}function HA(){if(Lr=0,Ze&&X.ecoule){Yo=!0,L("go").disabled=!0,Ub();return}H0()}function eu(e){if(!lr)return;const t=lr;io=!1,cancelAnimationFrame(ms);const n=e&&oc.enCours();rc(e);const o=e?0:oc.retourRestant();X.signaler(e?"manche-gagnee":"manche-ratee",e?null:L("answer")),e&&(At.reconnaitre("pixele",t.title),At.mesurer("pixele",Math.round(performance.now()-V0)));const r=L("score").parentElement;c7(r,!1);let s=!1;const i=L("answer");i.disabled=!0,e&&(i.value=""),L("go").disabled=e||Ze,e||(L("go").textContent="Suivant"),QM();for(const a of n?[]:ni)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&L7(a.el,a.val);if(jf=r2.length,qb(),L("amask").classList.toggle("rate",!e),Ze||(L("timebar").style.width="0%"),e){es++;const c=100*(Ze?1:ta(es));J0+=c,NM++,es>wp&&(wp=es),vc({scoreEl:L("score"),scoreValue:J0,gain:c,host:r,combo:es,perfect:!0}),L("result").className="result bad",ae(L("result")),Ze&&(vi.push(!0),Ob(),Ms(vi)&&(Yo=!0,L("go").disabled=!0,Ub())),Yo||(Lr=setTimeout(HA,o+zl))}else es=0,xc(r),W0--,_s("aLives",W0,Ze?Nt:3),L("result").className="result bad",ae(L("result")),Ze?(vi.push(!1),Ob(),s=Ms(vi)||X.ecoule,s||(Lr=setTimeout(HA,o+Ps))):s=W0<=0;L("score").textContent=String(J0),L("streak").textContent=String(es),Ze&&!Yo&&!s&&(ms=requestAnimationFrame(S7)),s&&(Yo=!0,L("go").disabled=!0,Lr=setTimeout(()=>{Lr=0,Ub()},o+Ps))}function _b(e){if(!io||!lr)return;const t=Un(e);if(t){if(JK(lr,t,br)){eu(!0);return}eu(!1)}}let Di=[],Uo=-1;function rc(e=!1){n2(L("sug")),Di=[],Uo=-1,e||oc.fermer()}function P7(){const e=L("sug");ae(e),Di.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Uo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function EZ(){const e=Un(L("answer").value),t=lr;if(!io||!t||e.length<1){rc();return}if(Di=br.filter(n=>VK(n,t)&&Un(n.title).includes(e)).slice(0,6),!Di.length){rc();return}Uo=-1,P7(),A7(L("sug")),oc.ouvrir()}function YA(e){const t=Di[e];t&&(L("answer").value=t.title,rc(!0),_b(t.title))}function Ob(){const e=D("aRemain");if(!e)return;if(!Ze){e.style.display="none";return}const t=fc(vi);e.textContent=dc(t),e.style.display="",X.showDiamonds(t)}function Ub(){Yo=!0,io=!1,cancelAnimationFrame(ms),L("go").disabled=!0,L("answer").disabled=!0;const e=Ze&&!X.ecoule&&xu(vi);gc("aOver",e);const t=L("aOverSub");ae(t),Ze?(X.report(e),L("aOverScore").textContent=`${vi.filter(Boolean).length} / ${Yi}`,t.style.display="none"):(L("aOverScore").textContent=`Score ${J0}`,t.style.display="",t.append(`Série max ${wp}`)),Ze||L("aPlay").classList.add("aend"),L("aOver").classList.add("show")}function T7(){Lr&&clearTimeout(Lr),Lr=0}function D7(){T7(),Ze=X.active,vi=[],J0=0,es=0,NM=0,W0=Ze?Nt:3,wp=0,Yo=!1,L("score").textContent="0",L("streak").textContent="0",_d(L("score").parentElement,0),_s("aLives",W0,Ze?Nt:3),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend"),L("go").disabled=!1,L("answer").disabled=!1,la=[],io=!1,L("result").textContent="",L("result").className="result",Ob()}function Nb(){o2=!0,D7(),Ap=!1,L("aIntro").classList.remove("show"),L("aPlay").style.display="",Cp=performance.now(),H0()}function SZ(){o2=!0,Ap=!0,D7(),L("aPlay").style.display="none",L("aIntro").classList.add("show")}function PZ(){T7(),o2=!1,io=!1,cancelAnimationFrame(ms),QM(),rc(),n2(L("sug"),!0),oc.oublier(),L("aOver").classList.remove("show"),L("aPlay").classList.remove("aend")}let XA=!1;function TZ(){if(XA)return;XA=!0;const e=L("answer");e.addEventListener("input",EZ),d7(L("aClavier"),e),L("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&YA(Number(n.dataset.i))}),L("go").addEventListener("click",()=>{Yo||Ap||Lr||(io?e.value.trim()?_b(e.value):eu(!1):H0())}),L("aGoBtn").addEventListener("click",Nb),Mc("aOverAgain",Nb),dr(t=>{if(!o2)return!1;if(Lr)return t.key==="Enter";if(Yo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Ap)return!1;const n=L("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Uo+=t.key==="ArrowDown"?1:-1,Uo<0&&(Uo=Di.length-1),Uo>=Di.length&&(Uo=0),e.value=Di[Uo].title,P7(),!0):t.key==="Escape"?(rc(),!0):t.key!=="Enter"?!1:n&&Uo>=0?(t.preventDefault(),YA(Uo),!0):io?(e.value.trim()?_b(e.value):H0(),!0):(H0(),!0)},{section:"game",allowWhileTyping:!0})}function DZ(){Yo||!io||!lr||eu(!1)}function BZ(){Yo||!io||!lr||eu(!0)}f7({figer(){Ze&&!ti&&(ti=performance.now())},rendre(){if(!ti)return;const e=performance.now()-ti;ti=0,V0+=e,Cp+=e},ecouler(){if(!Ze)return;ti=0,Cp=performance.now()-C7-1}});const RZ={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:SZ,stop:PZ,begin:Nb,passer:DZ,reussir:BZ},Ud=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],FZ=Ud.length,jM=3,B7=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Qb=B7.length,$Z=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],KA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},IZ=4e4;let g0=0,Sa=1,Lp=jM,va=0,ht=!1,Mi=[],nr=2,ci=2,Ua=[],Ds=[],Xo=0,pt="idle",R7=0;const Ep=new Set;function GM(e,t){const n=setTimeout(()=>{Ep.delete(n),e()},t);Ep.add(n)}function Pu(){for(const e of Ep)clearTimeout(e);Ep.clear()}const s2=Od({fillId:"mtimeFill",duration:IZ,onExpire:()=>{!ht||pt==="over"||zb(!1)}}),F7=e=>B7[Math.min(e,Qb)-1];function qZ(e){const t=F7(e)[2];return e<=Qb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Qb)))}const ZA=e=>25*e;function _Z(e){const t=X.level,n=$Z[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function OZ(e){return ad([...Array(Ud.length).keys()]).slice(0,e)}const wg=e=>`var(${Ud[e].jeton})`;function jb(){const e=L("mhud");ae(e);const t=fc(Mi);if(ht){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=dc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),_s("mLives",Lp,ht?Nt:jM),ht&&X.showDiamonds(t)}function UZ(){const e=L("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${ci},1fr)`,e.style.width=KA[ci]??KA[4];for(let t=0;t<nr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{pt==="recall"&&(Xo=t,zi())}),e.appendChild(n)}}function zi(){Array.from(L("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),pt==="observe"){t.style.backgroundColor=wg(Ua[n]);return}if(pt==="reveal"){t.style.backgroundColor=wg(Ua[n]),Ds[n]===Ua[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Ds[n];t.style.backgroundColor=r>=0?wg(r):"transparent",pt==="recall"&&n===Xo&&t.classList.add("m-cur")})}function NZ(){const e=L("mswatches");ae(e),Ud.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>q7(n)),e.appendChild(o)})}function $7(e){for(const t of ao("#mswatches button"))t.disabled=e}function Gb(){Pu();const e=ht?_Z(Math.min(Mi.length,2)):F7(Sa);nr=Math.min(e[0],FZ),ci=e[1],Ua=OZ(nr),Ds=new Array(nr).fill(-1),Xo=0,pt="idle",UZ(),jb(),zi(),L("mrecall").classList.add("hidden"),L("mresult").classList.remove("show"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner")),GM(I7,950)}function I7(){if(L("mstartBtn").classList.add("hidden"),pt="observe",R7=performance.now(),zi(),ae(L("mbanner")),ht){const e=L("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}GM(i2,qZ(Sa))}function e6(){pt==="observe"&&(L("mstartBtn").classList.add("hidden"),i2())}function i2(){pt="recall",Ds=new Array(nr).fill(-1),Xo=0,L("mrecall").classList.remove("hidden"),L("mvalidBtn").disabled=!1,$7(!1),ae(L("mbanner")),zi()}function q7(e){pt==="recall"&&(Ds[Xo]=e,Xo=Math.min(nr-1,Xo+1),zi())}function Sp(){if(pt!=="recall")return;pt="reveal",L("mvalidBtn").disabled=!0,$7(!0);let e=0;for(let r=0;r<nr;r++)Ds[r]===Ua[r]&&e++;zi();const t=e===nr;t&&At.mesurer("memoire",Math.round(performance.now()-R7));const n=Ua.findIndex((r,s)=>Ds[s]!==r);X.signaler(t?"manche-gagnee":"manche-ratee",t?null:L("mgrid").children[n]??null);const o=L("mhud");if(t){g0++;const r=ZA(Sa)*e*(ht?1:ta(g0));va+=r,L("mtotal").textContent=String(va),vc({scoreEl:L("mtotal"),scoreValue:va,gain:r,host:o,combo:g0,perfect:!0})}else g0=0,va+=ZA(Sa)*e,L("mtotal").textContent=String(va),xc(o),Lp--,jb();if(ht&&(Mi.push(t),jb()),!t){const r=L("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${nr}`,r.append(s," cases")}ht&&Ms(Mi)&&s2.pause(),GM(()=>{if(ht){if(Ms(Mi)){zb(xu(Mi));return}Sa++,Gb();return}if(Lp<=0){zb(!1);return}t&&Sa++,Gb()},t?zl:Ps)}function zb(e){Pu(),s2.stop(),pt="over",ht||(L("mrecall").classList.add("hidden"),L("mstartBtn").classList.add("hidden"),ae(L("mbanner"))),gc("mresult",e),ht?(X.report(e),L("mgain").textContent=`${Mi.filter(Boolean).length} / ${Yi}`):L("mgain").textContent=`Total ${va} points`,L("mroundName").textContent="",ht||L("mPlay").classList.add("mend"),L("mresult").classList.add("show")}function _7(){Pu(),ht=X.active,Mi=[],Sa=ht?5:1,Lp=ht?Nt:jM,va=0,g0=0,_d(L("mhud"),0),L("mtotal").textContent="0",L("mPlay").classList.remove("mend"),L("mPlay").classList.toggle("mdefi",ht),L("mresult").classList.remove("show"),NZ(),L("mswatches").classList.remove("hidden"),Gb(),s2.start(ht)}function QZ(){L("mPlay").style.display="none",L("mTotalWrap").style.display="none",L("mIntro").classList.add("show")}function jZ(){Pu(),s2.stop(),pt="idle",L("mrecall").classList.add("hidden");const e=L("mswatches");e.classList.add("hidden"),ae(e),L("mresult").classList.remove("show"),L("mPlay").classList.remove("mend")}function O7(){L("mIntro").classList.remove("show"),L("mPlay").style.display="",_7()}let t6=!1;function GZ(){t6||(t6=!0,L("mstartBtn").addEventListener("click",()=>{ht?e6():I7()}),L("mvalidBtn").addEventListener("click",Sp),Mc("mnextBtn",_7),L("mGoBtn").addEventListener("click",O7),dr(e=>{if(ht&&pt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),e6(),!0;if(pt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(nr/ci);let o=Math.floor(Xo/ci),r=Xo%ci;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(ci-1,r+1));const s=o*ci+r;return s<nr&&(Xo=s),zi(),!0}if(t==="Enter")return e.preventDefault(),Sp(),!0;if(t==="Backspace")return e.preventDefault(),Ds[Xo]=-1,zi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Ud.length&&(e.preventDefault(),q7(n-1)),!0}return!1},{section:"memoire"}))}function zZ(){!ht||pt==="over"||pt==="reveal"||(Pu(),L("mstartBtn").classList.add("hidden"),pt!=="recall"&&i2(),Sp())}function VZ(){!ht||pt==="over"||pt==="reveal"||(Pu(),L("mstartBtn").classList.add("hidden"),pt!=="recall"&&i2(),Ds=[...Ua],Sp())}const JZ={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:QZ,stop:jZ,begin:O7,passer:zZ,reussir:VZ};let Ag=null;function U7(){return Ag??=Dx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Ag=null,e}),Ag}function WZ(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const HZ=1.5,YZ=1.04;function XZ(e){const[t,n,o,r]=e,s=zM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function zM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*HZ,Math.max(t,n)*YZ)}const KZ=.1,ZZ=.1,n6=new WeakMap;function N7(e){let t=n6.get(e);return t||(t=eee(e.d),n6.set(e,t)),t}function eee(e){const t=tee(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*KZ),r=o6(o.map(c=>c.boite)),s=ree(r),i=zM(r)*ZZ,a=t.filter(c=>o.includes(c)||see(c.boite,s)||iee(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:o6(a.map(c=>c.boite))}}function tee(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:oee(f),aire:nee(f)})}return t}function nee(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function oee(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function o6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function ree(e){const[t,n,o,r]=e,s=zM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function see(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function iee(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const Q7=["contour","drapeau","capitale"],j7=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),aee=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function cee(e){return Q7.filter(t=>!(t==="capitale"&&j7.has(e.fr))&&!(t==="drapeau"&&aee.has(e.fr)))}function lee(){const e=new URLSearchParams(location.search).get("forme");return Q7.find(t=>t===e)??null}function uee(e,t=qe){const n=cee(e),o=lee();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function fee(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return j7.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const r6=2,dee=4;function hee(e,t,n){const o=Un(e);if(!o)return null;const r=t.find(c=>Un(c.fr)===o);if(r)return r;if(o.length<dee)return null;const s=c=>Fb(o,Un(c.fr));if(n&&s(n)<=r6)return n;let i=null,a=r6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const VM=[1e3,750,500,300,150],pee=45e3,s6="http://www.w3.org/2000/svg";let y0=0,pn=null,bs=0,yn=!1,tu=0,Y0=0,JM=[],i6=null,nu=3,Pa=0,Po=!1,Ie=!1,sc=[],Ur=!1,G7=0,Ao=[],Pp=new Map,z7={},Vb=0;const Tp=new Set;function Dp(e,t){const n=setTimeout(()=>{Tp.delete(n),e()},t);Tp.add(n)}function V7(){for(const e of Tp)clearTimeout(e);Tp.clear()}const WM=Od({fillId:"ctimeFill",duration:pee,onExpire:()=>mee()});function mee(){!Ie||Po||!pn||(yn=!0,Po=!0,L("canswer").disabled=!0,L("cgo").disabled=!0,Vi(),HM(pn.fr,!0,!0),xc(sr("#carte .g-hud")),Dp(()=>{Ur||c2()},Ps))}function Jb(){return sr("#carte .g-hud")}function a2(){L("cHudTotal").textContent=String(tu),L("ctotal").textContent=String(tu),_s("cLives",nu,Ie?Nt:3)}function J7(){const e=D("cRemain");if(!e)return;if(!Ie){e.style.display="none",e.textContent="";return}const t=fc(sc);e.textContent=dc(t),e.style.display="block",X.showDiamonds(t)}function gee(e){return hee(e,Ao,pn)}function HM(e,t,n=!1){const o=L("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let ls=[],No=-1,W7=null;const Nd=aZ(()=>L("cshape").querySelector("svg"),()=>W7),Qd=M7(()=>L("cshape"),()=>Array.from(L("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Vi(e=!1){n2(L("csug")),ls=[],No=-1,!e&&(Nd.fermer(),Qd.fermer())}function H7(){const e=L("csug");ae(e),ls.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===No&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function yee(){const e=Un(L("canswer").value);if(!Ie||yn||e.length<1){Vi();return}if(ls=Ao.filter(t=>Un(t.fr).includes(e)).slice(0,6),!ls.length){Vi();return}No=-1,H7(),A7(L("csug")),Nd.ouvrir(),Qd.ouvrir()}function Ku(e){if(!Ie||yn)return;const t=gee(e);t&&YM(t===pn)}function YM(e){Vi(e),yn=!0;const t=L("canswer");t.disabled=!0,e&&(t.value=""),L("cgo").disabled=!0,e?Rp(!0,VM[bs]):(nu--,a2(),Rp(!1,0))}function bee(){const e=Pp.get(X.level)??[];return x1("carte",e.length?e:Ao,t=>t.fr)}function Y7(){const e=L("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=bs&&(r.className="on"),e.appendChild(r)}const t=L("chint");ae(t);const n=document.createElement("b");n.textContent=String(VM[bs]),t.append(n," pts en jeu")}function xee(e){const t=JM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),L("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function a6(e){const t=L("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>kee(n,o)),t.appendChild(o)}}function vee(){if(!pn)return;const e=pn;if(Ie){const o=Pp.get(e.tier)??[];let r=Xt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Xt(Ao.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}a6(Xt([e,...r]));return}const t=Pa<=6?4:Pa<=9?5:6;let n;if(Pa<=3)n=Xt((Pp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Xt(Ao.filter(r=>r!==e&&r.cont===e.cont));if(Pa>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Xt(Ao.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Xt(Ao.filter(o=>o!==e&&!n.includes(o))))),a6(Xt([e,...n.slice(0,t-1)]))}function Mee(e){const t=N7(e),[n,o,r,s]=t.vb;W7=t.vb;let i;if(Ie)i=XZ(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=L("cshape");ae(a);const c=document.createElementNS(s6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(s6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function wee(e){const t=L("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(z7[e.fr]??"")}`,t.appendChild(n)}function Aee(e){const t=L("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function Cee(e,t){Nd.oublier(),Qd.oublier(),t==="drapeau"?wee(e):t==="capitale"?Aee(e):Mee(e)}function X7(){const e=L("cmoreBtn").parentElement;e&&(e.style.visibility=Y0<JM.length?"":"hidden")}function Bp(){if(yn=!1,bs=0,Y0=0,Pa++,Ie)pn=bee();else do pn=iR(Ao);while(Ao.length>1&&pn.fr===i6);const e=pn;i6=e.fr;const t=uee(e);if(JM=fee(e,t),Cee(e,t),G7=performance.now(),ae(L("cclues")),Y7(),Ie){HM(e.fr,!1),Vi(),ae(L("cchoices"));const o=L("canswer");o.value="",o.disabled=!1,L("cgo").disabled=!1,Dp(()=>{!Ur&&Ie&&!yn&&o.focus()},60)}else vee();L("cresult").classList.remove("show");const n=L("cmoreBtn").parentElement;n&&(n.style.display=""),X7(),L("cnextBtn").textContent="Suivant",a2()}function K7(){if(!(bs>=4)){for(bs++,Y7();Y0<bs;)xee(Y0),Y0++;X7()}}function kee(e,t){if(!yn){if(e===pn){yn=!0,t.classList.add("right");for(const n of Array.from(L("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Rp(!0,VM[bs]);return}t.classList.add("wrong"),t.disabled=!0,nu--,a2(),nu<=0||bs>=4?(yn=!0,Rp(!1,0)):K7()}}function Rp(e,t){if(!pn)return;const n=pn,o=e?0:Math.max(Nd.retourRestant(),Qd.retourRestant());if(X.signaler(e?"manche-gagnee":"manche-ratee"),e&&(At.reconnaitre("carte",n.fr),At.mesurer("carte",Math.round(performance.now()-G7))),!Ie&&!e){const i=L("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Ie&&HM(n.fr,!0,!e),!e&&!Ie)for(const i of Array.from(L("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Ie||(y0++,r=t*ta(y0)):y0=0,tu+=r,a2(),e?vc({scoreEl:L("cHudTotal"),scoreValue:tu,gain:r,host:Jb(),combo:Ie?0:y0,perfect:!0}):xc(Jb()),Ie){sc.push(e),J7(),Po=Ms(sc),Dp(()=>{Ur||(Po?c2():Bp())},o+(e?zl:Ps));return}if(e){Dp(()=>{Ur||Bp()},o+zl);return}L("cverdict").textContent="raté",L("canswerName").textContent=n.fr,L("canswerName").classList.add(HU);const s=L("cgain");ae(s),s.className="pts",nu<=0&&(Po=!0,L("cnextBtn").textContent="Voir le score"),L("cresult").classList.add("show")}function c2(){WM.stop(),V7(),Ie||L("cresult").classList.remove("show");const e=Ie&&!X.ecoule&&xu(sc);gc("cOver",e),Ie?(X.report(e),L("cOverScore").textContent=`${sc.filter(Boolean).length} / ${Yi}`,ae(L("cOverSub"))):(L("cOverScore").textContent=`Total ${tu} points`,L("cOverSub").textContent=`${Pa} pays affrontés`),L("cOver").classList.add("show")}function Wb(){Ie=X.active,sc=[],Ur=!1,nu=Ie?Nt:3,tu=0,Pa=0,Po=!1,y0=0,L("cOver").classList.remove("show"),L("cPlay").classList.toggle("cdefi",Ie),L("cTotalWrap").style.display=Ie?"none":"",Vi();const e=L("canswer");e.value="",e.disabled=!1,L("cgo").disabled=!1,ae(L("cmask")),J7(),_d(Jb(),0),Bp(),WM.start(Ie)}function Z7(){return Promise.all([U7(),l7()]).then(([e,t])=>{Ao.length||(Ao=e,Pp=WZ(e),z7=t)})}function eT(){if(L("cIntro").classList.remove("show"),L("cPlay").style.display="",L("cTotalWrap").style.display="",Ao.length){Wb();return}const e=++Vb;Ie=X.active,sc=[],pn=null,Po=!1,Ur=!1,yn=!0,Z7().then(()=>{e===Vb&&!Ur&&!Po&&Wb()},()=>{})}function Lee(){L("cPlay").style.display="none",L("cTotalWrap").style.display="none",L("cIntro").classList.add("show")}function Eee(){yn=!0,Ur=!0,Vb++,Vi(),n2(L("csug"),!0),Nd.oublier(),Qd.oublier(),WM.stop(),V7(),L("cOver").classList.remove("show"),L("cresult").classList.remove("show")}let c6=!1;function See(){if(c6)return;c6=!0;const e=L("canswer");e.addEventListener("input",yee),d7(L("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=L("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),No+=t.key==="ArrowDown"?1:-1,No<0&&(No=ls.length-1),No>=ls.length&&(No=0),e.value=ls[No].fr,H7();return}if(t.key==="Escape"){Vi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Ie||Ur||yn))){if(o&&No>=0){const r=ls[No];e.value=r.fr,Ku(r.fr);return}Ku(e.value)}},!0),L("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=ls[Number(n.dataset.i)];o&&(e.value=o.fr,Ku(o.fr))}),L("cgo").addEventListener("click",()=>{Ie&&Ku(e.value)}),L("cmoreBtn").addEventListener("click",()=>{yn||K7()}),L("cnextBtn").addEventListener("click",()=>{Po?c2():Bp()}),Mc("cOverAgain",Wb),L("cGoBtn").addEventListener("click",eT),dr(t=>t.key!=="Enter"?!1:L("cOver").classList.contains("show")?(t.preventDefault(),L("cOverAgain").click(),!0):!Ie||Ur||yn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Ku(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Pee(){if(!(!Ie||Po)){if(!pn){Po=!0,c2();return}yn||YM(!1)}}function Tee(){!Ie||Po||!pn||yn||YM(!0)}const Dee={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:Lee,stop:Eee,begin:eT,passer:Pee,reussir:Tee},X0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],tT=e=>`var(${e.jeton})`,nT=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];nT.map(e=>e.tries);const oT=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],Bee=75e3;let b0=0,Fp=0,$p=0,Ot=3,Ji=5,Na=6,Hb=!1,Ip=[],Ko=[],no=[],jn=!1,ou=0,l2=!1,_n=0,qp=3,Bs=!1,_t=!1,Qa=!1;const l6=e=>qe()*e|0,u2=Od({fillId:"ktimeFill",duration:Bee,onExpire:()=>{!_t||Bs||(jn=!0,Qa=!1,Bs=!0,xc(sr("#code .g-hud")),XM(),ZM())}});function XM(){const e=D("kRemain");if(!e)return;if(!_t){e.style.display="none",e.textContent="";return}const t=fc(Bs?[Qa]:[],1);e.textContent=dc(t),e.style.display="",X.showDiamonds(t)}function Yb(){L("kHudTotal").textContent=String(ou),L("ktotal").textContent=String(ou);const e=D("kHudTotalWrap"),t=D("kLives");if(_t){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),_s("kLives",qp,3)}function Ree(){if(Hb)return Array.from({length:Ot},()=>l6(Ji));const e=Array.from({length:Ji},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=l6(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ot)}function Fee(e){let t=0;const n=new Array(X0.length).fill(0),o=new Array(X0.length).fill(0);for(let s=0;s<Ot;s++)e[s]===Ip[s]?t++:(n[Ip[s]]++,o[e[s]]++);let r=0;for(let s=0;s<X0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Gf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=X0[e];n.style.backgroundColor=tT(o),n.setAttribute("aria-label",o.name)}return n}function $ee(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ot;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Iee(){return Ot<=3?38:Ot===4?36:Ot===5?34:30}function qee(){return Ot<=4?10:9}function u6(e){for(let t=0;t<Ot;t++){const n=no[t],o=n!=null?Gf(n):Gf(-1,"slot");t===_n&&o.classList.add("sel"),o.addEventListener("click",()=>{jn||(_n=t,jd())}),e.appendChild(o)}}function jd(){const e=L("kboard");ae(e),_t?(e.style.setProperty("--kpeg",`${Iee()}px`),e.style.setProperty("--kgap",`${qee()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=L("kPlayArea");t.style.setProperty("--k-rangs",String(Na)),t.style.setProperty("--k-long",String(Ot)),t.style.setProperty("--k-couleurs",String(Ji));for(let o=0;o<Na;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Ko.length){const a=Ko[o];r.classList.add("done");for(const c of a.g)i.appendChild(Gf(c));r.appendChild(i),r.appendChild($ee(a.fb.ex,a.fb.co))}else if(o===Ko.length&&!jn)r.classList.add("active"),u6(i),r.appendChild(i);else{for(let a=0;a<Ot;a++)i.appendChild(Gf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=L("kcur");if(ae(n),!jn&&Ko.length<Na){const o=document.createElement("div");o.className="k-pegs",u6(o),n.appendChild(o)}L("kokBtn").disabled=jn||no.includes(null)||no.length!==Ot}function _ee(){const e=L("kpalette");ae(e);for(let t=0;t<Ji;t++){const n=X0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=tT(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>rT(t)),e.appendChild(o)}}function f6(){for(let e=0;e<Ot;e++)if(no[e]==null)return e;return-1}function rT(e){if(jn||e>=Ji||((_n<0||_n>=Ot)&&(_n=f6()),_n<0))return;no[_n]=e;const t=f6();t>=0&&(_n=t),jd()}function d6(){if(!jn){if(no[_n]!=null)no[_n]=null;else for(let e=_n-1;e>=0;e--)if(no[e]!=null){no[e]=null,_n=e;break}jd()}}function h6(){if(jn||no.includes(null))return;const e=no.map(o=>o),t=Fee(e);Ko.push({g:e,fb:t});const n=t.ex===Ot;no=new Array(Ot).fill(null),_n=0,(n||Ko.length>=Na)&&KM(n),jd()}function sT(){const e=_t?nT[Math.min(4,Math.max(0,X.level-1))]:oT[Fp];Ot=e.len,Ji=e.colors,Na=e.tries,Hb=e.repeats,!_t&&$p>0&&(Na=Math.max(7,Na-$p)),Ip=Ree(),Ko=[],no=new Array(Ot).fill(null),_n=0,jn=!1,L("kresult").classList.remove("show"),L("kplay").style.display="",L("knextBtn").textContent="Suivant";const t=L("kbanner");if(ae(t),!_t){const n=document.createElement("b");n.textContent=String(Ot);const o=document.createElement("b");o.textContent=String(Ji),t.append(n," cases · ",o,Hb?" couleurs · répétitions":" couleurs · sans répétition")}_ee(),jd(),u2.start(_t)}function KM(e){u2.stop(),jn=!0,X.signaler(e?"manche-gagnee":"manche-ratee",null,Nt),e&&At.mesurer("code",Ko.length),_t||(L("kplay").style.display="none");let t=e?Math.max(100,1e3-(Ko.length-1)*120):0;e?(b0++,t*=_t?1:ta(b0)):b0=0,ou+=t,Yb();const n=sr("#code .g-hud");if(e?vc({scoreEl:L("kHudTotal"),scoreValue:ou,gain:t,host:n,combo:_t?0:b0,perfect:!0}):xc(n),_t){Qa=e,Bs=!0,XM(),ZM();return}L("kverdict").textContent=e?`résolu en ${Ko.length} essai${Ko.length>1?"s":""}`:"perdu";const o=L("kcodeReveal");ae(o);for(const s of Ip)o.appendChild(Gf(s));const r=L("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(qp--,Yb()),e&&(Fp<oT.length-1?Fp++:$p++),qp<=0&&(Bs=!0,L("knextBtn").textContent="Voir le score"),L("kresult").classList.add("show")}function ZM(){u2.stop(),_t||L("kresult").classList.remove("show"),gc("kOver",Qa),_t?(X.report(Qa),L("kOverScore").textContent=`${Qa?1:0} / 1`,L("kOverSub").textContent=""):(L("kOverScore").textContent=`Total ${ou} points`,L("kOverSub").textContent=""),L("kOver").classList.add("show")}function iT(){_t=X.active,Qa=!1,Fp=0,$p=0,ou=0,qp=3,Bs=!1,l2=!0,b0=0,L("kPlayArea").classList.toggle("kdefi",_t),L("kOver").classList.remove("show"),_d(sr("#code .g-hud"),0),XM(),Yb(),sT()}function aT(){L("kIntro").classList.remove("show"),L("kPlayArea").style.display="",iT(),L("kTotalWrap").style.display=_t?"none":""}function Oee(){l2=!1;const e=L("kPlayArea");e.style.display="none",L("kTotalWrap").style.display="none",L("kIntro").classList.add("show")}function Uee(){l2=!1,jn=!0,u2.stop(),L("kOver").classList.remove("show"),L("kresult").classList.remove("show")}let p6=!1;function Nee(){p6||(p6=!0,L("keraseBtn").addEventListener("click",d6),L("kokBtn").addEventListener("click",h6),L("knextBtn").addEventListener("click",()=>{Bs?ZM():sT()}),Mc("kOverAgain",iT),L("kGoBtn").addEventListener("click",aT),dr(e=>!l2||jn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ji?(rT(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),d6(),!0):e.key==="Enter"?(h6(),!0):!1,{section:"code"}))}function Qee(){!_t||jn||Bs||KM(!1)}function jee(){!_t||jn||Bs||KM(!0)}const Gee={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:Oee,stop:Uee,begin:aT,passer:Qee,reussir:jee},zee=["+","−","×","÷"],Vee=3,Cg=["calcul","voles","symboles"],e3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],Jee=e3.length;function f2(e){return e3[cT(e)-1]}function cT(e){return Math.min(Jee,Math.max(1,Math.floor(e)||1))}function Wee(e,t="calcul"){const n=f2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function Hee(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const lT=Math.max(...e3.map(e=>String(Hee(e)).length));function Js(e,t){return qo(Math.min(e,t),Math.max(e,t))}function Xb(e,t){const n=f2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Js(o,n.addMax-o),s=Js(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Js(Math.min(2*o,n.addMax),n.addMax),s=Js(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Js(n.tableMin,n.tableMax),s=Js(n.multMin,n.multMax);return qo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Js(n.tableMin,n.tableMax),s=Js(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function uT(){let e=[];return()=>(e.length===0&&(e=Xt(zee)),e.pop())}function Yee(e){return`${e.a} ${e.op} ${e.b}`}const Xee=400,Kee=200;function fT(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const kg=e=>String(e).split("").map(Number);function Zee(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(fT(l,t,f)===d&&++o>1)return o}return o}function m6(e,t){const n=t.map((o,r)=>[e,r]);return Xt(n).slice(0,Math.max(1,t.length-1))}function g6(e,t){const n=[kg(e.a),kg(e.b),kg(e.answer)],o=[m6(0,n[0]),m6(1,n[1])],r=Xt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),Zee(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function ete(e,t){const n=f2(e).trous;for(let o=0;o<Xee;o++){const r=o<Kee?n:qo(1,n),s=g6(Xb(e,t),r);if(s)return s}for(;;){const o=g6(Xb(e,t),1);if(o)return o}}function tte(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const dT=["rond","triangle","carre","etoile"],y6=["+","−","×"],b6=999,nte=400;function x6(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=fT(n,o,t[e.symboles[r+1]])}),n}function ote(e,t,n){const o=Array.from({length:e},()=>qo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][qo(0,2)]];for(let b=1;b<e;b++){const M=qo(0,b-1),x=y6[qo(0,2)],A=qo(0,1)?[b,M]:[M,b],w=x6({symboles:A,ops:[x]},o);if(!(w>=1)||w>b6)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[qo(0,f.length-1)],p=y6.filter(b=>!a(d,h,b)),m=p[qo(0,p.length-1)],g={symboles:qo(0,1)?[d,h]:[h,d],ops:[m]},y=x6(g,o);return!(y>=0)||y>b6?null:{valeurs:o,formes:Xt(dT).slice(0,e),indices:i,question:g,reponse:y}}function rte(e){const t=f2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,dT.length);r>=2;r--)for(let s=0;s<nte;s++){const i=ote(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const ste={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function ite(e){const t=o=>o.symboles.map((r,s)=>ste[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function ate(e,t,n){switch(e){case"calcul":{const o=Xb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=ete(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=rte(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function cte(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function t3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function lte(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function ute(e){switch(e.epreuve){case"calcul":return Yee(e.calcul);case"voles":return tte(e.voles);case"symboles":return ite(e.symboles)}}const fte=" ";function $r(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function zf(e,t,n=!1){const o=$r(e||fte,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function hT(e,t,n){const o=n?zf(e.reponse,n,!0):zf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(pT)),o}const pT=lT,Zu="http://www.w3.org/2000/svg";function mT(e){const t=document.createElementNS(Zu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(Zu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(Zu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(Zu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(Zu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function gT(e){const t=$r("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function dte(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=gT(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(zf(String(a),n));else{const f=t[l];r.append(zf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append($r(` ${e.calcul.op} `,"co-op")),i===1&&r.append($r(" = ","co-op"))}),r}function v6(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(mT(e.formes[o]));const s=t.ops[r];s&&n.append($r(s,"co-op"))}),n}function hte(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(v6(o,a),$r("=","co-op"),$r(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(hT(e,t,n)),r.append(v6(o,o.question),$r("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(mT(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function pte(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=gT(`${r.a}${r.b}`.length+6+pT);s.append(String(r.a),$r(` ${r.op} `,"co-op"),String(r.b),$r(" = ","co-op"),hT(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(dte(t.voles,n,o));return;case"symboles":e.appendChild(hte(t,n,o))}}function mte(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(zf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const gte=120,M6=700,yte=75e3;let x0=0,Wt=!1,ic=1,d2=0,Vf=3,jt=!1,ac=[],Kb=0,it=null,ur=!1,h2=null,Zb=0,yT=uT(),Er="",ex=0,n3=0;const _p=new Set;function p2(e,t){const n=setTimeout(()=>{_p.delete(n),e()},t);return _p.add(n),n}function Gd(){for(const e of _p)clearTimeout(e);_p.clear(),Bi=null,v0=null}const m2=Od({duration:yte,onExpire:()=>{Wt&&zd(!1)}});function Jf(){return L("co_frame")}function bT(){Jf().classList.remove("on")}function o3(){if(!it)return;const e=Jf();pte(e,it,Er,h2),e.setAttribute("aria-label",ute(it)),e.classList.add("on")}function xT(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function vT(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Bi=null,v0=null,MT=0,wT=0,r3=0;function AT(e,t=e){jt||(vT(e,!1,t>0?e/t:1),Bi&&clearTimeout(Bi),MT=t,wT=Date.now()+e,Bi=p2(()=>{Wt&&zd(!1)},e))}function bte(){Bi&&(clearTimeout(Bi),r3=Math.max(0,wT-Date.now())),Bi=null}const xte=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function vte(){L("co_pad").classList.remove("hidden"),L("co_entry").classList.remove("hidden");const e=L("co_keys");ae(e);for(const t of xte){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>tx(t)),e.appendChild(n)}Op("")}function Op(e){Er=e,mte(L("co_entry"),Wt?it:null,e),it&&Jf().classList.contains("on")&&o3()}function tx(e){if(!(!Wt||ur||!it)){if(n3=performance.now(),e==="⏎"){t3(it,Er)&&s3();return}if(e==="⌫")Op(Er.slice(0,-1));else if(Er.length<cte(it,lT))Op(Er+e);else return;Mte()}}function Mte(){if(v0&&clearTimeout(v0),v0=null,!it||!t3(it,Er)){!Bi&&!jt&&Wt&&!ur&&AT(Math.max(r3,1),MT);return}bte(),vT(M6,!0),v0=p2(s3,M6)}function s3(){!Wt||ur||!it||zd(lte(it,Er))}function i3(e){L("co_ask").textContent=e}function wte(){const e=D("co_remain");if(!e)return;if(!jt){e.style.display="none";return}const t=fc(ac);e.textContent=dc(t),e.style.display="",X.showDiamonds(t)}function a3(){_s("co_lives",Vf,jt?Nt:3),wte()}function CT(){if(!Wt)return;Gd();const e=Cg[jt?Math.min(ac.length,Cg.length-1):Zb%Cg.length];Zb++;const t=ate(e??"calcul",ic,yT);it=null,ur=!1,h2=null,bT(),i3(""),L("co_entry").classList.remove("right","wrong"),L("co_entry").classList.add("hidden"),L("co_pad").classList.add("hidden"),jt||xT(),p2(()=>Ate(t),gte)}function Ate(e){Wt&&(it=e,ex=performance.now(),n3=ex,r3=0,vte(),o3(),AT(Wee(ic,e.epreuve)))}function Cte(e){const t=L("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&it&&(t.textContent=`${Er||"—"} → ${it.reponse}`)}function zd(e){if(!(!Wt||ur)){ur=!0,Gd(),xT(),X.signaler(e?"manche-gagnee":"manche-ratee"),e&&At.mesurer("compte",Math.round(n3-ex)),it&&(h2=e?"juste":"faux",Cte(e),o3());for(const t of ao("#co_keys .co-key"))t.style.pointerEvents="none";if(i3(""),e){x0++;const t=ic*(jt?1:ta(x0));d2+=t,jt||Kb++,vc({gain:t,anchor:L("co_stage"),combo:x0,perfect:!0})}else x0=0,Vf--;jt&&ac.push(e),a3(),jt||(ic=cT(1+Math.floor(Kb/Vee))),p2(()=>{if(!Wt)return;(jt?Ms(ac)||X.ecoule:Vf<=0)?kte():CT()},e?zl:Ps)}}function kte(){Wt=!1,m2.stop(),Gd(),jt||L("co_zone").classList.remove("show");const e=jt&&!X.ecoule&&xu(ac);gc("co_result",e),jt?(X.report(e),L("co_finalScore").textContent=`${ac.filter(Boolean).length} / ${Yi}`,L("co_finalLevel").textContent=""):(L("co_finalScore").textContent=`Score ${d2}`,L("co_finalLevel").textContent=`Niveau ${ic}`),L("co_result").classList.add("show")}function kT(){bT(),ae(Jf()),Jf().removeAttribute("aria-label"),i3(""),Op(""),L("co_pad").classList.add("hidden"),L("co_entry").classList.add("hidden"),L("co_entry").classList.remove("right","wrong"),ae(L("co_keys"))}function nx(){jt=X.active,ac=[],Kb=0,ic=jt?X.level:1,d2=0,Vf=jt?Nt:3,Wt=!0,x0=0,it=null,ur=!1,h2=null,Zb=0,yT=uT(),kT(),L("co_intro").classList.remove("show"),L("co_play").style.display="",L("co_result").classList.remove("show"),L("co_zone").classList.add("show"),a3(),m2.start(jt),CT()}function Lte(){Wt=!1,m2.stop(),Gd(),L("co_play").style.display="none",L("co_intro").classList.add("show"),L("co_zone").classList.remove("show"),L("co_result").classList.remove("show"),kT(),ic=1,d2=0,Vf=3,a3()}function Ete(){Wt=!1,m2.stop(),Gd(),L("co_result").classList.remove("show")}let w6=!1;function Ste(){w6||(w6=!0,L("co_goBtn").addEventListener("click",nx),Mc("co_againBtn",nx),dr(e=>e.key==="Enter"||e.code==="NumpadEnter"?L("co_result").classList.contains("show")?(e.preventDefault(),L("co_againBtn").click(),!0):L("co_intro").classList.contains("show")?(e.preventDefault(),L("co_goBtn").click(),!0):Wt&&!ur&&it&&t3(it,Er)?(e.preventDefault(),s3(),!0):!1:!Wt||ur||!it?!1:e.key==="Backspace"?(e.preventDefault(),tx("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),tx(e.key),!0):!1,{section:"compte"}))}function Pte(){!Wt||ur||!it||zd(!1)}function Tte(){!Wt||ur||!it||zd(!0)}const Dte={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Lte,stop:Ete,begin:nx,passer:Pte,reussir:Tte},Bte=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,Rte=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Fte=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,$te=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Ite="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",qte=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,_te=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Ote=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Ute=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Nte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Qte=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,jte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Gte=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,zte=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Vte=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Jte=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Wte="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Hte=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Yte=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,Xte=""+new URL("per-C3XGuirF.svg",import.meta.url).href,Kte=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Zte=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,ene=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,tne=""+new URL("uma-CazFfclM.svg",import.meta.url).href,nne="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",one=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,rne=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,sne=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,ine=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,ane=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,cne=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,lne=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,une=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,fne=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,dne=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,hne=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,pne=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,mne=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,gne=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,yne=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,bne=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,xne=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,vne=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Mne=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,wne=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Ane=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Cne=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,kne=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Lne=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Ene=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Sne=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Pne=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Tne=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Dne=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Bne=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,Rne=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Fne=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,$ne=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Ine=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,qne=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,_ne=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,One=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Une=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Nne=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Qne=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,jne=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Gne=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,zne=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Vne=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Jne=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Wne=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Hne=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Yne=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Xne=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Kne=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Zne=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,eoe=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,toe=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,noe=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,ooe=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,roe=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,soe=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,ioe=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,aoe=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,coe=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,loe=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,uoe=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,foe=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,doe=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,hoe=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,poe=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,moe=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,goe=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,yoe=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,boe=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,xoe=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,voe=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Moe=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,woe=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Aoe=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Coe=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,koe=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Loe=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Eoe=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Soe=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Poe=Object.assign({"../assets/constellations/and.svg":Bte,"../assets/constellations/aql.svg":Rte,"../assets/constellations/aur.svg":Fte,"../assets/constellations/boo.svg":$te,"../assets/constellations/cas.svg":Ite,"../assets/constellations/cep.svg":qte,"../assets/constellations/cma.svg":_te,"../assets/constellations/crb.svg":Ote,"../assets/constellations/cru.svg":Ute,"../assets/constellations/crv.svg":Nte,"../assets/constellations/cyg.svg":Qte,"../assets/constellations/del.svg":jte,"../assets/constellations/dra.svg":Gte,"../assets/constellations/gem.svg":zte,"../assets/constellations/her.svg":Vte,"../assets/constellations/leo.svg":Jte,"../assets/constellations/lyr.svg":Wte,"../assets/constellations/ori.svg":Hte,"../assets/constellations/peg.svg":Yte,"../assets/constellations/per.svg":Xte,"../assets/constellations/sco.svg":Kte,"../assets/constellations/sgr.svg":Zte,"../assets/constellations/tau.svg":ene,"../assets/constellations/uma.svg":tne,"../assets/constellations/umi.svg":nne,"../assets/monuments/aboussimbel.webp":one,"../assets/monuments/alhambra.webp":rne,"../assets/monuments/angkor.webp":sne,"../assets/monuments/arc.webp":ine,"../assets/monuments/basile.webp":ane,"../assets/monuments/bigben.webp":cne,"../assets/monuments/borobudur.webp":lne,"../assets/monuments/brandebourg.webp":une,"../assets/monuments/carcassonne.webp":fne,"../assets/monuments/chambord.webp":dne,"../assets/monuments/chichen.webp":hne,"../assets/monuments/citeinterdite.webp":pne,"../assets/monuments/colisee.webp":mne,"../assets/monuments/djenne.webp":gne,"../assets/monuments/eiffel.webp":yne,"../assets/monuments/gizeh.webp":bne,"../assets/monuments/goldengate.webp":xne,"../assets/monuments/himeji.webp":vne,"../assets/monuments/liberte.webp":Mne,"../assets/monuments/machupicchu.webp":wne,"../assets/monuments/moais.webp":Ane,"../assets/monuments/msm.webp":Cne,"../assets/monuments/muraille.webp":kne,"../assets/monuments/neuschwanstein.webp":Lne,"../assets/monuments/notredame.webp":Ene,"../assets/monuments/pantheon.webp":Sne,"../assets/monuments/parthenon.webp":Pne,"../assets/monuments/persepolis.webp":Tne,"../assets/monuments/petra.webp":Dne,"../assets/monuments/pise.webp":Bne,"../assets/monuments/pontcharles.webp":Rne,"../assets/monuments/pontdugard.webp":Fne,"../assets/monuments/potala.webp":$ne,"../assets/monuments/sagrada.webp":Ine,"../assets/monuments/saintesophie.webp":qne,"../assets/monuments/shwedagon.webp":_ne,"../assets/monuments/stonehenge.webp":One,"../assets/monuments/tajmahal.webp":Une,"../assets/monuments/templeduciel.webp":Nne,"../assets/monuments/towerbridge.webp":Qne,"../assets/portraits/bach.webp":jne,"../assets/portraits/balzac.webp":Gne,"../assets/portraits/baudelaire.webp":zne,"../assets/portraits/beethoven.webp":Vne,"../assets/portraits/berlioz.webp":Jne,"../assets/portraits/bernhardt.webp":Wne,"../assets/portraits/catherine2.webp":Hne,"../assets/portraits/chopin.webp":Yne,"../assets/portraits/curie.webp":Xne,"../assets/portraits/darwin.webp":Kne,"../assets/portraits/dumas.webp":Zne,"../assets/portraits/eiffel.webp":eoe,"../assets/portraits/einstein.webp":toe,"../assets/portraits/elisabeth1.webp":noe,"../assets/portraits/freud.webp":ooe,"../assets/portraits/galilee.webp":roe,"../assets/portraits/hugo.webp":soe,"../assets/portraits/lavoisier.webp":ioe,"../assets/portraits/lincoln.webp":aoe,"../assets/portraits/liszt.webp":coe,"../assets/portraits/louis14.webp":loe,"../assets/portraits/lovelace.webp":uoe,"../assets/portraits/marie-antoinette.webp":foe,"../assets/portraits/marx.webp":doe,"../assets/portraits/mendeleiev.webp":hoe,"../assets/portraits/mozart.webp":poe,"../assets/portraits/napoleon.webp":moe,"../assets/portraits/newton.webp":goe,"../assets/portraits/nightingale.webp":yoe,"../assets/portraits/pasteur.webp":boe,"../assets/portraits/rembrandt.webp":xoe,"../assets/portraits/rousseau.webp":voe,"../assets/portraits/sand.webp":Moe,"../assets/portraits/shakespeare.webp":woe,"../assets/portraits/sissi.webp":Aoe,"../assets/portraits/tesla.webp":Coe,"../assets/portraits/tolstoi.webp":koe,"../assets/portraits/van-gogh.webp":Loe,"../assets/portraits/verne.webp":Eoe,"../assets/portraits/voltaire.webp":Soe}),Toe={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Doe=(()=>{const e={};for(const[t,n]of Object.entries(Poe)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Boe(e){const t=Toe[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function Roe(e){const t=Boe(e);return t?Doe[t]??null:null}function Foe(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const LT=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function $oe(e,t,n=LT){const o=Ioe(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return x1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return x1("pansophie",a.length?a:i,c=>c.id)}function Ioe(){const e=new URLSearchParams(location.search).get("famille");return LT.find(t=>t.famille===e)?.famille??null}function qoe(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(qe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const _oe=3,Ooe=5,Uoe=45e3;let Qs=!1,Nn=!1,ru=1,Vd=3,c3=0,M0=0,su=[],ox=0,iu=null,cc=!1,rx=null,ET=0;const Up=new Set;function Noe(e,t){const n=setTimeout(()=>{Up.delete(n),e()},t);Up.add(n)}function Jd(){for(const e of Up)clearTimeout(e);Up.clear()}const Tu=Od({duration:Uoe,onExpire:()=>{Qs&&!cc&&Wd(null)}});function Qoe(){const e=L("pa_remain");if(!Nn){e.style.display="none";return}const t=fc(su);e.textContent=dc(t),e.style.display="",X.showDiamonds(t)}function l3(){_s("pa_lives",Vd,Nn?Nt:3),Qoe()}function u3(){return ao("#pa_props .pa-prop")}function ST(e){const t=e?Roe(e):null,n=t?.cadre===!0;L("pa_play").classList.toggle("avec-portrait",t!==null),L("pa_portrait").classList.toggle("encadre",n),L("pa_question").classList.toggle("sr-only",n);const o=L("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Foe(e.famille)}function PT(){if(!Qs)return;Jd();const e=$oe(ru,rx);iu=e,rx=e.famille,cc=!1,L("pa_question").textContent=e.question,ST(e);const t=L("pa_props");ae(t),qoe(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Wd(r)),t.append(r)}),ET=performance.now(),Tu.resume()}function Wd(e){if(!Qs||cc||!iu)return;cc=!0,Tu.pause();const t=iu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of u3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(X.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&At.mesurer("pansophie",Math.round(performance.now()-ET)),n){M0++;const r=ru*(Nn?1:ta(M0));c3+=r,Nn||ox++,vc({gain:r,anchor:L("pa_lecture"),combo:M0,perfect:!0})}else M0=0,Vd--;Nn&&su.push(n),l3(),Nn||(ru=Math.min(Ooe,1+Math.floor(ox/_oe))),Noe(joe,n?zl:Ps)}function joe(){if(!Qs||!cc)return;(Nn?Ms(su)||X.ecoule:Vd<=0)?Goe():PT()}function Goe(){Qs=!1,Tu.stop(),Jd();const e=Nn&&!X.ecoule&&xu(su);gc("pa_result",e),Nn?(X.report(e),L("pa_finalScore").textContent=`${su.filter(Boolean).length} / ${Yi}`,L("pa_finalLevel").textContent=""):(L("pa_finalScore").textContent=`Score ${c3}`,L("pa_finalLevel").textContent=`Niveau ${ru}`),L("pa_result").classList.add("show")}function TT(){L("pa_question").textContent="",ae(L("pa_props")),ST(null)}function sx(){Jd(),Nn=X.active,ru=Nn?X.level:1,Vd=Nn?Nt:3,c3=0,M0=0,su=[],ox=0,iu=null,cc=!1,rx=null,Qs=!0,TT(),L("pa_intro").classList.remove("show"),L("pa_play").style.display="",L("pa_result").classList.remove("show"),l3(),Tu.start(Nn),PT()}function zoe(){Qs=!1,Tu.stop(),Jd(),L("pa_play").style.display="none",L("pa_intro").classList.add("show"),L("pa_result").classList.remove("show"),TT(),ru=1,Vd=3,Nn=!1,l3()}function Voe(){Qs=!1,Tu.stop(),Jd(),L("pa_result").classList.remove("show")}function Joe(){Wd(null)}function Woe(){if(!iu)return;const e=u3().find(t=>t.textContent===iu?.bonne)??null;e&&Wd(e)}let A6=!1;function Hoe(){A6||(A6=!0,L("pa_goBtn").addEventListener("click",sx),Mc("pa_againBtn",sx),dr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return L("pa_result").classList.contains("show")?(e.preventDefault(),L("pa_againBtn").click(),!0):L("pa_intro").classList.contains("show")?(e.preventDefault(),L("pa_goBtn").click(),!0):!1;if(!Qs||cc||!/^[1-4]$/.test(e.key))return!1;const t=u3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Wd(t),!0):!1},{section:"pansophie"}))}const Yoe={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:zoe,stop:Voe,begin:sx,passer:Joe,reussir:Woe},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Xoe=-Math.SQRT1_2,Koe=-Math.SQRT1_2,w0=Ae.vitesse*Ae.duree+1;function Zoe(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<w0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=w0){g=w0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(w0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*w+c*C;a-=2*E*w,c-=2*E*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function DT(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Zoe(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function ere(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function BT(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function RT(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function FT(e,t){const n=BT(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of RT(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>w0)continue;const l=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function tre(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of FT(e,t)){for(let m=0;m<r;m++)c[m]=ere(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*Xoe+y.uy*Koe;if(x*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function nre(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of FT(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function ore(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function rre(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ae.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,E,k,P)=>{h[w]=C-t/2,p[w]=E-t/2,m[w]=k,g[w]=P},b=(w,C,E,k)=>y(w,C+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(w,s+C,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+C/s):E===2?y(w,o,s+C,-1,0):E===3?b(w,o-s,r-s,C/s):E===4?y(w,o-s-C,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+C/s):E===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,E)=>w<s?-c*(s-w)/s:w>C-s?E+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,E=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(E,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-E,r,a);return(Math.round(k/l*f)%f+f)%f}}}const e0=1e3/240;function sre(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/e0),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of RT(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const E=w.amp0*Math.pow(Ae.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const T of P.bords){const S=k+T.s/Ae.vitesse;if(S>=Ae.duree)break;const R=Math.round(S/e0)*o,F=t.indice(T),I=E*BT(S)*Math.pow(a,T.b);for(let $=-l;$<=l;$++){const B=R+(F+$+o)%o;i[B]=i[B]+I*f[$+l]}}}const d=e0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let T=0;T<o;T++){const S=y[T],R=(y[(T+o-1)%o]-2*S+y[(T+1)%o])/(r*r);b[T]=(2*S-g[T]*(1-m)+d*d*(h*R-p*p*S))/(1+m)+i[(w-1)*o+T]*d}const C=Math.min(1,Math.max(0,(Ae.duree-w*e0)/n.fin)),E=C*C*(3-2*C),k=w%2===0;for(let T=0;T<o;T++){const S=b[T]*E;Math.abs(S)>A&&(A=Math.abs(S)),k&&(x[w/2*o+T]=S)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:e0*2,lignes:M,table:x}}function ire(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let K0=0,a1=!1;function $T(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function f3(){a1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function IT(){K0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(K0),K0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),f3()}function qT(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Eh=null;function _T(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Eh?.cle===i)return Eh;const a=rre(e,r,s);return Eh={cle:i,contour:a,ondulation:sre(n??DT(e),a)},Eh}function are(){if($T())return;const e=qT();e&&_T(e.scene,e.cadre)}function cre(){if(IT(),$T())return!1;const e=qT();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=DT(e.scene),{contour:p,ondulation:m}=_T(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),a1=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let F=0;F<p.n;F++){const I=g[F],$=p.x[F]+p.nx[F]*I,B=p.y[F]+p.ny[F]*I;F===0?d.moveTo($,B):d.lineTo($,B)}d.closePath()},P=new Map,T=(F,I,$,B,O,U,J)=>{if($<.004)return;const V=Math.min(1,Math.round($*48)/48);if(V<=0)return;const H=`${F?1:0}|${I.toFixed(2)}|${V}`;let ne=P.get(H);ne||(ne={papier:F,w:I,a:V,pts:[]},P.set(H,ne)),ne.pts.push(B,O,U,J)},S=performance.now(),R=()=>{const F=performance.now()-S;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),F>=Ae.duree){K0=0,n.classList.remove("sur-echo"),f3();return}d.setTransform(E,0,0,E,l*E,f*E),d.save(),a1&&(ire(m,F,g),k(),d.clip()),P.clear(),tre(h,F,T),d.lineCap="butt",d.lineJoin="round";for(const H of P.values()){d.strokeStyle=H.papier?An(C,H.a):An(b,H.a),d.lineWidth=H.w,d.beginPath();const ne=H.pts;let ce=NaN,G=NaN;for(let N=0;N<ne.length;N+=4)(ne[N]!==ce||ne[N+1]!==G)&&d.moveTo(ne[N],ne[N+1]),ce=ne[N+2],G=ne[N+3],d.lineTo(ce,G);d.stroke()}d.restore(),a1&&(k(),d.strokeStyle=An(A,1),d.lineWidth=w,d.stroke());const I=n.getBoundingClientRect(),$=I.width/s.width||1,B=(I.left+I.width/2-r.left)*c-l,O=(I.top+I.height/2-r.top)*c-f,U=(I.width-M*$)/2*c,J=nre(h,F),V=Ae.contour;d.beginPath();for(let H=0;H<=V;H++){const ne=-Math.PI+2*Math.PI*H/V,ce=U-ore(J,ne)*$;H===0?d.moveTo(B+ce*Math.cos(ne),O+ce*Math.sin(ne)):d.lineTo(B+ce*Math.cos(ne),O+ce*Math.sin(ne))}d.closePath(),d.strokeStyle=An(b,1),d.lineWidth=M*$*c,d.stroke(),K0=requestAnimationFrame(R)};return R(),!0}const lre=[[2e3,3200],[3400,5e3],[5200,6800]],C6=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Np="A",Rs=0,Ir="idle";function Nr(e){Ir=e,L("pstage").dataset.phase=e}let k6=0,au=3,xs=0,Gt=!1,A0=1,ua=0,c1=0,lc=[],ix=[];const Qp=new Set;function d3(e,t){const n=setTimeout(()=>{Qp.delete(n),e()},t);Qp.add(n)}let l1=null;function OT(e,t){h3(),l1=setInterval(e,t)}function h3(){l1!==null&&(clearInterval(l1),l1=null)}function js(){for(const e of Qp)clearTimeout(e);Qp.clear(),h3()}function ure(){if(Gt){const e=C6[X.level-1]??C6[0],t=ix[Math.min(ix.length-1,xs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return xs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:xs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function fre(){const e=D("pRemain");if(!e)return;if(!Gt){e.style.display="none",e.textContent="";return}const t=fc(lc);e.textContent=dc(t),e.style.display="",X.showDiamonds(t)}function p3(){L("pHudRounds").textContent=String(xs);const e=D("pHudRoundsWrap");e&&(e.style.display=Gt?"none":""),_s("pLives",au,Gt?Nt:3),fre()}function UT(){cre()||Ga(L("pwave"),"go")}function dre(){Ga(L("psquare"),"pulse")}function Tl(e){return(e/1e3).toFixed(2).replace(".",",")}function m3(){js(),Nr("countdown");const e=ure();Np=e.blind?"B":"A",A0=e.mul,ua=e.tol,Rs=e.lo+Math.floor(qe()*(e.hi-e.lo+1)),L("pstart").style.display="none",L("pHud").style.display="",L("presult").classList.remove("show"),L("pstage").classList.add("show"),L("psquare").classList.remove("pulse"),L("pinstr").textContent=Gt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;L("pnum").textContent=String(t),OT(()=>{t--,t>=1?(L("pnum").textContent=String(t),are()):(h3(),hre())},Gt?1e3:760)}function hre(){Nr("target"),L("pinstr").textContent="",L("psquare").classList.remove("pulse"),L("pnum").textContent=Np==="A"?Tl(0):"",UT();const e=Date.now();Np==="A"&&OT(()=>{const t=Date.now()-e;t<Rs&&(L("pnum").textContent=Tl(t))},40),d3(pre,Rs)}function pre(){js(),Nr("wait"),Np==="A"&&(L("pnum").textContent=Tl(Rs)),dre(),d3(()=>{L("pnum").textContent="",Nr("ready")},600)}function L6(){if(Ir==="ready")Nr("running"),L("pnum").textContent="",UT(),k6=Date.now();else if(Ir==="running")Nr("result"),g3(Date.now()-k6);else return!1;return!0}function mre(e,t){const n=L("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function gre(e,t,n,o){const r=L("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Tl(Rs)} s · toi ${Tl(n)} s · écart ${i}${Tl(Math.abs(o))} s${a}`,r.append(s,c)}function g3(e){js();const t=e-Rs,n=Math.abs(t)/Rs;let o,r="";if(ua>0){const i=Math.abs(t);i<=ua*.2?(o="Parfait",r="good"):i<=ua*.4?(o="Excellent",r="good"):i<=ua*.7?o="Bien":i<=ua?o="Presque":o="Loin"}else n<=.04*A0?(o="Parfait",r="good"):n<=.08*A0?(o="Excellent",r="good"):n<=.15*A0?o="Bien":n<=.25*A0?o="Presque":o="Loin";xs++;const s=o!=="Loin";if(X.signaler(s?"manche-gagnee":"manche-ratee"),s&&At.mesurer("parfait",Math.abs(t)),s?(c1++,vc({scoreEl:L("pHudRounds"),scoreValue:xs,host:L("pHud"),combo:Gt?0:c1,anchor:L("psquare"),perfect:o==="Parfait",tone:"good"})):(c1=0,au--,xc(L("pHud"))),Gt&&lc.push(s),p3(),Gt){const i=ua*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));mre(s,a)}else gre(o,r,e,t);if(L("pstage").classList.remove("show"),L("presult").classList.add("show"),L("pinstr").textContent="",Gt){d3(()=>{Ms(lc)?NT():m3()},Ps);return}L("pnextBtn").textContent=au<=0?"Voir le score":"Suivant"}function NT(){js(),f3(),Gt||L("presult").classList.remove("show");const e=Gt&&xu(lc);gc("pOver",e),Gt?(X.report(e),L("pOverScore").textContent=`${lc.filter(Boolean).length} / ${Yi}`):L("pOverScore").textContent=`${xs} instants saisis`,L("pOver").classList.add("show")}function yre(){js(),Nr("idle"),au=3,xs=0,lc=[],p3(),L("pHud").style.display="none",L("pOver").classList.remove("show"),L("pstart").style.display="",L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pnum").textContent="",L("pinstr").textContent="",L("psquare").classList.remove("pulse")}function bre(){js(),IT(),Nr("idle"),L("pstage").classList.remove("show"),L("presult").classList.remove("show"),L("pOver").classList.remove("show"),L("pHud").style.display="none",L("pstart").style.display="",L("pnum").textContent="",L("pinstr").textContent="",L("parfait").classList.remove("pdefi")}function ax(){Gt=X.active,lc=[],au=Gt?Nt:3,xs=0,c1=0,ix=Xt(lre),L("parfait").classList.toggle("pdefi",Gt),p3(),m3()}let E6=!1;function xre(){E6||(E6=!0,L("pgoBtn").addEventListener("click",ax),L("pnextBtn").addEventListener("click",()=>{au<=0?NT():m3()}),Mc("pOverAgain",()=>{L("pOver").classList.remove("show"),ax()}),sr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||L6()&&e.preventDefault()}),dr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Ir!=="ready"&&Ir!=="running"?!1:(e.preventDefault(),L6(),!0),{section:"parfait",allowWhileTyping:!0}),$x(()=>{Ir!=="idle"&&js()}))}function vre(){!Gt||Ir==="idle"||Ir==="result"||(js(),Nr("result"),g3(Rs*3))}function Mre(){!Gt||Ir==="idle"||Ir==="result"||(js(),Nr("result"),g3(Rs))}const wre={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:yre,stop:bre,begin:ax,passer:vre,reussir:Mre},Are=.995,cx=e=>parseFloat(e)||0;function jp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){jp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&jp(n,t))}return t}function Cre(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+cx(t.borderTopWidth),{bas:o}=jp(e,{haut:1/0,bas:n});return o>n?o-n+cx(t.paddingBottom):0}function kre(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?cx(getComputedStyle(n).paddingBottom):0)}function Lre(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=jp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Ere(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=kre(e),o=Cre(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Are)return;const s=Math.round(Lre(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let S6=!1;function Sre(){if(S6)return;S6=!0;const e=ao(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Ere(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||nZ(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const In={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},aa=1/240,P6=.25,Pre=12;class QT{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=In.longueur*o/In.segments;this.reprendre(Array.from({length:In.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>P6&&(this.t=t-P6);this.t+aa<=t;)this.t+=aa,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=In.segments,i=In.longueur*n/s,a=Math.max(0,1-In.air*aa),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?In.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*aa*aa,f.y+=h+In.poids*n*aa*aa}for(let l=0;l<Pre;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Ws=e=>Math.round(e*100)/100;function jT(e){if(e.length<2)return"";const t=e;let n=`M${Ws(t[0].x)} ${Ws(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Ws(t[r].x)} ${Ws(t[r].y)} ${Ws(s.x)} ${Ws(s.y)}`}const o=t[t.length-1];return`${n}L${Ws(o.x)} ${Ws(o.y)}`}function Tre(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=In.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(jT(t))),e.beginPath(),e.arc(r.x,r.y,In.epais*In.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const ll={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},u1={tenu:0,souplesse:.5,suit:1.4},C0=[12,18.5],Dre=12-2.6,yo={trait:1,tranche:.7,ecrit:.6},Gp=new WeakSet,lx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Gp.add(n),n},Sh=([e,t])=>[24-e,t],y3=e=>{const t=[Sh(e[0]),Sh(e[1]),Sh(e[2]),Sh(e[3])];return Gp.has(e)&&Gp.add(t),t},Bre=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],T6=[Bre,lx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],lx([12,20.8],[12,16.2])],D6=[lx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],zp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],B6=[y3(zp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],Rre=[[12,20.8],[12,22.4]],Fre=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],GT=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},$re=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},zT=e=>e*e*(3-2*e),R6=e=>Math.max(0,Math.min(1,e));function Lg(e,t){const n=[];for(const o of e){const r=Gp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(GT(o,s/r))}return t&&n.pop(),n}function VT(e){const t=R6(Math.abs(e-C0[0])/Dre);return zT(R6((t-u1.tenu)/(1-u1.tenu)))**u1.souplesse}function JT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-C0[0],s=t-C0[1],i=Math.cos(o),a=Math.sin(o);return[C0[0]+r*i-s*a,C0[1]+r*a+s*i]}const Eg=(e,t)=>JT(e,t*VT(e[0]));function Ire(){const e=zp[0],t=e[3],n=$re(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+ll.descente];return[r,[r[0],r[1]+ll.galbeCol],[t[0]+n[0]/o*ll.galbeEcrit,t[1]+n[1]/o*ll.galbeEcrit],t]}const WT=Ire(),qre=y3(WT);function F6(e,t){const n=t*VT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(JT(GT(e,s),n*s**u1.suit))}return o}function HT(e,t){const n=(c,l,f=!1)=>({pts:Lg(c,f).map(d=>Eg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Lg(c.map(y3),f).map(d=>Eg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Lg([c],!1).map(f=>Eg(f,-t)),k:l,ferme:!1}),s=[n(T6,yo.trait,!0),o(T6,yo.trait,!0),...D6.map(c=>n([c],yo.tranche)),...D6.map(c=>o([c],yo.tranche)),...zp.slice(1).map(c=>n([c],yo.ecrit)),...B6.slice(1).map(c=>r(c,yo.ecrit))],i=F6(WT,e),a=F6(qre,-t);return{pages:s,ecrits:[n([zp[0]],yo.ecrit),r(B6[0],yo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function YT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*zT(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const $6=e=>Math.round(e*1e3)/1e3;function us(e,t=!1){return"M"+e.map(n=>`${$6(n[0])} ${$6(n[1])}`).join("L")+(t?"Z":"")}const ts={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},I6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],q6=1.5*24/ts.taille,_6=[12,22.4],_re=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Ore=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function O6(e,t=!1){const n={dy:0,aile:0,reflets:I6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/ts.soufflePeriode)*Ore(0,.8,e);n.dy=-3*o,n.aile=ts.pages*o;const r=e-ts.premierReflet;if(r>=0){const s=r%ts.periode;I6.forEach((i,a)=>{const c=(s-a*ts.refletEcart)/ts.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+_re(c)*(i.a-i.de),long:ts.refletLong*i.l})})}return n}let ux=!1,U6=0,Ph=!1;const Th=new QT;let f1=null;function Ure(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/ts.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Nre(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let N6=0;function Nre(e,t){if(t===N6)return;N6=t;const n=HT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",us(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",us(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",us(YT(i,q6,q6*yo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",us(n.gomme,!0))}function Qre(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:_6[0]+a.x*o,y:_6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",jT(r)),s?.setAttribute("stroke-width",String(In.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(In.epais*In.noeud*o))}function jre(e){f1=e}function Gre(e,t){if(e&&!ux&&(U6=t,Ph=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,f1&&!Ph?Th.reprendre(f1,{x:0,y:0},0):Th.pendre({x:0,y:0},0),f1=null),ux=e,!e)return;const n=(t-U6)/1e3;Ure(O6(n,Ph)),Ph||Th.avancer(n,o=>({x:0,y:O6(o).dy})),Qre(Th.points())}function zre(){ux=!1}const or={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},XT="http://www.w3.org/2000/svg",Vre="retour",t0="RETOUR",uc=11,Q6=1.3,Jre=.2*11,Wre=[3.7,13,22.1,32.1,42.5,52.5],Hre=56.2,KT=e=>e*e*(3-2*e),j6=e=>1-(1-e)**3,ul=e=>Math.max(0,Math.min(1,e)),fx=e=>e*Math.PI/180;function Yre(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Xre(){return Math.min(or.largeur,or.largeur*(1-Math.cos(fx(or.ouverture))))}function G6(e,t){const n=or,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=uc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Xre(),vy:a+n.fuiteY*n.hauteur}}function Kre(e,t){const n=or,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:uc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:uc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Zre(e,t,n,o){const r=or;if(o<0)return{x:e.lettres[t],y:uc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=ul((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-KT(ul((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function k0(e){return{angle:or.ouverture,lettres:e.lettres.map(t=>({x:t,y:uc,sx:1,sy:1,opacite:1,dedans:!1}))}}function ZT(e){return Math.max(...e.map((t,n)=>n*or.decalage+t.duree))}function ese(e){const t=or;return ZT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function tse(e,t,n){const o=or,r=ZT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return k0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Zre(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:uc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-ul((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*ul((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=ul((n-a)/o.reouverture);return{angle:o.ouverture*j6(l),lettres:e.lettres.map(f=>({x:f,y:uc-o.revient*(1-j6(l)),sx:1,sy:1,opacite:KT(ul(l*1.4-.25)),dedans:!1}))}}function Fo(e,t){const n=document.createElementNS(XT,e);return n.setAttribute("class",t),n}function Hs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const nse=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function ose(e){const t=or;ae(e),e.setAttribute("aria-label",Vre);const n=document.createElementNS(XT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Fo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Fo("rect","");o.append(s);const i=Fo("rect","porte-embrasure"),a=Fo("g","porte-lettres"),c=Fo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...t0].map(P=>{const T=Fo("text","porte-lettre");return T.textContent=P,T}),f=Fo("path","porte-trait"),d=Fo("path","porte-trait"),h=Fo("circle","porte-poignee"),p=Fo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Wre,g=Hre;function y(){const P=Fo("text","porte-lettre porte-mesure");n.append(P);const T=R=>(P.textContent=R,P.getComputedTextLength?.()??0),S=T(t0);if(S>0){const R=Number.parseFloat(getComputedStyle(P).letterSpacing),F=Number.isFinite(R)?R:Jre;g=S-F,m=[...t0].map((I,$)=>T(t0.slice(0,$))+(T(t0[$])-F)/2)}P.remove()}let b=G6(g,m),M=[],x=0;function A(){b=G6(g,m),M=b.lettres.map((S,R)=>Kre(b,R)),x=ese(M);const P=t.perspective*t.largeur*Math.sin(fx(t.ouverture)),T=b.yB+P+t.trait;Hs(n,{viewBox:`0 0 ${b.large} ${T}`,width:b.large*Q6,height:T*Q6})}function w(P){const{x0:T,xR:S,yT:R,yB:F}=b,I=fx(P.angle),$=S-t.largeur*Math.cos(I),B=t.perspective*t.largeur*Math.sin(I),O=Math.max(0,Math.min($,S)-T);Hs(i,{x:T,y:R,width:O,height:t.hauteur}),Hs(s,{x:T-30,y:R-3,width:O+30,height:t.hauteur+6}),Hs(d,{d:`M${S} ${R}L${S} ${F}L${$} ${F+B}L${$} ${R-B}Z`}),Hs(f,{d:Yre(T,S,$,R,F)});const U=Math.abs(S-$)/t.largeur,J=.2,V=$+(S-$)*J,H=R-B*(1-J),ne=H+(F+B*(1-J)-H)*t.poigneeY,ce=U>=.2;Hs(h,{cx:V,cy:ne,r:t.poigneeEpais*.75,opacity:ce?1:0}),Hs(p,{x1:V,y1:ne,x2:V+(Math.sign(S-$)||1)*t.poignee*U,y2:ne,"stroke-width":t.poigneeEpais,opacity:ce?1:0}),l.forEach((G,N)=>{const Y=P.lettres[N],ee=Y.dedans?c:a;G.parentNode!==ee&&ee.append(G),Hs(G,{transform:`translate(${Y.x} ${Y.y}) scale(${Y.sx} ${Y.sy})`,opacity:Y.opacite})})}let C=0,E=!1;const k=Xi({step(){C+=1},draw(){const P=C*1e3/co-t.premier,T=P<0?-1:P%t.periode,S=T<0||T>=x;S&&E||(E=S,w(S?k0(b):tse(b,M,T)))}});return A(),w(k0(b)),{demarrer(){y(),A(),w(k0(b)),C=0,E=!0,!nse()&&!k.running&&k.start()},arreter(){k.stop(),w(k0(b))}}}const Vp="http://www.w3.org/2000/svg",Wf=" ",vs={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},rse={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},L0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ri=!1,Hf=null,cu="pixele",oi=null,Ta="",b3=null,eD=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function n0(e,t,n){const o=document.createElementNS(Vp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Qn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Wi=(e,t,n)=>`${Qn(e)} ${e>1?n:t}`;function Jp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const sse=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function ise(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const ase=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function cse(){const e=ue("div","carnet-vol"),t={duree:S0(o7),score:S0("zephyr"),distance:S0(n7)},n=At.dernierVol;for(const[o,r]of sse){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?ise(a,s):o==="distance"?a.append(Qn(s),ue("small","","m")):a.textContent=Qn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?ase(c):o==="distance"?`${Qn(c)} m`:Qn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${Wf}: ${p}`)),i.append(f)}e.append(i)}return e}function lse(){const{n:e,nuls:t}=At.vols;if(e===0)return null;const n=`sur${Wf}${Qn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Qn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function tD(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ta&&(Ta="",Wp()),x3(e),L("carnetFermer").focus({preventScroll:!0})}),o}function nD(){const e=new Map(br.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:At.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function use(e){if(e==="pixele"){const t=nD().titres.length;return["films",t>0?Wi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=At.reconnus("carte").length;return["pays",t>0?Wi(t,"pays","pays"):"pays"]}return null}const fse=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function dse(){const e=ue("div","carnet-liste");for(const t of Rl){const n=At.niveaux(t),o=ue("div",t===cu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",yb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===cu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${yb[t]}, ${Wi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=use(t);a&&i.append(tD(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",fse(l)));o.append(i,c),o.addEventListener("click",()=>mse(t)),e.append(o)}return e}function hse(e,t){const{haut:n,rayon:o,bord:r}=L0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*L0.pas],c=document.createElementNS(Vp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(n0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(n0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/L0.grains-.1}`}));else{const m=l.gagnes>0;c.append(n0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(n0("circle","carnet-coeur",{cx:d,cy:h,r:L0.coeur}))}const p=n0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function oD(){const e=D("carnetMontee");e&&(ae(e),e.append(hse(At.niveaux(cu),e.clientWidth||L0.largeur)))}const o0=e=>`moy. ${Qn(e/1e3,1)}${Wf}s`,pse={pixele:o0,memoire:o0,carte:o0,compte:o0,pansophie:o0,code:e=>`${Qn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Wf}${Qn(e/1e3,2)}${Wf}s`};function rD(){const e=L("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of At.niveaux(cu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Wi(o.joues,"joué","joués")),ue("span","",Wi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",pse[cu](o.moyenne)))),n.append(r)}e.append(t,n),oD()}function mse(e){cu=e;for(const t of ao(".carnet-jeu",L(vs.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}rD()}function gse(){const e=L(vs.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=lse();n&&t.append(n),t.append(tD("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(cse(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(dse(),s),e.append(o,r),rD()}function yse(){const e=L(vs.films);ae(e);const{titres:t,annees:n}=nD();if(t.length===0){Jp(e,"Aucun titre",` reconnu sur ${Qn(br.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Jp(e,Wi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Qn(br.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function bse(e){const t=N7(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Vp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Vp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Wp(){const e=L(vs.pays);ae(e);const t=new Set(At.reconnus("carte")),n=oi?oi.filter(i=>t.has(i.fr)).length:t.size,o=oi?` sur ${Qn(oi.length)}`:"",r=n>0?Jp(e,Wi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Jp(e,"Aucun pays",` reconnu${o}`);if(Ta&&t.has(Ta)&&r.append(` · ${Ta}`),!oi)return;const s=ue("div","carnet-pays carnet-corps");for(const i of oi){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(bse(i)),a.addEventListener("click",()=>{Ta=i.fr;const c=e.scrollTop;Wp(),e.scrollTop=c}),s.append(a)}e.append(s)}function xse(){const e=L(vs.jour);ae(e);const t=ue("div","carnet-jour"),n=wi.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Qn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Wi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Hp(),wi.armer(),eD()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function x3(e,t=!0){const n=vs[e??"stats"],o=vs[Hf??"stats"],r=L(n);if(!(n===o&&r.classList.contains("ouverte"))){L("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(vs)){const i=L(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Hf=e,L("carnetTitre").textContent=rse[e??"stats"]}}function z6(){const e=Hf;e&&(x3(null),L(vs.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function vse(){return Ri}function v3(e){Gre(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Mse(){const e=D("carnet");Ri||!e||(Ri=!0,Ta="",gse(),yse(),Wp(),xse(),oi||U7().then(t=>{oi=t,Ri&&Wp()},()=>{}),x3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),b3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Hp(e=!1){if(!Ri)return;Ri=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),b3?.arreter(),zre(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function wse(e){eD=e;const t=L("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Mse()}),b3=ose(L("carnetFermer")),L("carnetFermer").addEventListener("click",()=>{Hf?z6():Hp(!0)}),window.addEventListener("resize",()=>{Ri&&oD()}),dr(n=>!Ri||n.key!=="Escape"?!1:(Hf?z6():Hp(!0),!0),{section:"home",priority:1})}const Dh={fenetre:450,appui:120,lent:400};function V6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Ase{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Dh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Dh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Dh.fenetre&&r.t<=t-Dh.appui);return o.length?V6(o):n.length?V6(n):null}}const d1=3e3,sD=1.2,dx=60,Ys=20,os=.75,Yf=42*os,iD=23*os;function Cse(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const kse=(()=>{const e=Cse(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<d1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Yf/os;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*os});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*os});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*os});else{const c=(25+e()*33)*os,l=(9+e()*9)*os;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Lse(e,t){return((e.x-t)%d1+d1)%d1-dx}function aD(e,t){const n=[];for(const o of kse){const r=Lse(o,e);r<-dx||r>t+dx||n.push({...o,x:r})}return n}function J6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function W6(e,t,n,o){for(const r of aD(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+iD;e.fillStyle=nt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Yf,i+c*a),e.lineTo(s+Yf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=W,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")J6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*os);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&J6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Ic=.5;class Ese{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ys)*Ic),l=Math.ceil((n+2*Ys)*Ic);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Ic,0,0,Ic,Ys*Ic,Ys*Ic),a.globalAlpha=1,a.clearRect(-Ys,-Ys,t+2*Ys,n+2*Ys),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),W6(a,n,t,o)):W6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Qe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},lu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,uu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Sse=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function cD(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const Co={descente:56,remontee:38,pose:40},Hd=(()=>{let e=0;const t={};for(const n of Object.keys(Co))t[n]=e,e+=Co[n];return t.fin=e,t})(),Pse=Hd.fin,H6=440,Y6=22,Tse=.82;function lD(e,t){const n=Hd,o=-t*Tse;if(e<n.remontee){const r=e/Co.descente;return H6+(o-H6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/Co.remontee;return o+(Y6-o)*uu(r)}if(e<n.fin){const r=(e-n.pose)/Co.pose;return Y6*(1-uu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Dse(e,t){const n=cD(),o=Hd;if(n.saut=lD(e,t),e<o.remontee){const r=e/Co.descente,s=Qe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/Co.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Qe(r),n.sy=.96+.04*Qe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/Co.pose,s=1-Qe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Bse(e,t){const n=Hd,o=[],r=lD(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Qe(e/Co.descente*1.6):1-Qe((e-n.remontee)/Co.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(Co.remontee+Co.pose);o.push([0,1/(1+Math.max(0,r)/70),Qe((s-.4)/.6)])}return o}const qc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Rse(e){const t=(e%400+400)%400;let n=0;for(;n+1<qc.length&&qc[n+1][0]<=t;)n++;const o=qc[(n+qc.length-1)%qc.length][1],[r,s]=qc[n],i=Qe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function X6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const hx=170,uD=300,h1=34;function Fse(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(X6(e%197),X6(e%431-14)),peur:0,regard:Rse(e),rieur:!1};if(t&&e>=hx){const r=(e-hx)%uD;if(r<10){const s=Qe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<h1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<h1+10){const s=Math.sin(Math.PI*(r-h1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Rn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},M3=Math.PI/2;function $se(e){return-M3*Sse((e-Rn.rotation)/Rn.rotationDuree)}const Ise=!1;function fD(e,t){return 0}function qse(e){const t=(n,o)=>({k:lu(n/Rn.flecheTrace),alpha:1-Qe((n-o)/14)});if(e>=Rn.fleche&&e<Rn.flecheFin+14)return t(e-Rn.fleche,Rn.flecheFin-Rn.fleche);if(e>=Rn.rappel){const n=(e-Rn.rappel)%Rn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function dD(e){return e===270||e===-90?1:-1}const fa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function hD(e,t=Math.random){const n=()=>({tours:Math.min(fa.toursMax,Math.floor(t()*(fa.toursMax+1)))+.25,duree:Math.round(fa.dureeMin+t()*(fa.dureeMax-fa.dureeMin))});return{oiseau:{...n(),tours:fa.oiseau},lettres:Array.from({length:e},n)}}function _se(e){return 1-(1-Math.max(0,Math.min(1,e)))**fa.freinage}function pD(e,t,n=.25){return t*n*4*M3*(1-_se(e))}const mD={ecart:5};function Ose(e){return Math.max(0,...e.lettres.map((t,n)=>n*mD.ecart+t.duree))}function Use(e,t,n,o){return pD((t-e*mD.ecart)/o.duree,n,o.tours)}const px=34;function Nse(e,t,n){return(e+t*M3)*(1-uu(n/px))}const Qse=34;function jse(e,t,n){if(!(n||!(t>=0&&t<Qse))){if(t<7){const o=lu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Yp=60;function Gse(e){return e===null||e<=0?1:1-2*Qe((e-10)/35)}function w3(e,t){return t.h>0?e.h/t.h:1}function zse(e,t,n,o){const r=w3(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of aD(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Yf):d.x;f.push({t:"gate",x:i(p),w:Yf/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+iD)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function Vse(e,t){return sD/w3(e,t)}function Jse(e,t,n){const o=w3(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Wse(e){return uu(e/Yp)}function Hse(e){return Qe((e-Yp*.4)/(Yp*.6))}const Rt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function gD(){const e=Rt.touche-Rt.entre,t=Rt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Rt.entre,plane:Rt.entre+e*.38,freine:Rt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const yD=(22.4-12)/24,fo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Sg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Bh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function K6(e){const t=Rt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Rt.ecart+n:e.oiseau.gauche-Rt.ecart-n,a={x:e.cible.x+8*Rt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Yse(e){return[[e.entre,Rt.battements],[e.plane-.06,Rt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Xse(e){return[[e.entre,Rt.ailes],[e.plane-.06,Rt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Rt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Kse(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const _c=1/240;class Zse{constructor(t){this.scene=t}horaire=gD();signature="";phases=[];parcours=[];longueurs=[];ficelle=new QT;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+yD*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Yse(n),r=Math.ceil((n.fin-n.entre)/_c)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*_c;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*fo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*_c,a+=2*Math.PI*Sg(o,g)*_c}const l=i[Math.round((n.touche-n.entre)/_c)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=K6(this.scene),d=[0];let h=Bh(f,0);for(let m=1;m<=400;m++){const g=Bh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/_c;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=K6(o),i=Rt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Bh(r,c);const d=Bh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Sg(Xse(n),t);t>n.freine+.08&&t<n.touche&&(p=Rt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Sg(Kse(n),t)+p*Math.sin(h);const g=i*26*fo(n.touche-.02,n.touche+.06,t)*(1-fo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*fo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-fo(n.freine-.1,n.freine+.1,t)),b+=-13*fo(n.freine-.06,n.freine+.2,t)*(1-fo(n.touche-.1,n.touche,t));const w=fo(n.plane-.05,n.plane+.15,t)*(1-fo(n.freine-.15,n.freine,t))*fo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Rt.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,T)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*T):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Rt.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const E=fo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),x=1+(x-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=fo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let Z6=null;function eie(){return typeof Path2D>"u"?null:(Z6??=Fre.map(e=>new Path2D(e)),Z6)}let Oc=null;function tie(e){return Oc??=document.createElement("canvas"),(Oc.width!==e.width||Oc.height!==e.height)&&(Oc.width=e.width,Oc.height=e.height),Oc.getContext("2d")}function nie(e,t,n,o,r){const s=eie();if(!s||t.fini)return;const i=tie(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+yD*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=HT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(us(A.pts,A.ferme)));i.lineWidth=c*yo.tranche,i.stroke(new Path2D(us(Rre))),i.globalCompositeOperation="destination-out";const x=new Path2D(us(M.gomme,!0));i.lineWidth=c+2*ll.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*yo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(us(A.pts)));for(const A of M.bords)e.fill(new Path2D(us(YT(A,c,c*yo.ecrit),!0)));e.translate(0,ll.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const xo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},oie='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',rie=44,bD=30,xD=34,vD=9;(xo.texte.length-1)*vD+bD+xD;function sie(e,t){return`${e.poids} ${t}px ${oie}`}function MD(e,t,n){e.font=sie(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function e8(e,t,n,o,r){const s=MD(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function t8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=MD(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*vD,p=Math.max(0,Math.min(1,h/rie)),m=Math.max(0,Math.min(1,(h-bD)/xD)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=W,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=W,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const fs=3,Xf=20,n8=Xf+Hd.remontee,fu=Xf+Pse,Pg=gD().fin*60,wD=fu-30,iie=12,aie=72,AD=60,cie=40,lie=90,Ge={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Fi=null,Qr=null,mx=null,CD=0,le=0,ve="repos",$e=!1,Xp=0;const Ut=1/0;let du=Ut,hu=Ut,fr=Ut,Z0=-1,Kp=0,kD=Math.random,ja=hD([...xo.texte].length,kD),Kf=0,Zp=0,Tg=null,rr=Ut,g2=Ut,Yd=Ut,Xd=Ut,em=Ut,y2=!1,tm=null,Xn=null,$i=null,ko=null,Jo={x:0,y:0},Zf=!1,ed=!1,Zn=null,ef=!1,Lo=!1,A3=Ut,b2=0,p1=1,gx=0,tf=null,td=!1,Ii=null,nd=!1;function Fs(){return typeof matchMedia=="function"&&matchMedia(fd).matches}function uie(){if(!Lo)return null;if(Ii)return Ii.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const fie=56;function Ln(){const e=Qr?.width??0,t=Qr?.height??0,n=t>e,o=t/2,r=uie();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+fie:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function LD(e){return e.h/2-11*fs-(e.port?56:22)}function ED(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Qr||!t)return null;const n=Qr.ctx,o=xo.taille*e.titreEch,r=e8(n,e.cx,xo,o,0),s=e8(n,e.cx,xo,o,[...xo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*fs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function o8(e,t){if(!$e&&e<Xf)return null;let n=t.cx,o=t.cy,r=fs,s;$e?s=cD():e<fu?s=Dse(e-Xf,LD(t)):s=Fse(e-fu,ve==="repos"),n+=s.dx,$e||jse(s,e-du,Fs());let i=0;if(e>=hu&&e<fr){const h=e-hu;i=fD();const p=(h-Rn.rotation)/Rn.rotationDuree;!$e&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-fr;if(a>=0&&!$e&&Ise){i=Nse(Kp,Z0,a);const h=Math.abs(Kp+Z0*(Math.PI/2));if(h>.1&&a<px){const p=a/px;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Qe(p*1.4)))}}else if(a>=0&&!$e&&a<ja.oiseau.duree){const h=a/ja.oiseau.duree;i=pD(h,Z0,ja.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Qe((h-.75)/.25))}ve==="calibre"&&e>=rr&&(n+=Jo.x,o+=Jo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Jo.x,Jo.y)/12)));const c=e-Yd;!$e&&c>=0&&c<AD&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-Xd;if(f>=0&&Xn)if(f<Ge.elan){const h=Qe(f/Ge.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ge.elan)/(Ge.pose-Ge.elan)),p=uu(h);n=Xn.de.x+(Xn.vers.x-Xn.de.x)*p,o=Xn.de.y+(Xn.vers.y-Xn.de.y)*p,r=fs+(1-fs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Qe(h*2)}let d=o+s.dy*(r/fs)-s.saut*(r/fs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function die(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=W,gm(e,t.o.queue),e.fill(),t.o.rieur?AF(e):hd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function hie(e,t,n){if(t.ombre<=0)return;const o=le-Xf;if(!$e&&o>=0&&le<fu){for(const[i,a,c]of Bse(o,LD(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=W,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/fs),3.6*s*(t.s/fs),0,0,7),e.fill(),e.restore()}function pie(){const e=[],t=Math.min(du,le);for(let n=fu+hx+h1;n<t;n+=uD)e.push([n,.45]);return Fs()||e.push([du+24,.35]),e}function mie(e,t){const n=t.base+11*t.s+3;for(const[o,r]of pie()){const s=le-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=nt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*lu(i)*(.6+l*.3)),n-2-6*lu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function gie(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function yie(e,t){if(le<hu)return;const n=(1-Kf)*(1-Math.min(1,Math.max(0,le-fr)/10));if(n<=0)return;const o=le-hu,r=$e?-Math.PI/2:$se(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=W,e.lineWidth=1,e.lineCap="round";const a=$e?1:Math.min(1,o/Rn.trace);if(e.setLineDash([a*640,9999]),gie(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*($e?1:Qe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),le>=fr)return;const c=$e?{k:1,alpha:1}:qse(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=W,e.fillStyle=W,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Qe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function bie(e,t){if(ve==="calibre"&&le>=rr){const r=le-rr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=W,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*lu(a),0,7),e.stroke(),e.restore()}return}const o=le-Yd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Qe(r),e.strokeStyle=W,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*lu(r),0,7),e.stroke(),e.restore()}}function xie(e,t){const n=Xn?.cadre;if(!n)return;const o=Qe(t/.5),r=Qe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=W,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let fl=0,r8=-1;function SD(e){Math.abs(e-r8)<.004||(r8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function s8(e,t,n){fl=1-(1-fl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function C3(){if(!Qr)return;const e=Qr.ctx,t=Ln();e.clearRect(0,0,t.w,t.h),fl=0;const n=le-Xd;let o=n>=0?1-Qe((n-Ge.voile[0])/(Ge.voile[1]-Ge.voile[0])):1;if(Lo){o=Math.min(o,1-Qe((le-g2)/lie));const i=1-Qe((le-A3)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,fl=1-(1-fl)*(1-i*o),e.fillStyle=He,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&s8(e,t,o),mx?.cacher()}else{const i=$e?1:Qe(le/50);td=t.port&&Fs(),mx?.dessiner(t.w,t.h,b2,i*.85,o,td?"couche":"droit"),o>0&&s8(e,t,o)}n>=0&&!Lo&&xie(e,(n-Ge.cadre[0])/(Ge.cadre[1]-Ge.cadre[0]));const r=Zn&&n<0?Zn.etat(le/60):null;if($e||le>=n8){const i=xo.taille*t.titreEch;if(n<Ge.titre[0]||!Xn?.titre)n<Ge.titre[0]&&t8(e,t.cx,t.titreY,xo,i,$e?1/0:le-n8,ef?0:1,vie());else{const a=uu((n-Ge.titre[0])/(Ge.titre[1]-Ge.titre[0])),c=Xn.titre,l={...xo,esp:xo.esp+(c.esp-xo.esp)*a};t8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,ef?0:1-Qe((a-.7)/.3))}}const s=o8(le,t);if(s&&Zf===!1){if(hie(e,s,t),n<0&&mie(e,s),yie(e,t),bie(e,t),n>=Ge.elan&&n<Ge.pose+12){e.save(),e.fillStyle=nt;for(let i=1;i<=5;i++){const a=o8(le-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Qe((n-Ge.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}die(e,s)}r&&Zn&&!r.fini&&!ef&&(Tre(e,Zn.ficelle.points(),Zn.scene.taille/48,W),nie(e,r,Zn.scene.taille,1.5,W)),SD(fl)}function vie(){const e=le-fr;if(!($e||!(e>=0)||e>Ose(ja)))return t=>Use(t,e,Z0,ja.lettres[t])}let yx="";function PD(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&le>=rr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!$e&&le-rr<cie);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===yx)return;yx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Mie(){if(Ln().port&&Fs()){TD();return}DD()}function TD(){ve="tourne",hu=le,g2=Ut,fr=Ut,Kf=Zp=0,Tg=null,tf=null,ko?.(),ko=y2?yP(e=>{if(ve!=="tourne")return;Tg??=e.roll,tf=e.roll-Tg;const t=Math.abs(tf);Zp=Math.max(0,Math.min(1,(t-12)/30))}):null}function DD(){if(!y2||nd){vx(a8());return}ve="calibre",rr=le+a8(),g2=rr,$i=new Ase,em=Ut,ko?.(),ko=yP((e,t)=>{ve!=="calibre"||!$i||le<rr||($i.ajouter(e,t),em=le)})}function BD(e){if(!Fi||!Qr||ve==="depart"||ve==="parti")return;const t=!$e&&Fs()&&!e.port;if(t&&!Lo){const n=td;td=!1;const o=dD(_D());Fi.ouvrirApercu(n?(r,s)=>wie(e,o,r,s):void 0),Lo=!0,A3=n?-Ut:le,D("taw")?.classList.add("apercu","entree-titre"),FD()}else!t&&Lo&&(x2(),D("taw")?.classList.remove("apercu","entree-titre"),Fi.fermerApercu(),Lo=!1)}function i8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function wie(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=i8("#tawCanvas",s,i),l=i8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Ii={t:le,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:zse(b2,a,f,t),allure:Vse(a,f)}}const k3=()=>document.querySelector("#taw .g-cadre"),RD=()=>document.querySelector("#taw .g-bande");function FD(){if(!Ii)return;const e=le-Ii.t,t=k3(),n=RD();if(e>=Yp||!t){x2();return}const{canevas:o,ecran:r,origine:s}=Ii,i=Wse(e),a=Jse(i,r,o),c=Hse(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function x2(){Ii=null,D("taw")?.classList.remove("liaison");const e=k3();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=RD();t&&(t.style.opacity="")}function Aie(e){const t=k3();if(!Ii||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Cie(){const e=Math.max(0,le-gx);if(gx=le,$e)return;const t=ve==="tourne"&&y2?Gse(tf):1;p1+=(t-p1)*.3,b2+=sD*p1*e}let bx=!1;function $D(e){const t=bx&&!e.port;bx=e.port,!(!t||!Fs())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&ID()}function ID(){Kp=ve==="tourne"?fD():0,fr=le,Z0=dD(_D()),ja=hD([...xo.texte].length,kD)}function a8(){return fr===Ut?0:Math.max(0,fr+ja.oiseau.duree+iie-le)}function qD(e){ef=Fs()&&!e.port&&ve!=="repos"&&ve!=="demande"}function xx(){Cie(),$D(Ln()),BD(Ln()),FD(),ed&&ve==="repos"&&le>=wD&&nm();const e=Ln();if(ve==="demande")tm!==null&&($e||Fs()||le-du>=24)&&Mie();else if(ve==="tourne")Kf+=(Zp-Kf)*.3,e.port||(fr===Ut&&ID(),ko?.(),ko=null,DD());else if(ve==="calibre"&&$i){if(e.port&&Fs()){TD();return}const t=$i.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Jo={x:Jo.x+(n.x-Jo.x)*.3,y:Jo.y+(n.y-Jo.y)*.3},le-rr>aie&&em===Ut&&(ko?.(),ko=null,vx())}else if(ve==="note")le-Yd>=($e?20:AD)&&vx();else if(ve==="depart"){const t=le-Xd,n=D("taw");Lo&&t>=Ge.voile[0]&&n?.classList.remove("apercu"),t>=Ge.titreReel&&n?.classList.remove("entree-titre"),t>=Ge.bande&&n?.classList.remove("entree-bande"),t>=Ge.pose&&!Zf&&(Zf=!0,Lo?Jt.finApercu({garderTenue:nd}):Jt.envol()),t>=Ge.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ge.fin&&OD()}}function _D(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function kie(){if(ve!=="calibre"||!$i||le<rr)return;const e=$i.reference(performance.now());e&&$H(e),nd=!0,ko?.(),ko=null,ve="note",Yd=le,Jo={x:0,y:0}}function vx(e=0){if(!Fi)return;if(ve="depart",Xd=le+e,Lo){Jt.choisirDepart(Ge.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Xn=Aie(c8);return}if($e){Fi.ouvrirVol(nd),Jt.envol(),Zf=!0,OD();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Fi.ouvrirVol(nd),Xn=c8()}function c8(){const e=Ln(),t=Jt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function OD(){ve="parti",SD(0),x2(),Lo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Xp),ko?.(),ko=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Fi?.fermerAccueil()}function UD(e){if(ve==="parti"||(le=$e?le+1:(e-CD)/1e3*60,xx(),ve==="parti"))return;if(qD(Ln()),Zn&&le<Pg&&(Zn.scene=ED(Ln())??Zn.scene),Zn?.avancerFicelle(le/60),Zn&&le>=Pg){const n=Zn.relaisFicelle();n&&jre(n)}C3(),PD(Ln());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),v3(ve==="repos"&&!ed&&($e||le>=Math.max(fu,Pg))),Xp=requestAnimationFrame(UD)}function nm(){if(!(ve!=="repos"||vse())){if(v3(!1),!$e&&le<wD){ed=!0,dp();return}ed=!1,du=le,ve="demande",tm=null,dp().then(e=>{y2=e,tm=e,$e&&xx()}),$e&&xx()}}function Lie(){if(!Qr)return;Qr.measure(),bx=Ln().port,cancelAnimationFrame(Xp),$e=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,CD=performance.now(),le=0,ve="repos",du=hu=fr=rr=g2=Yd=Xd=Ut,Kf=Zp=0,Kp=0,ef=!1,em=Ut,tm=null,Xn=null,$i=null,Zf=!1,ed=!1,Lo=!1,A3=Ut,x2(),b2=0,p1=1,gx=0,tf=null,td=!1,D("taw")?.classList.remove("apercu"),Jo={x:0,y:0},yx="",D("accueilMot")?.classList.remove("on"),wi.quitter(),Hp();const e=$e?null:ED(Ln());Zn=e?new Zse(e):null,v3($e),C3(),Xp=requestAnimationFrame(UD)}function Eie(e){Fi=e,mx=new Ese(L("accueilFond")),Qr=Fx(L("accueilCanvas"),()=>{ve!=="parti"&&(BD(Ln()),qD(Ln()),$D(Ln()),C3(),PD(Ln()))}),L("home").addEventListener("click",nm),L("home").addEventListener("pointerdown",kie),dr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(nm(),!0),{section:"home"})}const Sie=new Set(["parfait"]),Pie=8e3;let pu=null,nf=0,ho=null;function ND(){return pu?D(pu.section):null}function QD(){return!!ND()?.querySelector(".g-over.show")}function Tie(){ho?.classList.remove("on")}function Die(){if(nf=0,!pu||QD())return;const e=ND()?.querySelector(".g-cadre");e&&(ho||(ho=document.createElement("button"),ho.type="button",ho.className="link g-passe",ho.textContent="Je passe",ho.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Bie()})),ho.parentElement!==e&&e.appendChild(ho),ho.offsetWidth,ho.classList.add("on"))}function Bie(){const e=pu;!e||QD()||e.passer()}function Rie(e){L3(),!Sie.has(e.key)&&(pu=e,nf=setTimeout(Die,Pie))}function L3(){nf&&clearTimeout(nf),nf=0,Tie(),ho?.remove(),pu=null}const om=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Fie(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=yt.vie[0]+(yt.vie[1]-yt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=yt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(yt.monte[0]+(yt.monte[1]-yt.monte[0])*a),M=yt.frein,x=yt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*yt.flotte*om(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const $ie=yt.effrite+yt.vie[1],Iie={cote:150,haut:140,bas:260};let m1=null;function Mx(){m1?.boucle.stop(),m1?.cv.remove(),m1=null}function qie(){return M1.map(e=>yv(e,1))}function _ie(e,t){return yt.effrite*om(e+(t-.5)*.25)}function Oie(e,t){const n=om(e/(t*yt.vert));return{vire:n*n*(3-2*n),installe:om(e/yt.installe)}}const Uie=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Nie(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Qie(e){if(Mx(),Nie())return!1;const t=gE(e,Iie);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let T=0;T<i.length;T++)m.push(a[T]*r+i[T]);const{morceaux:g}=u9(s,r,t.ch,m,{forme:"papier",petite:yt.petit*o,grande:yt.grand*o,long:yt.long},Math.random),y=d9(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const T of g)b=Math.max(b,Math.hypot(T.cx/o-h,(T.cy/o-p)*2));const M=f9(g),x=qie(),A=g.map((T,S)=>{const R=T.cx/o,F=T.cy/o,I=[0,0,0,0,0,0,0].map(()=>Math.random()),$=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:R,y:F,ox:h,oy:p,h:I},m:T,place:M.places[S]??{x:0,y:0},depart:_ie(Math.hypot(R-h,(F-p)*2)/b,Math.random()),teinte:$,papier:T.pixels.length>=o*o,parti:!1}}),w=ob(s,r,g,M),C=ob(s,r,g,M,T=>Uie(A[T]?.teinte??"#16160F"));if(!w||!C)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const T of A){const S=Fie(T.p,E-T.depart);if(!S)continue;const R=yt.vie[0]+(yt.vie[1]-yt.vie[0])*T.p.h[2],{vire:F,installe:I}=Oie(E-T.depart,R),$=T.m,B=$.x1-$.x0+1,O=$.y1-$.y0+1,U=B/o,J=O/o,V=$.x0/o-T.p.x,H=$.y0/o-T.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(S.x,S.y),n.rotate(S.rot*I),n.scale(1,1-(1-Math.max(.12,Math.abs(S.bascule)))*I),F<1&&(n.globalAlpha=S.alpha*(1-F),n.drawImage(w,T.place.x,T.place.y,B,O,V,H,U,J)),!(F<=0))if(T.papier){n.globalAlpha=S.alpha*F*(1-F),n.drawImage(C,T.place.x,T.place.y,B,O,V,H,U,J),n.globalAlpha=S.alpha*F,n.fillStyle=T.teinte;const ne=$.long?2:3,ce=$.long?4.5:3,G=U+(ne-U)*F,N=J+(ce-J)*F;n.fillRect(-G/2,-N/2,G,N)}else n.globalAlpha=S.alpha*F,n.drawImage(C,T.place.x,T.place.y,B,O,V,H,U,J)}n.globalAlpha=1},P=Xi({step(){E+=1e3/co;for(const T of A)T.parti||E<T.depart||(T.parti=!0,y.retirer(T.m));return E<$ie?!0:(Mx(),!1)},draw:k});return yE(t,"zconfettis"),k(),m1={boucle:P,cv:t.cv},P.start(),!0}const jie=420,l8=280,Gie=50,v2=380,E3=160,Uc=560,jD=180,GD=E3+20+v2,Dg=GD+jD,ri=E3+20+v2,wx=jie,zie=380,Bg=170,r0=1900,zD="rgba(22,22,15,0.08)",VD="var(--slow)",JD="var(--bouclier)",wc=new Map,Ax=new Map;let To=null,WD=null;function Vie(e,t){for(const n of e)wc.set(n.key,n);WD=t}function Cx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function S3(){D("defiBanner")?.classList.remove("on")}let li=null,mu=!1,of=null,si=null,P3="0%",rm="0%",kx=0;function Jie(){mu&&M2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),of=e.parentElement,!of))return;si=document.createElement("div"),si.dataset.zspacer="1",si.style.height=`${o.bottom-n.top}px`,si.style.width="100%",si.style.pointerEvents="none",of.insertBefore(si,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=zD};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),kx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";P3=a(s),rm=a(i),s&&(s.style.height="100%",s.style.background=VD),i&&(i.style.height="100%",i.style.background=JD,i.style.marginLeft="auto"),document.body.append(e,t),li=e,mu=!0,Jt.holdGauges(!0)}function M2(){if(mu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",P3],["tawWipeFill",rm]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??of;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}si?.remove()}D("zTimebar")?.remove(),Jt.holdGauges(!1),li=null,mu=!1,of=null,si=null}let vt=null,eo=null,E0=null,Dl=null;function Wie(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(w2(),vt=document.createElement("div"),vt.id="zHud",vt.style.left=`${o.left}px`,vt.style.top=`${o.top}px`,vt.style.width=`${o.width}px`,vt.style.height=`${o.height}px`,eo=t.cloneNode(!0),eo.removeAttribute("id"),eo.removeAttribute("aria-live"),eo.style.left=`${r.left+r.width/2-o.left}px`,E0=n.cloneNode(!0),E0.removeAttribute("id"),E0.style.left=`${s.left+s.width/2-o.left}px`,vt.append(eo,E0),document.body.appendChild(vt),document.body.classList.add("zhud"),Dl=e,e.style.visibility="hidden")}let T3=!1,rf=null;function Hie(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function od(){if(!T3||!vt||!eo)return;const e=parseFloat(vt.style.left)||0,t=parseFloat(vt.style.top)||0,n=e+(parseFloat(vt.style.width)||0)/2,o=eo.getBoundingClientRect().width,r=dt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Hie():0,a=s+i+o;eo.style.left=`${n+a/2-o/2-e}px`,r&&dt.placer(n-a/2+s/2,t)}function Yie(){if(D3(),!(!vt||!eo)){if(T3=!0,typeof ResizeObserver=="function"){rf=new ResizeObserver(()=>od()),rf.observe(eo);const e=dt.bloc();e&&rf.observe(e)}od()}}function D3(){rf?.disconnect(),rf=null,T3=!1}function Xie(){const e=Dl,t=vt;aae(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${Bg}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${Bg}ms ease`,t.style.opacity="0"),Dl=null,window.setTimeout(()=>{w2(),e&&(e.style.transition="",e.style.opacity="")},Bg)}function w2(){D3(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Dl&&(Dl.style.visibility=""),Dl=null,vt=null,eo=null,E0=null}function B3(){return To?wc.get(To)??null:null}function R3(){const e=B3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Lx(e){if(!li||!To||R3())return;const t=B3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(li.style.transition="top .30s cubic-bezier(.42,0,.18,1)",li.offsetWidth):li.style.transition="none",li.style.top=`${r.top}px`)}function Ex(e){if(!vt||!To||R3())return;const t=B3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(vt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",vt.offsetWidth):vt.style.transition="none",vt.style.top=`${o.top}px`,od())}function u8(){Lx(!1),Ex(!1)}function f8(e){return e.filter(t=>t==="plein").length}function d8(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Kie(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Zie(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const eae={diamonds(e){if(!eo)return;const t=eo;if(t.classList.contains("dia")){const n=f8(Kie(t));d8(t,e),f8(e)>n&&Zie(t),od();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),d8(t,e),t.style.opacity="1",od()},170)},entame(e){dt.entamer(e)},time(e){const t=li?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||X.miseGardee)&&dt.acquire(),bae()}};function tae(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function nae(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function oae(){const e=Jt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Jt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Uc}ms ${s}`,`top ${Uc}ms ${s}`,`font-size ${Uc}ms ${s}`,`letter-spacing ${Uc}ms ${s}`,`text-indent ${Uc}ms ${s}`,`font-weight ${Uc}ms ${s}`].join(", "),r.style.left=`${nae(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function rae(){const e=D("tawLives");e&&ao(".heart",e).forEach((t,n)=>{const o=90+n*Gie;t.style.transition=[`transform ${l8}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${l8}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function sae(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=E3+20+v2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function iae(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=kx>0?kx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ri}ms ease`,f.style.backgroundColor=zD;n.style.transition=`background-color ${ri}ms ease, width ${ri}ms ${r}`,n.style.backgroundColor=VD,n.style.width=P3,o.style.transition=[`background-color ${ri*.6}ms ease`,`width ${ri}ms ${r}`,`margin-left ${ri}ms ${r}`].join(", "),o.style.backgroundColor=JD,o.style.width=rm,o.style.marginLeft=`calc(100% - ${rm})`}function aae(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function cae(){const e=D("tawLives");if(e)for(const t of ao(".heart",e))t.style.transition=[`transform ${wx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${wx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function lae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${v2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function uae(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ri}ms ease`,t.style.opacity="1")}}function gu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of ao(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(mu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of ao(".zmorph-title"))o.remove()}let Sx=null;function HD(e="taw"){rd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Sx=o}function rd(){Sx?.remove(),Sx=null}let Px=null;function fae(e,t,n){if(F3(),!e||!t||!(t.width>0))return;const o=dae(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Px=o,n?Qie(o):p9(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${zie}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function dae(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of ao("[id]",t))n.removeAttribute("id");for(const n of ao("button",t))n.remove();return t.className="zover",Sq(t),t}function F3(){Px?.remove(),Px=null}function hae(){M2(),w2(),rd(),F3(),gu(),document.body.classList.remove("zdefi")}let dl=null;const pae="(orientation: landscape) and (max-height: 500px)";function mae(e){const t=wc.get(e);if(!t)return;if($3(),vt){Yie();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;dl=document.createElement("div"),dl.className="zscore-slot",n.insertAdjacentElement("afterend",dl);const o=dl,r=dt.origine();window.matchMedia(pae).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>dt.toEl(o))}function $3(){D3(),dl?.remove(),dl=null}function gae(e){if(Ax.has(e.key))return;const t=D(e.againButtonId);Ax.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function YD(e){const t=wc.get(e),n=Ax.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function yae(e,t=1){const n=wc.get(e),o=WD;if(!n||!o)return;To=n.key,gae(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),q3()},r.style.display="none"),Hi("defi"),X.begin(n.key,t),At.ramasser(n.key,t),X.setPresenter(eae),document.body.classList.add("zdefi"),S3();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),X.setInjecting(!0),o(n.key),X.setInjecting(!1),n.begin(),Rie(n);const l=D(n.section);l&&!Cx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),mae(n.key),requestAnimationFrame(()=>{Lx(!0),Ex(!0)}),setTimeout(()=>{Lx(!1),Ex(!1)},430)};if(Cx()){i();return}sd(!0),setTimeout(()=>sd(!1),Dg+480),Jie(),HD(),nW(),tae();const a=oae();rae(),n.key==="parfait"?lae():sae();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Wie(),s&&(s.style.transition=`opacity ${jD}ms ease`,s.style.opacity="0")},GD),setTimeout(rd,Dg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(gu,320)):setTimeout(gu,120)},Dg)}let sf=0;function I3(){sf&&window.clearTimeout(sf),sf=0}function bae(){I3(),sf=window.setTimeout(()=>{sf=0,q3()},kq)}function sd(e){document.body.classList.toggle("zbascule",e)}let sm=!1,Tx=[];function xae(){for(const e of Tx)clearTimeout(e);Tx=[],sm=!1}function q3(){if(I3(),!To||sm)return;const e=To,t=wc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;L3(),t?.stop(),YD(e);const r=X.erreurs,s=X.miseGardee,i=X.end();if(At.clore(i&&r===0),X.setPresenter(null),S3(),Cx()||!mu){rd(),h8(e,i,0,r,s),M2(),w2(),gu();return}sm=!0,sd(!0),HD(t?.section),fae(n,o,i),h8(e,i,r0,r,s),gu(),Xie(),Tx=[window.setTimeout(()=>{e==="parfait"?uae():iae()},r0-ri),window.setTimeout(cae,r0-wx),window.setTimeout(()=>vae(),r0),window.setTimeout(rd,r0+380)]}function h8(e,t,n,o=0,r=t){const s=wc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(L("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-b9):0;a>0?window.setTimeout(()=>dt.evaporate(),a):dt.evaporate()}$3(),To=null,Jt.resumeFromInjection(t,n,o,r)}function vae(){sm=!1,sd(!1),M2(),F3(),gu()}function Mae(){xae(),LJ(),Mx(),Jt.arreterSpectateur(),I3(),sd(!1),L3(),hae(),dt.kill(),$3(),To&&(YD(To),To=null),X.end(),At.clore(!1),X.setPresenter(null),S3()}let p8=!1;function wae(){p8||(p8=!0,vQ(),window.addEventListener("resize",u8),window.addEventListener("scroll",u8,{passive:!0}),dr(e=>e.key!=="Enter"||!To||!R3()?!1:(e.preventDefault(),e.stopPropagation(),q3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const A2=[RZ,JZ,Dee,Gee,Dte,wre,Yoe],_3=["home","taw",...A2.map(e=>e.section)],XD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Aae(){for(const e of _3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function C2(){Cae();for(const e of A2)e.stop();X.injecting?Jt.suspend():(Jt.stop(),dt.kill())}function KD(e){Aae(),e==="home"?L("home").style.display="":L(e).classList.add("show"),document.title=XD[e]??"Déclic"}function g1(){Mae(),C2(),KD("home"),Lie()}let af=0;function Cae(){af&&window.clearTimeout(af),af=0,sr("main").classList.remove("cede")}function kae(){if(af)return;const e=sr("main");if(X.injecting||document.body.classList.contains("zbascule"))return g1();e.classList.remove("monte"),e.classList.add("cede");const t=Rx(e);if(!(t>1))return g1();af=window.setTimeout(()=>{g1(),e.classList.add("monte")},t)}function Lae(e){C2();for(const t of _3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Jt.preparer({garderTenue:e})}function Eae(e){C2();for(const t of _3)t!=="home"&&D(t)?.classList.remove("show");L("taw").classList.add("show"),Jt.apercu(e)}function Sae(){Jt.stop(),L("taw").classList.remove("show")}function Pae(){L("home").style.display="none",document.title=XD.taw??"Déclic"}function Tae(e){const t=A2.find(n=>n.key===e);t&&(C2(),KD(t.section),t.begin())}function Dae(){Eie({ouvrirVol:Lae,ouvrirApercu:Eae,fermerApercu:Sae,fermerAccueil:Pae}),Vie(A2,Tae);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",kae);const e=sr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let rs=null,Rg=null;function Bae(e){if(!$z()||zU())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();Q.origine.x=n.left+t.clientLeft-o.left,Q.origine.y=n.top+t.clientTop-o.top}function Rae(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Fae(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const ZD=30,$ae=3;let m8=ZD,g8="",y8=null;function Iae(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=$ae)}function qae(e){if(++m8<ZD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...Iz(),n,t.width,t.height];if(!Iae(y8,o)||WF())return;m8=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Fae(t.height,n,i);r=Rae(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(y8=o,r!==g8&&(g8=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function Fg(){if(rs){Bae(rs.ctx.canvas);const e=L8(),t=e?performance.now():0;Qz(rs.ctx,rs.width,rs.height),e?.("lavis",performance.now()-t),VU(),qae(rs.ctx)}_q()}function _ae(){if(Rg)return;const e=L("lavisFond");rs=Fx(e,(t,n)=>{Q.largeur=t,Q.hauteur=n,Fg()}),Q.largeur=rs.width,Q.hauteur=rs.height,Wy(),document.addEventListener("visibilitychange",()=>{document.hidden||Wy()}),Rg=Xi({step:Az,draw:Fg}),Rg.start(),Fg()}const Oae=8,Uae=90;function Nae(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Oae&&n<=Uae?n:0}function Qae(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function b8(e=Qae()){document.documentElement.classList.toggle("ampute",Nae(e)>0)}let x8=!1;function jae(){x8||(x8=!0,b8(),window.addEventListener("resize",()=>b8()))}function Gae(){rB(),Jt.install(),TZ(),GZ(),See(),Nee(),Ste(),Hoe(),xre(),Sk({onLaunch:yae}),Jt.features.relics=!0,wae(),Sre(),_ae(),jae(),Dae(),wse(nm),g1(),document.documentElement.classList.add("pret"),Z7().catch(()=>{})}Gae();Dx(()=>import("./essai-uEOx8KZb.js"),[],import.meta.url).then(e=>e.installEssai());export{q5 as A,U5 as B,je as C,nV as D,tI as E,oV as F,Rl as G,Z1 as H,zae as I,Hx as J,Dc as K,Ui as L,mc as M,yb as N,Yx as O,i7 as P,Vae as Q,oce as R,co as S,ece as T,Xae as U,vo as V,Hae as a,Yae as b,K$ as c,F1 as d,X as e,tce as f,ice as g,nce as h,Zae as i,ae as j,mG as k,Kae as l,Jae as m,eI as n,KC as o,Wae as p,A2 as q,rce as r,sce as s,Za as t,nm as u,D as v,u as w,rG as x,ace as y,q3 as z};
