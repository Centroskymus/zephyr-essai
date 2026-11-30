(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const oP="modulepreload",rP=function(e,t){return new URL(e,t).href},Kv={},eb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");r=i(n.map(d=>{if(d=rP(d,o),d in Kv)return;Kv[d]=!0;const f=d.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===d&&(!f||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":oP,f||(m.as="script"),m.crossOrigin="",m.href=d,u&&m.setAttribute("nonce",u),document.head.appendChild(m),f)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},au=[];function sP(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function iP(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function No(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&iP(i.target)?!1:e(i),priority:n};return au.push(s),au.sort((i,a)=>a.priority-i.priority),()=>{const i=au.indexOf(s);i>=0&&au.splice(i,1)}}let Zv=!1;function aP(){Zv||(Zv=!0,document.addEventListener("keydown",e=>{for(const t of au)if(!(t.section!==null&&!sP(t.section))&&t.handler(e)===!0)return},!0))}function Pa(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function N1(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let jc=null,sh=null;const o0=new Map;function tb(e){jc=e,o0.clear(),sh=e===null?null:Pa(N1(`${e}:depart`))}function eM(){return jc!==null}function hi(e){if(jc===null)return;const t=o0.get(e)??0;o0.set(e,t+1),sh=Pa(N1(`${jc}:${e}:${t}`))}function ih(e){if(jc===null)return Math.random;const t=o0.get(e)??0;return o0.set(e,t+1),Pa(N1(`${jc}:${e}:${t}`))}function Be(){return sh?sh():Math.random()}const yA="zephyr:",bA=new Map;function Cl(e){try{return localStorage.getItem(yA+e)}catch{return bA.get(e)??null}}function td(e,t){try{localStorage.setItem(yA+e,t)}catch{bA.set(e,t)}}function Lu(e){const t=Cl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function nm(e,t){const n=Math.max(0,Math.floor(t));return n<=Lu(e)?!1:(td(`best:${e}`,String(n)),!0)}function xA(e){const t=Cl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function cP(){return xA("reussis")}function lP(e){td("reussis",JSON.stringify(e))}function uP(){return Cl("reussis")!==null}function dP(){return xA("bandes")}function fP(e){const t=Cl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function hP(e,t){td(`vus:${e}`,JSON.stringify(t))}function pP(){const e=Cl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function mP(e){td("carnet",JSON.stringify(e))}function gP(){const e=Cl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function tM(e){td("jour",JSON.stringify(e))}const Gc=["pixele","memoire","carte","code","compte","parfait","pansophie"];function nd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const yP=.2,Dt=3;function vA(e,t){const n=Math.max(0,Dt-Math.max(0,Math.floor(t)));return Math.round(e*n/Dt)}const pi=Dt;function Ta(e,t=pi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Da(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Nr(e){return e.length>=pi}function Ll(e){return Nr(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Ql=null;const c2=new Set;function om(e,t=null){if(ue.active)for(const n of c2)n({signal:e,cible:t})}const lc=new Map;function nM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Gc.includes(n)||o-t<1||lc.set(n,nd(o-t))}uP()?nM(cP(),0):nM(dP(),1);function oM(){lP(Object.fromEntries(lc))}let rm=!1;const H={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return lc.get(e)??0},jour(e){rm=e},get duJour(){return rm},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<Dt},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&Ql?.verdict(e),om(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(Dt,ue.erreurs+Math.max(1,Math.floor(n))),Ql?.entame(ue.erreurs)),om(e,t)},ecouter(e){return c2.add(e),()=>c2.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!rm&&ue.level>(lc.get(ue.game)??0)&&(lc.set(ue.game,ue.level),oM()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){lc.clear(),oM()},setPresenter(e){Ql=e},showDiamonds(e){ue.active&&Ql?.diamonds(e)},showTime(e){if(!ue.active)return;Ql?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=yP;t!==ue.chronoBas&&(ue.chronoBas=t,om(t?"chrono-bas":"chrono-repris"))}},MA=["pixele","carte"],bP=5,l2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),u2=()=>Array.from({length:bP},l2),Mr=new Map,uc=new Map,Pi={pixele:[],carte:[]};let Fr=null,Ps={n:0,nuls:0},vi=null;function Bn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function rM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function xP(e){if(!Array.isArray(e))return l2();const t=Bn(e[0]);if(t===0)return l2();const n=Bn(e[2]),o=n>0?rM(e[3]):0;return{joues:t,gagnes:Math.min(t,Bn(e[1])),n,somme:o,meilleur:n>0?Math.min(rM(e[4]),o/n):0}}function vP(){const e=pP(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Gc.includes(i)||!Array.isArray(a))continue;const l=Bn(a[0]);l!==0&&Mr.set(i,{ramassees:l,gagnees:Math.min(l,Bn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Gc.includes(i)||!Array.isArray(a))continue;const l=u2().map((u,d)=>xP(a[d]));l.some(u=>u.joues>0)&&uc.set(i,l)}const o=e.vol;Array.isArray(o)&&(Fr={duree:Bn(o[0]),score:Bn(o[1]),distance:Bn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Bn(r[0]);Ps={n:i,nuls:Math.min(i,Bn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of MA){const a=s[i];if(!Array.isArray(a))continue;const l=a.filter(u=>typeof u=="string");Pi[i]=[...new Set(l)].slice(-600)}}vP();function Qa(){mP({reliques:Object.fromEntries([...Mr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...uc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Fr?{vol:[Fr.duree,Fr.score,Fr.distance]}:{},...Ps.n>0?{vols:[Ps.n,Ps.nuls]}:{},reconnus:Pi})}const mt={ramasser(e,t=1){const n=Mr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Mr.set(e,n);let o=null;if(!H.duJour){const r=uc.get(e)??u2();uc.set(e,r),o=r[nd(t)-1]??null,o&&o.joues++}vi={jeu:e,cumul:o},Qa()},clore(e){const t=vi;if(vi=null,!t||!e)return;const n=Mr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Qa()},mesurer(e,t){const n=vi?.jeu===e?vi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Qa())},reconnaitre(e,t){vi?.jeu!==e||Pi[e].includes(t)||(Pi[e]=[...Pi[e],t].slice(-600),Qa())},compte(e){return Mr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(uc.get(e)??u2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Mr.get(e)?.ramassees??0)>0},noterVol(e){Fr={duree:Bn(e.duree),score:Bn(e.score),distance:Bn(e.distance)},Ps.n++,Fr.score===0&&Ps.nuls++,Qa()},get vols(){return{...Ps}},get dernierVol(){return Fr},get ramassees(){let e=0;for(const t of Mr.values())e+=t.ramassees;return e},reconnus(e){return Pi[e]},oublier(){Mr.clear(),uc.clear(),Fr=null,Ps={n:0,nuls:0};for(const e of MA)Pi[e]=[];vi=null,Qa()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function qo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function co(e,t=document){return Array.from(t.querySelectorAll(e))}function ca(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function nb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function te(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function sM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function MP(e){return N1(`zephyr:${e}`)}function iM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function sm(e){const t=gP();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:iM(t.meilleur),essais:iM(t.essais)}}let xr=null;const Qs={get actif(){return xr!==null},armer(e=new Date){xr=sM(e)},quitter(){xr=null},commencer(){if(xr===null)return null;const e=sm(xr);return tM({...e,essais:e.essais+1}),MP(xr)},finir(e){if(xr===null)return!1;const t=sm(xr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(tM({...t,meilleur:n}),!0)},resultat(e=new Date){return sm(xr??sM(e))}},wP=.5;function AP(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,l)=>r.set(a,l));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*wP));s=e.slice().sort((l,u)=>(r.get(t(l))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function kP(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function ah(e,t,n,o=Be){const r=fP(e),s=AP(t,n,eM()?aM(e):r,o);return eM()&&aM(e).push(n(s)),hP(e,kP(r,n(s))),s}const d2=new Map;function aM(e){let t=d2.get(e);return t||d2.set(e,t=[]),t}function CP(){d2.clear()}const LP=520,EP=460;function ob(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const d=e.clientWidth||LP,f=e.clientHeight||EP,h=window.devicePixelRatio||1,p=Math.round(d*h),m=Math.round(f*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=d,s=f,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const l=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return l.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),l.removeEventListener("change",u)}}}let wA=null;function roe(e){wA=e}function AA(){return wA}const jo=60,dc=1e3/jo,cM=5,SP=600,lM=.01,PP=1e-6;function TP(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function DP(e){const t=TP(e);let n=0,o=0;for(const u of e){const d=Math.max(1,Math.round(u/t));d>4||(n+=u,o+=d)}const r=o?n/o:t,s=dc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<lM*i)return dc/i;const a=r/dc,l=Math.round(a);return l>=2&&Math.abs(a-l)<lM*l?dc*l:r}function mi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(d){t=requestAnimationFrame(a);const f=d-n;for(n=d,r.push(f),s+=f;r.length>2&&s-r[0]>=SP;)s-=r.shift();const h=DP(r),p=Math.round((d-i)/h),m=d-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=f,i=d);let g=Math.floor(o/dc+PP);g>cM?(g=cM,o=0):o=Math.max(0,o-g*dc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function l(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:l,stop:u,get running(){return t!==0}}}function BP(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const f2=new Set;let uM=!1;function dM(){for(const e of f2)e()}function rb(e){return f2.add(e),RP(),()=>f2.delete(e)}function RP(){uM||(uM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&dM()}),window.addEventListener("blur",dM))}const Se=7,At=4,me=36,en=0,Ns=3,kA=.7,r0={largeur:655,hauteur:323,min:.85,max:1.5},Ii={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},sb={reaction:12,allure:.8},h2={garde:40},We={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},ch={attente:300,descente:800,lecture:700},Ke={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},CA=58,ib=460,tn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},fM={pas:30,devant:40},hM=.35,FP=1.6,$P=6,Cf=70,qP=55,_P=1.4,Vd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},LA=6,ln={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ee={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Nt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Mi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},p2=5,IP=1500,UP=2400,OP=1e3,QP=1300,NP=1.2,jP=.82,GP=1200,EA=1200,zP=60,VP=60,JP=8,WP=80,rn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},SA=26,lh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],PA={devant:.55,teinte:.87},Qe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},lt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},TA="500",HP=46,YP=.78,DA="0.022em",V="#16160F",_e="#FBFBF9",BA="#0F6435",j1="#962F11",XP="#006467",la="#9468BF",ni="#12649A",El="#008A8E",zc="#44A766",ua="#BB8D0C",G1=1.9,yr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},rr={...yr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Sl="#AF484D",js={large:.9,encre:.25,opacite:.6},z1={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},pM=14.4,KP=240,ZP=2700,m2={jusqua:25,ecart:.15,voisins:2},eT=25,Zt={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Xo={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},uh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},In={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ts={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},im={bouffees:3,ecart:6},Ge={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Bt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},ab=22,$n={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},it="#9A9A90",cb=360,Eu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},tT=1800,nT=2700,$t={dur:cb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},ze={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ce={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},tt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},On={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},oT={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},rT={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ct={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},fn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Lt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},cn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},_r={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},oe={montee:12,effondrement:2.5,entree:1.5,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:.15,marge:.05,eteint:1.2},x:.62,y:.33},ct={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:1,tourDuree:2.6},RA={a:360,garde:40},mM={debut:1.85,echelon:.8,fondu:.3},ye={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:mM,cadre:{debut:mM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Ui={fil:.3,filLargeur:1.2,anneau:.6,anneauPart:.08,anneauLargeur:12,lumiere:[252,250,242],pluie:[2,14]},jr={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},sT={irregulier:.45,lent:1.6},at={de:.6,fin:27,accelere:{fin:11.8,doublement:1.5},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},Su={bouchee:.35,pouls:.012,poulsMax:1.2},Jo={duree:1.1,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ie={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Fe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:.2,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},dr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ze={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:dr.reforme*dr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},U={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Ut={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},sr={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},Yn={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},xe={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},Wt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6"};function V1(e,t=Be){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Qt(e){return V1(e.slice())}function iT(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Be()*e.length|0]}function mo(e,t){return e+(Be()*(t-e+1)|0)}function Qn(e,t){return e+Be()*(t-e)}const aT=Math.PI*2,FA=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],dh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function $A(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function qA(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return $A();const o=dh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function _A(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function cT(e){const t=dh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=dh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=FA(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function IA(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function lb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=FA(r,s);return[i[0]/U.boule,i[1]/U.boule,i[2]/U.boule]}function gM(e,t,n,o=0){_A(qA(t,n),e,e),o%60===0&&cT(e)}function lT(e,t,n){const o=new Float64Array(9);return _A(qA(t,-n),e,o),o}function yM(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const am=(()=>{const e=Ut.couture.forme,t=1-e,n=[];for(let o=0;o<Ut.points;o++){const r=o/Ut.points*aT;n.push(dh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function uT(e){return e<.25?0:e<.55?1:2}function dT(e,t){const n=[[],[],[]],o=am.length;let r=yM(e,am[o-1]);for(let s=0;s<o;s++){const i=yM(e,am[s]);i[2]>0&&r[2]>0&&n[uT(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const bM=3,xM=10;function Cr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const fT=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],hT=(e,t)=>(e%t+t)%t;function pT(e,t,n,o){const r=t.length,s=[],i=[],a=(l,u)=>{const d=l<0?n:l>0?o:t;return!!d&&d[hT(u,r)]===1};for(let l=0;l<r;l++)t[l]===1&&fT.forEach(([u,d,f,h,p,m],g)=>{if(a(p,l+m))return;const y=M=>l+u+(f-u)*M,v=M=>d+(h-d)*M;for(let M=0;M<bM;M++){const b=(M+.25+.5*Cr(e,l,g,M))/bM,w=.06+.05*Cr(e,l,g,M+7),A=.12+.2*Cr(e,l,g,M+3),C=y(b)+(l+.5-y(b))*A*2,E=v(b)+(.5-v(b))*A*2;s.push(y(b-w),v(b-w),C,E,y(b+w),v(b+w))}for(let M=0;M<xM;M++){const b=(M+Cr(e,l,g+30,M))/xM,w=y(b),A=v(b),C=l+.5-w,E=.5-A,L=Math.hypot(C,E)||1,T=(Cr(e,l,g+40,M)-.5)*1.1,S=Math.cos(T),P=Math.sin(T),F=(C*S-E*P)/L,B=(C*P+E*S)/L,$=.06+.12*Cr(e,l,g+50,M);i.push(w,A,w+F*$,A+B*$);for(const _ of[.4,.7]){const R=w+F*$*_,J=A+B*$*_;for(const q of[-.7,.7]){const Y=Math.cos(q),Q=Math.sin(q);i.push(R,J,R+(F*Y-B*Q)*$*.35,J+(F*Q+B*Y)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const ub=Math.PI/2,db=Math.PI/4,UA=e=>sr.douceur*Math.abs(e)/ub;function mT(e){return e.k==="g"?UA(e.a):e.a>0?Yn.bosseLong:Yn.plongeLong}function OA(e){return(e.a>0?Yn.bosse+Yn.fond:-8)*Math.PI/180}const Jd=12;function QA(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=UA(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=xe.relief,i=(t?s.long:mT(r))/Jd,a=t?Math.sign(r.a)*s.angle*Math.PI/180:OA(r);for(let l=0;l<Jd;l++){const u=a*(Math.sin(Math.PI*(l+1)/Jd)-Math.sin(Math.PI*l/Jd));n.push({len:i,dth:0,dps:u/i})}}}return n}function gT(e,t,n,o=!1){let r=0,s=0,i=0,a=0,l=0;for(const{len:u,dth:d,dps:f}of QA(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=d*p/2,l+=f*p/2;const g=Math.cos(l)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(l)*p,a+=d*p/2,l+=f*p/2,n(r,s,i,a,l)}}}function fb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return gT(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function NA(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const yT=()=>[db,ub];function jA(e){const t=yT();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function GA(e){const t={k:"p",a:e()<Yn.bosses?1:-1};return t.a=OA(t),t}const zA=e=>e()<sr.pentes?GA(e):jA(e);function bT(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function xT(e){const t=sr.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(zA(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=GA(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=jA(e));for(let r=0;r<=t;r++)n.d.push(sr.droit*(.6+.8*e()));if(!NA(fb(n,.5,!0)))return n}return bT(n),n}const g2=e=>e.k==="g"?`g${Math.round(e.a/db)}`:e.a>0?"m":"d";function vM(e){return e.v.map(g2).join(",")}const Nl=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Lf=(e,t)=>e[Math.floor(t()*e.length)];function cm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function MM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const wM=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function vT(e,t,n){switch(e){case"miroir":{const o=Nl(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>g2(t.v[s])!==g2(t.v[s+1]));if(!o.length)return null;const r=Lf(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(cm(t,Math.floor(n()*t.v.length)),t);case"plus":return MM(t,Math.floor(n()*(t.v.length+1)),zA(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Nl(t,"g");if(!o.length)return null;const r=t.v[Lf(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?db:ub),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Nl(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Nl(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())cm(t,r);return t}case"deplacee":{const o=Nl(t,"p");if(!o.length||t.v.length<2)return null;const r=Lf(o,n),s=t.v[r];cm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return MM(t,i,s),t}}}const MT=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function wT(e,t){const n=new Set([vM(e)]),o=[],r=V1([...wM],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Lf(wM,t),a=vT(i,MT(e),t);if(!a)continue;const l=vM(a);n.has(l)||NA(fb(a,.5,!0))||(n.add(l),o.push({chemin:a,par:i}))}return o}const Wd=.05;function AT(e){const t=QA(e),n=t.reduce((d,f)=>d+f.len,0),o=Math.floor(n/Wd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,l=0,u=0;for(const{len:d,dth:f,dps:h}of t){for(;i<o&&i*Wd<=a+d;i++){const p=Math.max(0,i*Wd-a);r[i]=l+f*p,s[i]=u+h*p}a+=d,l+=f*d,u+=h*d}for(;i<o;i++)r[i]=l,s[i]=u;return{caps:r,pentes:s,ds:Wd,longueur:n}}function VA(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function y2(e,t){return VA(e.caps,e.ds,t)}function fh(e,t){return VA(e.pentes,e.ds,t)}const JA=Math.PI/180,lm=.05;function kT(e,t){return fh(e,t)-Yn.fond*JA}function CT(e,t){const n=U.vitesse,o=Yn.allureFond*n,r=Yn.gravite*Math.sin(Yn.fond*JA)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=Yn.plancher*n,a=Yn.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function LT(e,t,n){const o=t-U.profondeur,r=Math.max(2,Math.ceil(o/lm)+2),s=new Float64Array(r);let i=0,a=U.vitesse,l=0,u=0;for(s[0]=a;l<r-1;){const d=i+a*n,f=Math.max(1e-6,a+CT(a,kT(e,d+U.profondeur-U.entree))*n);for(;l+1<r&&(l+1)*lm<=d;)s[++l]=f;i<o&&u++,i=d,a=f}return{v:s,ds:lm,pas:u}}function J1(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const N=1/60,hh=Math.PI*2,s0=(e,t)=>(e%t+t)%t,od=(e,t,n)=>Math.max(t,Math.min(n,e));function ET(e=U.vitesse){const t=e/U.longueur;return U.rotation*U.cases/t*U.marge}function WA(e,t=!1,n=0){const o=xT(e),r=wT(o,e).map(f=>f.chemin),s=V1([o,...r],e),i=AT(o),a=U.entree+i.longueur,l=LT(i,a,N);let u=U.sansTrou;for(let f=Math.round(n/N);f>0;f--)u+=J1(l,u-U.sansTrou)*N;const d={avance:0,vitesse:U.vitesse,tour:0,vitesseTour:0,roulis:0,balle:$A(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:l,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return d.sure=d.sureCible=Math.floor(HA(d)),hb(d),d}function Wi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Na(e,t,n){const o=Wi(e,t);return!!o&&o.trous[s0(Math.floor(n),U.cases)]===1}function HA(e){return s0(-Math.PI/2+e.roulis-e.tour,hh)/(hh/U.cases)}function YA(e){return(e.avance+U.profondeur)/U.longueur}function XA(e){return e.avance+U.profondeur-U.entree}function ST(e,t){const n=U.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=od(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function PT(e,t){const n=U.cases,o=new Uint8Array(n),r=t*U.longueur;if(r<Math.max(U.entree,e.sansTrou)||r>e.fin-sr.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=ET(J1(e.allure,r-U.profondeur));e.motifs.length||ST(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=od(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const l=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),d=s0(l-a+u,n)-u;for(let f=Math.min(0,d)-i.motif.demi;f<=Math.max(0,d)+i.motif.demi;f++)o[s0(a+f,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:l,givre:null}}function KA(e,t){const n=Wi(e,t);n&&(n.givre=pT(t,n.trous,Wi(e,t-1)?.trous??null,Wi(e,t+1)?.trous??null))}function hb(e){const t=U.longueur;for(;e.suivante*t<e.avance+U.loin+t;)e.rangees.push(PT(e,e.suivante)),e.suivante++,KA(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+U.proche;)e.rangees.shift(),e.base++}function ZA(e,t){t>e.avance&&(e.avance=t,hb(e))}function TT(e,t=U.roulis){return Math.max(-.5,Math.min(U.roulisMax,e*t))}const Lo=1-U.boule,DT=Math.round(dr.duree/N),BT=e=>{const t=od(e,0,1);return t*t*(3-2*t)};function RT(e,t){const n=-Math.PI/2+t*N;e.elan={x:Lo*Math.cos(n),y:Lo*Math.sin(n),vx:t*Lo*Math.sin(n),vy:-t*Lo*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function b2(e){const t=dr,n=BT((e.pas*N-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-Lo-e.y)*n}}function FT(e,t){const n=dr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<Lo)return;const r=e.x/o,s=e.y/o;e.x=r*Lo,e.y=s*Lo;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,l=e.vy-i*s;const u=Math.hypot(a,l),d=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=d,l*=d;const f=i>0?i>n.choc?-.35*i:0:i;e.vx=a+f*r,e.vy=l+f*s}const e6=.03;function $T(e,t){const n=b2(t),o=Math.max(1,Math.round(N/dr.pas));for(let i=0;i<o;i++)FT(t,N/o);t.pas++;const r=b2(t),s=Math.hypot(r.x,r.y);if(e.roulis=s0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,hh)-Math.PI,s>Lo-e6){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/N;t.w=lb(e.vitesse,-i,e.roulis)}t.pas>=DT&&(e.elan=null,e.roulis=0)}function t6(e){if(!e.elan)return Lo;const t=b2(e.elan);return Math.hypot(t.x,t.y)}function qT(e){return od(1-(Lo-t6(e))/(4*e6),0,1)}function _T(e){return e.elan?e.elan.w:lb(e.vitesse,e.vitesseTour,e.roulis)}const AM=Math.ceil(U.grace*U.vitesse*Yn.plafond*N/U.longueur)+2;function IT(e,t){for(let n=t-1;n<=t+AM;n++)Wi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+AM+1;n++)KA(e,n)}function UT(e,t){const n=od(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=J1(e.allure,e.avance),e.avance+=e.vitesse*N,hb(e),e.avance+U.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*U.rotation*hh,s=1-Math.exp(-N/U.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*N,o?(gM(e.balle,o.w,N,e.age),$T(e,o)):(e.roulis+=(TT(e.vitesseTour)-e.roulis)*(1-Math.exp(-N/.15)),gM(e.balle,lb(e.vitesse,e.vitesseTour,e.roulis),N,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=YA(e),a=Math.floor(i),l=i-a,u=HA(e),d=Math.floor(u),f=u-d;let h=0;for(let g=1;g<=U.peur;g++)if(Na(e,a+g,d)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-N/.12)),e.elan)return;if(e.chute>=0){++e.chute>=U.chute&&(IT(e,a),e.chute=-1,e.grace=U.grace);return}if(e.grace>0||!Na(e,a,d))return;const p=U.tolerance;f<p&&!Na(e,a,d-1)||f>1-p&&!Na(e,a,d+1)||l<p&&!Na(e,a-1,d)||l>1-p&&!Na(e,a+1,d)||(e.chutes++,e.immortel?(e.eclair=U.eclair,e.grace=U.graceImmortel):e.chute=0)}function pb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:ph(Ie.fils.bleue),rouge:ph(Ie.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1}}}function ph(e){return Math.round(e*oe.montee/N)}const mh=ph(1)-1;function n6(e){return Math.min(mh,ph(e))}function OT(e){const t=Ie.eclats,n=[];for(let o=0;o<t.n;o++)n.push(n6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function QT(e,t,n,o,r){const s=Ie.bandeau,i=[],a=l=>{i.push({c:l,t:n6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let l=0;l<e;l++)a({sorte:"lettre",rang:l});for(let l=0;l<t;l++)a({sorte:"chiffre",id:"tawScore",rang:l});for(let l=0;l<n;l++)a({sorte:"chiffre",id:"tawSouffle",rang:l});a({sorte:"ferveur"}),a({sorte:"pause"});for(let l=0;l<o;l++)a({sorte:"coeur"});return i}function o6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const NT=["tn","dl","sv"];function mb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"}function gh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-RA.garde*jo}function gb(e){return mb(e)||gh(e)}function jT(e,t){const n=NT.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function GT(e,t=!1){const[n,o]=t?[Vd.premierMin,Vd.premierMax]:[Vd.ecartMin,Vd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function rd(e,t,n=Be){hi("evenement");const o=jT(t,n),r=GT(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const sd="(hover: none) and (pointer: coarse)";let um=null;function Pl(){return um===null&&(um=typeof matchMedia=="function"&&matchMedia(sd).matches),um}function x2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(r0.max,Math.max(r0.min,n)):1}function r6(e){return Pl()?kA*x2(e,r0.largeur):1}function zT(e,t){return Pl()?kA*x2(e,r0.largeur)*x2(t,r0.hauteur):1}function VT(){return Pl()?QP:OP}function JT(e){return Pl()?1+2*e/Ns:1}const Kn=3,yb=4,c=s6();function s6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:Kn,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:GP,motesRejetees:[],ondes:[],braise:null,braiseTimer:IP,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:RA.a*jo,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:pb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return rd(e,null),e}function W1(){c.birdX=c.width/3,c.birdY=c.height*.5}function WT(){const{width:e,height:t}=c;Object.assign(c,s6()),c.width=e,c.height=t,W1(),c.currentSpeed=c.targetSpeed=2.4*r6(e)}function O(e,t,n){return e<t?t:e>n?n:e}function yh(e,t,n,o,r,s,i){const a=O(e,o,o+s),l=O(t,r,r+i),u=e-a,d=t-l;return u*u+d*d<n*n}function v2(e,t,n,o,r,s,i,a){const l=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),d=(e-n)*(a-o)-(i-n)*(t-o),f=l<0||u<0||d<0,h=l>0||u>0||d>0;return!(f&&h)}function bb(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??me)/2:e.x}function xb(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function i6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Hi(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,l;if(e.t==="gate"){const f=e.w??me;s=e.x+f/2,i=e.cy??0,a=f/2*t,l=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,l=(e.h??e.s??12)/2*t;const u=a*o+l*r,d=a*r+l*o;return[s-u,i-d,s+u,i+d]}function ns(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??me,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,en,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-en]}),s}function id(e,t){return ns(e,t).map(n=>n.rect)}function a6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const c6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function i0(){return c.flightFrames/jo}function l6(e){return c.flightFrames>=c6[e]*jo}const bh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},soe=Math.max(...Object.values(c6),...bh.paliers.map(e=>e.a+bh.montee))*jo;function HT(e){let t=1;for(const n of bh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/bh.montee);t+=(n.vitesse-t)*o}return t}const fo=e=>e*Math.PI/180,M2=[[fo(-60),0,fo(60)],[0,fo(120),fo(240)],[fo(90),fo(180),fo(270)],[0,fo(75),fo(165)],[0,fo(100),fo(195)]],YT=Math.PI*(3-Math.sqrt(5)),XT=7,kM=4;function xh(e){const t=c.fuseTurn++,n=M2[t%M2.length],o=t%XT*YT,r=l6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%kM===kM-1}}function w2(e){return e.dirs??M2[0]}function KT(e,t){const n=t-e;return Math.abs(n)<Eu.seuil?t:e+n*(n<0?Eu.entree:Eu.sortie)}function CM(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const ZT=1.4;function eD(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-ZT*Math.max(-1,Math.min(1,n)),ouv:Math.min(CM(e%197),CM(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function tD(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const H1=.4;function LM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function nD(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(p2-2));return Ts.premier+(Ts.plafond-Ts.premier)*t}function EM(e,t,n){const o=nD(n),r=o>=e?Ts.montee:Ts.retour;return(e+(o-e)*(r<=0?1:LM(t/r)))*(1-LM((t-Ts.tenue)/Ts.effacement))}function oD(){return c.mult!==c.traineeMult?(c.traineeDe=EM(c.traineeDe,c.traineeAge,c.traineeMult),c.traineeMult=c.mult,c.traineeAge=0):c.traineeAge++,EM(c.traineeDe,c.traineeAge,c.traineeMult)}const u6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),rD=u6(it),sD=u6(la);function iD(e){return e<=0?it:`rgb(${d6(e).join(",")})`}function d6(e){const t=Math.max(0,Math.min(1,e));return rD.map((n,o)=>Math.round(n+((sD[o]??n)-n)*t))}function f6(e,t){return`rgba(${d6(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function h6(e,t){return e*(1+(Ts.encre/H1-1)*Math.max(0,Math.min(1,t)))}function aD(e=0){return[-11,.75*e]}const cD={haut:[-3,-10],bas:[-3,10]};function Y1(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function lD(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,l)=>{for(let u=1;u<=14;u++){const d=u/14,f=1-d;t.push([f*f*o+2*f*d*s+d*d*a,f*f*r+2*f*d*i+d*d*l])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function ad(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),l=1+1.6*n;for(const u of[-1,1]){const d=2+.8*i,f=u*(5+i),[h,p]=r?r(d,f):[0,0],m=d+h,g=f+p;t>.15?(e.fillStyle=_e,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*l,g+o[1]*l*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=_e,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function uD(e){e.strokeStyle=_e,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const p6=800,dD=1.3,fD=8,hD=46,m6=54,g6=36;function SM(e){const t=O(e,0,1);return t*t*(3-2*t)}function dm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ae(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pD(){if(!c.bouOn||c.tnPhase!=="none")return 1;const e=Z.dur-c.bouT-Z.ondeImplo,t=SM(e/Z.vitIn),n=SM((c.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function vb(e,t){c.bouChocs.push({an:e,t:0,f:O(t,0,1)}),c.bouChocs.length>fD&&c.bouChocs.shift()}function mD(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),l=dm(e,i);o+=s.f*Math.exp(-l*l/.3)*a;const u=s.t*.14,d=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),f=dm(e,i+u),h=dm(e,i-u);r+=d*(Math.exp(-f*f/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function Pu(e,t,n,o,r,s,i){c.bouParts.length>=p6||c.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function a0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const d=s+(Math.random()-.5)*2.4,f=1.2+Math.random()*3.8*(.6+r*.6);Pu("braise",e,t,Math.cos(d)*f,Math.sin(d)*f,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const d=s+(Math.random()-.5)*1.8,f=5+Math.random()*5;Pu("etincelle",e,t,Math.cos(d)*f,Math.sin(d)*f,10+(Math.random()*8|0),1)}const l=Math.round(3+6*r);for(let u=0;u<l;u++){const d=s+(Math.random()-.5)*3,f=.3+Math.random()*.9;Pu("cendre",e,t,Math.cos(d)*f,Math.sin(d)*f,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function PM(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;Pu("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function gD(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);Pu("braise",c.birdX+Math.cos(n)*o,c.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function y6(){return Z.dur-c.bouT}function b6(){const e=y6(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return O(.5+.5*t,0,1)}function Mb(){const e=y6(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*O(.5+.5*t,0,1)}function yD(){if(c.bouOnde>=0&&c.bouOnde<Z.ondeImplo)return;const e=b6(),t=O((c.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*dD*c.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,c.currentSpeed*c.slowMul),s=Mb(),{width:i,height:a}=c;for(let l=0;l<o;l++){if(c.bouParts.length>=p6)return;const u=r*(2.2+e*2.4+Math.random()*1.6),d=30+(Math.random()*30|0),f=u*d;c.bouParts.push({k:"trait",x:Math.random()*(i+f),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:d,max:d,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function bD(){const e=c.currentSpeed*c.slowMul,t=Mb();for(const n of c.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>c.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}c.bouParts=c.bouParts.filter(n=>n.life>0)}function wb(e,t,n){for(let o=0;o<n;o++){if(c.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;c.bouTroph.push({x:e,y:t,a:Math.atan2(t-c.birdY,e-c.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:m6})}}function xD(){return c.bouTroph.filter(e=>!e.lache)}function Ab(e){for(const t of c.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-c.birdY,t.x-c.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=m6}}function vD(){const e=c.currentSpeed*c.slowMul;for(const t of c.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=c.birdX+Math.cos(t.a)*t.r,o=c.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}c.bouTroph=c.bouTroph.filter(t=>!t.lache||t.life>0)}function MD(){const e=pD();c.bouVit+=(e-c.bouVit)*.15,Math.abs(e-c.bouVit)<.002&&(c.bouVit=e),c.bouOn&&(gD(),yD()),bD(),vD();for(const n of c.bouChocs)n.t++;c.bouChocs=c.bouChocs.filter(n=>n.t<hD);const t=c.bouOn?1:0;c.bouFond+=(t-c.bouFond)*(c.bouOn?.08:.05),c.bouFond<.002&&(c.bouFond=0),c.bouOnde>=0&&++c.bouOnde>Z.ondeImplo+Z.ondeExplo&&(c.bouOnde=-1),c.bouPop>=0&&++c.bouPop>g6&&(c.bouPop=-1)}function wD(){c.bouParts=[],c.bouTroph=[],c.bouChocs=[],c.bouVit=1,c.bouFond=0,c.bouOnde=-1,c.bouPop=-1}const AD=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Vc=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Gs(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const kb=e=>Math.max(0,Math.min(1,e)),vh=(e,t)=>(e%t+t)%t,Mh=[228,233,246],kD=[174,185,224],CD=[185,166,204],Gr=375,LD=[.05,.15],A2={retard:30,duree:300},da={alea:Pa(Lt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function ED(e){return Gs((e-.3)/.6)}function cd(){return da.presence*Lt.charge}function SD(e,t){return e<0?0:e<t.monte?Gs((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Ef(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*SD(e.age-o.d,o));return n}function X1(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function TM(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),X1(e)}function PD(e,t){const n=Gr*.27,o=Gr*(t?.82:.68),r=[],s=(i,a,l,u,d,f)=>{let h=i,p=a,m=l,g=d;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const v=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(v)*M,p+=Math.cos(v)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,w,f*.5)}}r.push({pts:y,niveau:u,epais:f})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function TD(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Gr*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=PD(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Lt.eclats);let a=0;for(let l=0;l<i;l++){let u=l===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let d=r?2.2+e()*2.5:4+e()*6;l>0&&e()<.2&&(d=9+e()*7);const f=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:f,tau:d,premier:l===0}),a+=f+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const l of s.eclats)l.a*=.75;return X1(s)}function DD(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Gr*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return X1(o)}function BD(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Lt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return X1({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Gr*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function RD(e,t,n,o=!1){const r=da;r.presence=ED(e);for(const f of r.eclairs)f.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(f=>f.age<=f.fin));for(let f=0;f<r.traits.length;f++)r.traits[f]++;r.traits.length&&(r.traits=r.traits.filter(f=>f<A2.retard+A2.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ae(),l=i(),u=i(),d=i();if(!o&&l<Lt.lointains/3600*s){const f=DD(i,t,n);r.eclairs.push(a?TM(f):f)}if(!o&&r.calme>Lt.ecart&&u<Lt.eclairs/3600*s*s*1.6){const f=TD(i,t,d<Lt.traits?"trait":"nuage",n);if(r.calme=0,f.sorte==="trait"&&r.traits.push(Math.min(0,f.age)),a)r.eclairs.push(TM(f));else{r.eclairs.push(f);const h=Math.round(Lt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(BD(i,f,t))}}}function FD(){let e=0;for(const t of da.traits){const n=(t-A2.retard)/60;n>0&&(e+=.6*Gs(n/.8)*(1-Gs((n-1.5)/3.5)))}return Lt.pluie*(.8*da.presence+Math.min(1,e))}function $D(){return da.eclairs.length>0}function qD(e,t){const n=[];if(e<=0)return n;for(const o of da.eclairs){const r=Ef(o)*Lt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Gs(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function _D(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Cb=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function ID(e){return 1-Cb.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const fc=3;function UD(e,t,n){const o=Pa(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Gr/n)+2,a=new Float32Array(r*i);for(let l=0;l<a.length;l++)a[l]=o();return(l,u)=>{const d=l/s,f=u/n,h=Math.floor(d),p=Math.max(0,Math.min(i-2,Math.floor(f))),m=d-h,g=kb(f-p),y=m*m*(3-2*m),v=g*g*(3-2*g),M=vh(h,r),b=vh(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*v}}function fm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([UD(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,l)=>{let u=0;for(const[d,f]of r)u+=d(a,l)*f;return kb((u/i-.5)*2.4+.5)}}function OD(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Gr*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,l=Gs(a)*Math.min(1,.45+.75*r),u=1-Gs((i-o)/120),d=Gs(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:l,l:Math.min(1,d)}}function QD(e){return{corps:fm(e.graine,e.periode,260,5),detail:fm(e.graine+7,e.periode,70,4),bord:fm(e.graine+13,e.periode,340,3)}}let Hd=null,DM=!1;function ND(){if(Hd||DM)return Hd;const e=[];for(const t of Cb){const n=Math.ceil(Gr*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/fc),r=Math.ceil(n/fc),s=()=>{const f=document.createElement("canvas");f.width=o,f.height=r;const h=f.getContext("2d");return h?[f,h]:null},i=s(),a=s();if(!i||!a)return DM=!0,null;const l=i[1].createImageData(o,r),u=a[1].createImageData(o,r),d=QD(t);for(let f=0;f<r;f++)for(let h=0;h<o;h++){const{d:p,l:m}=OD(t,d,h*fc,f*fc),g=(f*o+h)*4;l.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(l,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Hd=e,Hd}let ja=null;function x6(e,t){if(ja&&ja.W===e&&ja.H===t)return ja;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/fc),a.height=Math.ceil(t/fc);const l=a.getContext("2d");return l?[a,l]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(ja={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},ja)}function v6(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function M6(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,l=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),d=Math.min(t.width,Math.ceil(r.x1*i)+1),f=Math.min(t.height,Math.ceil(r.y1*a)+1);d<=l||f<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,l,u,d-l,f-u,l/i,u/a,(d-l)/i,(f-u)/a),e.restore())}let BM=[];function jD(e,t,n){const o=Vc(n),r=BM[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),A6(i,t.width,t.height,n),BM[e]={cle:o,toile:s},s):null}let RM=null,jl=null,Yd=0;const GD=.5/255;function k2(e,t,n,o,r,s){if(!o.length)return;const i=x6(t,n);if(i){if(RM!==o){RM=o,jl=null,Yd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:l,lum:u,x:d,y:f}of o){const h=l.sorte==="loin",p=u*(h?.75:l.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?CD:kD;Yd=Math.min(1,Yd+p*Math.max(...m)/255);const g=l.r*r*(h?1.3:1.7),y=f+(h?0:40*r),v=g*(h?.5:.8);jl=v6(jl,{x0:d-g,y0:y-v,x1:d+g,y1:y+v}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(d,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,Vc(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}jl&&Yd*s>=GD&&M6(e,i.c,t,n,jl,s)}}function zD(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),w6(e,t,n,o,r,s,i,a)}function w6(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let l=-vh(i,r);l<t;l+=r)e.drawImage(o,l,a,r,s);e.setTransform(1,0,0,1,0,0)}function A6(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Vc(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function VD(e,t,n,o,r,s,i,a){if(s<=.005)return;const l=ND(),u=x6(t,n);if(!l||!u)return;const d=n/Gr,f=-(1-da.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:v,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=v*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+f*.6,C=y.r*d;h=v6(h,{x0:M-C,y0:A-C,x1:M+C,y1:A+C});const E=p.createRadialGradient(M,A,0,M,A,C);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,A-C,2*C,2*C)}const m=f+Math.max(...l.map(y=>y.haut))*d;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Cb.forEach((y,v)=>{const M=l[v],b=y.periode*d,w=y.vit*i+y.vent*a*d/60,A=jD(v,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-vh(w,b);E<t;E+=b)e.drawImage(A,E,f,b,M.haut*d);e.restore()}if(!h)return;v>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,w6(g,t,n,M.sombre,b,M.haut*d,w,f),g.globalAlpha=1),zD(u.bx,t,n,M.clair,b,M.haut*d,w,f);const C=u.bx;C.globalCompositeOperation="source-in",C.drawImage(u.a,0,0),A6(C,u.b.width,u.b.height,Mh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&M6(e,u.d,t,n,h)}function JD(e){const t=Ef(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Ef(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Ef(e,n=>!!n.premier)+3*t),avance:e.age<0?kb((e.age+5)/5):1}}const k6=[[9,.05],[4,.13],[1.5,.9]];function C6(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,l]of k6)for(const u of n){const d=o(u);if(d<.01)continue;const f=e.createLinearGradient(0,t.y0,0,t.y0+45);f.addColorStop(0,Vc(r,0)),f.addColorStop(1,Vc(r,l*d)),e.strokeStyle=f,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let v=g*m;v<=Math.min(h.length-1,(g+1)*m);v++){const[M,b]=h[v];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let FM=new WeakMap;function $M(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,l=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),l=Math.max(l,g)}const d=k6[0][0]*u*o/2+2;s=Math.floor((s-d)*r)/r,i=Math.floor((i-d)*r)/r;const f=document.createElement("canvas");f.width=Math.max(1,Math.ceil((a+d-s)*r)),f.height=Math.max(1,Math.ceil((l+d-i)*r));const h=f.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),C6(h,e,t,()=>1,n,o,e.y1),{toile:f,x0:s,y0:i,k:r}):null}function L6(e,t,n,o,r,s,i){const a=Math.min(1,Lt.force/.6)*i;if(a<=0)return;const l=typeof e.getTransform=="function"?e.getTransform():null,u=l?Math.hypot(l.a,l.b):0;for(const{e:d}of t){if(d.prof!==o||!d.canal)continue;const f=JD(d),h=f.tronc*a,p=f.branches*a;if(h<.01)continue;const m=d.canal,g=o===0?.7:1,y=o===0?AD(Mh,r,.25):Mh;if(e.save(),e.translate(d.x-(s-d.defile0)*LD[o],0),e.scale(n,n),f.avance<1||!(u>0)){const v=m.y0+(m.y1-m.y0)*f.avance;C6(e,m,m.brins,M=>M.niveau===0?h:p,y,g,v)}else{const v=u*n,M=`${Vc(y)}|${v}|${g}`;let b=FM.get(d);(!b||b.cle!==M)&&(b={cle:M,tronc:$M(m,m.brins.filter(A=>A.niveau===0),y,g,v),branches:$M(m,m.brins.filter(A=>A.niveau!==0),y,g,v)},FM.set(d,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,C]of[[b.branches,p],[b.tronc,h]])!A||C<.01||(e.globalAlpha=C,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const E6={actif:!1};function Lb(){return E6.actif&&c.lives<=1}const Gl=.17,hm=.43,ds=.83,Tu=e=>Math.max(0,Math.min(1,e)),ht=e=>{const t=Tu(e);return t*t*(3-2*t)},qM=e=>{const t=Tu(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function WD(e){const t=ht(e/Gl),n=Tu((e-Gl)/(ds-Gl)),o=.8*ht((e-Gl)/(hm-Gl))+.2*ht((e-ds)/((1-ds)*.7)),r=1-ht((e-ds)/((1-ds)*.6)),s=Tu((e-hm)/(ds-hm)),i=Tu((e-ds)/(1-ds)),l=-.3*t*(1-qM(n*3))+3*Math.PI*qM(n),u=t*(1-o),d=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:l,sx:(1+.16*u)*d,sy:(1-.24*u)*d}}function Eb(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),l=(m,g,y,v)=>[r(m,y),r(g,v)],u=l(-2,3,-.5*n,n),d=l(-9,2+o*.5,-.92*n,.38*n),f=l(-13,o,-1.02*n,0),h=l(-9,-2+o*.5,-.92*n,-.38*n),p=l(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],d[0],d[1]),e.quadraticCurveTo(f[0],f[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function HD(e,t,n,o,r,s){if(r<=0||r>=1||ae())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),l=13-5.5*ht(r);e.save(),e.strokeStyle=it,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const d=o+u*2*Math.PI/3,f=(.25+.5*i)*(1-.18*u),h=l+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=d-s*f*(m+1)/p,y=d-s*f*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const I=Xo,go=26,Ot=go,$r=I.detache+I.elan,hc=I.hisse+I.coups*I.coup,oi=hc+I.pose,S6=oi+I.formation,_o=S6+I.tient,P6=_o+I.retrait,Ec=P6,Ti=Ec+I.fane,Ds={mue:oi,mueFin:S6,lache:_o,retraitFin:P6,vol:_o+I.reprise,feuille:Ti,fin:Ti+I.feuille},YD=(()=>{const e=Array.from({length:I.coups},(o,r)=>r===0?.55:r===I.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ge=(e,t)=>e[t];function XD(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,l=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+l*n[0]+u*o[0],i*e[1]+a*t[1]+l*n[1]+u*o[1]]}function T6(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*I.vaEtVient*n;return{dx:I.balance*Math.sin(r)*o,dy:I.chute*Math.pow(n,1.3),rot:I.incline*Math.cos(r)*o,a:n<.5?1:1-ht((n-.5)/.5),u:n}}const KD=e=>ht((e-oi)/I.efface);function ZD(e){return e<_o||e>=Ds.vol?0:-3*Math.sin(Math.PI*(e-_o)/I.reprise)}function _M(e,t,n,o,r,s){return{t:I.detache-1,e:s/I.cadreRef,x0:e,y0:t,large0:n,xBille:O(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Ot),qy:new Float32Array(Ot),qxAvant:new Float32Array(Ot),qyAvant:new Float32Array(Ot),nee:!1,chute:null,glisse:0}}function D6(e,t){const n=I.queue*e,o=I.masse*I.pesanteur*e,r=o/I.raideur,s=t/2-n-I.pointe-o/I.raideurQueue-r;return{L:n,poids:o,bas0:t-I.tenue*e,haut:s}}function eB(e,t,n,o){const{poids:r,bas0:s,haut:i}=D6(e.e,o),a=r/I.raideur,l=C=>{const E=YD[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<I.hisse)return{x:e.xBille,y:s,k:I.raideur,ecrase:0,effort:0};if(t>=hc){const C=t>=Ec?i+I.descend*ht((t-Ec)/I.fane):i;return{x:n/3,y:C,k:I.raideur,ecrase:0,effort:0}}const u=Math.min(I.coups-1,Math.floor((t-I.hisse)/I.coup)),d=(t-I.hisse-u*I.coup)/I.coup,f=l(u),h=l(u+1),p=C=>C>0&&C<I.coups?I.cede*e.e:0,m=f.y+p(u),g=I.creux*e.e,y=h.y-I.depasse*e.e;let v,M,b,w=0,A=0;if(d<.2)w=ht(d/.2),v=m+g*w,M=f.x,b=I.raideur*.85;else if(d<.74){const C=(d-.2)/.54;A=Math.sin(Math.PI*C),w=1-ht(C/.3);const E=ht(C);v=m+g+(y-m-g)*E,M=f.x+(h.x-f.x)*E,b=I.raideur*1.5}else v=y+(h.y+p(u+1)-y)*ht((d-.74)/.26),M=h.x,b=I.raideur*.8;return{x:M,y:v-r/b,k:b,ecrase:w,effort:A}}function tB(e,t,n,o){const{L:r,poids:s}=D6(e.e,n),i=t>=I.accroche&&t<_o;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-I.freinCoeur*e.vx,d=o.k*(o.y-e.y)-I.freinCoeur*e.vy;if(i&&t<oi){const f=e.bx-(e.x-Math.sin(e.rot)*I.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*I.pointe*e.sy),p=Math.hypot(f,h)||1,m=f/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,v=p>r?Math.max(0,I.raideurQueue*(p-r)+I.freinQueue*y):0;u+=v*m,d+=v*g,e.tension=v,e.bvx=(e.bvx-v*m/I.masse*.25)*I.freinBalance,e.bvy=(e.bvy+(-(v*g)/I.masse+I.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(d+=s,e.tension=s);e.vx+=u*.25,e.vy+=d*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function nB(e,t){return e<I.arret?t*ht((e-$r)/(I.arret-$r)):e<_o?t-7:Math.max(.01,(t-7)*(1-ht((e-_o)/I.retrait)))}function oB(e,t,n,o,r,s){if(t<I.accroche||t>=_o)return null;if(t<oi){const i=r-e.vuX,a=s-e.vuY,l=Math.hypot(i,a)||1;return[e.vuX+i/l*5,e.vuY+a/l*5]}return[n/3,o/2-5-3*ht((t-oi)/I.formation)]}function rB(e,t,n,o,r,s){if(t<$r)return;const{qx:i,qy:a,qxAvant:l,qyAvant:u}=e;e.nee||(i.fill(r),l.fill(r),a.fill(s),u.fill(s),e.nee=!0);const d=I.queue*e.e,f=nB(t,d)/(Ot-1),h=oB(e,t,n,o,r,s);for(let p=1;p<Ot;p++){const m=(ge(i,p)-ge(l,p))*.985,g=(ge(a,p)-ge(u,p))*.985;l[p]=ge(i,p),u[p]=ge(a,p),i[p]=ge(i,p)+m,a[p]=ge(a,p)+g+.12}if(t>=I.arret-4&&t<I.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+d*.82,o+14*e.e);for(let g=Ot-7;g<Ot;g++){const y=(g-(Ot-8))/7;i[g]=ge(i,g)+O((p-ge(i,g))*.05,-3,3)*y,a[g]=ge(a,g)+O((m-ge(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Ot-1]=h[0],a[Ot-1]=h[1];else for(let p=1;p<Ot-1;p++)i[p]=ge(i,p)+(ge(i,p-1)+ge(i,p+1)-2*ge(i,p))*.3,a[p]=ge(a,p)+(ge(a,p-1)+ge(a,p+1)-2*ge(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Ot-1;m++){const g=ge(i,m+1)-ge(i,m),y=ge(a,m+1)-ge(a,m),v=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Ot-1&&h?0:1,w=M+b;if(!w)continue;const A=(v-f)/v/w;i[m]=ge(i,m)+g*A*M,a[m]=ge(a,m)+y*A*M,i[m+1]=ge(i,m+1)-g*A*b,a[m+1]=ge(a,m+1)-y*A*b}if(!(t<_o))for(let p=1;p<Ot;p++){const m=ge(i,p)-ge(i,p-1),g=ge(a,p)-ge(a,p-1),y=Math.hypot(m,g)||1e-4;y<=f||(i[p]=ge(i,p-1)+m/y*f,a[p]=ge(a,p-1)+g/y*f)}}function IM(e,t,n){const o=O((t-$r)/(I.arret-$r),0,1),r=n-I.tenue*e.e;return XD([e.x0,e.y0-6*I.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function B6(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===I.accroche&&(e.bx=ge(e.qx,Ot-1),e.by=ge(e.qy,Ot-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<$r){const g=ht((o-I.detache)/I.elan);e.y=e.y0-6*I.gonfle*g,e.largeur=e.large0*(1+I.gonfle*g)}else if(o<I.arret-6){const[g,y]=IM(e,o,n),[v,M]=IM(e,o-1,n);e.vx=g-v,e.vy=y-M,e.x=g,e.y=y,e.vise=O(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+I.gonfle);e.largeur=b+(I.largeur-b)*ht((o-$r)/(I.arret-$r))}else if(o<Ti){const g=eB(e,o,t,n);r=g.ecrase,s=g.effort,tB(e,o,n,g),e.largeur=I.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=T6(o-Ti,I.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=I.masse*I.pesanteur*e.e,l=o>=I.accroche&&o<_o,u=l?O((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const d=ht((o-Ec)/I.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*d),o>=Ec&&o<Ti&&(e.largeur=I.largeur*(1-.12*d));const f=O((o-I.hisse)/(hc-I.hisse),0,1)*I.coute;if(o<Ec?e.terni=f:o<Ti?e.terni=f+(.7-f)*d:e.terni=.7+.3*(i?.u??1),e.nee&&o>=I.arret-6&&o<Ti){const g=-Math.atan2(ge(e.qx,4)-ge(e.qx,0),Math.max(1,ge(e.qy,4)-ge(e.qy,0)))*.7;e.vise+=(O(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+I.penche*d;const h=o>=hc?ht((o-hc)/(oi-hc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/I.largeur;rB(e,o,t,n,e.x-Math.sin(e.rot)*I.pointe*e.sy*p,e.y+Math.cos(e.rot)*I.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=l?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=$r&&e.y>=I.largeur*.75&&(e.relais=o)}function sB(e,t,n){return e.t<oi?[e.vuX,e.vuY]:[t/3,n/2+ZD(e.t)]}const ut=Xo;function C2(e,t,n){return Math.max(t,Math.min(n,e))}function L2(e){const t=C2(e,0,1);return t*t*(3-2*t)}function UM(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,l=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+l*n[0]+u*o[0],i*e[1]+a*t[1]+l*n[1]+u*o[1]]}const iB=ut.dessous-ut.detache-ut.elan;function pm(e,t,n,o){const r=C2((e-ut.elan)/iB,0,1),s=r*r,i=[0,-6*ut.gonfle],a=[-20,110],l=[t+40,n-180],u=[t,n],[d,f]=UM(i,a,l,u,s),[h,p]=UM(i,a,l,u,Math.max(0,s-.03)),m=C2(Math.atan2(d-h,Math.max(.01,f-p))*-.6,-.5,.5),g=1+ut.gonfle+(o-1-ut.gonfle)*L2(r);return{dx:d,dy:f,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function aB(e,t,n,o){if(e<ut.elan){const m=L2(e/ut.elan),g=1+ut.gonfle*m;return{dx:0,dy:-6*ut.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=ut.flanche-ut.detache;if(e<r)return pm(e,t,n,o);const s=pm(r,t,n,o),i=pm(r-1,t,n,o),a=m=>(1-.85**m)/.15,l=ut.tombeDernier-ut.detache,u=Math.min(e,l)-r,d=L2(u/(l-r)),f=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+ut.penche*d,sx:f*(1-.12*d)*(1-.1*d),sy:f*(1-.12*d),a:1,terni:.6*d};if(e<l)return h;const p=T6(e-l,ut.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function cB(e){const t=c.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/ut.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function lB(e,t){if(ae())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-c.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(c.porteur=_M(c.width-30,-20,ut.largeur,t,c.width,c.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,l=s.top+s.height/2,u=r.classList.contains("rare");c.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+ut.sous-l,bas:i.bottom,porte:ut.largeur/s.width,ox:i.left-a,oy:i.top-l,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(c.porteur=_M(a-i.left,l-i.top,s.width,t,c.width,c.height))}let oc=null;function uB(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function R6(e){return e.dernier?aB(e.age,e.cx,e.cy,e.porte):cB(e)}function F6(){const e=c.sauveur,t=e?R6(e):null;if(!e||!t){oc?.remove(),oc=null;return}oc??=uB(),oc.style.height=`${e.bas}px`;const n=oc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function dB(){const e=c.sauveur;e&&(e.age++,R6(e)||(c.sauveur=null));const t=c.porteur;t&&(c.dlLock||B6(t,c.width,c.height),t.t>Ds.feuille&&(t.glisse+=uh.derive*c.currentSpeed*c.slowMul*c.tnScroll),t.t>=Ds.fin&&(c.porteur=null)),(oc||c.sauveur)&&F6()}function fB(){c.sauveur=null,c.porteur=null,F6()}const c0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],OM=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function hB(e){let t=OM[0]?.parts??{};for(const n of OM)e>=n.a&&(t=n.parts);return t}function pB(e,t){const n=c0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of c0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function QM(e,t){const n=c0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of c0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const mm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",NM=e=>e==="porte"||e==="serie";function K1(){return Math.max(c.currentSpeed,c.targetSpeed,.5)*c.bouVit}function $6(e){return Math.max(0,e-At)/2}function mB(e,t){return Math.max(0,e)*Ns*sb.allure+$6(t)}function gB(e,t){return Math.max(0,e-$6(t))/(Ns*sb.allure)}function yB(e){return e==="haut"?"bas":"haut"}function E2(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function bB(e,t){const n=c.dernierFendu;if(c.dernierFendu=!1,t===null||c.couloirsPassed<We.apres||n)return!1;c.dernierFendu=!0;const o=Be()<.5?"haut":"bas",r=t===1?Qn(We.distMin,We.distMax):Qn(We.foncerMin,We.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function xB(e,t){if(e.x-t.dist<=c.birdX+At+We.gardeFonce)return!1;const n=e.x-t.dist-We.libre;for(const o of c.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??me;if(o.x<e.x&&o.x+r>n)return!1}return!0}function vB(e,t){const n=e.x+(e.w??me),o=e.cy??0;let r=1/0;for(const s of c.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-We.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const l=gB(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*At-l*K1())}return r}function jM(e,t){return t.sens===-1&&!xB(e,t)&&(t.sens=1,t.dist=Qn(We.distMin,We.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,vB(e,t)),t.dist>=We.reculMin)}function MB(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-E2(t.t/We.recul))*t.dist}function GM(e){return e.x>c.birdX+At+We.garde}function zM(){return!c.injecting&&c.tnPhase==="none"}function wB(e,t){const n=e.w??me,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<We.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;c.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:We.eclatVie})}}function AB(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??me,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=yB(t.cote),t.etat="fini",wB(e,t.cote)}function kB(){const e=[];for(const t of c.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??me,r=n.sens===-1?We.declicFonce:We.declic;if(t.x+o/2>c.width*r)continue;zM()&&GM(t)&&jM(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=c.slowMul,n.t<We.presage)continue;zM()&&GM(t)&&jM(t,n)?AB(t,n,e):n.etat="fini"}else{const o=E2(n.t/We.recul);n.t=Math.min(We.recul,n.t+c.slowMul),t.x+=(E2(n.t/We.recul)-o)*n.dist*(n.sens??1),n.t>=We.recul&&(n.etat="fini")}}for(const t of e)c.obs.push(t);for(const t of c.eclatsFente)t.x+=t.vx*c.slowMul-c.currentSpeed*c.slowMul,t.y+=t.vy*c.slowMul,t.vx*=.94,t.vy*=.94,t.life-=c.slowMul;c.eclatsFente=c.eclatsFente.filter(t=>t.life>0)}const S2=["dot","square","diamond","bar"];function q6(e,t){const n=S2[Be()*S2.length|0];if(n==="bar"){const o=Qn(22,50),r=Qn(8,16);return Be()<.5?{t:n,x:c.width,y:e,w:o,h:r}:{t:n,x:c.width,y:e,w:r,h:o}}return{t:n,x:c.width,y:e,s:t}}function CB(e=!1){const t=8+Math.min(8,c.progress*.015)+Be()*12,n=22,o=q6(n+Be()*(c.height-2*n),t);SB(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=c.width,o.pauseLeft=0),c.obs.push(o)}function LB(e,t){const{width:n,height:o}=c,r=K1();let s=null,i=0;for(const g of c.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??me)<=c.birdX-At)continue;const y=MB(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(c.birdX+At))/r,l=s?Math.max(0,i+(s.w??me)-(c.birdX-At))/r:0,u=a-Math.max(sb.reaction,l),d=s?s.cy??o/2:c.birdY,f=mB(u,e),h=Math.max(t,d-f),p=Math.min(o-t,d+f);if(h<=p)return[h,p];const m=O(d,t,o-t);return[m,m]}function P2(e,t,n,o){let r=[[t,n]];for(const[l,u]of o){const d=[];for(const[f,h]of r){if(u<=f||l>=h){d.push([f,h]);continue}l>=f&&d.push([f,l]),u<=h&&d.push([u,h])}r=d}if(!r.length)return null;const s=r.reduce((l,[u,d])=>l+(d-u),0);let i=e*s;for(const[l,u]of r){if(i<=u-l)return l+i;i-=u-l}const a=r[r.length-1];return a?a[1]:null}function _6(e){return!e.dead&&!e.bouncy&&S2.includes(e.t)}function EB(e,t,n){const o=h2.garde;return n>e.x-o&&t<e.x+(e.w??me)+o}function SB(e,t){const[n,o,r,s]=Hi(e),i=(s-o)/2,a=[];for(const m of c.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!EB(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-At,g+y/2+i+At])}const l=i0()<m2.jusqua?PB():[];if(!a.length&&!l.length)return;const u=c.height,d=m2.ecart*u,f=((e.y??0)-t)/(u-2*t),h=l.map(m=>[m-d,m+d]),p=P2(f,t,u-t,[...a,...h])??P2(f,t,u-t,a);p!==null&&(e.y=p)}function PB(){const e=[];for(let t=c.obs.length-1;t>=0&&e.length<m2.voisins;t--){const n=c.obs[t];!n||!_6(n)||n.x<=c.birdX||e.push(n.y??0)}return e}function T2(e,t){const[n,o]=LB(e,t),r=Be(),s=c.width,i=c.obs.filter(u=>{if(!_6(u))return!1;const[d,,f]=Hi(u);return f>s-h2.garde&&d<s+me+h2.garde}),a=i.map(u=>{const[,d,,f]=Hi(u);return[d-e-At,f+e+At]}),l=P2(r,n,o,a)??n+r*(o-n);for(const u of i){const[,d,,f]=Hi(u);if(f<=l-e-At||d>=l+e+At)continue;const h=l-e-At-f,p=l+e+At-d,m=d+h>=0,g=f+p<=c.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return l}function TB(e=null){const t=O(c.currentGap+(Be()-.5)*20,60,180),o=T2(t/2,t/2+8),r={t:"couloir",x:c.width,w:me,cy:o,gap:t},s=bB(r,e);return c.obs.push(r),s}function DB(e=!1){const{width:t,height:n}=c,o=8;if(e){const l={ok:0,total:3},u=110;let d=null;for(let f=0;f<3;f++){const h=Qn(50,100),m=h/2+20,g=d===null?T2(h/2,m+o):O(d+(Be()<.5?-1:1)*Qn(30,60),m+o,n-m-o);d=g,c.obs.push({t:"gate",x:t+f*u,w:me,cy:g,gap:h,half:m,scored:!1,flash:0,series:l,sLast:f===2})}c.porteCD=KP,c.serieCD=ZP;return}let r=130-Math.min(70,c.progress*.05)-Be()*55;r=O(r,40,130);const i=r/2+20,a=T2(r/2,i+o);c.obs.push({t:"gate",x:t,w:me,cy:a,gap:r,half:i,scored:!1,flash:0})}const I6=2;function U6(){const e=O(O6(40),50,110),t=Math.max(40,e-60);return Qn(t,e)}function O6(e){return(c.width-(c.birdX+e))/K1()-I6}function VM(e,t){return Math.max(1,Math.min(Qn(45,90),Q6(e,t)))}function Q6(e,t){const n=K1()+Math.max(0,-t);return(e-(c.birdX+40))/n-I6}function N6(e){const t=Math.max(1,Q6(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function j6(e,t){const n=e+Be()*(c.height-2*e);return t?t.hauteur(n,e):n}function Sf(e="simple",t){const{dirs:o}=xh("bomb");c.obs.push({t:"bomb",x:c.width,y:j6(22,t),life:0,fuse:t?t.meche():U6(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Pf(e="simple",t){const{dirs:o}=xh("bombsq");c.obs.push({t:"bombsq",x:c.width,y:j6(30,t),life:0,fuse:t?t.meche():U6(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function JM(e=!1){c.obs.push({t:"heart",x:c.width,y:22+Be()*(c.height-44),s:e?pM*Zt.taille:pM,...e?{rare:!0,battu:0}:{}})}function BB(){const e=me+10,{relic:t,braise:n,width:o}=c;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of c.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const gm=.02,RB=.03*Zt.part;function FB(){return c.coups!==c.coupsVus&&(c.coupsVus=c.coups,c.coeurApres=i0()+eT),i0()<c.coeurApres}function $B(){hi("decor");const e=Be(),t=FB();if(e<gm)return c.lives<Kn&&!t?JM():c.lives===Kn&&e<RB&&l6("coeurRare")?JM(!0):YM(HM(e/gm));YM(HM(G6(e,gm,1)))}function G6(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const WM=3;function HM(e){const t=hB(i0()),n=QM(e,t),o=c.couloirCD<=0?c.mursDus.shift():void 0;if(o)return mm(n)&&c.mursDus.length<WM&&c.mursDus.push(n),o;const r=u=>u==="serie"&&c.serieCD>0;if(c.porteDue&&c.porteCD<=0){const u=c.porteDue;return c.porteDue=NM(n)&&!r(n)?n:null,u}const s=u=>mm(u)&&c.couloirCD>0||NM(u)&&c.porteCD>0||r(u);if(!s(n))return n;mm(n)?c.mursDus.length<WM&&c.mursDus.push(n):r(n)||(c.porteDue??=n);const i={};for(const u of c0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,l]=pB(n,t);return QM(G6(e,a,l),i)}function YM(e){switch(e){case"flottant":case"retour":return CB(e==="retour");case"porte":case"serie":return DB(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=c.fenteDue);const n=TB(t);t!==null&&(c.fenteDue=n?null:t),c.couloirCD=70;return}case"bombe":return Sf("simple");case"gigogne":return Sf("gigogne");case"muette":return Sf("muette");case"carree":return Pf("simple");case"carreeGigogne":return Pf("gigogne");case"carreeMuette":return Pf("muette")}}function qB(e){const{tn:t}=c;if(!t)return;hi("afflux");const n=26,o=n+Be()*(c.height-2*n),r=q6(o,e*Qn(.31,.69));r.x=c.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Be()<.5?-1:1)*Qn(.42,.84),l=Math.atan2(i,s)+a,u=Qn(1.9,3.6);r.vx0=Math.cos(l)*u,r.vy0=Math.sin(l)*u,c.obs.push(r)}function D2(e){return e.trem!==void 0}function Sb(e,t=yr){const n=D2(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let l=0;l<t.motes;l++){const u=(e.bob*.1*o+l/t.motes)%1,d=s+(i-s)*(1-u)*r,f=e.bob*.35*o+u*1.4+l*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(f)*d,y:e.y+Math.sin(f)*d,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function z6(e,t=yr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Tf(e,t=ua,n=yr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),l=parseInt(it.slice(i,i+2),16);return Math.round(a+(l-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function V6(e,t=yr,n=ua){for(const o of Sb(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);c.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&c.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const _B=Math.max(yr.terniT,rr.terniT);function IB(){const e=c.currentSpeed*c.slowMul*c.tnScroll;if(c.motesRejetees.length){for(const t of c.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;c.motesRejetees=c.motesRejetees.filter(t=>t.age<t.vie)}if(c.ondes.length){for(const t of c.ondes)t.x-=e,t.age++;c.ondes=c.ondes.filter(t=>t.age<t.vie)}for(const t of c.obs)t.terni!==void 0&&t.terni<_B&&t.terni++}const UB=[1,1.5,2];let Z1=1;function ioe(){return Z1}function aoe(e){UB.includes(e)&&(Z1=e)}function J6(e){return e*Z1}function OB(e){return e/Math.sqrt(Z1)}let W6=at.echos;function QB(){return W6}function coe(e){W6=e}const NB={onde:!0,traine:!0,tour:!0,surLeVol:!0,desLaMontee:!0};let B2={...NB};function H6(){return B2}function loe(e){B2={...B2,...e}}function jt(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Y6=4,Sc=512,Jn=96,X6=1.5,XM=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],jB=7,GB=9.4,K6=.9,Z6=1.6,KM=Math.PI*2,ep=sT;function zB(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function VB(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const JB=1+ep.irregulier*(K6+Z6),ZM=new Map;function WB(e){let t=ZM.get(e);if(t)return t;t=new Float32Array(Sc*Jn);const n=XM.map(([s,i],a)=>({m:s,a:i,p:jt(7,e,a,0)*KM,w:(jt(7,e,a,1)-.5)*GB})),o=XM.reduce((s,[,i])=>s+i,0),r=Array.from({length:jB},(s,i)=>({th:jt(7,e,10+i,0)*KM,l:.12+jt(7,e,10+i,1)*.25,u0:jt(7,e,10+i,2),ul:.25+jt(7,e,10+i,3)*.4}));for(let s=0;s<Sc;s++){const i=VB(s/Sc*4);for(let a=0;a<Jn;a++){const l=a/(Jn-1)*X6;let u=0;for(const f of n)u+=f.a*Math.sin(f.m*i+f.p+f.w*l);let d=0;for(const f of r){const h=Math.atan2(Math.sin(i-f.th),Math.cos(i-f.th));d=Math.max(d,Math.exp(-((h/f.l)**2))*Math.exp(-(((l-f.u0)/f.ul)**2)))}t[s*Jn+a]=1+ep.irregulier*(K6*u/o+Z6*d)}}return ZM.set(e,t),t}function HB(e,t,n,o){const r=WB(e),s=zB(t,n)/4*Sc,i=Math.min(Jn-1.001,Math.max(0,o/X6*(Jn-1))),a=Math.floor(s)%Sc,l=(a+1)%Sc,u=Math.floor(i),d=s-Math.floor(s),f=i-u,h=r[a*Jn+u]+(r[l*Jn+u]-r[a*Jn+u])*d,p=r[a*Jn+u+1]+(r[l*Jn+u+1]-r[a*Jn+u+1])*d;return h+(p-h)*f}function YB(e,t,n,o){return Math.min(1,e8(e,t,n,o))**(1/ep.lent)}function e8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(HB(o,e,t,r/n)*n)}function XB(e,t){return Math.min(1,Math.max(0,e)/(JB*t))**(1/ep.lent)}const KB=32,l0=4,Ve=Math.round(at.de/N),ZB=Math.round(at.fin/N)-Ve,Bs=(()=>{const e=at.accelere,t=Math.max(N,e.fin-Ve*N),n=ZB*N,o=Math.LN2/e.doublement,r=Math.max(0,(n-t)/(Math.expm1(o*t)/o-t)),s=a=>(a+r*(Math.expm1(o*a)/o-a))/n,i=[0];for(let a=1;;a++){const l=s(a*N);if(i.push(Math.min(1,l)),l>=1)break}return Float64Array.from(i)})();function t8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Bs.length-1;for(;o-n>1;){const i=n+o>>1;Bs[i]<=t?n=i:o=i}const r=Bs[n],s=Bs[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function eR(e){const t=e-Ve;if(t<=0)return 0;const n=Bs.length-1;if(t>=n)return 1;const o=Math.floor(t);return Bs[o]+(Bs[o+1]-Bs[o])*(t-o)}function n8(e){return Ve+Math.round(t8(e))}function tR(e){return Ve+Math.floor(t8(e)-1e-6)}function Ir(){return n8(1)}const o8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function r8(e){return at.pas*e/375}function s8(e,t,n,o,r){const s=e>0&&e<n?(jt(l0,e,t,0)-.5)*at.bouge*r:0,i=t>0&&t<o?(jt(l0,e,t,1)-.5)*at.bouge*r:0;return[e*r+s,t*r+i]}function nR(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const zl=new Map;function Pb(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=zl.get(o);if(r!==void 0)return r;let s=nR(e,t,n);for(let i=0;i<3;i++){let a=0;const l=(u,d)=>{a=Math.max(a,e8(u-n.x,d-n.y,s,Y6))};for(let u=0;u<=120;u++){const d=u/120;l(d*e,0),l(d*e,t),l(0,d*t),l(e,d*t)}for(let u=1;u<40;u++)for(let d=1;d<24;d++)l(u/40*e,d/24*t);a>0&&(s*=a)}return zl.size>=4&&zl.delete(zl.keys().next().value),zl.set(o,s),s}function e3(e,t,n){const o=at.proche*e+(1-at.proche)*jt(l0,t,n,2);return n8(o)}function t3(e,t,n,o,r,s,i){const a=e.ny,l=Math.min(t,n+r),u=Math.min(a,o+r),d=n*(a+1)+o,f=l*(a+1)+o,h=(e.sx[d]+e.sx[f]+e.sx[f+u-o]+e.sx[d+u-o])/4,p=(e.sy[d]+e.sy[f]+e.sy[f+u-o]+e.sy[d+u-o])/4;return YB(h-s.x,p-s.y,i,Y6)}function*i8(e,t,n,o,r,s=1/0){const i=e.ny,a=at.bloc;for(let l=0;l<t;l+=a){l&&l/a%s===0&&(yield);for(let u=0;u<i;u+=a){const d=t3(e,t,l,u,a,n,o);if(d>=at.morceaux){const f=e3(d,l,u);for(let h=l;h<Math.min(t,l+a);h++)for(let p=u;p<Math.min(i,u+a);p++)r(h,p,f,h===l&&p===u?a:0);continue}for(let f=l;f<Math.min(t,l+a);f++)for(let h=u;h<Math.min(i,u+a);h++)r(f,h,e3(t3(e,t,f,h,1,n,o),f,h),1)}}}function oR(e){for(;;){const t=e.next();if(t.done)return t.value}}const Vl=new Map,rR=4;function sR(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Vl.get(o);if(r)return r;const s=r8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),l=Pb(e,t,n),u=new Float64Array((i+1)*(a+1)),d=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=s8(p,m,i,a,s);u[p*(a+1)+m]=g,d[p*(a+1)+m]=y}const f=new Int32Array(i*a);oR(i8({ny:a,sx:u,sy:d},i,n,l,(p,m,g)=>{f[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:f};return Vl.size>=rR&&Vl.delete(Vl.keys().next().value),Vl.set(o,h),h}function iR(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function aR(e,t,n,o,r,s=!1){const i=sR(n,o,r),a=iR(i,e,t);if(!s)return i.tb[a];const l=a%i.nx,u=(a-l)/i.nx;let d=1/0;for(let f=Math.max(0,l-1);f<=Math.min(i.nx-1,l+1);f++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)d=Math.min(d,i.tb[h*i.nx+f]);return d}function*cR(e,t,n,o,r,s=2e3){const i=r8(t),a=Math.max(1,Math.ceil(e/i)),l=Math.max(1,Math.ceil(t/i)),u=a*l,d=new Float32Array((a+1)*(l+1)),f=new Float32Array((a+1)*(l+1)),h=Math.max(1,Math.floor(s/(l+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let T=0;T<=l;T++){const[S,P]=s8(L,T,a,l,i);d[L*(l+1)+T]=S,f[L*(l+1)+T]=P}}const p=Ve,m=Ir()-p,g=Pb(e,t,n),y=new Int32Array(u),v=new Uint8Array(u);yield*i8({ny:l,sx:d,sy:f},a,n,g,(L,T,S,P)=>{y[L*l+T]=S,v[L*l+T]=P},Math.max(1,Math.floor(s/(at.bloc*l))));const M=new Uint8Array(u),b=Math.min(1,r);let w=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const T=Math.floor(L/l),S=L-T*l,P=T*(l+1)+S,F=(T+1)*(l+1)+S,B=(d[P]+d[F]+d[F+1]+d[P+1])/4;(f[P]+f[F]+f[F+1]+f[P+1])/4;const $=y[L];if(v[L]){const _=v[L]===1?b*at.envolFin:b;M[L]=jt(l0,T,S,3)<_?1:0}S===l-1&&Math.abs(B-e/2)<KB+i&&(w=Math.max(w,$))}const A=new Int32Array(m+2);for(let L=0;L<u;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const C=A.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[C[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:l,sx:d,sy:f,tb:y,envol:M,bloc:v,ordre:E,debut:A,basFini:w}}function a8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function lR(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),l=r*(e.ny+1)+s,u=i*(e.ny+1)+s,d=a-s;n[0]=e.sx[l],n[1]=e.sy[l],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+d],n[5]=e.sy[u+d],n[6]=e.sx[l+d],n[7]=e.sy[l+d]}function uR(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ve+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function dR(e,t){const n=Math.floor(t/e.ny);return Math.floor(jt(l0,n,t-n*e.ny,4)*4294967296)}function fR(e){if(e<Ve)return 0;const t=Math.max(at.lisere.min/N,at.lisere.part*(Ir()-Ve));return o8((e-Ve)/t)}function R2(e){return e<Ve?0:o8((e-Ve)/(at.zephyr/N))}function hR(e,t){return t>=e.basFini}function pR(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;a8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Du=(e,t,n)=>Math.max(t,Math.min(n,e)),ym=(e,t,n)=>e+(t-e)*n,Tb=e=>{const t=Du(e,0,1);return t*t*(3-2*t)},os=Math.round(oe.montee/N),c8=Math.round((oe.montee+oe.effondrement)/N);function mR(e){const t=1-oe.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(oe.accel*o)-1)/(Math.exp(oe.accel)-1)}function gR(e){const t=Math.log(1+e*(Math.exp(oe.accel)-1))/oe.accel,n=1-oe.douceur,o=t*(1-oe.douceur/2);return o<=n?o:n+(1-n)*(1-Math.sqrt(Math.max(0,1-2*(o-n)/(1-n))))}const u0=oe.effondrement+oe.entree;function yR(){const e=oe.seuil,t=oe.ecranRef,n=ld({x:0,y:0,w:t*667/375,h:t}),o=Math.log(e.r*n/oe.rMontee)/Math.log(n/oe.rMontee),r=oe.montee+u0,s=Math.min(oe.montee+gR(o)*u0,r-e.duree/2-e.marge),i=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/N);return{a:s-e.duree/2,milieu:s,duree:e.duree,horloge:e.duree+i*N,ajout:i}}const Mt=yR(),rs=Math.round((oe.montee+u0)/N)+Mt.ajout;function gt(e){const t=e*N;if(t<=Mt.a)return e;const n=t-Mt.a;if(n>=Mt.horloge)return e-Mt.ajout;const o=Mt.duree/Mt.horloge,r=Math.PI*n/Mt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Mt.a+Mt.duree*i/Math.PI)/N}const Ga={milieu:Mt.milieu,b:Mt.a+Mt.duree};function bR(e){const t=gt(e)*N-Mt.a;return t>0&&t<Mt.duree?Math.sin(Math.PI*t/Mt.duree)**2:0}const Ba=Math.round((Mt.a+Mt.horloge/2)/N);function l8(e){const t=gt(e)*N;return 1-Tb((t-(Mt.milieu-oe.seuil.eteint))/oe.seuil.eteint)}const xR=Math.round(at.de/N);function u8(e){return Tb((gt(e)*N-oe.montee)/u0)}function vR(e){const t=gt(e)*N;if(t<oe.montee)return{phase:"montee",part:Math.max(0,t/oe.montee)};const n=t-oe.montee;if(n<oe.effondrement)return{phase:"effondrement",part:n/oe.effondrement};const o=n-oe.effondrement;return o<oe.entree?{phase:"entree",part:o/oe.entree}:{phase:"tube",part:0}}function br(e){const t=gt(e)*N;return{montee:Du(t/oe.montee,0,1),effondrement:Du((t-oe.montee)/oe.effondrement,0,1),entree:Du((t-oe.montee-oe.effondrement)/oe.entree,0,1)}}function ld(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function MR(e,t,n){const o=br(e).montee,r=t.h/oe.ecranRef,s=oe.rMontee*r,i=ld(t,n);let a=e>0?ym(2*r,s,o**1.3):0;const l=Du((gt(e)*N-oe.montee)/u0,0,1);l>0&&(a=s*Math.pow(i/s,mR(l)));const u=Tb(l);return{x:ym(t.x+t.w*oe.x,n.x,u),y:ym(t.y+t.h*oe.y,n.y,u),r:a}}const F2=Ie.cadre,wR=(e,t,n)=>Math.max(t,Math.min(n,e)),Xd=(e,t,n)=>e+(t-e)*n,Pc=Ve,d8=rs-Math.round(F2.avance/N),f8=rs-1,AR=1.5;function kR(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=wR(t,0,Math.min(s,i)/2),l=[],u=(f,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-f,m-h)/n));for(let y=0;y<g;y++)l.push({x0:Xd(f,p,y/g),y0:Xd(h,m,y/g),x1:Xd(f,p,(y+1)/g),y1:Xd(h,m,(y+1)/g),arc:null})},d=(f,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,v=p+(g+1)/m*Math.PI/2;l.push({x0:f+a*Math.cos(y),y0:h+a*Math.sin(y),x1:f+a*Math.cos(v),y1:h+a*Math.sin(v),arc:{cx:f,cy:h,r:a,a0:y,a1:v}})}};return u(o+a,r,o+s-a,r),d(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),d(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),d(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),d(o+a,r+a,Math.PI),l}function CR(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function LR(e,t,n,o){return e.map((r,s)=>{const i=CR(r);return{...r,tb:Math.min(f8,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:jt(5,s,0,1)<Math.min(1,F2.envol*J6(F2.densite))}})}function ER(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(f=>Math.hypot(f.x1-f.x0,f.y1-f.y0)),l=a.reduce((f,h)=>f+h,0)||1,u=[];let d=0;for(const f of a)u.push((d+=f)/l);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let d=0,f=r.length-1;for(;d<f;){const p=d+f>>1;r[p]<u?d=p+1:f=p}const h=e[d];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(f8,Math.max(i.tb,n))}})}function SR(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const gi=(e,t,n)=>Math.max(t,Math.min(n,e)),PR=(e,t,n)=>e+(t-e)*n,zt=e=>{const t=gi(e,0,1);return t*t*(3-2*t)};function TR(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let l=0;l<28;l++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const DR=TR(.2,.7,.3,1),zs=ye.monts,Dn=ye.zephyr,$2=zs.traversee+zs.descente,Db=[0,1,2,3].map(e=>zs.debut+e*zs.ecart),q2=Dn.naissanceDebut,_2=q2+Dn.naissanceDuree,I2=_2+Dn.voyage,h8=I2+Dn.deroule,Tl=h8+Dn.plane,BR=ye.ciel.debut+ye.ciel.duree,Ko=Math.max(Db[3]+$2+zs.sechage,ye.bandeau.debut+ye.bandeau.echelon+ye.bandeau.fondu,ye.cadre.debut+ye.cadre.fondu,Tl+.3,BR+ye.page.lavage+ye.page.retardVrai),RR=gi(ye.reserve.extinction,Tl,Ko-.3),p8={main:Tl},FR=Math.round(Ko*60);function wh(e,t){const n=ye.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=gi((e-n.debut)/n.duree,0,1),a=.7*i+.3*zt(i);return{y:r+(s-r)*a,e:a}}function $R(e,t){const n=ye.ciel;let o=n.debut,r=n.debut+n.duree;if(wh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;wh(i,t).y<e?o=i:r=i}return r}function Bb(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Ah=Math.PI*2,qR=Ah*Bb(5,1,2,3),_R=Ah*Bb(5,4,5,6);function IR(e,t){return ye.ciel.ondulation*t*(1/3*Math.sin(Ah*e/(60*t)+qR)+2/3*Math.sin(Ah*e/(220*t)+_R))}function m8(e){return zt((e-ye.ciel.debut)/ye.ciel.duree)}function g8(e){return 1-m8(e)}function UR(e,t,n,o,r){const s=Db[e];if(t<s)return null;const i=(t-s-$2)/zs.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),l=gi((t-s)/$2,0,1),u=a*zs.traversee/zs.descente,d={D:(a+u)*(1-Math.pow(1-l,1.6)),K:u/n};return i<0?{sec:!1,front:d,mouille:1,brume:0,seche:!1}:{sec:!1,front:d,mouille:(1-i)*(1-i),brume:zt(i),seche:!0}}function OR(e,t){return gi((t-Db[e])/.5,0,1)}function QR(e,t,n,o){const r=$R(t,n)+(o?ye.page.retardVrai:0);return gi((e-r)/ye.page.lavage,0,1)}function U2(e){return 1-zt((e-.15)/.4)}const NR=10.5;function jR(e){if(e>=Ko)return null;const t=RR,n=1-zt((e-t)/(.6*(Ko-t))),o=1-zt((e-(t+.3*(Ko-t)))/(.7*(Ko-t))),r=ye.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function GR(e,t,n,o,r=1){if(e<q2)return null;const s=Dn.naissanceRayon/NR,i=jR(e),a=n,l=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Dn.arc*l+20*r)},d=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),v=Math.hypot(g,y)||1;return[g/v,y/v]},f={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<_2){const p=zt((e-q2)/Dn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=zt(p);return{...f,x:t.x,y:t.y,echelle:m,peur:Dn.peur,regard:d(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<I2){const p=zt((e-_2)/Dn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...f,x:g,y,echelle:PR(s,1,p),peur:Dn.peur*(1-p),regard:d(g,y)}}if(e<h8){const p=(e-I2)/Dn.deroule,m=zt(p),g=d(a.x,a.y);return{...f,x:a.x,y:a.y-Dn.souffle*r*Math.sin(Math.PI*gi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Tl?a:o;return{...f,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function zR(e,t,n){const o=zt((e-.6)/.4);if(o<=0)return null;const r=1-zt((e-(Ko-.3))/.3),s=ye.reserve,i=e<Tl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Ko?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function VR(e,t,n,o=!1){const r=ye.bandeau;return o?n>=r.debut?1:0:DR((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function y8(e,t=!1){const n=ye.cadre;return t?e>=n.debut?1:0:zt((e-n.debut)/n.fondu)}function JR(e){return gi((e-Tl)/ye.stick,0,1)}function WR(e){return e<ye.rampe?0:zt((e-ye.rampe)/(Ko-ye.rampe))}function HR(e){return 1-zt((e-(Ko-ye.pluie))/ye.pluie)}function Ra(e=c){return e.gcPhase!=="none"}function Oi(e=c){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function YR(e=c){return e.gcPhase==="montee"&&e.gcT>=xR||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function fr(e,t=c){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ss(e=c){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*N:0}function O2(e=c){return e.gcPhase==="retour"&&ss(e)>=p8.main}const bm=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function d0(e){const t=br(e),n=Fe.zephyr,o=Math.max(bm((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,bm(t.effondrement/n.peurEn));return o+(n.peurTube-o)*bm((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function XR(e=c){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return WR(ss(e));case"effondrement":return 1-br(e.gcT).effondrement;default:return 0}}function ri(e=c){return e.gcPhase==="retour"?m8(ss(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-u8(e.gcT)}function KR(e=c,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Pc+Ie.relais;case"retour":return y8(ss(e),t)<1;default:return!0}}function Jc(e,t=c){return Oi(t)||Ra(t)&&t.gcPremier.coupe[e]}function ZR(e,t=c){const n=t.gcPremier.depart[e];if(!Ra(t)||n<0)return null;const o=(t.gcT-n)*N/Ie.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Wc(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(_e.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function tp(){return Math.min(c.width,c.height)}function Gt(){return tp()*tn.coeur/ib}function eF(){return tp()*.174}function Rb(){return tp()*tn.portee/ib}function n3(){return tp()*tn.rupture/ib}function tF(){return c.currentSpeed*(tn.vit/2.4)}function Hc(e){const{tn:t,tnScroll:n}=c;if(!t)return n;const o=O((e-t.x)/eF(),0,1);return n+(1-n)*o}function zr(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function nF(e,t,n){i6(e,t,n)}function b8(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Q2(e,t){const n=e.w??me,o=id(e,c.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const l=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<l;u++)t.push(b8(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/l),n*(.2+Math.random()*.2)))}}function Vr(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function o3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,l=e.x+(e.w??me)/2,u=e.cy??0,d=Math.cos(i),f=Math.sin(i),h=(t-l)*a,p=(n-u)*a,m=Math.max(.05,c.slowMul);let g=(e.x-(e.pvx??e.x))/m+c.currentSpeed*Hc(e.x),y=(u-(e.pvy??u))/m;const v=7;g=Math.max(-v,Math.min(v,g)),y=Math.max(-v,Math.min(v,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:l+h*d-p*f,y:u+h*f+p*d,tnR:i,vx0:g+s*f*M+(Math.random()-.5)*.3,vy0:y-s*d*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),Vr(b)}function oF(e,t){const n=e.x+(e.w??me)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,l=o+s/2,u=o+r;a-i>3&&t.push(o3(e,n,(i+a)/2,e.w??me,a-i,1)),u-l>3&&t.push(o3(e,n,(l+u)/2,e.w??me,u-l,-1))}function np(){const{braise:e}=c;e&&(rr.tremble>0?e.trem=0:x8())}function x8(){const{braise:e}=c;if(!e)return;const t=rr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);c.obs.push(Vr({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);c.obs.push(Vr({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}V6(e,t,la),c.braise=null}function rF(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Vr({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Dl(){const{relic:e}=c;e&&(yr.tremble>0?e.trem=0:v8())}function v8(){const{relic:e}=c;if(!e)return;const t=yr,n=e.s*.6-G1/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);c.obs.push(Vr({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const l=r+s*o;for(let u=0;u<t.eclats;u++){const d=l+(Math.random()-.5)*.5,f=t.ecart*(1.1+Math.random()*.9);c.obs.push(Vr({t:"mote",x:e.x+Math.cos(d)*n,y:e.y+Math.sin(d)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(d)*f,vy0:Math.sin(d)*f}))}}V6(e),c.relic=null}function sF(){const{width:e,height:t}=c;if(c.tnPhase==="none"){!c.injecting&&!gb(c)&&(c.tnTimer--,c.tnTimer<=0&&(c.tnPhase="warn",c.tnWarn=0,Dl(),np())),c.tnScroll+=(1-c.tnScroll)*.03;return}if(c.tnPhase==="warn"){c.tnWarn+=c.slowMul;const r=Math.min(1,c.tnWarn/Cf),s=e+Gt()+40,i=t*.5,a=s-c.birdX,l=i-c.birdY,u=Math.hypot(a,l)||.001,d=tn.fond*r*c.slowMul;c.birdX=Math.min(e-Se,c.birdX+a/u*d),c.birdY=O(c.birdY+l/u*d,en+Se,t-en-Se);const f=Math.min(1,c.tnWarn/Cf);c.tnScroll=1-(1-hM)*(1-(1-f)*(1-f)),c.tnWarn>=Cf&&(c.tn={x:e+Gt()+40,y:t*.5,ring:0,fade:1},c.tnPhase="active");return}const n=c.tn;if(!n)return;n.x-=tF()*c.slowMul;const o=(c.birdY-n.y)*.04;n.y+=O(o,-.5,tn.chase)*c.slowMul,n.y=O(n.y,Gt(),t-Gt()),n.ring+=.05*c.slowMul,n.x<-Gt()*.5&&(n.fade=Math.max(0,n.fade-c.slowMul/qP)),c.tnScroll=1-(1-hM)*n.fade,n.fade<=0&&(c.tn=null,c.tnPhase="none",rd(c,"tn"))}function iF(e){const{tn:t,width:n,height:o}=c;if(!t)return!1;const r=t.x-c.birdX,s=t.y-c.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Rb()),l=Math.max(0,tn.force-tn.fond),u=(tn.fond+l*Math.pow(a,tn.courbe))*t.fade*c.slowMul;return c.birdX+=r/i*u,c.birdY+=s/i*u,c.birdX=O(c.birdX,Se,n-Se),c.birdY=O(c.birdY,en+Se,o-en-Se),i<Gt()?c.invulnTimer>0||E6.actif?(c.birdX=O(c.birdX-r/i*(Gt()+6),Se,n-Se),c.birdY=O(c.birdY-s/i*(Gt()+6),en+Se,o-en-Se),!1):(e(),!0):!1}function r3(e,t,n){i6(e,t,n)}function aF(){const{obs:e,height:t}=c;for(const n of e){if(n.dead||n.t==="couloir"||fr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Hi(n);for(let l=0;l<2;l++)for(const u of e){if(u.dead||u.t!=="couloir"||fr(u))continue;const d=s-(u.x-(u.pvx??u.x)),f=u.cy??0,h=i-(f-(u.pvy??f));for(const p of id(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],v=p[3]-a[1];let M,b,w,A;d>.001?(M=m,b=-1):d<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=v,A=1):y<v?(w=y,A=-1):(w=v,A=1),M<=w?(r3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&N6(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(r3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=Hi(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function cF(){const{tn:e}=c;if(!e)return;const t=Rb()*1.1,n=Gt(),o=[];for(const r of c.obs){if(r.dead||zr(r))continue;const s=e.x-bb(r),i=e.y-xb(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){s3(r)&&(Q2(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*tn.frag*.06*c.slowMul,(a<n3()||r.fat>=1||s3(r))&&(Q2(r,o),r.dead=!0);continue}const l=1-a/t,u=6*Math.pow(l,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let d=s/a,f=i/a;if((r.plaqT??0)>0){const h=d*(r.plaqX??0)+f*(r.plaqY??0);if(h<0){d-=h*(r.plaqX??0),f-=h*(r.plaqY??0);const p=Math.hypot(d,f);p>1e-4?(d/=p,f/=p):(d=0,f=0)}}if(r.libre){const h=Math.min(1,.13*c.slowMul);if(r.vx0=(r.vx0??0)+(d*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(f*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*l*(r.sens??1)*c.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(l,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*c.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){rF(r,o),r.dead=!0;continue}}}else nF(r,d*u*c.slowMul,f*u*c.slowMul);if(r.t==="gate"&&a<n3()){oF(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*c.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,c.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)c.obs.push(r)}function s3(e){const t=e.w??me;return e.x+t>c.width||e.x<c.birdX+fM.devant?!1:(e.lez=(e.lez??0)+c.slowMul,e.lez>=fM.pas)}function lF(){const{tn:e}=c;c.tnPhase==="active"&&e&&e.fade>=1&&e.x>c.width*.42&&!c.injecting?--c.tnAffluxT<=0&&(qB(Gt()),c.tnAffluxT=$P):c.tnAffluxT=0}const Kd=()=>{},yi={onDeath:Kd,onLaunch:Kd,onRelicCaptured:Kd,onStake:Kd};function M8(e){Object.assign(yi,e)}const w8={relics:!1};function Bu(e){return`Niveau ${e}`}const A8=[1,1.5,2,2.5,3];function f0(e){return A8[e-1]??1}function Yc(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const uF=120,k8=uF+350,dF=600,fF=1e3,hF=k8+dF+fF,Zd=new WeakMap;function pF(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function mF(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Zd.set(e,(Zd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const l=e.querySelector(":scope > .g-over-title");e.insertBefore(o,l??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Bu(t),o.append(r),o.setAttribute("aria-label",n?`${Bu(t)} réussi`:Bu(t)),!(e instanceof HTMLElement))return;const s=e,i=Zd.get(s)??0,a=()=>Zd.get(s)===i&&s.isConnected;pF(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},k8)})}function gF(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function is(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let l=0;l<n;l++)a+=`<span class="heart${l<i?" off":" on"}${l<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Fa(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&mF(o,H.active?H.level:null,t)}let N2=-1,kh=-1,h0=-1,j2=null,pc=Kn;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Zn=null;const fa=()=>D("taw")?.querySelector(".g-head h2")??null;function ir(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){te(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function yF(){N2=-1,kh=-1,h0=-1,j2=null,pc=Kn,$b()}function op(){const e=Math.floor(c.score);e!==N2&&(N2=e,ir("tawScore",e));const t=Math.floor(c.souffle);t!==kh&&(kh=t,ir("tawSouffle",t));const n=c.avale.rougit>0;n!==j2&&(j2=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,c.lives);o!==h0&&(h0=o,Jr())}function Jr(){const e=Math.max(0,c.lives);e>Kn&&(pc=yb),is("tawLives",e,pc,pc-Kn),Fb(),pc>Kn&&e<=Kn&&MF()}function Fb(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function C8(){const e=fa();if(!e)return[];if(Zn===null){Zn=e.textContent??"",e.setAttribute("aria-label",Zn),te(e);for(const t of Zn){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function G2(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Fb();return;case"lettre":{Le.lettres.add(e.rang),C8()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&ir(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,fa()?.classList.add("parti");return}}function L8(){return[...Zn??fa()?.textContent??""].length}function bF(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function xF(){return Le.coeurs}function ud(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function dd(e){if(e.sorte==="lettre"){const t=fa();if(!t||e.rang<0)return null;if(Zn!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function vF(e,t=!0){if(!Le.coeurs.delete(e)||(h0=Math.max(0,c.lives),Jr(),!t))return;const n=ud(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function i3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function E8(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function $b(){if(!E8())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Fb(),Zn!==null){const n=fa();n&&(n.textContent=Zn,n.removeAttribute("aria-label")),Zn=null}for(const n of t){const o=D(n);o&&ir(n,o.textContent??"")}for(const n of Le.cases)i3(D(n));Le.cases.clear(),Le.nom&&i3(fa()),Le.nom=!1}const xm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let vm=!1;function S8(e){if(e===null){if(!vm)return;vm=!1;for(const s of xm)D(s)?.style.removeProperty("opacity");const r=fa();r&&Zn!==null&&!E8()&&(r.textContent=Zn,r.removeAttribute("aria-label"),Zn=null);return}vm=!0;const t=C8(),n=t.length+xm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),xm.forEach((r,s)=>o(D(r),t.length+s))}function MF(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{pc=Kn,Jr()},{once:!0}))}function wF(){h0=Math.max(0,c.lives),Jr();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-c.lives];if(!t)return;const n=c.lives>Kn?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function cu(e){kh=e,ir("tawSouffle",e)}function AF(){const e=D("tawSouffle");e&&(ca(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function fd(e){const t=D("tawFerveur");t&&(t.textContent=`×${c.mult}`,t.classList.toggle("on",c.mult>1),e&&ca(t,"bump"))}function P8(){if(c.gaugesHeld)return;const e=c.dlPhase!=="none"||Oi(),t=D("tawSlowFill");t&&(t.style.width=`${c.slowGauge*100}%`);const n=c.slowGauge>=1&&!c.slowActive&&!e&&!Jc("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${c.wipeGauge*100}%`);const s=c.wipeGauge>=1&&!c.bouOn&&!e&&!Jc("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const kF=60;function CF(){const e=cd(),t=PC(rl(G.heure,{trou:0,defi:G.etats.defi},0,e),e);return{jour:mg(t,TC),gris:mg(t,DO),nuit:t.nuit,teinte:DC(t.nuit)}}let p0=1;function bi(){return p0}function qb(e,t=1){const n=e.canvas;p0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-p0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let a3=-1;function LF(e=document.documentElement){const t=CF(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*kF),r=t.nuit>0;if(o===a3&&r===e.classList.contains("nuit"))return;if(a3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);p0=1;return}const s=rl(G.heure,{trou:0,defi:G.etats.defi},0,cd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),p0=Number((t.teinte*100).toFixed(1))/100}const Ch=new Map;function _b(e,t=bi()){const n=Math.min(1,PA.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Ch.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Ch.set(o,r)),r}function rp(e,t=bi()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function un(e,t=bi()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Ch.get(n);return o||(o=`#${rp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Ch.set(n,o)),o}function Ib(){return c.live&&!c.injecting&&c.slowGauge>=1&&!c.slowActive&&c.dlPhase==="none"&&!Jc("bleue")}function Ub(){return c.live&&!c.injecting&&c.wipeGauge>=1&&!c.bouOn&&c.tnPhase==="none"&&c.dlPhase==="none"&&!Jc("rouge")}function Lh(e,t,n){return e&&c.live&&!c.injecting&&!c.dlLock&&t>=1&&!n}function ef(e,t){return e+Math.random()*(t-e)}function EF(e){if(e<0||e>=tt.duree)return 0;if(e<tt.montee)return e/tt.montee;const t=(e-tt.montee)/(tt.duree-tt.montee);return 1-t*t*(3-2*t)}function SF(e){const t=Math.round(ef(tt.vieMin,tt.vieMax)),n=ef(tt.elanMin,tt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:c.width-o,y:Math.random()*c.height,vx:e==="bleue"?n:-n,vy:ef(-.15,.15),vie:t,vieMax:t,r:ef(tt.rMin,tt.rMax),cote:e}}function Tc(e){if(e<0)return 0;const t=Math.min(1,e/tt.course);return(1-Math.cos(Math.PI*t))/2}function c3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=tt.course&&(r=-1,o=0)):o>=0&&(o++,n=EF(o),o>=tt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-tt.tombe)),{presence:n,t:o,pret:t,c:r}}function l3(e,t){if(!(t<0||t>=tt.emission))for(let n=0;n<tt.debit;n++)c.nueeGrains.push(SF(e))}function PF(){const e=Pl(),t=c3({presence:c.nueeBleue,t:c.nueeBleueT,pret:c.nueeBleuePret,c:c.nueeBleueC},e&&(Ib()||Lh(c.nueeBleuePret,c.slowGauge,c.slowActive))),n=c3({presence:c.nueeRouge,t:c.nueeRougeT,pret:c.nueeRougePret,c:c.nueeRougeC},e&&(Ub()||Lh(c.nueeRougePret,c.wipeGauge,c.bouOn)));c.nueeBleue=t.presence,c.nueeBleueT=t.t,c.nueeBleuePret=t.pret,c.nueeRouge=n.presence,c.nueeRougeT=n.t,c.nueeRougePret=n.pret,c.nueeBleueC=t.c,c.nueeRougeC=n.c,l3("bleue",c.nueeBleueT),l3("rouge",c.nueeRougeT);const o=c.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=tt.frein,s.vy=Math.max(-.35,Math.min(tt.erranceMax,s.vy+(Math.random()-.5)*tt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const u3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],TF={bleue:u3(ni),rouge:u3(El)};function Di(e,t=1){const[n,o,r]=rp(TF[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const z2=ze.coudeTrait,Jl=z2*.9;function Mm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function d3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(ha(e,t+(n-t)*i/s,o));return r}function DF(e,t,n){const o=Ob(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Mm(e,d3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Di(t.cote),z2),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Mm(e,d3(t,t.sBas,i,o),Di(t.cote),z2)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const l=mc(t,i,n),u=mc(t,i+1,n);if(l&&u)continue;const d=r(i+1),f=l?ha(t,t.sBas,o):[a.x,a.y],h=u?ha(t,t.sHaut,o):[d.x,d.y];let p=Di(t.cote),m=Jl;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Di(t.cote,1-.75*Math.min(1,g)),m=Jl+(.5-Jl)*Math.min(1,g)}else{const g=$8(t,i,n);g>0&&(p=Di(t.cote,1-.5*g),m=Jl+(.6-Jl)*g)}Mm(e,[f,h],p,m)}}function BF(e,t,n){if(c.dlFils.length===0&&c.dlGrains.length===0)return;const o=c.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of c.dlFils)DF(e,r,o);for(const r of c.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Di(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Di(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function et(e,t){return e+Math.random()*(t-e)}const He={w:ze.ref,bord:0,r:ze.coudeR,cote:ze.coudeCote,rb:ze.coinBas,bas:ze.basLong};function RF(e){Object.assign(He,e)}function hd(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function T8(e=He){const t=hd(e);return t.total>0?t.droit/t.total:1}function FF(e=He){const t=hd(e);return t.total>0?(t.droit+t.arc)/t.total:1}function $F(e,t=He){const n=hd(t),o=n.droit+n.arc+n.cote*ze.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Yi(e,t,n=He){const o=hd(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function qF(e,t){return Yi(e,Tc(t)).x/He.w}function _F(e,t){return Yi(e,Tc(t)).y}function sp(e){c.filetGrains.length<ze.max&&c.filetGrains.push(e)}function IF(e,t){const n=qF(e,t),o=_F(e,t),r=e==="bleue"?1:-1;for(let s=0;s<ze.traineeDebit;s++){const i=Math.round(et(22,46));sp({cote:e,u:n,y:o+et(-1,1),vx:r*et(0,.35),vy:et(-.25,.45),vie:i,vieMax:i,r:et(.6,1.5)})}}function UF(e){const t=Yi(e,1),n=t.x/He.w,o=e==="bleue"?1:-1;for(let r=0;r<ze.bris;r++){const s=Math.round(et(20,40));sp({cote:e,u:n,y:t.y,vx:o*et(.2,1.4),vy:et(-.8,1.4),vie:s,vieMax:s,r:et(.8,1.8)})}}function OF(e){if(NF(e),Math.random()>ze.fumee)return;const t=Math.round(et(50,95)),n=et(.01,.49);sp({cote:e,u:e==="bleue"?n:1-n,y:et(-1,1),vx:et(-.12,.12),vy:et(-.22,.22),vie:t,vieMax:t,r:et(.6,1.7)})}function QF(e,t){const n=He.bord+t;return{u:(e==="bleue"?n:He.w-n)/He.w,y:He.r+Math.random()*He.cote}}function NF(e){if(He.cote<=0||Math.random()>ze.fumeeCote)return;const t=Math.random()<.5,n=QF(e,t?-et(1,3):et(1,4)),o=Math.round(et(50,95)),r=e==="bleue"?1:-1;sp({cote:e,u:n.u,y:n.y,vx:r*(t?-et(.02,.1):et(.05,.3)),vy:et(-.15,.15),vie:o,vieMax:o,r:et(.6,1.7),pale:t?1:ze.dedans})}function jF(e,t,n,o){const r=c.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Tc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-ze.coudeTombe),r.a===0&&(r.e=0))}function GF(e){if(c.injecting)return null;const t=ZR(e);return t!==null?t:e==="bleue"?c.slowActive?c.slowGauge:null:c.bouOn?c.wipeGauge:null}function zF(){const e=ae();for(const n of["bleue","rouge"]){const o=n==="bleue"?c.nueeBleueC:c.nueeRougeC,r=n==="bleue"?c.nueeBleuePret:c.nueeRougePret;if(jF(n,o,r,GF(n)),e)continue;o>0&&IF(n,o);const s=n==="bleue"?c.nueeBleueT:c.nueeRougeT;o<0&&s===0&&UF(n),r&&o<0&&OF(n)}const t=c.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/ze.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const f3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),VF={bleue:f3(ni),rouge:f3(El)};function Qi(e,t){const[n,o,r]=rp(VF[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let h3=null,D8=0,Sr=null,Eh=!1;function JF(){if(!Sr)return null;const e=Sr.y0-Sr.oy;return{yF:e,r:He.r,haut:e+He.r,bas:e+He.r+He.cote,xG:He.bord-Sr.ox,xD:He.w-He.bord-Sr.ox}}let tf=null;function WF(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),l=getComputedStyle(o),u=parseFloat(l.borderLeftWidth)||0,d=parseFloat(l.borderTopLeftRadius)||0,f=a.top+a.height/2-s.top,h=i.top-s.top+d;D8=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Sr={y0:f,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return RF({w:t,bord:m,r:Math.max(0,h-f),cote:Math.max(0,i.height-2*d),rb:d,bas:Math.max(0,Math.min(ze.basLong,(t/2-m-d)/2))}),f}function HF(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=WF(e,t,n);if(e!==h3&&(h3=e,tf=e.getContext("2d"),Eh=!1),!tf)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Eh=!1),tf.setTransform(r,0,0,r,0,0),{c:tf,w:t,h:n,y0:o}}function p3(e,t,n,o){const r=Yi(t,Tc(n)),s=r.x,i=o+r.y,a=Tc(n),l=Tc(Math.max(0,n-ze.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const v=Yi(t,l+(a-l)*y/u),M=Yi(t,l+(a-l)*(y+1)/u),b=(y+1)/u;e.strokeStyle=Qi(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(v.x,o+v.y),e.lineTo(M.x,o+M.y),e.stroke()}const f=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,f),[p,m,g]=hr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Qi(t,1)),h.addColorStop(.45,Qi(t,.55)),h.addColorStop(1,Qi(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,f,0,6.2832),e.fill()}function Sh(e){const t=c.coudes[e];return t.a>0&&t.e>T8()}function YF(){return!Sh("bleue")&&!Sh("rouge")&&c.filetGrains.length===0&&c.nueeBleueC<0&&c.nueeRougeC<0&&c.dlFils.length===0&&c.dlGrains.length===0}function m3(e,t,n){const o=c.coudes[t],r=T8();if(!Sh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=FF(),l=hd(He),u=(l.droit+l.arc+l.cote*ze.fonduDepuis)/l.total,d=(w,A,C)=>{const E=Math.max(2,Math.ceil((A-w)*l.total/C)),L=[];for(let T=0;T<=E;T++){const S=Yi(t,w+(A-w)*T/E);L.push({x:S.x,y:n+S.y})}return L},f=w=>{e.beginPath(),w.forEach((A,C)=>C===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=hr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),v=d(r,Math.min(y,a),1.5),M=y>a?d(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=ze.coudeGomme,f(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Qi(t,s),e.lineWidth=ze.coudeTrait,f(v.concat(M.slice(1))),e.stroke(),i<=u)return;const b=d(u,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=u+(i-u)*(w+.5)/(b.length-1),C=1-$F(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*C),e.lineWidth=ze.coudeGomme,f(E),e.stroke(),e.strokeStyle=Qi(t,s*C),e.lineWidth=ze.coudeTrait,f(E),e.stroke()}}function g3(e,t){if(!e)return;const n=Sh(t)||c.dlRetrait[t];n&&e.style.setProperty("--coude",`${(He.bord+He.r-D8).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function y3(){const e=HF();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");g3(s,"bleue"),g3(i,"rouge");const a=YF()||Oi();if(!(a&&!Eh)&&(t.clearRect(0,0,n,o),Eh=!a,!a)){m3(t,"bleue",r),m3(t,"rouge",r);for(const l of c.filetGrains){const u=l.u*n,d=r+l.y,f=l.vie/l.vieMax,h=Math.min(1,(1-f)*6)*f*ze.grainAlpha*(l.pale??1);t.fillStyle=Qi(l.cote,h),t.beginPath(),t.arc(u,d,l.r,0,6.2832),t.fill()}c.nueeBleueC>=0&&p3(t,"bleue",c.nueeBleueC,r),c.nueeRougeC>=0&&p3(t,"rouge",c.nueeRougeC,r),Sr&&BF(t,Sr.ox,Sr.oy),qb(t)}}function XF(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let d=0;d<t;d++){const f=u*t+d,h=r+d*o,p=s+u*o;i.push({x:r+(d+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?f-t:-1,d<t-1?f+1:-1,u<n-1?f+t:-1,d>0?f-1:-1]})}const a=r+t*o,l=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,l]],graine:.83,chute:.37,rebours:!1},{base:[[r,l],[a,l]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,l]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function V2(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,l=1/0;for(let v=0;v<n;v++){const[M,b]=e[v],[w,A]=e[v+1],[C,E]=pd(M,b,w,A,s,i),L=Math.hypot(C-s,E-i);L<l&&(l=L,a=v)}const[u,d]=e[a],[f,h]=e[a+1],p=([v,M])=>(v-u)*(f-u)+(M-d)*(h-d),m=p(o)>=p(r);let g=0;for(let v=1;v<n;v++){const[M,b]=e[v],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=v)}const y=(v,M)=>{const b=[v];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const C=e[w],E=b[b.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&b.push(C),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function ip(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function J2(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function m0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[l,u]=e[s];a>n!=u>n&&t<(l-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function pd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,l=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+l*i,t+l*a]}function wm(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),l=Array.from({length:i*a},()=>[]),u=(d,f)=>Math.min(f-1,Math.max(0,d));return e.forEach(([d,f,h,p],m)=>{const g=u(Math.floor((d-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),v=u(Math.floor((f-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=v;b<=M;b++)for(let w=g;w<=y;w++)l[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:l}}const KF=[];function B8(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:KF}function Ru(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function ZF(e,t,n){const o=e/2,r=t/2;let s=t*Nt.hauteur/2,i=s*Nt.rapport;i>e*Nt.largeur/2&&(i=e*Nt.largeur/2,s=i/Nt.rapport);const a=[];for(let p=2;p<=Nt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const l=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Nt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/l;let d=1;for(let p=0;p<360;p++)d=Math.max(d,u(p/360*Math.PI*2));const f=i/d,h=s/d;return{dedans:(p,m)=>{const g=(p-o)/f,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function e$(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),l=[];for(let u=0;u<s;u++)for(let d=0;d<r;d++){const f=i+d*o,h=a+u*o,p=u*r+d;l.push({x:f+o/2,y:h+o/2,poly:[[f,h],[f+o,h],[f+o,h+o],[f,h+o]],nb:[u>0?p-r:-1,d<r-1?p+1:-1,u<s-1?p+r:-1,d>0?p-1:-1]})}return l}function t$(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],l=o[1]-n[1],u=[],d=[],f=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*l;const m=p;for(let g=0;g<f;g++){const y=e[g+1<f?g+1:0],v=g+1<f?(y[0]-s)*a+(y[1]-i)*l:m,M=t[g];if(p<=0&&v<=0)u.push(h),d.push(M);else if(p<=0){const b=p/(p-v);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),d.push(M,r)}else if(v<=0){const b=p/(p-v);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),d.push(M)}h=y,p=v}return[u,d]}function b3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const x3=(e,t)=>(e+1048576)*2097152+(t+1048576);function n$(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,l]=e[(r+1)%e.length],u=s*l-a*i;t+=u,n+=(s+a)*u,o+=(i+l)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function o$(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,l=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let d=[];for(let y=0;y<u;y++)for(let v=0;v<l;v++){const M=y%2?.5:0;d.push([r+(v+.5+M+(n()-.5)*Nt.desordre)*t,i+(y+.5+(n()-.5)*Nt.desordre)*t])}const f=Nt.portee*t,h=()=>{let y=1/0,v=1/0,M=-1/0,b=-1/0;for(const[L,T]of d)y=Math.min(y,Math.floor(L/f)),v=Math.min(v,Math.floor(T/f)),M=Math.max(M,Math.floor(L/f)),b=Math.max(b,Math.floor(T/f));const w=M-y+1,A=b-v+1,C=Array.from({length:w*A},()=>[]);d.forEach(([L,T],S)=>{C[(Math.floor(T/f)-v)*w+Math.floor(L/f)-y].push(S)});const E=[];return d.map((L,T)=>{let S=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const F=Math.floor(L[0]/f),B=Math.floor(L[1]/f);E.length=0;for(let _=-1;_<=1;_++)for(let R=-1;R<=1;R++){const J=F+_-y,q=B+R-v;if(J<0||q<0||J>=w||q>=A)continue;const Y=C[q*w+J];for(const Q of Y){const W=d[Q];Q!==T&&Math.abs(W[0]-L[0])<=f&&Math.abs(W[1]-L[1])<=f&&E.push(Q)}}E.sort((_,R)=>_-R);let $=b3(S,L);for(const _ of E){const R=d[_];if(S.length<3||Math.hypot(R[0]-L[0],R[1]-L[1])<1e-6)continue;const J=R[0]-L[0],q=R[1]-L[1];J*J+q*q>4*$*(1+1e-9)+1e-6||([S,P]=t$(S,P,L,R,_),$=b3(S,L))}return{x:L[0],y:L[1],poly:S,nb:P}})};let p=h();for(let y=0;y<Nt.detente;y++)d=p.map((v,M)=>v.poly.length>=3?n$(v.poly):d[M]),p=h();const m=new Map,g=([y,v])=>{const M=Math.round(y*100),b=Math.round(v*100);for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const E=m.get(x3(M+A,b+C));if(E&&Math.hypot(E[0]-y,E[1]-v)<.01)return E}const w=[y,v];return m.set(x3(M,b),w),w};for(const y of p){const v=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(v.length&&v[v.length-1]===A){M[M.length-1]=y.nb[w];return}v.push(A),M.push(y.nb[w])});v.length>1&&v[0]===v[v.length-1];)v.pop(),M.pop();y.poly=v,y.nb=M}return p}function r$(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function R8(e,t){return Math.max(Nt.passage*e,2*t+1+2*Nt.ploieMin)}const F8=e=>e/2-1,nf=3;function v3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],l=t[1]-e[1],u=(d,f)=>{if(Math.abs(d)<1e-12)return f>=0;const h=f/d;return d<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-l,e[1]-o)&&u(l,r-e[1])}function s$(e,t,n,o,r,s,i,a=Nt.voronoi){const l=ZF(e,t,r),u=o==="voronoi"?o$(l,n*a,r):e$(l,e,t,n),d=u.map(z=>z.poly.length>=3&&l.dedans(z.x,z.y)),f=R8(o==="voronoi"?n*a:n,s),h=(z,j)=>{const X=u[z],K=X.nb[j];return K>=0&&!!d[K]&&r$(X,j)>=f},p=(z,j)=>{const X=u[z].nb[j];return X<0||!d[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((z,j)=>{if(!d[j]||m[j]>=0)return;const X=g.length;let K=0;m[j]=X;for(const de=[j];de.length;K++){const ie=de.pop();u[ie].nb.forEach((be,ne)=>{h(ie,ne)&&m[be]<0&&(m[be]=X,de.push(be))})}g.push(K)});const y=g.indexOf(Math.max(...g));let v=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],C=0;if(u.forEach((z,j)=>{if(!d[j]||m[j]!==y)return;const X=z.poly.length,K=de=>{const[ie,be]=z.poly[de],[ne,yt]=z.poly[(de+1)%X];return p(j,de)&&be-yt>=Math.abs(ne-ie)&&be>yt};for(let de=0;de<X;de++){if(!K(de)||K((de-1+X)%X))continue;let ie=de;for(;K((ie+1)%X)&&(ie+1)%X!==de;)ie=(ie+1)%X;const be=z.poly[de],ne=z.poly[(ie+1)%X],yt=be[1]-ne[1],ke=F8(n);if(ke<i+2||yt<2*ke+2||Math.abs(ne[0]-be[0])>.6*yt)continue;const us=Math.min(Math.max(z.y,ne[1]+ke+1),be[1]-ke-1),Wv=(be[0]+ne[0])/2+Math.abs(us-t/2)*3;if(Wv>=w)continue;const Hv=Xv=>[be[0]+(ne[0]-be[0])*(be[1]-Xv)/yt,Xv],Gd=Hv(us-ke),zd=Hv(us+ke),Yv=Math.max(Gd[0],zd[0])+ke+1;P(z.poly,Yv,Gd[1],zd[1])&&S(j,de,ie,Math.min(Gd[0],zd[0])-.5,us-ke-nf,us+ke+nf)&&(w=Wv,v=j,M=de,b=ie,A=[Gd,zd],C=Yv)}}),v<0)return null;{const z=u[v],j=z.poly.length;if(b!==M){const X=[];for(let ie=0;ie<j;ie++)(M<=b?ie>M&&ie<=b:ie>M||ie<=b)||X.push(ie);const K=X.map(ie=>z.poly[ie]),de=X.map(ie=>ie===M?-1:z.nb[ie]);M=X.indexOf(M),z.poly=K,z.nb=de}}const E=new Uint8Array(u.length);E[v]=1;for(const z=[v];z.length;){const j=z.pop();u[j].nb.forEach((K,de)=>{h(j,de)&&!E[K]&&(E[K]=1,z.push(K))})}u.forEach((z,j)=>{E[j]||(d[j]=!1)});const L=new Int32Array(u.length).fill(-1),T=[];u.forEach((z,j)=>{d[j]&&(L[j]=T.length,T.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function S(z,j,X,K,de,ie){for(let be=0;be<u.length;be++){if(!d[be]||m[be]!==y)continue;const ne=u[be],yt=ne.poly.length;for(let ke=0;ke<yt;ke++)if(!h(be,ke)&&!(be===z&&(j<=X?ke>=j&&ke<=X:ke>=j||ke<=X))&&v3(ne.poly[ke],ne.poly[(ke+1)%yt],K,de,ie))return!1}return!0}function P(z,j,X,K){return[X+s,(X+K)/2,K-s].every(de=>m0(z,j,de)&&a$(z,j,de)>=s)}const F=[];u.forEach((z,j)=>{if(!d[j])return;const X=L[j];T[X].nb=z.nb.map((K,de)=>h(j,de)?L[K]:(K>=0&&d[K]&&K>j&&F.push({base:[z.poly[de],z.poly[(de+1)%z.poly.length]],cases:[X,L[K]]}),-1))});const B=[],$=u[v],_=$.poly[M],R=$.poly[(M+1)%$.poly.length];u.forEach((z,j)=>{d[j]&&z.poly.forEach((X,K)=>{!p(j,K)||j===v&&K===M||B.push({a:X,b:z.poly[(K+1)%z.poly.length],i:L[j],pris:!1})})});const J=(z,j)=>Math.abs(z[0]-j[0])<.01&&Math.abs(z[1]-j[1])<.01,q=[_,R];let Y=R,Q=[R[0]-_[0],R[1]-_[1]];for(let z=0;z<=B.length&&!J(Y,_);z++){let j=null,X=1/0;for(const K of B){if(K.pris||!J(K.a,Y))continue;const de=[K.b[0]-K.a[0],K.b[1]-K.a[1]],ie=Math.atan2(Q[0]*de[1]-Q[1]*de[0],Q[0]*de[0]+Q[1]*de[1]);ie<X&&(X=ie,j=K)}if(!j)return null;j.pris=!0,q.push(j.b),Y=j.b,Q=[j.b[0]-j.a[0],j.b[1]-j.a[1]]}if(!J(Y,_))return null;q[q.length-1]=_;for(const z of B)z.pris||F.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:W,bas:se}=V2(q,A),Ae=[W,se].map(z=>{const[j,X,K]=z,de=Math.hypot(X[0]-j[0],X[1]-j[1])<Nt.recolle,[ie,be]=de?[X,K]:[j,X];return be&&be[0]-ie[0]<-.5*Math.abs(be[1]-ie[1])?null:ie});if(!Ae[0]||!Ae[1]||(A=[Ae[0],Ae[1]],!P($.poly,C,A[0][1],A[1][1])))return null;{const z=Math.min(A[0][0],A[1][0])-.5,j=A[0][1]-nf,X=A[1][1]+nf;for(let K=1;K<q.length;K++)if(v3(q[K-1],q[K],z,j,X))return null}return{cases:T,cote:n,entree:L[v],contour:c$(q,r),bouche:A,xEntree:C,fixes:F,grille:null,creusage:{suite:Nt.suite,porte:Nt.porte}}}function i$(e,t,n,o,r,s){const i=n,a=F8(n);if(a<r+2)return null;const l=R8(n,o),u=Math.min(t*Mi.hauteur/2,e*Mi.largeur/2),d=Math.max(2,Math.floor(u/i-Mi.coeur)),f=R=>(Mi.coeur+R-1)*i,h=[1,Mi.premier];for(let R=2;R<=d;R++){const J=h[R-1],q=2*Math.PI*(f(R)+i/2)/J,Y=2*f(R)*Math.sin(Math.PI/(2*J));h.push(q>Mi.dedouble*i&&Y>=l?J*2:J)}const p=[0];for(let R=1;R<=d;R++)p.push(p[R-1]+h[R-1]);const m=h[d],g=(R,J)=>{const q=h[R];return p[R]+(J%q+q)%q},y=R=>m/h[R],v=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=R=>w+(R%m+m)%m*b,C=(R,J)=>{const q=A(J);return[v+R*Math.cos(q),M+R*Math.sin(q)]},E=(R,J)=>[v+R*Math.cos(J),M+R*Math.sin(J)],L=(R,J,q)=>{const Y=Math.max(2,Math.ceil((q-J)*b*R/4)),Q=A(J),W=[C(R,J)];for(let se=1;se<Y;se++)W.push(E(R,Q+(q-J)*b*se/Y));return W.push(C(R,q)),W},T=f(d+1),S=Math.asin(a/T),P=E(T,Math.PI-S),F=E(T,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((b/2-S)*T/4)),J=A(0),q=A(1),Y=[C(T,0)];for(let Q=1;Q<R;Q++)Y.push(E(T,J+(Math.PI-S-J)*Q/R));Y.push(P,F);for(let Q=1;Q<R;Q++)Y.push(E(T,Math.PI+S+(q-Math.PI-S)*Q/R));return Y.push(C(T,1)),Y},$=[];{const R=f(1),J=y(1),q=Array.from({length:Mi.premier},(Y,Q)=>L(R,Q*J,(Q+1)*J));$.push({x:v,y:M,poly:q.map(Y=>Y[0]),nb:q.map((Y,Q)=>g(1,Q)),arcs:q,fin:q.flatMap(Y=>Y.slice(0,-1))})}for(let R=1;R<=d;R++){const J=h[R],q=y(R),Y=f(R),Q=f(R+1);for(let W=0;W<J;W++){const se=W*q,Ae=se+q,z=[],j=[],X=[];if(R===d){const ne=R===d&&W===0?B():L(Q,se,Ae);z.push(ne[0]),j.push(-1),X.push(ne)}else{const ne=h[R+1]/J,yt=y(R+1);for(let ke=0;ke<ne;ke++){const us=L(Q,se+ke*yt,se+(ke+1)*yt);z.push(us[0]),j.push(g(R+1,W*ne+ke)),X.push(us)}}z.push(C(Q,Ae)),j.push(g(R,W+1)),X.push(null),z.push(C(Y,Ae)),j.push(R===1?0:g(R-1,Math.floor(W*h[R-1]/J))),X.push(L(Y,se,Ae).reverse()),z.push(C(Y,se)),j.push(g(R,W-1)),X.push(null);const K=[];z.forEach((ne,yt)=>{const ke=X[yt];ke?K.push(...ke.slice(0,-1)):K.push(ne)});const de=A(se)+q*b/2,[ie,be]=E((Y+Q)/2,de);$.push({x:ie,y:be,poly:z,nb:j,arcs:X,fin:K})}}const _=[];for(let R=0;R<m;R++){const J=$[g(d,R)].arcs?.[0];_.push({base:J,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(d,0),contour:_,bouche:[F,P],xEntree:Math.max(F[0],P[0])+a+1,fixes:[],grille:null}}function a$(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,l]=e[(r+1)%e.length],[u,d]=pd(s,i,a,l,t,n);o=Math.min(o,Math.hypot(u-t,d-n))}return o}function c$(e,t){const n=e.length-1,o=a=>{const l=e[(a-1+n)%n],u=e[a],d=e[(a+1)%n],f=(u[0]-l[0])*(d[1]-u[1])-(u[1]-l[1])*(d[0]-u[0]),h=(u[0]-l[0])*(d[0]-u[0])+(u[1]-l[1])*(d[1]-u[1]);return Math.abs(f)<1e-6*Math.hypot(u[0]-l[0],u[1]-l[1])*Math.hypot(d[0]-u[0],d[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const l=(r+a)%n;i.push(e[l]),(a===n||!o(l))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[l]])}return s}function l$(){const e=JF();if(e)return e;const t=c.width,n=c.height,o=ze.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Oe,xD:t+Oe}}let Ph=0;const W2=(e,t,n)=>e+(t-e)*n,u$=(e,t,n)=>{const o=O((n-e)/(t-e),0,1);return o*o*(3-2*o)},pt=(e,t)=>e+Math.random()*(t-e),pe=(e,t)=>e.pts[t],Xc=e=>e.cote==="bleue"?-1:1;function d$(e){const t=O(e,0,1);return O(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function f$(e){let t=Kc(e);const n=jb(t,c.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Gb(t,n),o++;return Math.max(1,o)}function Ob(e){if(e.cote==="bleue")return e.bord0+c.dlXG+Oe;const t=c.dlLab,n=c.width+Oe;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+c.dlS)):e.bord0}function ha(e,t,n){if(t<e.arc){const o=-Math.PI/2+Xc(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function mc(e,t,n){const o=pe(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function h$(e,t){return u$(e.necrose,e.cede,t)}function $8(e,t,n){return t>=Ce.jonction||n>=e.cede?0:h$(e,n)*(1-t/Ce.jonction*.6)}function p$(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ce.points,l=c.dlFilD,u=Math.round((o<0?Ce.cedeBleue:Ce.cedeRouge)*l),d={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ce.necrose,cede:u,bouts:[]};for(let f=0;f<=a;f++){const h=f*i/a,[p,m]=ha(d,h,r);d.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[f*.4+Math.random(),f*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const f=s+(n.milieu-t.haut);d.iM=O(Math.round(f/i*a),2,a-2),d.fin=d.iM;const h=i/a;let p=a;for(;p>d.iM+1;){const m=Math.max(1,Math.round(pt(Ce.boutMin,Ce.boutMax)/h)),g=p-m<=d.iM+2?d.iM+1:p-m;d.bouts.push([g,p]),g-1>d.iM&&(pe(d,g-1).coupe=0),p=g-1}}return d}function m$(e){if(c.dlFils=[],c.dlGrains=[],c.dlFilT=0,c.dlFilD=f$(e),c.dlRetrait={bleue:!1,rouge:!1},Ph=c.dlS,ae())return;const t=l$();for(const n of["bleue","rouge"]){const o=c.coudes[n];o.a<1||o.e<1||(c.dlFils.push(p$(n,t,e)),c.dlRetrait[n]=!0,c.coudes[n]={a:0,e:0,v:1})}}function g$(){c.dlFils=[],c.dlGrains=[],c.dlRetrait={bleue:!1,rouge:!1}}function ap(e){c.dlGrains.length<Ce.grains&&c.dlGrains.push(e)}function M3(e,t,n){ap({k:"fibre",cote:e.cote,x:t-Xc(e),y:n,vx:-Xc(e)*pt(15,65)/60,vy:pt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function q8(e,t,n,o,r){const s=Math.round(pt(30,42));ap({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:pt(.6,1.3)})}function H2(e,t,n,o){ap({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(o?-30:-18,o?30:18)/60,vy:(pt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:pt(.45,1)})}function y$(e,t,n,o){const r=Math.round(pt(Ce.poussiereTientMin,Ce.poussiereTientMax)),s=r+36;ap({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(-6,6)/60,vy:(pt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:pt(.5,1.1),tient:r,suit:o})}function Y2(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)_8(e,r,s,t);e.cote==="rouge"&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,t));const n=1/(60*Ce.sous),o=pe(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=pe(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Xc(e):-Xc(e);s.px=s.x-a*Ce.fouet*i*n}}function _8(e,t,n,o){if(pe(e,t).chute===1/0){for(let r=t;r<=n;r++)pe(e,r).chute=o;for(let r=t;r<n;r++)pe(e,r).mort=o+pt(Ce.boutVieMin,Ce.boutVieMax);t-1===e.iM&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,o))}}function b$(e,t,n){const o=c.height,r=c.dlS,s=Ob(e),i=t.xPente-yd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*O(1-(i-s)/(2*e.r),0,1));return}const a=s-r,l=O((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:W2(md(t,o,a)??t.milieu,t.milieu,l),d=a>=t.xBouche?t.milieu:W2(gd(t,o,a)??t.milieu,t.milieu,l),f=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,O(e.arc+u-e.haut+f,0,e.long)),e.sBas=Math.min(e.sBas,O(e.arc+d-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=pe(e,h).s&&_8(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=pe(e,e.iM).s,Y2(e,n))}function x$(e,t){for(let s=0;s<=e.fin;s++)pe(e,s).chute=Math.min(pe(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(pt(3,e.fin-3));pe(e,i).coupe=Math.min(pe(e,i).coupe,t+Math.round(pt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;pe(e,s).mort=t+W2(Ce.defaitMin,Ce.defaitMax,O(i,0,1))*pt(.85,1)}}function v$(e,t){const n=c.dlS,o=c.dlXG,r=c.width+Oe,s=[],i=[];if(t){const{haut:u,bas:d}=t.enroule;for(const p of[u,d])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const f=u[u.length-1],h=d[d.length-1];(f[0]!==h[0]||f[1]!==h[1])&&i.push([f,h])}const a=c.height,l=e.xPente-yd(e)-4;for(let u=l;u<e.xBouche;u+=4){const d=Math.min(u+4,e.xBouche);for(const f of[md,gd]){const h=f(e,a,u),p=f(e,a,d);h!==null&&p!==null&&i.push([[u,h],[d,p]])}}for(const[u,d]of i){let[f,h]=[u[0]+n,u[1]],[p,m]=[d[0]+n,d[1]];if(!(Math.max(f,p)<o||Math.min(f,p)>r)){if(f!==p){const g=(Math.max(o,Math.min(f,p))-f)/(p-f),y=(Math.min(r,Math.max(f,p))-f)/(p-f);[f,h,p,m]=[f+(p-f)*g,h+(m-h)*g,f+(p-f)*y,h+(m-h)*y]}s.push([[f,h],[p,m],!0])}}return s}function M$(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],l=r*a-s*i;if(Math.abs(l)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/l,d=((n[0]-e[0])*s-(n[1]-e[1])*r)/l;return u>=0&&u<=1&&d>=0&&d<=1?u:-1}function w$(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Ph-c.dlS;let s=-1,i=[0,0],a=!0;const l=c.dlLab,u=c.width+Oe;for(let d=3;l&&d<=e.fin;d++){const f=pe(e,d);if(f.x<u&&m0(l.tour,f.x-c.dlS,f.y)){s=d,i=[f.x,f.y];break}}for(const[d,f,h]of v$(t,l))for(let p=3;p<=e.fin;p++){const m=pe(e,p),g=n[p];if(M$([g[0]-(h?r:0),g[1]],[m.x,m.y],d,f)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){pe(e,s-1).coupe=o;for(let d=s;d<=e.fin;d++)pe(e,d).chute=o;for(let d=s-1;d<e.fin;d++){const f=pe(e,d),h=pe(e,d+1);d>=s&&(f.mort=o);const p=d-s<Ce.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=f.x+(h.x-f.x)*g,v=f.y+(h.y-f.y)*g;p?y$(e,y+pt(-1.2,1.2),v+pt(-1.2,1.2),a):H2(e,y,v,!0)}}for(let d=Math.max(1,s-8);d<s;d++){const f=pe(e,d);f.px=f.x+(f.x-f.px)*.5,f.py=f.y+(f.y-f.py)*.5}for(let d=0;d<14;d++){const f=Math.random()*2*Math.PI,h=pt(10,50)/60;q8(e,i[0],i[1],Math.cos(f)*h,Math.sin(f)*h-.3)}e.fin=s-1}}function A$(e,t,n){const o=e.pts.length-1,r=Xc(e),s=1/(60*Ce.sous),i=s*s,a=t<e.cede,l=e.long/o,u=t/60;for(let d=0;d<Ce.sous;d++){for(let f=0;f<=o;f++){if(mc(e,f,t))continue;const h=pe(e,f),p=t>=h.chute,m=e.cote==="bleue"?r*Ce.bombe:-r*Ce.pend;let g=e.lache<0&&!p&&f<=e.iM?m:0,y=0;if(p){const[w,A,C]=h.ph;g+=Ce.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ce.tordY*Math.sin(9.1*u+C)}const v=p?Ce.amortiChute:Ce.amorti,M=(h.x-h.px)*v,b=(h.y-h.py)*v;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Ce.g+y)*i}for(let f=0;f<Ce.iterations;f++){if(a){const h=pe(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=pe(e,h);if(p.coupe<=t)continue;const m=pe(e,h+1),g=l*(1+.9*$8(e,h,t)),y=m.x-p.x,v=m.y-p.y,M=Math.hypot(y,v)||1e-6,b=(M-g)/M*Ce.raideur;h===0&&a?(m.x-=y*b,m.y-=v*b):(p.x+=y*b/2,p.y+=v*b/2,m.x-=y*b/2,m.y-=v*b/2)}for(let h=1;h<=o;h++){const p=pe(e,h);mc(e,h,t)?[p.x,p.y]=ha(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let d=1;d<o;d++){if(mc(e,d,t)||pe(e,d-1).coupe<=t||pe(e,d).coupe<=t)continue;const f=pe(e,d-1),h=pe(e,d),p=pe(e,d+1),m=((f.x+p.x)/2-h.x)*Ce.lisse,g=((f.y+p.y)/2-h.y)*Ce.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let d=0;d<=o;d++){const f=pe(e,d);mc(e,d,t)&&(f.px=f.x,f.py=f.y)}if(a){const d=pe(e,0);d.x=d.px=e.ax,d.y=d.py=e.ay}}function k$(e,t,n){const o=Ob(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*d$(t/Math.max(1,Ce.decolle*c.dlFilD)),e.sHaut>=e.long&&Y2(e,t)):n?b$(e,n,t):Y2(e,t),e.lache<0)){const[s,i]=ha(e,e.sHaut,o);if(e.sHaut>0&&M3(e,s,i),e.sBas<e.long){const[a,l]=ha(e,e.sBas,o);M3(e,a,l)}}t>=e.cede&&pe(e,0).chute===1/0&&x$(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(A$(e,t,o),e.cote==="rouge"&&n&&w$(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=pe(e,Math.floor(Math.random()*Ce.jonction));q8(e,s.x,s.y,pt(-18,18)/60,pt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=pe(e,s);if(t<i.chute||i.coupe<=t)continue;const a=pe(e,s+1),l=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&H2(e,l,u,!1),t===Math.ceil(i.mort))for(let d=0;d<3;d++)H2(e,l,u,!0)}}function C$(e,t){for(let n=0;n<e.pts.length-1;n++){const o=pe(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function L$(){if(c.dlFils.length===0&&c.dlGrains.length===0)return;c.dlFilT++;const e=c.dlFilT,t=c.dlPlan;for(const r of c.dlFils)k$(r,e,t);c.dlFils=c.dlFils.filter(r=>!C$(r,e));const n=c.dlS-Ph;Ph=c.dlS;const o=c.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const cp=6,I8=Math.PI/6,w3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Df(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function A3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[l,u]=e[o];return[i+(l-i)*s,a+(u-a)*s]}function k3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],l=Math.hypot(i-r,a-s)||1;return[(i-r)/l,(a-s)/l]}function U8(e,t,n,o,r){const s=A3(e,t,n),i=A3(e,t,o),a=k3(e,t,n),l=k3(e,t,o),u=a[0]*l[1]-a[1]*l[0],d=i[0]-s[0],f=i[1]-s[1],h=(d*l[1]-f*l[0])/u,p=(d*a[1]-f*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*l[0]+a[1]*l[1])),v=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=v;b++){const w=b/v,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Qb(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const E$=Math.PI/9;function Th(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[l,u]=e[i],[d,f]=e[a];if(r+=Math.hypot(d-l,f-u),a===0||a===e.length-1||o.has(a)||(s+=Qb(e[a-n],e[a],e[a+n]),s>E$))break}return r}function C3(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Qb(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Df(e),l=a[a.length-1],u=[];let d=0;const f=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(Th(e,h,-1,f),p>0?(m-a[i[p-1]])/2:m),y=Math.min(Th(e,h,1,f),p<i.length-1?(a[i[p+1]]-m)/2:l-m),v=Math.min(t,g,y);for(;d<e.length&&a[d]<m-v;)u.push(e[d++]);for(u.push(...U8(e,a,m-v,m+v,e[h]));d<e.length&&a[d]<=m+v;)d++});d<e.length;)u.push(e[d++]);return u}function L3(e,t,n=cp){const o=Df(e),r=Df(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],l=e.length-1,u=new Set([l]),d=Math.min(n,s/2,i/2,Th(a,l,-1,u),Th(a,l,1,u));if(!(d>0))return[[...e],[...t]];const f=Df(a),h=U8(a,f,s-d,s+d,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,v)=>o[v]<s-d),g=t.filter((y,v)=>r[v]>d);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const E3=()=>!1;function S$(e,t=cp,n=!1,o=I8,r=E3,s=E3){const i=[];for(const a of e){const l=i[i.length-1];(!l||!w3(l,a))&&i.push(a)}if(n){for(;i.length>2&&w3(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,l=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,v]=i[(p+1)%i.length],M=Math.hypot(y-m,v-g);M>l&&(l=M,a=p)}const u=i[a],d=i[(a+1)%i.length],f=[(u[0]+d[0])/2,(u[1]+d[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return C3([f,...h,f],t,o,r,s)}return i.length<3?i:C3(i,t,o,r,s)}const P$=.12,S3=.14;function P3(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,l])=>i+a*a+l*l,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function O8(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function T$(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[l,u]=e[s+1],d=l-i,f=u-a,h=d*d+f*f||1,p=Math.max(0,Math.min(1,((t-i)*d+(n-a)*f)/h)),m=i+d*p,g=a+f*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function D$(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=T$(O8(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const l=t.r-s;e.x+=i*l,e.y+=a*l;const u=o+i*l-e.x,d=r+a*l-e.y,f=e.vx-e.va*d,h=e.vy+e.va*u,p=f*i+h*a;if(p<0){const m=u*a-d*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-S3,Math.min(S3,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*P$}}}const Oe=.75,Io=e=>{const t=O(e,0,1);return t*t*(3-2*t)};function pa(){return ee.boule+.75}function B$(e){return Math.max(0,(e-2*pa()-1)/2)}function R$(e,t,n){let o=Math.max(5,Math.floor(t*ee.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ee.largeur,r*ee.rapport)/n)),i=s*n,a=Math.round((e-i)/2),l=Math.round((t-r)/2),u=a-ee.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:l,x1:a+i,y1:l+r,milieu:l+r/2,demi:t/2+Oe,xPente:Math.min(u-n,Math.max(n,e*ee.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function T3(e,t,n){const[o,r]=n.bouche,[s,i,a,l]=Ru(n.contour.flatMap(f=>f.base)),u=Math.min(o[0],r[0]),d=Math.min(u,s)-ee.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:l,milieu:(o[1]+r[1])/2,demi:t/2+Oe,xPente:Math.min(d-n.cote,Math.max(n.cote,e*ee.pente)),xGoulot:d,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const F$=["rectangle","grille","voronoi","rond"];function $$(e,t=Be){const n=F$.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*q$(e,t,n,o,r){if(o==="rond"){const i=i$(e,t,n,pa(),Se,r);if(i)return{plan:T3(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=s$(e,t,n,o,r,pa(),Se);if(a)return{plan:T3(e,t,a),forme:a};yield}const s=R$(e,t,n);return{plan:s,forme:XF(s)}}let Q8=null;function uoe(e){Q8=e}function md(e,t,n){return n>=e.xBouche?null:N8(e,n,t/2-e.demi,e.milieu-e.g)}function gd(e,t,n){return n>=e.xBouche?null:N8(e,n,t/2+e.demi,e.milieu+e.g)}function yd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function N8(e,t,n,o){const r=yd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,l,u,d)=>l+u*(t-a)+(d-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Dc=e=>1<<e;function Nb(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function D3(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Nb(e,s))e.ouvert[s]&Dc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function ma(e,t){const n=e.cases[t];return[n.x,n.y]}function _$(e,t){return Nb(e,t).filter(([,n])=>e.ouvert[t]&Dc(n)).length}function I$(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,l=new Uint32Array(a),u=new Uint8Array(a),d=[i];for(u[i]=1;d.length;){const L=t()<o?d.length-1:Math.floor(t()*d.length),T=d[L],S=Nb(e,T).filter(([B])=>!u[B]);if(!S.length){d.splice(L,1);continue}const[P,F]=S[Math.floor(t()*S.length)];l[T]=l[T]|Dc(F),l[P]=l[P]|Dc(s[P].nb.indexOf(T)),u[P]=1,d.push(P)}const f=D3({cases:s,ouvert:l},i),h=Array.from({length:a},(L,T)=>T).filter(L=>L!==i&&_$({cases:s,ouvert:l},L)===1).sort((L,T)=>f[T]-f[L]),p=h[Math.floor(h.length*r)]??a-1,m=D3({cases:s,ouvert:l},p),g=J2(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,v,M,b]=Ru(g),w={x0:y,y0:v,x1:M,y1:b},A=V2(g,e.bouche);let C=e.cote;s.forEach((L,T)=>{L.poly.forEach((S,P)=>{if(!(l[T]&Dc(P)))return;const F=L.poly[(P+1)%L.poly.length];C=Math.min(C,Math.hypot(F[0]-S[0],F[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:B$(C),ouvert:l,dist:f,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:wm(s.map(L=>Ru(L.fin??L.poly)),w,e.cote,0),seauxMurs:wm([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=N$(E,e.fixes,t),E.joints=U$(E.murs,g),e.grille||(E.contour=Q$(e.contour,E.joints),E.enroule=V2(J2(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=wm(E.murs.map(L=>Ru(L.base)),w,e.cote,2*pa()+E.ploie),E}function U$(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[l,u]=t[s],[d,f]=pd(i,a,l,u,r[0],r[1]);if(Math.hypot(d-r[0],f-r[1])<1e-6){n.push(r);break}}return n}function O$(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function j8(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Q$(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],l=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/l;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const d=[r,...u.map(([,h])=>h),s],f=[];for(let h=1;h<d.length;h++){const p=h-1;f.push({base:[d[h-1],d[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?f.reverse():f)}return n}function N$(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,l=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),l=Math.max(l,i[g]);const[u,d]=ma(e,e.entree),[f,h]=ma(e,e.sortie),p=[],m=(g,y,v)=>{const[M,b]=v[0],[w,A]=v[v.length-1],E=Math.hypot(M-u,b-d)<=Math.hypot(w-u,A-d)?v:[...v].reverse(),[L,T]=E[0],[S,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/l,versSortie:Math.hypot(L-f,T-h)<=Math.hypot(S-f,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((v,M)=>{if(v<=y||r[y]&Dc(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,v,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,v]}of t)m(y,v,[...g]);return p}function ga(e,t,n,o,r,s=8){const[i,a]=e[0],[l,u]=e[e.length-1],d=l-i,f=u-a,h=Math.hypot(d,f)||1,p=-f/h,m=d/h,g=Math.abs(f)<1e-6,y=(i+l)/2,v=(a+u)/2,M=Math.sin(.018*y+.011*v+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=T=>{const S=Math.pow(Math.sin(Math.PI*T),1.3),P=Math.sin(Math.PI*T+o*.03+t*6);return r*n*S*(.8*b+.2*P)},A=[];if(e.length===2){for(let T=0;T<=s;T++){const S=T/s,P=w(S);A.push([i+d*S+p*P,a+f*S+m*P])}return A}const C=[0];for(let T=1;T<e.length;T++){const[S,P]=e[T-1],[F,B]=e[T];C.push(C[T-1]+Math.hypot(F-S,B-P))}const E=C[C.length-1];let L=1;for(let T=0;T<=s;T++){const S=T/s,P=S*E;for(;L<e.length-1&&C[L]<P;)L++;const[F,B]=e[L-1],[$,_]=e[L],R=Math.hypot($-F,_-B)||1,J=T===s?1:(P-C[L-1])/R,q=w(S);A.push([F+($-F)*J-(_-B)/R*q,B+(_-B)*J+($-F)/R*q])}return A}function bd(){if(c.dlChronoMax<=0)return 0;const e=1-c.dlChrono/c.dlChronoMax;return Math.pow(O((e-ee.mouDebut)/(1-ee.mouDebut),0,1),1.2)}function G8(e,t,n,o,r,s){const i=r-n,a=s-o,l=i*i+a*a||1,u=O(((e.x-n)*i+(e.y-o)*a)/l,0,1),d=n+u*i,f=o+u*a,h=e.x-d,p=e.y-f,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const v=Math.hypot(i,a)||1;g=-a/v,y=i/v}return e.x=d+g*t,e.y=f+y*t,[g,y]}function B3(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,l]=n[r+1],u=G8(e,t,s,i,a,l);u&&o(u)}}function z8(e){return Math.ceil(ip(e)/4)}function j$(e,t,n,o,r){const s=pa(),i=e.ploie,a=B8(e.seauxMurs,t.x,t.y);for(const l of e.contour)B3(t,s,ga(l.base,l.graine,n,o,i,z8(l.base)),r);for(const l of a){const u=e.murs[l];B3(t,s,ga(u.base,u.graine,n,o,i),r)}G$(e,t,s)}function G$(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let f=0;f+1<o.length;f++){const[h,p]=o[f],[m,g]=o[f+1],y=pd(h,p,m,g,t.x,t.y),v=Math.hypot(t.x-y[0],t.y-y[1]);if(v<i){i=v,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const l=m0(o,t.x,t.y);if(l&&i>=n)return;const[u,d]=l&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+d*n}}function z$(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ee.elan)*(1-ee.frottement),i.vy=(i.vy+o*ee.elan)*(1-ee.frottement);const a=Math.hypot(i.vx,i.vy);a>ee.vMax&&(i.vx*=ee.vMax/a,i.vy*=ee.vMax/a);for(let l=0;l<2;l++)i.x+=i.vx/2,i.y+=i.vy/2,j$(e,i,r,s,([u,d])=>{const f=i.vx*u+i.vy*d;f>=0||(i.vx-=(1+ee.rebond)*f*u,i.vy-=(1+ee.rebond)*f*d)});return i}function Xi(e){return e.cote*.42}function V$(e,t,n){const[o,r]=ma(e,e.sortie);return Math.hypot(t-o,n-r)<Xi(e)}function Dh(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>ga(u.base,u.graine,t,n,o,z8(u.base))),i=s.length,a=(u,d)=>d?[...u].reverse():u,l=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const d=(u+1)%i,f=r[u],h=r[d],p=l(f),m=l(h),g=p[p.length-1];if(j8(e,g[0],g[1])||Qb(p[p.length-2],g,m[1])<=I8)continue;if(f.rebours&&h.rebours){[s[d],s[u]]=L3(s[d],s[u]);continue}const[y,v]=L3(a(s[u],f.rebours),a([...s[d]],h.rebours));s[u]=a(y,f.rebours),s[d]=a(v,h.rebours)}return s}function V8(e,t,n){return J2(Dh(e,t,n),e.contour.map(o=>o.rebours))}function J8(e,t,n){const o=ee.sortie,r=Xi(e);if(n<o.effaceFin){const[a,l]=ma(e,e.sortie),u=O((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:l,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=O((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Io((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=O((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=O((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=O((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function lp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,l=Math.cos(s),u=Math.sin(s),d=1-l,f=[d*i*i+l,d*i*a,u*a,d*i*a,d*a*a+l,-u*i,-u*a,u*i,l],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=f[p*3+y]*e[y*3+m];h[p*3+m]=g}return J$(h)}function J$(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],l[0],o[1],a[1],l[1],o[2],a[2],l[2]]}function W$(e,t,n){return t+n>=e.xGoulot}function H$(){if(c.dlPhase==="calme"||c.dlPhase==="arrivee"){const e=c.dlCalmT+(c.dlPhase==="arrivee"?c.dlT:0);return Io(Math.min(1,e/ee.paniqueMonte))}return 0}function Y$(e){return e.xEntree-pa()+.5}function W8(e,t,n,o,r,s,i){const l=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,l),o+i),d=u-n;let f=-1/0,h=1/0;for(const m of[-i,0,i]){const g=md(e,t,d+m),y=gd(e,t,d+m);d+m>=e.xBouche?(f=Math.max(f,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(f=Math.max(f,g),h=Math.min(h,y))}const p=O(s,f+i,Math.max(f+i,h-i));return[u,p]}function jb(e,t){const n=e/(ee.arriveeMax-ee.freinage/2);return Math.max(.5,t,n)}function Gb(e,t){const n=Math.max(.5,t),o=n*ee.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function xd(e){const t=1-c.dlS/Kc(e);return O((t-.45)/.5,0,1)}function H8(e,t){return Io((e-.1-.6*t)/.3)}function X$(){c.dlPhase="calme",c.dlT=0,c.dlCalmT=0,an=null,Dl(),np()}let an=null;function K$(){const e=c.width,t=c.height;if(an&&(an.W!==e||an.H!==t)&&(an=null),!an){const n=ih("formeDedale"),o=Q8??$$(c.dlForme,n),r=ih("dedale");an={W:e,H:t,forme:o,rng:r,essais:q$(e,t,Y8(ee.cases),o,r),trace:null}}if(!an.trace){const n=an.essais.next();return n.done&&(an.trace=n.value),!1}return!0}function Y8(e){return e[Math.min(c.dlCompte,e.length-1)]}function Z$(){const e=K$(),t=c.width;let n=!!c.relic||!!c.braise||c.slowActive||c.bouOn||c.bouPop>=0||c.rebuildT>0;for(const s of c.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){c.dlCalmT=0;return}if(c.dlCalmT++,c.dlCalmT<ee.blanc||!e||!an?.trace)return;const{plan:o,forme:r}=an.trace;c.dlForme=an.forme,c.dlPlan=o,c.dlLab=I$(r,an.rng),an=null,c.dlPhase="arrivee",c.dlT=0,c.dlLock=!0,c.dlS=Kc(o),c.dlXG=-Oe,c.dlBoule=0,c.dlEchelle=1,c.dlVx=0,c.dlVy=0,c.dlJeuT=0,c.dlChronoMax=Math.round(Y8(ee.chrono)*60),c.dlChrono=c.dlChronoMax,m$(o)}function Kc(e){return c.width+Oe-e.xPente+yd(e)+10}function vd(e){const t=c.dlLab;c.dlPhase="none",c.dlLock=!1,c.dlLab=null,g$(),c.dlPlan=null,c.dlBoule=0,c.dlEchelle=1,c.dlDebris=[],c.dlVx=0,c.dlVy=0,c.dlChrono=0,c.dlChronoMax=0,c.dlCompte++,rd(c,"dl"),c.spawnTimer=Math.max(c.spawnTimer,60),c.lookX=1,c.lookY=0,(!e||!t)&&(c.birdX=c.width/3,c.birdY=c.height/2,c.rebuildT=CA,c.invulnTimer=90)}function eq(e){(c.dlBoule>0||tq(c.dlS,jb(Kc(e),c.currentSpeed))<=ee.mue+ee.roulade||W$(e,c.birdX-c.dlS,Se))&&X8()}function tq(e,t){let n=0;for(;e>0&&n<1e4;)e=Gb(e,t),n++;return n}function X8(){const e=c.dlBoule+1/ee.mue;c.dlBoule=e>1-1e-9?1:e}function nq(){return Se+(pa()-Se)*c.dlBoule}function oq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),l=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=f=>f>=e.xBouche?e.milieu-e.g:md(e,t,f),d=f=>f>=e.xBouche?e.milieu+e.g:gd(e,t,f);for(let f=a;f<l;f+=2){const h=Math.min(f+2,l);i.push([f+n,u(f),h+n,u(h)]),i.push([f+n,d(f),h+n,d(h)])}return i.push([o,-t,o,2*t]),i}function rq(e,t,n,o,r,s,i,a){const l={...r};l.vx=(l.vx+s*ee.elan)*(1-ee.frottement),l.vy=(l.vy+i*ee.elan)*(1-ee.frottement);const u=Math.hypot(l.vx,l.vy);u>ee.vMax&&(l.vx*=ee.vMax/u,l.vy*=ee.vMax/u);const d=([f,h])=>{const p=l.vx*f+l.vy*h;p>=0||(l.vx-=(1+ee.rebond)*p*f,l.vy-=(1+ee.rebond)*p*h)};for(let f=0;f<2;f++){l.x+=l.vx/2,l.y+=l.vy/2;for(const[v,M,b,w]of oq(e,t,n,o,l.x,a)){const A=G8(l,a,v,M,b,w);A&&d(A)}const[h,p]=W8(e,t,n,o,l.x,l.y,a),m=h-l.x,g=p-l.y,y=Math.hypot(m,g);y>1e-9&&d([m/y,g/y]),l.x=h,l.y=p}return l}function sq(e,t,n,o){const r=c.birdX,s=c.birdY;eq(e);const i=nq();if(c.dlBoule>0){const a=o>1?1/o:1,l=rq(e,c.height,c.dlS,c.dlXG,{x:r,y:s,vx:c.dlVx,vy:c.dlVy},t*a,n*a,i);c.birdX=l.x,c.birdY=l.y,c.dlVx=l.vx,c.dlVy=l.vy,c.dlRot=lp(c.dlRot,l.x-r,l.y-s,ee.boule);return}if(o>.001){const a=Ns*Math.min(1,o);c.birdX+=t/o*a,c.birdY+=n/o*a}[c.birdX,c.birdY]=W8(e,c.height,c.dlS,c.dlXG,c.birdX,c.birdY,i),c.dlVx=c.birdX-r,c.dlVy=c.birdY-s}function iq(e,t,n){if(c.dlPhase==="none"){!c.injecting&&!gb(c)&&(c.dlTimer--,c.dlTimer<=0&&X$());return}if(c.dlPeurT++,c.dlPhase==="calme"){Z$();return}const o=c.dlPlan,r=c.dlLab;if(!o||!r){vd(!1);return}c.dlT++;const s=c.dlT;if(c.dlPhase==="arrivee"){c.dlS=Gb(c.dlS,jb(Kc(o),c.currentSpeed));const i=1-c.dlS/Kc(o);c.dlXG=-Oe+(Y$(o)+Oe)*i,sq(o,e,t,n),c.dlS<=0&&(c.birdX=Math.max(c.birdX,o.xEntree),c.dlPhase="jeu",c.dlT=0,c.dlJeuT=0,c.dlBoule=Math.max(c.dlBoule,1/ee.mue));return}if(c.dlJeuT++,c.dlPhase==="jeu"){X8(),c.dlChrono=Math.max(0,c.dlChrono-1);const i=n>1?1/n:1,a=c.birdX,l=c.birdY,u=z$(r,{x:a,y:l,vx:c.dlVx,vy:c.dlVy},e*i,t*i,bd(),c.dlJeuT);if(c.birdX=u.x,c.birdY=u.y,c.dlVx=u.vx,c.dlVy=u.vy,c.dlRot=lp(c.dlRot,u.x-a,u.y-l,ee.boule),V$(r,c.birdX,c.birdY)){const f=Math.ceil(c.dlChrono/60)*ee.prime;c.souffle+=f,f>0&&c.floats.push({x:c.birdX,y:c.birdY-16,t:`◇ +${f}`,life:60,col:""}),c.dlPhase="porte",c.dlT=0,c.dlVx=0,c.dlVy=0}else c.dlChrono<=0&&(c.dlPhase="effondre",c.dlT=0,c.dlVx=0,c.dlVy=0);return}if(c.dlPhase==="porte"){const[i,a]=ma(r,r.sortie);c.birdX+=(i-c.birdX)*.25,c.birdY+=(a-c.birdY)*.25,c.dlEchelle=1-Io((s/ee.porte-.05)/.4),s>=ee.porte&&(c.dlPhase="teleporte",c.dlT=0,c.dlBoule=1,c.dlEchelle=0,c.birdX=i,c.birdY=a,uq(r));return}if(c.dlPhase==="teleporte"){dq(r,s);return}aq(s)}function aq(e){const t=Xo;if(e===t.detache&&(Lb()||(c.lives--,c.lives>0&&c.coups++),lB(c.lives<=0,c.birdX)),!(e<t.detache||c.lives>0)){zb(e),e>=t.finPartie&&(c.lives=0,Jr(),vd(!1),yi.onDeath());return}e>=t.detache&&!ae()&&c.porteur?cq(e):lq(e)}function cq(e){const t=Xo,n=c.porteur;if(!n)return;const{width:o,height:r}=c;for(;n.t<e;)B6(n,o,r);if(e<t.accroche){zb(e);return}const[s,i]=sB(n,o,r);e>t.accroche&&(c.dlRot=lp(c.dlRot,s-c.birdX,i-c.birdY,ee.boule)),c.birdX=s,c.birdY=i,c.dlVy=0,c.dlEchelle=i>r+ee.boule*3?0:1,e>=Ds.mue&&(c.dlBoule=Math.max(0,1-(e-Ds.mue)/t.formation)),e>=Ds.mueFin&&(c.lookX=0,c.lookY=-1),e>=Ds.vol&&vd(!0)}function lq(e){const t=Xo.repli;if(e<t.remonte){zb(e);return}c.dlEchelle=1,W1(),e>=t.mue&&(c.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&vd(!0)}function zb(e){e<=ee.effondre||c.dlEchelle===0||(c.dlVy+=.28,c.birdY+=c.dlVy,c.birdY>c.height+ee.boule*3&&(c.dlEchelle=0,c.dlVy=0))}function uq(e){const t=bd(),n=c.dlJeuT,o=e.ploie;c.dlDebris=[...Dh(e,t,n).map((r,s)=>P3(r,e.contour[s].chute)),...e.murs.map(r=>P3(ga(r.base,r.graine,t,n,o,10),r.graine))]}function dq(e,t){const n=ee.sortie,o=J8(e,c.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Oe+.5}:null;for(const a of c.dlDebris)D$(a,r);c.dlDebris=c.dlDebris.filter(a=>a.y<c.height+400);const s=Xi(e)+6,i=c.height/2;if(t<n.crache)c.dlEchelle=0,t>=n.revient&&(c.birdX=s,c.birdY=i);else if(t<n.mue){const a=O((t-n.crache)/(n.atterrit-n.crache),0,1),l=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),c.dlRot=lp(c.dlRot,l-c.birdX,0,ee.boule),c.birdX=l,c.birdY=u,c.dlEchelle=.35+.65*(1-(1-O(a/.35,0,1))**3)}else c.birdX=s+n.portee,c.birdY=i,c.dlEchelle=1,c.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&vd(!0)}const up=-1,K8=-2,R3=new WeakMap;function si(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function fq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const of=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function hq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,l]=e[r],[u,d]=pd(s,i,a,l,t,n);o=Math.min(o,Math.hypot(u-t,d-n))}return o}function pq(e,t){const n=t[0],o=t[t.length-1],r=fq(t);for(const a of B8(e.seauxMurs,r[0],r[1])){const l=e.murs[a].base,u=l[0],d=l[l.length-1];if(of(u,n)&&of(d,o)||of(u,o)&&of(d,n))return a}let s=K8,i=.05;return e.contour.forEach((a,l)=>{const u=hq(a.base,r);u<i&&(i=u,s=e.murs.length+l)}),s}function mq(e,t){const n=ip(e),o=Math.min(t,n/4),r=a=>{let l=a;for(let u=1;u<e.length;u++){const[d,f]=e[u-1],[h,p]=e[u],m=Math.hypot(h-d,p-f);if(l<=m||u===e.length-1){const g=m>0?l/m:0;return[d+(h-d)*g,f+(p-f)*g]}l-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[l,u]=e[a-1],[d,f]=e[a];i+=Math.hypot(d-l,f-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Z8(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=si(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[l,u]=r[s];i<=t!=l<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(l-i)})}}return n.sort((o,r)=>o.y-r.y)}function ek(e,t,n,o){const r=Z8(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function tk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,l]=e[r];if(s<=t!=a<=t)return i+(l-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function nk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function F3(e,t,n){const o=si(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const gq=.7;function $3(e,t,n){const o=si(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>gq*Math.abs(i-r)}function Md(e){const t=R3.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(ip(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,d])=>(u===i.x0||u===i.x1)&&(d===i.y0||d===i.y1))};n.forEach((u,d)=>{const f=u.poly.length,h=new Int32Array(f);for(let v=0;v<f;v++)h[v]=o[d]&1<<v?up:pq(e,si(u,v));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([v,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=v*A-w*M}),a.sens[d]=m>=0?1:-1;const[g,,y]=Ru(p);a.gauche[d]=g,a.droite[d]=y});const l=u=>{const[d,f]=u[0],[h,p]=u[u.length-1];return Math.abs(p-f)<=Math.abs(h-d)};return e.murs.forEach((u,d)=>(l(u.base)?a.couches:a.debout).push(s[d])),e.contour.forEach((u,d)=>{const f=s[e.murs.length+d],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,v=u.rebours?p-g:g-p;Math.abs(v)<=Math.abs(y)?y>0&&a.couches.push(f):v>0&&a.debout.push(f)}),n.forEach((u,d)=>{const f=o[d];if(!f||f&f-1||d===e.entree||d===e.sortie)return;const h=ek(u,u.x,u.y,0);if(!h)return;const p=a.bords[d]?.[h[1].k];p<0||a.impasses.push({i:d,t:s[p],sol:mq(si(u,h[1].k),1.5),yc:h[1].y})}),R3.set(e,a),a}function wd(){return c.dlPhase==="teleporte"?c.dlT:c.dlPhase==="effondre"?Math.max(0,c.dlT-ee.effondre):0}function q3(){const e=c.dlPlan;if(!e||!c.dlLab)return!1;switch(c.dlPhase){case"arrivee":return xd(e)>0;case"jeu":case"porte":return!0;case"effondre":return wd()===0;default:return!1}}function dp(){const e=c.dlPlan;if(!e||!c.dlLab)return 0;switch(c.dlPhase){case"arrivee":return Io(xd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Io(wd()/(fn.retombee*60));default:return 0}}function yq(){const e=c.dlLab,t=dp();if(!e||t<=0)return null;const n=c.dlPhase==="arrivee"?c.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:l}=Md(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(d,f,h)=>d>r&&d<s&&f>i&&f<a+h&&(l||m0(u,d-n,f)||m0(u,d-n,f-h))}}const rf=0,X2=1,lu=2,Bc=3,Vo=fn.gouttes*2,bq=169,_3=1.2,xq=.035;function ok(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const rk=(()=>{const e=ok(53);return Array.from({length:Vo},()=>({l:4+e()*5,v:e()}))})();function vq(){return{lab:null,alea:ok(4321),x:new Float32Array(Vo),y:new Float32Array(Vo),al:new Float32Array(Vo),mode:new Uint8Array(Vo).fill(Bc),dir:new Int8Array(Vo),cible:new Float32Array(Vo),ici:new Int16Array(Vo),bord:new Int16Array(Vo)}}function sk(e){return Math.min(Vo,Math.round(fn.gouttes*e.cases.length/bq))}function ik(e,t,n,o){return ga(e.base,e.graine,t,n,o,e.n)}function ak(e,t,n,o,r,s,i){const[a,l]=e.base[0],[u,d]=e.base[e.base.length-1],f=e.base.length===2&&l===d;if(o<=0)return f?l:n;let h=i.get(e);if(h||(h=ik(e,o,r,s),i.set(e,h)),f){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,v=Math.min(g-1,Math.floor(y)),M=h[v][1],b=h[v+1][1];return M+(b-M)*(y-v)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,v]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=v+(b-v)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:tk(h,t)}function ck(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,l=(o+(r<0?i:-i)+a)%a;if(F3(s,l,i))return{i:n,k:l,passe:!1};if(t.bords[n]?.[l]!==up)return null;const u=s.nb[l],d=e.cases[u],f=t.sens[u],h=d.poly.length,p=(d.nb.indexOf(n)+(r<0?f:-f)+h)%h;return F3(d,p,f)?{i:u,k:p,passe:!0}:null}function Mq(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if($3(e.cases[n],o,g))return null;let y={i:n,k:o},v=0;for(let M=0;M<s;M++){const b=ck(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if($3(w,b.k,g))return null;b.passe&&v++;const A=t.bords[b.i]?.[b.k];if(A===up)return{d:v,ligne:si(w,b.k)};if(A===K8)return null;y=b}return null},a=i(-1),l=i(1);if(!a&&!l)return null;const u=!!a&&(!l||a.d<l.d||a.d===l.d&&r()<.5),d=u?a:l,[f,h]=wq(d.ligne,u?-1:1),p=h-f,m=Math.min(4,p/4);return{dir:u?-1:1,x:f+m+r()*(p-2*m)}}const I3=1.5;function wq(e,t){const[n,o]=nk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let l=1;l<r.length;l++){const[u,d]=r[l-1],[f,h]=r[l];if(h>=i-I3){a=f;continue}a=d===h?u:u+(f-u)*(i-I3-d)/(h-d);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function U3(e){e.lab=null,e.mode.fill(Bc),e.al.fill(0)}function Aq(e){const t=c.dlLab;if(!t){e.lab&&U3(e);return}e.lab!==t&&(U3(e),e.lab=t);const n=dp(),o=wd()>0,r=Md(t),{cases:s}=t,i=sk(t),a=bd(),l=c.dlJeuT,u=t.ploie,d=u+2,f=new Map,h=(p,m,g)=>ak(r.traits[p],m,g,a,l,u,f);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+rk[p].v*.8)*fn.chute;if(m===Bc){if(n<=0||o||e.alea()>xq)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),C=b+A+e.alea()*(w-2*A),E=Z8(s[M],C)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(L>=0?h(L,C,E.y):E.y)+2,e.mode[p]=rf,e.al[p]=0;continue}const v=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Bc:rf;continue}if(m===rf){const M=e.x[p];let b=e.y[p]+y;const w=ek(s[v],M,e.y[p],d)?.[1];if(!w)e.mode[p]=lu;else{const A=r.bords[v]?.[w.k];if(A>=0){const C=h(A,M,w.y)-_3;if(b>=C){b=C;const E=Mq(t,r,v,w.k,e.alea);E?(e.mode[p]=X2,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=lu}}else b>=w.y&&(A===up?e.ici[p]=s[v].nb[w.k]:e.mode[p]=lu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===X2){const M=e.dir[p],b=e.x[p]+M*fn.glisse;let w=v,A=e.bord[p],C=!1;for(let E=0;E<32;E++){const[L,T]=nk(si(s[w],A));if(M<0?b>=L:b<T)break;const S=ck(t,r,w,A,M);if(!S){C=!0;break}w=S.i,A=S.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,C)e.mode[p]=lu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,tk(si(s[w],A),b))-_3);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=rf)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Bc)}}}function kq(e){const t=c.dlPhase==="arrivee";return{arrive:t,f:t?xd(e):1,s:t?c.dlS:0,tau:wd(),mol:bd(),q:c.dlJeuT,reduit:ae()}}const O3=14;function Cq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*ip(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,l]=e[i-1],[u,d]=e[i],f=Math.hypot(u-a,d-l);if(r<=f){const h=f>0?r/f:0;return s.push([a+(u-a)*h,l+(d-l)*h]),s}s.push([u,d]),r-=f}return s}function Lq(e,t){const n=Md(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const f=a.bord||t.reduit?1:H8(t.f,a.rang);f>.001&&i.push(Cq(a.base,f));continue}const l=ik(a,t.mol,t.q,o);if(t.tau<=0){i.push(l);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,d=O3*(1-Math.exp(-u/O3));i.push(l.map(([f,h])=>[f,h+d]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const lk=5;function Eq(e,t,n,o){const r=Md(e),s=new Map;return r.impasses.map(({i,t:a,sol:l,yc:u})=>{const d=e.cases[i],f=t.tau>0?u:ak(a,d.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+fn.respire*.35*Math.sin(n*.021+i*1.7),p=fn.brumeHaut*e.cote*h*(1-o/lk),m=f-u;return[...l.map(([g,y])=>[g,y+m]),...[...l].reverse().map(([g,y])=>[g,y+m-p])]})}function Sq(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const l=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([d,f])=>[o+(d-o)*l,r+(f-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[V8(e,t.mol,t.q)]}const mn=16,Am=8,km=4;let wr=null;function Pq(e,t){if(!wr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;wr={c:n,x:o}}return(wr.c.width!==e||wr.c.height!==t)&&(wr.c.width=e,wr.c.height=t),wr.x}function Wl(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[l,u]=r[a];e.lineTo(l+n,u+o)}}}function Tq(e,t){const n=c.dlLab,o=c.dlPlan,r=dp();if(!n||!o||r<=.001)return;const s=Md(n),i=kq(o),{arrive:a,tau:l,reduit:u}=i,{x0:d,y0:f}=n.boite,h=n.boite.x1-d,p=n.boite.y1-f,{ox:m,oy:g}=t,y=!a&&l<=0?V8(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=l>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:Sq(n,i))Wl(e,[B],m,g),e.fill();e.globalAlpha=1;const v=l>0?Io(l/(fn.retombee*60)):0,M=u?1:1+(fn.resserre-1)*(1-r),b=fn.portee*n.cote*(a?M:1)*(1+1.2*v),w=a?.35+.65*r:1-v,A=2/fn.flou,C=Math.ceil((h+2*mn)*A),E=Math.ceil((p+2*mn)*A),L=Pq(C,E);if(!L||!wr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,C,E),L.setTransform(A,0,0,A,(mn-d)*A,(mn-f)*A);const T=s.droit||l>0?null:y??n.tour;T&&(L.save(),Wl(L,[T]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:S,debout:P}=Lq(n,i);for(let B=0;B<Am;B++){const $=(B+1)*b/Am;L.globalAlpha=.04+.42*(1-B/Am),L.lineWidth=$,Wl(L,S,0,$/2),L.stroke()}for(let B=0;B<km;B++){const $=(B+1)*b*.5/km;L.globalAlpha=(.06+.5*(1-B/km))*fn.debout,L.lineWidth=$,Wl(L,P,-$/2,0),L.stroke()}for(let B=0;B<lk;B++)L.globalAlpha=fn.brume*.24*(a?r:1),Wl(L,Eq(n,i,t.image,B)),L.fill();T&&L.restore();const F=L.createLinearGradient(0,f,0,f+p);t.teintes.forEach((B,$)=>F.addColorStop($/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=F,L.fillRect(d-mn,f-mn,h+2*mn,p+2*mn),e.globalAlpha=w,e.drawImage(wr.c,0,0,(h+2*mn)*A,(p+2*mn)*A,m+d-mn+i.s,g+f-mn,h+2*mn,p+2*mn),e.globalAlpha=1}function Dq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=wd()>0?1:dp();if(a<=0)return;const l=sk(s),u=n+(c.dlPhase==="arrivee"?c.dlS:0);e.lineCap="round",e.lineWidth=.7;const d=10;for(let f=1;f<=d;f++){let h=!0;e.beginPath();for(let p=0;p<l;p++){const m=t.al[p];if(t.mode[p]===Bc||m<=.01||Math.ceil(m*d)!==f)continue;const g=t.x[p]+u,y=t.y[p]+o,v=rk[p].l;e.moveTo(g,y),t.mode[p]===X2?e.lineTo(g-t.dir[p]*v*.8,y):t.mode[p]===lu?e.lineTo(g+.5,y):e.lineTo(g,y-v),h=!1}h||(e.strokeStyle=r(fn.encreGouttes*a*f/d),e.stroke())}}const Bq=2026,Rq=7e3,Fq=2200,sf=1500,Q3=10,Rc=.4,$q=2,qq=8e6;function _q(e,t,n){return n*Rc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function Iq(e,t,n){const o=e*2*t*(1+2*Rc),r=Math.min($q,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(qq/o)):r}function*Uq(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Rc),i=Iq(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const l=a.getContext("2d");if(!l)return null;l.scale(i,i);const u=Pa(Bq),d=()=>(u()+u()+u()+u()-2)/2;l.fillStyle=Wt.fond,l.fillRect(0,0,r,s);const f=(M,b,w,A,C)=>{for(const E of[0,-s,s])if(!(E&&(b+E+w<=0||b+E-w>=s)))for(const L of[-r,0,r]){const T=l.createRadialGradient(M+L,b+E,0,M+L,b+E,w);T.addColorStop(0,`rgba(${A},${C})`),T.addColorStop(1,`rgba(${A},0)`),l.fillStyle=T,l.fillRect(M+L-w,b+E-w,2*w,2*w)}},h=M=>_q(M,r,n);for(let M=0;M<6;M++)f(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Wt.nebuleuses[0]:Wt.nebuleuses[1],.12);yield;for(let M=0;M<90;M++){const b=u()*r;f(b,h(b)+d()*n*.12,(.1+u()*.2)*n,u()<.7?Wt.lueurs[0]:Wt.lueurs[1],.07),M%Q3===Q3-1&&(yield)}for(let M=0;M<Rq;M++){const b=u()*r,w=h(b)+d()*n*.16;l.fillStyle=`rgba(${u()<.8?Wt.etoiles[0]:Wt.etoiles[1]},${.25+u()*.6})`,l.fillRect(b,w,u()<.94?.8:1.5,u()<.94?.8:1.5),M%sf===sf-1&&(yield)}for(let M=0;M<40;M++){const b=u()*r;f(b,h(b)+d()*n*.04,(.04+u()*.08)*n,Wt.poussiere,.5)}yield;for(let M=0;M<Fq;M++){l.fillStyle=`rgba(${Wt.etoiles[0]},${.2+u()*.55})`;const b=u()<.92?.8:1.6;l.fillRect(u()*r,u()*s,b,b),M%sf===sf-1&&(yield)}const p=r*.3,m=n*Rc+n*.22,g=n*.07;l.beginPath(),l.arc(p,m,g,0,Math.PI*2),l.fillStyle=Wt.planete,l.fill();const y=l.createRadialGradient(p+g*.5,m-g*.3,g*.2,p+g*.2,m,g*1.3);y.addColorStop(0,`rgba(${Wt.fondRgb.join(",")},0)`),y.addColorStop(1,`rgba(${Wt.fondRgb.join(",")},0.85)`),l.fillStyle=y,l.fill();const v=e.createPattern(a,"repeat");return v?{motif:v,periode:r,marge:n*Rc,densite:i}:null}const K2=375,Oq=(e,t,n)=>e+(t-e)*n,Qq=(e,t)=>(e%t+t)%t,Bh=4;function uk(){return{debut:Ve,fin:Ir()}}const Nq=Array.from({length:Bh},uk);function Vb(e){return Nq[e]??uk()}function jq(e,t){const{debut:n,fin:o}=Vb(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function Gq(e,t){return t>=Vb(e).fin}function dk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function zq(e,t,n,o,r){return r.vit[e]*(n.d0+dk(o,t))/n.s0}function Vq(e,t,n){const o=e.cretes[t],r=Qq(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return Oq(o[s],o[s+1],r-s)}function Jq(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Bl(e){const t=e.y+e.h*U.horizon,n=e.y+e.h*U.bas,o=U.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-U.boule),zb:o}}function Cm(e,t){const n=(t-e.za)/U.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Wq(e,t){const n=U.longueur,o=Math.floor((e+U.proche)/n-1)+1,r=Math.ceil((e+U.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,d=e+U.profondeur,f=XA({avance:e}),h=y2(u,f),p=fh(u,f),m=Math.max(o,Math.min(r,Math.floor(d/n))),g=b=>b*n+n/2-U.entree,y=b=>sr.courbe*(y2(u,g(b))-h),v=b=>sr.courbe*(fh(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(d-m*n),i[M(m)]=-v(m)*(d-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+v(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-v(b)*n}const a=t?t.fin+1:1/0,l=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const d=u*n-e,f=Math.max(U.proche,d),h=Math.min(U.loin,d+n);if(h<=f)continue;const p=Math.pow(Math.max(0,1-(f+h)/2/U.loin),1.2),m=u-o;l.push({k:u,z0:f,z1:h,fondu:p,za:d,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return l}function Hq(e,t){const n=XA(e),o=-(y2(e.table,n)/(Math.PI/2)*t.w*sr.glisse),r=fh(e.table,n)/(Math.PI/4)*t.h*sr.leve*sr.glisse,s=Rc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function fp(e){return e.sortie<0?0:Math.min(1,e.sortie*N/xe.blanc)}function fk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*N:0,r=t6(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*U.boule/t.zb}}function Yq(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*N):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Je=(e,t)=>`rgba(${e.join(",")},${t})`,N3=4,j3=.03,Hl=3,Xq=.012,Z2=(e,t)=>(e%t+t)%t,Wr=10.5,Jb=1.6,hk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Wb=hk(V),Bi=hk(_e),Kq=Wb.map((e,t)=>Math.round(e+(Bi[t]-e)*.42)),Zq=Wb.map((e,t)=>Math.round(e+(Bi[t]-e)*.21));function pk(e,t,n,o,r){const s=ae(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Ut.ecrase,1+Ut.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const l=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};l(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Je(Kq,.85*Ut.volume)),u.addColorStop(.45,Je(Zq,.5*Ut.volume)),u.addColorStop(1,Je(Wb,0)),l(u);const d=s?1:3;e.lineCap="round";for(let y=0;y<d;y++){const v=y?lT(r.balle,r.w,N*Ut.flou*y):r.balle,M=Ut.couture.force*(y?.4:1)/(d>1?1.25:1);dT(v,o).forEach((b,w)=>{if(b.length){e.lineWidth=Ut.couture.large*o*[.55,.8,1][w],e.strokeStyle=Je(Bi,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Je(U.sombre,0)),u.addColorStop(1,Je(U.sombre,.85*Ut.bord)),l(u);const f=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(f,h,o*.62,f,h,o*1.05),u.addColorStop(0,Je(U.lumiere,.55*Ut.verre)),u.addColorStop(1,Je(U.lumiere,0)),l(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Je(Bi,.35*Ut.reflet)),u.addColorStop(1,Je(Bi,0)),l(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Je(Bi,.9*Ut.reflet)),u.addColorStop(1,Je(Bi,0)),l(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Jb,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function e_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=IA(e.roulis),s=YA(e)%1*U.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Ut.cahots*t*Math.sin(Math.PI*i),l=Ut.tremble*t*e.peur;return{x:-o*a+l*Math.sin(e.age*1.9),y:-r*a+l*Math.cos(e.age*2.3)}}function t_(e,t,n){return new DOMMatrix().translateSelf(t.x+Z2(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function n_(e,t,n,o=_e){const r=fp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function eg(e,t,n,o){const r=Bl(n),{cx:s,cy:i,f:a}=r,l=U.cases,u=U.longueur,d=Math.PI*2/l,f=o?.rogne??n;e.save(),e.beginPath(),e.rect(f.x,f.y,f.w,f.h),e.clip();const h=(b,w,A,C=1)=>s+a*(C*Math.cos(b)+A)/w,p=(b,w,A,C=1)=>i-a*(C*Math.sin(b)+A)/w,m=[];for(const b of Wq(t.avance,t)){const{k:w,z0:A,z1:C,fondu:E}=b;if(o&&a/C>o.rayonMax)continue;const[L,T]=Cm(b,A),[S,P]=Cm(b,C),F=Wi(t,w),B=Wi(t,w-1),$=Q=>!!F&&F.trous[Z2(Q,l)]===1,_=Q=>!!B&&B.trous[Z2(Q,l)]===1,R=Q=>{const W=Q*d+t.tour,se=W+d;e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(se,A,L),p(se,A,T)),e.lineTo(h(se,C,S),p(se,C,P)),e.lineTo(h(W,C,S),p(W,C,P)),e.closePath()};for(const Q of[0,1]){e.beginPath();for(let W=0;W<l;W++)!$(W)&&(W+w&1)===Q&&R(W);e.fillStyle=Je(U.verre,U.voile*(Q?1:.55)*E),e.fill()}const J=w*u-t.avance,q=(A+C)/2;if(F?.givre&&J>U.proche&&q<U.givre){const Q=Math.min(1,(U.givre-q)/2)*E,W=1/J,se=1/(J+u),Ae=(b.xb-b.xa)/u,z=(b.yb-b.ya)/u,j=b.xa-Ae*b.za,X=b.ya-z*b.za,K=(ne,yt)=>s+a*Ae+a*(Math.cos(ne*d+t.tour)+j)*(W+(se-W)*yt),de=(ne,yt)=>i-a*z-a*(Math.sin(ne*d+t.tour)+X)*(W+(se-W)*yt),{pointes:ie,cristaux:be}=F.givre;e.beginPath();for(let ne=0;ne+5<ie.length;ne+=6)e.moveTo(K(ie[ne],ie[ne+1]),de(ie[ne],ie[ne+1])),e.lineTo(K(ie[ne+2],ie[ne+3]),de(ie[ne+2],ie[ne+3])),e.lineTo(K(ie[ne+4],ie[ne+5]),de(ie[ne+4],ie[ne+5])),e.closePath();e.fillStyle=Je(U.pointe,.18*Q),e.fill(),e.lineWidth=.8,e.strokeStyle=Je(U.pointeTrait,.6*Q),e.stroke(),e.beginPath();for(let ne=0;ne+3<be.length;ne+=4)e.moveTo(K(be[ne],be[ne+1]),de(be[ne],be[ne+1])),e.lineTo(K(be[ne+2],be[ne+3]),de(be[ne+2],be[ne+3]));if(e.strokeStyle=Je(U.cristal,.85*Q),e.stroke(),q>.5){const[ne,yt]=Cm(b,q);for(let ke=0;ke<l;ke++)$(ke)&&m.push([w,ke,q,ne,yt])}}e.beginPath();for(let Q=0;Q<l;Q++){const W=Q*d+t.tour;$(Q)&&$(Q-1)||(e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(W,C,S),p(W,C,P))),$(Q)&&_(Q)||(e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(W+d,A,L),p(W+d,A,T)))}const Y=Math.max(.3,Math.min(2.4,1.4/A));e.lineWidth=Y+1.4,e.strokeStyle=Je(U.clair,U.lisere*E),e.stroke(),e.lineWidth=Y,e.strokeStyle=Je(U.sombre,.95*E),e.stroke()}if(m.length&&!ae()){const b=t.age*N,w=Array.from({length:N3*Hl},()=>[]);let A=0,C=0;const E=(T,S,P,F)=>{const B=Math.max(U.proche,S);F.push(h(T,B,A,P),p(T,B,C,P))};for(const[T,S,P,F,B]of m){A=F,C=B;const $=(S+.5)*d+t.tour,_=Math.pow(Math.max(0,1-P/U.loin),1.2)*.45*U.brume;for(let R=0;R<U.filets;R++){const J=Cr(T,S,20,R),q=Cr(T,S,21,R),Y=Cr(T,S,22,R),Q=(b*.42+R/U.filets+Y)%1,W=.42*Math.sin(Math.PI*Q)*_*Math.min(1,P/3);if(W<Xq)continue;const se=Math.max(.8,Math.min(3.5,5/P))*(.6+q),Ae=[];for(const X of[Math.max(0,Q-.05),Q])if(X<.72){const K=ht(X/.72);E($+(J-.5)*d*5*(1-K),P+(q*1.6-.3)*u*5*(1-K),.97,Ae)}else{const K=(X-.72)/.28;E($+(Y-.5)*d*.8*K,P+(Y-.5)*u*K,1+K*.9,Ae)}if(Math.hypot(Ae[2]-Ae[0],Ae[3]-Ae[1])<1)continue;const z=Math.min(N3-1,Math.floor(W/j3)),j=Math.min(Hl-1,Math.floor(se/1.4));w[z*Hl+j].push(...Ae)}}e.lineCap="round",e.strokeStyle=Je(U.brumeTeinte,1);const L=e.globalAlpha;w.forEach((T,S)=>{if(T.length){e.globalAlpha=L*(Math.floor(S/Hl)+.5)*j3,e.lineWidth=(S%Hl+.5)*1.4,e.beginPath();for(let P=0;P+3<T.length;P+=4)e.moveTo(T[P],T[P+1]),e.lineTo(T[P+2],T[P+3]);e.stroke()}}),e.globalAlpha=L,e.lineCap="butt"}const g=fk(t,r),y=Yq(t,ae()),v=e.globalAlpha;e.globalAlpha=v*y;const M=qT(t);if(t.chute<0&&y>0&&(o?.lueur??1)>0&&M>0){e.globalAlpha=v*y*(o?.lueur??1)*M;const b=-Math.PI/2+t.roulis,w=s+a*Math.cos(b)/r.zb,A=i-a*Math.sin(b)/r.zb,C=g.r*2.4,E=e.createRadialGradient(w,A,0,w,A,C);E.addColorStop(0,Je(U.lumiere,U.eclaire)),E.addColorStop(1,Je(U.lumiere,0)),e.fillStyle=E,e.beginPath(),e.ellipse(w,A,C,C*.35,-t.roulis,0,Math.PI*2),e.fill();const L=e.createRadialGradient(w,A,0,w,A,g.r*1.1);L.addColorStop(0,Je(U.sombre,.75*Ut.ombre)),L.addColorStop(1,Je(U.sombre,0)),e.fillStyle=L,e.beginPath(),e.ellipse(w,A,g.r*1.1,g.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=v*y,y>0&&(o?.zephyr??!0)){const b=ae(),w=e_(t,g.r,b||t.chute>=0||t.sortie>=0),A=g.x+w.x,C=g.y+w.y,E=()=>pk(e,A,C,g.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:_T(t),contact:IA(t.roulis),lisere:t.eclair>0?j1:_e});o?.balle?o.balle(e,A,C,g.r,E):E()}e.globalAlpha=v,e.restore()}const g0=Math.PI*2,mk=(e,t,n)=>Math.max(t,Math.min(n,e)),o_=(e,t,n)=>e+(t-e)*n,Bf=e=>{const t=mk(e,0,1);return t*t*(3-2*t)};function r_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function gk(e,t,n,o=!1){const r=Bl(n);return MR(o?Math.min(e,c8):e,t,{x:r.cx,y:r.cy})}function s_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Bl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0}};switch(e.gcPhase){case"tube":case"choix":{const l=e.gcTube,u=l?Hq(l,n):{x:0,y:0},d=o?0:-Math.max(0,e.gcT-rs)*N*U.derive;return{...a,couvre:!0,papier:l?fp(l):0,decal:{x:d+u.x,y:u.y}}}case"retour":return a;default:{const l=br(e.gcT),u=gk(e.gcT,t,n,o),d=o?l.entree:0,f=Math.hypot(t.w,t.h)/2,h=u.r>0?o_(.35,1,Bf(l.montee*1.2))*(1-Bf((u.r-.85*f)/(.25*f)))*l8(e.gcT)*(1-l.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/ld(t,i),couvre:d>=1||u.r>0&&r_(u,t),fondu:d,anneau:Math.min(1,Ui.anneau*h*(1+r)),largeur:Math.min(Ui.anneauPart*u.r,Ui.anneauLargeur*t.h/oe.ecranRef)+1,fil:Ui.fil*(1-Bf(l.entree/.6))}}}}function i_(e=c){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Ui.pluie;return Bf((e.gcT*N-t)/(n-t))}case"retour":return HR(Math.max(0,e.gcRetour)*N);default:return 1}}function Hb(e=c){return e.gcPhase!=="none"}const Yl=3;function a_(e=c,t=null){const n=o=>Math.round(mk(o,0,1)*8)*Yl;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Yl]:Gq(Bh-1,e.gcT)?[3*Yl]:[];case"tube":case"choix":return[Yl,n(e.gcTube?fp(e.gcTube):0)];case"retour":return[2*Yl,n(g8(Math.max(0,e.gcRetour)*N))];default:return[]}}const yk=[1024,512,256,128,64];let ar=null,uu=null,Rh="",Zc=[],Rf="",rc=null;function Yb(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(t_(e,{x:0,y:0},r)))}function*c_(e,t,n){const o=[];let r=null;for(const s of yk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const l=s/(2*n);Yb(e,{x:s/2,y:s/2},l,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,g0),a.fill(),r=i,o.unshift(i),yield}bk(Zc),Zc=o}function bk(e){for(const t of e)t.width=0}function l_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==Rh&&(Rh=r,Rf="",rc=null,uu=Uq(e,t.w,t.h,o)),uu){const a=uu.next();a.done&&(ar=a.value,uu=null);return}if(!ar||!n.sphere)return;const s=ld(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Rf&&(Rf=i,rc=c_(ar,n.fond,s)),rc&&rc.next().done&&(rc=null)}function u_(){ar=null,uu=null,Rh="",bk(Zc),Zc=[],Rf="",rc=null}function d_(e,t,n,o,r=0){if(c.gcPhase==="none")return Rh&&u_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:c.width,h:c.height},a=s_(c,s,i,ae(),r);return a&&l_(e,s,a),a}function xk(e,t,n,o,r,s,i,a){ar?(Yb(ar,n,o,t.fond,t.decal),e.fillStyle=ar.motif):e.fillStyle=Wt.fond,e.fillRect(r,s,i,a)}function f_(e,t,n){e.fillStyle=Wt.fond,e.fillRect(0,0,t,n)}function h_(e,t,n,o){if(t.papier<1){const r=t.sphere;xk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o)}vk(e,t,n,o)}function p_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Zc.find(l=>l.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const l=i<=yk[0]&&!Zc.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,g0),ar&&!l?(Yb(ar,s,t.echelle,t.fond,t.decal),e.fillStyle=ar.motif):e.fillStyle=Wt.fond,e.fill()}if(t.anneau>.004&&m_(e,s,t.anneau,t.largeur),t.fil>.004){e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r),0,g0),e.lineWidth=Ui.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,xk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function m_(e,t,n,o){const r=3*o,s=e.createRadialGradient(t.x,t.y,t.r,t.x,t.y,t.r+r),[i,a,l]=Ui.lumiere;for(let u=0;u<=8;u++){const d=u/8,f=u===8?0:n*Math.exp(-((d*r/o)**2));s.addColorStop(d,`rgba(${i},${a},${l},${f.toFixed(4)})`)}e.beginPath(),e.arc(t.x,t.y,t.r+r,0,g0),e.arc(t.x,t.y,t.r,0,g0,!0),e.fillStyle=s,e.fill()}function vk(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=_e,e.fillRect(0,0,n,o),e.globalAlpha=r}const G3=Math.PI*2,Ff=(e,t,n)=>Math.max(t,Math.min(n,e)),z3=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],sc=(e,t=1)=>`rgba(${Math.round(Ff(e[0],0,255))},${Math.round(Ff(e[1],0,255))},${Math.round(Ff(e[2],0,255))},${t})`,Xt=4,Lm=3;function g_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],l)=>{const u=G3*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+G3*Bb(e,l,31,7))}),r*ye.monts.ondulation*o}function y_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,l=[];for(let d=-Xt;d<=t+Xt;d+=Xt){const f=d+o.dec;l.push(o.crete(f)+g_(o.i,f,o.per,s)+i-a*d)}const u=(d,f)=>{e.beginPath(),f&&e.moveTo(-Xt,n+20),l.forEach((h,p)=>e.lineTo(-Xt+p*Xt,h+d)),f&&(e.lineTo(t+Xt,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const d=ye.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let f=1;for(let h=0;h<Lm;h++){const p=1-(h+1)/Lm;e.globalAlpha=f>0?1-p/f:1,f=p,u(d*(h/(Lm-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const d=ye.monts.perleLarg*s,f=ye.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=sc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-d/2,d,1],[-d-f/4,f/2,.5],[-d-f/2,f,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ye.monts.granulation>0&&(e.globalAlpha=ye.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function b_(e,t,n,o,r,s,i,a){const l=e.globalAlpha;if(a){const A=g8(o);if(A<=0)return;e.globalAlpha=l*A,e.fillStyle=sc(i),e.fillRect(0,0,t,n),e.globalAlpha=l;return}const u=n/375,d=wh(o,n),f=ye.ciel,h=f.perle*u,p=f.traine*u;if(d.y-(h+p+f.ondulation*u)>=n)return;const m=A=>{const C=[];for(let E=-Xt;E<=t+Xt;E+=Xt)C.push(d.y+IR(E,u)+A);return C},g=(A,C)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-Xt+L*Xt,E)),C)for(let E=C.length-1;E>=0;E--)e.lineTo(-Xt+E*Xt,C[E]);else e.lineTo(t+Xt,n+2),e.lineTo(-Xt,n+2);e.closePath()},y=z3(r,s,Ff(d.y/n,0,1)),v=z3(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,d.y-h-p,0,d.y-h);b.addColorStop(0,sc(v,0)),b.addColorStop(1,sc(v,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=sc(v),g(M,w),e.fill(),e.fillStyle=sc(i),g(w,null),e.fill()}const V3=Math.PI*2,x_=(e,t,n)=>Math.max(t,Math.min(n,e)),za=e=>{const t=x_(e,0,1);return t*t*(3-2*t)},af=oe.montee+oe.effondrement+oe.entree;function v_(e,t=!1){const n=gt(e)*N,o=oe.montee,r=br(e).montee,s=bR(e),i=n>=0&&n<af,a=1-za((n-Ga.b)/Math.max(.05,af-Ga.b)),l=za((n-o)/Math.max(.1,Ga.milieu-o)),u=(.25*za((r-.3)/.7)+.75*l)*a,d=i?ct.noircit*(1-l8(e)):0,f=i?ct.sombre*l:0;if(t||!i)return{t:n,sombre:f,noir:d,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ct.ondule/3),p=af-ct.tourDuree,m=(n-p)/ct.tourDuree,g=m>0&&m<1&&ct.tours>0,y=oe.seuil.eteint;return{t:n,sombre:f,noir:d,ondule:ct.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:ct.allonge*za((n-(Ga.milieu-y))/y)*(1-za((n-Ga.milieu)/Math.max(.1,af-Ga.milieu))),angle:g?ct.tours*V3*za(m):0,vit:g?ct.tours*V3*6*m*(1-m)/ct.tourDuree:0}}function M_(e,t,n,o,r=ct.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const l=a*s,u=1-Math.min(1,Math.abs(l+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(l*.05+o*9)+n*.4*Math.sin(l*.13-o*5)}return i}function w_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=d=>[[0,0],[o,0],[0,r],[o,r]].every(([f,h])=>{const p=f-t,m=h-n,g=t+(p*s-m*i)/d,y=n+(p*i+m*s)/d;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let l=1,u=4;for(let d=0;d<24;d++){const f=(l+u)/2;a(f)?u=f:l=f}return u}function A_(){return{x:0,y:0,w:G.largeur,h:G.hauteur}}function k_(){return{x:G.origine.x,y:G.origine.y,w:c.width,h:c.height}}function Ad(e=c.gcT,t=ae()){const n=G.origine,o=`${e}|${+t}|${G.largeur}|${G.hauteur}|${n.x}|${n.y}|${c.width}|${c.height}`,r=Xl.get(o);if(r)return r;const s=gk(e,A_(),k_(),t);return Xl.size>=C_&&Xl.delete(Xl.keys().next().value),Xl.set(o,s),s}const C_=8,Xl=new Map;function el(e=c.gcT,t=ae()){const n=Ad(e,t);return{x:n.x-G.origine.x,y:n.y-G.origine.y,r:n.r}}const L_=2;function hp(){return{x:-G.origine.x,y:-G.origine.y,w:G.largeur,h:G.hauteur}}function Mk(){const e=Bl({x:0,y:0,w:c.width,h:c.height});return ld(hp(),{x:e.cx,y:e.cy})}function Xb(e=ae()){return{sphere:t=>el(t,e),rFin:Mk(),cadre:{x:0,y:0,w:c.width,h:c.height}}}function E_(){const e=G.origine;return`${G.largeur}|${G.hauteur}|${e.x}|${e.y}|${c.width}|${c.height}`}const S_=Math.PI*2,Va=Wt.fondRgb.join(","),P_=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Kb(e=c,t=ae()){if(!P_(e))return null;const n=v_(e.gcT,t),o=H6(),r=Math.max(0,Math.min(1,(n.t-oe.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const Fh={copie:0,pose:0,appels:0};function wk(e,t,n){Fh.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),Fh.appels++}const J3=new WeakMap;function T_(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=J3.get(t);n||(n=document.createElement("canvas"),J3.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),Fh.copie+=n.width*n.height,n):null}function Ak(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const kk=()=>(G.hauteur||375)/oe.ecranRef;function Ck(e,t,n,o,r,s,i){const a=kk();if(s.ondule*a<.1&&s.tire<5e-4)return;const l=T_(e);if(!l)return;const u=l.height/n,d=G.hauteur||n,f=s.ondule*a,h=M_(d,o.y+r,f,s.t,f<ct.onduleFine?ct.bandes/2:ct.bandes),p=d/h.length;e.save(),i&&e.clearRect(0,0,t,n),Ak(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const v=g*u,M=Math.min(l.height-v,(y-g)*u+1);M<=0||(e.drawImage(l,0,v,l.width,M,h[m],g,t,M/u),wk(e.canvas,l.width,M))}e.restore()}const W3=new WeakMap;function Lk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=W3.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},W3.set(s,i));const a=Math.max(1,Math.round(s.width*ct.traineReduite)),l=Math.max(1,Math.round(s.height*ct.traineReduite));for(const d of[i.a,i.b])(d.width!==a||d.height!==l)&&(d.width=a,d.height=l,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,l),u.setTransform(a/t,0,0,l/n,0,0),Ak(u,o.x,o.y,-r.vit*.025,1+r.allonge/ct.echos),u.globalAlpha=.24*(1-1/(ct.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=ct.traineGarde,u.drawImage(i.b,0,0,a,l,0,0,t,n)),Fh.copie+=2*a*l,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,l,0,0,t,n),wk(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function H3(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),l=Math.min(n,o.y+r);a>s&&l>i&&e.fillRect(s,i,a-s,l-i)}function D_(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=kk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Va},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Va},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Va},0)`),e.fillStyle=a,H3(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,l=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);l.addColorStop(0,`rgba(${Va},${i})`),l.addColorStop(.6,`rgba(${Va},${.6*i})`),l.addColorStop(1,`rgba(${Va},0)`),e.fillStyle=l,H3(e,t,n,o,a)}}function B_(e,t,n,o,r){!o||!r||o.r<=0||(Ck(e,t,n,o,0,r,!1),Lk(e,t,n,o,r))}function R_(e,t,n){const o=Kb();if(!o||!H6().surLeVol)return;const r=Ad();if(r.r<=0)return;const s=G.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,Ck(e,t,n,i,s.y,o,!0),Lk(e,t,n,i,o),e.restore()}let du=!1;function F_(){return du}function $_(e=document.body){const t=Kb(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-S_*ct.tours)<1e-4){du&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),du=!1);return}const o=Ad(),r=G.largeur,s=G.hauteur,i=w_(n,o.x,o.y,r,s);du||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,du=!0}let tg=null,$f=null;function Y3(){tg=null,$f=null}const q_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function __(e,t,n,o){const r=c.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return $f&&Y3(),null;const s=c.gcDefile;$f!==s&&(Y3(),$f=s);const i=c.gcT,a=n();tg??={d0:t-dk(s,i),s0:e/K2};const l=tg,u=e/K2,d=Array.from({length:Bh},(h,p)=>zq(p,i,l,s,a)*u),f=i>=Vb(Bh-1).fin;return{dec:d,parti:d.map(()=>f),opacite:d.map((h,p)=>o?1-q_(jq(p,i)):1)}}const I_=(e,t,n)=>e+(t-e)*n,U_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Go(e,t,n,o,r,s,i){const a=Jo.duree/N*(.7+.6*r()),l=(r()-.5)*2*Jo.ecart,u=Jo.loin*s*(.4+.6*r()),d=(r()-.5)*2*Jo.tourne,f=n*N/Jo.grandit,h=i===void 0?1:Jo.grain*I_(Jo.petit,1,U_(f)),p={x:e,y:t,tb:n,T:a,rot:d,eclat:{dev:l,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function Ek(e){return!1}function Sk(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,l=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*l,u.y=e.y+Math.sin(a)*l,u.e=i.e0*(1-s)**Jo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function O_(e,t){return 0}function X3(e,t){return 0}function uo(e){return e/oe.ecranRef}const Q_="nom-juste",Hr=1200,ya=1e3,pp=(e,t,n)=>Math.max(t,Math.min(n,e)),Ri=(e,t,n)=>e+(t-e)*n,y0=e=>{const t=pp(e,0,1);return t*t*(3-2*t)},Em=Math.PI*2,N_=(e,t)=>(e%t+t)%t,ba=os+Math.round(Fe.zephyr.spirale*oe.effondrement/N);function Pk(e){return 1-(1-pp((gt(e)-ba)/(gt(rs)-ba),0,1))**2}function j_(e){const t=br(e).effondrement,n=Fe.zephyr;return y0((t-n.rouleDe)/n.rouleEn)}function Sm(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function Tk(e){const t=Bl(e);return{...fk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function G_(e,t){const n=t.sphere(e),o=Tk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Wr,s:n}}function z_(e,t,n){const o=Fe.zephyr,r=Tk(n.cadre).r/Wr,s=y0((gt(e)-ba)*N/o.retrecit),i=n.sphere(os).r,a=i>0&&n.rFin>i&&t.r>0?pp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Ri(Ri(1,o.fond,s),r,y0((a-.25)/.75))}function Dk(e,t){const n=Fe.zephyr,o=t.sphere(ba),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),l=N_(Math.PI/2-i,Em)+Em*n.tours,u=V_,d=Math.min(n.prise,u),[f,h]=Bk(d,u,u);let p=2*Em*dr.elan/dr.elanEn,m=(l-p*h)/f;return m<0&&(m=0,p=l/h),{a0:i,d0:a,angle:l,duree:u,w0:m,we:p}}const V_=Math.max(.1,(gt(rs)-gt(ba))*N);function Bk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const l=n-e,u=(n*n-e*e)/2/t;i+=l-u,a+=u}return[i,a]}function J_(e,t){const n=pp((gt(t)-gt(ba))*N,0,e.duree),[o,r]=Bk(Math.min(Fe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function K3(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),l=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,l);return u>0?1/u:1/0}function Zb(e,t,n,o=!1){const r=br(e);if(e<os||r.entree>=1)return null;const s=Fe.zephyr,i=j_(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:R2(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=Pk(e),l=n.sphere(e),u=Math.max(y0((a-s.lisereDe)/s.lisereEn),R2(e));if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:l.x,sy:l.y};const d=Dk(t,n),f=G_(e,n),h=Ri(s.plat,1,a),p=Ri(d.d0,Math.hypot(f.x-l.x,f.y-l.y),a),m=d.a0+J_(d,e),g=Math.cos(m),y=Math.sin(m)*h,v=z_(e,l,n),M=y0(a/s.borneEn),b=s.marge*v+1,w=n.cadre,A=$=>Ri(Math.min(Math.max(0,$),b),b,M),C=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),T=w.y+w.h-A(w.y+w.h-t.y);let S=p;if(l.x>C&&l.x<E&&l.y>L&&l.y<T){const $=K3(l,g,y,C,E,L,T),_=n.sphere(ba),R=Math.min(Math.max(0,t.x-w.x),b),J=Math.min(Math.max(0,w.x+w.w-t.x),b),q=Math.min(Math.max(0,t.y-w.y),b),Y=Math.min(Math.max(0,w.y+w.h-t.y),b),Q=K3(_,Math.cos(d.a0),Math.sin(d.a0),w.x+R,w.x+w.w-J,w.y+q,w.y+w.h-Y),W=Ri(Math.max(1,d.d0/Q),1,M);S=Math.max(0,Sm(p,-1e9,$*W,s.borneDouce*M))}const P=Sm(l.x+g*S,C,E,s.borneDouce*M),F=Sm(l.y+y*S,L,T,s.borneDouce*M),B=Ri(1,s.regardTube,r.entree);return{x:P,y:F,echelle:v,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:l.x,sy:l.y}}const Z3=new WeakMap,Rk=()=>({beta:xe.vue,el:xe.regard}),Yr=(e,t,n)=>Math.max(t,Math.min(n,e));function W_(e){const t=e.traces.map(n=>fb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(Rk),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function H_(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*N-xe.parait)/xe.paraitEn;return t?n>=1?1:0:Yr(n,0,1)}function Y_(e){return e.sortie>=0&&e.sortie*N>=xe.parait+xe.paraitEn}function e5(e,t,n,o){return Fk(o)(e,t,n)}function Fk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,l,u)=>{const d=-a.y,f=a.x*o+d*r,h=-a.x*r+d*o;return[f,-(h*i+(l-u)*s)]}}function t5(e,t,n,o){let r=0,s=0,i=0;const a=Rk();for(const u of t){const d=e.pts[u],f=e.sols[u],h=e5(d[0],d[0].z,f,a);for(const p of d)for(const m of[p.z,f]){const g=e5(p,m,f,a),y=g[0]-h[0],v=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-v),s=Math.max(s,v)}}const l=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:l,ax:n/2,ay:6+r*l+(o-12-(r+s)*l)/2}}function X_(e,t){const n=(t.h-xe.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+xe.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function ex(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-xe.haut-6,a=t5(e,[t],n.w-40,i-xe.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+xe.haut+2,boite:{x:n.x,y:n.y+xe.haut+xe.caseH,w:n.w,h:i-xe.caseH},ax:n.x+n.w/2,ay:n.y+xe.haut+xe.caseH+a.ay,e:a.e*o}}const r=X_(t,n);let s=Z3.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((l,u)=>u),a=t5(e,i,r.w-16,r.h-xe.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+xe.caseH},Z3.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+xe.caseH,w:r.w-4,h:r.h-xe.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function $k(e,t,n){const o=e.pts[t],r=e.sols[t],s=Fk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,l)=>{const u=s(a,l,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function n5(e,t,n,o){if(o<t.y+xe.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-xe.haut-6)/2;return Yr(Math.floor((o-t.y-xe.haut)/r),0,1)*3+Yr(Math.floor((n-t.x)/t.w*3),0,2)}function K_(e,t,n,o){if(e.grand>=0)return o<=t.y+xe.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-xe.haut-6)/2,s=Yr(Math.floor((o-t.y-xe.haut)/r),0,1),i=t.y+xe.haut+s*r+2;return o>=i-8&&o<=i+24}const Rl=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function o5(e,t){Rl(e,t)&&(e.sel=t)}function tx(e,t){Rl(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function qk(e){return e.verdict<0&&e.coche>=0}function _k(e){return qk(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function mp(e){return e.choisi>=0&&e.choisi===e.iVrai}function Z_(e,t,n,o){if(!Rl(e,t))return;const r=e.vues[t];r.beta=Yr(r.beta+n*xe.tourParLargeur,-180,180),r.el=Yr(r.el+o*xe.regardParHauteur,0,89)}function eI(e,t,n){Rl(e,t)&&(e.zooms[t]=Yr(e.zooms[t]*n,xe.zoomMin,xe.zoomMax))}function tI(e,t,n){Rl(e,t)&&(e.zooms[t]=Yr(n,xe.zoomMin,xe.zoomMax))}function Ik(e,t){Rl(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function nI(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:Yr(e.sel+t,0,n-1)}function oI(e){e.verdict>=0||(e.coche>=0?_k(e):e.sel>=0&&tx(e,e.sel))}function rI(e){e.verdict>=0&&e.verdict++}function sI(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*N/xe.encre)}function iI(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!mp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const wo={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function aI(e,t,n){const o=e-t<wo.memoire,r=e-n<wo.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const cI=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Pr=[];let zo=null,r5=!1;function lI(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function uI(){zo||(zo=document.createElement("canvas"),zo.className="etincelles",zo.setAttribute("aria-hidden","true"),document.body.appendChild(zo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(zo.width!==Math.round(t*e)||zo.height!==Math.round(n*e))&&(zo.width=Math.round(t*e),zo.height=Math.round(n*e));const o=zo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function dI(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Yt(e,t){return e+Math.random()*(t-e)}function dn(e,t){const[n,o,r]=Uk(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function Uk(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function fI(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),l=wo.trainee*a,u=e.createLinearGradient(t,n,t+i*l,n);u.addColorStop(0,dn(o,.85*r)),u.addColorStop(.35,dn(o,.35*r)),u.addColorStop(1,dn(o,0)),e.fillStyle=u;const d=2.4;e.fillRect(Math.min(t,t+i*l),n-d/2,l,d);const f=wo.halo*a,h=e.createRadialGradient(t,n,0,t,n,f);h.addColorStop(0,dn(o,.45*r)),h.addColorStop(1,dn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,f,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,dn(o,.9*r)),p.addColorStop(1,dn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function hI(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Yt(-.4,.4),n+Yt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function s5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function pI(e,t,n,o){const r=n?1:-1,s=Math.floor(wo.debit*o+Math.random());for(let i=0;i<s&&Pr.length<wo.max;i++){const a=Math.random(),l=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(l==="braise"?Yt(30,48):l==="gerbe"?Yt(16,26):Yt(wo.vieMin,wo.vieMax)),d=l==="gerbe"?1.5:l==="braise"?.55:1,f=Math.random()<.2,h=Math.random()<.5?-1:1;Pr.push({x:e,y:t,vx:f?Yt(-.4,.9)*r:Yt(1.2,3.4)*r*d,vy:f?h*Yt(1.1,2.3)*d:Yt(-1.1,1.1)*d,vie:u,vieMax:u,genre:l})}if(Math.random()<.35*o&&Pr.length<wo.max+8){const i=Math.round(Yt(34,56));Pr.push({x:e,y:t-1,vx:Yt(.15,.35)*r,vy:Yt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function mI(e){e.lineCap="round";const t=[];for(let n=Pr.length-1;n>=0;n--){const o=Pr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Yt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Pr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=s5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let l=0;l<a;l++){const u=Math.round(Yt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Yt(-.5,.5),vy:o.vy*.5+Yt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=s5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Pr.length<wo.max+12&&Pr.push(n);e.globalAlpha=1}function Ok(e){requestAnimationFrame(Ok);const t=uI();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of cI){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&dI(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const f=s.width-o.largeur;f>wo.seuil?o.haut=e:f<-.02&&(o.bas=e)}o.largeur=s.width;const a=aI(e,o.haut,o.bas),l=s.width<.5;o.point+=((a==="monte"&&!l?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!l?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,d=s.top+s.height/2;if(o.point>.02){const f=o.bout==="droite"?-1:1;fI(t,u,d,getComputedStyle(r).backgroundColor,o.point,e,f)}o.meche>.02&&(hI(t,u,d,o.meche),pI(u,d,o.bout==="droite",o.meche))}mI(t)}function gI(){r5||lI()||typeof requestAnimationFrame!="function"||(r5=!0,requestAnimationFrame(Ok))}function yI(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function Qk(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function nx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function bI(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function Nk(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function xI(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const l=a.getBoundingClientRect();l.width>0&&t.push({mot:Qk(r,i).trim(),boite:l,st:i})}return t}function gp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:Qk(n,i),boite:s,st:i}}function jk(e,t){if(typeof requestAnimationFrame!="function")return null;const n=xI(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),l=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),d=Math.ceil((r+t.cote)*a)-l,f=Math.ceil((i+t.bas)*a)-u,h=l/a,p=u/a,m=d/a,g=f/a,y=document.createElement("canvas"),v=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!v||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=d,P.height=f;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:F,st:B}of n){M.font=nx(B),"letterSpacing"in M&&(M.letterSpacing=bI(B)),M.fillStyle=B.color;const $=M.measureText(P),_=parseFloat(B.fontSize)||16;M.fillText(P,F.left,Nk($,_,F.top,F.height))}const b=M.getImageData(0,0,d,f).data,w=[],A=[];let C=1/0,E=-1/0,L=1/0,T=-1/0;for(let P=0;P<f;P++)for(let F=0;F<d;F++)(b[(P*d+F)*4+3]??0)<=8||(w.push(F),A.push(P),P<C&&(C=P),P>E&&(E=P),F<L&&(L=F),F>T&&(T=F));if(!w.length)return null;const S=yI(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:v,textes:M.canvas,dpr:a,cw:d,ch:f,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:C,bas:E,gauche:L,droite:T,lignes:S}}function Gk(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const tl=Ie.fil;function vI(e,t,n,o,r,s,i,a,l,u){const d=tl.points,f=[];for(let g=0;g<d;g++)f.push(t+(n-t)*g/(d-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:d},(g,y)=>p<h?d-1-y:y);return{cote:e,tb:s,couleur:l,larg:r,s:a,L0:Math.abs(n-t)/(d-1),repos:f,pts:[...f],prev:[...f],rang:m,heures:u?Array.from({length:d},(g,y)=>Math.max(s,u(f[2*y],o))):[],manges:new Array(d).fill(!1)}}function MI(e){const t=tl.effrite;return t.de+e/Math.max(1,tl.points-1)*t.duree}function wI(e,t){const n=(t-1-e.tb)*N;if(n<0)return[];const o=[];for(let r=0;r<tl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<MI(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function i5(e){return e.manges.every(Boolean)}function zk(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*N/tl.minceEn));return e.larg*(1+(tl.mince-1)*n)}const Vk=Math.PI*2;function ox(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function $a(e){return Math.abs(ox(e))}function Fl(e){if(ox(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function rx(e){return Math.max(Fe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function sx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],l=e[2*s+1],u=e[2*i],d=e[2*i+1],f=a*d-u*l;t+=f,n+=(a+u)*f,o+=(l+d)*f}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function AI(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,l)=>l-n],[(a,l)=>r-l]];for(const[a]of i){const l=s.length/2;if(!l)break;const u=[];for(let d=0;d<l;d++){const f=s[2*d],h=s[2*d+1],p=(d+1)%l,m=s[2*p],g=s[2*p+1],y=a(f,h),v=a(m,g);if(y>=0&&u.push(f,h),y>=0!=v>=0){const M=y/(y-v);u.push(f+(m-f)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function Jk(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function ix(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*Vk;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function $h(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],l=[];for(const[u,d,f]of a)for(let h=0;h<=s;h++){const p=f+h/s*(Math.PI/2);l.push(u+Math.cos(p)*i,d+Math.sin(p)*i)}return l}function kI(e){return OB(Fe.pas)*e}function Wk(e,t){return{parts:Math.max(Fe.partsMin.rond,Math.round(Vk*e/t)),anneaux:Math.max(Fe.anneauxMin,Math.round(e/t))}}function CI(e,t,n,o){const{parts:r}=Wk(n,o);return ix(e,t,n,Math.max(rx(n),3*r))}function Hk(e,t,n,o,r,s,i){const a=(n-e)/r,l=(o-t)/s,u=[];for(let f=0;f<=r;f++){u[f]=[];for(let h=0;h<=s;h++){const p=f%r?(i()-.5)*Fe.bougeX*a:0,m=h%s?(i()-.5)*Fe.bougeY*l:0;u[f][h]=[e+f*a+p,t+h*l+m]}}const d=[];for(let f=0;f<r;f++)for(let h=0;h<s;h++){const p=u[f][h],m=u[f+1][h],g=u[f+1][h+1],y=u[f][h+1];d.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return d}function Yk(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),l=Math.floor(s()*i),u=(f,h,p)=>{const m=(f+l)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},d=[];for(let f=0;f<a;f++){const h=Math.round(f*i/a),p=Math.round((f+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);d.push(g)}}return d}function LI(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const EI=1e-6;function SI(e,t){const n=t.length/2,o=ox(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],l=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(l,u)<EI)continue;const d=(p,m)=>o*(l*(m-a)-u*(p-i)),f=r.length/2,h=[];for(let p=0;p<f;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%f,v=r[2*y],M=r[2*y+1],b=d(m,g),w=d(v,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(v-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const PI=1e-6,TI=64;function ng(e,t,n,o){const[r,s,i,a]=Jk(e);let l=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const d=[];for(const f of Hk(r,s,i,a,l,u,o)){const h=SI(f,e);h.length&&$a(h)>PI&&d.push(h)}if(d.length>=n||l*u>=TI)return d;l++,u++}}function DI(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function a5(e,t,n,o){if(LI(e))return ng(e,t,n,o);const[r,s]=sx(e),i=Math.max(n,Math.round(DI(e)/t)),a=Math.max(Fe.anneauxMin,Math.round(Math.sqrt($a(e)/Math.PI)/t));return Yk(r,s,e,i,a,o)}function c5(e,t,n,o,r){const{parts:s,anneaux:i}=Wk(n,o);return Yk(e,t,CI(e,t,n,o),s,i,r)}function yp(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function BI(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||yp(e)&&!e.ar}function RI(e){return yp(e)&&!!e.ar||e.t==="heart"}const ax=2;function qh(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function kd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Cd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function FI(e,t,n,o){return $I(e,t,kI(n),o).map(Fl)}function $I(e,t,n,o){const r=e.y??0,s=Fe.partsMin;if(e.t==="dot"&&!e.ar)return c5(e.x,r,(e.s??0)*.5,n,o);if(yp(e)&&!e.ar)return a5(Xk(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of ns(e,t)){const[l,u,d,f]=a;if(!(f-u>.5)||!(d-l>.5))continue;const h=Math.max(2,Math.round((d-l)/n)),p=Math.max(2,Math.round((f-u)/n));i.push(...Hk(l,u,d,f,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,l=e.gap??0,u=e.w??me,d=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-l/2],f=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+l/2];return[...ng(d,n,s.forme,o),...ng(f,n,s.forme,o)]}case"bomb":return c5(e.x,r,kd(e),n,o);case"bombsq":{const i=Cd(e),a=$h(e.x-i,r-i,2*i,2*i,3,Fe.pointsCoin);return a5(a,n,s.carre,o)}default:return[]}}function Xk(e){return Fl(Kk(e))}function Kk(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return ix(e.x,t,n*.5,rx(n*.5));case"square":return $h(e.x-n/2,t-n/2,n,n,4,Fe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return $h(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Fe.pointsCoin)}default:return[]}}function qI(e,t){const n=e.y??0;if(yp(e))return[Kk(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of ns(e,t)){const[i,a,l,u]=s;if(!(u-a>.5)||!(l-i>.5))continue;const d=Zk(e,r);o.push([i+d,a,l+d,a,l+d,u,i+d,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??me;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=kd(e);return[ix(e.x,n,o,rx(o))]}case"bombsq":{const o=Cd(e);return[$h(e.x-o,n-o,2*o,2*o,3,Fe.pointsCoin)]}default:return[]}}function Zk(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const l5=24,_I=22,og=[12,21],eC=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${og.join(" ")}${eC.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function tC(e,t,n,o){const r=o/l5,s=a=>t+(a[0]-l5/2)*r,i=a=>n+(a[1]-_I/2)*r;e.moveTo(s(og),i(og));for(const[a,l,u]of eC)e.bezierCurveTo(s(a),i(a),s(l),i(l),s(u),i(u));e.closePath()}const cx=1.2;function b0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Ld(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function nC(e,t,n,o,r,s,i=z1.lavis,a=js.large){const l=o/24,u=e.globalAlpha,d=e.createRadialGradient(t,n-2*l,0,t,n-1.5*l,13*l);d.addColorStop(0,b0(r,i.centre)),d.addColorStop(.75,b0(r,i.milieu)),d.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=d,e.beginPath(),tC(e,t,n,o),e.fill(),e.globalAlpha=u*s*js.opacite,e.strokeStyle=Ld(r,js.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const Rs=Fe.obstacles;function Vs(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function $l(e,t){if(e.t==="couloir")return ns(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??me;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function oC(e,t,n){return $l(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function II(e,t){let n=1/0;for(const[o,r,s,i]of $l(e,t)){const a=Math.max(o-c.birdX,0,c.birdX-s),l=Math.max(r-c.birdY,0,c.birdY-i);n=Math.min(n,Math.hypot(a,l))}return n}function u5(e,t,n){let o=n?1/0:-1/0;for(const r of $l(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function UI(e,t,n){return $l(e,n).every(o=>o[2]<=t)}function qa(){const e=el(Ve,!1),t=G.origine,n=G.largeur||c.width,o=G.hauteur||c.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Pb(n,o,{x:e.x+t.x,y:e.y+t.y})}}function lx(e,t,n){return xa(e,t+e.ox,n+e.oy)}function xa(e,t,n){return aR(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const rg=3;let cf=null;function OI(e,t=c.width,n=c.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(cf&&cf.cle===o)return cf.t;const r=Math.max(1,Math.ceil(n/rg)),s=[];for(let a=0;a<=r;a++)s.push(lx(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,l)=>a-l);const i=s[Math.min(s.length-1,Math.ceil(Fe.bordNoir*s.length)-1)];return cf={cle:o,t:i},i}function d5(){return c.gcPhase!=="montee"||c.gcT<Ve?!1:c.gcT>=OI(qa())}function QI(e,t,n){const o=[];for(const[r,s,i,a]of $l(e,n)){const l=Math.max(0,r),u=Math.max(0,s),d=Math.min(t,i),f=Math.min(n,a);if(d<l||f<u)continue;const h=Math.max(1,Math.ceil((d-l)/rg)),p=Math.max(1,Math.ceil((f-u)/rg));for(let m=0;m<=h;m++){const g=l+(d-l)*m/h;o.push(g,u,g,f)}for(let m=1;m<p;m++){const g=u+(f-u)*m/p;o.push(l,g,d,g)}}return o}function NI(e,t){let n=1/0;for(const[r,s,i,a]of $l(e,c.height)){const l=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(l,u))}const o=at.proche*XB(n,t.dmax);return tR(o)}function jI(e,t,n=c.gcT,o=!1,r=0){const s=NI(e,t);if(s>n+r)return s;const i=QI(e,c.width,c.height);let a=1/0;for(let l=0;l<i.length;l+=2){const u=lx(t,i[l],i[l+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function gc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:c.gcT,x0:e.x,y0:Vs(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Vs(e):Vs(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function rC(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ae()?gc(e,"palit",o,o,n):BI(e)?gc(e,"fendu",o,-1,n):RI(e)&&!(e.t==="heart"&&e.rare)?gc(e,"entier",o,-1,n):gc(e,"palit",o,o,n)}function sC(e){if((e.t==="bomb"||e.t==="bombsq")&&qh(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function GI(){const e=c.width,t=c.height,n=c.gcT;for(const o of c.obs)if(!o.dead&&(o.gc?.eclats.length||sC(o),!o.gc)){if(!oC(o,e,t)){o.dead=!0;continue}o.gc=rC(o,n,!1)}}function zI(e,t,n){sC(e),t.x0=e.x,t.y0=Vs(e);for(const o of FI(e,c.height,uo(c.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function iC(){return 1-(1-bi())*ri()}function sg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function VI(e){return e.t==="gate"?(e.flash??0)>0?zc:it:V}function ig(e,t){const n=el(c.gcT,!1);return n.r>Rs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Rs.margeSphere}function aC(e,t,n,o,r,s,i=0){const a=c.height,l=cC(t,-o,-r),u=i?l:AI(l,0,0,c.width,a);if(!u.length)return!1;const[d,f]=sx(u),h=iC();return c.gcPremier.pieces.push({sorte:"eclat",p:Go(d+G.origine.x,f+G.origine.y,n,{sorte:"obstacle"},s,uo(a),$a(u)),poly:u.map((p,m)=>p-(m%2?f:d)),v:Ie.elan*o,encre:sg(VI(e),h),terne:sg(it,h),trait:i}),!0}function JI(e,t,n,o,r){const s=iC(),i=sg(Sl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));c.gcPremier.pieces.push({sorte:"coeur",p:Go(n+G.origine.x,o+G.origine.y,t,{sorte:"obstacle"},r,uo(c.height)),rang:-1,larg:(e.s??0)*cx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:js.large})}function WI(e){const[t,n,o,r]=Jk(e);return t>=0&&n>=0&&o<=c.width&&r<=c.height}function cC(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function HI(e=Math.random){const t=c.gcT,n=c.width,o=c.height,r=c.gcPhase==="montee",s=c.gcPhase==="effondrement",i=r||s,a=qa();for(const l of c.obs){if(l.dead)continue;if(!l.gc)if(!r)l.gc=gc(l,"palit",t,t);else if(oC(l,n,o)&&UI(l,n,o))l.gc=rC(l,t,!0);else continue;const u=l.gc,d=u.px-l.x,f=u.py-Vs(l);if(u.px=l.x,u.py=Vs(l),r&&(l.t==="bomb"||l.t==="bombsq")&&u.des<t&&!fr(l)&&t<u.tb){const m=Math.max(t,t+(l.fuse??0)-(l.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(l.ar&&l.phase==="gone"){l.dead=!0;continue}if(i&&t<u.tb){const m=l.t==="bomb"||l.t==="bombsq",g=jI(l,a,t,!m,m?Fe.fleches/N:0);m?g-t<=Fe.fleches/N&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Fe.fleches/N)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=u5(l,o,u.sorte==="entier"),p=i&&(s&&II(l,o)<Rs.pres||d>0&&h<Rs.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*N>=Ie.palit&&(l.dead=!0);continue}if(u.avale>=0){(t-u.avale)*N>=Rs.avale&&(l.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&zI(l,u,e);const m=l.x-u.x0,g=Vs(l)-u.y0;let y=0;const v=!r||p||l.t==="bomb"||l.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=cC(M.poly,m,g),[A,C]=sx(w);if(M.tb===1/0&&t>=u.tb&&(v||lx(a,A,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(ig(A,C))M.avale=t;else{const E=aC(l,w,t,d,f,e);M.cache=E?t+Ie.relais:t}}!(M.avale>=0&&(t-M.avale)*N>=Rs.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(l.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!YI(l,u,t,d,f,e)&&d>0&&u5(l,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(l.dead=!0))}for(const l of c.obs)!l.dead&&(l.flash??0)>0&&(!r||fr(l))&&(l.flash=(l.flash??0)-1)}function YI(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const l=(e.s??0)*cx/2+2;return e.x-l<0||e.x+l>c.width||i-l<0||i+l>c.height?!1:(ig(e.x,i)?t.avale=n:(JI(e,n,e.x-o,i-r,s),t.cache=n+Ie.relais),!0)}const a=Xk(e);return WI(a)?(ig(e.x,i)?t.avale=n:(aC(e,a,n,o,r,s,e.ar?ax:0),t.cache=n+Ie.relais),!0):!1}function XI(){const e=c.gcT;for(const t of c.obs){if(t.dead)continue;const n=t.gc??(t.gc=gc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function KI(){for(const e of c.obs)e.gc&&(fr(e)?e.dead=!0:delete e.gc)}function ZI(){c.obs=[],c.eclatsFente=[],c.floats=[],c.braise=null}function ux(e,t=c.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*N/Rs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*N/Ie.palit)):1}function eU(e,t=c.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*N/Rs.avale))}function lC(e,t=c.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Fe.fleches/N,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const x0=(e,t,n)=>Math.max(t,Math.min(n,e)),yc=(e,t,n)=>e+(t-e)*n,dx=e=>{const t=x0(e,0,1);return t*t*(3-2*t)},tU=Math.PI*2,qf=6,Js=.001,v0=.999,nU=Ve,Ki=gt(Ba),fx=gt(rs)+Ze.reforme/N,oU=Math.ceil(rs+Ze.reforme/N);function M0(e,t=!1){if(t)return 0;const n=gt(e);return n<Ki?n>=Ir()?1:eR(n):(1-x0((n-Ki)/(fx-Ki),0,1))**2}function f5(e,t=!1){return t?0:e>=Ba?1:M0(e)}function uC(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const hx=(()=>{const{x0:e,x1:t,y0:n,y1:o}=Ze.boite,r=Ze.pas,{queue:s,bec:i}=Ze.corps,a=[];let l=0;for(let u=0;e+u*r<t;u++)for(let d=0;n+d*r<o;d++){const f=e+(u+.5)*r,h=n+(d+.5)*r,p=x0((f-s)/(i-s),0,1),m=x0(Ze.hasard*jt(qf,u,d,0)+(1-Ze.hasard)*p,.001,.999),g=uC(nU,Ba,v=>M0(v)>=m),y=Ki+(1-Math.sqrt(m))*(fx-Ki);a.push({i:l++,x:f,y:h,s:r,h:m,tb:g,boule:Math.hypot(f,h)<=Wr,tr:y,an:tU*jt(qf,u,d,1),loin:Ze.loin+Ze.plusLoin*jt(qf,u,d,2)})}return a})(),rU=(()=>{const e=new Map;for(const t of hx){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function sU(e){return rU.get(e)??[]}const dC=[0,1].map(e=>{const t=Ze.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:Ze.oeilDe+Ze.oeilEn*jt(qf,100+e,o,r)});return n}),Fs=2/Ze.oeil;function iU(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Wr,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const l=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],d=[n(-13,-1.02*o),n(t,0)],f=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let v=1;v<=8;v++){const M=v/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],l,u),p(u,d,f),p(f,h,[r,-i]),a}function aU(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[l,u]=n[s];a>t!=u>t&&e<(l-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function cU(e,t=!1){if(t)return[];const n=gt(e),o=Ze.revient/N;if(n<Ki-o||n>=fx)return[];const r=[];for(const s of hx){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function px(e){const t=br(e).effondrement;return dx((t-Fe.zephyr.rouleDe-Ze.detacheApres)/Ze.detacheEn)}function lU(e){const t=Ze.rentre/N;return dx((gt(e)-(Ki-t))/t)}const ag=uC(os,Ba,e=>px(e)>0);function uU(e,t){const n=Ba-ag+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Zb(ag+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function dU(e,t){const n=x0(t-ag,0,e.long.length-1);return e.long[Math.floor(n)]}function fU(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:yc(e.xs[r],e.xs[s],i),y:yc(e.ys[r],e.ys[s],i)}}const bp=e=>3.5*(1+.75*e);function hU(e,t,n,o){const r=px(e),s=lU(e);if(r<=.01||s>=v0)return null;const i=dU(o,e),a=Wr*t.echelle,l=bp(t.peur)*t.echelle,u=Ze.chevauche,d=1-dx(r*1.5),f=h=>{const p=(a+l)*(1-u)+h*2*l*(1-.5*u),m=i-p*r*(1-s),g=fU(o,m),[y,v]=n[h];return{x:yc(yc(g.x,y,d),t.x,s),y:yc(yc(g.y,v,d),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,l)+h}};return[f(0),f(1)]}const pU=Su.bouchee/N;function mU(e=Math.random){c.gcPremier=pb(),c.gcPremier.heuresEclats=OT(e),c.gcPremier.bandeau=QT(L8(),String(Math.floor(c.score)).length,String(Math.floor(c.souffle)).length,yb,e),gU(c.gcPremier)}function gU(e){const t=qa(),n=as(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=xa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>mh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const l=dd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=l?o(gp(l.n,l.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(ud(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,l=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let d=0;d<=l;d++)u=Math.min(u,xa(t,i.left-n.x+i.width*d/l,a));e.heuresFils[s]=u>mh?1/0:u}}function fC(){c.gcPremier=pb()}function yU(e=Math.random){const t=c.gcPremier,n=c.gcT;if(c.gcPhase==="montee"?bU(t,n,e):c.gcPhase==="effondrement"&&BU(t,n,e),c.gcPhase==="montee"&&$U(t),LU(t,n),FU(t,n),EU(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of wI(s,n))kU(t,s,a,i,n,e)}t.fils.some(i5)&&(t.fils=t.fils.filter(s=>!i5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+pU>=n&&(o[r++]=i)}o.length=r}function bU(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=wU(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};nl(e,s)||cg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!nl(e,s)&&dd(s)&&cg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&h5(e,t,n,"tawFerveur")}else h5(e,t,n,"tawPauseBtn")}xU(e,t,n),vU(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&pC(e,t,o);for(const o of e.heuresEclats)o===t&&CU(e,t,n)}function xU(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let l=e.chiffresNeufs.get(a);if(l===void 0){const u=dd(i),d=u?gp(u.n,u.i)?.boite:null,f=as();l=d&&d.width>0?xa(qa(),d.left-f.x+d.width/2,d.top-f.y+d.height/2):1/0,e.chiffresNeufs.set(a,l)}l<=t&&!nl(e,i)&&cg(e,t,n,i)}}}function vU(e,t,n){if(e.heuresCoeurs.size)for(const o of o6(Math.max(0,c.lives),mx(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=ud(o)?.getBoundingClientRect(),i=as();r=s&&s.width>0?xa(qa(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&hC(e,t,n,o)}}function h5(e,t,n,o){const r={sorte:"case",id:o};if(!nl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of gC(r,as())){const{x:i,y:a,...l}=s;e.pieces.push({...l,p:Go(i,a,t,{sorte:"bandeau"},n,uo(c.height))})}}}function as(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function MU(){return Ad(c.gcT,!1)}function mx(e){const t=new Set(xF());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function wU(e,t,n){const o=o6(Math.max(0,c.lives),mx(e));return o.length?(hC(e,t,n,o[0]),!0):!1}function hC(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=ud(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=as();e.pieces.push({sorte:"coeur",p:Go(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,uo(c.height)),rang:o,larg:s.width,couleur:yC(getComputedStyle(r).color)??Sl})}function cg(e,t,n,o){const r=dd(o);e.aCacher.push({piece:o,des:t});const s=r?gp(r.n,r.i):null;if(!s)return;const i=as(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Go(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,uo(c.height)),ch:s.ch,police:nx(s.st),couleur:w0(ii(s.st.color)??Nn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function pC(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(c.nueeBleuePret=!1,c.pretBleu=!1,c.nueeBleueC=-1):(c.nueeRougePret=!1,c.pretRouge=!1,c.nueeRougeC=-1),c.filetGrains.some(p=>p.cote===n)&&(c.filetGrains=c.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?c.slowGauge:c.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),l=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-l<Ie.fil.vide)return;const d=as(),[f,h]=n==="bleue"?[s.left+l,s.left+u]:[s.right-u,s.right-l];e.fils.push(vI(n,f-d.x,h-d.x,s.top-d.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,MU(),uo(G.hauteur),n==="bleue"?ni:El,G.largeur>0?AU(qa()):void 0))}const AU=e=>(t,n)=>Math.min(mh,xa(e,t,n));function kU(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],l=o[2*n+1],u=n+1<i?n+1:n-1,d=o[2*u]-a,f=o[2*u+1]-l,h=Math.hypot(d,f)||1,p=d/h,m=f/h,g=t.L0/2,y=zk(t,r)*Ie.fil.effrite.grain/2,v=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Go(a,l,r,{sorte:"cadre"},s,t.s,$a(v)),poly:Fl(v),v:0,encre:ii(t.couleur)??Nn(t.couleur),terne:Nn(it)})}function p5(e,t){return fr(e)||!!e.gc&&t>=e.gc.tb}function CU(e,t,n){const o=Ie.eclats,r=me/o.mur,s=o.bout*r,i=uo(c.height),a=[],l=b=>b>o.marge&&b<c.width-o.marge;for(const b of c.obs)if(!(b.t!=="couloir"||b.dead||zr(b)||p5(b,t)))for(const w of ns(b,c.height)){const[A,C,E,L]=w.rect;(l(A)||l(E))&&L-C>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of c.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||zr(b)||b.bouncy||b.libre||p5(b,t)||!l(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],d=u.o;let f,h,p,m;if(u.sorte==="pan"){const[b,w,A,C]=u.r;m=(c.currentSpeed*c.tnScroll-(d.vx0??0))*c.slowMul;const E=n()<.5;f=(l(b)&&(E||!l(A))?b:A)-m,h=w+s+n()*Math.max(1,C-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(c.currentSpeed*Hc(d.x)-(d.vx0??0))*c.slowMul;const b=d.y??0;if(d.t==="bomb"){const w=n()*2*Math.PI,A=kd(d);f=d.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=Cd(d),A=Math.floor(n()*4),C=(2*n()-1)*w;f=d.x-m+(A===0?-w:A===1?w:C),h=b+(A===2?-w:A===3?w:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Fl([f,h,f+(n()-.5)*p*2,h+p,f+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,v=(g[1]+g[3]+g[5])/3,M=bi();e.pieces.push({sorte:"eclat",p:Go(y+G.origine.x,v+G.origine.y,t,{sorte:"bordDeMur"},n,i,$a(g)),poly:g.map((b,w)=>b-(w%2?v:y)),v:Ie.elan*m,encre:Fc(Nn(V),M),terne:Fc(Nn(it),M)})}function LU(e,t){const n=sU(t);if(!n.length||ae())return;const o=c.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=c.birdX,s=c.birdY,i=1,a=0;if(o!=="montee"){const C=Zb(t,{x:c.birdX,y:c.birdY},Xb(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const l=ql(),u=1-a,d=Math.cos(l.rot*u),f=Math.sin(l.rot*u),h=(1+(l.sx-1)*u)*i,p=(1+(l.sy-1)*u)*i,m=iU(a,l.queue),g=ri(),y=1-(1-bi())*g,v=Fc(Nn(V),y),M=Fc(Nn(it),y),b=ii(Wc(hr(),g))??Nn(V),w=w0(Fc(b,y)),A=uo(c.height);for(const C of n){if(!aU(C.x,C.y,m))continue;const E=C.x*h,L=C.y*p,T=r+E*d-L*f+G.origine.x,S=s+E*f+L*d+G.origine.y,P=C.s*i/2,F=Fl([-P,-P,P,-P,P,P,-P,P]);let B=0;const $=()=>jt(6,C.i,50,B++);e.pieces.push({sorte:"miette",p:Go(T,S,t,{sorte:"zephyr"},$,A,$a(F)),poly:F,encre:v,terne:M,lisere:w})}}function EU(e,t,n){const o=mC(t);if(!(!o||ae()))for(const r of o.segs)r.vole&&r.tb===t&&PU(e,t,n,r,o)}function mC(e=c.gcT){const t=c.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Pc-1)return null;const n=c.gcCadre,o=G.origine;return n&&n.taille.W===c.width&&n.taille.H===c.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:c.gcCadre=SU(n,e)}function SU(e,t){const n=G.origine,o={W:c.width,H:c.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:AR),l=e?.encre??(s&&ii(s.borderTopColor))??Nn(V),u=Fc(Nn(it),bi()),d=r?.getBoundingClientRect();let f=[];if(d&&d.width>a&&d.height>a){const h=as(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:d.left-h.x+a/2,y:d.top-h.y+a/2,w:d.width-a,h:d.height-a},g=kR(m,Math.max(0,p-a/2),Ie.cadre.pas),y=qa();f=LR(g,(v,M)=>xa(y,v,M),Pc,d8),e&&(f=ER(e.segs,f,t))}return{segs:f,largeur:a,encre:l,terne:u,taille:o}}function PU(e,t,n,o,r){const s=Fl(SR(o,r.largeur));e.pieces.push({sorte:"eclat",p:Go((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,uo(c.height),$a(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function TU(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function nl(e,t){return bF(t)||e.aCacher.some(n=>TU(n.piece,t))}function m5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function g5(e,t,n){const o=gp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:nx(o.st),couleur:w0(ii(o.st.color)??Nn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function gC(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=dd(e),o=n?g5(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=ud(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...m5(o,t),rang:e.rang,larg:o.width,couleur:yC(getComputedStyle(n).color)??Sl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const l=g5(s,a,t);l&&i.push(l)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...m5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:w0(ii(r.borderTopColor)??Nn(V)),barres:w0(ii(r.color)??Nn(V))}]}default:return[]}}function DU(e=Math.random){op();const t=c.gcPremier,n=as(),o=[],r=f=>{if(nl(t,f))return;const h=gC(f,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:f,copies:h},x:p})},s=L8();for(let f=0;f<s;f++)r({sorte:"lettre",rang:f});const i=Math.max(0,c.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let f=0;f<Math.min(a,i);f++)r({sorte:"coeur",rang:f});for(const f of["tawScore","tawSouffle"]){const h=(D(f)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:f,rang:p})}const l=D("tawFerveur");l&&l.classList.contains("on")&&!l.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const f of["bleue","rouge"]){if(t.coupe[f])continue;const h=D(f==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:f},x:h?h.left-n.x+h.width/2:1/0})}o.sort((f,h)=>f.x-h.x);const u=Fe.bandeau,d=o.length;t.restes=o.map(({r:f},h)=>({r:f,tb:os+Math.round((u.de+(d>1?u.fenetre*h/(d-1):0)+u.hasard*e())*oe.effondrement/N),fait:!1}))}function BU(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||pC(e,t,r.cote);continue}if(!nl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...l}=s;e.pieces.push({...l,p:Go(i,a,t,{sorte:"bandeau"},n,uo(c.height))})}}}}function RU(){for(const e of c.gcPremier.restes)e.fait=!0}function FU(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ie.relais?!0:(G2(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function $U(e){const t=Math.max(0,c.lives);for(const n of mx(e))n>=t&&qU(e,n,!1)}function qU(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):vF(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function ii(e){return Uk(e)}function yC(e){const t=ii(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Nn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Fc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function w0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const bC=["montee","effondrement","entree","tube","choix","retour"],Zi=e=>bC.indexOf(e),_U=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function IU(){Ra()||(!c.gcGarde&&gh(c)&&(c.gcGarde=!0,c.relic&&c.relic.trem===void 0&&Dl()),c.flightFrames>=c.gcA&&!mb(c)&&UU())}function UU(){Ra()||(c.gcA=1/0,c.gcGarde=!0,c.gcMort=-1,c.gcPhase="montee",c.gcT=0,c.gcTube=WA(ih("tube"),!1,dr.duree),c.gcTube.avance=MC(os),c.gcChoix=null,c.gcRetour=-1,c.gcDefile=[0],c.gcCadre=null,mU(),Dl())}const OU={effondrement:os,entree:c8,tube:rs};function QU(e){c.gcPhase=e;const t=OU[e];switch(t!==void 0&&(c.gcT=Math.max(c.gcT,t)),e){case"effondrement":{GI(),DU(),c.braise&&c.braise.trem===void 0&&np(),c.relic&&c.relic.trem===void 0&&Dl(),c.slowActive&&(c.slowActive=!1,c.slowTimer=0),c.bouOn&&(c.bouOn=!1,c.bouT=0,Ab(.4));break}case"entree":XI(),RU();for(const n of _U)G2({sorte:"case",id:n});G2({sorte:"nom"});break;case"tube":{fC(),ZI();const n=c.gcTube??(c.gcTube=WA(ih("tube"),!1,dr.duree));if(ZA(n,0),n.peur=Fe.zephyr.peurTube,!ae()){const o={x:c.birdX,y:c.birdY};RT(n,Dk(o,Xb(!1)).we)}break}case"choix":c.gcTube&&(c.gcChoix=W_(c.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":c.gcRetour=0,W1(),$b(),D("tawStick")?.classList.add("on");break}}function xC(e){D("taw")?.classList.toggle("cadre-casse",e)}function vC(){return D("taw")?.querySelector(".g-cadre")??null}let bc=-1;function NU(e){const t=vC();if(e>=1){bc>=0&&t?.style.removeProperty("border-color"),bc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==bc&&(bc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function lg(){const e=ae();c.gcPhase==="retour"&&NU(y8(ss(),e)),xC(KR(c,e))}function jU(){xC(!1),bc>=0&&vC()?.style.removeProperty("border-color"),bc=-1}function Fu(e){for(;Zi(c.gcPhase)<Zi(e);)QU(bC[Zi(c.gcPhase)+1])}function GU(){const e=c.gcChoix;if(!e||e.verdict<0)return!1;const t=(mp(e)?ya:Hr)/1e3;return e.verdict*N>=xe.encre+t}function zU(){xp();const e=LA*60;c.tnTimer=Math.max(c.tnTimer,e),c.dlTimer=Math.max(c.dlTimer,e),c.svTimer=Math.max(c.svTimer,e),c.spawnTimer=Math.max(c.spawnTimer,60),c.invulnTimer=Math.max(c.invulnTimer,60)}const VU=os;function MC(e){return(gt(e)+1-gt(rs))*U.vitesse*N}function JU(){const e=c.gcDefile;c.gcT!==e.length||c.gcT>VU||e.push(e[e.length-1]+c.currentSpeed*c.slowMul*c.tnScroll)}function WU(){if(!Lb()){if(c.lives--,c.lives>0){c.coups++;return}c.gcMort=U.chute-1}}function HU(){c.gcMort=-1,c.lives=0,Jr(),yi.onDeath()}function YU(){const e=c.gcChoix;if(!e||!mp(e))return;const t=xe.prime;c.souffle+=t,c.floats.push({x:c.birdX,y:c.birdY-16,t:`◇ +${t}`,life:60,col:""})}function XU(e){if(!Ra())return!1;c.gcT++,JU(),Zi(c.gcPhase)<Zi("tube")&&(Fu(vR(c.gcT).phase),yU(),c.gcTube&&(c.gcPhase==="effondrement"||c.gcPhase==="entree")&&(ZA(c.gcTube,MC(c.gcT)),c.gcTube.peur=d0(c.gcT)));const t=c.gcTube;if(t&&(c.gcPhase==="tube"||c.gcPhase==="choix")){const n=t.chutes;if(UT(t,e),t.chutes>n&&WU(),c.gcMort>=0)return c.gcMort--===0?(HU(),!0):!1;t.sortie>=0&&Fu("choix"),c.gcChoix&&rI(c.gcChoix),GU()&&Fu("retour")}if(c.gcPhase==="retour"){const n=O2();if(++c.gcRetour,!n&&O2()&&YU(),c.gcRetour>=FR)return zU(),!1}return lg(),!1}function doe(e){if(!(!Ra()||Zi(c.gcPhase)>=Zi(e)||c.gcMort>=0)){if(e==="choix"){Fu("tube"),lg();const t=c.gcTube;t.avance=Math.max(t.avance,t.fin-U.profondeur-J1(t.allure,t.fin)*N/2);return}Fu(e),mC(),lg()}}function xp(){KI(),c.gcPhase="none",c.gcT=0,c.gcTube=null,c.gcChoix=null,c.gcRetour=-1,c.gcMort=-1,c.gcDefile=[],c.gcCadre=null,fC(),$b(),S8(null),D("tawStick")?.style.removeProperty("opacity"),jU();for(const e of ug)e()}const ug=[];function vp(e){ug.includes(e)||ug.push(e)}const KU=60,ZU=5e3;let gx="",dg=null,ic=null,Zo=null,Ye=null,yx=null,A0=null,bx="",ol=-1/0,fg=-1/0,ea=null,k0=!1,y5=0,b5=0,x5=!1;const eo=[],xc=[];function hg(){Ye&&(Ye.width=0),Ye=null,yx=null,A0=null,bx="",Zo=null,ic=null,gx="",dg=null,ol=-1/0,fg=-1/0,ea=null,eo.length=0,xc.length=0}const eO=()=>c.gcPhase==="montee"||c.gcPhase==="effondrement"||c.gcPhase==="entree";function tO(){return eO()&&c.gcT>=Ve-KU?!0:(gx&&hg(),!1)}const nO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function wC(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function v5(e,t,n){Ye||(Ye=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Ye.width=Math.max(1,Math.ceil(e*o)),Ye.height=Math.max(1,Math.ceil(t*o));const r=Ye.getContext("2d");if(!r){Ye=null;return}r.setTransform(o,0,0,o,0,0),yx=n.peindre(r),A0=n.teinte,bx=wC(A0(e/2,t/2)),Zo&&pR(Zo,n.astres),ol=Ve-1,eo.length=0,xc.length=0}const Jt=new Float32Array(8),oO={};function rO(e,t){const n=Zo,{i0:o,i1:r}=uR(n,ol,e);if(ol=e,r<=o||!Ye)return;const s=Ye.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=uo(t);for(let a=o;a<r;a++){const l=n.ordre[a];a8(n,l,Jt),s.moveTo(Jt[0],Jt[1]);for(let y=2;y<8;y+=2)s.lineTo(Jt[y],Jt[y+1]);if(s.closePath(),!n.envol[l])continue;lR(n,l,Jt);const u=(Jt[0]+Jt[2]+Jt[4]+Jt[6])/4,d=(Jt[1]+Jt[3]+Jt[5]+Jt[7])/4,f=n.tb[l],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Jt[y]-u,h[y+1]=Jt[y+1]-d;for(let y=0;y<8;y+=2){const v=(y+2)%8;p+=h[y]*h[v+1]-h[v]*h[y+1]}const m=Go(u,d,f,{sorte:"ciel"},Pa(dR(n,l)),i,Math.abs(p)/2),g=f+m.T;g<=e||eo.push({p:m,poly:h,couleur:wC(A0?A0(u,d):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function sO(e){let t=0;for(const r of eo)r.fin>e?eo[t++]=r:xc.push(r.p);eo.length=t;const n=Su.bouchee/N;let o=0;for(const r of xc)r.tb+r.T>e-n&&(xc[o++]=r);xc.length=o}function iO(e,t,n,o){x5||(vp(hg),x5=!0);const r=c.gcT;if((dg!==c.gcDefile||e!==y5||t!==b5)&&(hg(),dg=c.gcDefile,y5=e,b5=t,gx=`${e}x${t}`),!Zo){if(ic||(ic=cR(e,t,Ad(Ve),oO,J6(at.envol*at.densite),ZU)),r>=Ve){for(let i=ic.next();;i=ic.next())if(i.done){Zo=i.value;break}}else if(r!==fg){fg=r;const i=ic.next();i.done&&(Zo=i.value)}}return ea=r,k0=o,r<Ve||!Zo?{pouls:0,peint:!1}:r>Ir()&&!eo.length?(Ye&&(Ye.width=0),Ye=null,{pouls:X3(),peint:!0}):((!Ye&&r<=Ir()||Ye&&r<ol)&&v5(e,t,n()),!o&&Ye&&r>ol&&rO(Math.min(r,Ir()),t),sO(r),{pouls:X3(),peint:!0})}const aO=[...jr.echos,[0,Jo.opacite]],cO={x:0,y:0,e:0,rot:0,u:0,vers:0},Ja=new Map;function lO(e,t,n,o,r){const s=o.e*(1+jr.etire*o.u*o.u)*n,i=o.e*(1-jr.mince*o.u)*n,a=Math.cos(o.vers),l=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),d=Math.sin(o.rot-o.vers),f=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*d)*s,y=(p*d+m*u)*i,v=f+g*a-y*l,M=o.y+g*l+y*a;h?e.lineTo(v,M):e.moveTo(v,M)}e.closePath()}function M5(e,t,n,o){const r=ea;let s=0;for(const i of t){if(o&&(r-i.p.tb<jr.echoDes*i.p.T||!Ek(i.p)))continue;const a=Sk(i.p,r-o*i.p.T,n.x,n.y,cO);a&&(s||e.beginPath(),lO(e,i.poly,1,a,0),s++)}return s>0}function uO(){return!k0&&Ye?Ye:null}function dO(e,t,n,o){const r=ea??c.gcT;if(f_(e,t,n),Ye){const s=e.globalAlpha;k0&&(e.globalAlpha=s*(1-nO((r-Ve)/(Ir()-Ve)))),e.drawImage(Ye,0,0,Ye.width,Ye.height,0,0,t,n),e.globalAlpha=s}return o&&!k0&&eo.length&&fO(e,o),yx}function fO(e,t){for(const s of Ja.values())s.length=0;for(const s of eo){let i=Ja.get(s.couleur);i||(i=[],Ja.set(s.couleur,i)),i.push(s)}for(const[s,i]of Ja)i.length||Ja.delete(s);const n=bx||eo[eo.length>>1].couleur,o=e.globalAlpha,r=QB();for(const[s,i]of aO)if(!(s&&!r)){if(e.globalAlpha=o*i,s){M5(e,eo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,l]of Ja)M5(e,l,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function hO(){return!Zo||ea===null?null:k0?ea>=Ir():hR(Zo,ea)}const pO={x:0,y:0,e:0,rot:0,u:0,vers:0},C0=[...jr.echos,[0,Jo.opacite]],w5=new WeakMap;function mO(e,t){const n=c.gcPremier.pieces;if(t||c.gcPhase==="none"||!n.length)return Math.min(Su.poulsMax,e);c.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=O_(s.p))}return Math.min(Su.poulsMax,e+o*Su.pouls)}function gO(e,t,n){const o=c.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=c.gcT;e.save();for(const s of o.fils)kO(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*N/Ie.palit;i<=0||(e.globalAlpha=i,Pm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){bO();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-zt((r-s.p.tb)*N/Ie.efface);if(i<=0)continue;e.globalAlpha=i,Pm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}Ek(s.p);for(let i=0;i<C0.length;i++){const[a,l]=C0[i];if(a)continue;const u=Sk(s.p,r-a*s.p.T,t.x,t.y,pO);if(!u)continue;let d=0;if(s.sorte==="eclat"&&s.v&&(d=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){xO(i,a>0,s,u,d);continue}e.globalAlpha=l,Pm(e,s,u,d)}}vO(e)}e.restore()}function yO(e,t){const n=c.gcCadre,o=c.gcT,r=c.gcPhase;if(!n||!n.segs.length||o<Pc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-zt((o-Pc)/(d8-Pc)):1;if(s<=0)return;let i=0,a=!1;for(const l of n.segs){if(!t&&l.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(l.x0,l.y0),l.arc?e.arc(l.arc.cx,l.arc.cy,l.arc.r,l.arc.a0,l.arc.a1):e.lineTo(l.x1,l.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const xx=C0.map(()=>[new Map,new Map,new Map]),AC=new WeakMap;function bO(){for(const e of xx)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function xO(e,t,n,o,r){const s=wO(n),i=AO(n,s,Math.min(1,Math.max(0,(c.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,l=xx[e][n.sorte==="miette"?2:n.trait?1:0];let u=l.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},l.set(a,u)),n.sorte==="miette"&&!u.pts.length&&AC.set(u,n.lisere),t&&u.teintes.push(i);const d=o.e*(1+jr.etire*o.u*o.u),f=o.e*(1-jr.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let v=0;v<y.length;v+=2){const M=(y[v]*h-y[v+1]*p)*d,b=(y[v]*p+y[v+1]*h)*f;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function vO(e){for(let t=0;t<C0.length;t++){const n=C0[t][1],o=xx[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let l=0;for(;l<i.length;){const u=i[l];e.moveTo(i[l+1],i[l+2]);for(let d=1;d<u;d++)e.lineTo(i[l+1+2*d],i[l+2+2*d]);e.closePath(),l+=1+2*u}if(r===1)e.lineWidth=ax,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?AC.get(s):void 0;u&&(e.globalAlpha=n*Ze.lisereA,e.lineWidth=Ze.lisere,e.strokeStyle=u,e.stroke())}}}}function Pm(e,t,n,o){const r=n.e*(1+jr.etire*n.u*n.u),s=n.e*(1-jr.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=w5.get(t);i===void 0&&(i=Nk(e.measureText(t.ch),t.corps,-t.h/2,t.h),w5.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":nC(e,0,0,t.larg,t.couleur,1,z1.cueilli,t.bord??Ie.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,l=t.l-1,u=t.h-1,d=Math.max(0,Math.min(t.rayon-.5,l/2,u/2));e.beginPath(),e.moveTo(i+d,a),e.arcTo(i+l,a,i+l,a+u,d),e.arcTo(i+l,a+u,i,a+u,d),e.arcTo(i,a+u,i,a,d),e.arcTo(i,a,i+l,a,d),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const Tm=8,A5=new WeakMap,lf=new Map,MO=512;function wO(e){let t=A5.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},A5.set(e,t)),t}function AO(e,t,n){const o=Math.max(0,Math.min(Tm-1,Math.floor(n*Tm)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=lf.get(s),r===void 0){const i=o/(Tm-1),a=e.encre.map((l,u)=>Math.round(l+(e.terne[u]-l)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,lf.size>=MO&&lf.clear(),lf.set(s,r)}t.crans[o]=r}return r}function kO(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*N/Ie.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=zk(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let l=i+1;l<a;l++){const u=(r[2*l]+r[2*l+2])/2,d=(r[2*l+1]+r[2*l+3])/2;e.quadraticCurveTo(r[2*l],r[2*l+1],u,d)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const bt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],he=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],wt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Do(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ai(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $c=1-qt.part,k5=Math.min(qt.passage,qt.part/2),_h={midi:$c/2,crepuscule:$c,minuit:$c+qt.part/2},uf=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:_h.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:_h.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:bt(e.haut),bas:bt(e.bas),encre:bt(e.encre),soleil:bt(e.soleil)}));function kC(e){let t=0;for(;t<uf.length-2&&e>uf[t+1].h;)t++;const n=uf[t],o=uf[t+1],r=Do((e-n.h)/(o.h-n.h));return{haut:he(n.haut,o.haut,r),bas:he(n.bas,o.bas,r),encre:he(n.encre,o.encre,r),soleil:he(n.soleil,o.soleil,r)}}function Ed(e){return e<=$c?0:Math.min(Do((e-$c)/k5),Do((1-e)/k5))}const CC=bt("#EEF1F5"),LC=bt("#1E2947"),CO=he(CC,LC,qt.haut),LO=he(CC,LC,qt.horizon),EC=bt("#141A33");function rl(e,t,n,o=0){const r=PO(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:pg(r.haut,EO,Lt.fonceHaut*o,Lt.encreCiel),bas:pg(r.bas,SO,Lt.fonceBas*o,Lt.encreCiel),contraste:r.contraste*(1+.15*o)}}const EO=bt("#0F1426"),SO=bt("#232B45"),C5=bt(V);function pg(e,t,n,o){if(L5(C5,he(e,t,n))>=o)return he(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;L5(C5,he(e,t,a))>=o?r=a:s=a}return he(e,t,r)}function SC(e){return pg(e,EC,Lt.nuee,Lt.encreMin)}function PC(e,t){return t<=0||e.nuit<=0?e:{...e,haut:he(e.haut,SC(e.haut),ID(t))}}function PO(e,t,n){const o=kC(e),{trou:r}=t;let s=he(o.haut,bt("#F2D6CC"),n*_r.force),i=he(o.bas,bt("#F7E4DC"),n*_r.force*.8),a=he(o.encre,bt("#5C1A10"),n*_r.encre);s=he(s,bt("#D9D7CF"),r*.9),i=he(i,bt("#E6E4DD"),r*.7),a=he(a,bt("#0B0B07"),r);const l=Ed(e),u=Ct.contraste*(1+.6*r)*(1-vx(t))*(1+(qt.monts-1)*l);if(l<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const d=(f,h,p)=>{const m=he(f,p,l),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,f[y]));return[g(0),g(1),g(2)]};return{nuit:l,haut:d(o.haut,s,CO),bas:d(o.bas,i,LO),encre:d(o.encre,a,EC),soleil:o.soleil,contraste:u,hautJour:s}}function Ih(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function L5(e,t){const n=Ih(e),o=Ih(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const TO=kC(_h.midi).haut;function mg(e,t){const n=(Ih(e.haut)+.05)/(Ih(TO)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-qt.suit*(1-E5(o)/E5(t))}function E5(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const TC=.28,DO=.163;function DC(e){return 1-qt.teinte*Math.min(1,Math.max(0,e))}function hr(){const e=cd(),t=PC(rl(G.heure,{trou:0,defi:G.etats.defi},0,e),e),n=mg(t,TC)/DC(t.nuit);return bt(_e).map(o=>Math.min(255,Math.round(o*n)))}function BO(e,t){const n=((e+t)/qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const so=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function RO(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,l=-1/0;for(let u=0;u<=e.periode;u+=2){let d=0;for(let f=0;f<44;f++)d+=r[f]*Math.sin(2*Math.PI*(f+1)*u/e.periode+s[f]);i.push(d),a=Math.min(a,d),l=Math.max(l,d)}return i.map((u,d)=>({x:d*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(l-a),e.aigu))}))}function vx(e){const{paliDefi:t,paliDedale:n}=Ct;return e.defi*(t+(n-t)*(e.dedale??0))}const Mx=667,Sd=375,BC=16,Ni=Math.ceil(Math.max(BC,fe.trait.long)*fe.rouge.couchee*1.3)+4,RC=4,FO=Math.max(BC,fe.trait.long*1.5)+4;function $O(e){return 1+fe.profondeur*(e-.5)}const qO=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),gg=10,Uh=31,Wn=(()=>{const e=ai(Uh),t=ai(Uh+2);return Array.from({length:qO},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:$O(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function _O(){const e=Wn.length,t=ai(Uh+1),n=ai(Uh+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:FC(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function FC(e){return fe.coups.tous*60*(.5+e())}const G={defile:0,image:0,heure:Ct.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:ai(Ct.graine+1),allure:Ct.allureCalme,largeur:Mx,hauteur:Sd,pouvoirs:{bleu:0,rouge:0},pluie:_O(),couloirs:vq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function yg(e=Date.now()){const t=e/1e3/Ct.duree;bg=xg!==void 0?xg:IO()?_h.minuit:null,G.heure=bg??t%1,G.jours=Math.floor(t)%qt.lunaison}let bg=null,xg;function foe(e,t=Date.now()){xg=e,yg(t)}function IO(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function $C(e){const{monte:t,tient:n,retombe:o}=_r;return e<0?0:e<t?Do(e/t):e<t+n?1:1-Do((e-t-n)/o)}function UO(){return{trou:c.phase==="play"&&c.tnPhase!=="none"?1:0,defi:H.active||H.injecting||c.injecting||q3()?1:0,dedale:q3()?1:0}}function OO(){const e=G.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,l=Array.from({length:n},(u,d)=>{const f=Math.ceil(d/2),h=d%2?1:-1;if(o==="v")return{dx:f*12*i,dy:h*f*7*i,ph:e()*6};if(o==="ligne")return{dx:d*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});G.vols.push({x:G.largeur+30,y:a,plan:s,k:i,oiseaux:l})}function QO(e,t){const n=G.hauteur,o=so[e],r=Ax(n)[e].pts,s=NC(t+G.defile*o.vit,kx(e,n))/(n/Sd);return r[Math.min(r.length-1,Math.round(s/2))].y}function NO(){const e=G,t=ai(Ct.graine+2+c.defisGagnes),n=cn.plan,o=[.7,1,1.4][n],r=e.largeur*cn.depuis,s=Math.ceil((cn.oiseaux-1)/2)*12*o,i=Array.from({length:cn.oiseaux},(d,f)=>{const h=Math.ceil(f/2),p=f%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:QO(n+1,r-m*cn.serre)+4}}),a=e.largeur+40+s,l=(a-r)/(Mx*(1-cn.depuis)+40+s),u=Math.round(cn.traversee*Math.max(1,Math.min(2,l)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*cn.cime,duree:u,oiseaux:i}}function jO(e,t,n){const o=n-t.rang*cn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Do(r*3),l=cn.serre+(1-cn.serre)*a,u=40;return{x:s-t.dx*l,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(cn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Do(o/14)*Do((e.duree-o)/10)}}function GO(){const e=G;c.defisGagnes!==e.defisVus&&(c.defisGagnes>e.defisVus&&!ae()&&(e.feteAttente=cn.retard),e.defisVus=c.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Hb()?NO():e.fete&&++e.fete.age>cn.etale+e.fete.duree&&(e.fete=null)}function zO(){return c.phase==="play"?c.currentSpeed*c.slowMul*c.tnScroll:c.phase==="paused"?0:Ct.allureCalme}function VO(){const e=c.phase==="play"||c.phase==="paused";return{bleu:e&&c.slowActive?1:0,rouge:e&&c.bouOn?1:0}}function qC(e,t){return{lx:e+2*Ni,ly:t+RC+FO}}function _C(){const e=Math.min(2,G.largeur*G.hauteur/(Mx*Sd));return Math.min(Wn.length,Math.round(fe.gouttes*e*(1+FD())))}function JO(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function vg(e,t){return Do((e-t*fe.tour)/(1-fe.tour))}function WO(){const e=G.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:G.largeur+Ni+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function IC(e){let t=0;for(const n of G.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function UC(e){const t=fe.rideaux.largeur,n=(e+G.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+G.image*7e-4)}function HO(e,t){let o=0;for(let r=0;r<48;r++)o+=UC(e+(r+.5)/48*t);return o/48}function Dm(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function OC(){return Math.min(Wn.length,Math.ceil(_C()*(1+fe.rideaux.part))+gg)}function YO(e){const t=G,n=t.pluie,o=1/(fe.fondu*60),r=VO();for(const v of["bleu","rouge"])t.pouvoirs[v]+=Math.max(-o,Math.min(o,r[v]-t.pouvoirs[v]));const s=JO(t.image),i=.55+.45*b6(),a=(Mb()-Z.penteMin)/(Z.penteMax-Z.penteMin),l=fe.rouge.couchee*(1.3-.6*a),{lx:u,ly:d}=qC(t.largeur,t.hauteur),f=ae();!f&&--n.prochainCoup<=0&&(WO(),n.prochainCoup=FC(n.alea));for(const v of n.coups)v.x-=v.v;n.coups.length&&(n.coups=n.coups.filter(v=>v.x+2.5*v.w>-Ni)),f&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=_C(),p=HO(-Ni,u),m=f?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=OC();for(let v=0;v<y;v++){const M=Wn[v],b=vg(t.pouvoirs.bleu,M.tour),w=vg(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,C=n.x[v]*u-Ni,E=n.coups.length?IC(C):0,L=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+fe.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,F=A*L+w*i*P,B=A*(S-T*L)-w*i*l*P,$=A*(1+fe.profondeur*(1.2*M.z-.6))+w,_=B+(b*fe.bleu.remonte-$*fe.emport)*e,R=n.x[v]+_/u,J=n.y[v]+F/d;n.x[v]=R-Math.floor(R),n.y[v]=J-Math.floor(J),n.bleu[v]=b,n.rouge[v]=w,n.couche[v]=F>.01?B/F:0;const q=fe.rideaux.part*(UC(n.x[v]*u-Ni)-p);n.vis[v]=Math.max(0,Math.min(1,(h*(1+q)+gg/2-v)/gg))}}function XO(){const e=G;e.image++;const t=1/(Ct.passage*60),n=UO();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));c.coups!==e.coupsVus?(c.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=c.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=_r.monte+_r.tient+_r.retombe&&(e.coupAge=-1)),e.allure+=(zO()-e.allure)*Ct.lissage;const o=e.allure*(1-Ct.freinDefi*e.etats.defi);e.defile+=o,e.heure=bg??e.heure+1/(Ct.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%qt.lunaison);const r=Hb();RD(Ed(e.heure),e.largeur,e.defile,r),!ae()&&e.alea()<Ct.vols/3600&&!r&&OO();for(const s of e.vols)s.x-=.35+o*so[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),GO(),YO(o),Aq(e.couloirs)}let vr=null;function wx(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function S5(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let df=null;function Ax(e){if(df&&df.H===e)return df.plans;const t=ai(Ct.graine),n=so.map((o,r)=>{const s=RO(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return df={H:e,plans:n},n}const KO=14,ZO=e=>(30+150*(1-Ct.brume))*(e/375),eQ=()=>.06+.3*(1-Ct.brume);function tQ(e){return 1+Ct.flou*e.flouMul*.5}function nQ(e,t,n){const o=tQ(e),r=wx(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])S5(i,a,h,0,n),i.fill();const l=KO,u=ZO(n),d=eQ(),f=1-Math.pow(d,1/l);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${f})`;for(let h=1;h<=l;h++)for(const p of[-e.periode,0,e.periode])S5(i,a,p,h*u/l,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const v=i.createLinearGradient(p,0,p+m,0);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,`rgba(0,0,0,${g})`),v.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=v,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function oQ(e,t){if(vr&&vr.W===e&&vr.H===t)return vr;const n=wx(e,t);if(!n)return null;let o=vr&&vr.H===t?vr.masques:null;if(!o){const r=Ax(t);o=[];for(let s=0;s<so.length;s++){const i=nQ(so[s],r[s],t);if(!i)return null;o.push(i)}}return vr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},vr}let ff=null;function QC(e){if(ff&&ff.H===e)return ff.m;const t=e/Sd,n=Ax(e),o={vit:so.map(r=>r.vit),periode:so.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return ff={H:e,m:o},o}function kx(e,t){return so[e].periode*(t/Sd)}const NC=(e,t)=>(e%t+t)%t;function qc(e,t,n,o,r,s=0,i=1,a=null,l=null){const{W:u,H:d,bx:f}=t,h=kx(n,d),p=t.masques[n];f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over",f.clearRect(0,0,u,d),s&&f.setTransform(1,0,0,-1,0,s);for(let m=-NC(o,h);m<u;m+=h)f.drawImage(p,m,0,h,d);if(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-in",f.fillStyle=wt(r),f.fillRect(0,0,u,d),l&&(f.globalCompositeOperation="destination-in",f.drawImage(l,0,0,l.width,l.height,0,0,u,d)),a&&a(f),f.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,d),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,d)}let Bm=null;const Rm=new WeakMap;function jC(e){if(!Rm.has(e)){if(!Bm){const t=wx(160,160);if(!t)return null;const n=ai(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Bm=t[0]}Rm.set(e,e.createPattern(Bm,"repeat"))}return Rm.get(e)??null}const rQ=bt(ni),sQ=bt(El);function iQ(e,t,n,o){const r=G.pluie,s=OC(),{lx:i,ly:a}=qC(t,n),l=A=>r.x[A]*i-Ni,u=A=>r.y[A]*a-RC,d=(A,C,E=1)=>{const L=l(A),T=u(A);e.moveTo(L,T),e.lineTo(L-r.couche[A]*C*E,T-C)},f=yq(),{x:h,y:p}=G.origine,m=A=>!!f?.dedans(l(A)-h,u(A)-p,Wn[A].l*Wn[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=i_();if(y>=1)return;const v=y>0?A=>r.vis[A]*(1-vg(y,Wn[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<fe.plans;A++){const{encre:C,epaisseur:E}=Dm(A);e.lineWidth=E,e.strokeStyle=wt(o,C),e.beginPath();for(let L=0;L<s;L++){const T=Wn[L];T.plan===A&&v(L)===1&&g(L)&&!m(L)&&d(L,T.l*T.kz)}if(e.stroke(),f&&f.k<1){e.strokeStyle=wt(o,C*(1-f.k)),e.beginPath();for(let L=0;L<s;L++){const T=Wn[L];T.plan===A&&v(L)===1&&g(L)&&m(L)&&d(L,T.l*T.kz,1-f.k)}e.stroke()}}for(let A=0;A<s;A++){const C=v(A);if(C<=0||C>=1||!g(A))continue;const E=Wn[A],{encre:L,epaisseur:T}=Dm(E.plan),S=m(A)?1-(f?.k??0):1;S<=0||(e.lineWidth=T,e.strokeStyle=wt(o,L*C*S),e.beginPath(),d(A,E.l*E.kz,S),e.stroke())}if(G.pouvoirs.bleu<=0&&G.pouvoirs.rouge<=0)return;const M=he(o,rQ,fe.pigment),b=he(o,sQ,fe.pigment),w=fe.bleu.point;e.strokeStyle=wt(b,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&v(A)===1&&d(A,Wn[A].l);e.stroke(),e.fillStyle=wt(M,fe.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||v(A)!==1)continue;const C=l(A),E=u(A);e.moveTo(C+w,E),e.arc(C,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const C=r.bleu[A],E=r.rouge[A],L=v(A);if(L<=0||C===0&&E===0||(C===1||E===1)&&L===1)continue;const T=Wn[A],S=Dm(T.plan),P=1-C-E,F=he(he(o,M,C),b,C<1?E/(1-C):0),B=L*(P*S.encre+C*fe.bleu.encre+E*fe.rouge.encre),$=T.l*(P*T.kz+E);$>.3&&(e.strokeStyle=wt(F,B),e.lineWidth=P*S.epaisseur+C*.7+E*.9,e.beginPath(),d(A,$),e.stroke()),C>0&&(e.fillStyle=wt(F,B),e.beginPath(),e.arc(l(A),u(A),Math.max(.35,w*C),0,7),e.fill())}}function aQ(e,t,n,o){const r=t.k;e.strokeStyle=wt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=G.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,l=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,l-u),e.quadraticCurveTo(a-1.5*r,l-.5,a,l),e.quadraticCurveTo(a+1.5*r,l-.5,a+4*r,l-u)}e.stroke()}function cQ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=jO(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=wt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function GC(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/$c));return{sx:e*.72,sy:t*(.42-.22*o+.3*Ed(n)),mx:e*.2,my:t*.2}}function lQ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,l=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),d=r.part<.5?1:-1;e.beginPath();const f=24;for(let h=0;h<=f;h++){const p=-Math.PI/2+Math.PI*h/f,[m,g]=l(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<f;h++){const p=Math.PI/2-Math.PI*h/f,[m,g]=l(Math.cos(p)*u*d,Math.sin(p));e.lineTo(m,g)}e.closePath()}function uQ(){return!!c.dlLab||Hb()}function dQ(){const e=ae()?0:$C(G.coupAge),t=rl(G.heure,G.etats,e,cd());return[...t.bas,...t.encre,255*vx(G.etats),...a_(c,hO())]}function fQ(e){return e<.7?Do(e/.7):Do((1-e)/.3)}function zC(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function _c(e,t,n,o,r,s=1){const{y:i,bas:a,h:l}=zC(t,o),u=e.createLinearGradient(0,i,0,a);for(let d=0;d<=10;d++){const f=d/10;u.addColorStop(f,wt(r,.55*Ct.brume*fQ(f)*s))}e.fillStyle=u,e.fillRect(0,i,n,l)}function hQ(e,t,n,o,r,s){const{W:i,H:a,bx:l}=t,{y:u,h:d}=zC(n,a),f=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+d));if(h<=f)return;l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.clearRect(0,f,i,h-f),_c(l,n,i,a,o,r);const p=s.height/a;l.globalCompositeOperation="destination-in",l.drawImage(s,0,f*p,s.width,(h-f)*p,0,f,i,h-f),l.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,f,i,h-f,0,f,i,h-f)}function pQ(e,t,n,o,r,s,i,a){const{W:l,H:u}=t,d=so[n],f=G.defile*d.vit,h=he(r,s,Math.min(1,i*d.prof));if(a){const w=OR(n,o);if(w<=0)return;qc(e,t,n,f,h,0,w),_c(e,d,l,u,r,w);return}const p=QC(u),m=u/K2,g=UR(n,o,l,u,Jq(p,n)*m);if(!g)return;if(g.sec){qc(e,t,n,f,h),_c(e,d,l,u,r);return}const y=ye.monts,v=he(r,s,Math.min(1,i*d.prof*(1+y.mouille*g.mouille))),M=he(r,s,Math.min(1,i*d.prof*(1+y.perle))),b={i:n,dec:f,per:kx(n,u),crete:w=>Vq(p,n,w/m)*m,perle:M,grain:null};qc(e,t,n,f,v,0,1,w=>y_(w,l,u,{...b,grain:jC(w)},g)),_c(e,d,l,u,r,g.brume)}function VC(e,t,n,o,r,s,i,a){const l=G,{lueurs:u,attenue:d}=s,{ef:f,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:v,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,wt(g)),w.addColorStop(1,wt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Ed(l.heure),{sx:C,sy:E,mx:L,my:T}=GC(n,o,l.heure);if(A<.99&&(e.fillStyle=wt(he(y,M,(1-f*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&qt.lueur>0){const P=qt.lueurPortee*p,F=e.createRadialGradient(L,T,6*p,L,T,P);for(let B=0;B<=8;B++)F.addColorStop(B/8,wt(L0,.55*qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=F,e.fillRect(L-P,T-P,P*2,P*2)}const S=he(y,v,Math.min(1,b*1.7)*(1-f*.7));return e.fillStyle=wt(he(S,L0,m)),lQ(e,L,T,16*p,BO(l.jours,l.heure)),e.fill(),k2(e,n,o,u,p,1),qc(e,t,1,l.defile*.04,he(y,v,Math.min(1,b*.35)),o*.7),VD(e,n,o,u,SC(g),a,l.defile,l.image),L6(e,u,p,0,y,l.defile,d),w}const Fm=8;function mQ(e,t,n,o,r,s,i){const a=G,{nuit:l,haut:u,bas:d,encre:f,soleil:h,contraste:p}=o,m=n/375,g=Ed(a.heure),{sx:y,sy:v,mx:M,my:b}=GC(t,n,a.heure),w=g<.99?46*m:0,A=l>.01?16*m:0,C=he(d,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=he(he(d,f,Math.min(1,p*1.7)*(1-r*.7)),L0,l),T=qt.lueurPortee*m;return{peindre:S=>VC(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,P)=>{const F=(Math.min(Fm-1,Math.floor(Math.max(0,P/n)*Fm))+.5)/Fm;let B=he(u,d,F);w>0&&Math.hypot(S-y,P-v)<w&&(B=he(B,C,E));const $=Math.hypot(S-M,P-b);return l>.01&&qt.lueur>0&&$<T&&(B=he(B,L0,.55*qt.lueur*l*Math.pow(1-$/T,2))),$<16*m&&(B=L),B},astres:{sx:y,sy:v,rs:w,mx:M,my:b,rl:A}}}function gQ(e,t,n){if(t<1||n<1)return;const o=oQ(t,n);if(!o)return;const r=G,s=ae(),{trou:i}=r.etats,a=vx(r.etats),l=a/Ct.paliDedale,u=s?0:$C(r.coupAge),d=cd(),f=rl(r.heure,r.etats,u,d),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=f,v=__(n,r.defile,()=>QC(n),s),M=tO()?iO(t,n,()=>mQ(o,t,n,u?rl(r.heure,r.etats,0,d):f,l,i,d),s):null,b=d_(e,t,n,r.origine,mO(M?.pouls??0,s));if(b?.couvre){e.save(),h_(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Lt.defi*r.etats.defi),C=qD(A,w),E=M?.peint?dO(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):VC(e,o,t,n,f,{lueurs:C,attenue:A},{ef:l,et:i},d),L=c.gcPhase==="retour"?ss():null;for(let P=0;P<so.length;P++){const F=so[P];if(L!==null)pQ(e,o,P,L,m,g,y,s);else if(!v)qc(e,o,P,r.defile*F.vit,he(m,g,Math.min(1,y*F.prof))),_c(e,F,t,n,m);else if(!v.parti[P]){const $=he(m,g,Math.min(1,y*F.prof)),{dec:_,opacite:R}=v,J=uO();qc(e,o,P,_[P],$,0,R[P],null,J),J?hQ(e,o,F,m,R[P],J):_c(e,F,t,n,m,R[P])}const B=he(m,g,Math.min(1,y*(F.prof+.25)));for(const $ of r.vols)$.plan===P&&aQ(e,$,n,B);r.fete&&r.fete.plan===P&&cQ(e,r.fete,he(m,g,Math.min(1,y*(F.prof+.25)*cn.encre))),P===0?(k2(e,t,n,C,w,.35),L6(e,C,w,1,m,r.defile,A)):P===1&&k2(e,t,n,C,w,.12)}const T=y/(1-a)*fn.encre;if(Tq(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:so.map(P=>wt(he(m,g,Math.min(1,T*P.prof)))),image:r.image}),!s){iQ(e,t,n,he(he(m,g,Math.min(1,y*1.8)),Mh,.5*_D(C)));const P=he(m,g,Math.min(1,y/(1-a)*1.8));Dq(e,r.couloirs,r.origine.x,r.origine.y,F=>wt(P,F))}const S=jC(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),b){yO(e,s),gO(e,b.sphere,s);const P=Kb(c,s);D_(e,t,n,b.sphere,P),p_(e,b,t,n,wt(g)),B_(e,t,n,b.sphere,P)}if(i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(u*_r.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*u*_r.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}L!==null?b_(e,t,n,L,p,m,L0,s):b&&vk(e,b,t,n),e.restore()}const L0=bt(_e),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function ql(){return eD(c.smokeTimer,c.agite,c.penche)}function yQ(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function bQ(e){const[t,n]=aD(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function xQ(e){const t=ql(),[n,o]=e==="queue"?bQ(t.queue):cD[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),l=Math.sin(i);return[c.birdX+r*a-s*l,c.birdY+r*l+s*a]}function P5(e,t,n,o,r){const[s,i]=xQ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:c.smokeTimer};e!=="queue"&&(a.dePointe=!0),c.smoke.push(a)}function vQ(e,t,n){const o=c.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),P5("queue",o.queue,Pe.vie,Pe.eventail,n);const r=yQ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);P5(r.de,o.filPointe,i,a,n)}function sl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Cx(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function JC(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function WC(e){return 1-Cx((sl(e)-JC(e))/Pe.bascule.fondu)}function HC(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function MQ(e){return Cx(HC(e))}function wQ(){const e=Pe.bouffees,t=[];for(const n of c.smoke){if(n.fil===void 0||n.defait)continue;const o=JC(n);if(sl(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=YC(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,XC(n))-i),a:H1*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(sl(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}c.smoke.push(...t)}function AQ(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function kQ(e){return G.pluie.coups.length?IC(e+(G.largeur-c.width)/2):0}function CQ(){if(ae())return;const e=Pe.flotte,t=c.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of c.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?AQ(n):sl(n),e.depart),r=kQ(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=Cx(HC(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function YC(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(sl(e),Pe.courbe))*XC(e)*(1-Pe.bascule.amincit*(1-WC(e)))}function LQ(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function XC(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(sl(e),t.depart)*(2*r-1)}function EQ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let v=y.x-g.x,M=y.y-g.y;const b=Math.hypot(v,M);b<1e-6?(v=-1,M=0):(v/=b,M/=b);const w=r[m],A=YC(w)/2;s.push([w.x-M*A,w.y+v*A]),i.push([w.x+M*A,w.y-v*A])}const a=r[0],l=r[r.length-1],u=l.x-a.x,d=l.y-a.y,f=u*u+d*d,h=[];let p=0;for(const m of r){const g=f>1e-6?((m.x-a.x)*u+(m.y-a.y)*d)/f:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[l.x,l.y],arrets:h})}return n}let Et=At;function KC(e,t){const n=Et;Et=e;const o=t();return Et=n,o}function Wo(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=bb(e),s=xb(e),i=c.birdX-r,a=c.birdY-s,l=Math.cos(o),u=Math.sin(o),d=c.birdX,f=c.birdY,h=Et;c.birdX=r+(i*l-a*u)/n,c.birdY=s+(i*u+a*l)/n,Et=h/n;const p=t();return c.birdX=d,c.birdY=f,Et=h,p}function ZC(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return yh(c.birdX,c.birdY,Et,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return yh(c.birdX,c.birdY,Et,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=c.birdX-e.x,r=c.birdY-(e.y??0);return o*o+r*r<(Et+n)*(Et+n)}function eL(){const{birdX:e,birdY:t}=c,n=Et*.7;return[[e,t],[e-Et,t],[e+Et,t],[e,t-Et],[e,t+Et],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Lx(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??me,s=t-n,i=t-o/2,a=t+o/2,l=t+n;for(const[u,d]of eL())if(v2(u,d,e.x,s,e.x+r,s,e.x+r/2,i)||v2(u,d,e.x,l,e.x+r,l,e.x+r/2,a))return!0;return!1}function SQ(e){const t=a6(e);for(const[n,o]of eL())if(v2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Ex(e){return id(e,c.height).some(([t,n,o,r])=>yh(c.birdX,c.birdY,Et,t,n,o-t,r-n))}function T5(e,t){const n=c.birdX-e.x,o=c.birdY-(e.y??0);return n*n+o*o<(Et+t)*(Et+t)}function PQ(e,t){return yh(c.birdX,c.birdY,Et,e.x-t,(e.y??0)-t,t*2,t*2)}function tL(e,t){const o=c.height;let r=46,s=o-46;for(const u of c.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const d=u.w??me;if(e+t<u.x||e-t>u.x+d)continue;const f=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,f-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,f+h/2-t))}const i=u=>{let d=0;for(const f of c.obs){if(f.dead||f.t==="couloir"||f.t==="gate")continue;const h=f.y??f.cy;if(h===void 0)continue;const p=f.s??12;if(e+t<f.x-p||e-t>f.x+p)continue;const m=e-f.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>d&&(d=y)}return d};if(r>s)return(r+s)/2;let a=r+Be()*(s-r),l=i(a);for(let u=0;u<12&&l>0;u++){const d=r+Be()*(s-r),f=i(d);f<l&&(l=f,a=d)}return a}function TQ(){hi("ramassable");const e=c.width+22;c.relic={x:e,y:tL(e,13),s:13,bob:0,rot:0}}function DQ(){hi("ramassable");const e=c.width+22;c.braise={x:e,y:tL(e,11),s:11,bob:0,rot:0}}const Mg={taille:15,pousse:2.4};function BQ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Mg.taille}function RQ(e){if(!Wo(e,()=>ZC(e)))return;const t=e.x-c.birdX,n=(e.y??0)-c.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=At+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Vr(e),e.vx0=r*Mg.pousse,e.vy0=s*Mg.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function FQ(){if(c.svPhase==="none"){gb(c)||(c.svTimer--,c.svTimer<=0&&$Q());return}c.svT++,c.svPhase==="salve"&&c.svT>=ln.duree?(c.svPhase="repit",c.svT=0):c.svPhase==="repit"&&c.svT>=ln.repit&&(c.svPhase="none",c.svT=0,rd(c,"sv"))}function $Q(){c.svPhase="salve",c.svT=0,c.spawnTimer=0,Dl(),np()}function qQ(){return c.svPhase==="repit"}function _Q(e){return Math.max(ln.intervalleMin,Math.round(e/ln.cadence))}function IQ(){return Math.max(ln.mecheMin,O6(Qn(ln.pres,ln.loin)))}function UQ(e){const t=e<ln.carrees,n=t?e/ln.carrees:(e-ln.carrees)/(1-ln.carrees),o=n<ln.gigognes?"gigogne":n<ln.gigognes+ln.muettes?"muette":"simple";return{carree:t,variante:o}}function OQ(e,t,n,o,r=ln.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function QQ(){let e=-1/0,t=null;for(const n of c.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const D5={meche:IQ,hauteur:(e,t)=>OQ(e,QQ(),t,c.height-t)};function NQ(){hi("decor");const{carree:e,variante:t}=UQ(Be());e?Pf(t,D5):Sf(t,D5)}function jQ(){c.bouOn=!1,c.bouT=0,c.bouPh=0,wD()}function GQ(){!c.live||c.injecting||(c.bouOn=!0,c.bouT=Z.dur,c.bouPh=0,c.bouOnde=0,c.bouPop=-1,c.bouChocs=[],c.bouTroph=[])}function nL(){Ub()&&GQ()}function wg(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function zQ(e){return KC(Z.r,()=>Wo(e,()=>e.t==="gate"?Lx(e):Ex(e)))}function oL(e){const t=e.w??me,n=O(c.birdX,e.x,e.x+t),o=e.t==="couloir"?id(e,c.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=c.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const l=O(c.birdY,i,a),u=Math.abs(l-c.birdY);u<s&&(s=u,r=l)}return[n,r]}function Sx(e,t,n){c.progress+=e,c.souffle+=e,c.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:XP})}function VQ(e){const[t,n]=oL(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},vb(Math.atan2(n-c.birdY,t-c.birdX),.75),a0(t,n,Math.sign(t-c.birdX)||1,0,.35)}function JQ(e,t){const n=e.w??me,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const l=a.y1-a.y0;if(l<6)continue;const u=5+(Math.random()*3|0);for(let d=0;d<u;d++)t.push(b8(e.x+n*(.15+Math.random()*.7),a.y0+(d+.15+Math.random()*.7)*(l/u),n*(.25+Math.random()*.25)))}}function rL(e,t){const[n,o]=oL(e),r=t.length;e.t==="couloir"?Q2(e,t):JQ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,c.bouT-12)),a.bouChaud=1,c.bouOn||(a.inerte=!0),PM(a.x,a.y??0),PM(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-c.birdX)||1;a0(n,o,s,0,1),vb(Math.atan2(o-c.birdY,n-c.birdX),1),wb(n,o,Z.trophMur),Sx(Z.ptsMur,n,o)}function WQ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Vr(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=c.birdX+t*Z.r,s=c.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;vb(Math.atan2(n,t),i?.6:.25),a0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,wb(r,s,Z.trophObjet),Sx(Z.ptsObjet,r,s))}function HQ(){const e=[];for(const t of c.obs){if(t.dead||t.inerte||zr(t)||fr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&zQ(t)&&VQ(t);continue}const n=t.x-c.birdX,o=(t.y??0)-c.birdY,r=Math.hypot(n,o)||.001,s=Z.r+wg(t);r>=s||WQ(t,n/r,o/r,s-r)}for(const t of e)c.obs.push(t)}function YQ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function XQ(){const e=xD().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of c.obs){if(o.dead||o.inerte||zr(o)||fr(o)||!YQ(o))continue;if(o.t==="couloir"||o.t==="gate"){KC(t,()=>Wo(o,()=>o.t==="gate"?Lx(o):Ex(o)))&&rL(o,n);continue}const r=o.x-c.birdX,s=(o.y??0)-c.birdY,i=Math.hypot(r,s)||.001;if(i>=t+wg(o))continue;if(i<t*Z.popDetruit){o.dead=!0,a0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(wb(o.x,o.y??0,Z.trophObjet),Sx(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Vr(o),o.tnTouche=1;const a=1-i/(t+wg(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)c.obs.push(o);c.invulnTimer=Math.max(c.invulnTimer,Z.popRepit),Ab(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;a0(c.birdX+Math.cos(r)*Z.r,c.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}c.bouPop=0,c.bouPopX=c.birdX,c.bouPopY=c.birdY,c.bouPopR=t}function KQ(){c.bouOn&&(c.injecting?(c.bouOn=!1,c.bouT=0,Ab(.4)):(c.bouPh+=Z.swaySpeed,c.bouT--,c.wipeGauge=Math.max(0,c.bouT/Z.dur),HQ(),c.bouT<=0&&(c.bouOn=!1,XQ())));const e=[];for(const t of c.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&rL(t,e);for(const t of e)c.obs.push(t);for(const t of c.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));MD()}function ZQ(){c.slowWave=$t.dur,c.slowGraine=Math.random()}function il(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Oh(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=$t,a=c.height,l=il(e/i)*il((a-e)/i),u=2*Math.PI/c.width,d=c.slowGraine*2*Math.PI;return l*(o*Math.sin(u*t+d)+r*Math.sin(2*u*t+2*Math.PI*n/s+d*2.3))}function sL(e){const{veines:t,veineL:n}=$t,o=(c.slowGraine-.5)*.08,r=e/c.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function iL(){return $t.dur-c.slowWave}const eN=new Set(["mote","dislo","bcercle","betoile","batt"]);function aL(e,t,n,o){return il((c.width-e)/n)*il(t/o)}function tN(){const e=c.height,t=[],n=[];for(const o of c.obs)if(!(o.dead||o.libre||eN.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const l of ns(o,e))l.cote==="haut"?r=l.rect[3]:s=l.rect[1];const i=o.x+(o.w??me),a=aL(o.x,i,$t.ecluseAmont,$t.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??me,s=o.cy??0,i=(o.gap??0)/2,l=((o.half??0)-i)/2,u=o.x+r/2,d=B5(o.x,o.x+r,l);n.push({cx:u,cy:s-i-l,hw:r/2,hh:l,force:d}),n.push({cx:u,cy:s+i+l,hw:r/2,hh:l,force:d})}else{const[r,s,i,a]=Hi(o),l=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:l,force:B5(r,i,l)})}return{ecluses:t,cailloux:n}}function B5(e,t,n){const o=n+$t.caillouPad;return aL(e,t,o*$t.caillouAmont,o*$t.caillouAval)}function Ag(e,t,n,o,r){return e<t?il(1-(t-e)/o):e>n?il(1-(e-n)/r):1}function kg(e,t,n){const o=$t;let r=e,s=1,i=1;for(const l of n.cailloux){const u=l.hh+o.caillouPad,d=l.force*Ag(t,l.cx-l.hw,l.cx+l.hw,u*o.caillouAmont,u*o.caillouAval);if(d<=0)continue;const f=r-l.cy,h=u*u/4;r=l.cy+f*Math.sqrt(1+u*u*d/(f*f+h)),s*=1+o.caillouAcc*d*Math.exp(-(f*f)/(u*u))}const a=n.ecluses.map(l=>({e:l,k:l.force*Ag(t,l.x0,l.x1,o.ecluseAmont,o.ecluseAval)})).filter(l=>l.k>0).sort((l,u)=>l.k-u.k);for(const{e:l,k:u}of a){const d=l.hi-l.lo,f=Math.max(0,l.lo-o.capte*d),h=Math.min(c.height,l.hi+o.capte*d),p=l.lo+o.marge,m=l.hi-o.marge;let g,y;r<f?(y=f>0?p/f:1,g=r*y):r>h?(y=h<c.height?(c.height-m)/(c.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-f),g=p+(r-f)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Px(t,r,n)}}function nN(e,t,n){const o=(e+t)/n-t,r=Math.min(o,$t.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Px(e,t,n){const o=$t;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Ag(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function cL(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=$t,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function oN(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=$t,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function rN(e){const{seedRate:t,moteMax:n,seedSpeed:o}=$t,r=oN(c.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(c.slowMotes.length>=n)return;const a=Math.random()*6.283,l=r*(.88+Math.random()*.24),u=c.birdX+Math.cos(a)*l,d=c.birdY+Math.sin(a)*l;if(u<0||u>c.width||d<0||d>c.height)continue;const f=o*(.4+Math.random()*.9),h=iL();let p=d;for(let v=0;v<3;v++)p=d-Oh(p,u,h);p=Math.min(c.height,Math.max(0,p));const m=Math.random(),g=p+Oh(p,u,h),y=kg(g,u,e);c.slowMotes.push({x:u,y:d+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*f,vy:Math.sin(a)*f,fade:0,ligne:p,ph:m,lum:cL(sL(p),m,h)*Px(u,d+y.y-g,e)})}}function sN(e,t){const{caillouPousse:n,caillouPousseR:o}=$t;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,l=i*i+a*a;if(l>=s*s||l<.01)continue;const u=Math.sqrt(l),d=(1-u/s)*n*r.force;let f=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(f,h);p<.01&&(f=i,h=a,p=u),e.vx+=f/p*d,e.vy+=h/p*d}}function iN(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:l,lent:u,vif:d}=$t,f=r*r,h=e?l*c.currentSpeed*c.slowMul:0,p=e?c.currentSpeed*c.slowMul:0,m=iL();for(const g of c.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=sL(g.ligne),v=kg(g.ligne+Oh(g.ligne,g.hx,m),g.hx,t),M=nN(h*(u+(d-u)*y)*v.vite,p,v.serre),b=M.u;let w=g.hx+b,A=g.x+b;const C=w>c.width;C&&(w-=c.width,A-=c.width);const L=kg(g.ligne+Oh(g.ligne,w,m),w,t).y-g.hy,T=C?L:Math.max(-2,Math.min($t.glisse,L));g.y+=T,g.x=A,g.hx=w,g.hy+=T,g.lum=cL(y,g.ph,m)/M.tasse;const S=g.x-c.birdX,P=g.y-c.birdY,F=S*S+P*P;if(e&&F<f&&F>.01){const B=Math.sqrt(F),$=(1-B/r)*s;g.vx+=S/B*$,g.vy+=P/B*$}e&&sN(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of c.slowMotes)g.lum*=Px(g.x,g.y,t);c.slowMotes=c.slowMotes.filter(g=>g.fade>0)}function aN(){const e=c.slowWave>0;if(!e&&c.slowMotes.length===0)return;const t=tN();e&&(rN(t),c.slowWave--),iN(e,t)}function R5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const lL=2*Ee.aller+Ee.tenue,cN=Math.max(lL,Ee.retard+1);function lN(e){return e<0||e>=lL?0:e<Ee.aller?R5(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-R5((e-Ee.aller-Ee.tenue)/Ee.aller)}function uN(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function Qh(e,t){const n=c.pretBleuAge,o=c.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=lN(s),[a,l]=uN(r);return[e+(a-e)*i,t+(l-t)*i]}function dN(e){return e<0?ni:El}const fN=9;function hN(e){c.smoke.push({x:c.birdX+e*fN,y:c.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function F5(e,t){return e<0?-1:(e===Ee.retard&&hN(t),e+1>=cN?-1:e+1)}function pN(){if(c.apercu)return;const e=Ib()||Lh(c.pretBleu,c.slowGauge,c.slowActive),t=Ub()||Lh(c.pretRouge,c.wipeGauge,c.bouOn);c.pretBleuAge=e&&!c.pretBleu?0:F5(c.pretBleuAge,-1),c.pretRougeAge=t&&!c.pretRouge?0:F5(c.pretRougeAge,1),c.pretBleu=e,c.pretRouge=t}const uL=Math.PI/180;function Eo(e,t=0,n=1){return e<t?t:e>n?n:e}function $5(e){const t=Eo(e);return t*t*(3-2*t)}function Mp(e=Ge.portee){const{tn:t}=c;if(!t||c.tnPhase!=="active"||c.apercu)return 0;const n=Gt(),o=Math.hypot(t.x-c.birdX,t.y-c.birdY),r=e*c.width;return Eo(1-(o-n)/Math.max(1,r-n))*t.fade}function mN(e){return Ge.loin*Math.pow(Ge.pres/Ge.loin,Eo(e))}function dL(){if(c.apercu)return 0;if(c.tnPhase==="warn")return Ge.pressent*Math.min(1,c.tnWarn/Cf);const{tn:e}=c;return c.tnPhase!=="active"||!e?0:e.fade*(Ge.pressent+(1-Ge.pressent)*Mp())}function fL(e=!1){return e?dL():c.peur.effroi}function gN(e,t,n=!1){const o=fL(n);if(o<=.01)return[e,t];const{tn:r}=c,s=r?r.x:c.width+Gt()+40,i=r?r.y:c.height*.5,a=s-c.birdX,l=i-c.birdY,u=Math.hypot(a,l)||1;return hL(e,t,a/u,l/u,o)}function hL(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const $u=["Non","!"],Nh=.3,pL=5,mL=3.5,gL=ab,er=3,q5=56,_5=20;function Cg(e,t,n,o){return e*(t+n+o*Nh)+Math.max(0,e-1)*2*o*Nh}function yN(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*Nh,i:1}),s+=t+n+3*o*Nh;return r}function yL(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function I5(e){if(Math.cos(e)<-.9)return!1;const t=gL+yL(e,q5,_5)+Ge.elan,n=c.birdX+Math.cos(e)*t,o=c.birdY+Math.sin(e)*t,r=er+q5/2,s=er+_5/2;return n>r&&n<c.width-r&&o>s&&o<c.height-s}function bN(e,t=Math.random){const{tn:n,peur:o}=c;if(!n)return;const r=o.nees++,s=Math.atan2(c.birdY-n.y,c.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ge.eventail*uL;let l=a;if(!I5(l)){const u=i<0?-1:1;for(let d=1;d<=12;d++){const f=a+(d%2?1:-1)*Math.ceil(d/2)*.35*u;if(Math.cos(f-s)>-.35&&I5(f)){l=f;break}}}o.bulles.push({age:0,k:r,x:c.birdX,y:c.birdY,p:e,a:l,loin:.75+.5*t(),penche:(t()-.5)*2})}function xN(e=Math.random){const{peur:t}=c;t.effroi+=(dL()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Mp();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/mN(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ge.maxi&&bN(n,e))):(t.crie=!1,t.charge=0,c.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ge.duree)}}function vN(e,t,n,o){const r=Eo(e.age/Ge.duree),s=1+Ge.grossit*e.p,i=Ge.corps*s,a=t*s+2*pL,l=i+2*mL,u=1-Math.pow(1-r,3),d=$5(e.age/5),f=gL+yL(e.a,a,l)*d+Ge.elan*e.loin*u;return{x:Eo(e.x+Math.cos(e.a)*f,er+a/2,n-er-a/2),y:Eo(e.y+Math.sin(e.a)*f,er+l/2,o-er-l/2),l:a,h:l,corps:i,echelle:d*(1+Ge.rebond*Math.sin(Math.PI*Eo(e.age/11))),rot:e.penche*Ge.penche*uL*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-$5((r-.6)/.4))}}function MN(e){return e<=0?0:e<.34?1:e<.67?2:3}function bL(e,t,n,o){const r=Ge.corps+2*mL,s=t-18-r<er,i=e+12+n>o-er;return{x:Eo(i?e-12-n/2:e+12+n/2,er+n/2,o-er-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const wN=pL;function AN(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),l=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Eo(r-l-5,0,7);if(u<1.5)return null;const d=a?Eo(s*l,-e/2+8,e/2-8):s*l,f=a?i*l:Eo(i*l,-t/2+6,t/2-6);return{bx:d,by:f,ex:a?3.5:0,ey:a?0:3,px:d+s*u,py:f+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function E0(e,t=0,n=1){return e<t?t:e>n?n:e}function $m(e){const t=E0(e);return t*t*(3-2*t)}function kN(){return c.injecting||c.dlLock?0:Mp(Bt.portee)}function CN(e){return Bt.videLoin*Math.pow(Bt.videPres/Bt.videLoin,E0(e))}function LN(e){return Bt.cadLoin*Math.pow(Bt.cadPres/Bt.cadLoin,E0(e))}function EN(e,t){const{tn:n,avale:o}=c;if(!n)return;const r=Math.hypot(c.birdX-n.x,c.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Gt()*1.5,r-ab),a0:Math.atan2(c.birdY-n.y,c.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function SN(){return Math.floor(Bt.plafond*c.avale.entree)}function PN(e=!1,t=Math.random){const{avale:n}=c;c.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=kN();o>0&&n.entree===0&&(n.entree=c.souffle);const r=SN(),s=o>0&&c.souffle>0&&n.perdu<r;if(s){const a=Math.floor(c.souffle),l=Math.max(c.souffle-n.entree/CN(o),a-(r-n.perdu));c.souffle=Math.max(0,l);const u=a-Math.floor(c.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Bt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/LN(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!c.tn?n.dette=0:n.chiffres.length<Bt.maxi&&(n.charge=Math.max(0,n.charge-1),EN(o,t))),n.chiffres.length===0)return;const{tn:i}=c;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Bt.chute)}function TN(e){const t=E0(e.age/Bt.chute),n=Gt()*tn.dessin*.7,o=Bt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Bt.tours*2*Math.PI*Math.pow(r,1.2),a=$m(e.age/5)*(1+.3*Math.sin(Math.PI*E0(e.age/11)));let l=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const d=l-c.birdX,f=u-c.birdY,h=Math.hypot(d,f),p=ab+6;if(h<p){const m=p/Math.max(.001,h);l=c.birdX+d*m,u=c.birdY+f*m}return{x:l,y:u,corps:Bt.corps*(1+Bt.grossit*e.q),echelle:a*(1-.85*$m((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-$m((t-.82)/.18)}}function xL(e){return`−${e}`}function DN(e){const{avale:t}=c;if(c.apercu||!c.tn||t.perdu<=0)return null;const o=c.birdY-18-e<3?c.birdY+18+e+12:c.birdY+20;return{x:c.birdX,y:Math.min(c.height-Bt.corps,o),texte:xL(t.perdu)}}function Tx(e,t=0,n=1){return e<t?t:e>n?n:e}function vL(){return Gt()*tn.dessin*1.3}function BN(){const{tn:e}=c;if(!e||c.tnPhase!=="active"||c.apercu)return 0;const t=Math.hypot(e.x-c.birdX,e.y-c.birdY),n=vL()+$n.plein,o=Math.max(n+1,$n.portee*Gt());return Math.pow(Tx(1-(t-n)/(o-n)),$n.monte)*e.fade}function RN(e){const t=c.happe;t.age++;const n=BN(),o=n>t.e,r=o?$n.tension:$n.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-$n.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Tx(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const FN=-3;function $N(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,l=-n,u=t,d=Math.max(0,o);return([f,h],p=1)=>{const m=f-FN,g=h,y=Math.hypot(m,g)||.001,v=p*Math.pow(Math.max(0,(m*t+g*n)/y),$n.partie)*Math.min(1,y/8);let M=o*$n.longueur*v;if(M>0){const A=Math.max(0,r-s-$n.marge-(f*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*l+g*u)*$n.pince*d*v*(.4+.6*Tx(M/10));return w-=$n.courbe*M*M/28,a||(w+=$n.onde*d*v*2.2*Math.sin(M*.45-i*.32)),[f+t*M+l*w,h+n*M+u*w]}}function qN(e,t){const{tn:n}=c,o=c.happe;if(!n||c.apercu||Math.abs(o.e)<.002)return null;const r=n.x-c.birdX,s=n.y-c.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),l=Math.sin(-e);return $N({ux:(r*a-s*l)/i,uy:(r*l+s*a)/i,e:o.e,d:i,bord:vL(),age:o.age,reduit:t})}const _N=9;function IN(){c.serieAge=0,AF()}function UN(){c.smoke.push({x:c.birdX-_N,y:c.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function ON(){const e=c.serieAge;e<0||(e%im.ecart===0&&UN(),c.serieAge=e+1>(im.bouffees-1)*im.ecart?-1:e+1)}function QN(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function NN(e){const t=(e%Zt.cadence+Zt.cadence)%Zt.cadence/Zt.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function jN(e){return 1+Zt.ampleur*NN(e)}const U5=8;function GN(e){const t=[];for(const n of[0,Zt.anneau*Zt.second]){const o=(e-n)/Zt.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:U5+(Zt.rayon-U5)*r,encre:Zt.encre*(1-QN(o)),trait:Zt.trait*(1-.6*o)})}return t}const zN=Math.ceil(Zt.anneau*(1+Zt.second));function ML(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const O5=8;function VN(e){const t=e/In.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:O5+(In.rayon-O5)*n,encre:In.encre*(1-ML(t)),trait:In.trait*(1-.6*t)}}function JN(e){return e<0||e>=In.rentre?null:ML(e/In.rentre)}function WN(e){return e>=In.yeuxApres&&e<In.yeuxApres+In.yeux}const HN=Math.max(In.anneau,zN,In.rentre,In.yeuxApres+In.yeux);function qm(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function wL(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:l,taille:u,encre:d,fondu:f}=uh;if(e<t){const g=qm(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:l*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*qm(h),a:d*(h<f?1:1-qm((h-f)/(1-f)))}}function YN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function XN(){if(YN())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-c.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;c.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const ac=[];function KN(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function AL(){const e=c.coeursPerdus;for(;ac.length>e.length;)ac.shift()?.remove();for(;ac.length<e.length;)ac.push(KN());e.forEach((t,n)=>{const o=wL(t.age),r=ac[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function ZN(){if(c.coeursPerdus.length){const e=c.currentSpeed*c.slowMul*c.tnScroll;for(const t of c.coeursPerdus)t.age++,t.age>uh.elan&&(t.glisse+=uh.derive*e);c.coeursPerdus=c.coeursPerdus.filter(t=>wL(t.age)!==null)}(ac.length||c.coeursPerdus.length)&&AL()}function Dx(){c.coeursPerdus=[],AL(),fB()}const ej=8;function kL(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),l=h=>a[h]===-1&&(e[h*4+3]??0)>ej,u=[],d=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,v=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let C=Math.max(0,Math.floor(m-b));C<=Math.min(t-1,Math.ceil(m+b));C++){const E=A*t+C;(C-m)**2+(A-g)**2>w||!l(E)||(a[E]=y,v.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),C=g-Math.floor(w/2);for(let E=Math.max(0,C);E<Math.min(n,C+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const T=E*t+L;l(T)&&(a[T]=y,v.push(T))}}u.push(v),d.push(M)}const f=u.map((h,p)=>{let m=0,g=0,y=1/0,v=1/0,M=-1/0,b=-1/0;for(const L of h){const T=L%t,S=Math.floor(L/t);m+=T,g+=S,T<y&&(y=T),S<v&&(v=S),T>M&&(M=T),S>b&&(b=S)}const w=h.length||1,A=m/w+.5,C=g/w+.5;let E=0;for(const L of h){const T=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-C);T>E&&(E=T)}return{pixels:h,cx:A,cy:C,rayon:E+.5,x0:y,y0:v,x1:M,y1:b,long:d[p]??!1}});return{proprio:a,morceaux:f}}function tj(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const nj=2;function CL(e,t=1024){const n=nj,o=Math.max(t,...e.map(l=>l.x1-l.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const l of e){const u=l.x1-l.x0+1,d=l.y1-l.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,d)}return{places:r,l:o,h:i+a+n}}function oj(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const l=o.places[a];if(!l)return;const u=r?.(a);for(const d of i.pixels){const f=((l.y+Math.floor(d/t)-i.y0)*o.l+(l.x+d%t-i.x0))*4,h=d*4;s[f]=u?u[0]:e[h]??0,s[f+1]=u?u[1]:e[h+1]??0,s[f+2]=u?u[2]:e[h+2]??0,s[f+3]=e[h+3]??0}}),s}function Lg(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(oj(e,t,n,o,r)),i.putImageData(a,0,0),s}function LL(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const l=a.createImageData(s,i),u=d=>((Math.floor(d/t)-o.haut)*s+(d%t-o.gauche))*4;for(const d of n){const f=u(d),h=d*4;l.data[f]=e[h]??0,l.data[f+1]=e[h+1]??0,l.data[f+2]=e[h+2]??0,l.data[f+3]=e[h+3]??0}return a.putImageData(l,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(d){for(const f of d.pixels)l.data[u(f)+3]=0;a.putImageData(l,0,0,d.x0-o.gauche,d.y0-o.haut,d.x1-d.x0+1,d.y1-d.y0+1)}}}const _f=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function rj(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Qe.lancer*(1-Math.exp(-r/Qe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),l=2*Math.PI*e.rythme*r+e.phase,u=_f(1-o/Qe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(l)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(_f(o/.14),_f((1-o)/.45))}}function EL(e){return e*Qe.ecart}function sj(e){return EL(Math.max(0,e-1))+Qe.effrite+Qe.vie[1]}const ij={cote:40,haut:220,bas:20};function _m(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const jh=new Set;function aj(){for(const e of jh)e.boucle.stop(),e.cv.remove();jh.clear()}function cj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function SL(e,t,n){if(cj())return!1;const o=jk(e,ij);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:l,ys:u}=o,d=[];for(let S=0;S<l.length;S++)d.push(u[S]*i+l[S]);const{morceaux:f}=kL(a,i,o.ch,d,{forme:"rond",petite:Qe.petite*s,grande:Qe.grande*s},Math.random),h=LL(a,i,d,o);if(!h||!f.length)return!1;const p=CL(f),m=Lg(a,i,f,p);if(!m)return!1;const g=[];f.forEach((S,P)=>{const F=S.cx/s,B=S.cy/s,$=tj(S.cy,o.lignes),_=o.lignes[$],R=_?(_.haut+_.bas)/2/s:B,J=(o.gauche+o.droite)/2/s,q=Math.atan2(B-R,F-J)+(Math.random()-.5)*.8,Y=Qe.eclat[0]+Math.random()*(Qe.eclat[1]-Qe.eclat[0]),Q=Math.max(1.2,2*S.rayon/s),W=_f((Q-Qe.petite)/Math.max(.5,Qe.grande-Qe.petite));g.push({b:{x:F,y:B,d:Q,depart:EL($)+Math.random()*Qe.effrite,vie:Qe.vie[0]+Math.random()*(Qe.vie[1]-Qe.vie[0]),ex:Math.cos(q)*Y,ey:Math.sin(q)*Y,vitesse:Qe.montee*(.7+.6*W)*(.85+.3*Math.random()),balance:Qe.balance*(.5+.5*W)*(.7+.6*Math.random()),rythme:Qe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,v=dn(_m("--muted"),Qe.cerne.gris),M=dn(_m("--bad"),Qe.cerne.faux),b=_m("--surface"),w=dn(b,Qe.reflet),A=dn(b,0),C=sj(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:P,place:F,faux:B}of g){const $=rj(S,E);if(!$)continue;const _=S.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const Y=P.x1-P.x0+1,Q=P.y1-P.y0+1,W=Y/s*$.s,se=Q/s*$.s;r.drawImage(m,F.x,F.y,Y,Q,$.x+(P.x0/s-S.x)*$.s,$.y+(P.y0/s-S.y)*$.s,W,se)}if(y(P)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const R=$.x-.36*_,J=$.y-.4*_,q=r.createRadialGradient(R,J,0,R,J,_*.6);q.addColorStop(0,w),q.addColorStop(.6,w),q.addColorStop(1,A),r.fillStyle=q,r.beginPath(),r.arc($.x,$.y,_,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:v,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,_-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=mi({step(){E+=1e3/jo;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<C?!0:(T.boucle.stop(),T.cv.remove(),jh.delete(T),!1)},draw:L}),Gk(o,n),L(),jh.add(T),T.boucle.start(),!0}let Me=null,PL=null,wp=0,Ls=0,Ap=!1,Gh=1,Eg=[],If=0;const TL=560,DL=320,lj=TL+DL,BL=1e3;function S0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function uj(e,t){_L(),wp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();PL=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Yc(t),s.style.setProperty("--mult-l",`${hj(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),ch.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;S0(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const l=D("tawFerveur");l&&(l.style.visibility="hidden",l.classList.add("cedee"))}function dj(){return Me}function RL(e,t){Me&&(Me.classList.add("en-paire"),S0(Me,e,t))}function fj(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&RL(t.left+t.width/2,t.top)}function hj(e){return Math.max(Yc(Math.max(1,e)).length,...A8.map(t=>Yc(t).length))}function pj(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,S0(Me,n.left+n.width/2,n.top)}function mj(){return PL}function gj(){Me?.classList.add("withmult")}function FL(e){if(Ap){Gh=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Yc(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!kp()&&(n.offsetWidth,n.classList.add("saut"))}const $L=840;function kp(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yj(e){Bx(),Me&&(Ap=!0,Eg=[setTimeout(()=>Rx(e,!0),ch.descente+ch.lecture)])}function Bx(){for(const e of Eg)clearTimeout(e);Eg=[],Ap=!1,Gh=1}function bj(e){qL(e),Bx();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Rx(e),!0)}function Rx(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++If,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==If)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Ap=!1;const d=Gh;Gh=1,d>1&&FL(d)};if(kp()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const l=performance.now(),u=()=>{if(Me!==n||r!==If)return;const d=Math.min(1,(performance.now()-l)/$L),f=1-Math.pow(1-d,3);o.textContent=String(Math.round(s+(e-s)*f)),d<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function xj(){Me?.classList.add("acquis")}function qL(e){wp=Math.max(0,Math.floor(e))}const vj=620;function Mj(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=vA(wp,e),r=parseInt(n.textContent??"",10)||0;if(Ls&&cancelAnimationFrame(Ls),Ls=0,kp()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),Q5(n,{nombre:5,retard:80,teinte:"faux"}),Q5(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/vj),l=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*l)),Ls=a<1?requestAnimationFrame(i):0};Ls=requestAnimationFrame(i)}function wj(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Pn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function Q5(e,t={}){if(kp())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Pn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const l=Pn.min+Math.pow(Math.random(),1.6)*(Pn.max-Pn.min),u=900+Math.random()*600,d=n.left+Math.random()*n.width,f=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(f-r,d-o)+(Math.random()-.5)*.8,p=Pn.eclatMin+Math.random()*(Pn.eclatMax-Pn.eclatMin);a.style.left=`${d}px`,a.style.top=`${f}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${l.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Pn.monteeMin+Math.random()*(Pn.monteeMax-Pn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Pn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Pn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Pn.etalement+50)}}function Aj(){if(!Me)return;const e=Me;Me=null,SL(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},BL)}function _L(){Ls&&cancelAnimationFrame(Ls),Ls=0,Bx(),If++,wp=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function kj(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,S0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,S0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},DL)},TL)}const ot={setMult:FL,start:uj,toEl:pj,origine:mj,showMult:gj,porterFerveur:yj,valider:bj,fondre:Rx,miser:qL,entamer:Mj,acquire:xj,setValue:wj,bloc:dj,placer:RL,suivre:fj,evaporate:Aj,kill:_L,home:kj};function IL(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function N5(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const UL=e=>Math.min(5,Math.max(1,e));function OL(e){return nd(Math.round(UL(e.p)))}function QL(e){return e.mode==="ressort"?e.cible:OL(e)}function Cj(e,t,n){e.v=t,e.cible=nd(Math.round(UL(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function Lj(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Cp(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const j5=4;function Ej(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/j5;for(let i=0;i<j5;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Cp(e,e.cible),!1):!0}function Sj(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const Pj=1/60;let Ue=IL(),Sg=null,qu=!1,P0=!1,Pg=1,Lp=0,Tg=[],NL=()=>{},vc=null,Im=0,G5=0,Wa=1,fs=[],tr=0;function Fx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const $x=()=>Lp*Ke.repere,_u=()=>Ke.ecart;function Tj(e){te(e),Tg=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Tg.push({el:n,u:t})}}function Dj(){const e=D("tiLuCorps");e&&!Fx()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(Ke.vibre)}catch{}}function jL(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Bu(e)),n&&(n.textContent=Yc(f0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Bu(e)}, mise ${Yc(f0(e))}`)}function T0(){const e=$x();for(const n of Tg){const o=Sj(n.u,Ue.p,Ke.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/Ke.fondu),i=e-o.y*_u();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=OL(Ue);t!==Pg&&(Pg=t,jL(t),Dj(),NL(t))}function Uf(){Sg??=mi({step:()=>Ej(Ue,Pj,Ke.raideur,Ke.amorti),draw:T0}),Sg.start()}function Dg(e){if(Cj(Ue,e,Ke.elan),Fx()){Cp(Ue,Ue.cible),T0();return}Uf()}function Bj(e,t){const n=e-t.getBoundingClientRect().top,o=Ke.rayon,r=Math.max(-1,Math.min(1,($x()-n)/(o*_u())));return nd(Math.round(Math.min(5,Math.max(1,Ue.p+o*Math.asin(r)))))}function Rj(e){e.addEventListener("pointerdown",n=>{if(!(!qu||P0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}vc=n.pointerId,Ue.mode="tire",Ue.v=0,Wa=Ue.p,Im=G5=n.clientY,fs=[{t:n.timeStamp,y:n.clientY}],Uf()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==vc||Ue.mode!=="tire")return;const o=n.clientY-Im;for(Im=n.clientY,Wa+=o*Ke.sensibilite/_u(),Ue.p=N5(Wa,Ke.elastique),fs.push({t:n.timeStamp,y:n.clientY});fs.length>2&&n.timeStamp-(fs[0]?.t??0)>100;)fs.shift()});const t=n=>{if(n.pointerId!==vc||(vc=null,Ue.mode!=="tire"))return;if(Math.abs(n.clientY-G5)<4){Lj(Ue,Bj(n.clientY,e)),Fx()?(Cp(Ue,Ue.cible),T0()):Uf();return}const o=fs[0],r=fs[fs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Dg(s*Ke.sensibilite/_u())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{qu&&(Lp=e.clientHeight,GL(),T0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!qu||P0)return;Ue.mode!=="tire"&&(Wa=Ue.p),Ue.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Wa-=o*Ke.molette/_u(),Ue.p=N5(Wa,Ke.elastique),Uf(),tr&&clearTimeout(tr),tr=setTimeout(()=>{tr=0,Dg(0)},130)},{passive:!1})}let z5=!1;function GL(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${Ke.largeur}px`),t("--repere",`${$x()}px`),t("--lu-echelle",String(Ke.badge)),t("--cran-echelle",String(Ke.cranEchelle)),t("--cran-ms",`${Ke.cranMs}ms`),t("--jouer-d",`${Ke.bouton}px`),t("--jouer-y",`${Lp*Ke.boutonHaut}px`),t("--jouer-bord",`${Ke.boutonBord}px`)}function Fj(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(z5||(z5=!0,Rj(t)),NL=e,Lp=t.clientHeight,GL(),Tj(n),Ue=IL(1),Pg=1,P0=!1,qu=!0,jL(1),T0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function $j(){tr&&(clearTimeout(tr),tr=0),Ue.mode==="tire"&&Dg(0),P0=!0,vc=null;const e=QL(Ue);return D("tiRoulette")?.classList.add("valide"),e}function qj(){return QL(Ue)}function _j(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function zL(){qu=!1,P0=!1,vc=null,tr&&clearTimeout(tr),tr=0,Sg?.stop(),Cp(Ue,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=On.vitrail,Re=rT,ci=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),yo=(e,[t,n])=>ci((e-t)/(n-t)),Bo=e=>{const t=ci(e);return t*t*(3-2*t)},zh=e=>{const t=ci(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Bg=e=>1-(1-ci(e))**3;function Um(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function Ij(e,t,n){const o=a=>[1,3,5].map(l=>parseInt(a.slice(l,l+2),16)),r=o(e),s=o(t),i=ci(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const ji=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function Uj(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,l]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-l*s,t+a*s+l*r);return i}const V5=(1+Math.sqrt(5))/2,Oj=(()=>{const e=[];for(const t of[-1,1])for(const n of[-V5,V5])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Ws=e=>Oj[e],qx=(()=>{const e=(r,s)=>{const i=Ws(r),a=Ws(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function VL(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const cc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Mo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Tr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Vh=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],JL=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Iu=e=>Tr(e,1/(Math.hypot(...e)||1));function J5(e,t,n,o){const r=cc(e,t),s=Math.cos(o),i=Math.sin(o);return Mo(t,Mo(Mo(Tr(r,s),Tr(JL(n,r),i)),Tr(n,Vh(n,r)*(1-s))))}function Rg(e,t){const[n,o,r]=qx[e],s=[Ws(n),Ws(o),Ws(r)].map(l=>VL(l,t.a)),i=Iu(Mo(Mo(s[0],s[1]),s[2])),a=l=>[t.cx+l[0]*t.r*t.sx,t.cy+l[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function Qj(e,t,n,o,r,s){const i=Re.petale,[a,l,u]=qx[e],[d,f,h]=[Ws(a),Ws(l),Ws(u)].map(q=>VL(q,t.a)),p=(q,Y)=>{const Q=Tr(Mo(q,Y),.5);return Tr(Q,1+(1/Math.hypot(...Q)-1)*n)},m=p(d,f),g=p(f,h),y=p(h,d),v=q=>[t.cx+q[0]*t.r*t.sx,t.cy+q[1]*t.r*t.sy],M=(q,Y,Q)=>{const W=Iu(JL(cc(Y,q),cc(Q,q)));return Vh(W,Mo(Mo(q,Y),Q))<0?Tr(W,-1):W},b=Math.floor(ji(e+.5)*3)%3,[w,A,C]=b===0?[d,f,h]:b===1?[f,h,d]:[h,d,f],E=Iu(cc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*ji(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*ji(e+.8)));let T=i.angle*o+L;Math.hypot(...J5(C,w,E,.1))<Math.hypot(...C)&&(T=-T);const S=q=>{const Y=cc(q,w),Q=cc(Y,Tr(E,Vh(Y,E)));return J5(Mo(q,Tr(Q,i.pointe*s+i.effile*o)),w,E,T)},[P,F,B,$,_,R]=[d,f,h,m,g,y].map(S),J=(q,Y,Q)=>({pts:[v(q),v(Y),v(Q)],n:M(q,Y,Q)});return{faces:[J(P,$,R),J($,F,_),J(R,_,B),J($,_,R)],bord:[P,$,F,_,B,R].map(v),bord0:[d,m,f,g,h,y].map(v),n:Iu(Mo(Mo(d,f),h))}}function WL(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],l=Math.hypot(i,a)||1,u=[i/l,a/l];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function W5(e){return 1-(1-Bo(yo(Math.min(e,le.monte[1]),le.monte)))**1.65}function _l(e,t){const n=W5(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*zh(yo(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*W5(r)}}function H5(e,t){if(t<0||t>=le.casse)return null;const n=_l(e,t);return{x:n.cx,y:n.cy,r:n.r}}function Y5(e,t){const n=_l(e,t);return[n.cx,n.cy]}const Ep=e=>e-le.pose[0];function Fg(e){const t=Ep(e);if(t<=0)return 0;const n=e-(le.casse-2*Re.souffle.periode);return Bo(t/Re.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Re.souffle.periode))}function Nj(e,t){const n=Ep(t),o=n<=0?0:Bo(n/Re.murmure.entree);let r=0,s=0,i=0;for(const a of Re.murmure.vagues){const l=a.tour*n+a.ph,u=Iu([Math.cos(l),.7*Math.sin(l),.6*Math.sin(l*.7+1)]),d=Vh(e,u),f=a.nombre*d-a.allure*n;r+=a.amp*Math.sin(f);const h=Re.murmure.serre*(a.amp/.08)*Math.cos(f);s+=h*(u[0]-d*e[0]),i+=h*(u[1]-d*e[1])}return[r*o,s*o,i*o]}function jj(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function Gj(e,t){const n=lh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function zj(e,t){const n=le.escortes,[o,r]=e.p0,s=Gj(n,t),i={..._l(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=l=>{const u=Rg(l,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return qx.map((l,u)=>u).sort((l,u)=>a(l)-a(u)).map((l,u)=>({f:l,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function HL(e,t,n,o){const r=Ep(o),s=Bo((o-t.arrivee)/12),i=.42+.58*zh(yo(o,le.ferme)),a=Bg((o-t.arrivee)/Re.nait),l=(Re.petale.min+(1-Re.petale.min)*Fg(o))*s,u=Qj(t.f,n,s,l,r,s),d=u.bord0.reduce((y,v)=>[y[0]+v[0]/6,y[1]+v[1]/6],[0,0]),[f,h,p]=Nj(u.n,o),m=1+(Re.souffle.ampl*Fg(o)+f)*s,g=y=>[n.cx+(d[0]-n.cx)*m+(y[0]-d[0])*Re.retrait*i*a+h*s*n.r*n.sx,n.cy+(d[1]-n.cy)*m+(y[1]-d[1])*Re.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Bo(r/Re.chaos.entree)*s;u.faces.forEach((v,M)=>{const b=v.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*ji(w))+6.28*ji(w+.3))+.4*Math.sin(r*(.11+.05*ji(w+.7))+6.28*ji(w+.9)),C=Math.max(0,A-Re.chaos.seuil)/(1-Re.chaos.seuil)*y*Re.chaos.ecart,E=[(v.pts[0][0]+v.pts[1][0]+v.pts[2][0])/3,(v.pts[0][1]+v.pts[1][1]+v.pts[2][1])/3];let L=E[0]-d[0],T=E[1]-d[1];(M===3||Math.hypot(L,T)<.5)&&(L=d[0]-n.cx,T=d[1]-n.cy);const S=Math.hypot(L,T)||1,P=L/S*C,F=T/S*C;(b?e.dos:e.devant).push({pts:v.pts.flatMap(B=>{const $=g(B);return[$[0]+P,$[1]+F]}),col:t.col,a:ci(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function Vj(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=_l(t,n);for(const s of e.escortes)n>=s.arrivee&&HL(o,s,r,n);return o}function Jj(e,t,n){const o=le.casse-1,r=_l(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=HL(null,i,r,o),l=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=l[0]-s[0],d=l[1]-s[1],f=Math.hypot(u,d)||1,h=.8+2.2*Math.exp(-f/16),p=Math.hypot(l[0]-r.cx,l[1]-r.cy)||1;return{x:l[0],y:l[1],vx:u/f*h+(l[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,d/f*h+(l[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-l[0],m[1]-l[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function Wj(e){const t=Re.feuille;e.t++;const n=Bo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Re.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function YL(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function Hj(e,t){const n=Re.rond;e.touche&&(e.x-=e.vent*Bo(e.t/45));const o=YL(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],C=o[(w+1)%r];o.push([(A[0]+C[0])/2,(A[1]+C[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,l=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=l*s,e.y+=u*s;const d=e.vx*l+e.vy*u;let f=0;d<0&&(f=-d,e.vx+=f*l,e.vy+=f*u);const h=-u,p=l,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*f);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,v=i[1]-e.y,M=f*l+g*h,b=f*u+g*p;e.spin+=n.rotation*n.spin*(y*b-v*M),e.bascule+=n.rotation*n.bascule*f*(e.vflip<0?-1:1)}function Yj(e,t,n,o){const r=Ep(n);if(n>=le.casse||r<=10)return;const s=Re.miette,i=n-(le.casse-2*Re.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Re.souffle.periode===Re.souffle.periode/2&&(a+=s.auSouffle),!a)return;const l=_l(t,n),u=1+Re.souffle.ampl*Fg(n),d=e.escortes.filter(f=>n>=f.arrivee&&Rg(f.f,l).n[2]>.2);for(let f=0;f<a&&d.length;f++){const h=d[Math.floor(o()*d.length)],p=Rg(h.f,l).pts[Math.floor(o()*3)],m=p[0]-l.cx,g=p[1]-l.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:l.cx+m*u,y:l.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function Xj(e,t,n,o,r){Number.isFinite(o)&&Yj(e,n,o,r),o===le.casse&&e.escortes.length&&Jj(e,n,r);for(const i of e.feuilles)Wj(i),e.rond&&Hj(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Re.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function Kj(e,t){const n=[];for(const o of e.feuilles){const r=YL(o).flat(),s=Ij(o.teinte,o.col,Bo(o.t/20));n.push({pts:r,col:s,a:ci((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:Uj(o.x,o.y,o.s,o.rot),col:o.col,a:ci((t.hauteur-6-o.y)/40)});return n}function Zj(e,t,n,o){const r=WL(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=Y5(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*yo(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*yo(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const v=zh(yo(t,le.elan));s.th=n.th+Um(n.th,r.thTouche)*v,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*v-b*6*v,w[1]-b*4*v+M*6*v];let C=A;if(t>=le.touche[0]){const E=Bg(yo(t+1,le.touche));C=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Bo(yo(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),l=Math.atan2(o.cx-i[0],o.cy-i[1]),u=Y5(r,le.casse),d=le.lance[1]-le.casse,f=le.casse+d,h=[u[0],u[1]+Re.pese/2*d*d],p=v=>r.thTouche+Um(r.thTouche,Math.PI/2)*(1-.88**v),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<f){const v=t-le.casse;m.cx=u[0],m.cy=u[1]+Re.pese/2*v*v,m.th=p(v),m.sx=1,m.sy=1}else{const v=t-f,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*v)*Math.exp(-v/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-v/14);let E=l+C*((A-l)*Math.cos(.24*v)+.22*Math.sin(.24*v));const L=zh(yo(t,le.raccord));E+=(l-E)*L;const T=a+w*(1-L);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const S=Math.PI/2-E;m.th=S+Um(S,p(d))*.65**v;const P=w*(1-L)/b;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<le.lance[1]){const v=Bg(yo(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*v,r.touche[1]+(i[1]-r.touche[1])*v],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Bo(yo(t,le.enroule)),g.ondule=t>=f?0:1.2;g.ext=1,m.q=g;const y=t>=f?t-f:-1;return m.peur=y<0?1:1-Bo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const D0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),nt=(e,t,n)=>e+(t-e)*n,dt=e=>{const t=D0(e);return t*t*(3-2*t)},vt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Mc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(dt(e/n),dt((t-e)/n)),X5=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,eG=e=>Math.min(X5((e%197+197)%197),X5((e%431+431)%431-14)),Sp=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function XL(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function KL(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function K5(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Kl=3,Zl=20,Jh=3.5,tG=On.debut,nG=On.arrivee,Xr=On.vitrail.debut,B0=Xr+On.vitrail.duree,oG=128,ZL=e=>e>=B0?e-(B0-oG):e,_x=e=>e>=Xr&&e<B0;function Pp(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function vo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Jh,ext:1,extTours:1,ondule:0,ph:0,...t}}function bs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function R0(e,t){if(_x(t))return Zj(e,t-Xr,R0(e,Xr-1),R0(e,B0));const n=ZL(t),o=Pp(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const d=n-128,f=.5*Math.exp(-d/24)*Math.cos(.17*d),h=vt(d,0,10);return bs(o,s,f,nt(24,i,dt(d/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=vo(s,{tours:2.5,R:2.6-.5*vt(d,0,12)}),o.peur=.3*(1-dt(d/30)),o.reg=Sp(-Math.sin(f)*3+1,.6),o}if(n<200){const d=n-180,f=Mc(d,20,6);return bs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-dt(d/10)),i),o.sx=1+.04*f,o.sy=1+.03*f,o.q=vo(s,{tours:2.5,R:2.6}),o.reg=d<6?[.97,.25]:[0,0],o.rieur=d>=7&&d<18?1:0,o}if(n<214){const d=n-200,f=dt(d/14);return bs(o,s,.05*Math.sin(d*1.3)*f,i+3*f),o.q=vo(s,{tours:nt(2.5,.6,f),R:2.6+2.2*f,ondule:.8*f}),o.peur=d<5?0:.85*dt((d-5)/4),o.reg=d<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],l=i+3+31;if(n<228){const d=n-214;o.cx=a[0]+1.5*Math.sin(d*.6),o.cy=a[1]+.5*.32*d*d,o.th=Math.PI/2+.15*Math.sin(d*.7),o.peur=.9,o.reg=[0,-1];const f=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[f[0]+6*Math.sin(d*.9),f[1]-22+3*Math.cos(d*1.3)],p=dt((d-9)/5);return o.q={...vo([nt(h[0],s[0],p),nt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const d=n-228;let f;if(d<5)f=l+8*Math.sin(Math.PI/2*(d/5));else{const p=d-5;f=l-4+12*Math.exp(-p/9)*Math.cos(.33*p)}bs(o,s,.1*Math.sin(d*.2)*Math.exp(-d/20),f);const h=d>=5?Math.max(0,Math.cos(.33*(d-5)))*Math.exp(-(d-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=vo(s,{tours:1.5,extTours:dt(d/6),R:2.4}),o.peur=nt(.9,.2,dt(d/22)),o.reg=[0,-1],o.oG=1-.95*vt(d,26,33),o.oD=1-.95*vt(d,29,36),o}if(n<266+Kl*Zl){const d=n-266,f=Math.floor(d/Zl),h=d%Zl/Zl,p=f%2?1:-1,m=l-4,g=(m-i)/Kl,y=(Jh-1.5)/Kl,v=dt(h/.6),M=m-g*(f+v);bs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=vt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=vo(s,{tours:1.5+y*(f+v),R:nt(2.4,2.1,(f+v)/Kl)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Kl*Zl);return bs(o,s,0,i),o.sx=1+.04*vt(u,0,6)-.05*vt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*vt(u,1,14),o.q=vo(s),o.reg=[0,0],o}function rG(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=K5(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:tG,v:0,pose:Pp(),fumee:[],rnd:o,vitrail:jj(),chemin:null,rndVerre:K5(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=wc(r),r}function sG(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<On.suitGeste?e.geste:e.geo.centre}function iG(e){let t=0;for(const n of e.inclins)t+=n.a*Mc(e.v-n.v0,n.d,10);return t}function e9(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function aG(e){const t=Pp(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=eG(n),t.reg=e.regard,e.reduit)return bs(t,r,0,o.tige),t.q=vo(r,{tours:Jh}),t.rieur=e.content||e.reactions.some(g=>cG(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=iG(e),l=o.tige,u=2.1,d=Jh,f=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=vt(n-g.v0,0,16);i+=.04*g.cote*y,l+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const v=dt(y/6);l+=2.5*v,t.sx*=1+.06*v}else if(y<28){const v=(y-6)/22;l+=-12*Math.sin(Math.PI*v)+2.5*(1-dt(v*4)),t.sx*=1+.07*Math.sin(Math.PI*v)}else if(y<38){const v=vt(y,28,38);l+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v}y>=6&&y<46&&(t.rieur=1),f+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const v=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*v,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*D0(y/2)),l+=2*vt(y,0,8),t.peur=Math.max(t.peur,.75*D0(y/2)*(1-dt((y-4)/18))),u-=.3*vt(y,2,22);const v=Mc(y-22,66,14);a-=.26*v,t.oD=Math.min(t.oD,nt(1,.58,v));const M=y-26;M>=0&&M<50&&(t.doute=.55*Mc(M,50,8),t.douteY=2*dt(M/12))}else if(g.type==="penche"&&y<80){const v=Mc(y,76,16);a+=.22*v;const M=vt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(l-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(l-=16*Math.sin(Math.PI*(y-40)/28));const v=vt(y,34,42)+vt(y,68,76);l+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Mc(y-76,30,8),f+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const v=vt(y,0,26);l+=2*v,t.sy*=1-.04*v,t.oG=Math.min(t.oG,1-.35*v),t.oD=Math.min(t.oD,1-.35*v),a+=.12*(vt(y,34,52)+vt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=dt(e.decisif);if(m>0){i+=.18*m,l-=5*m,u=nt(u,1.8,m),d+=.8*m,t.sx=nt(t.sx,.965,m),t.sy=nt(t.sy,1.02,m),t.oG=nt(t.oG,.72,m),t.oD=nt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<e9(g.type))&&(t.rieur=1),bs(t,r,i,l,a),t.cx+=h,t.cy+=p,t.q=vo(r,{R:u,tours:d,ondule:f,ph:n*.25}),t}function cG(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function lG(e){const t=Pp(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=dt(n/8);return t.cx=nt(r.cx,i[0],a),t.cy=nt(r.cy,i[1],a),t.th=nt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=vo(s)),t.reg=Sp(o[0]-t.cx,o[1]-t.cy),t}if(n<On.retour){const a=[i[0]+28,i[1]+24],l=[o[0]-50,o[1]-30],u=dt((n-8)/48),d=XL(i,a,l,o,u),f=KL(i,a,l,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(f[1],f[0]);t.cx=d[0],t.cy=d[1],t.th=nt(nt(Math.PI/2,h,dt((n-8)/10)),0,dt((u-.75)/.25));const p=vt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-dt((n-10)/16);return s&&m>0&&(t.q=vo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function wc(e){if(e.mode==="arrivee"){const t=R0(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?lG(e):aG(e)}function Hs(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const $g=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function ta(e,t=.3){return(e.rnd()-.5)*2*t}function Of(e,t,n,o){Hs(e,[t.cx+ta(e,3),t.cy+12],n+ta(e),o+ta(e),{vie:20,r0:2.2,a:.32})}function Z5(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Hs(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function uG(e,t){if(e.t<Xr&&e.t%3===0){const o=$g(t);Hs(e,[o[0],o[1]+ta(e,1.5)],-.5,0)}if(_x(e.t))return;const n=ZL(e.t);n===150&&Hs(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Of(e,t,0,1.3),(n===328||n===332||n===336)&&Hs(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function dG(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Of(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Z5(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Of(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Of(e,t,.2,1),o===76&&Z5(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Hs(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function fG(e,t){const n=e.retourU;if(n>=9&&n<13&&Hs(e,$g(t),-1.3*Math.cos(t.th)+ta(e),-1.3*Math.sin(t.th)+ta(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=$g(t);Hs(e,[o[0],o[1]+ta(e,1.5)],-.6,0)}}function e4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Xr:1/0;if(t===0&&!e.vitrail.choisi){const n=R0(e.geo,Xr-1),o=R0(e.geo,B0);e.chemin=WL(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=zj(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||Xj(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function hG(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<e9(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=sG(e),o=e.pose,r=n==="joueur"?[0,0]:Sp(n[0]-o.cx,n[1]-o.cy);e.regard=[nt(e.regard[0],r[0],.3),nt(e.regard[1],r[1],.3)]}function pG(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Xr;if(t<On.vitrail.ferme[1])return null;const n=H5(e.chemin,t);if(!n)return null;const o=H5(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function mG(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&e4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=nG?(e.mode="vie",e.regard=[0,0],e.pose=wc(e)):(e.pose=wc(e),uG(e,e.pose)),e4(e)):e.mode==="vie"?(hG(e),e.pose=wc(e),dG(e,e.pose)):(e.retourU++,e.retourU>=On.retour&&(e.mode="fini"),e.pose=wc(e),e.mode==="retour"&&fG(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,t9(e)):e.attente--))}function t9(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=wc(e)}function gG(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function n9(e,t){e.geste=t,e.gesteDepuis=e.v}function yG(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-On.retour-1;o<0?t9(e):e.attente=o}function bG(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=_e,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=_e,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=_e,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function xG(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,Y1(e,t.queue),e.fill(),bG(e,t),e.restore()}function vG(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,l=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*l*.45,i[1]-s*l*.45],d=o.libre?[a[0],a[1]+l*.3]:[a[0],a[1]+l*.45],f=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=XL(i,u,d,a,b),A=KL(i,u,d,a,Math.min(.999,Math.max(.001,b))),C=Sp(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);f.push({x:w[0]+C[0]*E,y:w[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;f.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*f.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=D0(1-(l-13)/60,.55,1),y=M=>f[M].helice?nt(1.3,2.4,D0((m-1-M)/10)):nt(3,2.4,M/h)*nt(1,g,Math.sin(Math.PI*M/h)),v=(M,b,w)=>{const A=f[M-1],C=f[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=f[M];b.helice&&b.devant||v(M,y(M),V)}if(p>h+1){const M=f[p-1].x+2;e.lineCap="butt";const b=`rgb(${hr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)f[w].devant&&v(w,y(w)+1,b);for(let w=h+1;w<p;w++)f[w].devant&&v(w,y(w),V)}}function MG(e,t){e.fillStyle=it;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function wG(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Om(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=_b(t.col),e.fill(),e.globalAlpha=1}}function AG(e,t){const n=t.pose;MG(e,t);const o=t.mode==="arrivee"&&_x(t.t)&&t.chemin?Vj(t.vitrail,t.chemin,t.t-Xr):null;if(o)for(const r of o.dos)Om(e,r);if(vG(e,n,t.geo.K0[1]),xG(e,n),wG(e,n),o)for(const r of o.devant)Om(e,r,PA.devant);for(const r of Kj(t.vitrail,t.geo))Om(e,r)}const $s=16,kG=30,o9=e=>Math.max($s,Math.min(kG,Math.floor(e)));let Vt=null,xt=null,qs=null,qg=null,_g=[0,0];function CG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Pd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function r9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function LG(){const e=Pd();return e?{w:e.r.width,h:e.r.height}:{w:c.width+3,h:c.height+3}}function s9(e,t){const n=Pd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function i9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?s9(t.left+t.width/2,t.top+t.height/2):null}function Wh(e){if(!Vt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=s9(e.clientX,e.clientY);t&&n9(Vt,t)}function a9(){if(!Vt)return;const e=i9(document.activeElement);e&&n9(Vt,e)}function EG(e){Vt&&gG(Vt,e.signal,i9(e.cible))}function SG(e){if(!xt||!qs)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=o9(e.top),o=Math.round(e.width+2*$s),r=Math.round(e.height+$s+n),s=`${e.left-$s}px`,i=`${e.top-n}px`;xt.style.left!==s&&(xt.style.left=s),xt.style.top!==i&&(xt.style.top=i),(xt.width!==Math.round(o*t)||xt.height!==Math.round(r*t))&&(xt.width=Math.round(o*t),xt.height=Math.round(r*t),xt.style.width=`${o}px`,xt.style.height=`${r}px`),qs.setTransform(t,0,0,t,t*$s,t*n)}function PG(){const e=Vt;if(!e)return;const t=Pd();if(e.mode==="fini"&&(c.spectateur=!1,c.phase==="play")){Il();return}if(qs&&xt){const n=t?.r??{left:0,top:0,width:c.width+3,height:c.height+3};SG(n);const o=o9(n.top);qs.clearRect(-$s,-o,n.width+2*$s,n.height+$s+o),AG(qs,e),qb(qs)}}function TG(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Pd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const c9=mi({step(){Vt&&(Vt.vitrail.rond=Vt.vitrail.feuilles.length?TG():null,mG(Vt))},draw:PG});function DG(){const e=Vt?pG(Vt):null;return e?{...e,x:e.x-_g[0],y:e.y-_g[1]}:null}function BG(e,t){Il();const[n,o]=r9();_g=[n,o];const{w:r,h:s}=LG(),i=Pl()?On.coinTel:On.coin,a=Pd()?.r.top??125;Vt=rG({F:[e+n,t+o],K0:[i,.75],tige:On.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:CG()}),c.spectateur=!0,xt=document.createElement("canvas"),xt.className="zspectateur",xt.setAttribute("aria-hidden","true"),document.body.appendChild(xt),qs=xt.getContext("2d"),qg=H.ecouter(EG),document.addEventListener("pointerdown",Wh,{capture:!0,passive:!0}),document.addEventListener("pointermove",Wh,{capture:!0,passive:!0}),document.addEventListener("keydown",a9,{capture:!0}),c9.start()}function RG(e,t,n){if(!Vt)return;if(!(n>0)){Il();return}const[o,r]=r9();yG(Vt,[e+o,t+r],n/1e3*60)}function Il(){c9.stop(),qg?.(),qg=null,document.removeEventListener("pointerdown",Wh,{capture:!0}),document.removeEventListener("pointermove",Wh,{capture:!0}),document.removeEventListener("keydown",a9,{capture:!0}),xt?.remove(),xt=null,qs=null,Vt=null,c.spectateur=!1}const Kt=oT;function t4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Qm=e=>Math.abs(e)<.001?0:e;function Nm(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Qm(t.bx*Kt.amorti),t.by=Qm(t.by*Kt.amorti),t.bs=Qm(t.bs*Kt.amorti))}function FG(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=Kt.amorti,n.by*=Kt.amorti,n.bs*=Kt.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function $G(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,l=2*n*o;let u=-i*(e*a+t*l),d=-i*(e*l-t*a);const f=-o,h=n,p=e*f+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=f*g*Kt.biais*Math.abs(m)*i,d+=h*g*Kt.biais*Math.abs(m)*i,[u,d]}function qG(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<Kt.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,l=t.r+Kt.epaisseur+o.s*.5;if(a>=l+Kt.portee)continue;const u=s/a,d=i/a,f=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-d*t.dr;if(f*u+h*d<0){const[p,m]=$G(f,h,u,d,a,l),g=t4(o);g.bx+=p*Kt.prise,g.by+=m*Kt.prise,g.bs+=O((p*-d+m*u)*Kt.prise*Kt.tour*.02,-.08,.08)}if(a<l){const p=Math.min(Kt.sortieMax,l-a);if(r!==null){const m=t4(o);m.ox+=u*p/r,m.oy+=d*p/r}o.x+=u*p,o.y+=d*p}}}const F0=e=>{const t=O(e,0,1);return t*t*(3-2*t)},Ig=e=>1-(1-O(e,0,1))**3;function _G(e,t){const n=O(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const l9=2.5*rn.depassement;function IG(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(rn.etalement*O(o,0,1))}function UG(e){const t=rn.elan*rn.trajet/(3+l9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function OG(e,t,n){const o=e.arc;if(!o)return;const r=O(t/rn.trajet,0,1),s=_G(r,l9),i=1-s,a=e.tx??o.x0,l=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*l,e.s=o.s0+(n-o.s0)*Ig(r);const u=o.r0+(e.spin??.08)*rn.trajet*.6*Ig(r),d=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(d-u)*F0((r-.6)/.4)}function u9(e){return 1-F0(e/rn.trajet)}function Ug(e){const t=(e+3)/rn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:rn.tache*Ig(t),pigment:rn.pigment*.32*(1-F0(t*.9-.1)),eclat:1-F0(t*1.5)}}const d9=e=>e+rn.diffusion;function QG(e,t){const n=rn.diffusion*.35;return F0((e-(t-n))/n)}function NG(e){const t=e/rn.bondPas;return t<=0||t>=1?1:1+rn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let bn=[],Fi=null,Uu=null;function jG(){const e=new URLSearchParams(location.search).get("defi");return Gc.find(t=>t===e)??null}function hoe(e){Uu=e}function f9(){bn=[],Fi=null,Uu=jG()}function GG(){hi("sac"),bn=Qt(Gc);const e=bn[bn.length-1];if(bn.length>1&&e===Fi){const t=Be()*(bn.length-1)|0;bn[bn.length-1]=bn[t],bn[t]=e}}function zG(){return bn.length||GG(),Uu?(Fi=Uu,Uu=null,bn=bn.filter(e=>e!==Fi),Fi):(Fi=bn.pop(),Fi)}const Og={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let Vn=null,An=null,Rn=null,Tn=null,Ao=null,Ht=null;const h9=1.2,p9=1.4;let Hh=2.4,Qg=0,m9=0,Ng=!1,g9={x:0,y:0};function VG(){An=null}function JG(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Qf(e,t){return`${TA} ${e}px ${t}`}function jg(e){try{e.letterSpacing=DA}catch{}}function WG(e,t,n,o){try{const r=JG(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,HP));jg(i),i.font=Qf(a,r);let l=i.measureText(e).width||1;const u=Math.max(60,t*YP);l>u&&(a=Math.max(17,Math.floor(a*u/l)),i.font=Qf(a,r),l=i.measureText(e).width||1);const d=Math.ceil(l)+12,f=Math.ceil(a*1.6)+12;if(s.width=d,s.height=f,i=s.getContext("2d"),!i)return null;jg(i),i.font=Qf(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,d/2,f/2);const h=i.getImageData(0,0,d,f).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const v=[];for(let b=1;b<f;b+=y)for(let w=1;w<d;w+=y)h[(b*d+w)*4+3]>120&&v.push([w-d/2,b-f/2]);if(!v.length)continue;const M=Math.abs(v.length-o);M<g&&(g=M,p=v,m=y)}return p?{points:p,step:m,fs:a,pw:d,ph:f,fam:r}:null}catch{return null}}function y9(){return lh[Math.random()*lh.length|0]}function HG(){if(c.injecting)return;const{relic:e}=c;e&&(c.injecting=!0,c.injPhase="blink",c.injT=0,c.invulnTimer=0,e.s0=e.s,e.rot=0,g9={x:e.x,y:e.y},c.shards=[])}function YG(){const{height:e}=c;c.shards=[];const t=[];for(const o of c.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,l]of id(o,e))t.push([r,a,l,o.w??me]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??me]),t.push([r,s+i/2,s+a,o.w??me])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const l=Math.random()*Math.PI*2,u=s+Math.random()*i;c.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(l)*u,vy:Math.sin(l)*u,spin:(Math.random()-.5)*.26,col:y9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),l=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<l;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}c.obs=[],c.floats=[]}function XG(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,l=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,d=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,f=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:O(m,l,n-l),y:O(g,l,o-l),s:l,s0:l,rot:s()*Math.PI,vx:Math.cos(d)*f,vy:Math.sin(d)*f,spin:(s()-.5)*.2,col:a?.col??y9()})}}function KG(){if(!Vn)return;const e=O(c.shards.length,170,460),t=WG(c.injName,Vn.w,Vn.h,e);if(!t||!t.points.length){c.shards=[];return}Hh=Math.max(1.6,t.step*.68),An={cx:Vn.cx,cy:Vn.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:c.injName};const n=window.devicePixelRatio||1;try{Rn=document.createElement("canvas"),Rn.width=Math.round(t.pw*h9*n),Rn.height=Math.round(t.ph*p9*n),Tn=Rn.getContext("2d"),Ao=document.createElement("canvas"),Ao.width=Rn.width,Ao.height=Rn.height,Ht=Ao.getContext("2d")}catch{Rn=null,Tn=null,Ao=null,Ht=null}XG(c.shards,t.points.length,c.width,c.height,g9);const o=c.shards.slice().sort((d,f)=>d.x-f.x||d.y-f.y),r=t.points.slice().sort((d,f)=>d[0]-f[0]||d[1]-f[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),l=r.reduce((d,f)=>Math.max(d,Math.abs(f[0])),1);for(let d=0;d<i;d++){const f=Math.min(s-1,Math.floor(d*s/i));let h=f;for(;h<s&&a[h];)h++;if(h>=s)for(h=f;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[d];p.tx=Vn.cx+m[0],p.ty=Vn.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=IG(m[0],l,Math.random()),p.pose=p.depart+rn.trajet,p.a=1}const u=[];for(let d=0;d<s;d++){const f=o[d];if(a[d]){u.push(f);continue}const h=Math.atan2(f.y-Vn.cy,f.x-Vn.cx);delete f.tx,f.keep=!1,f.nx=Math.cos(h),f.ny=Math.sin(h),f.dly=Math.random(),f.a=1}Qg=u.reduce((d,f)=>Math.max(d,f.pose??0),0),Ng=w9(),m9=d9(Qg)+(Ng?0:rn.bondPas)}const jm=new Map;function n4(e,t){const n=`${e}${t?"+":""}`;if(jm.has(n))return jm.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)),l=d=>`rgba(${s},${i},${a},${d})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,l(1)),t&&u.addColorStop(.55,l(.85)),u.addColorStop(1,l(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return jm.set(n,o),o}function b9(e,t,n,o){jg(e),e.font=Qf(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function ZG(e){if(An){if(c.injPhase==="mot"){ez(e,An);return}c.injPhase==="tirage"&&(e.save(),b9(e,An,An.cx,An.cy),e.restore())}}function ez(e,t){const n=c.injT;for(const h of c.shards){if(!h.keep||h.pose===void 0)continue;const p=Ug(n-h.pose);if(p.pigment<=.005)continue;const m=n4(h.cf??V,!1);if(!m)continue;const g=Hh*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=n4("#000000",!0);if(!Ht||!Ao||!Tn||!Rn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*h9,i=t.ph*p9,a=t.cx-s/2,l=t.cy-i/2,u=d9(Qg);Tn.setTransform(1,0,0,1,0,0),Tn.clearRect(0,0,Rn.width,Rn.height),Tn.setTransform(r,0,0,r,0,0);for(const h of c.shards){if(!h.keep||h.pose===void 0)continue;const p=Hh*Ug(n-h.pose).rayon;p<=0||Tn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-l-p,2*p,2*p)}const d=QG(n,u);d>0&&(Tn.globalAlpha=d,Tn.fillStyle="#000",Tn.fillRect(0,0,s,i),Tn.globalAlpha=1),Ht.setTransform(1,0,0,1,0,0),Ht.globalCompositeOperation="source-over",Ht.clearRect(0,0,Ao.width,Ao.height),Ht.setTransform(r,0,0,r,0,0);const f=Ng?1:NG(n-u);Ht.translate(s/2,i/2),Ht.scale(f,f),b9(Ht,t,0,0),Ht.globalCompositeOperation="destination-in",Ht.setTransform(1,0,0,1,0,0),Ht.drawImage(Rn,0,0),Ht.globalCompositeOperation="source-over",e.drawImage(Ao,a,l,s,i)}function x9(){D("tiScoreSlot")?.classList.remove("on"),zL(),c.tapArm=!1}function tz(){D("tawInject")?.classList.add("on")}function nz(){const e=D("tawInject");e&&(e.classList.remove("on"),c.tapArm=!1)}function oz(){x9();const{width:e,height:t}=c;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),l=D("tawCanvas");if(i&&a&&l){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),d=l.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-d.left,s=u.top+u.height/2-d.top),i.style.display="",i.style.visibility=""}}catch{}Vn={cx:r,cy:s,w:n,h:o}}let na=0,Ic=0,$0=!1;const rz=ch.attente;function v9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function sz(e,t,n){return Math.floor(v9(e,t)*f0(n))}function M9(){na&&clearTimeout(na),Ic&&clearTimeout(Ic),na=0,Ic=0}function w9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function A9(){na&&clearTimeout(na),na=0,!($0||!c.injecting)&&($0=!0,D("tiScoreSlot")?.classList.add("on"),yi.onStake(Math.floor(c.souffle),Math.max(1,c.mult),f0(qj())))}function iz(e){$0&&ot.setMult(f0(e))}function az(){c.injPhase="tirage",c.rouletteDone=!0,c.chosenKey&&(Fj(iz),M9(),$0=!1,c.tapArm=!0,na=setTimeout(A9,rz))}function o4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function cz(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=O((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function r4(e){const t=DG();t&&qG(c.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?u9(e-(n.depart??0)):null);for(const n of c.shards)n.px=n.x,n.py=n.y}function lz(){const{width:e,height:t}=c;if(c.injPhase==="blink"){c.injT++;const{relic:n}=c;if(n){const o=Math.min(1,c.injT/JP);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(c.relic=null)}c.injT>=VP&&(c.relic=null,YG(),BG(c.birdX,c.birdY),c.injPhase="burst",c.injT=0)}else if(c.injPhase==="burst"){c.injT++;for(const n of c.shards)o4(n,.994,e,t),Nm(n);if(r4(null),c.injT>=WP){oz();const n=zG();c.chosenKey=n,c.injName=Og[n].toUpperCase(),KG(),x9(),tz(),c.injPhase="mot",c.injT=0}}else if(c.injPhase==="mot"){c.injT++;const n=c.injT;for(const o of c.shards){if(!o.keep){cz(o,n),Nm(o);continue}const r=o.depart??0;if(n<r){o4(o,.95,e,t),Nm(o);continue}o.arc||UG(o),OG(o,n-r,Hh),FG(o,u9(n-r)),o.a=Ug(n-(o.pose??0)).eclat}r4(n),n>=m9&&(c.shards=[],Rn=null,Tn=null,Ao=null,Ht=null,Vn=null,az())}for(const n of c.pulses)n.life++;return c.pulses=c.pulses.filter(n=>n.life<SA),c.injPhase!=="tirage"}function uz(){if(!c.tapArm||!c.injecting||c.injPhase!=="tirage"||!c.chosenKey)return!1;c.tapArm=!1;const e=$j();A9(),c.mise=sz(c.souffle,c.mult,e);const t=ot.valider(c.mise),n=c.chosenKey,o=()=>{if(Ic=0,!(!c.injecting||c.chosenKey!==n)){if(c.phase==="paused"){Ic=setTimeout(o,400);return}yi.onLaunch(n,e)}},r=w9()?0:Ke.lancer+(t?$L:0);return r>0?Ic=setTimeout(o,r):o(),!0}function k9(){M9(),zL(),$0=!1,c.injecting=!1,c.injPhase="none",c.rouletteDone=!1,c.chosenKey=null,c.shards=[],c.pulses=[],c.injT=0,c.injName="",c.tapArm=!1,Vn=null,An=null,Rn=null,Tn=null,Ao=null,Ht=null}function dz(){const e=D("tawCanvas");if(!An||!e)return null;try{const t=e.getBoundingClientRect();return{txt:An.txt,fs:An.fs,fam:An.fam,weight:TA,track:DA,x:t.left+An.cx,y:t.top+An.cy}}catch{return null}}const Ne={active:!1,dx:0,dy:0,cote:0},q0=Math.PI/180;function C9(e,t){const n=e*q0,o=t*q0;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function L9(e,t){const n=t*q0,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function E9(e){return{pitch:Math.atan2(e.y,e.z)/q0,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/q0}}function Gg(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function zg(e){const t=(Math.abs(e)-Ii.mort)/Ii.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Ii.courbe)}function fz(e,t){let n=zg(Gg(e.roll,t.roll)),o=zg(Gg(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function S9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function P9(){return(Math.round(S9())%360+360)%360}const al=new Map;let s4=null,$i=[],i4=0;function T9(){al.clear(),$i=[],Ne.dx=0,Ne.dy=0,Ne.cote=0}function hz(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Nf(e){D("taw")?.classList.toggle("prise",e)}function pz(e,t,n=performance.now()){if(e===null||t===null)return;const o=P9(),r=E9(L9(C9(e,t),o));o!==s4&&(s4=o,$i=[],Ne.dx=0,Ne.dy=0,Ne.cote=0,Nf(!1));let s=al.get(o);if(!s){if($i.length||(i4=n,Nf(!0)),$i.push(r),n-i4<Ii.prise){a4();return}s=hz($i),al.set(o,s),$i=[],Nf(!1)}const i=fz(r,s);Ne.dx+=(i.dx-Ne.dx)*Ii.lissage,Ne.dy+=(i.dy-Ne.dy)*Ii.lissage,Ne.cote+=(zg(Gg(r.roll,s.roll))-Ne.cote)*Ii.lissage,Math.abs(Ne.dx)<.02&&(Ne.dx=0),Math.abs(Ne.dy)<.02&&(Ne.dy=0),Math.abs(Ne.cote)<.02&&(Ne.cote=0),a4()}function a4(){Ne.active||(Ne.active=!0,D("taw")?.classList.add("tilt"))}let c4=!1,l4=!1,wi=null;const Yh=new Set;function u4(){l4||(l4=!0,window.addEventListener("deviceorientation",mz))}function mz(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Yh.size){const n=E9(L9(C9(e.beta,e.gamma),S9()));for(const o of Yh)o(n,t)}pz(e.beta,e.gamma,t)}function Xh(){if(wi)return wi;if(typeof matchMedia!="function"||!matchMedia(sd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(u4(),wi=Promise.resolve(!0),wi):(wi=t.call(e).then(n=>(n==="granted"&&u4(),n==="granted")).catch(()=>(wi=null,!1)),wi)}function D9(e){return Yh.add(e),()=>Yh.delete(e)}function gz(e){al.clear(),al.set(P9(),{...e}),$i=[],Nf(!1)}function B9(){return al.size>0}function yz(){if(c4||(c4=!0,!matchMedia(sd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Xh();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Xh().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const vn={u:!1,d:!1,l:!1,r:!1},Mn={active:!1,dx:0,dy:0};function bz(){let e=0,t=0,n=0;const o=vn.l||vn.r||vn.u||vn.d;return Mn.active?(e=Mn.dx,t=Mn.dy,n=e):o||!Ne.active?(vn.l&&(e-=1),vn.r&&(e+=1),vn.u&&(t-=1),vn.d&&(t+=1),n=e):(e=Ne.dx,t=Ne.dy,n=Ne.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Tp(){vn.u=!1,vn.d=!1,vn.l=!1,vn.r=!1,Mn.active=!1,Mn.dx=0,Mn.dy=0}function d4(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let f4=!1;function xz(e){f4||(f4=!0,No(t=>{if(c.phase==="suspended"||c.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return c.phase==="play"||c.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||c.injecting)return t.preventDefault(),!0;if(!c.live||c.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return nL(),t.preventDefault(),!0;const n=d4(t);return n?(vn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=d4(t);n&&(vn[n]=!1)}),rb(Tp),yz(),Mz(),vz(e),wz(e))}function vz(e){const t=D("tiJouer");if(!t)return;const n=o=>{c.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function Mz(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,d){const f=Math.hypot(u,d),h=f>n?n/f:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${d*h}px))`,f<o?(Mn.dx=0,Mn.dy=0):(Mn.dx=u/f,Mn.dy=d/f)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const d=e.getBoundingClientRect();s=d.left+d.width/2,i=d.top+d.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Mn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const l=u=>{u.pointerId===r&&(r=null,Mn.active=!1,Mn.dx=0,Mn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l)}function wz(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():nL()})}function Ha(){return c.invulnTimer>0||c.apercu||c.bouOn?!1:Lb()?(c.invulnTimer=90,c.stunTimer=90,!1):(c.lives--,c.lives>0&&(XN(),c.coups++),c.invulnTimer=90,c.stunTimer=90,c.rebuildT=0,c.mult>1&&(c.mult=1,fd(!1),c.floats.push({x:c.birdX,y:c.birdY-42,t:"✦ ×1",life:60,col:j1})),c.lives<=0?(yi.onDeath(),!0):!1)}function Az(){const e=Math.floor(c.souffle);c.souffle=0,cu(0),e>0&&c.floats.push({x:c.birdX,y:c.birdY-24,t:`◇ −${e}`,life:60,col:j1}),c.mult>1&&(c.mult=1,fd(!1)),c.lives=0,c.invulnTimer=0,c.stunTimer=0,yi.onDeath()}function kz(){c.cycleStep=c.gatesPassed%6,c.cycleNum=Math.floor(c.gatesPassed/6),c.inRushPhase=c.cycleStep<3,c.targetSpeed=2.4*HT(i0())*r6(c.width)*XR(),c.targetGap=O(130-Math.min(45,c.progress*.025),65,170),c.intervalMul=c.inRushPhase?.65:Math.max(1,1.4-c.cycleNum*.06)}function Cz(e){if(e.phase==="forward"){e.x-=c.currentSpeed*c.slowMul*Hc(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*c.slowMul,e.phase==="returning"&&e.x>=c.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function Lz(e){const{height:t}=c,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-c.currentSpeed*Hc(e.x))*c.slowMul,a=(e.y??0)+r*c.slowMul,l=!1;a<en+s?(a=2*(en+s)-a,r<0&&(r=-r)):a>t-en-s&&(a=2*(t-en-s)-a,r>0&&(r=-r));for(const u of c.obs){if(u===e||u.dead||u.t==="heart"||zr(u)||fr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const d=[];if(u.t==="gate"){const f=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??me;d.push([u.x,f-h,u.x+m,f-p/2]),d.push([u.x,f+p/2,u.x+m,f+h])}else if(u.t==="bomb")d.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")d.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const f=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;d.push([u.x-f,(u.y??0)-h,u.x+f,(u.y??0)+h])}for(const f of d){const h=O(i,f[0],f[2]),p=O(a,f[1],f[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;l=!0;let v,M;if(y>1e-4){const w=Math.sqrt(y);v=m/w,M=g/w;const A=s-w;i+=v*A,a+=M*A}else{const w=i-f[0],A=f[2]-i,C=a-f[1],E=f[3]-a,L=Math.min(w,A,C,E);L===w?(v=-1,M=0,i=f[0]-s):L===A?(v=1,M=0,i=f[2]+s):L===C?(v=0,M=-1,a=f[1]-s):(v=0,M=1,a=f[3]+s)}const b=o*v+r*M;b<0&&(o-=2*b*v,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,l&&(e.t==="bomb"||e.t==="bombsq")&&N6(e)}const xs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function Ez(e,t,n){const o=(Math.random()-.5)*4;c.smoke.push({x:c.birdX+e*xs.ecart+0,y:c.birdY+t*xs.ecart+o,vx:e*xs.elan,vy:t*xs.elan,life:xs.vie,maxLife:xs.vie,r0:2,a:.26,glycine:n})}function h4(){if(c.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=bz();iq(e,t,n);const r=!c.apercu&&!c.dlLock&&(!Oi()||O2())&&(!c.injecting||c.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=Ns*(c.injecting?.45:1)*Math.min(1,n),C=b<0?JT(c.currentSpeed*c.slowMul):1,E=c.birdX,L=c.birdY;c.birdX=O(c.birdX+b*A*C,Se,c.width-Se),c.birdY=O(c.birdY+w*A,en+Se,c.height-en-Se),s=(c.birdX-E)/(Ns*C),i=(c.birdY-L)/Ns}n>.001?(c.lookX=e/n,c.lookY=t/n):(c.lookX*=.85,c.lookY*=.85,Math.abs(c.lookX)<.05&&(c.lookX=0),Math.abs(c.lookY)<.05&&(c.lookY=0));const a=tD(c.agite,c.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));c.agite=a.agite,c.penche=a.penche,c.smokeTimer++;const l=oD();r&&c.smokeTimer%xs.tous===0&&s<-.35&&Ez(1,0,l),CQ(),wQ();for(const b of c.smoke)b.vx===void 0?b.x-=Pe.derive:(b.x+=b.vx-(b.derive??xs.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;c.smoke=c.smoke.filter(b=>b.life>0),vQ(r,i,l),aN(),c.slowActive&&(c.slowTimer--,c.slowGauge=Math.max(0,c.slowTimer/cb),c.slowTimer<=0&&(c.slowActive=!1)),c.invulnTimer>0&&c.invulnTimer--,c.stunTimer>0&&c.stunTimer--,c.rebuildT>0&&c.rebuildT--,!c.injecting&&!c.slowActive&&!c.dlLock&&!Jc("bleue")&&c.slowGauge<1&&(c.slowGauge=Math.min(1,c.slowGauge+1/tT)),!c.injecting&&!c.dlLock&&!Jc("rouge")&&!c.bouOn&&c.wipeGauge<1&&(c.wipeGauge=Math.min(1,c.wipeGauge+1/nT)),c.wipeFlash>0&&c.wipeFlash--;const u=c.injPhase==="blink"?Eu.relique:c.slowActive?Eu.ralenti:1;if(c.frein=KT(c.frein,u),c.slowMul=c.frein*c.bouVit,kz(),c.currentSpeed+=(c.targetSpeed-c.currentSpeed)*.05,c.currentGap+=(c.targetGap-c.currentGap)*.05,!c.injecting&&(sF(),iF(Az)||(FQ(),IU(),XU(o))))return!1;op(),P8();let d=c.tnPhase==="warn"?0:1;if(c.tnPhase==="active"&&c.tn){const b=O((c.tn.x-c.width*.55)/(c.width*.3),0,1);d=1+(FP-1)*b*c.tn.fade}const f=d*c.bouVit*zT(c.width,c.height)*(c.apercu?jP:1);c.spawnTimer-=f,c.couloirCD>0&&(c.couloirCD-=f),c.porteCD>0&&(c.porteCD-=f),c.serieCD>0&&(c.serieCD-=f),lF();const h=c.progress+VT(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*c.intervalMul))*NP),g=!c.injecting&&!mb(c),y=g||!c.injecting&&c.gcPhase==="montee"&&!d5();g&&!gh(c)&&w8.relics&&(c.relicTimer--,c.relicTimer<=0&&!c.relic&&c.souffle>=zP&&(TQ(),c.relicTimer=EA)),y&&c.mult<p2&&(c.braiseTimer--,c.braiseTimer<=0&&!c.braise&&(DQ(),c.braiseTimer=UP)),c.spawnTimer<=0&&(!c.injecting&&BB()?c.spawnTimer=4:(!c.injecting&&c.dlPhase==="none"&&!qQ()&&!Oi()&&!d5()&&(c.svPhase==="salve"?NQ():$B()),c.spawnTimer=c.svPhase==="salve"?_Q(m):m));for(const b of c.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)Cz(b);else if(b.bouncy)Lz(b);else if(b.libre){const w=(b.plaqT??0)>0?c.tnScroll:Hc(b.x);b.x+=((b.vx0??0)-c.currentSpeed*w)*c.slowMul,b.y=(b.y??0)+(b.vy0??0)*c.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*c.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*c.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*c.slowMul)}else{let w=-c.currentSpeed*(b.t==="couloir"?c.tnScroll:Hc(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*c.slowMul,b.y=(b.y??0)+A*c.slowMul}if(kB(),cF(),aF(),KQ(),YR()&&HI(),c.obs=c.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<c.width+80),!c.injecting&&!Oi()){for(const b of c.obs)if(!(b.dead||b.inerte||zr(b)||fr(b))){if(b.t==="gate"){if(Wo(b,()=>Lx(b))&&Ha())return!1;const w=b.cy??0,A=b.gap??0,C=b.w??me;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+C/2<=c.birdX)if(b.scored=!0,c.gatesPassed++,!c.apercu&&c.birdY>w-A/2&&c.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;c.progress+=E,c.souffle+=E,b.flash=16,c.floats.push({x:b.x+C/2,y:w,t:`+${E}`,life:42,col:zc}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(c.progress+=50,c.souffle+=50,c.floats.push({x:b.x+C/2,y:w-22,t:"+50",life:60,col:zc}),IN()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(Wo(b,()=>SQ(b))&&Ha())return!1}else if(b.t==="couloir"){if(Wo(b,()=>Ex(b))&&Ha())return!1;!b.passe&&b.x+(b.w??me)<=c.birdX&&(b.passe=!0,c.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,Wo(b,()=>T5(b,7))&&Ha())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];w2(b).map((C,E)=>[(w[E]??4)*Math.cos(C),(w[E]??4)*Math.sin(C)]).forEach((C,E)=>{b.nested&&E===1?c.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:VM(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...xh("bomb")}):c.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,Wo(b,()=>PQ(b,8))&&Ha())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];w2(b).map((C,E)=>[(w[E]??8.5)*Math.cos(C),(w[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(b.nested&&E===1){c.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:VM(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...xh("bombsq")});return}c.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),Wo(b,()=>T5(b,(b.s??0)*.5))){b.dead=!0;const w=c.lives<(b.rare?yb:Kn);w&&c.lives++,c.apercu||(c.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&wF())}}else if(BQ(b))RQ(b);else if(Wo(b,()=>ZC(b))&&Ha())return!1}}for(const b of c.floats)b.y-=.6,b.life--;c.floats=c.floats.filter(b=>b.life>0),ZN(),dB(),c.cueillette&&++c.cueillette.age>=HN&&(c.cueillette=null),!c.injecting&&!c.dlLock&&!Oi()&&(c.progress+=.5*c.bouVit,c.avale.aspire||(c.souffle+=.5*c.bouVit),c.flightFrames++),!c.injecting&&c.gcPhase!=="choix"&&c.dureePas++;const{braise:v}=c;if(v&&!c.injecting)if(v.x-=c.currentSpeed*c.slowMul*c.tnScroll,v.bob+=.11,v.rot+=.03,v.x<-30)c.braise=null;else if(D2(v))v.trem=(v.trem??0)+1,v.rot+=rr.vrille*v.trem/Math.max(1,rr.tremble),v.trem>=rr.tremble&&x8();else{const b=c.birdX-v.x,w=c.birdY-v.y,A=At+v.s*.7;b*b+w*w<A*A&&(c.braise=null,c.mult=Math.min(p2,c.mult+1),fd(!0),c.floats.push({x:c.birdX,y:c.birdY-26,t:`✦ ×${c.mult}`,life:66,col:la}))}else v&&c.injecting&&(c.braise=null);const{relic:M}=c;if(M&&!c.injecting)if(M.x-=c.currentSpeed*c.slowMul*c.tnScroll,M.bob+=.09,M.x<-30)c.relic=null;else if(D2(M))M.trem=(M.trem??0)+1,M.trem>=yr.tremble&&v8();else{const b=c.birdX-M.x,w=c.birdY-M.y,A=At+M.s*.7;b*b+w*w<A*A&&c.dlPhase==="none"&&!Ra()&&!gh(c)&&yi.onRelicCaptured()}return IB(),PF(),pN(),ON(),xN(),PN(ae()),RN(ae()),zF(),L$(),lz()}let p4=null,qi=null,m4=!1;function g4(e,t){t!==m4&&(m4=t,e?.classList.toggle("plie",t))}function Sz(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==p4&&(p4=e,qi=e.getContext("2d")),!qi)return null;const l=getComputedStyle(t),u=parseFloat(l.borderLeftWidth)||1.5;return qi.setTransform(s,0,0,s,0,0),qi.clearRect(0,0,o.width,o.height),qi.translate(u,u),{trait:u,rayon:parseFloat(l.borderTopLeftRadius)||0}}function vs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Ix(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function y4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[l,u]=e[o];return[i+(l-i)*s,a+(u-a)*s]}function Vg(e,t,n,o){if(o<=n||e.length<2)return[];const r=[y4(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(y4(e,t,o)),r}function Ho(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let l=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;l-a>Math.PI;)l-=2*Math.PI;for(;a-l>Math.PI;)l+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(l-a)*o/2)),d=[];for(let f=0;f<=u;f++){const h=a+(l-a)*f/u;d.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return d}function Pz(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Ix(e);return Vg(e,r,0,r[r.length-1]*t)}function b4(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const l=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*l])}break}return o}function x4(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Ho([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function Tz(e,t,n,o,r,s,i){const a=Math.min(o+Oe,t.boite.x1+r),l=yd(e),u=[];for(let C=s;C<a;C+=3)u.push(C);for(const C of[e.xPente-l,e.xPente+l,e.xGoulot-l,e.xGoulot+l])C+r>s&&C+r<a&&u.push(C+r);u.push(a),u.sort((C,E)=>C-E);const d=e.xBouche+r,f=O(d-Math.max(s,e.xGoulot+l+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,v=-1;for(const C of u){const E=C-r;if(C>=d||E>=e.xBouche){y=m.length,v=g.length,m.push(...x4(h,r,f),...b4(h,r,a).slice(1)),g.push(...x4(p,r,f),...b4(p,r,a).slice(1));break}C>d-f||(m.push([C,md(e,n,E)]),g.push([C,gd(e,n,E)]))}const M=e.xPente-l+r,b=C=>C>=cp?C:0,w=b(O(M-s,0,i)),A=b(O(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:v<0?g.length:v}}function Dz(e,t,n,o,r,s,i){const a=u=>j8(t,u[0]-r,u[1]),l=t.grille?void 0:u=>O$(t,u[0]-r,u[1]);return S$(Bz(Tz(e,t,n,o,r,s,i)),cp,!0,void 0,a,l)}function Bz(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(d,f)=>d.filter(([h],p)=>(p>=f||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],l=n[0],u=n[n.length-1];return[...Ho(i,[0,-1],[1,0],o),...s(t,e.nH),...Ho(a,[1,0],[0,1],r),...Ho(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Ho(l,[-1,0],[0,-1],o),Ho(i,[0,-1],[1,0],o)[0]]}function Rz(e,t,n){const o=-Oe,r=e+Oe,s=-Oe,i=t+Oe,a=Math.max(0,n-Oe),l=[[o,t/2],...Ho([o,s],[0,-1],[1,0],a),...Ho([r,s],[1,0],[0,1],a),[r,t/2]],u=Ix(l),d=u[u.length-1];return l.push(...Ho([r,i],[0,1],[-1,0],a),...Ho([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:l,milieuD:d,demiCote:t/2+Oe-a+Math.PI*a/2}}function Fz(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=Rz(t,n,o),l=Ix(s),u=l[l.length-1],d=(1-r)*a,f=[Vg(s,l,d,i-d),Vg(s,l,i+d,u-d)];for(const h of f)vs(e,h)}function $z(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=c.dlPlan,o=c.dlLab;if(!c.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),g4(t,!1);return}e.style.display="block";const r=Sz(e,t);if(!r||!qi)return;g4(t,!0);const s=qi,{width:i,height:a}=c;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const l=c.dlPhase,u=c.dlT,d=c.dlJeuT,f=bd(),h=o.ploie,p=Math.max(0,r.rayon-Oe);if(l==="arrivee"){const m=ae(),g=Math.min(c.dlXG,n.xBouche+c.dlS);vs(s,Dz(n,o,a,i,c.dlS,g,p));const y=m?1:xd(n);for(const v of o.murs){const M=H8(y,v.rang);M<=.001||(s.globalAlpha=m?M:1,vs(s,Pz(v.base,m?1:M).map(([b,w])=>[b+c.dlS,w])))}s.globalAlpha=1;return}if(l==="jeu"||l==="porte"){for(const m of Dh(o,f,d))vs(s,m);for(const m of o.murs)vs(s,ga(m.base,m.graine,f,d,h,10));return}if(l==="teleporte"){for(const g of c.dlDebris)vs(s,O8(g));const m=ee.sortie;v4(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(l==="effondre"){const m=[...Dh(o,f,d).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[ga(g.base,g.graine,f,d,h,10),g.graine])];if(u-ee.effondre<qz)for(const[g,y]of m)vs(s,R9(g,y));c.lives>0&&u>=Xo.recadre&&v4(s,i,a,r.rayon,(u-Xo.recadre)/(Xo.recadreFin-Xo.recadre));return}}const qz=120;function v4(e,t,n,o,r){const s=Io(r/.45),i=Io((r-.4)/.45),a=Math.max(0,o-Oe);if(i<=0&&s>0){const l=(t/2+Oe-a)*s;for(const u of[-Oe,n+Oe])vs(e,[[t/2-l,u],[t/2+l,u]])}i>0&&Fz(e,t,n,o,i)}function R9(e,t){const n=Math.max(0,c.dlT-ee.effondre);if(n<=0)return e;const o=e.reduce((d,[f])=>d+f,0)/e.length,r=e.reduce((d,[,f])=>d+f,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,l=Math.cos(s),u=Math.sin(s);return e.map(([d,f])=>{const h=d-o,p=f-r;return[o+h*l-p*u+i,r+h*u+p*l+a]})}function _z(e){const t=c.dlLab,n=c.dlPhase;if(!t||!c.dlLock)return;if(n==="teleporte"){Oz(e,t);return}let[o,r]=ma(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=c.dlS;const m=c.dlPlan;s=ae()||!m?1:O(xd(m)*1.5,0,1)}else n==="porte"?i=Io((c.dlT/ee.porte-.35)/.65):n==="effondre"&&([o,r]=R9([[o,r]],.5)[0]);if(s<=.01)return;const a=Xi(t),l=n==="jeu"||n==="porte"||n==="effondre",u=l?c.dlChrono:c.dlChronoMax,d=Math.ceil(u/60),f=l?u%60/60:0,h=d%2===0?V:_e,p=h===V?_e:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),f>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-f)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(d),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=_e,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const Iz=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function Uz(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=it,e.lineWidth=1;for(let l=0;l<3;l++){const u=r+l*2*Math.PI/3;for(let d=0;d<4;d++)e.globalAlpha=s*.8*(1-d/4),e.beginPath(),e.arc(t,n,o*(.62-.12*l),u-.3*(d+1),u-.3*d),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function Oz(e,t){const n=c.dlT,o=ee.sortie,r=ae(),s=J8(t,c.height,n);if(e.save(),e.lineCap="round",s){const d=r?0:s.ici?.6*Io(n/30):.7;Uz(e,s.x,s.y,s.r,s.tourne,d,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...Qz(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Xi(t)+6,y:c.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=O(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Xi(t)+6,l=c.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const d=Xi(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,l,d*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=it;for(const f of Iz){const h=d+2+f.v*(1-(1-O(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(f.a)*h,l+Math.sin(f.a)*h,f.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const d=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=it,e.lineWidth=1;for(let f=-1;f<=1;f++)e.globalAlpha=.6*(1-d),e.beginPath(),e.moveTo(c.birdX-8-4*Math.abs(f),c.birdY+f*3.5),e.lineTo(c.birdX-16-8*(1-d),c.birdY+f*3.5),e.stroke()}e.restore()}function Qz(e){const[t,n]=ma(e,e.sortie);return{x:t,y:n}}const Nz=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function jz(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=it;const i=a=>r[a];for(const[a,l,u]of Nz){const d=i(0)*a+i(1)*l+i(2)*u,f=i(3)*a+i(4)*l+i(5)*u,h=i(6)*a+i(7)*l+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+d*o*.82,n+f*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(f,d),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Jg=Xo,Wg=Ds,gn=(e,t)=>e[t];function Gz(e,t){return js.large*(1-t*(1-O((1-e)/.2,.35,1)))}const hf=new Float32Array(go),pf=new Float32Array(go);function zz(e,t,n){const o=t.t;if(o>=Wg.retraitFin)return;const r=gn(t.qx,0),s=gn(t.qy,0),i=gn(t.qx,go-1),a=gn(t.qy,go-1),l=Math.hypot(i-r,a-s)||1,u=-(a-s)/l,d=(i-r)/l,f=o<Jg.accroche?1:ht((o-Wg.lache)/8);for(let p=0;p<go;p++){const m=p/(go-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);hf[p]=gn(t.qx,p)+u*g,pf[p]=gn(t.qy,p)+d*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(go-1,p+1),v=gn(hf,y)-gn(hf,g),M=gn(pf,y)-gn(pf,g),b=Math.hypot(v,M)||1,w=m*Gz(p/(go-1),f)/2;return[gn(hf,p)-M/b*w,gn(pf,p)+v/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<go;p++)e.lineTo(...h(p,1));for(let p=go-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function Vz(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function F9(e,t,n,o){if(t.t<Jg.accroche||t.t>=Wg.mue+Jg.efface)return;e.save(),e.globalAlpha*=1-KD(t.t);const r=gn(t.qx,0)-t.vuX,s=gn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,l=s/i,u=Math.atan2(l,a)+Math.PI/2;for(const d of[-1.7,1.7])Vz(e,{x:t.vuX+a*d,y:t.vuY+l*d,rx:5.7,ry:1.9},n,u,js.large,o);e.restore()}function Jz(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,zz(e,t,n),F9(e,t,!1,n),e.restore())}function Wz(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,F9(e,t,!0,n),e.restore())}const M4=Math.PI*2;function w4(e,t,n,o,r,s,i,a=1,l=1,u=1){const d=t.pts[n],f=t.sols[n],h=$k(t,n,i),p=Math.max(2,Math.round(d.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&l>.002){e.strokeStyle=V,e.beginPath(),d.forEach((w,A)=>{const[C,E]=h(w,f);A?e.lineTo(C,E):e.moveTo(C,E)}),e.globalAlpha=m*.2*l,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<d.length;w+=4){const A=d[w];if(A.z-f<.4)continue;const[C,E]=h(A,f),[L,T]=h(A,A.z);e.moveTo(C,E),e.lineTo(L,T)}e.globalAlpha=m*.3*l,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,C]=h(d[w],d[w].z);w?e.lineTo(A,C):e.moveTo(A,C)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(d[0],d[0].z);e.globalAlpha=m*l,e.beginPath(),e.arc(g,y,r*1.6,0,M4),e.fillStyle=_e,e.fill(),e.lineWidth=1.3,e.stroke();const v=d[p-1],[M,b]=h(v,v.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,M4),e.fillStyle=o,e.fill(),e.globalAlpha=m}function Hz(e,t,n){const o=e.pts[t],r=o[o.length-1];return $k(e,t,n)(r,r.z)}function Hg(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((l,u)=>u),a=e.globalAlpha;for(const l of i){const u=ex(t,l,n),d=iI(t,l),f=s?s(l,u):0;if(f>=1)continue;const h=f>0?Math.pow(1-f,1.6):1,p=f>0?(1-f)*(1-f):1,m=f>0?1+(ye.page.bavure-1)*f:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*d.alpha,w4(e,t,l,d.faux?j1:V,d.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&l===t.iVrai&&(e.globalAlpha=a*o,w4(e,t,l,BA,3,sI(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const Yz=8,Xz=350,Kz=.0015,Zz=16,A4="Quel tunnel as-tu parcouru ?",k4="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",eV="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",tV="Juste, c’était celui-là.",nV="Non : c’était celui en vert.";function hs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function oV(e){const t=hs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=hs("div","tc-tete"),o=hs("button","btn btn-retour tc-retour","Retour");o.type="button";const r=hs("div","tc-textes"),s=hs("p","tc-question",A4),i=hs("p","tc-aide",k4);r.append(s,i);const a=hs("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const l=[];for(let p=0;p<6;p++){const m=hs("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),l.push(m),t.append(m)}e.append(t);let u=null;l.forEach((p,m)=>p.addEventListener("click",()=>{u&&tx(u,m)})),a.addEventListener("click",()=>{u&&_k(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&Ik(u,u.grand)});const d=new WeakMap,f=(p,m,g)=>{d.get(p)!==m&&(d.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,v=""){u=p,f(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),f(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=mp(p);f(s,M?String(b):"question",()=>{s.textContent=M?b?tV:nV:A4,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?v:p.grand>=0?eV:k4;f(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;f(o,String(A),()=>h(o,A));const C=qk(p);f(a,`${M},${C}`,()=>{h(a,!M),a.disabled=!C}),l.forEach((E,L)=>{const S=L<p.pts.length&&(p.grand<0||p.grand===L)?ex(p,L,m):null,P=S?S.cx-m.x-Zz/2:0,F=S?S.caseY-m.y:0,B=p.coche===L,$=M&&L===p.choisi&&!b,_=M&&L!==p.choisi;f(E,`${!!S},${P},${F},${B},${M},${$},${_}`,()=>{h(E,!!S),S&&(E.style.transform=`translate(${P}px, ${F}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",$),E.classList.toggle("pale",_)})})},cacher(){u=null,f(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,te(t),t.remove()}}}function rV(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},l=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:l(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[v,M]=a(p),b=n5(m,g,v,M),w=b>=0&&K_(m,g,v,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&o5(m,b)},d=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){tI(m,r.i,r.z0*l()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>Yz&&(s.glisse=!0),s.glisse&&(Z_(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},f=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){tx(g,m.i);return}const v=performance.now();i&&v-i.t<Xz&&i.i===m.i?(Ik(g,m.i),i=null):i={t:v,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[v,M]=a(p),b=n5(m,g,v,M);b<0||(o5(m,b),eI(m,b,Math.exp(-p.deltaY*Kz)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",d),e.addEventListener("pointerup",f),e.addEventListener("pointercancel",f),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",f),e.removeEventListener("pointercancel",f),e.removeEventListener("wheel",h)}}const $9=.05;function Kh(e,t,n=0,o=0,r=1){e.beginPath();for(const s of hx){if(s.h<=t)continue;const i=s.s/2+$9;e.rect(n+(s.x-i)*r,o+(s.y-i)*r,2*i*r,2*i*r)}e.clip()}function Ux(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}function q9(e,t,n,o,r=$9){e.beginPath();for(let s=0;s<2;s++){const[i,a]=n[s];for(const l of dC[s])l.h<=t||e.rect(i+(l.u-Fs/2)*o-r,a+(l.v-Fs/2)*o-r,Fs*o+2*r,Fs*o+2*r)}e.clip()}function sV(e,t,n,o,r){if(t.echelle<=.01)return;const s=bp(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Js){e.beginPath();for(const l of dC[n])l.h<=r||e.rect(t.x+(l.u-Fs/2)*s-.1,t.y+(l.v-Fs/2)*s-.1,Fs*s+.2,Fs*s+.2);e.clip()}e.fillStyle=_e,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function _9(e,t,n,o,r,s,i,a=!1){const l=cU(t,a);if(!l.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:d,k:f}of l){const h=d.s*r/2,p=n+d.x*r+Math.cos(d.an)*d.loin*u*f,m=o+d.y*r+Math.sin(d.an)*d.loin*u*f;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=Ze.lisereA,e.lineWidth=Ze.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let jf=null;function iV(e,t,n){const o=`${e.x}|${e.y}|${n}`;return jf?.cle!==o&&(jf={cle:o,ch:uU(e,t)}),jf.ch}vp(()=>{jf=null});let ko=null,Yg=null,Ou=null;const va=(e,t)=>({x:0,y:0,w:e,h:t});function I9(){const e={rogne:hp(),rayonMax:1/0,zephyr:!0,lueur:1};return c.gcT<oU&&!ae()?{...e,balle:aV}:e}function aV(e,t,n,o,r){const s=c.gcT,i=o/Wr;_9(e,s,t,n,i,c.height,_e);const a=M0(s);if(!(a>=v0)){if(a<=Js){r();return}e.save(),Kh(e,a,t,n,i),r(),e.restore()}}let yn=null;function cV(){const e=D("cassureFond"),t=G.largeur,n=G.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!yn||yn.canvas!==e){const s=e.getContext("2d");if(!s)return null;yn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(yn.l!==t||yn.h!==n||yn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),yn.l=t,yn.h=n,yn.dpr=o);const{ctx:r}=yn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function U9(){yn&&(yn.canvas.width=0,yn.canvas.height=0,yn=null)}function lV(e,t){const n=c.gcTube,o=c.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&fp(n)<1;if(!n||!r){U9();return}const s=cV();if(s){if(s.translate(G.origine.x,G.origine.y),o==="effondrement"||o==="entree"){dV(s,e,t);return}eg(s,n,va(e,t),I9()),uV(s,()=>n_(s,n,hp()))}}vp(U9);function uV(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function dV(e,t,n){const o=c.gcTube;if(!o||c.gcPhase!=="effondrement"&&c.gcPhase!=="entree")return;const r=c.gcT,s=va(t,n),i=e.globalAlpha;if(ae()){const P=br(r).entree;if(P<=0)return;e.globalAlpha=i*P,eg(e,o,s,I9()),e.globalAlpha=i;return}const a=u8(r);if(a<fV)return;const l=el(r,!1),u=el(Math.max(os,r-L_),!1);if(!(l.r>.5)||!(u.r>.5))return;const d=Bl(s),f=l.r/Mk(),h=hp(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const v=(P,F)=>[d.cx+(P-l.x)/f,d.cy+(F-l.y)/f],[M,b]=v(p,m),[w,A]=v(g,y);e.save(),e.globalAlpha=i*a,e.translate(l.x,l.y),e.scale(f,f),e.translate(-d.cx,-d.cy),eg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:u.r/f*(1+hV),zephyr:!1,lueur:Pk(r)}),e.restore();const C=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(C,L),Math.hypot(E,L),Math.hypot(C,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const fV=.01,hV=.05;function pV(e){const t=D("lavisFond")?.clientHeight||c.height;return wh(e,t).y-G.origine.y}function mV(e,t,n){const o=c.gcChoix;if(c.gcPhase!=="retour"||!o)return;const r=ss();if(ae()){Hg(e,o,va(t,n),U2(r),!0);return}const i=D("lavisFond")?.clientHeight||c.height,a=G.origine.y;Hg(e,o,va(t,n),1,!1,(l,u)=>QR(r,a+u.caseY,i,o.verdict>=0&&l===o.iVrai))}function gV(e,t){const n=c.gcChoix;if(!n)return null;const o=ex(n,n.iVrai,va(e,t)),[r,s]=Hz(n,n.iVrai,o);return{x:r,y:s}}let Ci={masque:"",stick:"",bandeau:""};function yV(e,t,n){if(c.gcPhase!=="retour")return;const o=ss(),r=ae(),s=c.gcChoix,i=D("tawCanvas");if(ko&&s&&i){const u=pV(o),d=ye.page.masque,f=r?U2(o)<=0:u-d>=n;ko.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},f?0:r?Math.round(U2(o)*100)/100:1,!1);const h=r||f||u<=0?"":`linear-gradient(to bottom, transparent ${(u-d).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ci.masque&&(Ci.masque=h,ko.racine.style.maskImage=h,ko.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ci.bandeau&&(Ci.bandeau=a,S8((u,d)=>VR(u,d,o,r)));const l=(r?o>=p8.main?1:0:JR(o)).toFixed(2);if(l!==Ci.stick){Ci.stick=l;const u=D("tawStick");u&&(u.style.opacity=l==="1.00"?"":l)}}function bV(e,t,n){const o=c.gcTube;if(!o||c.gcPhase!=="tube"&&c.gcPhase!=="choix")return!1;const r=va(t,n),s=c.gcChoix;if(!s)return!0;const i=ae(),a=H_(o,i);Hg(e,s,r,a,i);const l=D("tawCanvas");return l&&xV(l).poser(s,{x:l.offsetLeft,y:l.offsetTop,w:t,h:n},a,Gf()),!0}function xV(e){return ko||(ko=oV(e.parentElement??document.body),Yg=rV(e,()=>({ch:c.gcChoix,b:va(c.width,c.height),ouvert:Gf()})),Ou=t=>{const n=c.gcChoix;if(!(!n||!Gf())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")nI(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||oI(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",Ou,!0),ko.racine.addEventListener("click",t=>{Gf()||(t.preventDefault(),t.stopPropagation())},!0),ko)}function Gf(){return c.phase==="play"&&c.gcPhase==="choix"&&!!c.gcChoix&&!!c.gcTube&&Y_(c.gcTube)}function vV(){ko?.retirer(),ko=null,Yg?.(),Yg=null,Ou&&window.removeEventListener("keydown",Ou,!0),Ou=null}function MV(){vV(),Ci={masque:"",stick:"",bandeau:""}}vp(MV);let x,zf=null;function po(e){return zf??e}function wV(e){x=e}let C4=!1,L4=!1;function AV(e,t){if(e===C4&&t===L4)return;C4=e,L4=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Zh(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function kV(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Zh(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;Zh(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function O9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,l]=e(i),[u,d]=e(Math.min(1,i+.01)),[f,h]=e(Math.max(0,i-.01)),p=-(d-h),m=u-f,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,l+m/g*y]),r.push([a-p/g*y,l-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function Q9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);O9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function N9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);O9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Xg(e,t){x.fillStyle=e;for(let n=0;n<4;n++)Q9(t,n);x.fillStyle=Ld(e,.35);for(let n=0;n<4;n++)N9(t,n)}function CV(e,t,n){x.fillStyle=e,Q9(t,n),x.fillStyle=Ld(e,.35),N9(t,n)}function j9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function LV(e){return c.injPhase!=="blink"||Math.floor((c.injT+12-4*e)/6)%2===1?1:.2}function Kg(e,t){if(e.muet)return;const n=w2(e),o=(.3+.7*O((e.life??0)/Math.max(1,e.fuse??1),0,1))*Uc;x.save(),x.globalAlpha=o,x.strokeStyle=V,x.fillStyle=V,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*LV(s);const[l,u]=t(i,a),d=l+i*8,f=u+a*8;x.beginPath(),x.moveTo(l,u),x.lineTo(d,f),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(d,f),x.lineTo(d-i*3+h*2.2,f-a*3+p*2.2),x.lineTo(d-i*3-h*2.2,f-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function mf(e){return e==="mote"?ua:la}function EV(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-G1/2)}function G9(e,t,n,o,r,s=z1.lavis){nC(x,e,t,n,o,r,s)}function z9(e){const{couleur:t,alpha:n}=Tf(e*yr.terniT,Sl);return{couleur:t,alpha:n,queue:Ld(t,js.encre),alphaQueue:n*js.opacite}}function SV(){const e=c.porteur;if(!e)return;const{queue:t,alphaQueue:n}=z9(e.terni);Jz(x,e,t,n)}function PV(){const e=c.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=z9(e.terni);Wz(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,G9(0,0,e.largeur,t,e.a*n),x.restore())}function Zg(e){const t=e.y??0;if(e.t==="bomb"){const o=kd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Cd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function TV(e){const t=e.gc,n=ux(e),o=c.gcT,r=e.x-t.x0,s=Vs(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?zc:po(it):po(V),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&E4(a.poly,r,s);x.fill();for(let a=i?oa:0;a>0;a--){let l=0;for(const u of t.eclats)u.avale<0||V9(eU(u))!==a||(l||x.beginPath(),E4(u.poly,r,s),l++);l&&(x.globalAlpha=n*a/oa,x.fill())}x.globalAlpha=n,Uc=n*lC(e),(e.t==="bomb"||e.t==="bombsq")&&Uc>0&&Kg(e,Zg(e)),Uc=1,x.globalAlpha=1}const oa=8;function V9(e){return Math.max(0,Math.min(oa,Math.round(e*oa)))}function E4(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let Uc=1,fu=1;function ey(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?zc:po(it);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??me;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),Xg(un(mf("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Tf(e.terni,un(la),rr),o=n?n.couleur:un(mf("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Tf(e.terni,un(la),rr),o=n?n.couleur:un(mf("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?CV(o,s,e.branche):Xg(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:un(mf("mote")),alpha:1}:Tf(e.terni,un(ua)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=G1,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=po(it);const n=a6(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=po(V);for(const{cote:n,rect:o}of ns(e,c.height)){const[r,s,i,a]=o,l=Zk(e,n);x.fillRect(r+l,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=po(V),x.strokeStyle=po(V),x.lineWidth=2;const n=kd(e);x.beginPath(),x.arc(e.x,t,n,0,7),qh(e)?x.stroke():x.fill(),Kg(e,Zg(e));return}if(e.t==="bombsq"){x.fillStyle=po(V),x.strokeStyle=po(V),x.lineWidth=2;const n=Cd(e);Zh(e.x-n,t-n,n*2,n*2,3),qh(e)?x.stroke():x.fill(),Kg(e,Zg(e));return}if(e.t==="heart"){const n=e.rare?ua:Sl,o=e.rare&&!ae()?jN(e.battu??0):1,r=(e.s??0)*cx*o;G9(e.x,t,r,n,1,z1.cueilli),e.rare&&(x.globalAlpha=.75*fu,x.strokeStyle=Ld(n,.35),x.lineWidth=.8,x.beginPath(),tC(x,e.x,t,r+Zt.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=po(V),x.strokeStyle=po(V),x.lineWidth=2,kV(e)}function DV(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function S4(e,t,n,o,r){const i=[],a=[];for(let l=0;l<28;l++){const u=l/28*6.2832,d=n*(1+o*(.5+.5*DV(u,r)));i.push(e+Math.cos(u)*d),a.push(t+Math.sin(u)*d)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let l=0;l<28;l++){const u=(l+1)%28;x.quadraticCurveTo(i[l],a[l],(i[l]+i[u])/2,(a[l]+a[u])/2)}x.closePath()}const P4=new WeakMap;function BV(e){const t=Gt()*tn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*tn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=V;const i=t*_P+Rb()*tn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(P4.get(e)??0)+1;P4.set(e,a);const l=Math.min(1,a/60),u=l*l*(3-2*l),d=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>d)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(d-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const f=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,S4(e.x,e.y,t*f*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,S4(e.x,e.y,t*f,.22,n*.9),x.fill(),x.globalAlpha=1}function T4(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=_e,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=V,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=V,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function J9(e,t,n=1){T4(2,-5,e,t,n),T4(2,5,e,t,n)}function RV(){x.strokeStyle=_e,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function D4(e,t,n,o,r,s,i,a,l,u,d){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=l,x.strokeStyle=V,x.lineWidth=1,x.lineJoin="round",x.fillStyle=b0(_e,Ge.papier),Zh(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const f=u-e,h=d-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=AN(n,o,(f*p-h*m)/g,(f*m+h*p)/g);y&&(x.fillStyle=_e,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=Ox(r),x.fillStyle=V,x.textAlign="left",x.textBaseline="middle";const v=x.measureText($u[0]).width,M=x.measureText($u[1]).width,b=-Cg(s,v,M,r)/2;for(const w of yN(s,v,M,r))x.fillText($u[w.i],b+w.x,.5);x.restore()}function Ox(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function FV(){if(c.apercu)return;const{bulles:e}=c.peur,t=ae(),n=t?MN(Mp()):0;if(t?n===0:e.length===0)return;x.save(),x.font=Ox(Ge.corps);const o=x.measureText($u[0]).width,r=x.measureText($u[1]).width;if(t){const s=Cg(n,o,r,Ge.corps)+2*wN,i=bL(c.birdX,c.birdY,s,c.width);D4(i.x,i.y,s,i.h,Ge.corps,n,0,1,1,i.tx,i.ty)}else{const s=Cg(1,o,r,Ge.corps);for(const i of e){const a=vN(i,s,c.width,c.height);D4(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function B4(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=Ox(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=_e,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=V,x.fillText(e,0,.5),x.restore()}function $V(){if(!c.apercu){if(ae()){const e=DN(bL(c.birdX,c.birdY,0,c.width).h);e&&B4(e.texte,e.x,e.y,Bt.corps,0,1,1);return}for(const e of c.avale.chiffres){const t=TN(e);B4(xL(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function qV(){const e=c.cueillette;if(!e||ae())return;const t=JN(e.age);t!==null&&ey({t:"heart",x:e.x+(c.birdX-e.x)*t,y:e.y+(c.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?ua:Sl,o=VN(e.age);for(const r of e.rare?GN(e.age):o?[o]:[])x.strokeStyle=b0(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(c.birdX,c.birdY,r.r,0,7),x.stroke()}const Ya=[2,80,87],Vf=[40,171,186],_V=[74,145,159],_0=()=>rp(_V),ty=[1,99,111],R4=[24,102,113],W9=[15,109,122],IV=[171,211,235],UV=[3,79,88],hn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,OV=18;function nn(e,t){const n=1/(bi()||1),o=Math.min(255,(Ya[0]+(Vf[0]-Ya[0])*e)*n),r=Math.min(255,(Ya[1]+(Vf[1]-Ya[1])*e)*n),s=Math.min(255,(Ya[2]+(Vf[2]-Ya[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Qx(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function _s(e,t,n,o,r=[],s=0){const a=[];for(let l=0;l<34;l++){const u=l/34*6.2832,[d,f]=r.length?mD(u,r,s):[0,0],h=e*(1+t*(.5+.5*Qx(u+o,n))*(1-d)+f);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function e1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Is(e,t=!0){const n=e.length,o=e1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=e1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function F4(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const l=(a+1)%i,u=a/i*6.2832,d=O((.5+.5*Qx(u-n*1.7,t*1.4))*o,0,1),f=e1(e,a===0?i-1:a-1,a),h=e1(e,a,l),p=e[a];x.strokeStyle=nn(d,r*(.42+.58*d)),x.lineWidth=s*(.55+.95*d),x.beginPath(),x.moveTo(f[0],f[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let Gm=null;function QV(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function NV(){if(c.bouOn){const e=c.bouPh,t=Z.r,n=Z.dur-c.bouT-(ae()?0:Z.ondeImplo),o=O(n/OV,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(c.bouT<=Z.endWin){const b=c.bouT/Z.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(c.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const l=c.birdX+(Math.random()-.5)*1.2,u=c.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(l,u);const d=Math.sin(e*.21)*.22;x.rotate(d),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const f=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,f);h.addColorStop(0,hn(_0(),0)),h.addColorStop(.66,hn(_0(),(.06*r).toFixed(3))),h.addColorStop(.88,hn(ty,(.18*r).toFixed(3))),h.addColorStop(1,hn(ty,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,f,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=c.bouChocs,y=_s(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,d);x.fillStyle=nn(.06,.2*r),Is(y),Is(_s(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const v=_s(t*p,.3+a,e*.85+.6,m,g,d),M=_s(t*.84,.24,e*1.05+2.4,-m*1.6,g,d);x.fillStyle=nn(.22,.42*r),Is(v),Is(M,!1),x.fill("evenodd"),F4(v,e*.85,m,i,r,1.1),F4(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*Qx(w,e*.7+b*.13),C=(.86+.04*Math.sin(e*.9+b))*t,E=C+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),T=O(A*i,0,1);x.strokeStyle=nn(T,(.1+.3*T)*r),x.lineWidth=.4+.5*A,x.beginPath(),x.moveTo(Math.cos(w)*C,Math.sin(w)*C);const S=w+L,P=(C+E)/2;x.quadraticCurveTo(Math.cos(S)*P,Math.sin(S)*P,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),x.stroke()}Gm??=QV();for(const b of Gm){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=O((w-.76)/.4,0,1)*i;x.fillStyle=nn(A,(.22+.55*A)*r),x.beginPath(),x.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),x.fill()}x.restore()}else Gm=null;XV(),ZV(),eJ(),nJ()}function jV(e,t){const n=c.bouFond;if(n<=0)return;const o=c.bouOn&&!ae()?.85+.15*Math.sin(c.bouPh*1.6):1;x.fillStyle=hn(_0(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,hn(R4,0)),r.addColorStop(1,hn(R4,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const GV={bleue:ni,rouge:El};function zV(){if(!ae())for(const e of c.nueeGrains){const t=e.cote==="bleue"?c.nueeBleue:c.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=b0(un(GV[e.cote]),Number((tt.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function VV(){if(!c.bouOn||c.bouFond<.02)return null;const e=x.createRadialGradient(c.birdX,c.birdY,Z.r*.8,c.birdX,c.birdY,Z.chaleurR);return e.addColorStop(0,hn(Vf,.95)),e.addColorStop(.25,hn(_0(),.8)),e.addColorStop(.6,hn(ty,.35)),e.addColorStop(1,hn(W9,0)),e}function JV(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function WV(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??me;return Math.abs(O(c.birdX,e.x,e.x+n)-c.birdX)<t}return Math.hypot(e.x-c.birdX,(e.y??0)-c.birdY)<t+20}function HV(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function YV(e){const t=e.bouFis;if(!t)return;const n=O((t.t+1)/Z.fisDur,0,1),o=e.w??me,r=HV(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of ns(e,c.height)){const[i,a,l,u]=s;x.rect(i,a,l-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let l=e.x+o/2+(r()-.5)*o*.4,u=t.y;const d=[[l,u]];for(let f=0;f<5;f++)u+=i*a/5*(.6+r()*.8),l=O(l+(r()-.5)*o*.7,e.x+1,e.x+o-1),d.push([l,u]);for(const[f,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=nn(h,p),x.lineWidth=f,x.beginPath(),d.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function XV(){if(c.bouOnde<0||!c.bouOn||ae())return;const{birdX:e,birdY:t,width:n,height:o}=c,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=c.bouPh,i=Z.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",c.bouOnde<Z.ondeImplo){const a=c.bouOnde/Z.ondeImplo,l=Math.pow(a,2.2),d=Math.max(e,n-e,t,o-t)*1.02*(1-l)+i*.6*l;if(Is(_s(d,.08,s*.9,s*.3)),x.strokeStyle=nn(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const f=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,hn(IV,(.85*f).toFixed(3))),h.addColorStop(.5,hn(_0(),(.45*f).toFixed(3))),h.addColorStop(1,hn(W9,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(c.bouOnde-Z.ondeImplo)/Z.ondeExplo,l=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*l;Is(_s(u,.1,s*.9,s*.3)),x.fillStyle=nn(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=nn(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const d=1-Math.pow(1-a*.82,3);Is(_s(i+(r-i)*d,.14,s*1.1+2,-s*.4)),x.strokeStyle=nn(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function KV(e,t){if(e===0){j9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function ZV(){if(c.bouTroph.length){x.save();for(const e of c.bouTroph){const t=e.lache?O(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),KV(e.forme,e.s),x.globalAlpha=t,x.fillStyle=V,x.fill(),x.fillStyle=nn(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function eJ(){if(c.bouParts.length){x.save(),x.lineCap="round";for(const e of c.bouParts){const t=O(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=nn(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=it):(x.globalAlpha=1,x.fillStyle=nn(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function tJ(){if(c.bouParts.length){x.save(),x.lineCap="round";for(const e of c.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?hn(UV,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function nJ(){if(c.bouPop<0)return;const e=c.bouPop/g6,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(c.bouPopR*1.05-Z.r)*t;x.save(),x.translate(c.bouPopX,c.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=nn(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),Is(_s(n,.2,c.bouPop*.2,c.bouPop*.05)),x.strokeStyle=nn(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function oJ(){const{braise:e}=c;if(!e)return;x.save();const t=un(la);x.fillStyle=t;for(const o of Sb(e,rr))x.globalAlpha=o.a,x.beginPath(),x.arc(o.x,o.y,o.d,0,7),x.fill();x.globalAlpha=1;const n=e.trem!==void 0&&!ae()?z6(e.trem,rr):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy),x.rotate(e.rot),Xg(t,e.s),x.restore()}function rJ(){const{relic:e}=c;if(!e)return;x.save();const t=un(ua);if(!c.injecting){x.fillStyle=t;for(const r of Sb(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ae()?z6(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=EV(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=G1,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function sJ(){const{ondes:e,motesRejetees:t}=c;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=un(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=un(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function iJ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function aJ(){if(c.shards.length){x.save();for(const e of c.shards){let t=O(e.s/6,.25,1);if(e.a!==void 0&&(t*=O(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of iJ(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?_b(e.col):V,x.fill(),x.restore()}}x.restore()}}function cJ(){if(c.pulses.length){x.save(),x.strokeStyle=V,x.lineWidth=1.5;for(const e of c.pulses){if(e.life<=0)continue;const t=e.life/SA;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(c.width/2,c.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function lJ(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=O(O(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let zm=!1;function uJ(){x.globalAlpha=1;for(const e of EQ(c.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>f6(i.glycine??0,i.life/i.maxLife*WC(i)*h6(H1,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:l}of e.arrets)i.addColorStop(a,s(l));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],l)=>l?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function dJ(){const e=c.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=fR(c.gcT);if(t<=.01)return;const n=Wc(hr(),ri()),o=at.lisere.largeur;for(let r=oa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of c.obs)if(!(a.dead||zr(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?V9(ux(a)):oa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&qh(a))!==s)){for(const u of qI(a,c.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let d=2;d<u.length;d+=2)x.lineTo(u[d],u[d+1]);x.closePath(),i++}}i&&(x.globalAlpha=at.lisere.force*t*r/oa,x.lineWidth=s?ax+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function H9(e){if(c.apercu||c.spectateur)return;if(x.globalAlpha=c.injPhase==="blink"?e?1:.2:1,x.fillStyle=V,x.strokeStyle=V,x.lineWidth=1.5,c.injecting&&c.injPhase!=="blink"){x.globalAlpha=1;return}if(fJ()||pJ()){x.globalAlpha=1;return}const t=c.dlLock?c.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!zm){zm=!0,x.save(),x.translate(c.birdX,c.birdY),x.scale(t,t),x.translate(-c.birdX,-c.birdY),H9(e),x.restore(),zm=!1;return}const n=H$();if(c.dlBoule>0||n>0){wJ(c.dlBoule,n);return}let o=!1;if(c.stunTimer>0)o=Math.floor(c.smokeTimer/6)%2===1;else if(c.slowActive&&c.slowTimer<60){const h=Math.max(2,Math.round(c.slowTimer/5));o=Math.floor(c.smokeTimer/h)%2===1}const r=c.rebuildT>0?1-c.rebuildT/CA:1;if(c.rebuildT>0){x.save(),x.fillStyle=V;for(let h=0;h<11;h++){const p=h*.5712+r*.9,m=(1-r)*(30+h*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const g=2.2+h*7%5*.5;x.save(),x.translate(c.birdX+Math.cos(p)*m,c.birdY+Math.sin(p)*m),x.rotate(p+r*3),j9(0,0,g),x.fill(),x.restore()}x.restore()}x.save(),x.translate(c.birdX,c.birdY);const s=ql();if(x.rotate(s.rot),x.scale(s.sx,s.sy),c.rebuildT>0){const h=r-1,m=.55+.45*(1+2.70158*h*h*h+1.70158*h*h);x.scale(m,m),x.globalAlpha*=Math.min(1,r*1.9)}const i=ae(),a=c.gcPhase==="montee"?Y9(c.gcT,i):0,l=c.gcPhase==="montee"?Nx(c.gcT,i):0;a>Js&&(x.save(),Kh(x,a));const u=qN(s.rot,i);u?(x.beginPath(),lD(s.queue).forEach((h,p)=>{const[m,g]=u(h);p?x.lineTo(m,g):x.moveTo(m,g)}),x.closePath()):Y1(x,s.queue),o?x.stroke():x.fill();const d=c.gcPhase==="montee"?R2(c.gcT):0;if(d>.004&&!o){const h=x.globalAlpha;x.globalAlpha=h*d,x.lineWidth=Jb,x.strokeStyle=Wc(hr(),ri()),x.stroke(),x.globalAlpha=h,x.strokeStyle=V,x.lineWidth=1.5}a>Js&&x.restore();const f=l>Js;if(f){x.save();const h=c.gcPhase==="montee"?d0(c.gcT):0;q9(x,l,Ux(h),bp(h))}if(c.stunTimer>0)x.strokeStyle=V,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{c.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const h=c.cueillette!==null&&WN(c.cueillette.age),p=c.gcPhase==="montee",m=p?d0(c.gcT):fL(i);if(h)RV();else if(m>.01){const g=p?X9(el(c.gcT,i),c.birdX,c.birdY,1,m):gN(...Qh(c.lookX,c.lookY),i),y=u?(v,M)=>{const[b,w]=u([v,M],$n.yeux);return[b-v,w-M]}:void 0;ad(x,Math.max(s.ouv,Math.min(1,m*3)),m*(p?1:Ge.yeux),g,y)}else{const[g,y]=Qh(c.lookX,c.lookY);J9(g,y,s.ouv)}}f&&x.restore(),x.restore(),x.globalAlpha=1}function Y9(e,t){return e<Ba?M0(Math.max(0,e-Ie.relais),t):M0(e,t)}function Nx(e,t){return e<Ba?f5(Math.max(0,e-Ie.relais),t):f5(e,t)}function fJ(){if(c.gcPhase!=="effondrement"&&c.gcPhase!=="entree")return!1;const e=ae(),t={x:c.birdX,y:c.birdY},n=Xb(e),o=Zb(c.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Vm(o,0,o.alpha*(1-o.roule)),o.roule>0&&Vm(o,1,o.alpha*o.roule),!0;const r=c.gcT,s=Wc(hr(),ri());_9(x,r,o.x,o.y,o.echelle,c.height,s);const i=px(r)>.01;return Vm(o,o.roule,o.alpha,Y9(r,!1),i),i&&hJ(o,t,n),!0}function hJ(e,t,n){const o=c.gcT,r=d0(o),s=ql(),i=1-e.roule,a=Math.cos(s.rot*i),l=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,d=(1+(s.sy-1)*i)*e.echelle,f=Ux(r).map(([g,y])=>[e.x+g*u*a-y*d*l,e.y+g*u*l+y*d*a]),h=iV(t,n,E_()),p=hU(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},f,h);if(!p)return;const m=Nx(o,!1);m>=v0||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>sV(x,g,y,r,m)),x.restore())}function pJ(){if(c.gcPhase!=="retour")return!1;const e=ss(),t={x:c.width/3,y:c.height*.5},n={x:c.birdX,y:c.birdY},o=ae()?zR(e,t,n):GR(e,gV(c.width,c.height)??t,t,n);return o&&mJ(o),!0}function mJ(e){const t=ql();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),Y1(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,Eb(x,e.roule,Wr,t.queue)}x.fillStyle=V,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*ye.reserve.filLarg)/n,x.strokeStyle=V,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=hr();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=Qh(c.lookX,c.lookY);J9(r,s,t.ouv)}else ad(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function Vm(e,t,n,o=0,r=!1){if(o>=v0)return;const s=ql(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>Js;a&&(x.save(),Kh(x,o)),x.fillStyle=V,Eb(x,t,Wr,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=Jb/e.echelle,x.strokeStyle=Wc(hr(),ri()),x.stroke(),x.globalAlpha=n),a&&x.restore();const l=e.croise||!c.gcTube?0:br(c.gcT).entree,u=d0(c.gcT),d=e.croise?0:Nx(c.gcT,!1);l<1&&!r&&d<v0&&(x.globalAlpha=n*(1-l),d>Js&&(x.save(),q9(x,d,Ux(u),bp(u))),ad(x,Math.max(s.ouv,Math.min(1,u*3)),u,X9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),d>Js&&x.restore()),x.restore(),l>0&&c.gcTube&&(x.save(),x.globalAlpha=n*l,a&&Kh(x,o,e.x,e.y,e.echelle),pk(x,e.x,e.y,Wr*e.echelle,{balle:c.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Wc(hr(),ri()),liseA:e.lisere}),x.restore())}function X9(e,t,n,o,r){const[s,i]=Qh(c.lookX,c.lookY),a=e.x-t,l=e.y-n,u=Math.hypot(a,l)||1;return hL(s,i,a/u*o,l/u*o,r)}function gf(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const gJ=[-2.05,-1.35,-.7,-.05,.6,1.25],yJ=[-1.75,-.85,.25],bJ=10,xJ=8,vJ=60;function MJ(e,t,n){if(n<=.02)return;const o=c.dlPeurT,r=e+4;x.save(),x.strokeStyle=V,x.lineCap="round",x.lineWidth=1,gJ.forEach((s,i)=>{if((Math.floor(o/xJ)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,yJ.forEach((s,i)=>{const a=vJ,l=(o+i*a/3)%a,u=l*30/a,d=9+u*.25,f=r+Math.cos(s)*d,h=t+Math.sin(s)*d+u*u*.03;x.globalAlpha=n*(1-l/a),x.fillStyle=_e,x.beginPath(),x.moveTo(f,h-3),x.quadraticCurveTo(f+1.6,h-.6,f,h+1.3),x.quadraticCurveTo(f-1.6,h-.6,f,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function wJ(e,t){const n=ee.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:l,rot:u,sx:d,sy:f}=WD(e),h=t*(1-o),p=c.dlPeurT,m=c.birdX+(gf(p*1.3)-.5)*2.4*h,g=c.birdY-l+(gf(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/bJ),v=gf(y)*Math.PI*2,M=.55+.45*gf(y+71),b=[c.lookX+(Math.cos(v)*M-c.lookX)*h,c.lookY+(Math.sin(v)*M-c.lookY)*h],w=Math.sin(Math.PI*a),A=d*(1+.22*w),C=f*(1-.18*w);if(HD(x,m,g,u,r,c.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(A,C),x.rotate(u),x.fillStyle=V,Eb(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),ad(x,1-o,h,b),x.restore()}x.restore(),MJ(m,g,h),a>0&&jz(x,c.birdX,c.birdY,n*(1+.1*w),c.dlRot,a)}function Dp(){const{width:e,height:t}=c;if(x.clearRect(0,0,e,t),lV(e,t),bV(x,e,t)){y3();return}mV(x,e,t),jV(e,t),tJ(),zV(),FV();const n=c.injPhase==="blink"&&Math.floor(c.injT/6)%2===1;n&&(x.globalAlpha=.2),dJ();const o=VV();for(const r of c.obs){if(r.dead||zr(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){TV(r);continue}r.gc&&(fu=ux(r),Uc=fu*lC(r),x.globalAlpha=fu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=bb(r),l=xb(r),u=r.tnS??1;x.save(),x.translate(a,l),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-l)}ey(r);const i=r.bouChaud??0;if(i>0||o&&JV(r)&&WV(r)){const a=x.globalAlpha;i>0?(zf=nn(i,1),x.globalAlpha=a*i):(zf=o,x.globalAlpha=a*c.bouFond),ey(r),zf=null,x.globalAlpha=a}r.bouFis&&YV(r),s&&x.restore(),r.gc&&(fu=1,Uc=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of c.eclatsFente)x.globalAlpha=O(r.life/We.eclatVie,0,1),x.fillStyle=V,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,c.tn&&BV(c.tn),c.slowActive&&(x.globalAlpha=.06,x.fillStyle=un(ni),x.fillRect(0,0,e,t),x.globalAlpha=1),c.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${c.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),AV(c.injPhase==="blink",c.injPhase==="blink"&&Math.floor((c.injT+9)/6)%2!==1),sJ(),oJ(),rJ(),ZG(x),aJ(),cJ(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of c.floats)x.globalAlpha=O(r.life/42,0,1),x.fillStyle=r.col||BA,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",uJ();for(const r of c.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?zc:r.pouvoir===void 0?iD(i):un(dN(r.pouvoir));const a=r.bulle?MQ(r):1,l=r.life/r.maxLife*a*h6(r.a??H1,i);if(r.bulle){const u=LQ(l,s),d=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[f,h]of u.arrets)d.addColorStop(f,f6(i,h));x.globalAlpha=1,x.fillStyle=d,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=l,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}lJ(c.slowMotes,un(ni)),_z(x),SV(),qV(),$V(),R_(x,e,t),H9(n),PV(),NV(),y3(),$z(),qb(x,ri()),yV(x,e,t)}const $4=24,q4=8;function AJ(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+$4,l=n-Se-$4;for(let u=t*.2;u<=t*.4;u+=q4)for(let d=a;d<=l;d+=q4){let f=1/0;for(const p of e)if(!p.dead&&(f=Math.min(f,kJ(p,p.x-s,u,d,n,o)),f<=i.champ))break;const h=-.02*Math.abs(d-n/2);f+h>i.champ&&(i={x:u,y:d,champ:f+h})}return{x:i.x,y:i.y,champ:i.champ}}function kJ(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:f}of ns({...e,x:t},r))a=Math.min(a,CJ(n,o,f));const l=e.cy??0,u=(e.gap??0)/2-Se,d=Math.max(0,Math.abs(o-l)-u);return t>n&&d>0&&(a=Math.min(a,t-n-d/Ns*s)),a}if(e.t==="gate"){const a=e.cy??0,l=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+l),Math.hypot(n-t,o-a-l))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function CJ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let Ai=null,_4=null;function K9(){if(Ai)return Ai;const e=k("tawCanvas");return Ai=ob(e,(t,n)=>{c.width=t,c.height=n,c.birdX=O(c.birdX,Se,t-Se),c.birdY=O(c.birdY,en+Se,n-en-Se)}),wV(Ai.ctx),c.width=Ai.width,c.height=Ai.height,Ai}const Z9=BP(()=>eE());function LJ(){const e=AA(),t=e?performance.now():0;Dp(),e?.("vol",performance.now()-t)}function lo(){return _4??=mi({step:Z9.pas,draw:LJ}),_4}const I4=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function eE(){if(!c.apercu)return h4();const e=I4.map(n=>c[n]),t=h4();return I4.forEach((n,o)=>{c[n]=e[o]}),t}const EJ=40;function SJ(e){Vx({garderTenue:!0},!0),Bp(),c.apercu=!0,e&&PJ(e(c.width,c.height)),lo().start()}function PJ({obs:e,allure:t}){c.obs=e.filter(o=>o.x>-80&&o.x<c.width+80),c.currentSpeed=t;let n=-1/0;for(const o of c.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>c.width-70*t&&(c.couloirCD=70);c.spawnTimer=Math.max(c.spawnTimer,(n-c.width+EJ)/t),Dp()}function TJ(e){if(!c.apercu)return;const t=AJ(c.obs,c.width,c.height,c.currentSpeed,e);c.birdX=t.x,c.birdY=t.y}function DJ({garderTenue:e=!1}={}){c.apercu&&(c.apercu=!1,aE(),(Qs.actif||Gx!==null)&&(rd(c,null),f9()),(!e||!B9())&&T9(),zx(),op())}function jx(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function tE(){c.injecting||c.apercu||c.phase!=="play"||(c.phase="paused",lo().stop(),Tp(),D("tawPauseOverlay")?.classList.add("on"),jx(!0))}function nE(){c.injecting||c.phase!=="paused"||(c.phase="play",D("tawPauseOverlay")?.classList.remove("on"),jx(!1),lo().start())}function ny(){c.injecting||c.apercu||(c.phase==="play"?tE():c.phase==="paused"&&nE())}function poe(){return c.injecting||c.apercu||c.phase!=="play"?!1:(c.phase="paused",lo().stop(),Tp(),!0)}function moe(){c.phase==="paused"&&(c.phase="play",lo().start())}function goe(){return c.phase!=="paused"||(c.phase="play",eE(),Dp(),c.phase!=="play")?!1:c.injecting?(lo().start(),!1):(c.phase="paused",!0)}function yoe(e){Z9.regler(e)}let Gx=null;function boe(e){Gx=e}function BJ(){c.apercu||Ib()&&(c.slowActive=!0,c.slowTimer=cb,ZQ())}let Jf=0;const RJ=["left","top","width","height"];function oE(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function rE(e){for(const t of RJ)e.style.removeProperty(t)}function t1(){Jf&&window.clearTimeout(Jf),Jf=0;const e=k("tawStage");e.classList.remove("part","revient"),rE(e)}function FJ(){t1();const e=k("tawStage"),t=()=>{t1(),e.classList.remove("show"),Bp()};if(!oE(e))return t();e.classList.add("part");const n=nb(e);if(!(n>1))return t();Jf=window.setTimeout(t,n)}let Wf=0;function Qu(){Wf&&window.clearTimeout(Wf),Wf=0;const e=k("tawResult");e.classList.remove("part"),rE(e)}function $J(){Qu();const e=k("tawResult"),t=e.classList.contains("show")&&oE(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=nb(e);return n>1?(Wf=window.setTimeout(Qu,n),!0):(Qu(),!1)}const sE="distance",iE="duree",U4={libre:"Vol terminé",jour:"Vol du jour"};function qJ(){c.phase="over",c.live=!1,lo().stop(),Dx(),xp(),c.souffle=0;const e=Math.floor(c.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,Qs.actif){const n=Qs.finir(e);qo("#tawResult .g-over-title").textContent=U4.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Qs.resultat().meilleur}`)}else{const n=nm("zephyr",e);nm(sE,c.progress);const o=Math.floor(c.dureePas/jo);nm(iE,o),mt.noterVol({duree:o,score:e,distance:c.progress}),qo("#tawResult .g-over-title").textContent=U4.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Lu("zephyr")}`)}FJ(),Qu(),k("tawResult").classList.add("show")}function Bp(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function zx(){D("tawStick")?.classList.add("on")}function _J(){lo().stop(),Il(),Dx(),xp(),tb(null),H.jour(!1),c.apercu=!1,c.phase="idle",c.live=!1,Tp(),t1(),Qu(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),Bp()}function aE(){const e=Qs.commencer();tb(e??Gx),H.jour(e!==null),CP()}function IJ(){tb(null)}function Vx({garderTenue:e=!1}={},t=!1){const n=$J();t1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=K9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Il(),Dx(),xp(),t?IJ():aE(),WT(),jQ(),yF(),k9(),f9(),c.phase="play",c.live=!0,(!e||!B9())&&T9(),ir("tawScore",0),ir("tawSouffle",0),fd(!1),Jr(),P8(),zx(),D("tawPauseOverlay")?.classList.remove("on"),jx(!1)}function cE(){lo().start()}function lE(e={}){Vx(e),cE()}function UJ(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+c.birdX,y:e.top+c.birdY}}function OJ(){VG(),Dp()}function QJ(){lo().stop(),c.phase="suspended"}function NJ(e,t=0,n=0,o=e){nz(),D("tiScoreSlot")?.classList.remove("on"),k9();const r=o?vA(c.mise,n):0;c.mise=0;const s=Math.floor(c.score);c.score+=r,c.souffle=0,e&&c.defisGagnes++,Jr(),c.relicTimer=EA,c.invulnTimer=80,c.stunTimer=0,c.rebuildT=0,W1(),RG(c.birdX,c.birdY,t);const i=Math.round(LA*60);c.tnTimer=Math.max(c.tnTimer,i),c.dlTimer=Math.max(c.dlTimer,i),c.svTimer=Math.max(c.svTimer,i),c.gcA=Math.max(c.gcA,c.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),zx(),lo().stop();const a=t>0?t:0;let l=!1;const u=()=>{l||(l=!0,c.phase="play",c.live=!0,lo().start())};let d=a<=0,f=!o;const h=()=>{d&&f&&u()};if(a>0&&setTimeout(()=>{d=!0,h()},a),e||(c.mult=1,fd(!1)),!o){cu(0),ir("tawScore",Math.floor(c.score)),Jr(),h();return}c.phase="cashing",c.live=!1;const p=Math.floor(c.score),m=D("tawSouffle");cu(r),m&&ot.suivre(m);const g=t>0?Math.max(200,t-lj):1500,y=performance.now(),v=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);ir("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ot.setValue(A),cu(A),m&&ot.suivre(m),b<1){requestAnimationFrame(v);return}ir("tawScore",p),ot.setValue(0),cu(0),ot.home(()=>{f=!0,h()})};requestAnimationFrame(v)}let O4=!1;function jJ(){if(O4)return;O4=!0,K9(),M8({onDeath:qJ,onRelicCaptured:HG,onStake:(t,n,o)=>{Bp(),ot.start(t,n),requestAnimationFrame(()=>ot.toEl("tiScoreSlot")),n>1?ot.porterFerveur(v9(t,n)):ot.setMult(o)}}),xz({togglePause:ny,activateSlow:BJ,fireTirage:uz}),k("tawAgainBtn").addEventListener("click",()=>lE());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),ny()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),nE())}),rb(()=>{c.phase==="play"&&tE()}),op()}function GJ(e){c.gaugesHeld=e}const _t={install:jJ,start:lE,preparer:Vx,envol:cE,placeDeDepart:UJ,apercu:SJ,choisirDepart:TJ,finApercu:DJ,stop:_J,suspend:QJ,togglePause:ny,resumeFromInjection:NJ,arreterSpectateur:Il,holdGauges:GJ,nameInfo:dz,hideName:OJ,features:w8};function Cn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function oy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let l=1;l<=o;l++){const u=r[l-1]+(e[i-1]===t[l-1]?0:1),d=r[l]+1,f=s[l-1]+1;s[l]=Math.min(u,d,f)}const a=r;r=s,s=a}return r[o]}function zJ(e,t,n){return n?!!(Cn(e)===n||t.some(o=>Cn(o)===n)||n.length>=4&&(oy(n,Cn(e))<=2||t.some(o=>{const r=Cn(o);return r.length>=4&&oy(n,r)<=2}))):!1}function VJ(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function uE(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const JJ=5,WJ=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function xi(e){return Math.max(1,Math.min(JJ,e|0))}function HJ(e,t){e&&(t!=null&&(e.textContent=String(t)),ca(e,"juice-pop"))}function YJ(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function Jx(e){return e?.querySelector(":scope > .juice-combo")??null}function Td(e,t,n=!1){if(!e)return;let o=Jx(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=xi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ca(o,"bump"),n&&ca(o,"shake")}function dE(e,t){Jx(e)?.classList.toggle("warn",t)}function _a(e){const t=Jx(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function XJ(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ia(e){const t=e.combo??0,n=xi(t);if(e.scoreEl&&e.scoreValue!=null&&HJ(e.scoreEl,e.scoreValue),e.host&&Td(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&YJ(o,r,s);const i=WJ.find(a=>a.at===t);i&&XJ(i.label)}let Jm=null;function fE(){return Jm??=eb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Jm=null,e}),Jm}const KJ=`[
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
]`,ZJ=`{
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
}`,eW=`{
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
`,Yo=JSON.parse(KJ),tW=JSON.parse(ZJ),nW=JSON.parse(eW);function hE(e){return tW[e]??null}function oW(e){return nW[e]??null}function hu(e){return e!==""&&e!=="—"}function rW(e){return hu(e)?e.split(" et "):[]}const Q4={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function sW(e,t){return Q4[e.kind]===Q4[t.kind]}function N4(e,t){return Cn(e.title)===t||e.accepted.some(n=>Cn(n)===t)}function iW(e,t,n){return zJ(e.title,e.accepted,t)?N4(e,t)?!0:!n.some(o=>o!==e&&N4(o,t)):!1}function Ua(e,t){k(e).addEventListener("click",()=>{H.active||t()})}const n1=new Set;function pE(e){return n1.add(e),()=>n1.delete(e)}function xoe(e){for(const t of n1)e?t.figer():t.rendre()}function voe(){for(const e of[...n1])e.ecouler()}function Dd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function l(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(l(p),p<=0){d(),n();return}o=requestAnimationFrame(u)}function d(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const f={start(h){d(),h&&(r=Date.now(),s=0,i=!0,l(1),o=requestAnimationFrame(u))},stop:d,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return pE({figer(){!i||s||(f.pause(),a=!0)},rendre(){a&&(a=!1,f.resume())},ecouler(){i&&(a=!1,l(0),d(),n())}}),f}const Wm=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],aW=["1","2","3","4","5","6","7","8","9","0"],cW=["W","X","C","V","B","N","'","-"],Wx="⌫",j4="123",lW="ABC";function uW(e,t){return t===Wx?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Xa(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Wx&&n.setAttribute("aria-label","Effacer"),n}function yf(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function mE(e,t){const n=yf(Wm[0].map(l=>Xa(l))),o=Xa(j4,"large");e.append(n,yf(Wm[1].map(l=>Xa(l))),yf([...cW.map(l=>Xa(l)),Xa(Wx,"large")]),yf([o,Xa(" ","espace")]));let r=!1;const s=()=>{r=!r;const l=r?aW:Wm[0];Array.from(n.children).forEach((u,d)=>{const f=l[d];u.dataset.k=f,u.textContent=f}),o.textContent=r?lW:j4};e.addEventListener("click",l=>{const u=l.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const d=u.dataset.k;if(d==null)return;const f=uW(t.value,d);f!==t.value&&(t.value=f,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(sd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const dW="(orientation: landscape) and (max-height: 500px)",cr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},gE=42,fW=24,Oc=e=>Math.min(1,Math.max(0,e)),ry=e=>e*e*(3-2*e),yE=e=>1-(1-e)**3;function Gi(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function bE(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function xE(){return matchMedia(dW).matches}function hW(e,t,n,o=cr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Oc((e-t*s)/r)}function pW(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,gE-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function vE(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function ME(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Hx(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function mW(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function wE(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=l=>{t=n>t?Math.min(n,t+l/cr.duree):Math.max(n,t-l/cr.retour)},i=mi({step(){return s(1e3/jo),t!==n},draw:r}),a=l=>{n=l,bE()?(t=l,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){xE()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*cr.retour):0,pas(l){s(l),r()}}}function gW(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Gi(e,s,1)*t,y:Gi(e,s,2)*n,rayon:n*.5+Gi(e,s,4)*n*.45,retard:Gi(e,s,3)*.32}))}function yW(e,t){const{style:n}=e.el;if(t<=0){AE(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-ry(Oc((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(cr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Hx(n);return}n.filter=`blur(${(ry(Oc(t*1.7))*cr.flou).toFixed(2)}px)`,ME(n,vE(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*yE(Oc((t-o.retard)/.62))}))))}function AE(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Hx(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function kE(e,t){let n=[];return wE({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=pW(s,o.clientWidth).map(i=>{const a=r[i],l=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const d=a.offsetWidth*.62+10,f=a.offsetHeight*.9+10;return u.style.left=`${l.x-d}px`,u.style.top=`${l.y-f}px`,u.style.width=`${d*2}px`,u.style.height=`${f*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:gW(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>yW(r,hW(o,s,n.length)))},rendre(){for(const o of n)AE(o),o.eau.remove();n=[]}})}function bW(e,t,n=fW){const[o,r,s,i]=e,a=Math.max(s,i)/7,l=[];for(let d=0;d*a<i;d++)for(let f=0;f*a<s;f++){const h=o+(f+.3+Gi(d,f,7)*.4)*a,p=r+(d+.3+Gi(d,f,8)*.4)*a;t(h,p)&&l.push({x:h,y:p,i:l.length})}if(!l.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(l.length/n);return l.filter((d,f)=>f%u===0)}function xW(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function vW(e,t){let n=null,o=[];return wE({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,l=0,u=1]=i,d=n.clientWidth||n.getBoundingClientRect().width,f=d/u,h=Math.max(r[2],r[3])/7*f,p=bW(r,xW(s)).map(v=>({...v,px:(v.x-a)*f,py:(v.y-l)*f})),m=p.map(v=>Math.hypot(d-v.px,gE-v.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((v,M)=>({x:v.px,y:v.py,rayon:h*(.9+Gi(v.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-cr.ecart);n.style.opacity=(1-ry(Oc((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(cr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),ME(n.style,vE(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*yE(Oc((r-i.d*cr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Hx(n.style),delete n.dataset.eau),n=null,o=[]}})}const o1=new WeakMap;function CE(e){const t=o1.get(e);t!==void 0&&clearTimeout(t),o1.delete(e)}function LE(e){CE(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Rp(e,t=!1){CE(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!xE()||bE()){e.classList.remove("part"),te(e);return}e.classList.add("part"),o1.set(e,setTimeout(()=>{o1.delete(e),e.classList.remove("part"),te(e)},cr.listePart))}const MW={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function wW(e,t,n,o=Math.random){const r=MW,s=[],i=(u,d,f,h,p)=>s.every(m=>u+f+p<=m.x||m.x+m.w+p<=u||d+h+p<=m.y||m.y+m.h+p<=d),a=(u,d,f,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+f,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(d+h,m.y+m.h)-Math.max(d,m.y));p+=g*y}return p},l=(u,d,f)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+f.w/2-(p.x+p.w/2),d+f.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-f.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let d=null,f=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!d&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const v=l(g,y,u);v>f&&(f=v,d={x:g,y})}if(!d){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;d={x:r.marge,y:r.marge};e:for(let v=r.marge;v<=n-u.h-r.marge;v+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,v,u.w,u.h,r.ecartMin)){d={x:M,y:v};break e}const b=a(M,v,u.w,u.h);b<y&&(y=b,d={x:M,y:v})}}return s.push({...d,w:u.w,h:u.h,rang:u.rang}),d})}const bf=2e4,EE=45e3,G4=4e3,z4=.45,AW=2400,kW=2600,CW=3800,LW=2e3,EW=2400,SW=[0,.2,.4,.55,.7];let Fp=!1,Li=[],Uo=null,Nu=0,qr=0,jn=!1,ju=0,Ar=0,Gu=3,r1=0,So=!1,nr=0,s1=!0,Yx=0,je=!1,Us=[],i1=0,Ms=0,sy=[],$p=[],I0=0,ws=[];const a1=new Set,Ma=kE(()=>k("stage"),()=>ws.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function PW(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function TW(){const e=je?SW[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,Yx/8);return{cap:z4-(z4-.2)*e,start:G4+(8e3-G4)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function DW(){if(je){const t=Yo.filter(n=>n.tier===H.level);return ah("pixele",t.length?t:Yo,n=>n.title)}Li.length||(Li=Qt(Yo.map((t,n)=>n)));let e=Li.pop();return Uo&&Yo[e].title===Uo.title&&Li.length&&(Li.unshift(e),e=Li.pop()),Yo[e]}function BW(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=wW(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const RW=/[a-z0-9\u00c0-\u024f]/i;function SE(e){return RW.test(e)}function FW(e){const t=[...e].map(SE),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Qt(n.filter(i=>!o(i)));return r.concat(s)}function $W(e,t){return t>0&&e>=t?1:0}function qW(e){sy=[...e].map(n=>({ch:n,letter:SE(n)})),$p=FW(e),I0=0;const t=k("amask");t.style.setProperty("--mask-n",String(sy.length)),t.classList.remove("rate")}function iy(){const e=new Set($p.slice(0,I0)),t=k("amask");te(t),sy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function _W(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),a1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);a1.add(a)})}function PE(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Xx(){for(const e of a1)clearInterval(e);a1.clear()}function IW(e){const t=document.createElement("span");t.className="flag";const n=oW(e);return n?(t.innerHTML=n,t):(fE().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function UW(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=hE(e.val)??"";else if(e.kind==="pays")t.append(...rW(e.val).map(IW),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?uE(n):n}return t}function zu(){Uo=DW();const e=Uo;cancelAnimationFrame(qr),jn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",wa(),Ma.oublier(),t.focus(),qW(e.title),iy();const n=VJ(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(hu),r=[];n.forEach((y,v)=>{const M=n.length>1?AW*Math.pow(v/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:kW}),hu(e.year)&&r.push({kind:"year",val:e.year,at:CW}),hu(e.studio)&&r.push({kind:"studio",val:e.studio,at:LW}),hE(e.title)&&r.push({kind:"motif",val:e.title,at:EW}),hu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=bf-6e3,a=Qt(r);a.forEach((y,v)=>{y.at=Math.round(s+(i-s)*(a.length>1?v/(a.length-1):0))}),Xx();const l=k("stage");te(l),ws=[{kind:"categorie",val:uE(e.kind),at:0},...a].map(y=>{const v=UW(y);return l.appendChild(v),{...y,shown:!1,gone:!1,hideAt:0,el:v}}),BW(ws);const d=TW(),f=je?0:Math.floor($p.length*d.cap);let h=!1;Nu=performance.now();let p=0,m=Nu;const g=y=>{if(Ms){m=y,qr=requestAnimationFrame(g);return}const v=y-Nu,M=Math.min(1,v/bf),b=Ma.enCours();b||(p+=y-m),m=y;let w=0;je?w=TE(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(dE(A,jn&&(je?w:M)>.82&&Ar>=2),!b)if(v>=bf-d.finalWin){if(!h){h=!0;for(const L of ws)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&PE(L.el,L.val)}}else for(const L of ws)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+PW(L.kind)*d.flashMul,L.kind==="year"&&_W(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const C=p-d.start,E=je?$W(ws.filter(L=>L.shown).length,ws.length):C<=0?0:Math.min(f,Math.floor(f*Math.min(1,C/(bf-d.start))));if(E>I0&&(I0=E,iy()),je?w>=1:M>=1){cl(!1);return}jn&&(qr=requestAnimationFrame(g))};qr=requestAnimationFrame(g)}function TE(e){const t=Math.min(1,(e-i1)/EE);return k("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function DE(e){!Ms&&TE(e)>=1||(qr=requestAnimationFrame(DE))}function V4(){if(nr=0,je&&H.ecoule){So=!0,k("go").disabled=!0,ly();return}zu()}function cl(e){if(!Uo)return;const t=Uo;jn=!1,cancelAnimationFrame(qr);const n=e&&Ma.enCours();wa(e);const o=e?0:Ma.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(mt.reconnaitre("pixele",t.title),mt.mesurer("pixele",Math.round(performance.now()-Nu)));const r=k("score").parentElement;dE(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||je,e||(k("go").textContent="Suivant"),Xx();for(const a of n?[]:ws)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&PE(a.el,a.val);if(I0=$p.length,iy(),k("amask").classList.toggle("rate",!e),je||(k("timebar").style.width="0%"),e){Ar++;const l=100*(je?1:xi(Ar));ju+=l,Yx++,Ar>r1&&(r1=Ar),Ia({scoreEl:k("score"),scoreValue:ju,gain:l,host:r,combo:Ar,perfect:!0}),k("result").className="result bad",te(k("result")),je&&(Us.push(!0),cy(),Nr(Us)&&(So=!0,k("go").disabled=!0,ly())),So||(nr=setTimeout(V4,o+ya))}else Ar=0,_a(r),Gu--,is("aLives",Gu,je?Dt:3),k("result").className="result bad",te(k("result")),je?(Us.push(!1),cy(),s=Nr(Us)||H.ecoule,s||(nr=setTimeout(V4,o+Hr))):s=Gu<=0;k("score").textContent=String(ju),k("streak").textContent=String(Ar),je&&!So&&!s&&(qr=requestAnimationFrame(DE)),s&&(So=!0,k("go").disabled=!0,nr=setTimeout(()=>{nr=0,ly()},o+Hr))}function ay(e){if(!jn||!Uo)return;const t=Cn(e);if(t){if(iW(Uo,t,Yo)){cl(!0);return}cl(!1)}}let Ys=[],bo=-1;function wa(e=!1){Rp(k("sug")),Ys=[],bo=-1,e||Ma.fermer()}function BE(){const e=k("sug");te(e),Ys.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===bo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function OW(){const e=Cn(k("answer").value),t=Uo;if(!jn||!t||e.length<1){wa();return}if(Ys=Yo.filter(n=>sW(n,t)&&Cn(n.title).includes(e)).slice(0,6),!Ys.length){wa();return}bo=-1,BE(),LE(k("sug")),Ma.ouvrir()}function J4(e){const t=Ys[e];t&&(k("answer").value=t.title,wa(!0),ay(t.title))}function cy(){const e=D("aRemain");if(!e)return;if(!je){e.style.display="none";return}const t=Ta(Us);e.textContent=Da(t),e.style.display="",H.showDiamonds(t)}function ly(){So=!0,jn=!1,cancelAnimationFrame(qr),k("go").disabled=!0,k("answer").disabled=!0;const e=je&&!H.ecoule&&Ll(Us);Fa("aOver",e);const t=k("aOverSub");te(t),je?(H.report(e),k("aOverScore").textContent=`${Us.filter(Boolean).length} / ${pi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${ju}`,t.style.display="",t.append(`Série max ${r1}`)),je||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function RE(){nr&&clearTimeout(nr),nr=0}function FE(){RE(),je=H.active,Us=[],ju=0,Ar=0,Yx=0,Gu=je?Dt:3,r1=0,So=!1,k("score").textContent="0",k("streak").textContent="0",Td(k("score").parentElement,0),is("aLives",Gu,je?Dt:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Li=[],jn=!1,k("result").textContent="",k("result").className="result",cy()}function uy(){Fp=!0,FE(),s1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",i1=performance.now(),zu()}function QW(){Fp=!0,s1=!0,FE(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function NW(){RE(),Fp=!1,jn=!1,cancelAnimationFrame(qr),Xx(),wa(),Rp(k("sug"),!0),Ma.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let W4=!1;function jW(){if(W4)return;W4=!0;const e=k("answer");e.addEventListener("input",OW),mE(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&J4(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{So||s1||nr||(jn?e.value.trim()?ay(e.value):cl(!1):zu())}),k("aGoBtn").addEventListener("click",uy),Ua("aOverAgain",uy),No(t=>{if(!Fp)return!1;if(nr)return t.key==="Enter";if(So)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(s1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),bo+=t.key==="ArrowDown"?1:-1,bo<0&&(bo=Ys.length-1),bo>=Ys.length&&(bo=0),e.value=Ys[bo].title,BE(),!0):t.key==="Escape"?(wa(),!0):t.key!=="Enter"?!1:n&&bo>=0?(t.preventDefault(),J4(bo),!0):jn?(e.value.trim()?ay(e.value):zu(),!0):(zu(),!0)},{section:"game",allowWhileTyping:!0})}function GW(){So||!jn||!Uo||cl(!1)}function zW(){So||!jn||!Uo||cl(!0)}pE({figer(){je&&!Ms&&(Ms=performance.now())},rendre(){if(!Ms)return;const e=performance.now()-Ms;Ms=0,Nu+=e,i1+=e},ecouler(){if(!je)return;Ms=0,i1=performance.now()-EE-1}});const VW={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:QW,stop:NW,begin:uy,passer:GW,reussir:zW},Bd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],JW=Bd.length,Kx=3,$E=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],dy=$E.length,WW=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],H4={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},HW=4e4;let pu=0,zi=1,c1=Kx,_i=0,rt=!1,Os=[],Ro=2,Es=2,ra=[],Kr=[],Po=0,st="idle",qE=0;const l1=new Set;function Zx(e,t){const n=setTimeout(()=>{l1.delete(n),e()},t);l1.add(n)}function Ul(){for(const e of l1)clearTimeout(e);l1.clear()}const qp=Dd({fillId:"mtimeFill",duration:HW,onExpire:()=>{!rt||st==="over"||py(!1)}}),_E=e=>$E[Math.min(e,dy)-1];function YW(e){const t=_E(e)[2];return e<=dy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-dy)))}const Y4=e=>25*e;function XW(e){const t=H.level,n=WW[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function KW(e){return V1([...Array(Bd.length).keys()]).slice(0,e)}const Hm=e=>`var(${Bd[e].jeton})`;function fy(){const e=k("mhud");te(e);const t=Ta(Os);if(rt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Da(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),is("mLives",c1,rt?Dt:Kx),rt&&H.showDiamonds(t)}function ZW(){const e=k("mgrid");te(e),e.style.gridTemplateColumns=`repeat(${Es},1fr)`,e.style.width=H4[Es]??H4[4];for(let t=0;t<Ro;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{st==="recall"&&(Po=t,li())}),e.appendChild(n)}}function li(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),st==="observe"){t.style.backgroundColor=Hm(ra[n]);return}if(st==="reveal"){t.style.backgroundColor=Hm(ra[n]),Kr[n]===ra[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Kr[n];t.style.backgroundColor=r>=0?Hm(r):"transparent",st==="recall"&&n===Po&&t.classList.add("m-cur")})}function eH(){const e=k("mswatches");te(e),Bd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>OE(n)),e.appendChild(o)})}function IE(e){for(const t of co("#mswatches button"))t.disabled=e}function hy(){Ul();const e=rt?XW(Math.min(Os.length,2)):_E(zi);Ro=Math.min(e[0],JW),Es=e[1],ra=KW(Ro),Kr=new Array(Ro).fill(-1),Po=0,st="idle",ZW(),fy(),li(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),te(k("mbanner")),Zx(UE,950)}function UE(){if(k("mstartBtn").classList.add("hidden"),st="observe",qE=performance.now(),li(),te(k("mbanner")),rt){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}Zx(_p,YW(zi))}function X4(){st==="observe"&&(k("mstartBtn").classList.add("hidden"),_p())}function _p(){st="recall",Kr=new Array(Ro).fill(-1),Po=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,IE(!1),te(k("mbanner")),li()}function OE(e){st==="recall"&&(Kr[Po]=e,Po=Math.min(Ro-1,Po+1),li())}function u1(){if(st!=="recall")return;st="reveal",k("mvalidBtn").disabled=!0,IE(!0);let e=0;for(let r=0;r<Ro;r++)Kr[r]===ra[r]&&e++;li();const t=e===Ro;t&&mt.mesurer("memoire",Math.round(performance.now()-qE));const n=ra.findIndex((r,s)=>Kr[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){pu++;const r=Y4(zi)*e*(rt?1:xi(pu));_i+=r,k("mtotal").textContent=String(_i),Ia({scoreEl:k("mtotal"),scoreValue:_i,gain:r,host:o,combo:pu,perfect:!0})}else pu=0,_i+=Y4(zi)*e,k("mtotal").textContent=String(_i),_a(o),c1--,fy();if(rt&&(Os.push(t),fy()),!t){const r=k("mbanner");te(r);const s=document.createElement("b");s.textContent=`${e}/${Ro}`,r.append(s," cases")}rt&&Nr(Os)&&qp.pause(),Zx(()=>{if(rt){if(Nr(Os)){py(Ll(Os));return}zi++,hy();return}if(c1<=0){py(!1);return}t&&zi++,hy()},t?ya:Hr)}function py(e){Ul(),qp.stop(),st="over",rt||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),te(k("mbanner"))),Fa("mresult",e),rt?(H.report(e),k("mgain").textContent=`${Os.filter(Boolean).length} / ${pi}`):k("mgain").textContent=`Total ${_i} points`,k("mroundName").textContent="",rt||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function QE(){Ul(),rt=H.active,Os=[],zi=rt?5:1,c1=rt?Dt:Kx,_i=0,pu=0,Td(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",rt),k("mresult").classList.remove("show"),eH(),k("mswatches").classList.remove("hidden"),hy(),qp.start(rt)}function tH(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function nH(){Ul(),qp.stop(),st="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),te(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function NE(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",QE()}let K4=!1;function oH(){K4||(K4=!0,k("mstartBtn").addEventListener("click",()=>{rt?X4():UE()}),k("mvalidBtn").addEventListener("click",u1),Ua("mnextBtn",QE),k("mGoBtn").addEventListener("click",NE),No(e=>{if(rt&&st==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),X4(),!0;if(st!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Ro/Es);let o=Math.floor(Po/Es),r=Po%Es;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Es-1,r+1));const s=o*Es+r;return s<Ro&&(Po=s),li(),!0}if(t==="Enter")return e.preventDefault(),u1(),!0;if(t==="Backspace")return e.preventDefault(),Kr[Po]=-1,li(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Bd.length&&(e.preventDefault(),OE(n-1)),!0}return!1},{section:"memoire"}))}function rH(){!rt||st==="over"||st==="reveal"||(Ul(),k("mstartBtn").classList.add("hidden"),st!=="recall"&&_p(),u1())}function sH(){!rt||st==="over"||st==="reveal"||(Ul(),k("mstartBtn").classList.add("hidden"),st!=="recall"&&_p(),Kr=[...ra],u1())}const iH={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:tH,stop:nH,begin:NE,passer:rH,reussir:sH};let Ym=null;function jE(){return Ym??=eb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Ym=null,e}),Ym}function aH(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const cH=1.5,lH=1.04;function uH(e){const[t,n,o,r]=e,s=ev(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function ev(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*cH,Math.max(t,n)*lH)}const dH=.1,fH=.1,Z4=new WeakMap;function GE(e){let t=Z4.get(e);return t||(t=hH(e.d),Z4.set(e,t)),t}function hH(e){const t=pH(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(l=>l.aire)),o=t.filter(l=>l.aire>=n*dH),r=ew(o.map(l=>l.boite)),s=yH(r),i=ev(r)*fH,a=t.filter(l=>o.includes(l)||bH(l.boite,s)||xH(l.boite,r)<=i);return{d:a.map(l=>l.d).join(" "),vb:ew(a.map(l=>l.boite))}}function pH(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let l=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=l,r=u;const d=[[l,u]];for(let p=2;p+1<i.length;p+=2)l+=i[p]??0,u+=i[p+1]??0,d.push([l,u]);const f=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=l,r=u),t.push({d:`M${d[0]?.[0]},${d[0]?.[1]}${f?` l${f}`:""}${h?"z":""}`,boite:gH(d),aire:mH(d)})}return t}function mH(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function gH(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function ew(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function yH(e){const[t,n,o,r]=e,s=ev(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function bH(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function xH(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const zE=["contour","drapeau","capitale"],VE=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),vH=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function MH(e){return zE.filter(t=>!(t==="capitale"&&VE.has(e.fr))&&!(t==="drapeau"&&vH.has(e.fr)))}function wH(){const e=new URLSearchParams(location.search).get("forme");return zE.find(t=>t===e)??null}function AH(e,t=Be){const n=MH(e),o=wH();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function kH(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return VE.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const tw=2,CH=4;function LH(e,t,n){const o=Cn(e);if(!o)return null;const r=t.find(l=>Cn(l.fr)===o);if(r)return r;if(o.length<CH)return null;const s=l=>oy(o,Cn(l.fr));if(n&&s(n)<=tw)return n;let i=null,a=tw+1;for(const l of t){const u=s(l);u<a&&(i=l,a=u)}return i}const tv=[1e3,750,500,300,150],EH=45e3,nw="http://www.w3.org/2000/svg";let mu=0,on=null,Ur=0,sn=!1,ll=0,Vu=0,nv=[],ow=null,ul=3,Vi=0,io=!1,De=!1,Aa=[],pr=!1,JE=0,to=[],d1=new Map,WE={},my=0;const f1=new Set;function h1(e,t){const n=setTimeout(()=>{f1.delete(n),e()},t);f1.add(n)}function HE(){for(const e of f1)clearTimeout(e);f1.clear()}const ov=Dd({fillId:"ctimeFill",duration:EH,onExpire:()=>SH()});function SH(){!De||io||!on||(sn=!0,io=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,ui(),rv(on.fr,!0,!0),_a(qo("#carte .g-hud")),h1(()=>{pr||Up()},Hr))}function gy(){return qo("#carte .g-hud")}function Ip(){k("cHudTotal").textContent=String(ll),k("ctotal").textContent=String(ll),is("cLives",ul,De?Dt:3)}function YE(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=Ta(Aa);e.textContent=Da(t),e.style.display="block",H.showDiamonds(t)}function PH(e){return LH(e,to,on)}function rv(e,t,n=!1){const o=k("cmask");te(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Dr=[],xo=-1,XE=null;const Rd=vW(()=>k("cshape").querySelector("svg"),()=>XE),Fd=kE(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ui(e=!1){Rp(k("csug")),Dr=[],xo=-1,!e&&(Rd.fermer(),Fd.fermer())}function KE(){const e=k("csug");te(e),Dr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===xo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function TH(){const e=Cn(k("canswer").value);if(!De||sn||e.length<1){ui();return}if(Dr=to.filter(t=>Cn(t.fr).includes(e)).slice(0,6),!Dr.length){ui();return}xo=-1,KE(),LE(k("csug")),Rd.ouvrir(),Fd.ouvrir()}function eu(e){if(!De||sn)return;const t=PH(e);t&&sv(t===on)}function sv(e){ui(e),sn=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?m1(!0,tv[Ur]):(ul--,Ip(),m1(!1,0))}function DH(){const e=d1.get(H.level)??[];return ah("carte",e.length?e:to,t=>t.fr)}function ZE(){const e=k("cstages");te(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Ur&&(r.className="on"),e.appendChild(r)}const t=k("chint");te(t);const n=document.createElement("b");n.textContent=String(tv[Ur]),t.append(n," pts en jeu")}function BH(e){const t=nv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function rw(e){const t=k("cchoices");te(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>IH(n,o)),t.appendChild(o)}}function RH(){if(!on)return;const e=on;if(De){const o=d1.get(e.tier)??[];let r=Qt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Qt(to.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}rw(Qt([e,...r]));return}const t=Vi<=6?4:Vi<=9?5:6;let n;if(Vi<=3)n=Qt((d1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Qt(to.filter(r=>r!==e&&r.cont===e.cont));if(Vi>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Qt(to.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Qt(to.filter(o=>o!==e&&!n.includes(o))))),rw(Qt([e,...n.slice(0,t-1)]))}function FH(e){const t=GE(e),[n,o,r,s]=t.vb;XE=t.vb;let i;if(De)i=uH(t.vb);else{const d=Math.max(r,s)*1.28;i=`${n+r/2-d/2} ${o+s/2-d/2} ${d} ${d}`}const a=k("cshape");te(a);const l=document.createElementNS(nw,"svg");l.setAttribute("viewBox",i),l.setAttribute("preserveAspectRatio","xMidYMid meet"),l.setAttribute("role","img"),l.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(nw,"path");u.setAttribute("d",t.d),l.appendChild(u),a.appendChild(l)}function $H(e){const t=k("cshape");te(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(WE[e.fr]??"")}`,t.appendChild(n)}function qH(e){const t=k("cshape");te(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function _H(e,t){Rd.oublier(),Fd.oublier(),t==="drapeau"?$H(e):t==="capitale"?qH(e):FH(e)}function eS(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=Vu<nv.length?"":"hidden")}function p1(){if(sn=!1,Ur=0,Vu=0,Vi++,De)on=DH();else do on=iT(to);while(to.length>1&&on.fr===ow);const e=on;ow=e.fr;const t=AH(e);if(nv=kH(e,t),_H(e,t),JE=performance.now(),te(k("cclues")),ZE(),De){rv(e.fr,!1),ui(),te(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,h1(()=>{!pr&&De&&!sn&&o.focus()},60)}else RH();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),eS(),k("cnextBtn").textContent="Suivant",Ip()}function tS(){if(!(Ur>=4)){for(Ur++,ZE();Vu<Ur;)BH(Vu),Vu++;eS()}}function IH(e,t){if(!sn){if(e===on){sn=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;m1(!0,tv[Ur]);return}t.classList.add("wrong"),t.disabled=!0,ul--,Ip(),ul<=0||Ur>=4?(sn=!0,m1(!1,0)):tS()}}function m1(e,t){if(!on)return;const n=on,o=e?0:Math.max(Rd.retourRestant(),Fd.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(mt.reconnaitre("carte",n.fr),mt.mesurer("carte",Math.round(performance.now()-JE))),!De&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&rv(n.fr,!0,!e),!e&&!De)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(mu++,r=t*xi(mu)):mu=0,ll+=r,Ip(),e?Ia({scoreEl:k("cHudTotal"),scoreValue:ll,gain:r,host:gy(),combo:De?0:mu,perfect:!0}):_a(gy()),De){Aa.push(e),YE(),io=Nr(Aa),h1(()=>{pr||(io?Up():p1())},o+(e?ya:Hr));return}if(e){h1(()=>{pr||p1()},o+ya);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(Q_);const s=k("cgain");te(s),s.className="pts",ul<=0&&(io=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function Up(){ov.stop(),HE(),De||k("cresult").classList.remove("show");const e=De&&!H.ecoule&&Ll(Aa);Fa("cOver",e),De?(H.report(e),k("cOverScore").textContent=`${Aa.filter(Boolean).length} / ${pi}`,te(k("cOverSub"))):(k("cOverScore").textContent=`Total ${ll} points`,k("cOverSub").textContent=`${Vi} pays affrontés`),k("cOver").classList.add("show")}function yy(){De=H.active,Aa=[],pr=!1,ul=De?Dt:3,ll=0,Vi=0,io=!1,mu=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",De),k("cTotalWrap").style.display=De?"none":"",ui();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,te(k("cmask")),YE(),Td(gy(),0),p1(),ov.start(De)}function nS(){return Promise.all([jE(),fE()]).then(([e,t])=>{to.length||(to=e,d1=aH(e),WE=t)})}function oS(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",to.length){yy();return}const e=++my;De=H.active,Aa=[],on=null,io=!1,pr=!1,sn=!0,nS().then(()=>{e===my&&!pr&&!io&&yy()},()=>{})}function UH(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function OH(){sn=!0,pr=!0,my++,ui(),Rp(k("csug"),!0),Rd.oublier(),Fd.oublier(),ov.stop(),HE(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let sw=!1;function QH(){if(sw)return;sw=!0;const e=k("canswer");e.addEventListener("input",TH),mE(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),xo+=t.key==="ArrowDown"?1:-1,xo<0&&(xo=Dr.length-1),xo>=Dr.length&&(xo=0),e.value=Dr[xo].fr,KE();return}if(t.key==="Escape"){ui(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||pr||sn))){if(o&&xo>=0){const r=Dr[xo];e.value=r.fr,eu(r.fr);return}eu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Dr[Number(n.dataset.i)];o&&(e.value=o.fr,eu(o.fr))}),k("cgo").addEventListener("click",()=>{De&&eu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{sn||tS()}),k("cnextBtn").addEventListener("click",()=>{io?Up():p1()}),Ua("cOverAgain",yy),k("cGoBtn").addEventListener("click",oS),No(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!De||pr||sn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),eu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function NH(){if(!(!De||io)){if(!on){io=!0,Up();return}sn||sv(!1)}}function jH(){!De||io||!on||sn||sv(!0)}const GH={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:UH,stop:OH,begin:oS,passer:NH,reussir:jH},Ju=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],rS=e=>`var(${e.jeton})`,sS=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];sS.map(e=>e.tries);const iS=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],zH=75e3;let gu=0,g1=0,y1=0,Pt=3,di=5,sa=6,by=!1,b1=[],To=[],Un=[],Sn=!1,dl=0,Op=!1,kn=0,x1=3,Zr=!1,St=!1,ia=!1;const iw=e=>Be()*e|0,Qp=Dd({fillId:"ktimeFill",duration:zH,onExpire:()=>{!St||Zr||(Sn=!0,ia=!1,Zr=!0,_a(qo("#code .g-hud")),iv(),cv())}});function iv(){const e=D("kRemain");if(!e)return;if(!St){e.style.display="none",e.textContent="";return}const t=Ta(Zr?[ia]:[],1);e.textContent=Da(t),e.style.display="",H.showDiamonds(t)}function xy(){k("kHudTotal").textContent=String(dl),k("ktotal").textContent=String(dl);const e=D("kHudTotalWrap"),t=D("kLives");if(St){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),is("kLives",x1,3)}function VH(){if(by)return Array.from({length:Pt},()=>iw(di));const e=Array.from({length:di},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=iw(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Pt)}function JH(e){let t=0;const n=new Array(Ju.length).fill(0),o=new Array(Ju.length).fill(0);for(let s=0;s<Pt;s++)e[s]===b1[s]?t++:(n[b1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<Ju.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function U0(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=Ju[e];n.style.backgroundColor=rS(o),n.setAttribute("aria-label",o.name)}return n}function WH(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Pt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function HH(){return Pt<=3?38:Pt===4?36:Pt===5?34:30}function YH(){return Pt<=4?10:9}function aw(e){for(let t=0;t<Pt;t++){const n=Un[t],o=n!=null?U0(n):U0(-1,"slot");t===kn&&o.classList.add("sel"),o.addEventListener("click",()=>{Sn||(kn=t,$d())}),e.appendChild(o)}}function $d(){const e=k("kboard");te(e),St?(e.style.setProperty("--kpeg",`${HH()}px`),e.style.setProperty("--kgap",`${YH()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(sa)),t.style.setProperty("--k-long",String(Pt)),t.style.setProperty("--k-couleurs",String(di));for(let o=0;o<sa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<To.length){const a=To[o];r.classList.add("done");for(const l of a.g)i.appendChild(U0(l));r.appendChild(i),r.appendChild(WH(a.fb.ex,a.fb.co))}else if(o===To.length&&!Sn)r.classList.add("active"),aw(i),r.appendChild(i);else{for(let a=0;a<Pt;a++)i.appendChild(U0(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(te(n),!Sn&&To.length<sa){const o=document.createElement("div");o.className="k-pegs",aw(o),n.appendChild(o)}k("kokBtn").disabled=Sn||Un.includes(null)||Un.length!==Pt}function XH(){const e=k("kpalette");te(e);for(let t=0;t<di;t++){const n=Ju[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=rS(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>aS(t)),e.appendChild(o)}}function cw(){for(let e=0;e<Pt;e++)if(Un[e]==null)return e;return-1}function aS(e){if(Sn||e>=di||((kn<0||kn>=Pt)&&(kn=cw()),kn<0))return;Un[kn]=e;const t=cw();t>=0&&(kn=t),$d()}function lw(){if(!Sn){if(Un[kn]!=null)Un[kn]=null;else for(let e=kn-1;e>=0;e--)if(Un[e]!=null){Un[e]=null,kn=e;break}$d()}}function uw(){if(Sn||Un.includes(null))return;const e=Un.map(o=>o),t=JH(e);To.push({g:e,fb:t});const n=t.ex===Pt;Un=new Array(Pt).fill(null),kn=0,(n||To.length>=sa)&&av(n),$d()}function cS(){const e=St?sS[Math.min(4,Math.max(0,H.level-1))]:iS[g1];Pt=e.len,di=e.colors,sa=e.tries,by=e.repeats,!St&&y1>0&&(sa=Math.max(7,sa-y1)),b1=VH(),To=[],Un=new Array(Pt).fill(null),kn=0,Sn=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(te(t),!St){const n=document.createElement("b");n.textContent=String(Pt);const o=document.createElement("b");o.textContent=String(di),t.append(n," cases · ",o,by?" couleurs · répétitions":" couleurs · sans répétition")}XH(),$d(),Qp.start(St)}function av(e){Qp.stop(),Sn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,Dt),e&&mt.mesurer("code",To.length),St||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(To.length-1)*120):0;e?(gu++,t*=St?1:xi(gu)):gu=0,dl+=t,xy();const n=qo("#code .g-hud");if(e?Ia({scoreEl:k("kHudTotal"),scoreValue:dl,gain:t,host:n,combo:St?0:gu,perfect:!0}):_a(n),St){ia=e,Zr=!0,iv(),cv();return}k("kverdict").textContent=e?`résolu en ${To.length} essai${To.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");te(o);for(const s of b1)o.appendChild(U0(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(x1--,xy()),e&&(g1<iS.length-1?g1++:y1++),x1<=0&&(Zr=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function cv(){Qp.stop(),St||k("kresult").classList.remove("show"),Fa("kOver",ia),St?(H.report(ia),k("kOverScore").textContent=`${ia?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${dl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function lS(){St=H.active,ia=!1,g1=0,y1=0,dl=0,x1=3,Zr=!1,Op=!0,gu=0,k("kPlayArea").classList.toggle("kdefi",St),k("kOver").classList.remove("show"),Td(qo("#code .g-hud"),0),iv(),xy(),cS()}function uS(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",lS(),k("kTotalWrap").style.display=St?"none":""}function KH(){Op=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function ZH(){Op=!1,Sn=!0,Qp.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let dw=!1;function eY(){dw||(dw=!0,k("keraseBtn").addEventListener("click",lw),k("kokBtn").addEventListener("click",uw),k("knextBtn").addEventListener("click",()=>{Zr?cv():cS()}),Ua("kOverAgain",lS),k("kGoBtn").addEventListener("click",uS),No(e=>!Op||Sn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=di?(aS(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),lw(),!0):e.key==="Enter"?(uw(),!0):!1,{section:"code"}))}function tY(){!St||Sn||Zr||av(!1)}function nY(){!St||Sn||Zr||av(!0)}const oY={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:KH,stop:ZH,begin:uS,passer:tY,reussir:nY},rY=["+","−","×","÷"],sY=3,Xm=["calcul","voles","symboles"],lv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],iY=lv.length;function Np(e){return lv[dS(e)-1]}function dS(e){return Math.min(iY,Math.max(1,Math.floor(e)||1))}function aY(e,t="calcul"){const n=Np(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function cY(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const fS=Math.max(...lv.map(e=>String(cY(e)).length));function ps(e,t){return mo(Math.min(e,t),Math.max(e,t))}function vy(e,t){const n=Np(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=ps(o,n.addMax-o),s=ps(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=ps(Math.min(2*o,n.addMax),n.addMax),s=ps(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=ps(n.tableMin,n.tableMax),s=ps(n.multMin,n.multMax);return mo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=ps(n.tableMin,n.tableMax),s=ps(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function hS(){let e=[];return()=>(e.length===0&&(e=Qt(rY)),e.pop())}function lY(e){return`${e.a} ${e.op} ${e.b}`}const uY=400,dY=200;function pS(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Km=e=>String(e).split("").map(Number);function fY(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,l=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){l=!1;break}y[m]=g}if(!l)continue;const[u,d,f]=i.map(h=>Number(h.join("")));if(pS(u,t,d)===f&&++o>1)return o}return o}function fw(e,t){const n=t.map((o,r)=>[e,r]);return Qt(n).slice(0,Math.max(1,t.length-1))}function hw(e,t){const n=[Km(e.a),Km(e.b),Km(e.answer)],o=[fw(0,n[0]),fw(1,n[1])],r=Qt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const l of r){const u=o[l]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,l)=>a[0]-l[0]||a[1]-l[1]),fY(n,e.op,s)!==1))return null;const i=s.map(([a,l])=>n[a]?.[l]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function hY(e,t){const n=Np(e).trous;for(let o=0;o<uY;o++){const r=o<dY?n:mo(1,n),s=hw(vy(e,t),r);if(s)return s}for(;;){const o=hw(vy(e,t),1);if(o)return o}}function pY(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([l,u])=>l===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const mS=["rond","triangle","carre","etoile"],pw=["+","−","×"],mw=999,mY=400;function gw(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=pS(n,o,t[e.symboles[r+1]])}),n}function gY(e,t,n){const o=Array.from({length:e},()=>mo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][mo(0,2)]];for(let v=1;v<e;v++){const M=mo(0,v-1),b=pw[mo(0,2)],w=mo(0,1)?[v,M]:[M,v],A=gw({symboles:w,ops:[b]},o);if(!(A>=1)||A>mw)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(v,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(v)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),l=[];for(let v=0;v<e;v++)for(let M=v+1;M<e;M++)(e===2||!a(v,M))&&l.push([v,M]);const u=l.filter(v=>v.includes(e-1)),d=u.length?u:l;if(!d.length)return null;const[f,h]=d[mo(0,d.length-1)],p=pw.filter(v=>!a(f,h,v)),m=p[mo(0,p.length-1)],g={symboles:mo(0,1)?[f,h]:[h,f],ops:[m]},y=gw(g,o);return!(y>=0)||y>mw?null:{valeurs:o,formes:Qt(mS).slice(0,e),indices:i,question:g,reponse:y}}function yY(e){const t=Np(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,mS.length);r>=2;r--)for(let s=0;s<mY;s++){const i=gY(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const bY={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function xY(e){const t=o=>o.symboles.map((r,s)=>bY[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function vY(e,t,n){switch(e){case"calcul":{const o=vy(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=hY(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=yY(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function MY(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function uv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function wY(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function AY(e){switch(e.epreuve){case"calcul":return lY(e.calcul);case"voles":return pY(e.voles);case"symboles":return xY(e.symboles)}}const kY=" ";function lr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function O0(e,t,n=!1){const o=lr(e||kY,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function gS(e,t,n){const o=n?O0(e.reponse,n,!0):O0(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(yS)),o}const yS=fS,tu="http://www.w3.org/2000/svg";function bS(e){const t=document.createElementNS(tu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(tu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(tu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(tu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(tu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function xS(e){const t=lr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function CY(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=xS(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,l)=>{const u=e.trous.findIndex(([d,f])=>d===i&&f===l);if(u<0)r.append(String(a));else if(n)r.append(O0(String(a),n));else{const d=t[u];r.append(O0(d??"",d!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(lr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(lr(" = ","co-op"))}),r}function yw(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(bS(e.formes[o]));const s=t.ops[r];s&&n.append(lr(s,"co-op"))}),n}function LY(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(yw(o,a),lr("=","co-op"),lr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(gS(e,t,n)),r.append(yw(o,o.question),lr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,l)=>{const u=document.createElement("span");u.append(bS(a),` = ${o.valeurs[l]}`),i.append(u)}),r.append(i),r}function EY(e,t,n,o){switch(te(e),t.epreuve){case"calcul":{const r=t.calcul,s=xS(`${r.a}${r.b}`.length+6+yS);s.append(String(r.a),lr(` ${r.op} `,"co-op"),String(r.b),lr(" = ","co-op"),gS(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(CY(t.voles,n,o));return;case"symboles":e.appendChild(LY(t,n,o))}}function SY(e,t,n){if(te(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(O0(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const PY=120,bw=700,TY=75e3;let yu=0,It=!1,ka=1,jp=0,Q0=3,Rt=!1,Ca=[],My=0,Xe=null,Oo=!1,Gp=null,wy=0,vS=hS(),or="",Ay=0,dv=0;const v1=new Set;function zp(e,t){const n=setTimeout(()=>{v1.delete(n),e()},t);return v1.add(n),n}function qd(){for(const e of v1)clearTimeout(e);v1.clear(),Xs=null,bu=null}const Vp=Dd({duration:TY,onExpire:()=>{It&&_d(!1)}});function N0(){return k("co_frame")}function MS(){N0().classList.remove("on")}function fv(){if(!Xe)return;const e=N0();EY(e,Xe,or,Gp),e.setAttribute("aria-label",AY(Xe)),e.classList.add("on")}function wS(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function AS(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Xs=null,bu=null,kS=0,CS=0,hv=0;function LS(e,t=e){Rt||(AS(e,!1,t>0?e/t:1),Xs&&clearTimeout(Xs),kS=t,CS=Date.now()+e,Xs=zp(()=>{It&&_d(!1)},e))}function DY(){Xs&&(clearTimeout(Xs),hv=Math.max(0,CS-Date.now())),Xs=null}const BY=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function RY(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");te(e);for(const t of BY){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>ky(t)),e.appendChild(n)}M1("")}function M1(e){or=e,SY(k("co_entry"),It?Xe:null,e),Xe&&N0().classList.contains("on")&&fv()}function ky(e){if(!(!It||Oo||!Xe)){if(dv=performance.now(),e==="⏎"){uv(Xe,or)&&pv();return}if(e==="⌫")M1(or.slice(0,-1));else if(or.length<MY(Xe,fS))M1(or+e);else return;FY()}}function FY(){if(bu&&clearTimeout(bu),bu=null,!Xe||!uv(Xe,or)){!Xs&&!Rt&&It&&!Oo&&LS(Math.max(hv,1),kS);return}DY(),AS(bw,!0),bu=zp(pv,bw)}function pv(){!It||Oo||!Xe||_d(wY(Xe,or))}function mv(e){k("co_ask").textContent=e}function $Y(){const e=D("co_remain");if(!e)return;if(!Rt){e.style.display="none";return}const t=Ta(Ca);e.textContent=Da(t),e.style.display="",H.showDiamonds(t)}function gv(){is("co_lives",Q0,Rt?Dt:3),$Y()}function ES(){if(!It)return;qd();const e=Xm[Rt?Math.min(Ca.length,Xm.length-1):wy%Xm.length];wy++;const t=vY(e??"calcul",ka,vS);Xe=null,Oo=!1,Gp=null,MS(),mv(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Rt||wS(),zp(()=>qY(t),PY)}function qY(e){It&&(Xe=e,Ay=performance.now(),dv=Ay,hv=0,RY(),fv(),LS(aY(ka,e.epreuve)))}function _Y(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&Xe&&(t.textContent=`${or||"—"} → ${Xe.reponse}`)}function _d(e){if(!(!It||Oo)){Oo=!0,qd(),wS(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&mt.mesurer("compte",Math.round(dv-Ay)),Xe&&(Gp=e?"juste":"faux",_Y(e),fv());for(const t of co("#co_keys .co-key"))t.style.pointerEvents="none";if(mv(""),e){yu++;const t=ka*(Rt?1:xi(yu));jp+=t,Rt||My++,Ia({gain:t,anchor:k("co_stage"),combo:yu,perfect:!0})}else yu=0,Q0--;Rt&&Ca.push(e),gv(),Rt||(ka=dS(1+Math.floor(My/sY))),zp(()=>{if(!It)return;(Rt?Nr(Ca)||H.ecoule:Q0<=0)?IY():ES()},e?ya:Hr)}}function IY(){It=!1,Vp.stop(),qd(),Rt||k("co_zone").classList.remove("show");const e=Rt&&!H.ecoule&&Ll(Ca);Fa("co_result",e),Rt?(H.report(e),k("co_finalScore").textContent=`${Ca.filter(Boolean).length} / ${pi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${jp}`,k("co_finalLevel").textContent=`Niveau ${ka}`),k("co_result").classList.add("show")}function SS(){MS(),te(N0()),N0().removeAttribute("aria-label"),mv(""),M1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),te(k("co_keys"))}function Cy(){Rt=H.active,Ca=[],My=0,ka=Rt?H.level:1,jp=0,Q0=Rt?Dt:3,It=!0,yu=0,Xe=null,Oo=!1,Gp=null,wy=0,vS=hS(),SS(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),gv(),Vp.start(Rt),ES()}function UY(){It=!1,Vp.stop(),qd(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),SS(),ka=1,jp=0,Q0=3,gv()}function OY(){It=!1,Vp.stop(),qd(),k("co_result").classList.remove("show")}let xw=!1;function QY(){xw||(xw=!0,k("co_goBtn").addEventListener("click",Cy),Ua("co_againBtn",Cy),No(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):It&&!Oo&&Xe&&uv(Xe,or)?(e.preventDefault(),pv(),!0):!1:!It||Oo||!Xe?!1:e.key==="Backspace"?(e.preventDefault(),ky("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),ky(e.key),!0):!1,{section:"compte"}))}function NY(){!It||Oo||!Xe||_d(!1)}function jY(){!It||Oo||!Xe||_d(!0)}const GY={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:UY,stop:OY,begin:Cy,passer:NY,reussir:jY},zY=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,VY=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,JY=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,WY=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,HY="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",YY=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,XY=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,KY=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,ZY=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,eX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",tX=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,nX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",oX=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,rX=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,sX=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,iX=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,aX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",cX=""+new URL("ori-rvMasorS.svg",import.meta.url).href,lX=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,uX=""+new URL("per-C3XGuirF.svg",import.meta.url).href,dX=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,fX=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,hX=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,pX=""+new URL("uma-CazFfclM.svg",import.meta.url).href,mX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",gX=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,yX=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,bX=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,xX=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,vX=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,MX=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,wX=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,AX=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,kX=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,CX=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,LX=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,EX=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,SX=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,PX=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,TX=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,DX=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,BX=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,RX=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,FX=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,$X=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,qX=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,_X=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,IX=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,UX=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,OX=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,QX=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,NX=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,jX=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,GX=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,zX=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,VX=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,JX=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,WX=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,HX=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,YX=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,XX=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,KX=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,ZX=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,eK=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,tK=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,nK=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,oK=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,rK=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,sK=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,iK=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,aK=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,cK=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,lK=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,uK=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,dK=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,fK=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,hK=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,pK=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,mK=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,gK=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,yK=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,bK=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,xK=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,vK=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,MK=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,wK=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,AK=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,kK=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,CK=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,LK=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,EK=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,SK=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,PK=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,TK=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,DK=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,BK=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,RK=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,FK=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,$K=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,qK=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,_K=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,IK=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,UK=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,OK=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,QK=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,NK=Object.assign({"../assets/constellations/and.svg":zY,"../assets/constellations/aql.svg":VY,"../assets/constellations/aur.svg":JY,"../assets/constellations/boo.svg":WY,"../assets/constellations/cas.svg":HY,"../assets/constellations/cep.svg":YY,"../assets/constellations/cma.svg":XY,"../assets/constellations/crb.svg":KY,"../assets/constellations/cru.svg":ZY,"../assets/constellations/crv.svg":eX,"../assets/constellations/cyg.svg":tX,"../assets/constellations/del.svg":nX,"../assets/constellations/dra.svg":oX,"../assets/constellations/gem.svg":rX,"../assets/constellations/her.svg":sX,"../assets/constellations/leo.svg":iX,"../assets/constellations/lyr.svg":aX,"../assets/constellations/ori.svg":cX,"../assets/constellations/peg.svg":lX,"../assets/constellations/per.svg":uX,"../assets/constellations/sco.svg":dX,"../assets/constellations/sgr.svg":fX,"../assets/constellations/tau.svg":hX,"../assets/constellations/uma.svg":pX,"../assets/constellations/umi.svg":mX,"../assets/monuments/aboussimbel.webp":gX,"../assets/monuments/alhambra.webp":yX,"../assets/monuments/angkor.webp":bX,"../assets/monuments/arc.webp":xX,"../assets/monuments/basile.webp":vX,"../assets/monuments/bigben.webp":MX,"../assets/monuments/borobudur.webp":wX,"../assets/monuments/brandebourg.webp":AX,"../assets/monuments/carcassonne.webp":kX,"../assets/monuments/chambord.webp":CX,"../assets/monuments/chichen.webp":LX,"../assets/monuments/citeinterdite.webp":EX,"../assets/monuments/colisee.webp":SX,"../assets/monuments/djenne.webp":PX,"../assets/monuments/eiffel.webp":TX,"../assets/monuments/gizeh.webp":DX,"../assets/monuments/goldengate.webp":BX,"../assets/monuments/himeji.webp":RX,"../assets/monuments/liberte.webp":FX,"../assets/monuments/machupicchu.webp":$X,"../assets/monuments/moais.webp":qX,"../assets/monuments/msm.webp":_X,"../assets/monuments/muraille.webp":IX,"../assets/monuments/neuschwanstein.webp":UX,"../assets/monuments/notredame.webp":OX,"../assets/monuments/pantheon.webp":QX,"../assets/monuments/parthenon.webp":NX,"../assets/monuments/persepolis.webp":jX,"../assets/monuments/petra.webp":GX,"../assets/monuments/pise.webp":zX,"../assets/monuments/pontcharles.webp":VX,"../assets/monuments/pontdugard.webp":JX,"../assets/monuments/potala.webp":WX,"../assets/monuments/sagrada.webp":HX,"../assets/monuments/saintesophie.webp":YX,"../assets/monuments/shwedagon.webp":XX,"../assets/monuments/stonehenge.webp":KX,"../assets/monuments/tajmahal.webp":ZX,"../assets/monuments/templeduciel.webp":eK,"../assets/monuments/towerbridge.webp":tK,"../assets/portraits/bach.webp":nK,"../assets/portraits/balzac.webp":oK,"../assets/portraits/baudelaire.webp":rK,"../assets/portraits/beethoven.webp":sK,"../assets/portraits/berlioz.webp":iK,"../assets/portraits/bernhardt.webp":aK,"../assets/portraits/catherine2.webp":cK,"../assets/portraits/chopin.webp":lK,"../assets/portraits/curie.webp":uK,"../assets/portraits/darwin.webp":dK,"../assets/portraits/dumas.webp":fK,"../assets/portraits/eiffel.webp":hK,"../assets/portraits/einstein.webp":pK,"../assets/portraits/elisabeth1.webp":mK,"../assets/portraits/freud.webp":gK,"../assets/portraits/galilee.webp":yK,"../assets/portraits/hugo.webp":bK,"../assets/portraits/lavoisier.webp":xK,"../assets/portraits/lincoln.webp":vK,"../assets/portraits/liszt.webp":MK,"../assets/portraits/louis14.webp":wK,"../assets/portraits/lovelace.webp":AK,"../assets/portraits/marie-antoinette.webp":kK,"../assets/portraits/marx.webp":CK,"../assets/portraits/mendeleiev.webp":LK,"../assets/portraits/mozart.webp":EK,"../assets/portraits/napoleon.webp":SK,"../assets/portraits/newton.webp":PK,"../assets/portraits/nightingale.webp":TK,"../assets/portraits/pasteur.webp":DK,"../assets/portraits/rembrandt.webp":BK,"../assets/portraits/rousseau.webp":RK,"../assets/portraits/sand.webp":FK,"../assets/portraits/shakespeare.webp":$K,"../assets/portraits/sissi.webp":qK,"../assets/portraits/tesla.webp":_K,"../assets/portraits/tolstoi.webp":IK,"../assets/portraits/van-gogh.webp":UK,"../assets/portraits/verne.webp":OK,"../assets/portraits/voltaire.webp":QK}),jK={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},GK=(()=>{const e={};for(const[t,n]of Object.entries(NK)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function zK(e){const t=jK[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function VK(e){const t=zK(e);return t?GK[t]??null:null}function JK(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const PS=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function WK(e,t,n=PS){const o=HK(),r=o?n.filter(l=>l.famille===o):n,s=r.filter(l=>l.niveau===e),i=s.length?s:r;if(o)return ah("pansophie",i,l=>l.id);const a=i.filter(l=>l.famille!==t);return ah("pansophie",a.length?a:i,l=>l.id)}function HK(){const e=new URLSearchParams(location.search).get("famille");return PS.find(t=>t.famille===e)?.famille??null}function YK(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Be()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const XK=3,KK=5,ZK=45e3;let cs=!1,Ln=!1,fl=1,Id=3,yv=0,xu=0,hl=[],Ly=0,pl=null,La=!1,Ey=null,TS=0;const w1=new Set;function eZ(e,t){const n=setTimeout(()=>{w1.delete(n),e()},t);w1.add(n)}function Ud(){for(const e of w1)clearTimeout(e);w1.clear()}const Ol=Dd({duration:ZK,onExpire:()=>{cs&&!La&&Od(null)}});function tZ(){const e=k("pa_remain");if(!Ln){e.style.display="none";return}const t=Ta(hl);e.textContent=Da(t),e.style.display="",H.showDiamonds(t)}function bv(){is("pa_lives",Id,Ln?Dt:3),tZ()}function xv(){return co("#pa_props .pa-prop")}function DS(e){const t=e?VK(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=JK(e.famille)}function BS(){if(!cs)return;Ud();const e=WK(fl,Ey);pl=e,Ey=e.famille,La=!1,k("pa_question").textContent=e.question,DS(e);const t=k("pa_props");te(t),YK(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Od(r)),t.append(r)}),TS=performance.now(),Ol.resume()}function Od(e){if(!cs||La||!pl)return;La=!0,Ol.pause();const t=pl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of xv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&mt.mesurer("pansophie",Math.round(performance.now()-TS)),n){xu++;const r=fl*(Ln?1:xi(xu));yv+=r,Ln||Ly++,Ia({gain:r,anchor:k("pa_lecture"),combo:xu,perfect:!0})}else xu=0,Id--;Ln&&hl.push(n),bv(),Ln||(fl=Math.min(KK,1+Math.floor(Ly/XK))),eZ(nZ,n?ya:Hr)}function nZ(){if(!cs||!La)return;(Ln?Nr(hl)||H.ecoule:Id<=0)?oZ():BS()}function oZ(){cs=!1,Ol.stop(),Ud();const e=Ln&&!H.ecoule&&Ll(hl);Fa("pa_result",e),Ln?(H.report(e),k("pa_finalScore").textContent=`${hl.filter(Boolean).length} / ${pi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${yv}`,k("pa_finalLevel").textContent=`Niveau ${fl}`),k("pa_result").classList.add("show")}function RS(){k("pa_question").textContent="",te(k("pa_props")),DS(null)}function Sy(){Ud(),Ln=H.active,fl=Ln?H.level:1,Id=Ln?Dt:3,yv=0,xu=0,hl=[],Ly=0,pl=null,La=!1,Ey=null,cs=!0,RS(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),bv(),Ol.start(Ln),BS()}function rZ(){cs=!1,Ol.stop(),Ud(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),RS(),fl=1,Id=3,Ln=!1,bv()}function sZ(){cs=!1,Ol.stop(),Ud(),k("pa_result").classList.remove("show")}function iZ(){Od(null)}function aZ(){if(!pl)return;const e=xv().find(t=>t.textContent===pl?.bonne)??null;e&&Od(e)}let vw=!1;function cZ(){vw||(vw=!0,k("pa_goBtn").addEventListener("click",Sy),Ua("pa_againBtn",Sy),No(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!cs||La||!/^[1-4]$/.test(e.key))return!1;const t=xv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Od(t),!0):!1},{section:"pansophie"}))}const lZ={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:rZ,stop:sZ,begin:Sy,passer:iZ,reussir:aZ},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},uZ=-Math.SQRT1_2,dZ=-Math.SQRT1_2,vu=we.vitesse*we.duree+1;function fZ(e,t,n,o,r){let s=t,i=n,a=o,l=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let d=0,f=0;for(let h=0;h<90&&d<vu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),l>1e-9?m=(e.h-i)/l:l<-1e-9&&(m=-i/l);let g=Math.min(p,m),y=!1;const v=s-e.cx,M=i-e.cy,b=v*a+M*l,w=v*v+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const C=-b-Math.sqrt(A);C>1e-6&&C<g&&(g=C,y=!0)}}if(u.ux.push(a),u.uy.push(l),u.b.push(f),d+g>=vu){g=vu-d,u.x.push(s+a*g),u.y.push(i+l*g),u.s.push(vu);break}if(s+=a*g,i+=l*g,d+=g,u.x.push(s),u.y.push(i),u.s.push(d),y){const A=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*A+l*C;a-=2*E*A,l-=2*E*C,u.coups.push({s:d,ang:Math.atan2(C,A),b:f})}else{const A=p<=g+1e-6?a>0?1:3:l>0?2:0;u.bords.push({s:d,x:s,y:i,b:f,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(l=-l)}f++}return u}function FS(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=fZ(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function hZ(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,l=a>0?(t-i)/a:0,u=e.x[s],d=e.y[s];return n.x=u+(e.x[s+1]-u)*l,n.y=d+(e.y[s+1]-d)*l,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function $S(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function qS(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function _S(e,t){const n=$S(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of qS(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const l=r*a;if(l>vu)continue;const u=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(u<.004)continue;const d=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:l,amp:u,w:d})}return o}function pZ(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),l=new Uint8Array(r);for(const{d:u,amp:d,w:f}of _S(e,t)){for(let m=0;m<r;m++)l[m]=hZ(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!l[m]||!l[g])continue;const y=a[m],v=a[g],M=Math.hypot(v.x-y.x,v.y-y.y);if(M>p)continue;let b=d*Math.pow(i,Math.min(y.b,v.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*uZ+y.uy*dZ;if(b*=1-we.reflets*.5*w,w>.15){const A=we.filet;n(!0,f*.9,Math.min(1,we.reflets*w*Math.min(1,d*2.6)),y.x-y.ux*A,y.y-y.uy*A,v.x-v.ux*A,v.y-v.uy*A)}n(!1,f,b,y.x,y.y,v.x,v.y)}}}function mZ(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let l=!0;for(const{d,amp:f}of _S(e,t))for(const h of e.rais)for(const p of h.coups){const m=d-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=f*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,v=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[v]=i[v]+y,l=!1}if(l)return null;const u=new Float64Array(n);for(let d=0;d<3;d++){for(let f=0;f<n;f++)u[f]=(i[(f+n-1)%n]+2*i[f]+i[(f+1)%n])/4;i.set(u)}for(let d=0;d<n;d++)i[d]=Math.max(-1.5,Math.min(1.5,i[d]/(we.encre*.3)))*we.flex;return i}function gZ(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function yZ(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,l=Math.PI*s/2,u=2*i+2*a+4*l,d=Math.round(u/we.cadre.maille),f=u/d,h=new Float32Array(d),p=new Float32Array(d),m=new Float32Array(d),g=new Float32Array(d),y=(A,C,E,L,T)=>{h[A]=C-t/2,p[A]=E-t/2,m[A]=L,g[A]=T},v=(A,C,E,L)=>y(A,C+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,l,a,l,i,l,a,l];for(let A=0;A<d;A++){let C=A*f,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(A,s+C,0,0,1):E===1?v(A,o-s,s,-Math.PI/2+C/s):E===2?y(A,o,s+C,-1,0):E===3?v(A,o-s,r-s,C/s):E===4?y(A,o-s-C,r,0,-1):E===5?v(A,s,r-s,Math.PI/2+C/s):E===6?y(A,0,r-s-C,1,0):v(A,s,s,Math.PI+C/s)}const b=(A,C,E)=>A<s?-l*(s-A)/s:A>C-s?E+l*(A-(C-s))/s:A-s;return{n:d,pas:f,x:h,y:p,nx:m,ny:g,indice:A=>{const C=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(C,o,i):A.cote===1?i+l+b(E,r,a):A.cote===2?i+a+2*l+b(o-C,o,i):2*i+a+3*l+b(r-E,r,a);return(Math.round(L/u*d)%d+d)%d}}}const nu=1e3/240;function bZ(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/nu),i=new Float32Array((s+1)*o),a=1-we.amorti,l=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*l),d=[];for(let A=-u;A<=u;A++)d.push(Math.exp(-A*A/(2*l*l)));for(const A of qS(e))if(Number.isFinite(A.delai))for(let C=0;C<A.nb;C++){const E=A.amp0*Math.pow(we.decroit,C),L=A.delai+C*A.ecart;for(const T of e.rais)for(const S of T.bords){const P=L+S.s/we.vitesse;if(P>=we.duree)break;const F=Math.round(P/nu)*o,B=t.indice(S),$=E*$S(P)*Math.pow(a,S.b);for(let _=-u;_<=u;_++){const R=F+(B+_+o)%o;i[R]=i[R]+$*d[_+u]}}}const f=nu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=f/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),v=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let S=0;S<o;S++){const P=y[S],F=(y[(S+o-1)%o]-2*P+y[(S+1)%o])/(r*r);v[S]=(2*P-g[S]*(1-m)+f*f*(h*F-p*p*P))/(1+m)+i[(A-1)*o+S]*f}const C=Math.min(1,Math.max(0,(we.duree-A*nu)/n.fin)),E=C*C*(3-2*C),L=A%2===0;for(let S=0;S<o;S++){const P=v[S]*E;Math.abs(P)>w&&(w=Math.abs(P)),L&&(b[A/2*o+S]=P)}const T=g;g=y,y=v,v=T}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:nu*2,lignes:M,table:b}}function xZ(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let Wu=0,Hf=!1;function IS(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vv(){Hf=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function US(){Wu&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(Wu),Wu=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),vv()}function OS(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,l=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,d={w:s-2*l,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-l,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:l,my:u,scene:d}}let xf=null;function QS(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(xf?.cle===i)return xf;const a=yZ(e,r,s);return xf={cle:i,contour:a,ondulation:bZ(n??FS(e),a)},xf}function vZ(){if(IS())return;const e=OS();e&&QS(e.scene,e.cadre)}function MZ(){if(US(),IS())return!1;const e=OS();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:l,mx:u,my:d}=e,f=t.getContext("2d");if(!f)return!1;const h=FS(e.scene),{contour:p,ondulation:m}=QS(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),v=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Hf=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{f.beginPath();for(let B=0;B<p.n;B++){const $=g[B],_=p.x[B]+p.nx[B]*$,R=p.y[B]+p.ny[B]*$;B===0?f.moveTo(_,R):f.lineTo(_,R)}f.closePath()},T=new Map,S=(B,$,_,R,J,q,Y)=>{if(_<.004)return;const Q=Math.min(1,Math.round(_*48)/48);if(Q<=0)return;const W=`${B?1:0}|${$.toFixed(2)}|${Q}`;let se=T.get(W);se||(se={papier:B,w:$,a:Q,pts:[]},T.set(W,se)),se.pts.push(R,J,q,Y)},P=performance.now(),F=()=>{const B=performance.now()-P;if(f.setTransform(E,0,0,E,0,0),f.clearRect(0,0,i,a),B>=we.duree){Wu=0,n.classList.remove("sur-echo"),vv();return}f.setTransform(E,0,0,E,u*E,d*E),f.save(),Hf&&(xZ(m,B,g),L(),f.clip()),T.clear(),pZ(h,B,S),f.lineCap="butt",f.lineJoin="round";for(const W of T.values()){f.strokeStyle=W.papier?dn(C,W.a):dn(v,W.a),f.lineWidth=W.w,f.beginPath();const se=W.pts;let Ae=NaN,z=NaN;for(let j=0;j<se.length;j+=4)(se[j]!==Ae||se[j+1]!==z)&&f.moveTo(se[j],se[j+1]),Ae=se[j+2],z=se[j+3],f.lineTo(Ae,z);f.stroke()}f.restore(),Hf&&(L(),f.strokeStyle=dn(w,1),f.lineWidth=A,f.stroke());const $=n.getBoundingClientRect(),_=$.width/s.width||1,R=($.left+$.width/2-r.left)*l-u,J=($.top+$.height/2-r.top)*l-d,q=($.width-M*_)/2*l,Y=mZ(h,B),Q=we.contour;f.beginPath();for(let W=0;W<=Q;W++){const se=-Math.PI+2*Math.PI*W/Q,Ae=q-gZ(Y,se)*_;W===0?f.moveTo(R+Ae*Math.cos(se),J+Ae*Math.sin(se)):f.lineTo(R+Ae*Math.cos(se),J+Ae*Math.sin(se))}f.closePath(),f.strokeStyle=dn(v,1),f.lineWidth=M*_*l,f.stroke(),Wu=requestAnimationFrame(F)};return F(),!0}const wZ=[[2e3,3200],[3400,5e3],[5200,6800]],Mw=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let A1="A",es=0,ur="idle";function mr(e){ur=e,k("pstage").dataset.phase=e}let ww=0,ml=3,Or=0,Ft=!1,Mu=1,Ei=0,Yf=0,Ea=[],Py=[];const k1=new Set;function Mv(e,t){const n=setTimeout(()=>{k1.delete(n),e()},t);k1.add(n)}let Xf=null;function NS(e,t){wv(),Xf=setInterval(e,t)}function wv(){Xf!==null&&(clearInterval(Xf),Xf=null)}function ls(){for(const e of k1)clearTimeout(e);k1.clear(),wv()}function AZ(){if(Ft){const e=Mw[H.level-1]??Mw[0],t=Py[Math.min(Py.length-1,Or)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Or<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Or<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function kZ(){const e=D("pRemain");if(!e)return;if(!Ft){e.style.display="none",e.textContent="";return}const t=Ta(Ea);e.textContent=Da(t),e.style.display="",H.showDiamonds(t)}function Av(){k("pHudRounds").textContent=String(Or);const e=D("pHudRoundsWrap");e&&(e.style.display=Ft?"none":""),is("pLives",ml,Ft?Dt:3),kZ()}function jS(){MZ()||ca(k("pwave"),"go")}function CZ(){ca(k("psquare"),"pulse")}function Qc(e){return(e/1e3).toFixed(2).replace(".",",")}function kv(){ls(),mr("countdown");const e=AZ();A1=e.blind?"B":"A",Mu=e.mul,Ei=e.tol,es=e.lo+Math.floor(Be()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Ft?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),NS(()=>{t--,t>=1?(k("pnum").textContent=String(t),vZ()):(wv(),LZ())},Ft?1e3:760)}function LZ(){mr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=A1==="A"?Qc(0):"",jS();const e=Date.now();A1==="A"&&NS(()=>{const t=Date.now()-e;t<es&&(k("pnum").textContent=Qc(t))},40),Mv(EZ,es)}function EZ(){ls(),mr("wait"),A1==="A"&&(k("pnum").textContent=Qc(es)),CZ(),Mv(()=>{k("pnum").textContent="",mr("ready")},600)}function Aw(){if(ur==="ready")mr("running"),k("pnum").textContent="",jS(),ww=Date.now();else if(ur==="running")mr("result"),Cv(Date.now()-ww);else return!1;return!0}function SZ(e,t){const n=k("prows");te(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const l=document.createElement("div");l.className=a,s.appendChild(l)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function PZ(e,t,n,o){const r=k("prows");te(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",l=document.createElement("div");l.className="p-detail",l.textContent=`cible ${Qc(es)} s · toi ${Qc(n)} s · écart ${i}${Qc(Math.abs(o))} s${a}`,r.append(s,l)}function Cv(e){ls();const t=e-es,n=Math.abs(t)/es;let o,r="";if(Ei>0){const i=Math.abs(t);i<=Ei*.2?(o="Parfait",r="good"):i<=Ei*.4?(o="Excellent",r="good"):i<=Ei*.7?o="Bien":i<=Ei?o="Presque":o="Loin"}else n<=.04*Mu?(o="Parfait",r="good"):n<=.08*Mu?(o="Excellent",r="good"):n<=.15*Mu?o="Bien":n<=.25*Mu?o="Presque":o="Loin";Or++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&mt.mesurer("parfait",Math.abs(t)),s?(Yf++,Ia({scoreEl:k("pHudRounds"),scoreValue:Or,host:k("pHud"),combo:Ft?0:Yf,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(Yf=0,ml--,_a(k("pHud"))),Ft&&Ea.push(s),Av(),Ft){const i=Ei*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));SZ(s,a)}else PZ(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Ft){Mv(()=>{Nr(Ea)?GS():kv()},Hr);return}k("pnextBtn").textContent=ml<=0?"Voir le score":"Suivant"}function GS(){ls(),vv(),Ft||k("presult").classList.remove("show");const e=Ft&&Ll(Ea);Fa("pOver",e),Ft?(H.report(e),k("pOverScore").textContent=`${Ea.filter(Boolean).length} / ${pi}`):k("pOverScore").textContent=`${Or} instants saisis`,k("pOver").classList.add("show")}function TZ(){ls(),mr("idle"),ml=3,Or=0,Ea=[],Av(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function DZ(){ls(),US(),mr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Ty(){Ft=H.active,Ea=[],ml=Ft?Dt:3,Or=0,Yf=0,Py=Qt(wZ),k("parfait").classList.toggle("pdefi",Ft),Av(),kv()}let kw=!1;function BZ(){kw||(kw=!0,k("pgoBtn").addEventListener("click",Ty),k("pnextBtn").addEventListener("click",()=>{ml<=0?GS():kv()}),Ua("pOverAgain",()=>{k("pOver").classList.remove("show"),Ty()}),qo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||Aw()&&e.preventDefault()}),No(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||ur!=="ready"&&ur!=="running"?!1:(e.preventDefault(),Aw(),!0),{section:"parfait",allowWhileTyping:!0}),rb(()=>{ur!=="idle"&&ls()}))}function RZ(){!Ft||ur==="idle"||ur==="result"||(ls(),mr("result"),Cv(es*3))}function FZ(){!Ft||ur==="idle"||ur==="result"||(ls(),mr("result"),Cv(es))}const $Z={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:TZ,stop:DZ,begin:Ty,passer:RZ,reussir:FZ},qZ=.995,Dy=e=>parseFloat(e)||0;function C1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){C1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&C1(n,t))}return t}function _Z(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Dy(t.borderTopWidth),{bas:o}=C1(e,{haut:1/0,bas:n});return o>n?o-n+Dy(t.paddingBottom):0}function IZ(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Dy(getComputedStyle(n).paddingBottom):0)}function UZ(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=C1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function OZ(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=IZ(e),o=_Z(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=qZ)return;const s=Math.round(UZ(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let Cw=!1;function QZ(){if(Cw)return;Cw=!0;const e=co(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=OZ(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(l=>i(l)||mW(l))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const wn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ki=1/240,Lw=.25,NZ=12;class zS{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=wn.longueur*o/wn.segments;this.reprendre(Array.from({length:wn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>Lw&&(this.t=t-Lw);this.t+ki<=t;)this.t+=ki,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=wn.segments,i=wn.longueur*n/s,a=Math.max(0,1-wn.air*ki),l=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const d=r[u],f=(d.x-d.px)*a,h=(d.y-d.py)*a,p=o?wn.brise*n*(u/s)*(.8*Math.sin(l*.63+1.3)+.6*Math.sin(l*1.7-u*.35)):0;d.px=d.x,d.py=d.y,d.x+=f+p*ki*ki,d.y+=h+wn.poids*n*ki*ki}for(let u=0;u<NZ;u++)for(let d=0;d<s;d++){const f=r[d],h=r[d+1],p=h.x-f.x,m=h.y-f.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;d===0?(h.x-=p*y,h.y-=m*y):(f.x+=p*y*.5,f.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const ms=e=>Math.round(e*100)/100;function VS(e){if(e.length<2)return"";const t=e;let n=`M${ms(t[0].x)} ${ms(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${ms(t[r].x)} ${ms(t[r].y)} ${ms(s.x)} ${ms(s.y)}`}const o=t[t.length-1];return`${n}L${ms(o.x)} ${ms(o.y)}`}function jZ(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=wn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(VS(t))),e.beginPath(),e.arc(r.x,r.y,wn.epais*wn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Ac={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Kf={tenu:0,souplesse:.5,suit:1.4},wu=[12,18.5],GZ=12-2.6,Hn={trait:1,tranche:.7,ecrit:.6},L1=new WeakSet,By=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return L1.add(n),n},vf=([e,t])=>[24-e,t],Lv=e=>{const t=[vf(e[0]),vf(e[1]),vf(e[2]),vf(e[3])];return L1.has(e)&&L1.add(t),t},zZ=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],Ew=[zZ,By([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],By([12,20.8],[12,16.2])],Sw=[By([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],E1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],Pw=[Lv(E1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],VZ=[[12,20.8],[12,22.4]],JZ=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],JS=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},WZ=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},WS=e=>e*e*(3-2*e),Tw=e=>Math.max(0,Math.min(1,e));function Zm(e,t){const n=[];for(const o of e){const r=L1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(JS(o,s/r))}return t&&n.pop(),n}function HS(e){const t=Tw(Math.abs(e-wu[0])/GZ);return WS(Tw((t-Kf.tenu)/(1-Kf.tenu)))**Kf.souplesse}function YS([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-wu[0],s=t-wu[1],i=Math.cos(o),a=Math.sin(o);return[wu[0]+r*i-s*a,wu[1]+r*a+s*i]}const e2=(e,t)=>YS(e,t*HS(e[0]));function HZ(){const e=E1[0],t=e[3],n=WZ(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Ac.descente];return[r,[r[0],r[1]+Ac.galbeCol],[t[0]+n[0]/o*Ac.galbeEcrit,t[1]+n[1]/o*Ac.galbeEcrit],t]}const XS=HZ(),YZ=Lv(XS);function Dw(e,t){const n=t*HS(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(YS(JS(e,s),n*s**Kf.suit))}return o}function KS(e,t){const n=(l,u,d=!1)=>({pts:Zm(l,d).map(f=>e2(f,e)),k:u,ferme:d}),o=(l,u,d=!1)=>({pts:Zm(l.map(Lv),d).map(f=>e2(f,-t)),k:u,ferme:d}),r=(l,u)=>({pts:Zm([l],!1).map(d=>e2(d,-t)),k:u,ferme:!1}),s=[n(Ew,Hn.trait,!0),o(Ew,Hn.trait,!0),...Sw.map(l=>n([l],Hn.tranche)),...Sw.map(l=>o([l],Hn.tranche)),...E1.slice(1).map(l=>n([l],Hn.ecrit)),...Pw.slice(1).map(l=>r(l,Hn.ecrit))],i=Dw(XS,e),a=Dw(YZ,-t);return{pages:s,ecrits:[n([E1[0]],Hn.ecrit),r(Pw[0],Hn.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function ZS(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const l=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],d=u[0]-l[0],f=u[1]-l[1],h=Math.hypot(d,f)||1,p=(t+(n-t)*WS(a/s))/2;o.push([i[0]-f/h*p,i[1]+d/h*p]),r.push([i[0]+f/h*p,i[1]-d/h*p])}),[...o,...r.reverse()]}const Bw=e=>Math.round(e*1e3)/1e3;function Br(e,t=!1){return"M"+e.map(n=>`${Bw(n[0])} ${Bw(n[1])}`).join("L")+(t?"Z":"")}const kr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},Rw=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],Fw=1.5*24/kr.taille,$w=[12,22.4],XZ=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,KZ=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function qw(e,t=!1){const n={dy:0,aile:0,reflets:Rw.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/kr.soufflePeriode)*KZ(0,.8,e);n.dy=-3*o,n.aile=kr.pages*o;const r=e-kr.premierReflet;if(r>=0){const s=r%kr.periode;Rw.forEach((i,a)=>{const l=(s-a*kr.refletEcart)/kr.refletDuree;l>=0&&l<1&&(n.reflets[a]={debut:i.de+XZ(l)*(i.a-i.de),long:kr.refletLong*i.l})})}return n}let Ry=!1,_w=0,Mf=!1;const wf=new zS;let Zf=null;function ZZ(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/kr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),eee(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let Iw=0;function eee(e,t){if(t===Iw)return;Iw=t;const n=KS(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Br(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Br(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Br(ZS(i,Fw,Fw*Hn.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Br(n.gomme,!0))}function tee(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:$w[0]+a.x*o,y:$w[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",VS(r)),s?.setAttribute("stroke-width",String(wn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(wn.epais*wn.noeud*o))}function nee(e){Zf=e}function oee(e,t){if(e&&!Ry&&(_w=t,Mf=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Zf&&!Mf?wf.reprendre(Zf,{x:0,y:0},0):wf.pendre({x:0,y:0},0),Zf=null),Ry=e,!e)return;const n=(t-_w)/1e3;ZZ(qw(n,Mf)),Mf||wf.avancer(n,o=>({x:0,y:qw(o).dy})),tee(wf.points())}function ree(){Ry=!1}const Fo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},e7="http://www.w3.org/2000/svg",see="retour",ou="RETOUR",Sa=11,Uw=1.3,iee=.2*11,aee=[3.7,13,22.1,32.1,42.5,52.5],cee=56.2,t7=e=>e*e*(3-2*e),Ow=e=>1-(1-e)**3,kc=e=>Math.max(0,Math.min(1,e)),Fy=e=>e*Math.PI/180;function lee(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function uee(){return Math.min(Fo.largeur,Fo.largeur*(1-Math.cos(Fy(Fo.ouverture))))}function Qw(e,t){const n=Fo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Sa+n.sousMot,l=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:l,yS:l-n.pied,vx:i+n.fuiteX*uee(),vy:a+n.fuiteY*n.hauteur}}function dee(e,t){const n=Fo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Sa};i(a,a,n.sautSurPlace,n.dureeSurPlace);const l=a.x-e.bout,u=Math.max(1,Math.round(l/n.pas));let d=a;for(let p=1;p<=u;p+=1){const m={x:a.x-l*p/u,y:Sa};i(d,m,n.hauteurPas,n.dureePas),d=m}const f={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(d,f,n.descente,n.dureeDescente),i(f,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function fee(e,t,n,o){const r=Fo;if(o<0)return{x:e.lettres[t],y:Sa,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=kc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const d=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*d,sy:1-r.ecrasement*d,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const d=i.a.x+(i.b.x-i.a.x)*a,f=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:d,y:f,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(d,f)}}const l=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+l);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-t7(kc((l-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Au(e){return{angle:Fo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Sa,sx:1,sy:1,opacite:1,dedans:!1}))}}function n7(e){return Math.max(...e.map((t,n)=>n*Fo.decalage+t.duree))}function hee(e){const t=Fo;return n7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function pee(e,t,n){const o=Fo,r=n7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,l=a+o.reouverture;if(n<0||n>=l)return Au(e);if(n<r)return{angle:o.ouverture,lettres:t.map((d,f)=>fee(e,f,d,n-f*o.decalage))};if(n<a){const d=e.lettres.map(f=>({x:f,y:Sa,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-kc((n-r)/o.fermeture)**2),lettres:d}:n<i?{angle:o.claque*Math.sin(Math.PI*kc((n-s)/(i-s))),lettres:d}:{angle:0,lettres:d}}const u=kc((n-a)/o.reouverture);return{angle:o.ouverture*Ow(u),lettres:e.lettres.map(d=>({x:d,y:Sa-o.revient*(1-Ow(u)),sx:1,sy:1,opacite:t7(kc(u*1.4-.25)),dedans:!1}))}}function ho(e,t){const n=document.createElementNS(e7,e);return n.setAttribute("class",t),n}function gs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const mee=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function gee(e){const t=Fo;te(e),e.setAttribute("aria-label",see);const n=document.createElementNS(e7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=ho("clipPath",""),r="porteRetourCoupe";o.id=r;const s=ho("rect","");o.append(s);const i=ho("rect","porte-embrasure"),a=ho("g","porte-lettres"),l=ho("g","porte-lettres");l.setAttribute("clip-path",`url(#${r})`);const u=[...ou].map(T=>{const S=ho("text","porte-lettre");return S.textContent=T,S}),d=ho("path","porte-trait"),f=ho("path","porte-trait"),h=ho("circle","porte-poignee"),p=ho("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),d.setAttribute("stroke-width",String(t.trait)),f.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,l,d,f,h,p),e.append(n);let m=aee,g=cee;function y(){const T=ho("text","porte-lettre porte-mesure");n.append(T);const S=F=>(T.textContent=F,T.getComputedTextLength?.()??0),P=S(ou);if(P>0){const F=Number.parseFloat(getComputedStyle(T).letterSpacing),B=Number.isFinite(F)?F:iee;g=P-B,m=[...ou].map(($,_)=>S(ou.slice(0,_))+(S(ou[_])-B)/2)}T.remove()}let v=Qw(g,m),M=[],b=0;function w(){v=Qw(g,m),M=v.lettres.map((P,F)=>dee(v,F)),b=hee(M);const T=t.perspective*t.largeur*Math.sin(Fy(t.ouverture)),S=v.yB+T+t.trait;gs(n,{viewBox:`0 0 ${v.large} ${S}`,width:v.large*Uw,height:S*Uw})}function A(T){const{x0:S,xR:P,yT:F,yB:B}=v,$=Fy(T.angle),_=P-t.largeur*Math.cos($),R=t.perspective*t.largeur*Math.sin($),J=Math.max(0,Math.min(_,P)-S);gs(i,{x:S,y:F,width:J,height:t.hauteur}),gs(s,{x:S-30,y:F-3,width:J+30,height:t.hauteur+6}),gs(f,{d:`M${P} ${F}L${P} ${B}L${_} ${B+R}L${_} ${F-R}Z`}),gs(d,{d:lee(S,P,_,F,B)});const q=Math.abs(P-_)/t.largeur,Y=.2,Q=_+(P-_)*Y,W=F-R*(1-Y),se=W+(B+R*(1-Y)-W)*t.poigneeY,Ae=q>=.2;gs(h,{cx:Q,cy:se,r:t.poigneeEpais*.75,opacity:Ae?1:0}),gs(p,{x1:Q,y1:se,x2:Q+(Math.sign(P-_)||1)*t.poignee*q,y2:se,"stroke-width":t.poigneeEpais,opacity:Ae?1:0}),u.forEach((z,j)=>{const X=T.lettres[j],K=X.dedans?l:a;z.parentNode!==K&&K.append(z),gs(z,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const L=mi({step(){C+=1},draw(){const T=C*1e3/jo-t.premier,S=T<0?-1:T%t.periode,P=S<0||S>=b;P&&E||(E=P,A(P?Au(v):pee(v,M,S)))}});return w(),A(Au(v)),{demarrer(){y(),w(),A(Au(v)),C=0,E=!0,!mee()&&!L.running&&L.start()},arreter(){L.stop(),A(Au(v))}}}const S1="http://www.w3.org/2000/svg",j0=" ",Qr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},yee={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},ku={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Ks=!1,G0=null,gl="pixele",As=null,Ji="",Ev=null,o7=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function ru(e,t,n){const o=document.createElementNS(S1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const En=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),fi=(e,t,n)=>`${En(e)} ${e>1?n:t}`;function P1(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const bee=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function xee(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const vee=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Mee(){const e=ce("div","carnet-vol"),t={duree:Lu(iE),score:Lu("zephyr"),distance:Lu(sE)},n=mt.dernierVol;for(const[o,r]of bee){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?xee(a,s):o==="distance"?a.append(En(s),ce("small","","m")):a.textContent=En(s),i.append(a),s>0&&n){const l=n[o],u=l>=s,d=ce("div",u?"carnet-suite battu":"carnet-suite"),f=ce("div","carnet-jauge");f.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,l/s)*100}%`,f.append(h);const p=o==="duree"?vee(l):o==="distance"?`${En(l)} m`:En(l);d.append(f,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${j0}: ${p}`)),i.append(d)}e.append(i)}return e}function wee(){const{n:e,nuls:t}=mt.vols;if(e===0)return null;const n=`sur${j0}${En(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${En(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function r7(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ji&&(Ji="",T1()),Sv(e),k("carnetFermer").focus({preventScroll:!0})}),o}function s7(){const e=new Map(Yo.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Aee(e){if(e==="pixele"){const t=s7().titres.length;return["films",t>0?fi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=mt.reconnus("carte").length;return["pays",t>0?fi(t,"pays","pays"):"pays"]}return null}const kee=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Cee(){const e=ce("div","carnet-liste");for(const t of Gc){const n=mt.niveaux(t),o=ce("div",t===gl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Og[t]);r.type="button",r.setAttribute("aria-pressed",String(t===gl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Og[t]}, ${fi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=Aee(t);a&&i.append(r7(a[0],a[1]));const l=ce("span","carnet-pts");l.setAttribute("aria-hidden","true");for(const u of n)l.append(ce("i",kee(u)));o.append(i,l),o.addEventListener("click",()=>See(t)),e.append(o)}return e}function Lee(e,t){const{haut:n,rayon:o,bord:r}=ku,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*ku.pas],l=document.createElementNS(S1,"svg");l.setAttribute("viewBox",`0 0 ${t} ${n}`),l.setAttribute("role","img"),l.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[d,f]=a(u),[h,p]=a(u+1),m=Math.hypot(h-d,p-f),g=(h-d)/m,y=(p-f)/m,v=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;l.append(ru("line",v?"carnet-lien fait":"carnet-lien",{x1:d+g*r,y1:f+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,d)=>{const[f,h]=a(d);if(u.joues===0)l.append(ru("circle","carnet-piste jamais",{cx:f,cy:h,r:o,"stroke-dasharray":`0.1 ${s/ku.grains-.1}`}));else{const m=u.gagnes>0;l.append(ru("circle",m?"carnet-piste valide":"carnet-piste",{cx:f,cy:h,r:o})),m&&l.append(ru("circle","carnet-coeur",{cx:f,cy:h,r:ku.coeur}))}const p=ru("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:f,y:h+.5});p.textContent=String(d+1),l.append(p)}),l}function i7(){const e=D("carnetMontee");e&&(te(e),e.append(Lee(mt.niveaux(gl),e.clientWidth||ku.largeur)))}const su=e=>`moy. ${En(e/1e3,1)}${j0}s`,Eee={pixele:su,memoire:su,carte:su,compte:su,pansophie:su,code:e=>`${En(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${j0}${En(e/1e3,2)}${j0}s`};function a7(){const e=k("carnetDetail");te(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of mt.niveaux(gl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",fi(o.joues,"joué","joués")),ce("span","",fi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",Eee[gl](o.moyenne)))),n.append(r)}e.append(t,n),i7()}function See(e){gl=e;for(const t of co(".carnet-jeu",k(Qr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}a7()}function Pee(){const e=k(Qr.stats);te(e);const t=ce("div","carnet-sous-vol"),n=wee();n&&t.append(n),t.append(r7("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(Mee(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(Cee(),s),e.append(o,r),a7()}function Tee(){const e=k(Qr.films);te(e);const{titres:t,annees:n}=s7();if(t.length===0){P1(e,"Aucun titre",` reconnu sur ${En(Yo.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}P1(e,fi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${En(Yo.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Dee(e){const t=GE(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(S1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const l=document.createElementNS(S1,"path");return l.setAttribute("d",t.d),a.append(l),a}function T1(){const e=k(Qr.pays);te(e);const t=new Set(mt.reconnus("carte")),n=As?As.filter(i=>t.has(i.fr)).length:t.size,o=As?` sur ${En(As.length)}`:"",r=n>0?P1(e,fi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):P1(e,"Aucun pays",` reconnu${o}`);if(Ji&&t.has(Ji)&&r.append(` · ${Ji}`),!As)return;const s=ce("div","carnet-pays carnet-corps");for(const i of As){if(!t.has(i.fr)){const l=ce("div","carnet-case");l.append(ce("span","carnet-point")),s.append(l);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Dee(i)),a.addEventListener("click",()=>{Ji=i.fr;const l=e.scrollTop;T1(),e.scrollTop=l}),s.append(a)}e.append(s)}function Bee(){const e=k(Qr.jour);te(e);const t=ce("div","carnet-jour"),n=Qs.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${En(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${fi(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{D1(),Qs.armer(),o7()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function Sv(e,t=!0){const n=Qr[e??"stats"],o=Qr[G0??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Qr)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,G0=e,k("carnetTitre").textContent=yee[e??"stats"]}}function Nw(){const e=G0;e&&(Sv(null),k(Qr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Ree(){return Ks}function Pv(e){oee(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Fee(){const e=D("carnet");Ks||!e||(Ks=!0,Ji="",Pee(),Tee(),T1(),Bee(),As||jE().then(t=>{As=t,Ks&&T1()},()=>{}),Sv(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),Ev?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function D1(e=!1){if(!Ks)return;Ks=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),Ev?.arreter(),ree(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function $ee(e){o7=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Fee()}),Ev=gee(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{G0?Nw():D1(!0)}),window.addEventListener("resize",()=>{Ks&&i7()}),No(n=>!Ks||n.key!=="Escape"?!1:(G0?Nw():D1(!0),!0),{section:"home",priority:1})}const Af={fenetre:450,appui:120,lent:400};function jw(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class qee{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Af.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Af.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Af.fenetre&&r.t<=t-Af.appui);return o.length?jw(o):n.length?jw(n):null}}const eh=3e3,c7=1.2,$y=60,ys=20,Lr=.75,z0=42*Lr,l7=23*Lr;function _ee(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Iee=(()=>{const e=_ee(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<eh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=z0/Lr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Lr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Lr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Lr});else{const l=(25+e()*33)*Lr,u=(9+e()*9)*Lr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:l,h:u}:{t:"bar",x:s,y:r(),w:u,h:l})}s+=32+e()*30+a}return t})();function Uee(e,t){return((e.x-t)%eh+eh)%eh-$y}function u7(e,t){const n=[];for(const o of Iee){const r=Uee(o,e);r<-$y||r>t+$y||n.push({...o,x:r})}return n}function Gw(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function zw(e,t,n,o){for(const r of u7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+l7;e.fillStyle=it;for(const l of[-1,1])e.beginPath(),e.moveTo(s,i+l*a),e.lineTo(s+z0,i+l*a),e.lineTo(s+z0/2,i+l*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")Gw(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Lr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&Gw(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Ka=.5;class Oee{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const l=Math.ceil((t+2*ys)*Ka),u=Math.ceil((n+2*ys)*Ka);(this.cv.width!==l||this.cv.height!==u)&&(this.cv.width=l,this.cv.height=u),a.setTransform(Ka,0,0,Ka,ys*Ka,ys*Ka),a.globalAlpha=1,a.clearRect(-ys,-ys,t+2*ys,n+2*ys),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),zw(a,n,t,o)):zw(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const $e=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},yl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,bl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Qee=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function d7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const no={descente:56,remontee:38,pose:40},Qd=(()=>{let e=0;const t={};for(const n of Object.keys(no))t[n]=e,e+=no[n];return t.fin=e,t})(),Nee=Qd.fin,Vw=440,Jw=22,jee=.82;function f7(e,t){const n=Qd,o=-t*jee;if(e<n.remontee){const r=e/no.descente;return Vw+(o-Vw)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/no.remontee;return o+(Jw-o)*bl(r)}if(e<n.fin){const r=(e-n.pose)/no.pose;return Jw*(1-bl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Gee(e,t){const n=d7(),o=Qd;if(n.saut=f7(e,t),e<o.remontee){const r=e/no.descente,s=$e((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/no.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*$e(r),n.sy=.96+.04*$e(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/no.pose,s=1-$e(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function zee(e,t){const n=Qd,o=[],r=f7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?$e(e/no.descente*1.6):1-$e((e-n.remontee)/no.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(no.remontee+no.pose);o.push([0,1/(1+Math.max(0,r)/70),$e((s-.4)/.6)])}return o}const Za=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function Vee(e){const t=(e%400+400)%400;let n=0;for(;n+1<Za.length&&Za[n+1][0]<=t;)n++;const o=Za[(n+Za.length-1)%Za.length][1],[r,s]=Za[n],i=$e((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function Ww(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const qy=170,h7=300,th=34;function Jee(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(Ww(e%197),Ww(e%431-14)),peur:0,regard:Vee(e),rieur:!1};if(t&&e>=qy){const r=(e-qy)%h7;if(r<10){const s=$e(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<th){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<th+10){const s=Math.sin(Math.PI*(r-th)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const xn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},Tv=Math.PI/2;function Wee(e){return-Tv*Qee((e-xn.rotation)/xn.rotationDuree)}const Hee=!1;function p7(e,t){return 0}function Yee(e){const t=(n,o)=>({k:yl(n/xn.flecheTrace),alpha:1-$e((n-o)/14)});if(e>=xn.fleche&&e<xn.flecheFin+14)return t(e-xn.fleche,xn.flecheFin-xn.fleche);if(e>=xn.rappel){const n=(e-xn.rappel)%xn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function m7(e){return e===270||e===-90?1:-1}const Si={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function g7(e,t=Math.random){const n=()=>({tours:Math.min(Si.toursMax,Math.floor(t()*(Si.toursMax+1)))+.25,duree:Math.round(Si.dureeMin+t()*(Si.dureeMax-Si.dureeMin))});return{oiseau:{...n(),tours:Si.oiseau},lettres:Array.from({length:e},n)}}function Xee(e){return 1-(1-Math.max(0,Math.min(1,e)))**Si.freinage}function y7(e,t,n=.25){return t*n*4*Tv*(1-Xee(e))}const b7={ecart:5};function Kee(e){return Math.max(0,...e.lettres.map((t,n)=>n*b7.ecart+t.duree))}function Zee(e,t,n,o){return y7((t-e*b7.ecart)/o.duree,n,o.tours)}const _y=34;function ete(e,t,n){return(e+t*Tv)*(1-bl(n/_y))}const tte=34;function nte(e,t,n){if(!(n||!(t>=0&&t<tte))){if(t<7){const o=yl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const B1=60;function ote(e){return e===null||e<=0?1:1-2*$e((e-10)/35)}function Dv(e,t){return t.h>0?e.h/t.h:1}function rte(e,t,n,o){const r=Dv(t,n),s=o>0,i=f=>(f-t.w/2)/r+n.w/2,a=f=>(f-t.h/2)/r+n.h/2,l=f=>s?t.w-f:f,u=f=>s?t.h-f:f,d=[];for(const f of u7(e,t.w)){const h=f.y*t.h;if(f.t==="gate"){const p=s?l(f.x+z0):f.x;d.push({t:"gate",x:i(p),w:z0/r,cy:a(u(h)),gap:f.gap/r,half:(f.gap/2+l7)/r,scored:!1,flash:0})}else f.t==="bar"?d.push({t:"bar",x:i(l(f.x)),y:a(u(h)),w:f.w/r,h:f.h/r}):d.push({t:f.t,x:i(l(f.x)),y:a(u(h)),s:f.s/r})}return d}function ste(e,t){return c7/Dv(e,t)}function ite(e,t,n){const o=Dv(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function ate(e){return bl(e/B1)}function cte(e){return $e((e-B1*.4)/(B1*.6))}const kt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function x7(){const e=kt.touche-kt.entre,t=kt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:kt.entre,plane:kt.entre+e*.38,freine:kt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const v7=(22.4-12)/24,Gn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function t2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,l]=e[o+1],u=a-s,d=(t-s)/u,f=d*d,h=f*d;return i*(2*h-3*f+1)+r(o)*u*(h-2*f+d)+l*(-2*h+3*f)+r(o+1)*u*(h-f)}function kf(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,l,u,d]=[i(r-1),i(r),i(r+1),i(r+2)],f=h=>.5*(2*l[h]+(-a[h]+u[h])*s+(2*a[h]-5*l[h]+4*u[h]-d[h])*s*s+(-a[h]+3*l[h]-3*u[h]+d[h])*s*s*s);return[f(0),f(1)]}function Hw(e){const t=kt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+kt.ecart+n:e.oiseau.gauche-kt.ecart-n,a={x:e.cible.x+8*kt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function lte(e){return[[e.entre,kt.battements],[e.plane-.06,kt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function ute(e){return[[e.entre,kt.ailes],[e.plane-.06,kt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,kt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function dte(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const ec=1/240;class fte{constructor(t){this.scene=t}horaire=x7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new zS;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+v7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=lte(n),r=Math.ceil((n.fin-n.entre)/ec)+2,s=[],i=[];let a=0,l=0;for(let m=0;m<r;m++){const g=n.entre+m*ec;s.push(a),i.push(l);const y=Math.max(0,-Math.cos(a));let v=0;g<n.plane?v=1+.55*y:g<n.freine?v=1-.25*Gn(n.plane,n.freine,g):g<n.touche&&(v=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),l+=v*ec,a+=2*Math.PI*t2(o,g)*ec}const u=i[Math.round((n.touche-n.entre)/ec)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:d}=Hw(this.scene),f=[0];let h=kf(d,0);for(let m=1;m<=400;m++){const g=kf(d,m/400);f.push(f[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=f[400]||1;this.longueurs=f.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/ec;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=Hw(o),i=kt.maladresse,a=(t-n.entre)/(n.touche-n.entre),l=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,d]=kf(r,l);const f=kf(r,Math.min(1,l+.01))[0]-u,h=this.lire(this.phases,t);let p=t2(ute(n),t);t>n.freine+.08&&t<n.touche&&(p=kt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=t2(dte(n),t)+p*Math.sin(h);const g=i*26*Gn(n.touche-.02,n.touche+.06,t)*(1-Gn(n.saut-.14,n.saut-.02,t));let y=m+g,v=0,M=1,b=1;if(a<1){const w=.18-.1*Gn(n.freine-.05,n.freine+.15,t);d+=w*p*Math.sin(h),v=Math.max(-8,Math.min(8,f*2))*(1-Gn(n.freine-.1,n.freine+.1,t)),v+=-13*Gn(n.freine-.06,n.freine+.2,t)*(1-Gn(n.touche-.1,n.touche,t));const A=Gn(n.plane-.05,n.plane+.15,t)*(1-Gn(n.freine-.15,n.freine,t))*Gn(o.nom.bas+20,o.nom.bas+110,d),C=2*Math.PI*(t-n.plane)/1.4;u+=kt.balance*Math.sin(C)*A,v+=7*Math.cos(C)*A,y+=5*Math.cos(C)*A,m-=5*Math.cos(C)*A}else{const w=(L,T)=>t>=L?T*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const C=(L,T,S)=>t>=L?T*Math.exp(-(t-L)/.28)*Math.sin((t-L)*S):0;if(v=C(n.touche,-11*i,13)+C(n.reTouche,kt.cote*4*i,15),t<n.saut)u=s.x,d=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),d=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,d=o.cible.y;const E=Gn(n.repos,n.fin,t);v*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=Gn(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:d,rot:v,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let Yw=null;function hte(){return typeof Path2D>"u"?null:(Yw??=JZ.map(e=>new Path2D(e)),Yw)}let tc=null;function pte(e){return tc??=document.createElement("canvas"),(tc.width!==e.width||tc.height!==e.height)&&(tc.width=e.width,tc.height=e.height),tc.getContext("2d")}function mte(e,t,n,o,r){const s=hte();if(!s||t.fini)return;const i=pte(e.canvas);if(!i)return;const a=n/24,l=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+v7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},d=e.getTransform(),f=1.3*n*Math.max(Math.hypot(d.a,d.b),Math.hypot(d.c,d.d)),h=d.a*t.x+d.c*t.y+d.e,p=d.b*t.x+d.d*t.y+d.f,m=Math.max(0,Math.floor(h-f)),g=Math.max(0,Math.floor(p-f)),y=Math.min(i.canvas.width,Math.ceil(h+f))-m,v=Math.min(i.canvas.height,Math.ceil(p+f))-g;if(y<=0||v<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,v),i.setTransform(d),i.save(),u(i);const M=KS(t.aG,t.aD);for(const w of M.pages)i.lineWidth=l*w.k,i.stroke(new Path2D(Br(w.pts,w.ferme)));i.lineWidth=l*Hn.tranche,i.stroke(new Path2D(Br(VZ))),i.globalCompositeOperation="destination-out";const b=new Path2D(Br(M.gomme,!0));i.lineWidth=l+2*Ac.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,v,m,g,y,v),e.restore(),e.save(),u(e),e.lineWidth=l*Hn.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Br(w.pts)));for(const w of M.bords)e.fill(new Path2D(Br(ZS(w,l,l*Hn.ecrit),!0)));e.translate(0,Ac.descente),e.lineWidth=l;for(const w of s)e.stroke(w);e.restore()}const Xn={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},gte='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',yte=44,M7=30,w7=34,A7=9;(Xn.texte.length-1)*A7+M7+w7;function bte(e,t){return`${e.poids} ${t}px ${gte}`}function k7(e,t,n){e.font=bte(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function Xw(e,t,n,o,r){const s=k7(e,n,o);let i=t-s/2,a=0;for(const l of n.texte){const u=e.measureText(l).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function Kw(e,t,n,o,r,s,i,a){if(i<=.005)return;const l=k7(e,o,r);let u=t-l/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let d=0;for(const f of o.texte){const h=s-d*A7,p=Math.max(0,Math.min(1,h/yte)),m=Math.max(0,Math.min(1,(h-M7)/w7)),g=m*m*(3-2*m),y=e.measureText(f).width,v=a?.(d)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(f,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=V,e.fillText(f,M,n))};if(e.save(),v!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(v),e.translate(-(u+y/2),-(n-w))}b(),e.restore(),u+=y+o.esp*r,d++}e.restore()}const Rr=3,V0=20,Zw=V0+Qd.remontee,xl=V0+Nee,n2=x7().fin*60,C7=xl-30,xte=12,vte=72,L7=60,Mte=40,wte=90,qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Zs=null,gr=null,Iy=null,E7=0,re=0,ve="repos",Te=!1,R1=0;const Tt=1/0;let vl=Tt,Ml=Tt,Qo=Tt,Hu=-1,F1=0,S7=Math.random,aa=g7([...Xn.texte].length,S7),J0=0,$1=0,o2=null,$o=Tt,Jp=Tt,Nd=Tt,jd=Tt,q1=Tt,Wp=!1,_1=null,Fn=null,ei=null,oo=null,Co={x:0,y:0},W0=!1,H0=!1,qn=null,Yu=!1,ro=!1,Bv=Tt,Hp=0,nh=1,Uy=0,Xu=null,Y0=!1,ti=null,X0=!1;function ts(){return typeof matchMedia=="function"&&matchMedia(sd).matches}function Ate(){if(!ro)return null;if(ti)return ti.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const kte=56;function pn(){const e=gr?.width??0,t=gr?.height??0,n=t>e,o=t/2,r=Ate();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+kte:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function P7(e){return e.h/2-11*Rr-(e.port?56:22)}function T7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!gr||!t)return null;const n=gr.ctx,o=Xn.taille*e.titreEch,r=Xw(n,e.cx,Xn,o,0),s=Xw(n,e.cx,Xn,o,[...Xn.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),l=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Rr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-l.left,y:a.top+a.height/2-l.top},taille:a.width||48,w:e.w}}function eA(e,t){if(!Te&&e<V0)return null;let n=t.cx,o=t.cy,r=Rr,s;Te?s=d7():e<xl?s=Gee(e-V0,P7(t)):s=Jee(e-xl,ve==="repos"),n+=s.dx,Te||nte(s,e-vl,ts());let i=0;if(e>=Ml&&e<Qo){const h=e-Ml;i=p7();const p=(h-xn.rotation)/xn.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Qo;if(a>=0&&!Te&&Hee){i=ete(F1,Hu,a);const h=Math.abs(F1+Hu*(Math.PI/2));if(h>.1&&a<_y){const p=a/_y;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-$e(p*1.4)))}}else if(a>=0&&!Te&&a<aa.oiseau.duree){const h=a/aa.oiseau.duree;i=y7(h,Hu,aa.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*$e((h-.75)/.25))}ve==="calibre"&&e>=$o&&(n+=Co.x,o+=Co.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Co.x,Co.y)/12)));const l=e-Nd;!Te&&l>=0&&l<L7&&(l<14?s.rot+=.3*Math.sin(Math.PI*l/14):l<26&&(s.rot+=.18*Math.sin(Math.PI*(l-14)/12)),l>=2&&l<30&&(s.rieur=!0));let u=1;const d=e-jd;if(d>=0&&Fn)if(d<qe.elan){const h=$e(d/qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(d-qe.elan)/(qe.pose-qe.elan)),p=bl(h);n=Fn.de.x+(Fn.vers.x-Fn.de.x)*p,o=Fn.de.y+(Fn.vers.y-Fn.de.y)*p,r=Rr+(1-Rr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-$e(h*2)}let f=o+s.dy*(r/Rr)-s.saut*(r/Rr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,f-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,f=o+p*y+m*g;const v=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-v/.8)}return{x:n,y:f,tour:i,base:o,s:r,o:s,ombre:u}}function Cte(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,Y1(e,t.o.queue),e.fill(),t.o.rieur?uD(e):ad(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Lte(e,t,n){if(t.ombre<=0)return;const o=re-V0;if(!Te&&o>=0&&re<xl){for(const[i,a,l]of zee(o,P7(n)))l<=0||(e.save(),e.globalAlpha=.11*a*l,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Rr),3.6*s*(t.s/Rr),0,0,7),e.fill(),e.restore()}function Ete(){const e=[],t=Math.min(vl,re);for(let n=xl+qy+th;n<t;n+=h7)e.push([n,.45]);return ts()||e.push([vl+24,.35]),e}function Ste(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Ete()){const s=re-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=it;for(let a=0;a<6;a++){const l=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+l*(16+u*9+26*yl(i)*(.6+u*.3)),n-2-6*yl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Pte(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Tte(e,t){if(re<Ml)return;const n=(1-J0)*(1-Math.min(1,Math.max(0,re-Qo)/10));if(n<=0)return;const o=re-Ml,r=Te?-Math.PI/2:Wee(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/xn.trace);if(e.setLineDash([a*640,9999]),Pte(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:$e((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),re>=Qo)return;const l=Te?{k:1,alpha:1}:Yee(o),u=n*l.alpha;if(u<=.01||l.k<=0)return;const d=128,f=.55,h=f-.85*l.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,d,f,h,!0),e.stroke(),e.translate(t.cx+d*Math.cos(h),t.cy+d*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*$e((l.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Dte(e,t){if(ve==="calibre"&&re>=$o){const r=re-$o;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*yl(a),0,7),e.stroke(),e.restore()}return}const o=re-Nd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-$e(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*yl(r),0,7),e.stroke(),e.restore()}}function Bte(e,t){const n=Fn?.cadre;if(!n)return;const o=$e(t/.5),r=$e((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,l=n.w-n.bord,u=n.h-n.bord,d=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const f=(l/2-d)*o,h=i+l/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-f,p),e.lineTo(h+f,p);if(e.stroke(),r>0){const p=(u/2-d)*r;e.beginPath();for(const[m,g]of[[i+d,-1],[i+l-d,1]])e.moveTo(m,a),e.arc(m,a+d,d,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*d,a+d+p),e.moveTo(m,a+u),e.arc(m,a+u-d,d,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*d,a+u-d-p);e.stroke()}e.restore()}let Cc=0,tA=-1;function D7(e){Math.abs(e-tA)<.004||(tA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function nA(e,t,n){Cc=1-(1-Cc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function Rv(){if(!gr)return;const e=gr.ctx,t=pn();e.clearRect(0,0,t.w,t.h),Cc=0;const n=re-jd;let o=n>=0?1-$e((n-qe.voile[0])/(qe.voile[1]-qe.voile[0])):1;if(ro){o=Math.min(o,1-$e((re-Jp)/wte));const i=1-$e((re-Bv)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Cc=1-(1-Cc)*(1-i*o),e.fillStyle=_e,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&nA(e,t,o),Iy?.cacher()}else{const i=Te?1:$e(re/50);Y0=t.port&&ts(),Iy?.dessiner(t.w,t.h,Hp,i*.85,o,Y0?"couche":"droit"),o>0&&nA(e,t,o)}n>=0&&!ro&&Bte(e,(n-qe.cadre[0])/(qe.cadre[1]-qe.cadre[0]));const r=qn&&n<0?qn.etat(re/60):null;if(Te||re>=Zw){const i=Xn.taille*t.titreEch;if(n<qe.titre[0]||!Fn?.titre)n<qe.titre[0]&&Kw(e,t.cx,t.titreY,Xn,i,Te?1/0:re-Zw,Yu?0:1,Rte());else{const a=bl((n-qe.titre[0])/(qe.titre[1]-qe.titre[0])),l=Fn.titre,u={...Xn,esp:Xn.esp+(l.esp-Xn.esp)*a};Kw(e,t.cx+(l.cx-t.cx)*a,t.titreY+(l.base-t.titreY)*a,u,i+(l.taille-i)*a,1/0,Yu?0:1-$e((a-.7)/.3))}}const s=eA(re,t);if(s&&W0===!1){if(Lte(e,s,t),n<0&&Ste(e,s),Tte(e,t),Dte(e,t),n>=qe.elan&&n<qe.pose+12){e.save(),e.fillStyle=it;for(let i=1;i<=5;i++){const a=eA(re-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-$e((n-qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Cte(e,s)}r&&qn&&!r.fini&&!Yu&&(jZ(e,qn.ficelle.points(),qn.scene.taille/48,V),mte(e,r,qn.scene.taille,1.5,V)),D7(Cc)}function Rte(){const e=re-Qo;if(!(Te||!(e>=0)||e>Kee(aa)))return t=>Zee(t,e,Hu,aa.lettres[t])}let Oy="";function B7(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&re>=$o?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!Te&&re-$o<Mte);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Oy)return;Oy=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Fte(){if(pn().port&&ts()){R7();return}F7()}function R7(){ve="tourne",Ml=re,Jp=Tt,Qo=Tt,J0=$1=0,o2=null,Xu=null,oo?.(),oo=Wp?D9(e=>{if(ve!=="tourne")return;o2??=e.roll,Xu=e.roll-o2;const t=Math.abs(Xu);$1=Math.max(0,Math.min(1,(t-12)/30))}):null}function F7(){if(!Wp||X0){jy(rA());return}ve="calibre",$o=re+rA(),Jp=$o,ei=new qee,q1=Tt,oo?.(),oo=D9((e,t)=>{ve!=="calibre"||!ei||re<$o||(ei.ajouter(e,t),q1=re)})}function $7(e){if(!Zs||!gr||ve==="depart"||ve==="parti")return;const t=!Te&&ts()&&!e.port;if(t&&!ro){const n=Y0;Y0=!1;const o=m7(Q7());Zs.ouvrirApercu(n?(r,s)=>$te(e,o,r,s):void 0),ro=!0,Bv=n?-Tt:re,D("taw")?.classList.add("apercu","entree-titre"),_7()}else!t&&ro&&(Yp(),D("taw")?.classList.remove("apercu","entree-titre"),Zs.fermerApercu(),ro=!1)}function oA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function $te(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},l=oA("#tawCanvas",s,i),u=oA("#taw .g-cadre",s,i),d={x:l?l.x:(a.w-n)/2,y:l?l.y:(a.h-o)/2,w:n,h:o};return ti={t:re,ecran:a,canevas:d,origine:{x:d.x-(u?u.x:d.x)+n/2,y:d.y-(u?u.y:d.y)+o/2},hautCadre:u?u.y+i:null},{obs:rte(Hp,a,d,t),allure:ste(a,d)}}const Fv=()=>document.querySelector("#taw .g-cadre"),q7=()=>document.querySelector("#taw .g-bande");function _7(){if(!ti)return;const e=re-ti.t,t=Fv(),n=q7();if(e>=B1||!t){Yp();return}const{canevas:o,ecran:r,origine:s}=ti,i=ate(e),a=ite(i,r,o),l=cte(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(l*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(l))}function Yp(){ti=null,D("taw")?.classList.remove("liaison");const e=Fv();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=q7();t&&(t.style.opacity="")}function qte(e){const t=Fv();if(!ti||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function _te(){const e=Math.max(0,re-Uy);if(Uy=re,Te)return;const t=ve==="tourne"&&Wp?ote(Xu):1;nh+=(t-nh)*.3,Hp+=c7*nh*e}let Qy=!1;function I7(e){const t=Qy&&!e.port;Qy=e.port,!(!t||!ts())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&U7()}function U7(){F1=ve==="tourne"?p7():0,Qo=re,Hu=m7(Q7()),aa=g7([...Xn.texte].length,S7)}function rA(){return Qo===Tt?0:Math.max(0,Qo+aa.oiseau.duree+xte-re)}function O7(e){Yu=ts()&&!e.port&&ve!=="repos"&&ve!=="demande"}function Ny(){_te(),I7(pn()),$7(pn()),_7(),H0&&ve==="repos"&&re>=C7&&I1();const e=pn();if(ve==="demande")_1!==null&&(Te||ts()||re-vl>=24)&&Fte();else if(ve==="tourne")J0+=($1-J0)*.3,e.port||(Qo===Tt&&U7(),oo?.(),oo=null,F7());else if(ve==="calibre"&&ei){if(e.port&&ts()){R7();return}const t=ei.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Co={x:Co.x+(n.x-Co.x)*.3,y:Co.y+(n.y-Co.y)*.3},re-$o>vte&&q1===Tt&&(oo?.(),oo=null,jy())}else if(ve==="note")re-Nd>=(Te?20:L7)&&jy();else if(ve==="depart"){const t=re-jd,n=D("taw");ro&&t>=qe.voile[0]&&n?.classList.remove("apercu"),t>=qe.titreReel&&n?.classList.remove("entree-titre"),t>=qe.bande&&n?.classList.remove("entree-bande"),t>=qe.pose&&!W0&&(W0=!0,ro?_t.finApercu({garderTenue:X0}):_t.envol()),t>=qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=qe.fin&&N7()}}function Q7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Ite(){if(ve!=="calibre"||!ei||re<$o)return;const e=ei.reference(performance.now());e&&gz(e),X0=!0,oo?.(),oo=null,ve="note",Nd=re,Co={x:0,y:0}}function jy(e=0){if(!Zs)return;if(ve="depart",jd=re+e,ro){_t.choisirDepart(qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Fn=qte(sA);return}if(Te){Zs.ouvrirVol(X0),_t.envol(),W0=!0,N7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Zs.ouvrirVol(X0),Fn=sA()}function sA(){const e=pn(),t=_t.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),l=getComputedStyle(o),u=parseFloat(l.fontSize)||15,d=parseFloat(l.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-d)/2,base:a.top+a.height/2+.35*u,taille:u,esp:d/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function N7(){ve="parti",D7(0),Yp(),ro=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(R1),oo?.(),oo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Zs?.fermerAccueil()}function j7(e){if(ve==="parti"||(re=Te?re+1:(e-E7)/1e3*60,Ny(),ve==="parti"))return;if(O7(pn()),qn&&re<n2&&(qn.scene=T7(pn())??qn.scene),qn?.avancerFicelle(re/60),qn&&re>=n2){const n=qn.relaisFicelle();n&&nee(n)}Rv(),B7(pn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),Pv(ve==="repos"&&!H0&&(Te||re>=Math.max(xl,n2))),R1=requestAnimationFrame(j7)}function I1(){if(!(ve!=="repos"||Ree())){if(Pv(!1),!Te&&re<C7){H0=!0,Xh();return}H0=!1,vl=re,ve="demande",_1=null,Xh().then(e=>{Wp=e,_1=e,Te&&Ny()}),Te&&Ny()}}function Ute(){if(!gr)return;gr.measure(),Qy=pn().port,cancelAnimationFrame(R1),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,E7=performance.now(),re=0,ve="repos",vl=Ml=Qo=$o=Jp=Nd=jd=Tt,J0=$1=0,F1=0,Yu=!1,q1=Tt,_1=null,Fn=null,ei=null,W0=!1,H0=!1,ro=!1,Bv=Tt,Yp(),Hp=0,nh=1,Uy=0,Xu=null,Y0=!1,D("taw")?.classList.remove("apercu"),Co={x:0,y:0},Oy="",D("accueilMot")?.classList.remove("on"),Qs.quitter(),D1();const e=Te?null:T7(pn());qn=e?new fte(e):null,Pv(Te),Rv(),R1=requestAnimationFrame(j7)}function Ote(e){Zs=e,Iy=new Oee(k("accueilFond")),gr=ob(k("accueilCanvas"),()=>{ve!=="parti"&&($7(pn()),O7(pn()),I7(pn()),Rv(),B7(pn()))}),k("home").addEventListener("click",I1),k("home").addEventListener("pointerdown",Ite),No(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(I1(),!0),{section:"home"})}const Qte=new Set(["parfait"]),Nte=8e3;let wl=null,Ku=0,zn=null;function G7(){return wl?D(wl.section):null}function z7(){return!!G7()?.querySelector(".g-over.show")}function jte(){zn?.classList.remove("on")}function Gte(){if(Ku=0,!wl||z7())return;const e=G7()?.querySelector(".g-cadre");e&&(zn||(zn=document.createElement("button"),zn.type="button",zn.className="link g-passe",zn.textContent="Je passe",zn.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),zte()})),zn.parentElement!==e&&e.appendChild(zn),zn.offsetWidth,zn.classList.add("on"))}function zte(){const e=wl;!e||z7()||e.passer()}function Vte(e){$v(),!Qte.has(e.key)&&(wl=e,Ku=setTimeout(Gte,Nte))}function $v(){Ku&&clearTimeout(Ku),Ku=0,jte(),zn?.remove(),wl=null}const U1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Jte(e,t){if(t<0)return null;const[n,o,r,s,i,a,l]=e.h,u=lt.vie[0]+(lt.vie[1]-lt.vie[0])*r;if(t>u)return null;const d=t/1e3,f=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(f,h)||1,m=lt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,f)+(i-.5)*.9,y=Math.cos(g)*m,v=Math.sin(g)*m-(lt.monte[0]+(lt.monte[1]-lt.monte[0])*a),M=lt.frein,b=lt.gravite/M,w=1-Math.exp(-M*d),A=Math.sin(d*(5+4*l)+o*20)*lt.flotte*U1(d*2),C=t/u;return{x:e.x+y*w/M+A,y:e.y+b*d+(v-b)*w/M,rot:i*6+d*(6+10*a)*(l<.5?-1:1),bascule:Math.cos(d*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Wte=lt.effrite+lt.vie[1],Hte={cote:150,haut:140,bas:260};let oh=null;function Gy(){oh?.boucle.stop(),oh?.cv.remove(),oh=null}function Yte(){return lh.map(e=>_b(e,1))}function Xte(e,t){return lt.effrite*U1(e+(t-.5)*.25)}function Kte(e,t){const n=U1(e/(t*lt.vert));return{vire:n*n*(3-2*n),installe:U1(e/lt.installe)}}const Zte=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function ene(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function tne(e){if(Gy(),ene())return!1;const t=jk(e,Hte);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:l,bas:u,gauche:d,droite:f}=t,h=(d+f)/2/o,p=(l+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=kL(s,r,t.ch,m,{forme:"papier",petite:lt.petit*o,grande:lt.grand*o,long:lt.long},Math.random),y=LL(s,r,m,t);if(!y||!g.length)return!1;let v=1;for(const S of g)v=Math.max(v,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=CL(g),b=Yte(),w=g.map((S,P)=>{const F=S.cx/o,B=S.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),_=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:F,y:B,ox:h,oy:p,h:$},m:S,place:M.places[P]??{x:0,y:0},depart:Xte(Math.hypot(F-h,(B-p)*2)/v,Math.random()),teinte:_,papier:S.pixels.length>=o*o,parti:!1}}),A=Lg(s,r,g,M),C=Lg(s,r,g,M,S=>Zte(w[S]?.teinte??"#16160F"));if(!A||!C)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of w){const P=Jte(S.p,E-S.depart);if(!P)continue;const F=lt.vie[0]+(lt.vie[1]-lt.vie[0])*S.p.h[2],{vire:B,installe:$}=Kte(E-S.depart,F),_=S.m,R=_.x1-_.x0+1,J=_.y1-_.y0+1,q=R/o,Y=J/o,Q=_.x0/o-S.p.x,W=_.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*$),B<1&&(n.globalAlpha=P.alpha*(1-B),n.drawImage(A,S.place.x,S.place.y,R,J,Q,W,q,Y)),!(B<=0))if(S.papier){n.globalAlpha=P.alpha*B*(1-B),n.drawImage(C,S.place.x,S.place.y,R,J,Q,W,q,Y),n.globalAlpha=P.alpha*B,n.fillStyle=S.teinte;const se=_.long?2:3,Ae=_.long?4.5:3,z=q+(se-q)*B,j=Y+(Ae-Y)*B;n.fillRect(-z/2,-j/2,z,j)}else n.globalAlpha=P.alpha*B,n.drawImage(C,S.place.x,S.place.y,R,J,Q,W,q,Y)}n.globalAlpha=1},T=mi({step(){E+=1e3/jo;for(const S of w)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<Wte?!0:(Gy(),!1)},draw:L});return Gk(t,"zconfettis"),L(),oh={boucle:T,cv:t.cv},T.start(),!0}const nne=420,iA=280,one=50,Xp=380,qv=160,nc=560,V7=180,J7=qv+20+Xp,r2=J7+V7,ks=qv+20+Xp,zy=nne,rne=380,s2=170,iu=1900,W7="rgba(22,22,15,0.08)",H7="var(--slow)",Y7="var(--bouclier)",Oa=new Map,Vy=new Map;let ao=null,X7=null;function sne(e,t){for(const n of e)Oa.set(n.key,n);X7=t}function Jy(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _v(){D("defiBanner")?.classList.remove("on")}let Ss=null,Al=!1,Zu=null,Cs=null,Iv="0%",O1="0%",Wy=0;function ine(){Al&&Kp();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),Zu=e.parentElement,!Zu))return;Cs=document.createElement("div"),Cs.dataset.zspacer="1",Cs.style.height=`${o.bottom-n.top}px`,Cs.style.width="100%",Cs.style.pointerEvents="none",Zu.insertBefore(Cs,e);const r=(l,u,d)=>{l.style.position="fixed",l.style.zIndex="70",l.style.margin="0",l.style.left=`${u.left}px`,l.style.top=`${u.top}px`,l.style.width=`${u.width}px`,l.style.height=`${u.height}px`,l.style.borderRadius=d,l.style.overflow="hidden",l.style.background=W7};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Wy=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=l=>l&&(l.style.width||getComputedStyle(l).width)||"0%";Iv=a(s),O1=a(i),s&&(s.style.height="100%",s.style.background=H7),i&&(i.style.height="100%",i.style.background=Y7,i.style.marginLeft="auto"),document.body.append(e,t),Ss=e,Al=!0,_t.holdGauges(!0)}function Kp(){if(Al){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",Iv],["tawWipeFill",O1]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??Zu;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Cs?.remove()}D("zTimebar")?.remove(),_t.holdGauges(!1),Ss=null,Al=!1,Zu=null,Cs=null}let ft=null,_n=null,Cu=null,Nc=null;function ane(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Zp(),ft=document.createElement("div"),ft.id="zHud",ft.style.left=`${o.left}px`,ft.style.top=`${o.top}px`,ft.style.width=`${o.width}px`,ft.style.height=`${o.height}px`,_n=t.cloneNode(!0),_n.removeAttribute("id"),_n.removeAttribute("aria-live"),_n.style.left=`${r.left+r.width/2-o.left}px`,Cu=n.cloneNode(!0),Cu.removeAttribute("id"),Cu.style.left=`${s.left+s.width/2-o.left}px`,ft.append(_n,Cu),document.body.appendChild(ft),document.body.classList.add("zhud"),Nc=e,e.style.visibility="hidden")}let Uv=!1,e0=null;function cne(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function K0(){if(!Uv||!ft||!_n)return;const e=parseFloat(ft.style.left)||0,t=parseFloat(ft.style.top)||0,n=e+(parseFloat(ft.style.width)||0)/2,o=_n.getBoundingClientRect().width,r=ot.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?cne():0,a=s+i+o;_n.style.left=`${n+a/2-o/2-e}px`,r&&ot.placer(n-a/2+s/2,t)}function lne(){if(Ov(),!(!ft||!_n)){if(Uv=!0,typeof ResizeObserver=="function"){e0=new ResizeObserver(()=>K0()),e0.observe(_n);const e=ot.bloc();e&&e0.observe(e)}K0()}}function Ov(){e0?.disconnect(),e0=null,Uv=!1}function une(){const e=Nc,t=ft;vne(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${s2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${s2}ms ease`,t.style.opacity="0"),Nc=null,window.setTimeout(()=>{Zp(),e&&(e.style.transition="",e.style.opacity="")},s2)}function Zp(){Ov(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Nc&&(Nc.style.visibility=""),Nc=null,ft=null,_n=null,Cu=null}function Qv(){return ao?Oa.get(ao)??null:null}function Nv(){const e=Qv();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Hy(e){if(!Ss||!ao||Nv())return;const t=Qv();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Ss.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ss.offsetWidth):Ss.style.transition="none",Ss.style.top=`${r.top}px`)}function Yy(e){if(!ft||!ao||Nv())return;const t=Qv();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(ft.style.transition="top .30s cubic-bezier(.42,0,.18,1)",ft.offsetWidth):ft.style.transition="none",ft.style.top=`${o.top}px`,K0())}function aA(){Hy(!1),Yy(!1)}function cA(e){return e.filter(t=>t==="plein").length}function lA(e,t){te(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function dne(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function fne(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const hne={diamonds(e){if(!_n)return;const t=_n;if(t.classList.contains("dia")){const n=cA(dne(t));lA(t,e),cA(e)>n&&fne(t),K0();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),lA(t,e),t.style.opacity="1",K0()},170)},entame(e){ot.entamer(e)},time(e){const t=Ss?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ot.acquire(),Dne()}};function pne(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function mne(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function gne(){const e=_t.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),_t.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${nc}ms ${s}`,`top ${nc}ms ${s}`,`font-size ${nc}ms ${s}`,`letter-spacing ${nc}ms ${s}`,`text-indent ${nc}ms ${s}`,`font-weight ${nc}ms ${s}`].join(", "),r.style.left=`${mne(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function yne(){const e=D("tawLives");e&&co(".heart",e).forEach((t,n)=>{const o=90+n*one;t.style.transition=[`transform ${iA}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${iA}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function bne(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=qv+20+Xp;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function xne(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Wy>0?Wy:s/2,a=Math.min(s,n.getBoundingClientRect().width),l=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const d of[e,t,n,o])d.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${l}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const d of[e,t])d.style.transition=`background-color ${ks}ms ease`,d.style.backgroundColor=W7;n.style.transition=`background-color ${ks}ms ease, width ${ks}ms ${r}`,n.style.backgroundColor=H7,n.style.width=Iv,o.style.transition=[`background-color ${ks*.6}ms ease`,`width ${ks}ms ${r}`,`margin-left ${ks}ms ${r}`].join(", "),o.style.backgroundColor=Y7,o.style.width=O1,o.style.marginLeft=`calc(100% - ${O1})`}function vne(){const e=D("tawLives");if(e)for(const t of co(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Mne(){const e=D("tawLives");if(e)for(const t of co(".heart",e))t.style.transition=[`transform ${zy}ms cubic-bezier(.42,0,.2,1)`,`opacity ${zy*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function wne(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Xp}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Ane(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ks}ms ease`,t.style.opacity="1")}}function kl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of co(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Al&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of co(".zmorph-title"))o.remove()}let Xy=null;function K7(e="taw"){Z0();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Xy=o}function Z0(){Xy?.remove(),Xy=null}let Ky=null;function kne(e,t,n){if(jv(),!e||!t||!(t.width>0))return;const o=Cne(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Ky=o,n?tne(o):SL(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${rne}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Cne(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of co("[id]",t))n.removeAttribute("id");for(const n of co("button",t))n.remove();return t.className="zover",gF(t),t}function jv(){Ky?.remove(),Ky=null}function Lne(){Kp(),Zp(),Z0(),jv(),kl(),document.body.classList.remove("zdefi")}let Lc=null;const Ene="(orientation: landscape) and (max-height: 500px)";function Sne(e){const t=Oa.get(e);if(!t)return;if(Gv(),ft){lne();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Lc=document.createElement("div"),Lc.className="zscore-slot",n.insertAdjacentElement("afterend",Lc);const o=Lc,r=ot.origine();window.matchMedia(Ene).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ot.toEl(o))}function Gv(){Ov(),Lc?.remove(),Lc=null}function Pne(e){if(Vy.has(e.key))return;const t=D(e.againButtonId);Vy.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function Z7(e){const t=Oa.get(e),n=Vy.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Tne(e,t=1){const n=Oa.get(e),o=X7;if(!n||!o)return;ao=n.key,Pne(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),Vv()},r.style.display="none"),hi("defi"),H.begin(n.key,t),mt.ramasser(n.key,t),H.setPresenter(hne),document.body.classList.add("zdefi"),_v();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),Vte(n);const u=D(n.section);u&&!Jy()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),Sne(n.key),requestAnimationFrame(()=>{Hy(!0),Yy(!0)}),setTimeout(()=>{Hy(!1),Yy(!1)},430)};if(Jy()){i();return}ed(!0),setTimeout(()=>ed(!1),r2+480),ine(),K7(),_j(),pne();const a=gne();yne(),n.key==="parfait"?wne():bne();const l=D("tawCanvas");l&&(l.style.transition="opacity 300ms ease 100ms",l.style.opacity="0"),setTimeout(()=>{ane(),s&&(s.style.transition=`opacity ${V7}ms ease`,s.style.opacity="0")},J7),setTimeout(Z0,r2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(kl,320)):setTimeout(kl,120)},r2)}let t0=0;function zv(){t0&&window.clearTimeout(t0),t0=0}function Dne(){zv(),t0=window.setTimeout(()=>{t0=0,Vv()},hF)}function ed(e){document.body.classList.toggle("zbascule",e)}let Q1=!1,Zy=[];function Bne(){for(const e of Zy)clearTimeout(e);Zy=[],Q1=!1}function Vv(){if(zv(),!ao||Q1)return;const e=ao,t=Oa.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;$v(),t?.stop(),Z7(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(mt.clore(i&&r===0),H.setPresenter(null),_v(),Jy()||!Al){Z0(),uA(e,i,0,r,s),Kp(),Zp(),kl();return}Q1=!0,ed(!0),K7(t?.section),kne(n,o,i),uA(e,i,iu,r,s),kl(),une(),Zy=[window.setTimeout(()=>{e==="parfait"?Ane():xne()},iu-ks),window.setTimeout(Mne,iu-zy),window.setTimeout(()=>Rne(),iu),window.setTimeout(Z0,iu+380)]}function uA(e,t,n,o=0,r=t){const s=Oa.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const l=D(a);l&&(a==="home"?l.style.display="none":l.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-BL):0;a>0?window.setTimeout(()=>ot.evaporate(),a):ot.evaporate()}Gv(),ao=null,_t.resumeFromInjection(t,n,o,r)}function Rne(){Q1=!1,ed(!1),Kp(),jv(),kl()}function Fne(){Bne(),aj(),Gy(),_t.arreterSpectateur(),zv(),ed(!1),$v(),Lne(),ot.kill(),Gv(),ao&&(Z7(ao),ao=null),H.end(),mt.clore(!1),H.setPresenter(null),_v()}let dA=!1;function $ne(){dA||(dA=!0,gI(),window.addEventListener("resize",aA),window.addEventListener("scroll",aA,{passive:!0}),No(e=>e.key!=="Enter"||!ao||!Nv()?!1:(e.preventDefault(),e.stopPropagation(),Vv(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const em=[VW,iH,GH,oY,GY,$Z,lZ],Jv=["home","taw",...em.map(e=>e.section)],eP={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function qne(){for(const e of Jv){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function tm(){_ne();for(const e of em)e.stop();H.injecting?_t.suspend():(_t.stop(),ot.kill())}function tP(e){qne(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=eP[e]??"Déclic"}function rh(){Fne(),tm(),tP("home"),Ute()}let n0=0;function _ne(){n0&&window.clearTimeout(n0),n0=0,qo("main").classList.remove("cede")}function Ine(){if(n0)return;const e=qo("main");if(H.injecting||document.body.classList.contains("zbascule"))return rh();e.classList.remove("monte"),e.classList.add("cede");const t=nb(e);if(!(t>1))return rh();n0=window.setTimeout(()=>{rh(),e.classList.add("monte")},t)}function Une(e){tm();for(const t of Jv)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.preparer({garderTenue:e})}function One(e){tm();for(const t of Jv)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.apercu(e)}function Qne(){_t.stop(),k("taw").classList.remove("show")}function Nne(){k("home").style.display="none",document.title=eP.taw??"Déclic"}function jne(e){const t=em.find(n=>n.key===e);t&&(tm(),tP(t.section),t.begin())}function Gne(){Ote({ouvrirVol:Une,ouvrirApercu:One,fermerApercu:Qne,fermerAccueil:Nne}),sne(em,jne);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Ine);const e=qo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Er=null,i2=null;function zne(e){if(!uQ()||F_())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();G.origine.x=n.left+t.clientLeft-o.left,G.origine.y=n.top+t.clientTop-o.top}function Vne(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Jne(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const nP=30,Wne=3;let fA=nP,hA="",pA=null;function Hne(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Wne)}function Yne(e){if(++fA<nP)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...dQ(),n,t.width,t.height];if(!Hne(pA,o)||$D())return;fA=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Jne(t.height,n,i);r=Vne(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(pA=o,r!==hA&&(hA=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function a2(){if(Er){zne(Er.ctx.canvas);const e=AA(),t=e?performance.now():0;gQ(Er.ctx,Er.width,Er.height),e?.("lavis",performance.now()-t),$_(),Yne(Er.ctx)}LF()}function Xne(){if(i2)return;const e=k("lavisFond");Er=ob(e,(t,n)=>{G.largeur=t,G.hauteur=n,a2()}),G.largeur=Er.width,G.hauteur=Er.height,yg(),document.addEventListener("visibilitychange",()=>{document.hidden||yg()}),i2=mi({step:XO,draw:a2}),i2.start(),a2()}const Kne=8,Zne=90;function eoe(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Kne&&n<=Zne?n:0}function toe(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function mA(e=toe()){document.documentElement.classList.toggle("ampute",eoe(e)>0)}let gA=!1;function noe(){gA||(gA=!0,mA(),window.addEventListener("resize",()=>mA()))}function ooe(){aP(),_t.install(),jW(),oH(),QH(),eY(),QY(),cZ(),BZ(),M8({onLaunch:Tne}),_t.features.relics=!0,$ne(),QZ(),Xne(),noe(),Gne(),$ee(I1),rh(),document.documentElement.classList.add("pret"),nS().catch(()=>{})}ooe();eb(()=>import("./essai-DmkYUy2e.js"),[],import.meta.url).then(e=>e.installEssai());export{YM as A,TQ as B,at as C,DQ as D,NB as E,roe as F,Gc as G,_h as H,Ha as I,Jr as J,yi as K,gb as L,mb as M,Og as N,lE as O,soe as P,goe as Q,hoe as R,jo as S,uoe as T,Kn as V,coe as a,loe as b,UB as c,E6 as d,H as e,poe as f,xoe as g,moe as h,foe as i,te as j,doe as k,ioe as l,QB as m,H6 as n,em as o,aoe as p,ma as q,yoe as r,boe as s,I1 as t,D as u,voe as v,c as w,Vv as x,JM as y,UU as z};
