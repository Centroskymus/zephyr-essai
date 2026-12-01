(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const V7="modulepreload",J7=function(e,t){return new URL(e,t).href},xM={},Mb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=J7(f,o),f in xM)return;xM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":V7,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},wu=[];function W7(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function H7(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Xo(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&H7(i.target)?!1:e(i),priority:n};return wu.push(s),wu.sort((i,a)=>a.priority-i.priority),()=>{const i=wu.indexOf(s);i>=0&&wu.splice(i,1)}}let vM=!1;function Y7(){vM||(vM=!0,document.addEventListener("keydown",e=>{for(const t of wu)if(!(t.section!==null&&!W7(t.section))&&t.handler(e)===!0)return},!0))}function Jr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ip(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let tl=null,wh=null;const v0=new Map;function wb(e){tl=e,v0.clear(),wh=e===null?null:Jr(ip(`${e}:depart`))}function MM(){return tl!==null}function Ai(e){if(tl===null)return;const t=v0.get(e)??0;v0.set(e,t+1),wh=Jr(ip(`${tl}:${e}:${t}`))}function Ah(e){if(tl===null)return Math.random;const t=v0.get(e)??0;return v0.set(e,t+1),Jr(ip(`${tl}:${e}:${t}`))}function Be(){return wh?wh():Math.random()}const VA="zephyr:",JA=new Map;function _l(e){try{return localStorage.getItem(VA+e)}catch{return JA.get(e)??null}}function bf(e,t){try{localStorage.setItem(VA+e,t)}catch{JA.set(e,t)}}function Nu(e){const t=_l(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Mm(e,t){const n=Math.max(0,Math.floor(t));return n<=Nu(e)?!1:(bf(`best:${e}`,String(n)),!0)}function WA(e){const t=_l(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function X7(){return WA("reussis")}function K7(e){bf("reussis",JSON.stringify(e))}function Z7(){return _l("reussis")!==null}function eT(){return WA("bandes")}function tT(e){const t=_l(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function nT(e,t){bf(`vus:${e}`,JSON.stringify(t))}function oT(){const e=_l("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function rT(e){bf("carnet",JSON.stringify(e))}function sT(){const e=_l("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function wM(e){bf("jour",JSON.stringify(e))}const nl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function xf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const iT=.2,It=3;function HA(e,t){const n=Math.max(0,It-Math.max(0,Math.floor(t)));return Math.round(e*n/It)}const Ci=It;function Na(e,t=Ci){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function ja(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Kr(e){return e.length>=Ci}function Ol(e){return Kr(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Zl=null;const S2=new Set;function wm(e,t=null){if(ue.active)for(const n of S2)n({signal:e,cible:t})}const vc=new Map;function AM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!nl.includes(n)||o-t<1||vc.set(n,xf(o-t))}Z7()?AM(X7(),0):AM(eT(),1);function CM(){K7(Object.fromEntries(vc))}let Am=!1;const X={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return vc.get(e)??0},jour(e){Am=e},get duJour(){return Am},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<It},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&Zl?.verdict(e),wm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(It,ue.erreurs+Math.max(1,Math.floor(n))),Zl?.entame(ue.erreurs)),wm(e,t)},ecouter(e){return S2.add(e),()=>S2.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!Am&&ue.level>(vc.get(ue.game)??0)&&(vc.set(ue.game,ue.level),CM()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){vc.clear(),CM()},setPresenter(e){Zl=e},showDiamonds(e){ue.active&&Zl?.diamonds(e)},showTime(e){if(!ue.active)return;Zl?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=iT;t!==ue.chronoBas&&(ue.chronoBas=t,wm(t?"chrono-bas":"chrono-repris"))}},YA=["pixele","carte"],aT=5,E2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),P2=()=>Array.from({length:aT},E2),Dr=new Map,Mc=new Map,Ui={pixele:[],carte:[]};let Gr=null,Us={n:0,nuls:0},Di=null;function In(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function kM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function cT(e){if(!Array.isArray(e))return E2();const t=In(e[0]);if(t===0)return E2();const n=In(e[2]),o=n>0?kM(e[3]):0;return{joues:t,gagnes:Math.min(t,In(e[1])),n,somme:o,meilleur:n>0?Math.min(kM(e[4]),o/n):0}}function lT(){const e=oT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!nl.includes(i)||!Array.isArray(a))continue;const c=In(a[0]);c!==0&&Dr.set(i,{ramassees:c,gagnees:Math.min(c,In(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!nl.includes(i)||!Array.isArray(a))continue;const c=P2().map((u,f)=>cT(a[f]));c.some(u=>u.joues>0)&&Mc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Gr={duree:In(o[0]),score:In(o[1]),distance:In(o[2])});const r=e.vols;if(Array.isArray(r)){const i=In(r[0]);Us={n:i,nuls:Math.min(i,In(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of YA){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Ui[i]=[...new Set(c)].slice(-600)}}lT();function Ka(){rT({reliques:Object.fromEntries([...Dr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Mc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Gr?{vol:[Gr.duree,Gr.score,Gr.distance]}:{},...Us.n>0?{vols:[Us.n,Us.nuls]}:{},reconnus:Ui})}const vt={ramasser(e,t=1){const n=Dr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Dr.set(e,n);let o=null;if(!X.duJour){const r=Mc.get(e)??P2();Mc.set(e,r),o=r[xf(t)-1]??null,o&&o.joues++}Di={jeu:e,cumul:o},Ka()},clore(e){const t=Di;if(Di=null,!t||!e)return;const n=Dr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Ka()},mesurer(e,t){const n=Di?.jeu===e?Di.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Ka())},reconnaitre(e,t){Di?.jeu!==e||Ui[e].includes(t)||(Ui[e]=[...Ui[e],t].slice(-600),Ka())},compte(e){return Dr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Mc.get(e)??P2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Dr.get(e)?.ramassees??0)>0},noterVol(e){Gr={duree:In(e.duree),score:In(e.score),distance:In(e.distance)},Us.n++,Gr.score===0&&Us.nuls++,Ka()},get vols(){return{...Us}},get dernierVol(){return Gr},get ramassees(){let e=0;for(const t of Dr.values())e+=t.ramassees;return e},reconnus(e){return Ui[e]},oublier(){Dr.clear(),Mc.clear(),Gr=null,Us={n:0,nuls:0};for(const e of YA)Ui[e]=[];Di=null,Ka()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Go(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Wn(e,t=document){return Array.from(t.querySelectorAll(e))}function xa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Ab(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function oe(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function LM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function uT(e){return ip(`zephyr:${e}`)}function SM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Cm(e){const t=sT();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:SM(t.meilleur),essais:SM(t.essais)}}let Pr=null;const Ks={get actif(){return Pr!==null},armer(e=new Date){Pr=LM(e)},quitter(){Pr=null},commencer(){if(Pr===null)return null;const e=Cm(Pr);return wM({...e,essais:e.essais+1}),uT(Pr)},finir(e){if(Pr===null)return!1;const t=Cm(Pr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(wM({...t,meilleur:n}),!0)},resultat(e=new Date){return Cm(Pr??LM(e))}},fT=.5;function dT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*fT));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function hT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function Ch(e,t,n,o=Be){const r=tT(e),s=dT(t,n,MM()?EM(e):r,o);return MM()&&EM(e).push(n(s)),nT(e,hT(r,n(s))),s}const T2=new Map;function EM(e){let t=T2.get(e);return t||T2.set(e,t=[]),t}function pT(){T2.clear()}const mT=520,gT=460;function Cb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||mT,d=e.clientHeight||gT,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let XA=null;function dre(e){XA=e}function KA(){return XA}const Hn=60,wc=1e3/Hn,PM=5,yT=600,TM=.01,bT=1e-6;function xT(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function vT(e){const t=xT(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=wc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<TM*i)return wc/i;const a=r/wc,c=Math.round(a);return c>=2&&Math.abs(a-c)<TM*c?wc*c:r}function ki(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=yT;)s-=r.shift();const h=vT(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/wc+bT);g>PM?(g=PM,o=0):o=Math.max(0,o-g*wc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function MT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const D2=new Set;let DM=!1;function BM(){for(const e of D2)e()}function kb(e){return D2.add(e),wT(),()=>D2.delete(e)}function wT(){DM||(DM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&BM()}),window.addEventListener("blur",BM))}const Ee=7,Et=4,pe=36,on=0,Zs=3,ZA=.7,M0={largeur:655,hauteur:323,min:.85,max:1.5},Hi={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Lb={reaction:12,allure:.8},B2={garde:40},Xe={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},kh={attente:300,descente:800,lecture:700},ot={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},e6=58,Sb=460,rn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},RM={pas:30,devant:40},FM=.35,AT=1.6,CT=6,Ud=70,kT=55,LT=1.4,cd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},t6=6,hn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},te={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Jt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Bi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},R2=5,ST=1500,ET=2400,PT=1e3,TT=1300,DT=1.2,BT=.82,RT=1200,n6=1200,FT=60,$T=60,IT=8,qT=80,cn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},o6=26,Lh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],r6={devant:.55,teinte:.87},Ge={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},s6="500",_T=46,OT=.78,i6="0.022em",J="#16160F",Ue="#FBFBF9",a6="#0F6435",ap="#962F11",UT="#006467",di="#9468BF",hi="#12649A",Ul="#008A8E",va="#44A766",Ma="#BB8D0C",cp=1.9,Lr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},fr={...Lr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Ql="#AF484D",ei={large:.9,encre:.25,opacite:.6},lp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},$M=14.4,QT=240,NT=2700,F2={jusqua:25,ecart:.15,voisins:2},jT=25,nn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},rr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Sh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Nn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Qs={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Se={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},km={bouffees:3,ecart:6},Je={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Eb=22,On={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},He="#9A9A90",Pb=360,ju={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},GT=1800,zT=2700,Ut={dur:Pb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},We={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},it={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Gn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},VT={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},JT={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Tt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},gn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Dt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},dn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Wr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},fe={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ee={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},c6={a:360,garde:40},At={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},IM={debut:1.85,echelon:.8,fondu:.3},ye={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:IM,cadre:{debut:IM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},ol={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},Zr={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},WT={irregulier:.45,lent:1.6},_e={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},Gu={bouchee:.35,pouls:.012,poulsMax:1.2},wo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},$e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Fe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},xr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Qd={braise:.25,fil:3,grainMin:1.5,grainMax:6},rt={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:xr.reforme*xr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},O={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:.75,joint:9,jointForce:.45,reflets:[[2.25,.16,.05],[2.25,.05,.07],[.7,.08,.035]],salete:{essais:2,part:.32,teinte:[196,186,166],poussiere:.09,coulure:.08,doigt:.12,taille:[.04,.13]}},eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Gt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},dr={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},ro={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},xe={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},mt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function up(e,t=Be){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Vt(e){return up(e.slice())}function HT(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Be()*e.length|0]}function Ao(e,t){return e+(Be()*(t-e+1)|0)}function zn(e,t){return e+Be()*(t-e)}const YT=Math.PI*2,l6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Eh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function u6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function f6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return u6();const o=Eh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function d6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function XT(e){const t=Eh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Eh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=l6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function h6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Tb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=l6(r,s);return[i[0]/O.boule,i[1]/O.boule,i[2]/O.boule]}function qM(e,t,n,o=0){d6(f6(t,n),e,e),o%60===0&&XT(e)}function KT(e,t,n){const o=new Float64Array(9);return d6(f6(t,-n),e,o),o}function _M(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Lm=(()=>{const e=Gt.couture.forme,t=1-e,n=[];for(let o=0;o<Gt.points;o++){const r=o/Gt.points*YT;n.push(Eh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function ZT(e){return e<.25?0:e<.55?1:2}function eD(e,t){const n=[[],[],[]],o=Lm.length;let r=_M(e,Lm[o-1]);for(let s=0;s<o;s++){const i=_M(e,Lm[s]);i[2]>0&&r[2]>0&&n[ZT(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const OM=3,UM=10;function un(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const tD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],nD=(e,t)=>(e%t+t)%t;function oD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[nD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&tD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,v=M=>f+(h-f)*M;for(let M=0;M<OM;M++){const b=(M+.25+.5*un(e,c,g,M))/OM,w=.06+.05*un(e,c,g,M+7),A=.12+.2*un(e,c,g,M+3),C=y(b)+(c+.5-y(b))*A*2,S=v(b)+(.5-v(b))*A*2;s.push(y(b-w),v(b-w),C,S,y(b+w),v(b+w))}for(let M=0;M<UM;M++){const b=(M+un(e,c,g+30,M))/UM,w=y(b),A=v(b),C=c+.5-w,S=.5-A,L=Math.hypot(C,S)||1,E=(un(e,c,g+40,M)-.5)*1.1,P=Math.cos(E),T=Math.sin(E),B=(C*P-S*T)/L,F=(C*T+S*P)/L,R=.06+.12*un(e,c,g+50,M);i.push(w,A,w+B*R,A+F*R);for(const q of[.4,.7]){const $=w+B*R*q,G=A+F*R*q;for(const _ of[-.7,.7]){const W=Math.cos(_),H=Math.sin(_);i.push($,G,$+(B*W-F*H)*R*.35,G+(B*H+F*W)*R*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const Db=Math.PI/2,Bb=Math.PI/4,p6=e=>dr.douceur*Math.abs(e)/Db;function rD(e){return e.k==="g"?p6(e.a):e.a>0?ro.bosseLong:ro.plongeLong}function m6(e){return(e.a>0?ro.bosse+ro.fond:-8)*Math.PI/180}const ld=12;function g6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=p6(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=xe.relief,i=(t?s.long:rD(r))/ld,a=t?Math.sign(r.a)*s.angle*Math.PI/180:m6(r);for(let c=0;c<ld;c++){const u=a*(Math.sin(Math.PI*(c+1)/ld)-Math.sin(Math.PI*c/ld));n.push({len:i,dth:0,dps:u/i})}}}return n}function sD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of g6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Rb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return sD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function y6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const iD=()=>[Bb,Db];function b6(e){const t=iD();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function x6(e){const t={k:"p",a:e()<ro.bosses?1:-1};return t.a=m6(t),t}const v6=e=>e()<dr.pentes?x6(e):b6(e);function aD(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function cD(e){const t=dr.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(v6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=x6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=b6(e));for(let r=0;r<=t;r++)n.d.push(dr.droit*(.6+.8*e()));if(!y6(Rb(n,.5,!0)))return n}return aD(n),n}const $2=e=>e.k==="g"?`g${Math.round(e.a/Bb)}`:e.a>0?"m":"d";function QM(e){return e.v.map($2).join(",")}const eu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Nd=(e,t)=>e[Math.floor(t()*e.length)];function Sm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function NM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const jM=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function lD(e,t,n){switch(e){case"miroir":{const o=eu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>$2(t.v[s])!==$2(t.v[s+1]));if(!o.length)return null;const r=Nd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Sm(t,Math.floor(n()*t.v.length)),t);case"plus":return NM(t,Math.floor(n()*(t.v.length+1)),v6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=eu(t,"g");if(!o.length)return null;const r=t.v[Nd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?Bb:Db),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=eu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=eu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Sm(t,r);return t}case"deplacee":{const o=eu(t,"p");if(!o.length||t.v.length<2)return null;const r=Nd(o,n),s=t.v[r];Sm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return NM(t,i,s),t}}}const uD=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function fD(e,t){const n=new Set([QM(e)]),o=[],r=up([...jM],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Nd(jM,t),a=lD(i,uD(e),t);if(!a)continue;const c=QM(a);n.has(c)||y6(Rb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const ud=.05;function dD(e){const t=g6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/ud)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*ud<=a+f;i++){const p=Math.max(0,i*ud-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:ud,longueur:n}}function M6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function I2(e,t){return M6(e.caps,e.ds,t)}function Ph(e,t){return M6(e.pentes,e.ds,t)}const w6=Math.PI/180,Em=.05;function hD(e,t){return Ph(e,t)-ro.fond*w6}function pD(e,t){const n=O.vitesse,o=ro.allureFond*n,r=ro.gravite*Math.sin(ro.fond*w6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ro.plancher*n,a=ro.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function mD(e,t,n){const o=t-O.profondeur,r=Math.max(2,Math.ceil(o/Em)+2),s=new Float64Array(r);let i=0,a=O.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+pD(a,hD(e,f+O.profondeur-O.entree))*n);for(;c+1<r&&(c+1)*Em<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Em,pas:u}}function fp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const Q=1/60,Th=Math.PI*2,w0=(e,t)=>(e%t+t)%t,vf=(e,t,n)=>Math.max(t,Math.min(n,e));function gD(e=O.vitesse){const t=e/O.longueur;return O.rotation*O.cases/t*O.marge}function A6(e,t=!1,n=0){const o=cD(e),r=fD(o,e).map(d=>d.chemin),s=up([o,...r],e),i=dD(o),a=O.entree+i.longueur,c=mD(i,a,Q);let u=O.sansTrou;for(let d=Math.round(n/Q);d>0;d--)u+=fp(c,u-O.sansTrou)*Q;const f={avance:0,vitesse:O.vitesse,tour:0,vitesseTour:0,roulis:0,balle:u6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(C6(f)),Fb(f),f}function ra(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Za(e,t,n){const o=ra(e,t);return!!o&&o.trous[w0(Math.floor(n),O.cases)]===1}function C6(e){return w0(-Math.PI/2+e.roulis-e.tour,Th)/(Th/O.cases)}function k6(e){return(e.avance+O.profondeur)/O.longueur}function L6(e){return e.avance+O.profondeur-O.entree}function yD(e,t){const n=O.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=vf(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function bD(e,t){const n=O.cases,o=new Uint8Array(n),r=t*O.longueur;if(r<Math.max(O.entree,e.sansTrou)||r>e.fin-dr.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=gD(fp(e.allure,r-O.profondeur));e.motifs.length||yD(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=vf(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=w0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[w0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function S6(e,t){const n=ra(e,t);n&&(n.givre=oD(t,n.trous,ra(e,t-1)?.trous??null,ra(e,t+1)?.trous??null))}function Fb(e){const t=O.longueur;for(;e.suivante*t<e.avance+O.loin+t;)e.rangees.push(bD(e,e.suivante)),e.suivante++,S6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+O.proche;)e.rangees.shift(),e.base++}function E6(e,t){t>e.avance&&(e.avance=t,Fb(e))}function xD(e,t=O.roulis){return Math.max(-.5,Math.min(O.roulisMax,e*t))}const Fo=1-O.boule,vD=Math.round(xr.duree/Q),MD=e=>{const t=vf(e,0,1);return t*t*(3-2*t)};function wD(e,t){const n=-Math.PI/2+t*Q;e.elan={x:Fo*Math.cos(n),y:Fo*Math.sin(n),vx:t*Fo*Math.sin(n),vy:-t*Fo*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function q2(e){const t=xr,n=MD((e.pas*Q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-Fo-e.y)*n}}function AD(e,t){const n=xr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<Fo)return;const r=e.x/o,s=e.y/o;e.x=r*Fo,e.y=s*Fo;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const P6=.03;function CD(e,t){const n=q2(t),o=Math.max(1,Math.round(Q/xr.pas));for(let i=0;i<o;i++)AD(t,Q/o);t.pas++;const r=q2(t),s=Math.hypot(r.x,r.y);if(e.roulis=w0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Th)-Math.PI,s>Fo-P6){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/Q;t.w=Tb(e.vitesse,-i,e.roulis)}t.pas>=vD&&(e.elan=null,e.roulis=0)}function T6(e){if(!e.elan)return Fo;const t=q2(e.elan);return Math.hypot(t.x,t.y)}function kD(e){return vf(1-(Fo-T6(e))/(4*P6),0,1)}function LD(e){return e.elan?e.elan.w:Tb(e.vitesse,e.vitesseTour,e.roulis)}const GM=Math.ceil(O.grace*O.vitesse*ro.plafond*Q/O.longueur)+2;function SD(e,t){for(let n=t-1;n<=t+GM;n++)ra(e,n)?.trous.fill(0);for(let n=t-2;n<=t+GM+1;n++)S6(e,n)}function ED(e,t){const n=vf(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=fp(e.allure,e.avance),e.avance+=e.vitesse*Q,Fb(e),e.avance+O.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*O.rotation*Th,s=1-Math.exp(-Q/O.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*Q,o?(qM(e.balle,o.w,Q,e.age),CD(e,o)):(e.roulis+=(xD(e.vitesseTour)-e.roulis)*(1-Math.exp(-Q/.15)),qM(e.balle,Tb(e.vitesse,e.vitesseTour,e.roulis),Q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=k6(e),a=Math.floor(i),c=i-a,u=C6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=O.peur;g++)if(Za(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-Q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=O.chute&&(SD(e,a),e.chute=-1,e.grace=O.grace);return}if(e.grace>0||!Za(e,a,f))return;const p=O.tolerance;d<p&&!Za(e,a,f-1)||d>1-p&&!Za(e,a,f+1)||c<p&&!Za(e,a-1,f)||c>1-p&&!Za(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=O.eclair,e.grace=O.graceImmortel):e.chute=0)}function $b(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Dh($e.fils.bleue),rouge:Dh($e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Dh(e){return Math.round(e*ee.montee/Q)}const Bh=Dh(1)-1;function D6(e){return Math.min(Bh,Dh(e))}function PD(e){const t=$e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(D6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function TD(e,t,n,o,r){const s=$e.bandeau,i=[],a=c=>{i.push({c,t:D6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function B6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const DD=["tn","dl","sv"];function Ib(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Rh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-c6.garde*Hn}function qb(e){return Ib(e)||Rh(e)}function BD(e,t){const n=DD.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function RD(e,t=!1){const[n,o]=t?[cd.premierMin,cd.premierMax]:[cd.ecartMin,cd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Mf(e,t,n=Be){Ai("evenement");const o=BD(t,n),r=RD(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const wf="(hover: none) and (pointer: coarse)";let Pm=null;function Nl(){return Pm===null&&(Pm=typeof matchMedia=="function"&&matchMedia(wf).matches),Pm}function _2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(M0.max,Math.max(M0.min,n)):1}function R6(e){return Nl()?ZA*_2(e,M0.largeur):1}function FD(e,t){return Nl()?ZA*_2(e,M0.largeur)*_2(t,M0.hauteur):1}function $D(){return Nl()?TT:PT}function ID(e){return Nl()?1+2*e/Zs:1}const io=3,_b=4,l=F6();function F6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:io,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:RT,motesRejetees:[],ondes:[],braise:null,braiseTimer:ST,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:c6.a*Hn,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:$b(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Mf(e,null),e}function dp(){l.birdX=l.width/3,l.birdY=l.height*.5}function qD(){const{width:e,height:t}=l;Object.assign(l,F6()),l.width=e,l.height=t,dp(),l.currentSpeed=l.targetSpeed=2.4*R6(e)}function z(e,t,n){return e<t?t:e>n?n:e}function Fh(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function O2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Ob(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??pe)/2:e.x}function Ub(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function $6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function sa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??pe;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function hs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??pe,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,on,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-on]}),s}function Af(e,t){return hs(e,t).map(n=>n.rect)}function I6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const q6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function A0(){return l.flightFrames/Hn}function _6(e){return l.flightFrames>=q6[e]*Hn}const $h={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},hre=Math.max(...Object.values(q6),...$h.paliers.map(e=>e.a+$h.montee))*Hn;function _D(e){let t=1;for(const n of $h.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/$h.montee);t+=(n.vitesse-t)*o}return t}const xo=e=>e*Math.PI/180,U2=[[xo(-60),0,xo(60)],[0,xo(120),xo(240)],[xo(90),xo(180),xo(270)],[0,xo(75),xo(165)],[0,xo(100),xo(195)]],OD=Math.PI*(3-Math.sqrt(5)),UD=7,zM=4;function Ih(e){const t=l.fuseTurn++,n=U2[t%U2.length],o=t%UD*OD,r=_6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%zM===zM-1}}function Q2(e){return e.dirs??U2[0]}function QD(e,t){const n=t-e;return Math.abs(n)<ju.seuil?t:e+n*(n<0?ju.entree:ju.sortie)}function VM(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const ND=1.4;function jD(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-ND*Math.max(-1,Math.min(1,n)),ouv:Math.min(VM(e%197),VM(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function GD(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const hp=.4;function JM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function zD(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(R2-2));return Qs.premier+(Qs.plafond-Qs.premier)*t}function WM(e,t,n){const o=zD(n),r=o>=e?Qs.montee:Qs.retour;return(e+(o-e)*(r<=0?1:JM(t/r)))*(1-JM((t-Qs.tenue)/Qs.effacement))}function VD(){return l.mult!==l.traineeMult?(l.traineeDe=WM(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,WM(l.traineeDe,l.traineeAge,l.traineeMult)}const O6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),JD=O6(He),WD=O6(di);function HD(e){return e<=0?He:`rgb(${Qb(e).join(",")})`}function Qb(e){const t=Math.max(0,Math.min(1,e));return JD.map((n,o)=>Math.round(n+((WD[o]??n)-n)*t))}function U6(e,t){return`rgba(${Qb(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function Q6(e,t){return e*(1+(Qs.encre/hp-1)*Math.max(0,Math.min(1,t)))}function YD(e=0){return[-11,.75*e]}const XD={haut:[-3,-10],bas:[-3,10]};function pp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function KD(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Cf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function ZD(e){e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const N6=800,eB=1.3,tB=8,nB=46,j6=54,G6=36;function HM(e){const t=z(e,0,1);return t*t*(3-2*t)}function Tm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oB(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=Z.dur-l.bouT-Z.ondeImplo,t=HM(e/Z.vitIn),n=HM((l.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function Nb(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>tB&&l.bouChocs.shift()}function rB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Tm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Tm(e,i+u),h=Tm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function zu(e,t,n,o,r,s,i){l.bouParts.length>=N6||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function C0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);zu("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;zu("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;zu("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function YM(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;zu("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function sB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);zu("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function z6(){return Z.dur-l.bouT}function V6(){const e=z6(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function jb(){const e=z6(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*z(.5+.5*t,0,1)}function iB(){if(l.bouOnde>=0&&l.bouOnde<Z.ondeImplo)return;const e=V6(),t=z((l.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*eB*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=jb(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=N6)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function aB(){const e=l.currentSpeed*l.slowMul,t=jb();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Gb(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:j6})}}function cB(){return l.bouTroph.filter(e=>!e.lache)}function zb(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=j6}}function lB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function uB(){const e=oB();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(sB(),iB()),aB(),lB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<nB);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>Z.ondeImplo+Z.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>G6&&(l.bouPop=-1)}function fB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const dB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],rl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ti(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Vb=e=>Math.max(0,Math.min(1,e)),qh=(e,t)=>(e%t+t)%t,_h=[228,233,246],hB=[174,185,224],pB=[185,166,204],es=375,mB=[.05,.15],N2={retard:30,duree:300},wa={alea:Jr(Dt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function gB(e){return ti((e-.3)/.6)}function kf(){return wa.presence*Dt.charge}function yB(e,t){return e<0?0:e<t.monte?ti((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function jd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*yB(e.age-o.d,o));return n}function mp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function XM(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),mp(e)}function bB(e,t){const n=es*.27,o=es*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const v=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(v)*M,p+=Math.cos(v)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function xB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:es*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=bB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Dt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return mp(s)}function vB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:es*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return mp(o)}function MB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Dt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return mp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:es*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function wB(e,t,n,o=!1){const r=wa;r.presence=gB(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<N2.retard+N2.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ne(),c=i(),u=i(),f=i();if(!o&&c<Dt.lointains/3600*s){const d=vB(i,t,n);r.eclairs.push(a?XM(d):d)}if(!o&&r.calme>Dt.ecart&&u<Dt.eclairs/3600*s*s*1.6){const d=xB(i,t,f<Dt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(XM(d));else{r.eclairs.push(d);const h=Math.round(Dt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(MB(i,d,t))}}}function AB(){let e=0;for(const t of wa.traits){const n=(t-N2.retard)/60;n>0&&(e+=.6*ti(n/.8)*(1-ti((n-1.5)/3.5)))}return Dt.pluie*(.8*wa.presence+Math.min(1,e))}function CB(){return wa.eclairs.length>0}function kB(e,t){const n=[];if(e<=0)return n;for(const o of wa.eclairs){const r=jd(o)*Dt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ti(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function LB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Jb=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function SB(e){return 1-Jb.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Ac=3;function EB(e,t,n){const o=Jr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(es/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Vb(d-p),y=m*m*(3-2*m),v=g*g*(3-2*g),M=qh(h,r),b=qh(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*v}}function Dm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([EB(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Vb((u/i-.5)*2.4+.5)}}function PB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=es*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ti(a)*Math.min(1,.45+.75*r),u=1-ti((i-o)/120),f=ti(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function TB(e){return{corps:Dm(e.graine,e.periode,260,5),detail:Dm(e.graine+7,e.periode,70,4),bord:Dm(e.graine+13,e.periode,340,3)}}let fd=null,KM=!1;function DB(){if(fd||KM)return fd;const e=[];for(const t of Jb){const n=Math.ceil(es*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Ac),r=Math.ceil(n/Ac),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return KM=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=TB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=PB(t,f,h*Ac,d*Ac),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return fd=e,fd}let ec=null;function J6(e,t){if(ec&&ec.W===e&&ec.H===t)return ec;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Ac),a.height=Math.ceil(t/Ac);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(ec={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},ec)}function W6(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function H6(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let ZM=[];function BB(e,t,n){const o=rl(n),r=ZM[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),X6(i,t.width,t.height,n),ZM[e]={cle:o,toile:s},s):null}let e3=null,tu=null,dd=0;const RB=.5/255;function j2(e,t,n,o,r,s){if(!o.length)return;const i=J6(t,n);if(i){if(e3!==o){e3=o,tu=null,dd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?pB:hB;dd=Math.min(1,dd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),v=g*(h?.5:.8);tu=W6(tu,{x0:f-g,y0:y-v,x1:f+g,y1:y+v}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,rl(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}tu&&dd*s>=RB&&H6(e,i.c,t,n,tu,s)}}function FB(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),Y6(e,t,n,o,r,s,i,a)}function Y6(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-qh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function X6(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=rl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function $B(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=DB(),u=J6(t,n);if(!c||!u)return;const f=n/es,d=-(1-wa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:v,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=v*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,C=y.r*f;h=W6(h,{x0:M-C,y0:A-C,x1:M+C,y1:A+C});const S=p.createRadialGradient(M,A,0,M,A,C);for(let L=0;L<=6;L++)S.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=S,p.fillRect(M-C,A-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Jb.forEach((y,v)=>{const M=c[v],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=BB(v,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let S=-qh(w,b);S<t;S+=b)e.drawImage(A,S,d,b,M.haut*f);e.restore()}if(!h)return;v>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,Y6(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),FB(u.bx,t,n,M.clair,b,M.haut*f,w,d);const C=u.bx;C.globalCompositeOperation="source-in",C.drawImage(u.a,0,0),X6(C,u.b.width,u.b.height,_h),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&H6(e,u.d,t,n,h)}function IB(e){const t=jd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*jd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*jd(e,n=>!!n.premier)+3*t),avance:e.age<0?Vb((e.age+5)/5):1}}const K6=[[9,.05],[4,.13],[1.5,.9]];function Z6(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of K6)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,rl(r,0)),d.addColorStop(1,rl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let v=g*m;v<=Math.min(h.length-1,(g+1)*m);v++){const[M,b]=h[v];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let t3=new WeakMap;function n3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=K6[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),Z6(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function e8(e,t,n,o,r,s,i){const a=Math.min(1,Dt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=IB(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?dB(_h,r,.25):_h;if(e.save(),e.translate(f.x-(s-f.defile0)*mB[o],0),e.scale(n,n),d.avance<1||!(u>0)){const v=m.y0+(m.y1-m.y0)*d.avance;Z6(e,m,m.brins,M=>M.niveau===0?h:p,y,g,v)}else{const v=u*n,M=`${rl(y)}|${v}|${g}`;let b=t3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:n3(m,m.brins.filter(A=>A.niveau===0),y,g,v),branches:n3(m,m.brins.filter(A=>A.niveau!==0),y,g,v)},t3.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,C]of[[b.branches,p],[b.tronc,h]])!A||C<.01||(e.globalAlpha=C,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const t8={actif:!1};function Wb(){return t8.actif&&l.lives<=1}const nu=.17,Bm=.43,Ms=.83,Vu=e=>Math.max(0,Math.min(1,e)),bt=e=>{const t=Vu(e);return t*t*(3-2*t)},o3=e=>{const t=Vu(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function qB(e){const t=bt(e/nu),n=Vu((e-nu)/(Ms-nu)),o=.8*bt((e-nu)/(Bm-nu))+.2*bt((e-Ms)/((1-Ms)*.7)),r=1-bt((e-Ms)/((1-Ms)*.6)),s=Vu((e-Bm)/(Ms-Bm)),i=Vu((e-Ms)/(1-Ms)),c=-.3*t*(1-o3(n*3))+3*Math.PI*o3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Hb(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,v)=>[r(m,y),r(g,v)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function _B(e,t,n,o,r,s){if(r<=0||r>=1||ne())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*bt(r);e.save(),e.strokeStyle=He,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const j=rr,Co=26,zt=Co,zr=j.detache+j.elan,Cc=j.hisse+j.coups*j.coup,pi=Cc+j.pose,n8=pi+j.formation,zo=n8+j.tient,o8=zo+j.retrait,_c=o8,Qi=_c+j.fane,Ns={mue:pi,mueFin:n8,lache:zo,retraitFin:o8,vol:zo+j.reprise,feuille:Qi,fin:Qi+j.feuille},OB=(()=>{const e=Array.from({length:j.coups},(o,r)=>r===0?.55:r===j.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ge=(e,t)=>e[t];function UB(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function r8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*j.vaEtVient*n;return{dx:j.balance*Math.sin(r)*o,dy:j.chute*Math.pow(n,1.3),rot:j.incline*Math.cos(r)*o,a:n<.5?1:1-bt((n-.5)/.5),u:n}}const QB=e=>bt((e-pi)/j.efface);function NB(e){return e<zo||e>=Ns.vol?0:-3*Math.sin(Math.PI*(e-zo)/j.reprise)}function r3(e,t,n,o,r,s){return{t:j.detache-1,e:s/j.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(zt),qy:new Float32Array(zt),qxAvant:new Float32Array(zt),qyAvant:new Float32Array(zt),nee:!1,chute:null,glisse:0}}function s8(e,t){const n=j.queue*e,o=j.masse*j.pesanteur*e,r=o/j.raideur,s=t/2-n-j.pointe-o/j.raideurQueue-r;return{L:n,poids:o,bas0:t-j.tenue*e,haut:s}}function jB(e,t,n,o){const{poids:r,bas0:s,haut:i}=s8(e.e,o),a=r/j.raideur,c=C=>{const S=OB[C];return{x:e.xBille+(n/3-e.xBille)*S,y:s+a+(i-s)*S}};if(t<j.hisse)return{x:e.xBille,y:s,k:j.raideur,ecrase:0,effort:0};if(t>=Cc){const C=t>=_c?i+j.descend*bt((t-_c)/j.fane):i;return{x:n/3,y:C,k:j.raideur,ecrase:0,effort:0}}const u=Math.min(j.coups-1,Math.floor((t-j.hisse)/j.coup)),f=(t-j.hisse-u*j.coup)/j.coup,d=c(u),h=c(u+1),p=C=>C>0&&C<j.coups?j.cede*e.e:0,m=d.y+p(u),g=j.creux*e.e,y=h.y-j.depasse*e.e;let v,M,b,w=0,A=0;if(f<.2)w=bt(f/.2),v=m+g*w,M=d.x,b=j.raideur*.85;else if(f<.74){const C=(f-.2)/.54;A=Math.sin(Math.PI*C),w=1-bt(C/.3);const S=bt(C);v=m+g+(y-m-g)*S,M=d.x+(h.x-d.x)*S,b=j.raideur*1.5}else v=y+(h.y+p(u+1)-y)*bt((f-.74)/.26),M=h.x,b=j.raideur*.8;return{x:M,y:v-r/b,k:b,ecrase:w,effort:A}}function GB(e,t,n,o){const{L:r,poids:s}=s8(e.e,n),i=t>=j.accroche&&t<zo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-j.freinCoeur*e.vx,f=o.k*(o.y-e.y)-j.freinCoeur*e.vy;if(i&&t<pi){const d=e.bx-(e.x-Math.sin(e.rot)*j.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*j.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,v=p>r?Math.max(0,j.raideurQueue*(p-r)+j.freinQueue*y):0;u+=v*m,f+=v*g,e.tension=v,e.bvx=(e.bvx-v*m/j.masse*.25)*j.freinBalance,e.bvy=(e.bvy+(-(v*g)/j.masse+j.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function zB(e,t){return e<j.arret?t*bt((e-zr)/(j.arret-zr)):e<zo?t-7:Math.max(.01,(t-7)*(1-bt((e-zo)/j.retrait)))}function VB(e,t,n,o,r,s){if(t<j.accroche||t>=zo)return null;if(t<pi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*bt((t-pi)/j.formation)]}function JB(e,t,n,o,r,s){if(t<zr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=j.queue*e.e,d=zB(t,f)/(zt-1),h=VB(e,t,n,o,r,s);for(let p=1;p<zt;p++){const m=(ge(i,p)-ge(c,p))*.985,g=(ge(a,p)-ge(u,p))*.985;c[p]=ge(i,p),u[p]=ge(a,p),i[p]=ge(i,p)+m,a[p]=ge(a,p)+g+.12}if(t>=j.arret-4&&t<j.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=zt-7;g<zt;g++){const y=(g-(zt-8))/7;i[g]=ge(i,g)+z((p-ge(i,g))*.05,-3,3)*y,a[g]=ge(a,g)+z((m-ge(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[zt-1]=h[0],a[zt-1]=h[1];else for(let p=1;p<zt-1;p++)i[p]=ge(i,p)+(ge(i,p-1)+ge(i,p+1)-2*ge(i,p))*.3,a[p]=ge(a,p)+(ge(a,p-1)+ge(a,p+1)-2*ge(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<zt-1;m++){const g=ge(i,m+1)-ge(i,m),y=ge(a,m+1)-ge(a,m),v=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===zt-1&&h?0:1,w=M+b;if(!w)continue;const A=(v-d)/v/w;i[m]=ge(i,m)+g*A*M,a[m]=ge(a,m)+y*A*M,i[m+1]=ge(i,m+1)-g*A*b,a[m+1]=ge(a,m+1)-y*A*b}if(!(t<zo))for(let p=1;p<zt;p++){const m=ge(i,p)-ge(i,p-1),g=ge(a,p)-ge(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ge(i,p-1)+m/y*d,a[p]=ge(a,p-1)+g/y*d)}}function s3(e,t,n){const o=z((t-zr)/(j.arret-zr),0,1),r=n-j.tenue*e.e;return UB([e.x0,e.y0-6*j.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function i8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===j.accroche&&(e.bx=ge(e.qx,zt-1),e.by=ge(e.qy,zt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<zr){const g=bt((o-j.detache)/j.elan);e.y=e.y0-6*j.gonfle*g,e.largeur=e.large0*(1+j.gonfle*g)}else if(o<j.arret-6){const[g,y]=s3(e,o,n),[v,M]=s3(e,o-1,n);e.vx=g-v,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+j.gonfle);e.largeur=b+(j.largeur-b)*bt((o-zr)/(j.arret-zr))}else if(o<Qi){const g=jB(e,o,t,n);r=g.ecrase,s=g.effort,GB(e,o,n,g),e.largeur=j.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=r8(o-Qi,j.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=j.masse*j.pesanteur*e.e,c=o>=j.accroche&&o<zo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=bt((o-_c)/j.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=_c&&o<Qi&&(e.largeur=j.largeur*(1-.12*f));const d=z((o-j.hisse)/(Cc-j.hisse),0,1)*j.coute;if(o<_c?e.terni=d:o<Qi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=j.arret-6&&o<Qi){const g=-Math.atan2(ge(e.qx,4)-ge(e.qx,0),Math.max(1,ge(e.qy,4)-ge(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+j.penche*f;const h=o>=Cc?bt((o-Cc)/(pi-Cc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/j.largeur;JB(e,o,t,n,e.x-Math.sin(e.rot)*j.pointe*e.sy*p,e.y+Math.cos(e.rot)*j.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=zr&&e.y>=j.largeur*.75&&(e.relais=o)}function WB(e,t,n){return e.t<pi?[e.vuX,e.vuY]:[t/3,n/2+NB(e.t)]}const pt=rr;function G2(e,t,n){return Math.max(t,Math.min(n,e))}function z2(e){const t=G2(e,0,1);return t*t*(3-2*t)}function i3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const HB=pt.dessous-pt.detache-pt.elan;function Rm(e,t,n,o){const r=G2((e-pt.elan)/HB,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=i3(i,a,c,u,s),[h,p]=i3(i,a,c,u,Math.max(0,s-.03)),m=G2(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*z2(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function YB(e,t,n,o){if(e<pt.elan){const m=z2(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return Rm(e,t,n,o);const s=Rm(r,t,n,o),i=Rm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=z2(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=r8(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function XB(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function KB(e,t){if(ne())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=r3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=r3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let pc=null;function ZB(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function a8(e){return e.dernier?YB(e.age,e.cx,e.cy,e.porte):XB(e)}function c8(){const e=l.sauveur,t=e?a8(e):null;if(!e||!t){pc?.remove(),pc=null;return}pc??=ZB(),pc.style.height=`${e.bas}px`;const n=pc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function eR(){const e=l.sauveur;e&&(e.age++,a8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||i8(t,l.width,l.height),t.t>Ns.feuille&&(t.glisse+=Sh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Ns.fin&&(l.porteur=null)),(pc||l.sauveur)&&c8()}function tR(){l.sauveur=null,l.porteur=null,c8()}const k0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],a3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function nR(e){let t=a3[0]?.parts??{};for(const n of a3)e>=n.a&&(t=n.parts);return t}function oR(e,t){const n=k0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of k0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function c3(e,t){const n=k0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of k0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const Fm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",l3=e=>e==="porte"||e==="serie";function gp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function l8(e){return Math.max(0,e-Et)/2}function rR(e,t){return Math.max(0,e)*Zs*Lb.allure+l8(t)}function sR(e,t){return Math.max(0,e-l8(t))/(Zs*Lb.allure)}function iR(e){return e==="haut"?"bas":"haut"}function V2(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function aR(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Xe.apres||n)return!1;l.dernierFendu=!0;const o=Be()<.5?"haut":"bas",r=t===1?zn(Xe.distMin,Xe.distMax):zn(Xe.foncerMin,Xe.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function cR(e,t){if(e.x-t.dist<=l.birdX+Et+Xe.gardeFonce)return!1;const n=e.x-t.dist-Xe.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??pe;if(o.x<e.x&&o.x+r>n)return!1}return!0}function lR(e,t){const n=e.x+(e.w??pe),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Xe.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=sR(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Et-c*gp())}return r}function u3(e,t){return t.sens===-1&&!cR(e,t)&&(t.sens=1,t.dist=zn(Xe.distMin,Xe.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,lR(e,t)),t.dist>=Xe.reculMin)}function uR(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-V2(t.t/Xe.recul))*t.dist}function f3(e){return e.x>l.birdX+Et+Xe.garde}function d3(){return!l.injecting&&l.tnPhase==="none"}function fR(e,t){const n=e.w??pe,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Xe.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Xe.eclatVie})}}function dR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??pe,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=iR(t.cote),t.etat="fini",fR(e,t.cote)}function hR(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??pe,r=n.sens===-1?Xe.declicFonce:Xe.declic;if(t.x+o/2>l.width*r)continue;d3()&&f3(t)&&u3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Xe.presage)continue;d3()&&f3(t)&&u3(t,n)?dR(t,n,e):n.etat="fini"}else{const o=V2(n.t/Xe.recul);n.t=Math.min(Xe.recul,n.t+l.slowMul),t.x+=(V2(n.t/Xe.recul)-o)*n.dist*(n.sens??1),n.t>=Xe.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const J2=["dot","square","diamond","bar"];function u8(e,t){const n=J2[Be()*J2.length|0];if(n==="bar"){const o=zn(22,50),r=zn(8,16);return Be()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function pR(e=!1){const t=8+Math.min(8,l.progress*.015)+Be()*12,n=22,o=u8(n+Be()*(l.height-2*n),t);yR(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function mR(e,t){const{width:n,height:o}=l,r=gp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??pe)<=l.birdX-Et)continue;const y=uR(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Et))/r,c=s?Math.max(0,i+(s.w??pe)-(l.birdX-Et))/r:0,u=a-Math.max(Lb.reaction,c),f=s?s.cy??o/2:l.birdY,d=rR(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function W2(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function f8(e){return!e.dead&&!e.bouncy&&J2.includes(e.t)}function gR(e,t,n){const o=B2.garde;return n>e.x-o&&t<e.x+(e.w??pe)+o}function yR(e,t){const[n,o,r,s]=sa(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!gR(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Et,g+y/2+i+Et])}const c=A0()<F2.jusqua?bR():[];if(!a.length&&!c.length)return;const u=l.height,f=F2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=W2(d,t,u-t,[...a,...h])??W2(d,t,u-t,a);p!==null&&(e.y=p)}function bR(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<F2.voisins;t--){const n=l.obs[t];!n||!f8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function H2(e,t){const[n,o]=mR(e,t),r=Be(),s=l.width,i=l.obs.filter(u=>{if(!f8(u))return!1;const[f,,d]=sa(u);return d>s-B2.garde&&f<s+pe+B2.garde}),a=i.map(u=>{const[,f,,d]=sa(u);return[f-e-Et,d+e+Et]}),c=W2(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=sa(u);if(d<=c-e-Et||f>=c+e+Et)continue;const h=c-e-Et-d,p=c+e+Et-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function xR(e=null){const t=z(l.currentGap+(Be()-.5)*20,60,180),o=H2(t/2,t/2+8),r={t:"couloir",x:l.width,w:pe,cy:o,gap:t},s=aR(r,e);return l.obs.push(r),s}function vR(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=zn(50,100),m=h/2+20,g=f===null?H2(h/2,m+o):z(f+(Be()<.5?-1:1)*zn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:pe,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=QT,l.serieCD=NT;return}let r=130-Math.min(70,l.progress*.05)-Be()*55;r=z(r,40,130);const i=r/2+20,a=H2(r/2,i+o);l.obs.push({t:"gate",x:t,w:pe,cy:a,gap:r,half:i,scored:!1,flash:0})}const d8=2;function h8(){const e=z(p8(40),50,110),t=Math.max(40,e-60);return zn(t,e)}function p8(e){return(l.width-(l.birdX+e))/gp()-d8}function h3(e,t){return Math.max(1,Math.min(zn(45,90),m8(e,t)))}function m8(e,t){const n=gp()+Math.max(0,-t);return(e-(l.birdX+40))/n-d8}function g8(e){const t=Math.max(1,m8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function y8(e,t){const n=e+Be()*(l.height-2*e);return t?t.hauteur(n,e):n}function Gd(e="simple",t){const{dirs:o}=Ih("bomb");l.obs.push({t:"bomb",x:l.width,y:y8(22,t),life:0,fuse:t?t.meche():h8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function zd(e="simple",t){const{dirs:o}=Ih("bombsq");l.obs.push({t:"bombsq",x:l.width,y:y8(30,t),life:0,fuse:t?t.meche():h8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function p3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Be()*(l.height-44),s:e?$M*nn.taille:$M,...e?{rare:!0,battu:0}:{}})}function MR(){const e=pe+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const $m=.02,wR=.03*nn.part;function AR(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=A0()+jT),A0()<l.coeurApres}function CR(){Ai("decor");const e=Be(),t=AR();if(e<$m)return l.lives<io&&!t?p3():l.lives===io&&e<wR&&_6("coeurRare")?p3(!0):y3(g3(e/$m));y3(g3(b8(e,$m,1)))}function b8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const m3=3;function g3(e){const t=nR(A0()),n=c3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return Fm(n)&&l.mursDus.length<m3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=l3(n)&&!r(n)?n:null,u}const s=u=>Fm(u)&&l.couloirCD>0||l3(u)&&l.porteCD>0||r(u);if(!s(n))return n;Fm(n)?l.mursDus.length<m3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of k0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=oR(n,t);return c3(b8(e,a,c),i)}function y3(e){switch(e){case"flottant":case"retour":return pR(e==="retour");case"porte":case"serie":return vR(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=xR(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Gd("simple");case"gigogne":return Gd("gigogne");case"muette":return Gd("muette");case"carree":return zd("simple");case"carreeGigogne":return zd("gigogne");case"carreeMuette":return zd("muette")}}function kR(e){const{tn:t}=l;if(!t)return;Ai("afflux");const n=26,o=n+Be()*(l.height-2*n),r=u8(o,e*zn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Be()<.5?-1:1)*zn(.42,.84),c=Math.atan2(i,s)+a,u=zn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Y2(e){return e.trem!==void 0}function Yb(e,t=Lr){const n=Y2(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function x8(e,t=Lr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Vd(e,t=Ma,n=Lr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(He.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function v8(e,t=Lr,n=Ma){for(const o of Yb(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const LR=Math.max(Lr.terniT,fr.terniT);function SR(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<LR&&t.terni++}const ER=[1,1.5,2];let yp=1;function pre(){return yp}function mre(e){ER.includes(e)&&(yp=e)}function M8(e){return e*yp}function PR(e){return e/Math.sqrt(yp)}let w8=_e.echos;function TR(){return w8}function gre(e){w8=e}const DR={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let X2={...DR};function A8(){return X2}function yre(e){X2={...X2,...e}}function Ze(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const C8=4,Oc=512,to=96,k8=1.5,b3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],BR=7,RR=9.4,L8=.9,S8=1.6,x3=Math.PI*2,bp=WT;function FR(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function $R(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const IR=1+bp.irregulier*(L8+S8),v3=new Map;function qR(e){let t=v3.get(e);if(t)return t;t=new Float32Array(Oc*to);const n=b3.map(([s,i],a)=>({m:s,a:i,p:Ze(7,e,a,0)*x3,w:(Ze(7,e,a,1)-.5)*RR})),o=b3.reduce((s,[,i])=>s+i,0),r=Array.from({length:BR},(s,i)=>({th:Ze(7,e,10+i,0)*x3,l:.12+Ze(7,e,10+i,1)*.25,u0:Ze(7,e,10+i,2),ul:.25+Ze(7,e,10+i,3)*.4}));for(let s=0;s<Oc;s++){const i=$R(s/Oc*4);for(let a=0;a<to;a++){const c=a/(to-1)*k8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*to+a]=1+bp.irregulier*(L8*u/o+S8*f)}}return v3.set(e,t),t}function _R(e,t,n,o){const r=qR(e),s=FR(t,n)/4*Oc,i=Math.min(to-1.001,Math.max(0,o/k8*(to-1))),a=Math.floor(s)%Oc,c=(a+1)%Oc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*to+u]+(r[c*to+u]-r[a*to+u])*f,p=r[a*to+u+1]+(r[c*to+u+1]-r[a*to+u+1])*f;return h+(p-h)*d}function OR(e,t,n,o){return Math.min(1,E8(e,t,n,o))**(1/bp.lent)}function E8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(_R(o,e,t,r/n)*n)}function UR(e,t){return Math.min(1,Math.max(0,e)/(IR*t))**(1/bp.lent)}const QR=32,L0=4,je=Math.round(_e.de/Q),NR=Math.round(_e.fin/Q)-je,js=(()=>{const e=_e.accelere,t=Math.max(Q,e.fin-je*Q),n=NR*Q,o=Math.LN2/e.doublement,r=c=>_e.elan.part*-Math.expm1(-c/_e.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*Q);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function P8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=js.length-1;for(;o-n>1;){const i=n+o>>1;js[i]<=t?n=i:o=i}const r=js[n],s=js[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function jR(e){const t=e-je;if(t<=0)return 0;const n=js.length-1;if(t>=n)return 1;const o=Math.floor(t);return js[o]+(js[o+1]-js[o])*(t-o)}function T8(e){return je+Math.round(P8(e))}function GR(e){return je+Math.floor(P8(e)-1e-6)}function hr(){return T8(1)}const D8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function B8(e){return _e.pas*e/375}function R8(e,t,n,o,r){const s=e>0&&e<n?(Ze(L0,e,t,0)-.5)*_e.bouge*r:0,i=t>0&&t<o?(Ze(L0,e,t,1)-.5)*_e.bouge*r:0;return[e*r+s,t*r+i]}function zR(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const ou=new Map;function Xb(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ou.get(o);if(r!==void 0)return r;let s=zR(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,E8(u-n.x,f-n.y,s,C8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return ou.size>=4&&ou.delete(ou.keys().next().value),ou.set(o,s),s}function M3(e,t,n){const o=Math.min(1,e/_e.elan.part),r=_e.proche*e+(1-_e.proche)*o*Ze(L0,t,n,2);return T8(r)}function Kb(e){return At.point.coeur*e/ee.ecranRef}function w3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,v=Math.hypot(g,y),M=v>a?(v-a)/v:0;return OR(g*M,y*M,i,C8)}function*F8(e,t,n,o,r,s,i=1/0){const a=e.ny,c=_e.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=w3(e,t,u,f,c,n,o,r);if(d>=_e.morceaux){const h=M3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,M3(w3(e,t,h,p,1,n,o,r),h,p),1)}}}function VR(e){for(;;){const t=e.next();if(t.done)return t.value}}const ru=new Map,JR=4;function WR(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ru.get(o);if(r)return r;const s=B8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Xb(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=R8(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);VR(F8({ny:a,sx:u,sy:f},i,n,c,Kb(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return ru.size>=JR&&ru.delete(ru.keys().next().value),ru.set(o,h),h}function HR(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function YR(e,t,n,o,r,s=!1){const i=WR(n,o,r),a=HR(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*XR(e,t,n,o,r,s=2e3){const i=B8(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let E=0;E<=c;E++){const[P,T]=R8(L,E,a,c,i);f[L*(c+1)+E]=P,d[L*(c+1)+E]=T}}const p=je,m=hr()-p,g=Xb(e,t,n),y=new Int32Array(u),v=new Uint8Array(u);yield*F8({ny:c,sx:f,sy:d},a,n,g,Kb(t),(L,E,P,T)=>{y[L*c+E]=P,v[L*c+E]=T},Math.max(1,Math.floor(s/(_e.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let w=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const E=Math.floor(L/c),P=L-E*c,T=E*(c+1)+P,B=(E+1)*(c+1)+P,F=(f[T]+f[B]+f[B+1]+f[T+1])/4;(d[T]+d[B]+d[B+1]+d[T+1])/4;const R=y[L];if(v[L]){const q=v[L]===1?b*_e.envolFin:b;M[L]=Ze(L0,E,P,3)<q?1:0}P===c-1&&Math.abs(F-e/2)<QR+i&&(w=Math.max(w,R))}const A=new Int32Array(m+2);for(let L=0;L<u;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const C=A.slice(0,m+1),S=new Uint32Array(u);for(let L=0;L<u;L++)S[C[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:v,ordre:S,debut:A,basFini:w}}function $8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function KR(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function ZR(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-je+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function eF(e,t){const n=Math.floor(t/e.ny);return Math.floor(Ze(L0,n,t-n*e.ny,4)*4294967296)}function tF(e){if(e<je)return 0;const t=Math.max(_e.lisere.min/Q,_e.lisere.part*(hr()-je));return D8((e-je)/t)}function I8(e){return e<je?0:D8((e-je)/(_e.zephyr/Q))}function nF(e,t){return t>=e.basFini}function oF(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;$8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Uc=(e,t,n)=>Math.max(t,Math.min(n,e)),su=(e,t,n)=>e+(t-e)*n,Oh=e=>{const t=Uc(e,0,1);return t*t*(3-2*t)},ps=Math.round(ee.montee/Q),q8=Math.round((ee.montee+ee.effondrement)/Q);function rF(e){const t=1-ee.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ee.accel*o)-1)/(Math.exp(ee.accel)-1)}const A3=(()=>{const t=1-(1-(1-ee.douceur))/2;return ee.accel/(Math.expm1(ee.accel)*t)})(),sF=Math.round(_e.de/Q)*Q/ee.montee,_8=1.3;function O8(e,t){const o=_8*(1-t)/((1-sF)*ee.montee)*Aa/Math.max(1e-6,e);return Uc((o-A3)/(1-A3),0,1)}function U8(e,t){return t*e+(1-t)*rF(e)}function iF(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;U8(s,t)<e?n=s:o=s}return(n+o)/2}const Aa=ee.effondrement+ee.entree;function aF(){const e=ee.seuil,t=ee.ecranRef,n=Lf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ee.rMontee),r=Math.log(e.r*n/ee.rMontee)/o,s=ee.montee+Aa,i=O8(o,At.point.coeur/ee.rMontee),a=Math.min(ee.montee+iF(r,i)*Aa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/Q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*Q,ajout:c}}const Lt=aF(),vr=Math.round((ee.montee+Aa)/Q)+Lt.ajout;function ft(e){const t=e*Q;if(t<=Lt.a)return e;const n=t-Lt.a;if(n>=Lt.horloge)return e-Lt.ajout;const o=Lt.duree/Lt.horloge,r=Math.PI*n/Lt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Lt.a+Lt.duree*i/Math.PI)/Q}const tc={milieu:Lt.milieu,b:Lt.a+Lt.duree};function cF(e){const t=ft(e)*Q-Lt.a;return t>0&&t<Lt.duree?Math.sin(Math.PI*t/Lt.duree)**2:0}const Ga=Math.round((Lt.a+Lt.horloge/2)/Q);function Q8(e){const t=ft(e)*Q;return 1-Oh((t-(Lt.milieu-ee.seuil.eteint))/ee.seuil.eteint)}const K2=Math.round(_e.de/Q);function N8(e){return Oh((ft(e)*Q-ee.montee)/Aa)}function lF(e){const t=ft(e)*Q;if(t<ee.montee)return{phase:"montee",part:Math.max(0,t/ee.montee)};const n=t-ee.montee;if(n<ee.effondrement)return{phase:"effondrement",part:n/ee.effondrement};const o=n-ee.effondrement;return o<ee.entree?{phase:"entree",part:o/ee.entree}:{phase:"tube",part:0}}function Vo(e){const t=ft(e)*Q;return{montee:Uc(t/ee.montee,0,1),effondrement:Uc((t-ee.montee)/ee.effondrement,0,1),entree:Uc((t-ee.montee-ee.effondrement)/ee.entree,0,1)}}function Lf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function uF(e,t,n){const o=Vo(e).montee,r=t.h/ee.ecranRef,s=ee.rMontee*r,i=Lf(t,n),a=Vo(K2).montee;let c=e>=K2?su(At.point.coeur*r,s,((o-a)/(1-a))**_8):0;const u=Uc((ft(e)*Q-ee.montee)/Aa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*U8(u,O8(g,At.point.coeur/ee.rMontee)))}const f=Oh(jR(e))**2,d=su(t.x+t.w*ee.x,t.x+t.w/2,f),h=su(t.y+t.h*ee.y,t.y+t.h/2,f),p=hr()*Q,m=Oh((ft(e)*Q-p)/Math.max(Q,ee.montee+Aa-p));return{x:su(d,n.x,m),y:su(h,n.y,m),r:c}}const Z2=$e.cadre,fF=(e,t,n)=>Math.max(t,Math.min(n,e)),hd=(e,t,n)=>e+(t-e)*n,Qc=je,j8=vr-Math.round(Z2.avance/Q),G8=vr-1,dF=1.5;function hF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=fF(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:hd(d,p,y/g),y0:hd(h,m,y/g),x1:hd(d,p,(y+1)/g),y1:hd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,v=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(v),y1:h+a*Math.sin(v),arc:{cx:d,cy:h,r:a,a0:y,a1:v}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function pF(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function mF(e,t,n,o){return e.map((r,s)=>{const i=pF(r);return{...r,tb:Math.min(G8,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Ze(5,s,0,1)<Math.min(1,Z2.envol*M8(Z2.densite))}})}function gF(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(G8,Math.max(i.tb,n))}})}function yF(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Li=(e,t,n)=>Math.max(t,Math.min(n,e)),bF=(e,t,n)=>e+(t-e)*n,Ht=e=>{const t=Li(e,0,1);return t*t*(3-2*t)};function xF(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const vF=xF(.2,.7,.3,1),ni=ye.monts,$n=ye.zephyr,eg=ni.traversee+ni.descente,Zb=[0,1,2,3].map(e=>ni.debut+e*ni.ecart),tg=$n.naissanceDebut,ng=tg+$n.naissanceDuree,og=ng+$n.voyage,z8=og+$n.deroule,jl=z8+$n.plane,MF=ye.ciel.debut+ye.ciel.duree,sr=Math.max(Zb[3]+eg+ni.sechage,ye.bandeau.debut+ye.bandeau.echelon+ye.bandeau.fondu,ye.cadre.debut+ye.cadre.fondu,jl+.3,MF+ye.page.lavage+ye.page.retardVrai),wF=Li(ye.reserve.extinction,jl,sr-.3),V8={main:jl},AF=Math.round(sr*60);function Uh(e,t){const n=ye.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Li((e-n.debut)/n.duree,0,1),a=.7*i+.3*Ht(i);return{y:r+(s-r)*a,e:a}}function CF(e,t){const n=ye.ciel;let o=n.debut,r=n.debut+n.duree;if(Uh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Uh(i,t).y<e?o=i:r=i}return r}function ex(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Qh=Math.PI*2,kF=Qh*ex(5,1,2,3),LF=Qh*ex(5,4,5,6);function SF(e,t){return ye.ciel.ondulation*t*(1/3*Math.sin(Qh*e/(60*t)+kF)+2/3*Math.sin(Qh*e/(220*t)+LF))}function J8(e){return Ht((e-ye.ciel.debut)/ye.ciel.duree)}function W8(e){return 1-J8(e)}function EF(e,t,n,o,r){const s=Zb[e];if(t<s)return null;const i=(t-s-eg)/ni.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Li((t-s)/eg,0,1),u=a*ni.traversee/ni.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Ht(i),seche:!0}}function PF(e,t){return Li((t-Zb[e])/.5,0,1)}function TF(e,t,n,o){const r=CF(t,n)+(o?ye.page.retardVrai:0);return Li((e-r)/ye.page.lavage,0,1)}function rg(e){return 1-Ht((e-.15)/.4)}const DF=10.5;function BF(e){if(e>=sr)return null;const t=wF,n=1-Ht((e-t)/(.6*(sr-t))),o=1-Ht((e-(t+.3*(sr-t)))/(.7*(sr-t))),r=ye.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function RF(e,t,n,o,r=1){if(e<tg)return null;const s=$n.naissanceRayon/DF,i=BF(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-($n.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),v=Math.hypot(g,y)||1;return[g/v,y/v]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<ng){const p=Ht((e-tg)/$n.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Ht(p);return{...d,x:t.x,y:t.y,echelle:m,peur:$n.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<og){const p=Ht((e-ng)/$n.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:bF(s,1,p),peur:$n.peur*(1-p),regard:f(g,y)}}if(e<z8){const p=(e-og)/$n.deroule,m=Ht(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-$n.souffle*r*Math.sin(Math.PI*Li(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<jl?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function FF(e,t,n){const o=Ht((e-.6)/.4);if(o<=0)return null;const r=1-Ht((e-(sr-.3))/.3),s=ye.reserve,i=e<jl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=sr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function $F(e,t,n,o=!1){const r=ye.bandeau;return o?n>=r.debut?1:0:vF((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function H8(e,t=!1){const n=ye.cadre;return t?e>=n.debut?1:0:Ht((e-n.debut)/n.fondu)}function IF(e){return Li((e-jl)/ye.stick,0,1)}function qF(e){return e<ye.rampe?0:Ht((e-ye.rampe)/(sr-ye.rampe))}function _F(e){return 1-Ht((e-(sr-ye.pluie))/ye.pluie)}function Si(e=l){return e.gcPhase!=="none"}function Yi(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function OF(e=l){return e.gcPhase==="montee"&&e.gcT>=K2||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Mr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function ms(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*Q:0}function sg(e=l){return e.gcPhase==="retour"&&ms(e)>=V8.main}const Im=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function sl(e){const t=Vo(e),n=Fe.zephyr,o=Math.max(Im((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Im(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Im((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function UF(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return qF(ms(e));case"effondrement":return 1-Vo(e.gcT).effondrement;default:return 0}}function ts(e=l){return e.gcPhase==="retour"?J8(ms(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-N8(e.gcT)}function QF(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Qc+$e.relais;case"retour":return H8(ms(e),t)<1;default:return!0}}function il(e,t=l){return Yi(t)||Si(t)&&t.gcPremier.coupe[e]}function NF(e,t=l){const n=t.gcPremier.depart[e];if(!Si(t)||n<0)return null;const o=(t.gcT-n)*Q/$e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function al(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ue.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function xp(){return Math.min(l.width,l.height)}function Wt(){return xp()*rn.coeur/Sb}function jF(){return xp()*.174}function tx(){return xp()*rn.portee/Sb}function C3(){return xp()*rn.rupture/Sb}function GF(){return l.currentSpeed*(rn.vit/2.4)}function cl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/jF(),0,1);return n+(1-n)*o}function ns(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function zF(e,t,n){$6(e,t,n)}function Y8(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function ig(e,t){const n=e.w??pe,o=Af(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(Y8(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function os(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function k3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??pe)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*cl(e.x),y=(u-(e.pvy??u))/m;const v=7;g=Math.max(-v,Math.min(v,g)),y=Math.max(-v,Math.min(v,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),os(b)}function VF(e,t){const n=e.x+(e.w??pe)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(k3(e,n,(i+a)/2,e.w??pe,a-i,1)),u-c>3&&t.push(k3(e,n,(c+u)/2,e.w??pe,u-c,-1))}function vp(){const{braise:e}=l;e&&(fr.tremble>0?e.trem=0:X8())}function X8(){const{braise:e}=l;if(!e)return;const t=fr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(os({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(os({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}v8(e,t,di),l.braise=null}function JF(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(os({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function za(){const{relic:e}=l;e&&(Lr.tremble>0?e.trem=0:K8())}function K8(){const{relic:e}=l;if(!e)return;const t=Lr,n=e.s*.6-cp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(os({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(os({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}v8(e),l.relic=null}function WF(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!qb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,za(),vp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/Ud),s=e+Wt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=rn.fond*r*l.slowMul;l.birdX=Math.min(e-Ee,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,on+Ee,t-on-Ee);const d=Math.min(1,l.tnWarn/Ud);l.tnScroll=1-(1-FM)*(1-(1-d)*(1-d)),l.tnWarn>=Ud&&(l.tn={x:e+Wt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=GF()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,rn.chase)*l.slowMul,n.y=z(n.y,Wt(),t-Wt()),n.ring+=.05*l.slowMul,n.x<-Wt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/kT)),l.tnScroll=1-(1-FM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Mf(l,"tn"))}function HF(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/tx()),c=Math.max(0,rn.force-rn.fond),u=(rn.fond+c*Math.pow(a,rn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,Ee,n-Ee),l.birdY=z(l.birdY,on+Ee,o-on-Ee),i<Wt()?l.invulnTimer>0||t8.actif?(l.birdX=z(l.birdX-r/i*(Wt()+6),Ee,n-Ee),l.birdY=z(l.birdY-s/i*(Wt()+6),on+Ee,o-on-Ee),!1):(e(),!0):!1}function L3(e,t,n){$6(e,t,n)}function YF(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Mr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=sa(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Mr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Af(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],v=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=v,A=1):y<v?(w=y,A=-1):(w=v,A=1),M<=w?(L3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&g8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(L3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=sa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function XF(){const{tn:e}=l;if(!e)return;const t=tx()*1.1,n=Wt(),o=[];for(const r of l.obs){if(r.dead||ns(r))continue;const s=e.x-Ob(r),i=e.y-Ub(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){S3(r)&&(ig(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*rn.frag*.06*l.slowMul,(a<C3()||r.fat>=1||S3(r))&&(ig(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){JF(r,o),r.dead=!0;continue}}}else zF(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<C3()){VF(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function S3(e){const t=e.w??pe;return e.x+t>l.width||e.x<l.birdX+RM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=RM.pas)}function KF(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(kR(Wt()),l.tnAffluxT=CT):l.tnAffluxT=0}const pd=()=>{},Ei={onDeath:pd,onLaunch:pd,onRelicCaptured:pd,onStake:pd};function Z8(e){Object.assign(Ei,e)}const eC={relics:!1};function Ju(e){return`Niveau ${e}`}const tC=[1,1.5,2,2.5,3];function S0(e){return tC[e-1]??1}function ll(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const ZF=120,nC=ZF+350,e$=600,t$=1e3,n$=nC+e$+t$,md=new WeakMap;function o$(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function r$(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&md.set(e,(md.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Ju(t),o.append(r),o.setAttribute("aria-label",n?`${Ju(t)} réussi`:Ju(t)),!(e instanceof HTMLElement))return;const s=e,i=md.get(s)??0,a=()=>md.get(s)===i&&s.isConnected;o$(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},nC)})}function s$(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function gs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Va(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=X.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&r$(o,X.active?X.level:null,t)}let ag=-1,Nh=-1,E0=-1,cg=null,kc=io;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let ao=null;const Ca=()=>D("taw")?.querySelector(".g-head h2")??null;function pr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){oe(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function i$(){ag=-1,Nh=-1,E0=-1,cg=null,kc=io,ox()}function Mp(){const e=Math.floor(l.score);e!==ag&&(ag=e,pr("tawScore",e));const t=Math.floor(l.souffle);t!==Nh&&(Nh=t,pr("tawSouffle",t));const n=l.avale.rougit>0;n!==cg&&(cg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==E0&&(E0=o,rs())}function rs(){const e=Math.max(0,l.lives);e>io&&(kc=_b),gs("tawLives",e,kc,kc-io),nx(),kc>io&&e<=io&&u$()}function nx(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function oC(){const e=Ca();if(!e)return[];if(ao===null){ao=e.textContent??"",e.setAttribute("aria-label",ao),oe(e);for(const t of ao){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function lg(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),nx();return;case"lettre":{Le.lettres.add(e.rang),oC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&pr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,Ca()?.classList.add("parti");return}}function rC(){return[...ao??Ca()?.textContent??""].length}function a$(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function c$(){return Le.coeurs}function Sf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Ef(e){if(e.sorte==="lettre"){const t=Ca();if(!t||e.rang<0)return null;if(ao!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function l$(e,t=!0){if(!Le.coeurs.delete(e)||(E0=Math.max(0,l.lives),rs(),!t))return;const n=Sf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function E3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function sC(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function ox(){if(!sC())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&nx(),ao!==null){const n=Ca();n&&(n.textContent=ao,n.removeAttribute("aria-label")),ao=null}for(const n of t){const o=D(n);o&&pr(n,o.textContent??"")}for(const n of Le.cases)E3(D(n));Le.cases.clear(),Le.nom&&E3(Ca()),Le.nom=!1}const qm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let _m=!1;function iC(e){if(e===null){if(!_m)return;_m=!1;for(const s of qm)D(s)?.style.removeProperty("opacity");const r=Ca();r&&ao!==null&&!sC()&&(r.textContent=ao,r.removeAttribute("aria-label"),ao=null);return}_m=!0;const t=oC(),n=t.length+qm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),qm.forEach((r,s)=>o(D(r),t.length+s))}function u$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{kc=io,rs()},{once:!0}))}function f$(){E0=Math.max(0,l.lives),rs();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>io?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Au(e){Nh=e,pr("tawSouffle",e)}function d$(){const e=D("tawSouffle");e&&(xa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Pf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&xa(t,"bump"))}function aC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||Yi(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!il("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!il("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const h$=60;function p$(){const e=kf(),t=xL(yl(U.heure,{trou:0,defi:U.etats.defi},0,e),e);return{jour:Ig(t,vL),gris:Ig(t,VQ),nuit:t.nuit,teinte:ML(t.nuit)}}let P0=1;function ys(){return P0}function rx(e,t=1){const n=e.canvas;P0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-P0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let P3=-1;function m$(e=document.documentElement){const t=p$(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*h$),r=t.nuit>0;if(o===P3&&r===e.classList.contains("nuit"))return;if(P3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);P0=1;return}const s=yl(U.heure,{trou:0,defi:U.etats.defi},0,kf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),P0=Number((t.teinte*100).toFixed(1))/100}const jh=new Map;function sx(e,t=ys()){const n=Math.min(1,r6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=jh.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,jh.set(o,r)),r}function wp(e,t=ys()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function pn(e,t=ys()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=jh.get(n);return o||(o=`#${wp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,jh.set(n,o)),o}function ix(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!il("bleue")}function ax(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!il("rouge")}function Gh(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function gd(e,t){return e+Math.random()*(t-e)}function g$(e){if(e<0||e>=it.duree)return 0;if(e<it.montee)return e/it.montee;const t=(e-it.montee)/(it.duree-it.montee);return 1-t*t*(3-2*t)}function y$(e){const t=Math.round(gd(it.vieMin,it.vieMax)),n=gd(it.elanMin,it.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:gd(-.15,.15),vie:t,vieMax:t,r:gd(it.rMin,it.rMax),cote:e}}function Nc(e){if(e<0)return 0;const t=Math.min(1,e/it.course);return(1-Math.cos(Math.PI*t))/2}function T3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=it.course&&(r=-1,o=0)):o>=0&&(o++,n=g$(o),o>=it.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-it.tombe)),{presence:n,t:o,pret:t,c:r}}function D3(e,t){if(!(t<0||t>=it.emission))for(let n=0;n<it.debit;n++)l.nueeGrains.push(y$(e))}function b$(){const e=Nl(),t=T3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(ix()||Gh(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=T3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(ax()||Gh(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,D3("bleue",l.nueeBleueT),D3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=it.frein,s.vy=Math.max(-.35,Math.min(it.erranceMax,s.vy+(Math.random()-.5)*it.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const B3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],x$={bleue:B3(hi),rouge:B3(Ul)};function Ni(e,t=1){const[n,o,r]=wp(x$[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const ug=We.coudeTrait,iu=ug*.9;function Om(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function R3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(ka(e,t+(n-t)*i/s,o));return r}function v$(e,t,n){const o=cx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Om(e,R3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Ni(t.cote),ug),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Om(e,R3(t,t.sBas,i,o),Ni(t.cote),ug)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Lc(t,i,n),u=Lc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?ka(t,t.sBas,o):[a.x,a.y],h=u?ka(t,t.sHaut,o):[f.x,f.y];let p=Ni(t.cote),m=iu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Ni(t.cote,1-.75*Math.min(1,g)),m=iu+(.5-iu)*Math.min(1,g)}else{const g=hC(t,i,n);g>0&&(p=Ni(t.cote,1-.5*g),m=iu+(.6-iu)*g)}Om(e,[d,h],p,m)}}function M$(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)v$(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Ni(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Ni(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function st(e,t){return e+Math.random()*(t-e)}const Ke={w:We.ref,bord:0,r:We.coudeR,cote:We.coudeCote,rb:We.coinBas,bas:We.basLong};function w$(e){Object.assign(Ke,e)}function Tf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function cC(e=Ke){const t=Tf(e);return t.total>0?t.droit/t.total:1}function A$(e=Ke){const t=Tf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function C$(e,t=Ke){const n=Tf(t),o=n.droit+n.arc+n.cote*We.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function ia(e,t,n=Ke){const o=Tf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function k$(e,t){return ia(e,Nc(t)).x/Ke.w}function L$(e,t){return ia(e,Nc(t)).y}function Ap(e){l.filetGrains.length<We.max&&l.filetGrains.push(e)}function S$(e,t){const n=k$(e,t),o=L$(e,t),r=e==="bleue"?1:-1;for(let s=0;s<We.traineeDebit;s++){const i=Math.round(st(22,46));Ap({cote:e,u:n,y:o+st(-1,1),vx:r*st(0,.35),vy:st(-.25,.45),vie:i,vieMax:i,r:st(.6,1.5)})}}function E$(e){const t=ia(e,1),n=t.x/Ke.w,o=e==="bleue"?1:-1;for(let r=0;r<We.bris;r++){const s=Math.round(st(20,40));Ap({cote:e,u:n,y:t.y,vx:o*st(.2,1.4),vy:st(-.8,1.4),vie:s,vieMax:s,r:st(.8,1.8)})}}function P$(e){if(D$(e),Math.random()>We.fumee)return;const t=Math.round(st(50,95)),n=st(.01,.49);Ap({cote:e,u:e==="bleue"?n:1-n,y:st(-1,1),vx:st(-.12,.12),vy:st(-.22,.22),vie:t,vieMax:t,r:st(.6,1.7)})}function T$(e,t){const n=Ke.bord+t;return{u:(e==="bleue"?n:Ke.w-n)/Ke.w,y:Ke.r+Math.random()*Ke.cote}}function D$(e){if(Ke.cote<=0||Math.random()>We.fumeeCote)return;const t=Math.random()<.5,n=T$(e,t?-st(1,3):st(1,4)),o=Math.round(st(50,95)),r=e==="bleue"?1:-1;Ap({cote:e,u:n.u,y:n.y,vx:r*(t?-st(.02,.1):st(.05,.3)),vy:st(-.15,.15),vie:o,vieMax:o,r:st(.6,1.7),pale:t?1:We.dedans})}function B$(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Nc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-We.coudeTombe),r.a===0&&(r.e=0))}function R$(e){if(l.injecting)return null;const t=NF(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function F$(){const e=ne();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(B$(n,o,r,R$(n)),e)continue;o>0&&S$(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&E$(n),r&&o<0&&P$(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/We.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const F3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),$$={bleue:F3(hi),rouge:F3(Ul)};function Xi(e,t){const[n,o,r]=wp($$[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let $3=null,lC=0,_r=null,zh=!1;function I$(){if(!_r)return null;const e=_r.y0-_r.oy;return{yF:e,r:Ke.r,haut:e+Ke.r,bas:e+Ke.r+Ke.cote,xG:Ke.bord-_r.ox,xD:Ke.w-Ke.bord-_r.ox}}let yd=null;function q$(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;lC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(_r={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return w$({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(We.basLong,(t/2-m-f)/2))}),d}function _$(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=q$(e,t,n);if(e!==$3&&($3=e,yd=e.getContext("2d"),zh=!1),!yd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,zh=!1),yd.setTransform(r,0,0,r,0,0),{c:yd,w:t,h:n,y0:o}}function I3(e,t,n,o){const r=ia(t,Nc(n)),s=r.x,i=o+r.y,a=Nc(n),c=Nc(Math.max(0,n-We.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const v=ia(t,c+(a-c)*y/u),M=ia(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=Xi(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(v.x,o+v.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=wr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Xi(t,1)),h.addColorStop(.45,Xi(t,.55)),h.addColorStop(1,Xi(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Vh(e){const t=l.coudes[e];return t.a>0&&t.e>cC()}function O$(){return!Vh("bleue")&&!Vh("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function q3(e,t,n){const o=l.coudes[t],r=cC();if(!Vh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=A$(),c=Tf(Ke),u=(c.droit+c.arc+c.cote*We.fonduDepuis)/c.total,f=(w,A,C)=>{const S=Math.max(2,Math.ceil((A-w)*c.total/C)),L=[];for(let E=0;E<=S;E++){const P=ia(t,w+(A-w)*E/S);L.push({x:P.x,y:n+P.y})}return L},d=w=>{e.beginPath(),w.forEach((A,C)=>C===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=wr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),v=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=We.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Xi(t,s),e.lineWidth=We.coudeTrait,d(v.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=u+(i-u)*(w+.5)/(b.length-1),C=1-C$(A),S=[b[w],b[w+1]];e.strokeStyle=g(o.a*C),e.lineWidth=We.coudeGomme,d(S),e.stroke(),e.strokeStyle=Xi(t,s*C),e.lineWidth=We.coudeTrait,d(S),e.stroke()}}function _3(e,t){if(!e)return;const n=Vh(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Ke.bord+Ke.r-lC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function O3(){const e=_$();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");_3(s,"bleue"),_3(i,"rouge");const a=O$()||Yi();if(!(a&&!zh)&&(t.clearRect(0,0,n,o),zh=!a,!a)){q3(t,"bleue",r),q3(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*We.grainAlpha*(c.pale??1);t.fillStyle=Xi(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&I3(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&I3(t,"rouge",l.nueeRougeC,r),_r&&M$(t,_r.ox,_r.oy),rx(t)}}function U$(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function fg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let v=0;v<n;v++){const[M,b]=e[v],[w,A]=e[v+1],[C,S]=Df(M,b,w,A,s,i),L=Math.hypot(C-s,S-i);L<c&&(c=L,a=v)}const[u,f]=e[a],[d,h]=e[a+1],p=([v,M])=>(v-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let v=1;v<n;v++){const[M,b]=e[v],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=v)}const y=(v,M)=>{const b=[v];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const C=e[w],S=b[b.length-1];if((C[0]!==S[0]||C[1]!==S[1])&&b.push(C),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Cp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function dg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function T0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function Df(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function Um(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),v=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=v;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const Q$=[];function uC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:Q$}function Wu(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function N$(e,t,n){const o=e/2,r=t/2;let s=t*Jt.hauteur/2,i=s*Jt.rapport;i>e*Jt.largeur/2&&(i=e*Jt.largeur/2,s=i/Jt.rapport);const a=[];for(let p=2;p<=Jt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Jt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function j$(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function G$(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],v=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&v<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-v);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(v<=0){const b=p/(p-v);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=v}return[u,f]}function U3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const Q3=(e,t)=>(e+1048576)*2097152+(t+1048576);function z$(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function V$(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let v=0;v<c;v++){const M=y%2?.5:0;f.push([r+(v+.5+M+(n()-.5)*Jt.desordre)*t,i+(y+.5+(n()-.5)*Jt.desordre)*t])}const d=Jt.portee*t,h=()=>{let y=1/0,v=1/0,M=-1/0,b=-1/0;for(const[L,E]of f)y=Math.min(y,Math.floor(L/d)),v=Math.min(v,Math.floor(E/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(E/d));const w=M-y+1,A=b-v+1,C=Array.from({length:w*A},()=>[]);f.forEach(([L,E],P)=>{C[(Math.floor(E/d)-v)*w+Math.floor(L/d)-y].push(P)});const S=[];return f.map((L,E)=>{let P=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const B=Math.floor(L[0]/d),F=Math.floor(L[1]/d);S.length=0;for(let q=-1;q<=1;q++)for(let $=-1;$<=1;$++){const G=B+q-y,_=F+$-v;if(G<0||_<0||G>=w||_>=A)continue;const W=C[_*w+G];for(const H of W){const K=f[H];H!==E&&Math.abs(K[0]-L[0])<=d&&Math.abs(K[1]-L[1])<=d&&S.push(H)}}S.sort((q,$)=>q-$);let R=U3(P,L);for(const q of S){const $=f[q];if(P.length<3||Math.hypot($[0]-L[0],$[1]-L[1])<1e-6)continue;const G=$[0]-L[0],_=$[1]-L[1];G*G+_*_>4*R*(1+1e-9)+1e-6||([P,T]=G$(P,T,L,$,q),R=U3(P,L))}return{x:L[0],y:L[1],poly:P,nb:T}})};let p=h();for(let y=0;y<Jt.detente;y++)f=p.map((v,M)=>v.poly.length>=3?z$(v.poly):f[M]),p=h();const m=new Map,g=([y,v])=>{const M=Math.round(y*100),b=Math.round(v*100);for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const S=m.get(Q3(M+A,b+C));if(S&&Math.hypot(S[0]-y,S[1]-v)<.01)return S}const w=[y,v];return m.set(Q3(M,b),w),w};for(const y of p){const v=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(v.length&&v[v.length-1]===A){M[M.length-1]=y.nb[w];return}v.push(A),M.push(y.nb[w])});v.length>1&&v[0]===v[v.length-1];)v.pop(),M.pop();y.poly=v,y.nb=M}return p}function J$(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function fC(e,t){return Math.max(Jt.passage*e,2*t+1+2*Jt.ploieMin)}const dC=e=>e/2-1,bd=3;function N3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function W$(e,t,n,o,r,s,i,a=Jt.voronoi){const c=N$(e,t,r),u=o==="voronoi"?V$(c,n*a,r):j$(c,e,t,n),f=u.map(V=>V.poly.length>=3&&c.dedans(V.x,V.y)),d=fC(o==="voronoi"?n*a:n,s),h=(V,I)=>{const N=u[V],Y=N.nb[I];return Y>=0&&!!f[Y]&&J$(N,I)>=d},p=(V,I)=>{const N=u[V].nb[I];return N<0||!f[N]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((V,I)=>{if(!f[I]||m[I]>=0)return;const N=g.length;let Y=0;m[I]=N;for(const ie=[I];ie.length;Y++){const ae=ie.pop();u[ae].nb.forEach((be,Ye)=>{h(ae,Ye)&&m[be]<0&&(m[be]=N,ie.push(be))})}g.push(Y)});const y=g.indexOf(Math.max(...g));let v=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],C=0;if(u.forEach((V,I)=>{if(!f[I]||m[I]!==y)return;const N=V.poly.length,Y=ie=>{const[ae,be]=V.poly[ie],[Ye,Mt]=V.poly[(ie+1)%N];return p(I,ie)&&be-Mt>=Math.abs(Ye-ae)&&be>Mt};for(let ie=0;ie<N;ie++){if(!Y(ie)||Y((ie-1+N)%N))continue;let ae=ie;for(;Y((ae+1)%N)&&(ae+1)%N!==ie;)ae=(ae+1)%N;const be=V.poly[ie],Ye=V.poly[(ae+1)%N],Mt=be[1]-Ye[1],Ae=dC(n);if(Ae<i+2||Mt<2*Ae+2||Math.abs(Ye[0]-be[0])>.6*Mt)continue;const nt=Math.min(Math.max(V.y,Ye[1]+Ae+1),be[1]-Ae-1),Xn=(be[0]+Ye[0])/2+Math.abs(nt-t/2)*3;if(Xn>=w)continue;const Ce=bM=>[be[0]+(Ye[0]-be[0])*(be[1]-bM)/Mt,bM],Ko=Ce(nt-Ae),Er=Ce(nt+Ae),yM=Math.max(Ko[0],Er[0])+Ae+1;T(V.poly,yM,Ko[1],Er[1])&&P(I,ie,ae,Math.min(Ko[0],Er[0])-.5,nt-Ae-bd,nt+Ae+bd)&&(w=Xn,v=I,M=ie,b=ae,A=[Ko,Er],C=yM)}}),v<0)return null;{const V=u[v],I=V.poly.length;if(b!==M){const N=[];for(let ae=0;ae<I;ae++)(M<=b?ae>M&&ae<=b:ae>M||ae<=b)||N.push(ae);const Y=N.map(ae=>V.poly[ae]),ie=N.map(ae=>ae===M?-1:V.nb[ae]);M=N.indexOf(M),V.poly=Y,V.nb=ie}}const S=new Uint8Array(u.length);S[v]=1;for(const V=[v];V.length;){const I=V.pop();u[I].nb.forEach((Y,ie)=>{h(I,ie)&&!S[Y]&&(S[Y]=1,V.push(Y))})}u.forEach((V,I)=>{S[I]||(f[I]=!1)});const L=new Int32Array(u.length).fill(-1),E=[];u.forEach((V,I)=>{f[I]&&(L[I]=E.length,E.push({x:V.x,y:V.y,poly:V.poly,nb:[]}))});function P(V,I,N,Y,ie,ae){for(let be=0;be<u.length;be++){if(!f[be]||m[be]!==y)continue;const Ye=u[be],Mt=Ye.poly.length;for(let Ae=0;Ae<Mt;Ae++)if(!h(be,Ae)&&!(be===V&&(I<=N?Ae>=I&&Ae<=N:Ae>=I||Ae<=N))&&N3(Ye.poly[Ae],Ye.poly[(Ae+1)%Mt],Y,ie,ae))return!1}return!0}function T(V,I,N,Y){return[N+s,(N+Y)/2,Y-s].every(ie=>T0(V,I,ie)&&Y$(V,I,ie)>=s)}const B=[];u.forEach((V,I)=>{if(!f[I])return;const N=L[I];E[N].nb=V.nb.map((Y,ie)=>h(I,ie)?L[Y]:(Y>=0&&f[Y]&&Y>I&&B.push({base:[V.poly[ie],V.poly[(ie+1)%V.poly.length]],cases:[N,L[Y]]}),-1))});const F=[],R=u[v],q=R.poly[M],$=R.poly[(M+1)%R.poly.length];u.forEach((V,I)=>{f[I]&&V.poly.forEach((N,Y)=>{!p(I,Y)||I===v&&Y===M||F.push({a:N,b:V.poly[(Y+1)%V.poly.length],i:L[I],pris:!1})})});const G=(V,I)=>Math.abs(V[0]-I[0])<.01&&Math.abs(V[1]-I[1])<.01,_=[q,$];let W=$,H=[$[0]-q[0],$[1]-q[1]];for(let V=0;V<=F.length&&!G(W,q);V++){let I=null,N=1/0;for(const Y of F){if(Y.pris||!G(Y.a,W))continue;const ie=[Y.b[0]-Y.a[0],Y.b[1]-Y.a[1]],ae=Math.atan2(H[0]*ie[1]-H[1]*ie[0],H[0]*ie[0]+H[1]*ie[1]);ae<N&&(N=ae,I=Y)}if(!I)return null;I.pris=!0,_.push(I.b),W=I.b,H=[I.b[0]-I.a[0],I.b[1]-I.a[1]]}if(!G(W,q))return null;_[_.length-1]=q;for(const V of F)V.pris||B.push({base:[V.a,V.b],cases:[V.i,V.i]});const{haut:K,bas:se}=fg(_,A),me=[K,se].map(V=>{const[I,N,Y]=V,ie=Math.hypot(N[0]-I[0],N[1]-I[1])<Jt.recolle,[ae,be]=ie?[N,Y]:[I,N];return be&&be[0]-ae[0]<-.5*Math.abs(be[1]-ae[1])?null:ae});if(!me[0]||!me[1]||(A=[me[0],me[1]],!T(R.poly,C,A[0][1],A[1][1])))return null;{const V=Math.min(A[0][0],A[1][0])-.5,I=A[0][1]-bd,N=A[1][1]+bd;for(let Y=1;Y<_.length;Y++)if(N3(_[Y-1],_[Y],V,I,N))return null}return{cases:E,cote:n,entree:L[v],contour:X$(_,r),bouche:A,xEntree:C,fixes:B,grille:null,creusage:{suite:Jt.suite,porte:Jt.porte}}}function H$(e,t,n,o,r,s){const i=n,a=dC(n);if(a<r+2)return null;const c=fC(n,o),u=Math.min(t*Bi.hauteur/2,e*Bi.largeur/2),f=Math.max(2,Math.floor(u/i-Bi.coeur)),d=$=>(Bi.coeur+$-1)*i,h=[1,Bi.premier];for(let $=2;$<=f;$++){const G=h[$-1],_=2*Math.PI*(d($)+i/2)/G,W=2*d($)*Math.sin(Math.PI/(2*G));h.push(_>Bi.dedouble*i&&W>=c?G*2:G)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,G)=>{const _=h[$];return p[$]+(G%_+_)%_},y=$=>m/h[$],v=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=$=>w+($%m+m)%m*b,C=($,G)=>{const _=A(G);return[v+$*Math.cos(_),M+$*Math.sin(_)]},S=($,G)=>[v+$*Math.cos(G),M+$*Math.sin(G)],L=($,G,_)=>{const W=Math.max(2,Math.ceil((_-G)*b*$/4)),H=A(G),K=[C($,G)];for(let se=1;se<W;se++)K.push(S($,H+(_-G)*b*se/W));return K.push(C($,_)),K},E=d(f+1),P=Math.asin(a/E),T=S(E,Math.PI-P),B=S(E,Math.PI+P),F=()=>{const $=Math.max(1,Math.ceil((b/2-P)*E/4)),G=A(0),_=A(1),W=[C(E,0)];for(let H=1;H<$;H++)W.push(S(E,G+(Math.PI-P-G)*H/$));W.push(T,B);for(let H=1;H<$;H++)W.push(S(E,Math.PI+P+(_-Math.PI-P)*H/$));return W.push(C(E,1)),W},R=[];{const $=d(1),G=y(1),_=Array.from({length:Bi.premier},(W,H)=>L($,H*G,(H+1)*G));R.push({x:v,y:M,poly:_.map(W=>W[0]),nb:_.map((W,H)=>g(1,H)),arcs:_,fin:_.flatMap(W=>W.slice(0,-1))})}for(let $=1;$<=f;$++){const G=h[$],_=y($),W=d($),H=d($+1);for(let K=0;K<G;K++){const se=K*_,me=se+_,V=[],I=[],N=[];if($===f){const Ye=$===f&&K===0?F():L(H,se,me);V.push(Ye[0]),I.push(-1),N.push(Ye)}else{const Ye=h[$+1]/G,Mt=y($+1);for(let Ae=0;Ae<Ye;Ae++){const nt=L(H,se+Ae*Mt,se+(Ae+1)*Mt);V.push(nt[0]),I.push(g($+1,K*Ye+Ae)),N.push(nt)}}V.push(C(H,me)),I.push(g($,K+1)),N.push(null),V.push(C(W,me)),I.push($===1?0:g($-1,Math.floor(K*h[$-1]/G))),N.push(L(W,se,me).reverse()),V.push(C(W,se)),I.push(g($,K-1)),N.push(null);const Y=[];V.forEach((Ye,Mt)=>{const Ae=N[Mt];Ae?Y.push(...Ae.slice(0,-1)):Y.push(Ye)});const ie=A(se)+_*b/2,[ae,be]=S((W+H)/2,ie);R.push({x:ae,y:be,poly:V,nb:I,arcs:N,fin:Y})}}const q=[];for(let $=0;$<m;$++){const G=R[g(f,$)].arcs?.[0];q.push({base:G,graine:s(),chute:s(),rebours:!1})}return{cases:R,cote:n,entree:g(f,0),contour:q,bouche:[B,T],xEntree:Math.max(B[0],T[0])+a+1,fixes:[],grille:null}}function Y$(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=Df(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function X$(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function K$(){const e=I$();if(e)return e;const t=l.width,n=l.height,o=We.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ne,xD:t+Ne}}let Jh=0;const hg=(e,t,n)=>e+(t-e)*n,Z$=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},xt=(e,t)=>e+Math.random()*(t-e),he=(e,t)=>e.pts[t],ul=e=>e.cote==="bleue"?-1:1;function eI(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function tI(e){let t=fl(e);const n=fx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=dx(t,n),o++;return Math.max(1,o)}function cx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Ne;const t=l.dlLab,n=l.width+Ne;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function ka(e,t,n){if(t<e.arc){const o=-Math.PI/2+ul(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Lc(e,t,n){const o=he(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function nI(e,t){return Z$(e.necrose,e.cede,t)}function hC(e,t,n){return t>=ke.jonction||n>=e.cede?0:nI(e,n)*(1-t/ke.jonction*.6)}function oI(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=l.dlFilD,u=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-ke.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=ka(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(xt(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(he(f,g-1).coupe=0),p=g-1}}return f}function rI(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=tI(e),l.dlRetrait={bleue:!1,rouge:!1},Jh=l.dlS,ne())return;const t=K$();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(oI(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function sI(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function kp(e){l.dlGrains.length<ke.grains&&l.dlGrains.push(e)}function j3(e,t,n){kp({k:"fibre",cote:e.cote,x:t-ul(e),y:n,vx:-ul(e)*xt(15,65)/60,vy:xt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function pC(e,t,n,o,r){const s=Math.round(xt(30,42));kp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:xt(.6,1.3)})}function pg(e,t,n,o){kp({k:"cendre",cote:e.cote,x:t,y:n,vx:xt(o?-30:-18,o?30:18)/60,vy:(xt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:xt(.45,1)})}function iI(e,t,n,o){const r=Math.round(xt(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;kp({k:"cendre",cote:e.cote,x:t,y:n,vx:xt(-6,6)/60,vy:(xt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:xt(.5,1.1),tient:r,suit:o})}function mg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)mC(e,r,s,t);e.cote==="rouge"&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=he(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=he(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?ul(e):-ul(e);s.px=s.x-a*ke.fouet*i*n}}function mC(e,t,n,o){if(he(e,t).chute===1/0){for(let r=t;r<=n;r++)he(e,r).chute=o;for(let r=t;r<n;r++)he(e,r).mort=o+xt(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,o))}}function aI(e,t,n){const o=l.height,r=l.dlS,s=cx(e),i=t.xPente-Ff(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:hg(Bf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:hg(Rf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=he(e,h).s&&mC(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=he(e,e.iM).s,mg(e,n))}function cI(e,t){for(let s=0;s<=e.fin;s++)he(e,s).chute=Math.min(he(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(xt(3,e.fin-3));he(e,i).coupe=Math.min(he(e,i).coupe,t+Math.round(xt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;he(e,s).mort=t+hg(ke.defaitMin,ke.defaitMax,z(i,0,1))*xt(.85,1)}}function lI(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Ne,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Ff(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Bf,Rf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function uI(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function fI(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Jh-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Ne;for(let f=3;c&&f<=e.fin;f++){const d=he(e,f);if(d.x<u&&T0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of lI(t,c))for(let p=3;p<=e.fin;p++){const m=he(e,p),g=n[p];if(uI([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){he(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)he(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=he(e,f),h=he(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,v=d.y+(h.y-d.y)*g;p?iI(e,y+xt(-1.2,1.2),v+xt(-1.2,1.2),a):pg(e,y,v,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=he(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=xt(10,50)/60;pC(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function dI(e,t,n){const o=e.pts.length-1,r=ul(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(Lc(e,d,t))continue;const h=he(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,C]=h.ph;g+=ke.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=ke.tordY*Math.sin(9.1*u+C)}const v=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*v,b=(h.y-h.py)*v;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=he(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=he(e,h);if(p.coupe<=t)continue;const m=he(e,h+1),g=c*(1+.9*hC(e,h,t)),y=m.x-p.x,v=m.y-p.y,M=Math.hypot(y,v)||1e-6,b=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*b,m.y-=v*b):(p.x+=y*b/2,p.y+=v*b/2,m.x-=y*b/2,m.y-=v*b/2)}for(let h=1;h<=o;h++){const p=he(e,h);Lc(e,h,t)?[p.x,p.y]=ka(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Lc(e,f,t)||he(e,f-1).coupe<=t||he(e,f).coupe<=t)continue;const d=he(e,f-1),h=he(e,f),p=he(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=he(e,f);Lc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=he(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function hI(e,t,n){const o=cx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*eI(t/Math.max(1,ke.decolle*l.dlFilD)),e.sHaut>=e.long&&mg(e,t)):n?aI(e,n,t):mg(e,t),e.lache<0)){const[s,i]=ka(e,e.sHaut,o);if(e.sHaut>0&&j3(e,s,i),e.sBas<e.long){const[a,c]=ka(e,e.sBas,o);j3(e,a,c)}}t>=e.cede&&he(e,0).chute===1/0&&cI(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(dI(e,t,o),e.cote==="rouge"&&n&&fI(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=he(e,Math.floor(Math.random()*ke.jonction));pC(e,s.x,s.y,xt(-18,18)/60,xt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=he(e,s);if(t<i.chute||i.coupe<=t)continue;const a=he(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&pg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)pg(e,c,u,!0)}}function pI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=he(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function mI(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)hI(r,e,t);l.dlFils=l.dlFils.filter(r=>!pI(r,e));const n=l.dlS-Jh;Jh=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Lp=6,gC=Math.PI/6,G3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Jd(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function z3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function V3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function yC(e,t,n,o,r){const s=z3(e,t,n),i=z3(e,t,o),a=V3(e,t,n),c=V3(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),v=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=v;b++){const w=b/v,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function lx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const gI=Math.PI/9;function Wh(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=lx(e[a-n],e[a],e[a+n]),s>gI))break}return r}function J3(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=lx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Jd(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(Wh(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(Wh(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),v=Math.min(t,g,y);for(;f<e.length&&a[f]<m-v;)u.push(e[f++]);for(u.push(...yC(e,a,m-v,m+v,e[h]));f<e.length&&a[f]<=m+v;)f++});f<e.length;)u.push(e[f++]);return u}function W3(e,t,n=Lp){const o=Jd(e),r=Jd(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,Wh(a,c,-1,u),Wh(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=Jd(a),h=yC(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,v)=>o[v]<s-f),g=t.filter((y,v)=>r[v]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const H3=()=>!1;function yI(e,t=Lp,n=!1,o=gC,r=H3,s=H3){const i=[];for(const a of e){const c=i[i.length-1];(!c||!G3(c,a))&&i.push(a)}if(n){for(;i.length>2&&G3(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,v]=i[(p+1)%i.length],M=Math.hypot(y-m,v-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return J3([d,...h,d],t,o,r,s)}return i.length<3?i:J3(i,t,o,r,s)}const bI=.12,Y3=.14;function X3(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function bC(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function xI(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function vI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=xI(bC(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-Y3,Math.min(Y3,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*bI}}}const Ne=.75,Jo=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function La(){return te.boule+.75}function MI(e){return Math.max(0,(e-2*La()-1)/2)}function wI(e,t,n){let o=Math.max(5,Math.floor(t*te.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*te.largeur,r*te.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-te.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ne,xPente:Math.min(u-n,Math.max(n,e*te.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function K3(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=Wu(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-te.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ne,xPente:Math.min(f-n.cote,Math.max(n.cote,e*te.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const AI=["rectangle","grille","voronoi","rond"];function CI(e,t=Be){const n=AI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*kI(e,t,n,o,r){if(o==="rond"){const i=H$(e,t,n,La(),Ee,r);if(i)return{plan:K3(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=W$(e,t,n,o,r,La(),Ee);if(a)return{plan:K3(e,t,a),forme:a};yield}const s=wI(e,t,n);return{plan:s,forme:U$(s)}}let xC=null;function bre(e){xC=e}function Bf(e,t,n){return n>=e.xBouche?null:vC(e,n,t/2-e.demi,e.milieu-e.g)}function Rf(e,t,n){return n>=e.xBouche?null:vC(e,n,t/2+e.demi,e.milieu+e.g)}function Ff(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function vC(e,t,n,o){const r=Ff(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const jc=e=>1<<e;function ux(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function Z3(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of ux(e,s))e.ouvert[s]&jc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Sa(e,t){const n=e.cases[t];return[n.x,n.y]}function LI(e,t){return ux(e,t).filter(([,n])=>e.ouvert[t]&jc(n)).length}function SI(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),E=f[L],P=ux(e,E).filter(([F])=>!u[F]);if(!P.length){f.splice(L,1);continue}const[T,B]=P[Math.floor(t()*P.length)];c[E]=c[E]|jc(B),c[T]=c[T]|jc(s[T].nb.indexOf(E)),u[T]=1,f.push(T)}const d=Z3({cases:s,ouvert:c},i),h=Array.from({length:a},(L,E)=>E).filter(L=>L!==i&&LI({cases:s,ouvert:c},L)===1).sort((L,E)=>d[E]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=Z3({cases:s,ouvert:c},p),g=dg(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,v,M,b]=Wu(g),w={x0:y,y0:v,x1:M,y1:b},A=fg(g,e.bouche);let C=e.cote;s.forEach((L,E)=>{L.poly.forEach((P,T)=>{if(!(c[E]&jc(T)))return;const B=L.poly[(T+1)%L.poly.length];C=Math.min(C,Math.hypot(B[0]-P[0],B[1]-P[1]))})});const S={cases:s,cote:e.cote,ploie:MI(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:Um(s.map(L=>Wu(L.fin??L.poly)),w,e.cote,0),seauxMurs:Um([],w,e.cote,0),grille:e.grille,joints:[]};return S.murs=DI(S,e.fixes,t),S.joints=EI(S.murs,g),e.grille||(S.contour=TI(e.contour,S.joints),S.enroule=fg(dg(S.contour.map(L=>L.base),S.contour.map(L=>L.rebours)),e.bouche)),S.seauxMurs=Um(S.murs.map(L=>Wu(L.base)),w,e.cote,2*La()+S.ploie),S}function EI(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=Df(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function PI(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function MC(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function TI(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function DI(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Sa(e,e.entree),[d,h]=Sa(e,e.sortie),p=[],m=(g,y,v)=>{const[M,b]=v[0],[w,A]=v[v.length-1],S=Math.hypot(M-u,b-f)<=Math.hypot(w-u,A-f)?v:[...v].reverse(),[L,E]=S[0],[P,T]=S[S.length-1];p.push({base:S,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,E-h)<=Math.hypot(P-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((v,M)=>{if(v<=y||r[y]&jc(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,v,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,v]}of t)m(y,v,[...g]);return p}function Ea(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,v=(a+u)/2,M=Math.sin(.018*y+.011*v+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=E=>{const P=Math.pow(Math.sin(Math.PI*E),1.3),T=Math.sin(Math.PI*E+o*.03+t*6);return r*n*P*(.8*b+.2*T)},A=[];if(e.length===2){for(let E=0;E<=s;E++){const P=E/s,T=w(P);A.push([i+f*P+p*T,a+d*P+m*T])}return A}const C=[0];for(let E=1;E<e.length;E++){const[P,T]=e[E-1],[B,F]=e[E];C.push(C[E-1]+Math.hypot(B-P,F-T))}const S=C[C.length-1];let L=1;for(let E=0;E<=s;E++){const P=E/s,T=P*S;for(;L<e.length-1&&C[L]<T;)L++;const[B,F]=e[L-1],[R,q]=e[L],$=Math.hypot(R-B,q-F)||1,G=E===s?1:(T-C[L-1])/$,_=w(P);A.push([B+(R-B)*G-(q-F)/$*_,F+(q-F)*G+(R-B)/$*_])}return A}function $f(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-te.mouDebut)/(1-te.mouDebut),0,1),1.2)}function wC(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const v=Math.hypot(i,a)||1;g=-a/v,y=i/v}return e.x=f+g*t,e.y=d+y*t,[g,y]}function e5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=wC(e,t,s,i,a,c);u&&o(u)}}function AC(e){return Math.ceil(Cp(e)/4)}function BI(e,t,n,o,r){const s=La(),i=e.ploie,a=uC(e.seauxMurs,t.x,t.y);for(const c of e.contour)e5(t,s,Ea(c.base,c.graine,n,o,i,AC(c.base)),r);for(const c of a){const u=e.murs[c];e5(t,s,Ea(u.base,u.graine,n,o,i),r)}RI(e,t,s)}function RI(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Df(h,p,m,g,t.x,t.y),v=Math.hypot(t.x-y[0],t.y-y[1]);if(v<i){i=v,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=T0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function FI(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*te.elan)*(1-te.frottement),i.vy=(i.vy+o*te.elan)*(1-te.frottement);const a=Math.hypot(i.vx,i.vy);a>te.vMax&&(i.vx*=te.vMax/a,i.vy*=te.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,BI(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+te.rebond)*d*u,i.vy-=(1+te.rebond)*d*f)});return i}function aa(e){return e.cote*.42}function $I(e,t,n){const[o,r]=Sa(e,e.sortie);return Math.hypot(t-o,n-r)<aa(e)}function Hh(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Ea(u.base,u.graine,t,n,o,AC(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(MC(e,g[0],g[1])||lx(p[p.length-2],g,m[1])<=gC)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=W3(s[f],s[u]);continue}const[y,v]=W3(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(v,h.rebours)}return s}function CC(e,t,n){return dg(Hh(e,t,n),e.contour.map(o=>o.rebours))}function kC(e,t,n){const o=te.sortie,r=aa(e);if(n<o.effaceFin){const[a,c]=Sa(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Jo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Sp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return II(h)}function II(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function qI(e,t,n){return t+n>=e.xGoulot}function _I(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Jo(Math.min(1,e/te.paniqueMonte))}return 0}function OI(e){return e.xEntree-La()+.5}function LC(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Bf(e,t,f+m),y=Rf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function fx(e,t){const n=e/(te.arriveeMax-te.freinage/2);return Math.max(.5,t,n)}function dx(e,t){const n=Math.max(.5,t),o=n*te.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function If(e){const t=1-l.dlS/fl(e);return z((t-.45)/.5,0,1)}function SC(e,t){return Jo((e-.1-.6*t)/.3)}function UI(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,fn=null,za(),vp()}let fn=null;function QI(){const e=l.width,t=l.height;if(fn&&(fn.W!==e||fn.H!==t)&&(fn=null),!fn){const n=Ah("formeDedale"),o=xC??CI(l.dlForme,n),r=Ah("dedale");fn={W:e,H:t,forme:o,rng:r,essais:kI(e,t,EC(te.cases),o,r),trace:null}}if(!fn.trace){const n=fn.essais.next();return n.done&&(fn.trace=n.value),!1}return!0}function EC(e){return e[Math.min(l.dlCompte,e.length-1)]}function NI(){const e=QI(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<te.blanc||!e||!fn?.trace)return;const{plan:o,forme:r}=fn.trace;l.dlForme=fn.forme,l.dlPlan=o,l.dlLab=SI(r,fn.rng),fn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=fl(o),l.dlXG=-Ne,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(EC(te.chrono)*60),l.dlChrono=l.dlChronoMax,rI(o)}function fl(e){return l.width+Ne-e.xPente+Ff(e)+10}function qf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,sI(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Mf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=e6,l.invulnTimer=90)}function jI(e){(l.dlBoule>0||GI(l.dlS,fx(fl(e),l.currentSpeed))<=te.mue+te.roulade||qI(e,l.birdX-l.dlS,Ee))&&PC()}function GI(e,t){let n=0;for(;e>0&&n<1e4;)e=dx(e,t),n++;return n}function PC(){const e=l.dlBoule+1/te.mue;l.dlBoule=e>1-1e-9?1:e}function zI(){return Ee+(La()-Ee)*l.dlBoule}function VI(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Bf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Rf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function JI(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*te.elan)*(1-te.frottement),c.vy=(c.vy+i*te.elan)*(1-te.frottement);const u=Math.hypot(c.vx,c.vy);u>te.vMax&&(c.vx*=te.vMax/u,c.vy*=te.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+te.rebond)*p*d,c.vy-=(1+te.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[v,M,b,w]of VI(e,t,n,o,c.x,a)){const A=wC(c,a,v,M,b,w);A&&f(A)}const[h,p]=LC(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function WI(e,t,n,o){const r=l.birdX,s=l.birdY;jI(e);const i=zI();if(l.dlBoule>0){const a=o>1?1/o:1,c=JI(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Sp(l.dlRot,c.x-r,c.y-s,te.boule);return}if(o>.001){const a=Zs*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=LC(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function HI(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!qb(l)&&(l.dlTimer--,l.dlTimer<=0&&UI());return}if(l.dlPeurT++,l.dlPhase==="calme"){NI();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){qf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=dx(l.dlS,fx(fl(o),l.currentSpeed));const i=1-l.dlS/fl(o);l.dlXG=-Ne+(OI(o)+Ne)*i,WI(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/te.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){PC(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=FI(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,$f(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Sp(l.dlRot,u.x-a,u.y-c,te.boule),$I(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*te.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Sa(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Jo((s/te.porte-.05)/.4),s>=te.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,ZI(r));return}if(l.dlPhase==="teleporte"){eq(r,s);return}YI(s)}function YI(e){const t=rr;if(e===t.detache&&(Wb()||(l.lives--,l.lives>0&&l.coups++),KB(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){hx(e),e>=t.finPartie&&(l.lives=0,rs(),qf(!1),Ei.onDeath());return}e>=t.detache&&!ne()&&l.porteur?XI(e):KI(e)}function XI(e){const t=rr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)i8(n,o,r);if(e<t.accroche){hx(e);return}const[s,i]=WB(n,o,r);e>t.accroche&&(l.dlRot=Sp(l.dlRot,s-l.birdX,i-l.birdY,te.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+te.boule*3?0:1,e>=Ns.mue&&(l.dlBoule=Math.max(0,1-(e-Ns.mue)/t.formation)),e>=Ns.mueFin&&(l.lookX=0,l.lookY=-1),e>=Ns.vol&&qf(!0)}function KI(e){const t=rr.repli;if(e<t.remonte){hx(e);return}l.dlEchelle=1,dp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&qf(!0)}function hx(e){e<=te.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+te.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function ZI(e){const t=$f(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...Hh(e,t,n).map((r,s)=>X3(r,e.contour[s].chute)),...e.murs.map(r=>X3(Ea(r.base,r.graine,t,n,o,10),r.graine))]}function eq(e,t){const n=te.sortie,o=kC(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ne+.5}:null;for(const a of l.dlDebris)vI(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=aa(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Sp(l.dlRot,c-l.birdX,0,te.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&qf(!0)}const Ep=-1,TC=-2,t5=new WeakMap;function mi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function tq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const xd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function nq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=Df(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function oq(e,t){const n=t[0],o=t[t.length-1],r=tq(t);for(const a of uC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(xd(u,n)&&xd(f,o)||xd(u,o)&&xd(f,n))return a}let s=TC,i=.05;return e.contour.forEach((a,c)=>{const u=nq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function rq(e,t){const n=Cp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function DC(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=mi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function BC(e,t,n,o){const r=DC(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function RC(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function FC(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function n5(e,t,n){const o=mi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const sq=.7;function o5(e,t,n){const o=mi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>sq*Math.abs(i-r)}function _f(e){const t=t5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Cp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let v=0;v<d;v++)h[v]=o[f]&1<<v?Ep:oq(e,mi(u,v));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([v,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=v*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=Wu(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,v=u.rebours?p-g:g-p;Math.abs(v)<=Math.abs(y)?y>0&&a.couches.push(d):v>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=BC(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:rq(mi(u,h[1].k),1.5),yc:h[1].y})}),t5.set(e,a),a}function Of(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-te.effondre):0}function r5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return If(e)>0;case"jeu":case"porte":return!0;case"effondre":return Of()===0;default:return!1}}function Pp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Jo(If(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Jo(Of()/(gn.retombee*60));default:return 0}}function iq(){const e=l.dlLab,t=Pp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=_f(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||T0(u,f-n,d)||T0(u,f-n,d-h))}}const vd=0,gg=1,Cu=2,Gc=3,er=gn.gouttes*2,aq=169,s5=1.2,cq=.035;function $C(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const IC=(()=>{const e=$C(53);return Array.from({length:er},()=>({l:4+e()*5,v:e()}))})();function lq(){return{lab:null,alea:$C(4321),x:new Float32Array(er),y:new Float32Array(er),al:new Float32Array(er),mode:new Uint8Array(er).fill(Gc),dir:new Int8Array(er),cible:new Float32Array(er),ici:new Int16Array(er),bord:new Int16Array(er)}}function qC(e){return Math.min(er,Math.round(gn.gouttes*e.cases.length/aq))}function _C(e,t,n,o){return Ea(e.base,e.graine,t,n,o,e.n)}function OC(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=_C(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,v=Math.min(g-1,Math.floor(y)),M=h[v][1],b=h[v+1][1];return M+(b-M)*(y-v)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,v]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=v+(b-v)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:RC(h,t)}function UC(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(n5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Ep)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return n5(f,p,d)?{i:u,k:p,passe:!0}:null}function uq(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(o5(e.cases[n],o,g))return null;let y={i:n,k:o},v=0;for(let M=0;M<s;M++){const b=UC(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(o5(w,b.k,g))return null;b.passe&&v++;const A=t.bords[b.i]?.[b.k];if(A===Ep)return{d:v,ligne:mi(w,b.k)};if(A===TC)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=fq(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const i5=1.5;function fq(e,t){const[n,o]=FC(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-i5){a=d;continue}a=f===h?u:u+(d-u)*(i-i5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function a5(e){e.lab=null,e.mode.fill(Gc),e.al.fill(0)}function dq(e){const t=l.dlLab;if(!t){e.lab&&a5(e);return}e.lab!==t&&(a5(e),e.lab=t);const n=Pp(),o=Of()>0,r=_f(t),{cases:s}=t,i=qC(t),a=$f(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>OC(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+IC[p].v*.8)*gn.chute;if(m===Gc){if(n<=0||o||e.alea()>cq)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),C=b+A+e.alea()*(w-2*A),S=DC(s[M],C)[0];if(!S)continue;const L=r.bords[M]?.[S.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(L>=0?h(L,C,S.y):S.y)+2,e.mode[p]=vd,e.al[p]=0;continue}const v=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Gc:vd;continue}if(m===vd){const M=e.x[p];let b=e.y[p]+y;const w=BC(s[v],M,e.y[p],f)?.[1];if(!w)e.mode[p]=Cu;else{const A=r.bords[v]?.[w.k];if(A>=0){const C=h(A,M,w.y)-s5;if(b>=C){b=C;const S=uq(t,r,v,w.k,e.alea);S?(e.mode[p]=gg,e.dir[p]=S.dir,e.cible[p]=S.x,e.bord[p]=w.k):e.mode[p]=Cu}}else b>=w.y&&(A===Ep?e.ici[p]=s[v].nb[w.k]:e.mode[p]=Cu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===gg){const M=e.dir[p],b=e.x[p]+M*gn.glisse;let w=v,A=e.bord[p],C=!1;for(let S=0;S<32;S++){const[L,E]=FC(mi(s[w],A));if(M<0?b>=L:b<E)break;const P=UC(t,r,w,A,M);if(!P){C=!0;break}w=P.i,A=P.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,C)e.mode[p]=Cu;else{const S=r.bords[w]?.[A];S>=0&&(e.y[p]=h(S,b,RC(mi(s[w],A),b))-s5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=vd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Gc)}}}function hq(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?If(e):1,s:t?l.dlS:0,tau:Of(),mol:$f(),q:l.dlJeuT,reduit:ne()}}const c5=14;function pq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Cp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function mq(e,t){const n=_f(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:SC(t.f,a.rang);d>.001&&i.push(pq(a.base,d));continue}const c=_C(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=c5*(1-Math.exp(-u/c5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const QC=5;function gq(e,t,n,o){const r=_f(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:OC(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+gn.respire*.35*Math.sin(n*.021+i*1.7),p=gn.brumeHaut*e.cote*h*(1-o/QC),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function yq(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[CC(e,t.mol,t.q)]}const xn=16,Qm=8,Nm=4;let Br=null;function bq(e,t){if(!Br){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Br={c:n,x:o}}return(Br.c.width!==e||Br.c.height!==t)&&(Br.c.width=e,Br.c.height=t),Br.x}function au(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function xq(e,t){const n=l.dlLab,o=l.dlPlan,r=Pp();if(!n||!o||r<=.001)return;const s=_f(n),i=hq(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?CC(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const F of y?[y]:yq(n,i))au(e,[F],m,g),e.fill();e.globalAlpha=1;const v=c>0?Jo(c/(gn.retombee*60)):0,M=u?1:1+(gn.resserre-1)*(1-r),b=gn.portee*n.cote*(a?M:1)*(1+1.2*v),w=a?.35+.65*r:1-v,A=2/gn.flou,C=Math.ceil((h+2*xn)*A),S=Math.ceil((p+2*xn)*A),L=bq(C,S);if(!L||!Br)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,C,S),L.setTransform(A,0,0,A,(xn-f)*A,(xn-d)*A);const E=s.droit||c>0?null:y??n.tour;E&&(L.save(),au(L,[E]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:P,debout:T}=mq(n,i);for(let F=0;F<Qm;F++){const R=(F+1)*b/Qm;L.globalAlpha=.04+.42*(1-F/Qm),L.lineWidth=R,au(L,P,0,R/2),L.stroke()}for(let F=0;F<Nm;F++){const R=(F+1)*b*.5/Nm;L.globalAlpha=(.06+.5*(1-F/Nm))*gn.debout,L.lineWidth=R,au(L,T,-R/2,0),L.stroke()}for(let F=0;F<QC;F++)L.globalAlpha=gn.brume*.24*(a?r:1),au(L,gq(n,i,t.image,F)),L.fill();E&&L.restore();const B=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((F,R)=>B.addColorStop(R/Math.max(1,t.teintes.length-1),F)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=B,L.fillRect(f-xn,d-xn,h+2*xn,p+2*xn),e.globalAlpha=w,e.drawImage(Br.c,0,0,(h+2*xn)*A,(p+2*xn)*A,m+f-xn+i.s,g+d-xn,h+2*xn,p+2*xn),e.globalAlpha=1}function vq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Of()>0?1:Pp();if(a<=0)return;const c=qC(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Gc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,v=IC[p].l;e.moveTo(g,y),t.mode[p]===gg?e.lineTo(g-t.dir[p]*v*.8,y):t.mode[p]===Cu?e.lineTo(g+.5,y):e.lineTo(g,y-v),h=!1}h||(e.strokeStyle=r(gn.encreGouttes*a*d/f),e.stroke())}}const jm=2026,Mq=7e3,wq=2200,Md=1500,l5=10,zc=.4,Aq=2,Cq=8e6;function kq(e,t,n){return n*zc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function Lq(e,t,n){const o=e*2*t*(1+2*zc),r=Math.min(Aq,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(Cq/o)):r}function*Sq(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*zc),i=Lq(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Jr(jm),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=mt.fond,c.fillRect(0,0,r,s);const d=(v,M,b,w,A)=>{for(const C of[0,-s,s])if(!(C&&(M+C+b<=0||M+C-b>=s)))for(const S of[-r,0,r]){const L=c.createRadialGradient(v+S,M+C,0,v+S,M+C,b);L.addColorStop(0,`rgba(${w},${A})`),L.addColorStop(1,`rgba(${w},0)`),c.fillStyle=L,c.fillRect(v+S-b,M+C-b,2*b,2*b)}},h=v=>kq(v,r,n);for(let v=0;v<6;v++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?mt.nebuleuses[0]:mt.nebuleuses[1],.12);yield;for(let v=0;v<90;v++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?mt.lueurs[0]:mt.lueurs[1],.07),v%l5===l5-1&&(yield)}for(let v=0;v<Mq;v++){const M=u()*r,b=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?mt.etoiles[0]:mt.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,b,u()<.94?.8:1.5,u()<.94?.8:1.5),v%Md===Md-1&&(yield)}for(let v=0;v<40;v++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,mt.poussiere,.5)}yield;for(let v=0;v<wq;v++){c.fillStyle=`rgba(${mt.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),v%Md===Md-1&&(yield)}const p=r*.3,m=n*zc+n*.22,g=n*.07;Eq(c,r,s,{x:p,y:m,r:g},Jr(jm+1)),yield,Pq(c,p,m,g,i,Jr(jm+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*zc,densite:i}:null}function Eq(e,t,n,o,r){const s=mt.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?mt.etoiles[0]:mt.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,v]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-v*h,m+y*h,c+v*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-v*h),e.lineTo(m+y*h,c+v*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function Pq(e,t,n,o,r,s){const i=mt.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=mt.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=mt.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,C]of i.mers){const S=h.createRadialGradient(w*o,A*o,0,w*o,A*o,C*o);S.addColorStop(0,`rgba(${i.mer},0.55)`),S.addColorStop(.6,`rgba(${i.mer},0.4)`),S.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=S,h.fillRect((w-C)*o,(A-C)*o,2*C*o,2*C*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,C=Math.sqrt(s())*.9,S=Math.cos(A)*C*o,L=Math.sin(A)*C*o,E=o*(.035+s()*s()*.11);h.beginPath(),h.arc(S,L,E,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,E*.35),h.beginPath(),h.arc(S,L,E*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(S,L,E*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const v=document.createElement("canvas");v.width=f,v.height=f;const M=v.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const b=10;M.fillStyle="#000",M.globalAlpha=1/b;for(let w=0;w<b;w++){const A=i.terminateur+i.flou*(w/(b-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(v,0,0),y(1)}const Rr=mt.filantes;function Tq(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Rr.periode),r=Math.max(0,Rr.periode-Rr.duree),s=o*Rr.periode+Ze(8,o,0,0)*r,i=(e-s)/Rr.duree;if(i<0||i>1)return null;const a=Ze(8,o,1,0)<.5?-1:1,c=.25+Ze(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Rr.course*t,h=a>0?t*(.08+Ze(8,o,3,0)*.55):t*(.37+Ze(8,o,3,0)*.55),p=n*(.06+Ze(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,v=Rr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*v,qy:y-f*v,eclat:Math.sin(Math.PI*i)}}function Dq(e,t,n,o,r,s){const i=Tq(t,r,s);if(!i||i.eclat<=.01)return;const a=mt.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Rr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Rr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const yg=375,Bq=(e,t,n)=>e+(t-e)*n,Rq=(e,t)=>(e%t+t)%t,Yh=4;function NC(){return{debut:je,fin:hr()}}const Fq=Array.from({length:Yh},NC);function px(e){return Fq[e]??NC()}function $q(e,t){const{debut:n,fin:o}=px(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function Iq(e,t){return t>=px(e).fin}function jC(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function qq(e,t,n,o,r){return r.vit[e]*(n.d0+jC(o,t))/n.s0}function _q(e,t,n){const o=e.cretes[t],r=Rq(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return Bq(o[s],o[s+1],r-s)}function Oq(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Gl(e){const t=e.y+e.h*O.horizon,n=e.y+e.h*O.bas,o=O.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-O.boule),zb:o}}function cu(e,t){const n=(t-e.za)/O.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Uq(e,t){const n=O.longueur,o=Math.floor((e+O.proche)/n-1)+1,r=Math.ceil((e+O.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+O.profondeur,d=L6({avance:e}),h=I2(u,d),p=Ph(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-O.entree,y=b=>dr.courbe*(I2(u,g(b))-h),v=b=>dr.courbe*(Ph(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-v(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+v(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-v(b)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(O.proche,f),h=Math.min(O.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/O.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function Qq(e,t){const n=L6(e),o=-(I2(e.table,n)/(Math.PI/2)*t.w*dr.glisse),r=Ph(e.table,n)/(Math.PI/4)*t.h*dr.leve*dr.glisse,s=zc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Tp(e){return e.sortie<0?0:Math.min(1,e.sortie*Q/xe.blanc)}function GC(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*Q:0,r=T6(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*O.boule/t.zb}}function Nq(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*Q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Ie=(e,t)=>`rgba(${e.join(",")},${t})`,u5=4,f5=.03,lu=3,jq=.012,ku=(e,t)=>(e%t+t)%t,ss=10.5,mx=1.6,zC=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],gx=zC(J),ji=zC(Ue),Gq=gx.map((e,t)=>Math.round(e+(ji[t]-e)*.42)),zq=gx.map((e,t)=>Math.round(e+(ji[t]-e)*.21));function VC(e,t,n,o,r){const s=ne(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Gt.ecrase,1+Gt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Ie(Gq,.85*Gt.volume)),u.addColorStop(.45,Ie(zq,.5*Gt.volume)),u.addColorStop(1,Ie(gx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const v=y?KT(r.balle,r.w,Q*Gt.flou*y):r.balle,M=Gt.couture.force*(y?.4:1)/(f>1?1.25:1);eD(v,o).forEach((b,w)=>{if(b.length){e.lineWidth=Gt.couture.large*o*[.55,.8,1][w],e.strokeStyle=Ie(ji,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Ie(O.sombre,0)),u.addColorStop(1,Ie(O.sombre,.85*Gt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,Ie(O.lumiere,.55*Gt.verre)),u.addColorStop(1,Ie(O.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Ie(ji,.35*Gt.reflet)),u.addColorStop(1,Ie(ji,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Ie(ji,.9*Gt.reflet)),u.addColorStop(1,Ie(ji,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=mx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function Vq(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=h6(e.roulis),s=k6(e)%1*O.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Gt.cahots*t*Math.sin(Math.PI*i),c=Gt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function Jq(e,t,n){return new DOMMatrix().translateSelf(t.x+ku(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Wq(e,t,n,o=Ue){const r=Tp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function bg(e,t,n,o){const r=Gl(n),{cx:s,cy:i,f:a}=r,c=O.cases,u=O.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=O.paroi;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const p=(C,S,L,E=1)=>s+a*(E*Math.cos(C)+L)/S,m=(C,S,L,E=1)=>i-a*(E*Math.sin(C)+L)/S,g=[],y=h.salete,v=(C,S,L,E)=>{for(let P=0;P<y.essais;P++){if(un(C,P,30,0)>=y.part)continue;const T=un(C,P,31,0)*c;if(L(Math.floor(T)))continue;const B=C*u-t.avance+un(C,P,32,0)*u;if(B<O.proche||B>O.loin)continue;const F=Math.min(1,Math.max(0,(B-.9)/1.2)),R=Math.max(0,1-B/O.loin),q=E*F*R;if(q<.02)continue;const[$,G]=cu(S,B),_=T*f+t.tour,W=p(_,B,$),H=m(_,B,G),K=(y.taille[0]+un(C,P,33,0)*(y.taille[1]-y.taille[0]))*(a/B),se=un(C,P,34,0);if(se<.55){e.fillStyle=Ie(y.teinte,y.poussiere*q/3);for(const me of[1,.66,.33])e.beginPath(),e.arc(W,H,K*me,0,Math.PI*2),e.fill()}else if(se<.85){const me=Math.min(O.loin,B+u*(.8+un(C,P,35,0))),[V,I]=cu(S,me);e.beginPath(),e.moveTo(W,H),e.lineTo(p(_+.02,me,V),m(_+.02,me,I)),e.lineCap="round",e.lineWidth=Math.max(.5,K*.25),e.strokeStyle=Ie(y.teinte,y.coulure*q),e.stroke(),e.lineCap="butt"}else{e.beginPath();for(const me of[.35,.6,.85])e.moveTo(W+K*me*.7*Math.cos(_),H-K*me*.7*Math.sin(_)),e.ellipse(W,H,K*me*.7,K*me,-_,0,Math.PI*2);e.lineWidth=Math.max(.4,K*.07),e.strokeStyle=Ie(y.teinte,y.doigt*q),e.stroke()}}};for(const C of Uq(t.avance,t)){const{k:S,z0:L,z1:E,fondu:P}=C;if(o&&a/E>o.rayonMax)continue;const[T,B]=cu(C,L),[F,R]=cu(C,E),q=ra(t,S),$=ra(t,S-1),G=I=>!!q&&q.trous[ku(I,c)]===1,_=I=>!!$&&$.trous[ku(I,c)]===1,W=I=>{const N=I*f+t.tour,Y=N+f;e.moveTo(p(N,L,T),m(N,L,B)),e.lineTo(p(Y,L,T),m(Y,L,B)),e.lineTo(p(Y,E,F),m(Y,E,R)),e.lineTo(p(N,E,F),m(N,E,R)),e.closePath()};e.beginPath();for(let I=0;I<c;I++)G(I)||W(I);e.fillStyle=Ie(O.verre,O.voile*h.voile*P),e.fill();for(const[I,N,Y]of h.reflets){if(G(Math.floor(ku(I-t.tour,Math.PI*2)/f)))continue;const ie=I-N/2,ae=I+N/2;e.beginPath(),e.moveTo(p(ie,L,T),m(ie,L,B)),e.lineTo(p(ae,L,T),m(ae,L,B)),e.lineTo(p(ae,E,F),m(ae,E,R)),e.lineTo(p(ie,E,F),m(ie,E,R)),e.closePath(),e.fillStyle=Ie(O.verre,Y*P),e.fill()}v(S,C,G,P);const H=S*u-t.avance,K=(L+E)/2;if(q?.givre&&H>O.proche&&K<O.givre){const I=Math.min(1,(O.givre-K)/2)*P,N=1/H,Y=1/(H+u),ie=(C.xb-C.xa)/u,ae=(C.yb-C.ya)/u,be=C.xa-ie*C.za,Ye=C.ya-ae*C.za,Mt=(Ce,Ko)=>s+a*ie+a*(Math.cos(Ce*f+t.tour)+be)*(N+(Y-N)*Ko),Ae=(Ce,Ko)=>i-a*ae-a*(Math.sin(Ce*f+t.tour)+Ye)*(N+(Y-N)*Ko),{pointes:nt,cristaux:Xn}=q.givre;e.beginPath();for(let Ce=0;Ce+5<nt.length;Ce+=6)e.moveTo(Mt(nt[Ce],nt[Ce+1]),Ae(nt[Ce],nt[Ce+1])),e.lineTo(Mt(nt[Ce+2],nt[Ce+3]),Ae(nt[Ce+2],nt[Ce+3])),e.lineTo(Mt(nt[Ce+4],nt[Ce+5]),Ae(nt[Ce+4],nt[Ce+5])),e.closePath();e.fillStyle=Ie(O.pointe,.18*I),e.fill(),e.lineWidth=.8,e.strokeStyle=Ie(O.pointeTrait,.6*I),e.stroke(),e.beginPath();for(let Ce=0;Ce+3<Xn.length;Ce+=4)e.moveTo(Mt(Xn[Ce],Xn[Ce+1]),Ae(Xn[Ce],Xn[Ce+1])),e.lineTo(Mt(Xn[Ce+2],Xn[Ce+3]),Ae(Xn[Ce+2],Xn[Ce+3]));if(e.strokeStyle=Ie(O.cristal,.85*I),e.stroke(),K>.5){const[Ce,Ko]=cu(C,K);for(let Er=0;Er<c;Er++)G(Er)&&g.push([S,Er,K,Ce,Ko])}}const se=ku(S,h.joint)===0,me=I=>{e.beginPath();for(let N=0;N<c;N++){const Y=N*f+t.tour;!I&&G(N)!==G(N-1)&&(e.moveTo(p(Y,L,T),m(Y,L,B)),e.lineTo(p(Y,E,F),m(Y,E,R))),(I?!(G(N)&&_(N)):G(N)!==_(N))&&(e.moveTo(p(Y,L,T),m(Y,L,B)),e.lineTo(p(Y+f,L,T),m(Y+f,L,B)))}},V=Math.max(.3,Math.min(2.4,1.4/L));for(const I of se?[!1,!0]:[!1]){const N=I?h.jointForce:1;me(I),e.lineWidth=(I?V*.6:V)+1.4,e.strokeStyle=Ie(O.clair,O.lisere*N*P),e.stroke(),e.lineWidth=I?V*.6:V,e.strokeStyle=Ie(O.sombre,.95*N*P),e.stroke()}}if(g.length&&!ne()){const C=t.age*Q,S=Array.from({length:u5*lu},()=>[]);let L=0,E=0;const P=(B,F,R,q)=>{const $=Math.max(O.proche,F);q.push(p(B,$,L,R),m(B,$,E,R))};for(const[B,F,R,q,$]of g){L=q,E=$;const G=(F+.5)*f+t.tour,_=Math.pow(Math.max(0,1-R/O.loin),1.2)*.45*O.brume;for(let W=0;W<O.filets;W++){const H=un(B,F,20,W),K=un(B,F,21,W),se=un(B,F,22,W),me=(C*.42+W/O.filets+se)%1,V=.42*Math.sin(Math.PI*me)*_*Math.min(1,R/3);if(V<jq)continue;const I=Math.max(.8,Math.min(3.5,5/R))*(.6+K),N=[];for(const ae of[Math.max(0,me-.05),me])if(ae<.72){const be=bt(ae/.72);P(G+(H-.5)*f*5*(1-be),R+(K*1.6-.3)*u*5*(1-be),.97,N)}else{const be=(ae-.72)/.28;P(G+(se-.5)*f*.8*be,R+(se-.5)*u*be,1+be*.9,N)}if(Math.hypot(N[2]-N[0],N[3]-N[1])<1)continue;const Y=Math.min(u5-1,Math.floor(V/f5)),ie=Math.min(lu-1,Math.floor(I/1.4));S[Y*lu+ie].push(...N)}}e.lineCap="round",e.strokeStyle=Ie(O.brumeTeinte,1);const T=e.globalAlpha;S.forEach((B,F)=>{if(B.length){e.globalAlpha=T*(Math.floor(F/lu)+.5)*f5,e.lineWidth=(F%lu+.5)*1.4,e.beginPath();for(let R=0;R+3<B.length;R+=4)e.moveTo(B[R],B[R+1]),e.lineTo(B[R+2],B[R+3]);e.stroke()}}),e.globalAlpha=T,e.lineCap="butt"}const M=GC(t,r),b=Nq(t,ne()),w=e.globalAlpha;e.globalAlpha=w*b;const A=kD(t);if(t.chute<0&&b>0&&(o?.lueur??1)>0&&A>0){e.globalAlpha=w*b*(o?.lueur??1)*A;const C=-Math.PI/2+t.roulis,S=s+a*Math.cos(C)/r.zb,L=i-a*Math.sin(C)/r.zb,E=M.r*2.4,P=e.createRadialGradient(S,L,0,S,L,E);P.addColorStop(0,Ie(O.lumiere,O.eclaire)),P.addColorStop(1,Ie(O.lumiere,0)),e.fillStyle=P,e.beginPath(),e.ellipse(S,L,E,E*.35,-t.roulis,0,Math.PI*2),e.fill();const T=e.createRadialGradient(S,L,0,S,L,M.r*1.1);T.addColorStop(0,Ie(O.sombre,.75*Gt.ombre)),T.addColorStop(1,Ie(O.sombre,0)),e.fillStyle=T,e.beginPath(),e.ellipse(S,L,M.r*1.1,M.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=w*b,b>0&&(o?.zephyr??!0)){const C=ne(),S=Vq(t,M.r,C||t.chute>=0||t.sortie>=0),L=M.x+S.x,E=M.y+S.y,P=()=>VC(e,L,E,M.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:LD(t),contact:h6(t.roulis),lisere:t.eclair>0?ap:Ue});o?.balle?o.balle(e,L,E,M.r,P):P()}e.globalAlpha=w,e.restore()}const D0=Math.PI*2,JC=(e,t,n)=>Math.max(t,Math.min(n,e)),xg=e=>{const t=JC(e,0,1);return t*t*(3-2*t)};function Hq(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function WC(e,t,n,o=!1){const r=Gl(n);return uF(o?Math.min(e,q8):e,t,{x:r.cx,y:r.cy})}function Yq(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Gl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?Qq(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-vr)*Q*O.derive,d=o?-1:Math.max(0,e.gcT-vr)*Q;return{...a,couvre:!0,papier:c?Tp(c):0,decal:{x:f+u.x,y:u.y},ciel:d}}case"retour":return a;default:{const c=Vo(e.gcT),u=WC(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-xg((u.r-.85*d)/(.25*d)))*Q8(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Lf(t,i),couvre:f>=1||u.r>0&&Hq(u,t),fondu:f,anneau:Math.min(1,ol.anneau*h*(1+r)),largeur:At.point.contour*t.h/ee.ecranRef,fil:ol.fil*(1-xg(c.entree/.6))}}}}function HC(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=ol.pluie;return xg((e.gcT*Q-t)/(n-t))}case"retour":return _F(Math.max(0,e.gcRetour)*Q);default:return 1}}function yx(e=l){return e.gcPhase!=="none"}const uu=3;function Xq(e=l,t=null){const n=o=>Math.round(JC(o,0,1)*8)*uu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*uu]:Iq(Yh-1,e.gcT)?[3*uu]:[];case"tube":case"choix":return[uu,n(e.gcTube?Tp(e.gcTube):0)];case"retour":return[2*uu,n(W8(Math.max(0,e.gcRetour)*Q))];default:return[]}}const YC=[1024,512,256,128,64];let mr=null,Lu=null,Xh="",dl=[],Wd="",mc=null;function bx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(Jq(e,{x:0,y:0},r)))}function*Kq(e,t,n){const o=[];let r=null;for(const s of YC){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);bx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,D0),a.fill(),r=i,o.unshift(i),yield}XC(dl),dl=o}function XC(e){for(const t of e)t.width=0}function Zq(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==Xh&&(Xh=r,Wd="",mc=null,Lu=Sq(e,t.w,t.h,o)),Lu){const a=Lu.next();a.done&&(mr=a.value,Lu=null);return}if(!mr||!n.sphere)return;const s=Lf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Wd&&(Wd=i,mc=Kq(mr,n.fond,s)),mc&&mc.next().done&&(mc=null)}function e_(){mr=null,Lu=null,Xh="",XC(dl),dl=[],Wd="",mc=null}function t_(e,t,n,o,r=0){if(l.gcPhase==="none")return Xh&&e_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=Yq(l,s,i,ne(),r);return a&&Zq(e,s,a),a}function KC(e,t,n,o,r,s,i,a){mr?(bx(mr,n,o,t.fond,t.decal),e.fillStyle=mr.motif):e.fillStyle=mt.fond,e.fillRect(r,s,i,a)}function n_(e,t,n){e.fillStyle=mt.fond,e.fillRect(0,0,t,n)}function o_(e,t,n,o){if(t.papier<1){const r=t.sphere;KC(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&Dq(e,t.ciel,0,0,n,o)}ZC(e,t,n,o)}function r_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=dl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=YC[0]&&!dl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,D0),mr&&!c?(bx(mr,s,t.echelle,t.fond,t.decal),e.fillStyle=mr.motif):e.fillStyle=mt.fond,e.fill()}if(t.anneau>.004&&s_(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+ol.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,D0),e.lineWidth=ol.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,KC(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function s_(e,t,n,o){const[r,s,i]=ol.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,D0),e.arc(t.x,t.y,t.r,0,D0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function ZC(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ue,e.fillRect(0,0,n,o),e.globalAlpha=r}const d5=Math.PI*2,Hd=(e,t,n)=>Math.max(t,Math.min(n,e)),h5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],gc=(e,t=1)=>`rgba(${Math.round(Hd(e[0],0,255))},${Math.round(Hd(e[1],0,255))},${Math.round(Hd(e[2],0,255))},${t})`,en=4,Gm=3;function i_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=d5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+d5*ex(e,c,31,7))}),r*ye.monts.ondulation*o}function a_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-en;f<=t+en;f+=en){const d=f+o.dec;c.push(o.crete(d)+i_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-en,n+20),c.forEach((h,p)=>e.lineTo(-en+p*en,h+f)),d&&(e.lineTo(t+en,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ye.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<Gm;h++){const p=1-(h+1)/Gm;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(Gm-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ye.monts.perleLarg*s,d=ye.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=gc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ye.monts.granulation>0&&(e.globalAlpha=ye.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function c_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=W8(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=gc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=Uh(o,n),d=ye.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const C=[];for(let S=-en;S<=t+en;S+=en)C.push(f.y+SF(S,u)+A);return C},g=(A,C)=>{if(e.beginPath(),A.forEach((S,L)=>e.lineTo(-en+L*en,S)),C)for(let S=C.length-1;S>=0;S--)e.lineTo(-en+S*en,C[S]);else e.lineTo(t+en,n+2),e.lineTo(-en,n+2);e.closePath()},y=h5(r,s,Hd(f.y/n,0,1)),v=h5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,gc(v,0)),b.addColorStop(1,gc(v,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=gc(v),g(M,w),e.fill(),e.fillStyle=gc(i),g(w,null),e.fill()}const p5=Math.PI*2,l_=(e,t,n)=>Math.max(t,Math.min(n,e)),nc=e=>{const t=l_(e,0,1);return t*t*(3-2*t)},wd=ee.montee+ee.effondrement+ee.entree;function u_(e,t=!1){const n=ft(e)*Q,o=ee.montee,r=Vo(e).montee,s=cF(e),i=n>=0&&n<wd,a=1-nc((n-tc.b)/Math.max(.05,wd-tc.b)),c=nc((n-o)/Math.max(.1,tc.milieu-o)),u=(.25*nc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-Q8(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=wd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=ee.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*nc((n-(tc.milieu-y))/y)*(1-nc((n-tc.milieu)/Math.max(.1,wd-tc.milieu))),angle:g?dt.tours*p5*nc(m):0,vit:g?dt.tours*p5*6*m*(1-m)/dt.tourDuree:0}}function f_(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function d_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function h_(){return{x:0,y:0,w:U.largeur,h:U.hauteur}}function p_(){return{x:U.origine.x,y:U.origine.y,w:l.width,h:l.height}}function zl(e=l.gcT,t=ne()){const n=U.origine,o=`${e}|${+t}|${U.largeur}|${U.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=fu.get(o);if(r)return r;const s=WC(e,h_(),p_(),t);return fu.size>=m_&&fu.delete(fu.keys().next().value),fu.set(o,s),s}const m_=8,fu=new Map;function hl(e=l.gcT,t=ne()){const n=zl(e,t);return{x:n.x-U.origine.x,y:n.y-U.origine.y,r:n.r}}const g_=2;function Dp(){return{x:-U.origine.x,y:-U.origine.y,w:U.largeur,h:U.hauteur}}function ek(){const e=Gl({x:0,y:0,w:l.width,h:l.height});return Lf(Dp(),{x:e.cx,y:e.cy})}function xx(e=ne()){return{sphere:t=>hl(t,e),rFin:ek(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function y_(){const e=U.origine;return`${U.largeur}|${U.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const b_=Math.PI*2,oc=mt.fondRgb.join(","),x_=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function vx(e=l,t=ne()){if(!x_(e))return null;const n=u_(e.gcT,t),o=A8(),r=Math.max(0,Math.min(1,(n.t-ee.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const Kh={copie:0,pose:0,appels:0};function Bp(e,t,n){Kh.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),Kh.appels++}const m5=new WeakMap;function tk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=m5.get(t);n||(n=document.createElement("canvas"),m5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),Kh.copie+=n.width*n.height,n):null}function nk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const ok=()=>(U.hauteur||375)/ee.ecranRef;function rk(e,t,n,o,r,s,i){const a=ok();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=tk(e);if(!c)return;const u=c.height/n,f=U.hauteur||n,d=s.ondule*a,h=f_(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),nk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const v=g*u,M=Math.min(c.height-v,(y-g)*u+1);M<=0||(e.drawImage(c,0,v,c.width,M,h[m],g,t,M/u),Bp(e.canvas,c.width,M))}e.restore()}const g5=new WeakMap;function sk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=g5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},g5.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),nk(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),Kh.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Bp(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function y5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function v_(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=ok();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${oc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${oc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${oc},0)`),e.fillStyle=a,y5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${oc},${i})`),c.addColorStop(.6,`rgba(${oc},${.6*i})`),c.addColorStop(1,`rgba(${oc},0)`),e.fillStyle=c,y5(e,t,n,o,a)}}function M_(e,t,n,o,r){!o||!r||o.r<=0||(rk(e,t,n,o,0,r,!1),sk(e,t,n,o,r))}function w_(e,t,n){const o=vx();if(!o||!A8().surLeVol)return;const r=zl();if(r.r<=0)return;const s=U.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,rk(e,t,n,i,s.y,o,!0),sk(e,t,n,i,o),e.restore()}let Su=!1;function A_(){return Su}function C_(e=document.body){const t=vx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-b_*dt.tours)<1e-4){Su&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Su=!1);return}const o=zl(),r=U.largeur,s=U.hauteur,i=d_(n,o.x,o.y,r,s);Su||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Su=!0}let vg=null,Yd=null;function b5(){vg=null,Yd=null}const k_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function L_(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Yd&&b5(),null;const s=l.gcDefile;Yd!==s&&(b5(),Yd=s);const i=l.gcT,a=n();vg??={d0:t-jC(s,i),s0:e/yg};const c=vg,u=e/yg,f=Array.from({length:Yh},(h,p)=>qq(p,i,c,s,a)*u),d=i>=px(Yh-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-k_($q(p,i)):1)}}const S_="nom-juste",is=1200,Pa=1e3,ik=Math.round(_e.de*Hn),ak=Math.round(At.duree*Hn)-ik,Is=[0,1,2].map(e=>At.calme+e*(At.onde.fin+At.entre)-(e===2?At.point.monte:0));function ck(e){for(let t=0;t<Is.length-1;t++)if(e<Is[t]+At.onde.fin)return Is[t];return Is[Is.length-1]}function E_(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*Q;return t-ck(t)}const x5=Math.atan(Math.PI)/Math.PI,P_=1/(Math.sin(Math.PI*x5)*Math.exp(-x5));function T_(e,t,n){const o=At.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Xd(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=At.onde.queue||t<=0)return 0;const o=e.creux*P_*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function D_(e,t,n=At.onde.couture){const o=[],r=Math.max(0,e.R-At.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Xd(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),v=Xd(e,y);if(Math.max(u,v)-Math.min(c,v)>n&&f>a){d(f),a=f;const M=Xd(e,f);c=Math.min(M,v),u=Math.max(M,v)}else c=Math.min(c,v),u=Math.max(u,v);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Hu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Is[1]+At.onde.fin;function B_(e,t=At.point.coeurAcoup){const n=At.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Hu((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Hu(e/n.monte):t+(1-t)*Hu((e-n.monte)/n.retombe)}function R_(e,t,n=!1){const o=At.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<ik?ak+(e.gcT??0):-1;if(r<0)return null;const s=r*Q,i=Hu(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Hu(s/o.grandit),c=ck(s),u=c===Is[Is.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*B_(s-c,u)}}const Rp=(e,t,n)=>Math.max(t,Math.min(n,e)),Gi=(e,t,n)=>e+(t-e)*n,B0=e=>{const t=Rp(e,0,1);return t*t*(3-2*t)},zm=Math.PI*2,F_=(e,t)=>(e%t+t)%t,Ta=ps+Math.round(Fe.zephyr.spirale*ee.effondrement/Q);function lk(e){return 1-(1-Rp((ft(e)-Ta)/(ft(vr)-Ta),0,1))**2}function $_(e){const t=Vo(e).effondrement,n=Fe.zephyr;return B0((t-n.rouleDe)/n.rouleEn)}function Vm(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function uk(e){const t=Gl(e);return{...GC({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function I_(e,t){const n=t.sphere(e),o=uk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/ss,s:n}}function q_(e,t,n){const o=Fe.zephyr,r=uk(n.cadre).r/ss,s=B0((ft(e)-Ta)*Q/o.retrecit),i=n.sphere(ps).r,a=i>0&&n.rFin>i&&t.r>0?Rp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Gi(Gi(1,o.fond,s),r,B0((a-.25)/.75))}function fk(e,t){const n=Fe.zephyr,o=t.sphere(Ta),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=F_(Math.PI/2-i,zm)+zm*n.tours,u=__,f=Math.min(n.prise,u),[d,h]=dk(f,u,u);let p=2*zm*xr.elan/xr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const __=Math.max(.1,(ft(vr)-ft(Ta))*Q);function dk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function O_(e,t){const n=Rp((ft(t)-ft(Ta))*Q,0,e.duree),[o,r]=dk(Math.min(Fe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function v5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Mx(e,t,n,o=!1){const r=Vo(e);if(e<ps||r.entree>=1)return null;const s=Fe.zephyr,i=$_(e);if(o){const R=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:I8(e),regard:1,alpha:1-r.entree,croise:!0,sx:R.x,sy:R.y}}const a=lk(e),c=n.sphere(e),u=B0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=fk(t,n),d=I_(e,n),h=Gi(s.plat,1,a),p=Gi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+O_(f,e),g=Math.cos(m),y=Math.sin(m)*h,v=q_(e,c,n),M=B0(a/s.borneEn),b=s.marge*v+1,w=n.cadre,A=R=>Gi(Math.min(Math.max(0,R),b),b,M),C=w.x+A(t.x-w.x),S=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),E=w.y+w.h-A(w.y+w.h-t.y);let P=p;if(c.x>C&&c.x<S&&c.y>L&&c.y<E){const R=v5(c,g,y,C,S,L,E),q=n.sphere(Ta),$=Math.min(Math.max(0,t.x-w.x),b),G=Math.min(Math.max(0,w.x+w.w-t.x),b),_=Math.min(Math.max(0,t.y-w.y),b),W=Math.min(Math.max(0,w.y+w.h-t.y),b),H=v5(q,Math.cos(f.a0),Math.sin(f.a0),w.x+$,w.x+w.w-G,w.y+_,w.y+w.h-W),K=Gi(Math.max(1,f.d0/H),1,M);P=Math.max(0,Vm(p,-1e9,R*K,s.borneDouce*M))}const T=Vm(c.x+g*P,C,S,s.borneDouce*M),B=Vm(c.y+y*P,L,E,s.borneDouce*M),F=Gi(1,s.regardTube,r.entree);return{x:T,y:B,echelle:v,roule:i,lisere:u,regard:F,alpha:1,croise:!1,sx:c.x,sy:c.y}}const M5=new WeakMap,hk=()=>({beta:xe.vue,el:xe.regard}),as=(e,t,n)=>Math.max(t,Math.min(n,e));function U_(e){const t=e.traces.map(n=>Rb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(hk),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function Q_(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*Q-xe.parait)/xe.paraitEn;return t?n>=1?1:0:as(n,0,1)}function N_(e){return e.sortie>=0&&e.sortie*Q>=xe.parait+xe.paraitEn}function w5(e,t,n,o){return pk(o)(e,t,n)}function pk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function A5(e,t,n,o){let r=0,s=0,i=0;const a=hk();for(const u of t){const f=e.pts[u],d=e.sols[u],h=w5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=w5(p,m,d,a),y=g[0]-h[0],v=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-v),s=Math.max(s,v)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function j_(e,t){const n=(t.h-xe.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+xe.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function wx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-xe.haut-6,a=A5(e,[t],n.w-40,i-xe.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+xe.haut+2,boite:{x:n.x,y:n.y+xe.haut+xe.caseH,w:n.w,h:i-xe.caseH},ax:n.x+n.w/2,ay:n.y+xe.haut+xe.caseH+a.ay,e:a.e*o}}const r=j_(t,n);let s=M5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=A5(e,i,r.w-16,r.h-xe.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+xe.caseH},M5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+xe.caseH,w:r.w-4,h:r.h-xe.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function mk(e,t,n){const o=e.pts[t],r=e.sols[t],s=pk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function C5(e,t,n,o){if(o<t.y+xe.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-xe.haut-6)/2;return as(Math.floor((o-t.y-xe.haut)/r),0,1)*3+as(Math.floor((n-t.x)/t.w*3),0,2)}function G_(e,t,n,o){if(e.grand>=0)return o<=t.y+xe.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-xe.haut-6)/2,s=as(Math.floor((o-t.y-xe.haut)/r),0,1),i=t.y+xe.haut+s*r+2;return o>=i-8&&o<=i+24}const Vl=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function k5(e,t){Vl(e,t)&&(e.sel=t)}function Ax(e,t){Vl(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function gk(e){return e.verdict<0&&e.coche>=0}function yk(e){return gk(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function Fp(e){return e.choisi>=0&&e.choisi===e.iVrai}function z_(e,t,n,o){if(!Vl(e,t))return;const r=e.vues[t];r.beta=as(r.beta+n*xe.tourParLargeur,-180,180),r.el=as(r.el+o*xe.regardParHauteur,0,89)}function V_(e,t,n){Vl(e,t)&&(e.zooms[t]=as(e.zooms[t]*n,xe.zoomMin,xe.zoomMax))}function J_(e,t,n){Vl(e,t)&&(e.zooms[t]=as(n,xe.zoomMin,xe.zoomMax))}function bk(e,t){Vl(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function W_(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:as(e.sel+t,0,n-1)}function H_(e){e.verdict>=0||(e.coche>=0?yk(e):e.sel>=0&&Ax(e,e.sel))}function Y_(e){e.verdict>=0&&e.verdict++}function X_(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*Q/xe.encre)}function K_(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!Fp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const To={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function Z_(e,t,n){const o=e-t<To.memoire,r=e-n<To.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const eO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Or=[];let Zo=null,L5=!1;function tO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function nO(){Zo||(Zo=document.createElement("canvas"),Zo.className="etincelles",Zo.setAttribute("aria-hidden","true"),document.body.appendChild(Zo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Zo.width!==Math.round(t*e)||Zo.height!==Math.round(n*e))&&(Zo.width=Math.round(t*e),Zo.height=Math.round(n*e));const o=Zo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function oO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Zt(e,t){return e+Math.random()*(t-e)}function mn(e,t){const[n,o,r]=xk(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function xk(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function rO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=To.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,mn(o,.85*r)),u.addColorStop(.35,mn(o,.35*r)),u.addColorStop(1,mn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=To.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,mn(o,.45*r)),h.addColorStop(1,mn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,mn(o,.9*r)),p.addColorStop(1,mn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function sO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Zt(-.4,.4),n+Zt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function S5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function iO(e,t,n,o){const r=n?1:-1,s=Math.floor(To.debit*o+Math.random());for(let i=0;i<s&&Or.length<To.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Zt(30,48):c==="gerbe"?Zt(16,26):Zt(To.vieMin,To.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Or.push({x:e,y:t,vx:d?Zt(-.4,.9)*r:Zt(1.2,3.4)*r*f,vy:d?h*Zt(1.1,2.3)*f:Zt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Or.length<To.max+8){const i=Math.round(Zt(34,56));Or.push({x:e,y:t-1,vx:Zt(.15,.35)*r,vy:Zt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function aO(e){e.lineCap="round";const t=[];for(let n=Or.length-1;n>=0;n--){const o=Or[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Zt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Or.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=S5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Zt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Zt(-.5,.5),vy:o.vy*.5+Zt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=S5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Or.length<To.max+12&&Or.push(n);e.globalAlpha=1}function vk(e){requestAnimationFrame(vk);const t=nO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of eO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&oO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>To.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=Z_(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;rO(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(sO(t,u,f,o.meche),iO(u,f,o.bout==="droite",o.meche))}aO(t)}function cO(){L5||tO()||typeof requestAnimationFrame!="function"||(L5=!0,requestAnimationFrame(vk))}function lO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function Mk(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Cx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function uO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function wk(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function fO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:Mk(r,i).trim(),boite:c,st:i})}return t}function $p(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:Mk(n,i),boite:s,st:i}}function Ak(e,t){if(typeof requestAnimationFrame!="function")return null;const n=fO(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),v=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!v||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:B,st:F}of n){M.font=Cx(F),"letterSpacing"in M&&(M.letterSpacing=uO(F)),M.fillStyle=F.color;const R=M.measureText(T),q=parseFloat(F.fontSize)||16;M.fillText(T,B.left,wk(R,q,B.top,B.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let C=1/0,S=-1/0,L=1/0,E=-1/0;for(let T=0;T<d;T++)for(let B=0;B<f;B++)(b[(T*f+B)*4+3]??0)<=8||(w.push(B),A.push(T),T<C&&(C=T),T>S&&(S=T),B<L&&(L=B),B>E&&(E=B));if(!w.length)return null;const P=lO(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:v,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:C,bas:S,gauche:L,droite:E,lignes:P}}function Ck(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const pl=$e.fil;function dO(e,t,n,o,r,s,i,a,c,u){const f=pl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function hO(e){const t=pl.effrite;return t.de+e/Math.max(1,pl.points-1)*t.duree}function pO(e,t){const n=(t-1-e.tb)*Q;if(n<0)return[];const o=[];for(let r=0;r<pl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<hO(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function E5(e){return e.manges.every(Boolean)}function kk(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*Q/pl.minceEn));return e.larg*(1+(pl.mince-1)*n)}const Lk=Math.PI*2;function kx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Pi(e){return Math.abs(kx(e))}function Ja(e){if(kx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Lx(e){return Math.max(Fe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Sx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function mO(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),v=a(m,g);if(y>=0&&u.push(d,h),y>=0!=v>=0){const M=y/(y-v);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function Sk(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Ex(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*Lk;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Zh(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function gO(e){return PR(Fe.pas)*e}function Ek(e,t){return{parts:Math.max(Fe.partsMin.rond,Math.round(Lk*e/t)),anneaux:Math.max(Fe.anneauxMin,Math.round(e/t))}}function yO(e,t,n,o){const{parts:r}=Ek(n,o);return Ex(e,t,n,Math.max(Lx(n),3*r))}function Pk(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Fe.bougeX*a:0,m=h%s?(i()-.5)*Fe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function Tk(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function bO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const xO=1e-6;function vO(e,t){const n=t.length/2,o=kx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<xO)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,v=r[2*y],M=r[2*y+1],b=f(m,g),w=f(v,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(v-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const MO=1e-6,wO=64;function Mg(e,t,n,o){const[r,s,i,a]=Sk(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of Pk(r,s,i,a,c,u,o)){const h=vO(d,e);h.length&&Pi(h)>MO&&f.push(h)}if(f.length>=n||c*u>=wO)return f;c++,u++}}function AO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function P5(e,t,n,o){if(bO(e))return Mg(e,t,n,o);const[r,s]=Sx(e),i=Math.max(n,Math.round(AO(e)/t)),a=Math.max(Fe.anneauxMin,Math.round(Math.sqrt(Pi(e)/Math.PI)/t));return Tk(r,s,e,i,a,o)}function T5(e,t,n,o,r){const{parts:s,anneaux:i}=Ek(n,o);return Tk(e,t,yO(e,t,n,o),s,i,r)}function Ip(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function CO(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Ip(e)&&!e.ar}function kO(e){return Ip(e)&&!!e.ar||e.t==="heart"}const Px=2;function e1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Uf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Qf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function LO(e,t,n,o){return SO(e,t,gO(n),o).map(Ja)}function SO(e,t,n,o){const r=e.y??0,s=Fe.partsMin;if(e.t==="dot"&&!e.ar)return T5(e.x,r,(e.s??0)*.5,n,o);if(Ip(e)&&!e.ar)return P5(Dk(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of hs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...Pk(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??pe,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Mg(f,n,s.forme,o),...Mg(d,n,s.forme,o)]}case"bomb":return T5(e.x,r,Uf(e),n,o);case"bombsq":{const i=Qf(e),a=Zh(e.x-i,r-i,2*i,2*i,3,Fe.pointsCoin);return P5(a,n,s.carre,o)}default:return[]}}function Dk(e){return Ja(Bk(e))}function Bk(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Ex(e.x,t,n*.5,Lx(n*.5));case"square":return Zh(e.x-n/2,t-n/2,n,n,4,Fe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Zh(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Fe.pointsCoin)}default:return[]}}function EO(e,t){const n=e.y??0;if(Ip(e))return[Bk(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of hs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=Rk(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??pe;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Uf(e);return[Ex(e.x,n,o,Lx(o))]}case"bombsq":{const o=Qf(e);return[Zh(e.x-o,n-o,2*o,2*o,3,Fe.pointsCoin)]}default:return[]}}function Rk(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const D5=24,PO=22,wg=[12,21],Fk=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${wg.join(" ")}${Fk.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function $k(e,t,n,o){const r=o/D5,s=a=>t+(a[0]-D5/2)*r,i=a=>n+(a[1]-PO/2)*r;e.moveTo(s(wg),i(wg));for(const[a,c,u]of Fk)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Tx=1.2;function R0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Nf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function Ik(e,t,n,o,r,s,i=lp.lavis,a=ei.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,R0(r,i.centre)),f.addColorStop(.75,R0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),$k(e,t,n,o),e.fill(),e.globalAlpha=u*s*ei.opacite,e.strokeStyle=Nf(r,ei.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const TO=(e,t,n)=>e+(t-e)*n,DO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function bo(e,t,n,o,r,s,i){const a=wo.duree/Q*(.7+.6*r())*(o.sorte==="obstacle"?wo.obstacle:1),c=(r()-.5)*2*wo.ecart,u=wo.loin*s*(.4+.6*r()),f=(r()-.5)*2*wo.tourne,d=n*Q/wo.grandit,h=i===void 0?1:wo.grain*TO(wo.petit,1,DO(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function qk(e){return!1}function _k(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**wo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function BO(e,t){return 0}function B5(e,t){return 0}function Yn(e){return e/ee.ecranRef}const Gs=Fe.obstacles;function oi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Jl(e,t){if(e.t==="couloir")return hs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??pe;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function Ok(e,t,n){return Jl(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function RO(e,t){let n=1/0;for(const[o,r,s,i]of Jl(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function R5(e,t,n){let o=n?1/0:-1/0;for(const r of Jl(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function FO(e,t,n){return Jl(e,n).every(o=>o[2]<=t)}function Sr(){const e=hl(je,!1),t=U.origine,n=U.largeur||l.width,o=U.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Xb(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Da(e,t,n){return Ba(e,t+e.ox,n+e.oy)}function Ba(e,t,n){return YR(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Ag=3;let Ad=null;function $O(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Ad&&Ad.cle===o)return Ad.t;const r=Math.max(1,Math.ceil(n/Ag)),s=[];for(let a=0;a<=r;a++)s.push(Da(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Fe.bordNoir*s.length)-1)];return Ad={cle:o,t:i},i}function F5(){return l.gcPhase!=="montee"||l.gcT<je?!1:l.gcT>=$O(Sr())}function IO(e,t,n){const o=[];for(const[r,s,i,a]of Jl(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Ag)),p=Math.max(1,Math.ceil((d-u)/Ag));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function qO(e,t){let n=1/0;for(const[r,s,i,a]of Jl(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=_e.proche*UR(n-Kb(t.H),t.dmax);return GR(o)}function _O(e,t,n=l.gcT,o=!1,r=0){const s=qO(e,t);if(s>n+r)return s;const i=IO(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=Da(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Sc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:oi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??oi(e):oi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function Uk(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ne()?Sc(e,"palit",o,o,n):CO(e)?Sc(e,"fendu",o,-1,n):kO(e)&&!(e.t==="heart"&&e.rare)?Sc(e,"entier",o,-1,n):Sc(e,"palit",o,o,n)}function Qk(e){if((e.t==="bomb"||e.t==="bombsq")&&e1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function OO(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||Qk(o),!o.gc)){if(!Ok(o,e,t)){o.dead=!0;continue}o.gc=Uk(o,n,!1)}}function UO(e,t,n){Qk(e),t.x0=e.x,t.y0=oi(e);for(const o of LO(e,l.height,Yn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function Nk(){return 1-(1-ys())*ts()}function Cg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function QO(e){return e.t==="gate"?(e.flash??0)>0?va:He:J}function kg(e,t){const n=hl(l.gcT,!1);return n.r>Gs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Gs.margeSphere}function jk(e,t,n,o,r,s,i=0){const a=l.height,c=Gk(t,-o,-r),u=i?c:mO(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Sx(u),h=Nk();return l.gcPremier.pieces.push({sorte:"eclat",p:bo(f+U.origine.x,d+U.origine.y,n,{sorte:"obstacle"},s,Yn(a),Pi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:$e.elan*o,encre:Cg(QO(e),h),terne:Cg(He,h),trait:i}),!0}function NO(e,t,n,o,r){const s=Nk(),i=Cg(Ql,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:bo(n+U.origine.x,o+U.origine.y,t,{sorte:"obstacle"},r,Yn(l.height)),rang:-1,larg:(e.s??0)*Tx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ei.large})}function jO(e){const[t,n,o,r]=Sk(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function Gk(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function GO(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Sr();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Sc(c,"palit",t,t);else if(Ok(c,n,o)&&FO(c,n,o))c.gc=Uk(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-oi(c);if(u.px=c.x,u.py=oi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Mr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=_O(c,a,t,!m,m?Fe.fleches/Q:0);m?g-t<=Fe.fleches/Q&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Fe.fleches/Q)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=R5(c,o,u.sorte==="entier"),p=s&&(RO(c,o)<Gs.pres||f>0&&h<Gs.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*Q>=$e.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*Q>=Gs.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&UO(c,u,e);const m=c.x-u.x0,g=oi(c)-u.y0;let y=0;const v=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=Gk(M.poly,m,g),[A,C]=Sx(w);if(M.tb===1/0&&t>=u.tb&&(v||Da(a,A,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(kg(A,C))M.avale=t;else{const S=jk(c,w,t,f,d,e);M.cache=S?t+$e.relais:t}}!(M.avale>=0&&(t-M.avale)*Q>=Gs.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!zO(c,u,t,f,d,e)&&f>0&&R5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Mr(c))&&(c.flash=(c.flash??0)-1)}function zO(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Tx/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(kg(e.x,i)?t.avale=n:(NO(e,n,e.x-o,i-r,s),t.cache=n+$e.relais),!0)}const a=Dk(e);return jO(a)?(kg(e.x,i)?t.avale=n:(jk(e,a,n,o,r,s,e.ar?Px:0),t.cache=n+$e.relais),!0):!1}function VO(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Sc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function JO(){for(const e of l.obs)e.gc&&(Mr(e)?e.dead=!0:delete e.gc)}function WO(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Dx(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*Q/Gs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*Q/$e.palit)):1}function HO(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*Q/Gs.avale))}function zk(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Fe.fleches/Q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const F0=(e,t,n)=>Math.max(t,Math.min(n,e)),Ec=(e,t,n)=>e+(t-e)*n,Bx=e=>{const t=F0(e,0,1);return t*t*(3-2*t)},YO=Math.PI*2,Kd=6,ca=.001,$0=.999,XO=je,la=ft(Ga),Rx=ft(vr)+rt.reforme/Q,KO=Math.ceil(vr+rt.reforme/Q);function I0(e,t=!1){if(t)return 0;const n=ft(e);return n<la?n>=hr()?1:0:(1-F0((n-la)/(Rx-la),0,1))**2}function $5(e,t=!1){return t?0:e>=Ga?1:I0(e)}function Vk(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const qp=(()=>{const{x0:e,x1:t,y0:n,y1:o}=rt.boite,r=rt.pas,{queue:s,bec:i}=rt.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=F0((d-s)/(i-s),0,1),m=F0(rt.hasard*Ze(Kd,u,f,0)+(1-rt.hasard)*p,.001,.999),g=Vk(XO,Ga,v=>I0(v)>=m),y=la+(1-Math.sqrt(m))*(Rx-la);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=ss,tr:y,an:YO*Ze(Kd,u,f,1),loin:rt.loin+rt.plusLoin*Ze(Kd,u,f,2)})}return a})(),ZO=(()=>{const e=new Map;for(const t of qp){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function eU(e){return ZO.get(e)??[]}const Fx=[0,1].map(e=>{const t=rt.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:rt.oeilDe+rt.oeilEn*Ze(Kd,100+e,o,r)});return n});function _p(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const zs=2/rt.oeil;function tU(e,t=0){const n=(m,g)=>m+(g-m)*e,o=ss,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let v=1;v<=8;v++){const M=v/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function nU(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function oU(e,t=!1){if(t)return[];const n=ft(e),o=rt.revient/Q;if(n<la-o||n>=Rx)return[];const r=[];for(const s of qp){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function $x(e){const t=Vo(e).effondrement;return Bx((t-Fe.zephyr.rouleDe-rt.detacheApres)/rt.detacheEn)}function rU(e){const t=rt.rentre/Q;return Bx((ft(e)-(la-t))/t)}const Lg=Vk(ps,Ga,e=>$x(e)>0);function sU(e,t){const n=Ga-Lg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Mx(Lg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function iU(e,t){const n=F0(t-Lg,0,e.long.length-1);return e.long[Math.floor(n)]}function aU(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Ec(e.xs[r],e.xs[s],i),y:Ec(e.ys[r],e.ys[s],i)}}const jf=e=>3.5*(1+.75*e);function cU(e,t,n,o){const r=$x(e),s=rU(e);if(r<=.01||s>=$0)return null;const i=iU(o,e),a=ss*t.echelle,c=jf(t.peur)*t.echelle,u=rt.chevauche,f=1-Bx(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=aU(o,m),[y,v]=n[h];return{x:Ec(Ec(g.x,y,f),t.x,s),y:Ec(Ec(g.y,v,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function I5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Jk=2*Se.aller+Se.tenue,lU=Math.max(Jk,Se.retard+1);function uU(e){return e<0||e>=Jk?0:e<Se.aller?I5(e/Se.aller):e<Se.aller+Se.tenue?1:1-I5((e-Se.aller-Se.tenue)/Se.aller)}function fU(e){const t=Math.hypot(1,Se.haut);return[e*Se.portee/t,-.35*Se.portee/t]}function t1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=uU(s),[a,c]=fU(r);return[e+(a-e)*i,t+(c-t)*i]}function Wk(e){return e<0?hi:Ul}const dU=9;function hU(e){l.smoke.push({x:l.birdX+e*dU,y:l.birdY-2,vx:e*Se.elan,vy:-1.6*Se.monte,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,pouvoir:e})}function q5(e,t){return e<0?-1:(e===Se.retard&&hU(t),e+1>=lU?-1:e+1)}function pU(){if(l.apercu)return;const e=ix()||Gh(l.pretBleu,l.slowGauge,l.slowActive),t=ax()||Gh(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:q5(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:q5(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Ix(){return l.gcPhase==="montee"&&l.gcT>=je}const q0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Sg=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function Hk(){return 1-(1-ys())*ts()}function Yk(e,t,n,o,r,s,i,a){const c=o/2,u=Ja([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:bo(t+U.origine.x,n+U.origine.y,r,{sorte:"vol"},a,Yn(l.height),Pi(u)),poly:u,v:0,encre:s,terne:i})}function _5(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const O5=new Map;function Xk(e){const t=O5.get(e);if(t)return t;const n=Qd.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;_5(c,u,e,n*.75)&&r.push({x:c,y:u,encre:_5(c,u,e)})}const s={pas:n,c:r};return O5.set(e,s),s}function mU(e,t,n=l.gcT,o=Sr(),r=Math.random){const{pas:s,c:i}=Xk(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ne(),f=q0(di),d=Sg(q0(He),Hk());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Da(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&Yk(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function Kk(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=$e.relais}function gU(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!Kk(e,n,t))return!1;return!0}function yU(e){return e.porte?q0(va):e.pouvoir!==void 0?q0(Wk(e.pouvoir)):Qb(e.glycine??0)}function bU(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Qd.fil!==0)return;const s=t.fil!==void 0?Hx(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=yU(t),a=t.pouvoir!==void 0||!!t.porte;Yk(e,t.x,t.y,Math.max(Qd.grainMin,Math.min(Qd.grainMax,s)),n,a?i:Sg(i,o),Sg(q0(He),o),r)}let du=new Uint8Array(64);function xU(e,t=l.gcT,n=Sr(),o=Math.random){const r=l.smoke;if(!r.length)return;du.length<r.length&&(du=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Da(n,d.x,d.y)<=t?1:0;du[f]=h,s+=h}if(!s)return;const i=ne(),a=Hk(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=du[f]===1;if(h&&!i&&bU(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>du[d]!==1)}const vU=Gu.bouchee/Q;function MU(e=Math.random){l.gcPremier=$b(),l.gcPremier.heuresEclats=PD(e),l.gcPremier.bandeau=TD(rC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,_b,e),wU(l.gcPremier)}function wU(e){const t=Sr(),n=bs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ba(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>Bh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Ef(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o($p(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Sf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Ba(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>Bh?1/0:u}}function Zk(){l.gcPremier=$b()}function AU(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?CU(t,n,e):l.gcPhase==="effondrement"&&OU(t,n,e),l.gcPhase==="montee"&&NU(t),BU(t,n),Ix()&&xU(t,n),QU(t,n),FU(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of pO(s,n))TU(t,s,a,i,n,e)}t.fils.some(E5)&&(t.fils=t.fils.filter(s=>!E5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+vU>=n&&(o[r++]=i)}o.length=r}function CU(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=EU(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};ml(e,s)||Eg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!ml(e,s)&&Ef(s)&&Eg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&U5(e,t,n,"tawFerveur")}else U5(e,t,n,"tawPauseBtn")}kU(e,t,n),LU(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&tL(e,t,o);for(const o of e.heuresEclats)o===t&&DU(e,t,n)}function kU(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Ef(i),f=u?$p(u.n,u.i)?.boite:null,d=bs();c=f&&f.width>0?Ba(Sr(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!ml(e,i)&&Eg(e,t,n,i)}}}function LU(e,t,n){if(e.heuresCoeurs.size)for(const o of B6(Math.max(0,l.lives),qx(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Sf(o)?.getBoundingClientRect(),i=bs();r=s&&s.width>0?Ba(Sr(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&eL(e,t,n,o)}}function U5(e,t,n,o){const r={sorte:"case",id:o};if(!ml(e,r)){e.aCacher.push({piece:r,des:t});for(const s of oL(r,bs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:bo(i,a,t,{sorte:"bandeau"},n,Yn(l.height))})}}}function bs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function SU(){return zl(l.gcT,!1)}function qx(e){const t=new Set(c$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function EU(e,t,n){const o=B6(Math.max(0,l.lives),qx(e));return o.length?(eL(e,t,n,o[0]),!0):!1}function eL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Sf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=bs();e.pieces.push({sorte:"coeur",p:bo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Yn(l.height)),rang:o,larg:s.width,couleur:rL(getComputedStyle(r).color)??Ql})}function Eg(e,t,n,o){const r=Ef(o);e.aCacher.push({piece:o,des:t});const s=r?$p(r.n,r.i):null;if(!s)return;const i=bs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:bo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Yn(l.height)),ch:s.ch,police:Cx(s.st),couleur:_0(gi(s.st.color)??Vn(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function tL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<$e.fil.vide)return;const f=bs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(dO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,SU(),Yn(U.hauteur),n==="bleue"?hi:Ul,U.largeur>0?PU(Sr()):void 0))}const PU=e=>(t,n)=>Math.min(Bh,Ba(e,t,n));function TU(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=kk(t,r)*$e.fil.effrite.grain/2,v=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:bo(a,c,r,{sorte:"cadre"},s,t.s,Pi(v)),poly:Ja(v),v:0,encre:gi(t.couleur)??Vn(t.couleur),terne:Vn(He)})}function Q5(e,t){return Mr(e)||!!e.gc&&t>=e.gc.tb}function DU(e,t,n){const o=$e.eclats,r=pe/o.mur,s=o.bout*r,i=Yn(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||ns(b)||Q5(b,t)))for(const w of hs(b,l.height)){const[A,C,S,L]=w.rect;(c(A)||c(S))&&L-C>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||ns(b)||b.bouncy||b.libre||Q5(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,w,A,C]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const S=n()<.5;d=(c(b)&&(S||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,C-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*cl(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Uf(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=Qf(f),A=Math.floor(n()*4),C=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:C),h=b+(A===2?-w:A===3?w:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Ja([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,v=(g[1]+g[3]+g[5])/3,M=ys();e.pieces.push({sorte:"eclat",p:bo(y+U.origine.x,v+U.origine.y,t,{sorte:"bordDeMur"},n,i,Pi(g)),poly:g.map((b,w)=>b-(w%2?v:y)),v:$e.elan*m,encre:Vc(Vn(J),M),terne:Vc(Vn(He),M)})}function BU(e,t){const n=eU(t),o=Ix();if(!n.length&&!o||ne())return;const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return;let s=l.birdX,i=l.birdY,a=1,c=0;if(r!=="montee"){const E=Mx(t,{x:l.birdX,y:l.birdY},xx(!1));if(!E)return;s=E.x,i=E.y,a=E.echelle,c=E.roule}const u=Wl(),f=1-c,d=Math.cos(u.rot*f),h=Math.sin(u.rot*f),p=(1+(u.sx-1)*f)*a,m=(1+(u.sy-1)*f)*a,g=tU(c,u.queue),y=ts(),v=1-(1-ys())*y,M=Vc(Vn(J),v),b=Vc(Vn(He),v),w=gi(al(wr(),y))??Vn(J),A=_0(Vc(w,v)),C=Yn(l.height),S=(E,P)=>{const T=E*p,B=P*m;return[s+T*d-B*h,i+T*h+B*d]},L=E=>{if(!nU(E.x,E.y,g))return;const[P,T]=S(E.x,E.y),B=P+U.origine.x,F=T+U.origine.y,R=E.s*a/2,q=Ja([-R,-R,R,-R,R,R,-R,R]);let $=0;const G=()=>Ze(6,E.i,50,$++);e.pieces.push({sorte:"miette",p:bo(B,F,t,{sorte:"zephyr"},G,C,Pi(q)),poly:q,encre:M,terne:b,lisere:A})};for(const E of n)e.noirZephyr.has(E.i)||L(E);o&&RU(e,t,S,L)}function RU(e,t,n,o){const r=Sr();for(const c of qp){if(c.tb<=t||e.noirZephyr.has(c.i))continue;const[u,f]=n(c.x,c.y);Da(r,u,f)>t||(e.noirZephyr.set(c.i,t),o(c))}const s=sl(t),i=_p(s),a=jf(s);for(let c=0;c<2;c++){const[u,f]=i[c],d=Fx[c];for(let h=0;h<d.length;h++){const p=100*c+h;if(e.noirYeux.has(p))continue;const[m,g]=n(u+d[h].u*a,f+d[h].v*a);Da(r,m,g)<=t&&e.noirYeux.set(p,t)}}}function FU(e,t,n){const o=nL(t);if(!(!o||ne()))for(const r of o.segs)r.vole&&r.tb===t&&IU(e,t,n,r,o)}function nL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Qc-1)return null;const n=l.gcCadre,o=U.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=$U(n,e)}function $U(e,t){const n=U.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:dF),c=e?.encre??(s&&gi(s.borderTopColor))??Vn(J),u=Vc(Vn(He),ys()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=bs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=hF(m,Math.max(0,p-a/2),$e.cadre.pas),y=Sr();d=mF(g,(v,M)=>Ba(y,v,M),Qc,j8),e&&(d=gF(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function IU(e,t,n,o,r){const s=Ja(yF(o,r.largeur));e.pieces.push({sorte:"eclat",p:bo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Yn(l.height),Pi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function qU(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function ml(e,t){return a$(t)||e.aCacher.some(n=>qU(n.piece,t))}function N5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function j5(e,t,n){const o=$p(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Cx(o.st),couleur:_0(gi(o.st.color)??Vn(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function oL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Ef(e),o=n?j5(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Sf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...N5(o,t),rang:e.rang,larg:o.width,couleur:rL(getComputedStyle(n).color)??Ql}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=j5(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...N5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:_0(gi(r.borderTopColor)??Vn(J)),barres:_0(gi(r.color)??Vn(J))}]}default:return[]}}function _U(e=Math.random){Mp();const t=l.gcPremier,n=bs(),o=[],r=d=>{if(ml(t,d))return;const h=oL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=rC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Fe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ps+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ee.effondrement/Q),fait:!1}))}function OU(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||tL(e,t,r.cote);continue}if(!ml(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:bo(i,a,t,{sorte:"bandeau"},n,Yn(l.height))})}}}}function UU(){for(const e of l.gcPremier.restes)e.fait=!0}function QU(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+$e.relais?!0:(lg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function NU(e){const t=Math.max(0,l.lives);for(const n of qx(e))n>=t&&jU(e,n,!1)}function jU(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):l$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function gi(e){return xk(e)}function rL(e){const t=gi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Vn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Vc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function _0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const sL=["montee","effondrement","entree","tube","choix","retour"],ua=e=>sL.indexOf(e),GU=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function zU(){if(!Si()){if(l.gcOuverture>=0){++l.gcOuverture>=ak&&JU();return}!l.gcGarde&&Rh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&za()),l.flightFrames>=l.gcA&&!Ib(l)&&VU()}}function VU(){Si()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&za())}function JU(){Si()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=A6(Ah("tube"),!1,xr.duree),l.gcTube.avance=cL(ps),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,MU(),za())}const WU={effondrement:ps,entree:q8,tube:vr};function HU(e){l.gcPhase=e;const t=WU[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{OO(),_U(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&vp(),l.relic&&l.relic.trem===void 0&&za(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,zb(.4));break}case"entree":VO(),UU();for(const n of GU)lg({sorte:"case",id:n});lg({sorte:"nom"});break;case"tube":{Zk(),WO();const n=l.gcTube??(l.gcTube=A6(Ah("tube"),!1,xr.duree));if(E6(n,0),n.peur=Fe.zephyr.peurTube,!ne()){const o={x:l.birdX,y:l.birdY};wD(n,fk(o,xx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=U_(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,dp(),ox(),D("tawStick")?.classList.add("on");break}}function iL(e){D("taw")?.classList.toggle("cadre-casse",e)}function aL(){return D("taw")?.querySelector(".g-cadre")??null}let Pc=-1;function YU(e){const t=aL();if(e>=1){Pc>=0&&t?.style.removeProperty("border-color"),Pc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Pc&&(Pc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function Pg(){const e=ne();l.gcPhase==="retour"&&YU(H8(ms(),e)),iL(QF(l,e))}function XU(){iL(!1),Pc>=0&&aL()?.style.removeProperty("border-color"),Pc=-1}function Yu(e){for(;ua(l.gcPhase)<ua(e);)HU(sL[ua(l.gcPhase)+1])}function KU(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(Fp(e)?Pa:is)/1e3;return e.verdict*Q>=xe.encre+t}function ZU(){Op();const e=t6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const eQ=ps;function cL(e){return(ft(e)+1-ft(vr))*O.vitesse*Q}function tQ(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>eQ||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function nQ(){if(!Wb()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=O.chute-1}}function oQ(){l.gcMort=-1,l.lives=0,rs(),Ei.onDeath()}function rQ(){const e=l.gcChoix;if(!e||!Fp(e))return;const t=xe.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function sQ(e){if(!Si())return!1;l.gcT++,tQ(),ua(l.gcPhase)<ua("tube")&&(Yu(lF(l.gcT).phase),AU(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(E6(l.gcTube,cL(l.gcT)),l.gcTube.peur=sl(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(ED(t,e),t.chutes>n&&nQ(),l.gcMort>=0)return l.gcMort--===0?(oQ(),!0):!1;t.sortie>=0&&Yu("choix"),l.gcChoix&&Y_(l.gcChoix),KU()&&Yu("retour")}if(l.gcPhase==="retour"){const n=sg();if(++l.gcRetour,!n&&sg()&&rQ(),l.gcRetour>=AF)return ZU(),!1}return Pg(),!1}function xre(e){if(!(!Si()||ua(l.gcPhase)>=ua(e)||l.gcMort>=0)){if(e==="choix"){Yu("tube"),Pg();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-O.profondeur-fp(t.allure,t.fin)*Q/2);return}Yu(e),nL(),Pg()}}function Op(){JO(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,Zk(),ox(),iC(null),D("tawStick")?.style.removeProperty("opacity"),XU();for(const e of Tg)e()}const Tg=[];function Gf(e){Tg.includes(e)||Tg.push(e)}const Dg=Math.PI*2,Zd=()=>(U.hauteur||ee.ecranRef)/ee.ecranRef;function lL(e){const t=zl(0,e);return{x:t.x,y:t.y}}function iQ(e,t){const n=U.largeur,o=U.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function _x(e){if(e)return null;const t=E_(l);if(t<0||!U.largeur||!U.hauteur)return null;const n=lL(e),o=iQ(n.x,n.y),r=T_(t,o,Zd());return r?{o:r,x:n.x,y:n.y,anneaux:D_(r,o)}:null}function Jm(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const G5=new WeakMap;function aQ(e){let t=G5.get(e);return t||(t=document.createElement("canvas"),G5.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function uL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,Dg),o>0&&e.arc(t,n,o,0,Dg,!0)}function z5(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,v=r+(n-r)*h,M=s+(o-s)*h;e.save(),uL(e,r,s,a,u),e.clip();for(const[b,w,A,C]of c){const S=Math.max(b,g),L=Math.max(w,y),E=Math.min(A,v),P=Math.min(C,M);if(E-S<.5||P-L<.5)continue;const T=r+(S-r)/h,B=s+(L-s)/h;e.drawImage(t,T*p,B*m,(E-S)/h*p,(P-L)/h*m,S,L,E-S,P-L),Bp(e.canvas,(E-S)*p,(P-L)*m)}e.restore()}function fL(e,t,n,o,r,s,i){if(!s.length)return;const a=tk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];z5(e,a,t,n,o,r,g,0,Jm(o,r,g.a,g.b,t,n))}e.restore();return}const c=aQ(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=Jm(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,v]of d)c.clearRect(m,g,y-m,v-g);c.globalCompositeOperation="lighter";for(const m of s)z5(c,a,t,n,o,r,m,m.a,Jm(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",uL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,v]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(v-g)*p,m,g,y-m,v-g),Bp(e.canvas,(y-m)*h,(v-g)*p);e.restore()}function cQ(e,t,n,o){const r=At.point,s=R_(l,Zd(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,Dg);const i=Math.min(1,s.coeur/(r.coeur*Zd()));e.lineWidth=2*r.contour*Zd()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function lQ(e,t,n,o=ne()){if(l.gcOuverture<0)return;const r=_x(o);r&&fL(e,t,n,r.x,r.y,r.anneaux,!1)}function uQ(e,t,n){if(l.gcOuverture<0)return;const o=_x(ne());if(!o)return;const r=U.origine;fL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const fQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",Xu=new Map;function V5(){for(const e of Xu.keys())e.style.removeProperty("translate");Xu.clear()}function dQ(){const e=l.gcOuverture>=0?_x(ne()):null,t=e?D("lavisFond"):null;if(!e||!t){Xu.size&&V5();return}const n=t.getBoundingClientRect();for(const o of Wn(fQ)){let r=Xu.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},Xu.set(o,r),Gf(V5)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Xd(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function hQ(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ne(),n=lL(t);cQ(e,n.x-U.origine.x,n.y-U.origine.y,t)}const pQ=60,mQ=5e3;let Ox="",Bg=null,yc=null,ir=null,et=null,Ux=null,O0=null,Qx="",gl=-1/0,Rg=-1/0,fa=null,U0=!1,J5=0,W5=0,H5=!1;const co=[],Tc=[];function Fg(){et&&(et.width=0),et=null,Ux=null,O0=null,Qx="",ir=null,yc=null,Ox="",Bg=null,gl=-1/0,Rg=-1/0,fa=null,co.length=0,Tc.length=0}const gQ=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function yQ(){return gQ()&&l.gcT>=je-pQ?!0:(Ox&&Fg(),!1)}const bQ=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function dL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function Y5(e,t,n){et||(et=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);et.width=Math.max(1,Math.ceil(e*o)),et.height=Math.max(1,Math.ceil(t*o));const r=et.getContext("2d");if(!r){et=null;return}r.setTransform(o,0,0,o,0,0),Ux=n.peindre(r),O0=n.teinte,Qx=dL(O0(e/2,t/2)),ir&&oF(ir,n.astres),gl=je-1,co.length=0,Tc.length=0}const Xt=new Float32Array(8),xQ={};function vQ(e,t){const n=ir,{i0:o,i1:r}=ZR(n,gl,e);if(gl=e,r<=o||!et)return;const s=et.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Yn(t);for(let a=o;a<r;a++){const c=n.ordre[a];$8(n,c,Xt),s.moveTo(Xt[0],Xt[1]);for(let y=2;y<8;y+=2)s.lineTo(Xt[y],Xt[y+1]);if(s.closePath(),!n.envol[c])continue;KR(n,c,Xt);const u=(Xt[0]+Xt[2]+Xt[4]+Xt[6])/4,f=(Xt[1]+Xt[3]+Xt[5]+Xt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Xt[y]-u,h[y+1]=Xt[y+1]-f;for(let y=0;y<8;y+=2){const v=(y+2)%8;p+=h[y]*h[v+1]-h[v]*h[y+1]}const m=bo(u,f,d,{sorte:"ciel"},Jr(eF(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||co.push({p:m,poly:h,couleur:dL(O0?O0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function MQ(e){let t=0;for(const r of co)r.fin>e?co[t++]=r:Tc.push(r.p);co.length=t;const n=Gu.bouchee/Q;let o=0;for(const r of Tc)r.tb+r.T>e-n&&(Tc[o++]=r);Tc.length=o}function wQ(e,t,n,o){H5||(Gf(Fg),H5=!0);const r=l.gcT;if((Bg!==l.gcDefile||e!==J5||t!==W5)&&(Fg(),Bg=l.gcDefile,J5=e,W5=t,Ox=`${e}x${t}`),!ir){if(yc||(yc=XR(e,t,zl(je),xQ,M8(_e.envol*_e.densite),mQ)),r>=je){for(let i=yc.next();;i=yc.next())if(i.done){ir=i.value;break}}else if(r!==Rg){Rg=r;const i=yc.next();i.done&&(ir=i.value)}}return fa=r,U0=o,r<je||!ir?{pouls:0,peint:!1}:r>hr()&&!co.length?(et&&(et.width=0),et=null,{pouls:B5(),peint:!0}):((!et&&r<=hr()||et&&r<gl)&&Y5(e,t,n()),!o&&et&&r>gl&&vQ(Math.min(r,hr()),t),MQ(r),{pouls:B5(),peint:!0})}const AQ=[...Zr.echos,[0,wo.opacite]],CQ={x:0,y:0,e:0,rot:0,u:0,vers:0},rc=new Map;function kQ(e,t,n,o,r){const s=o.e*(1+Zr.etire*o.u*o.u)*n,i=o.e*(1-Zr.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,v=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(v,M):e.moveTo(v,M)}e.closePath()}function X5(e,t,n,o){const r=fa;let s=0;for(const i of t){if(o&&(r-i.p.tb<Zr.echoDes*i.p.T||!qk(i.p)))continue;const a=_k(i.p,r-o*i.p.T,n.x,n.y,CQ);a&&(s||e.beginPath(),kQ(e,i.poly,1,a,0),s++)}return s>0}function K5(){return!U0&&et?et:null}function LQ(e,t,n,o){const r=fa??l.gcT;if(n_(e,t,n),et){const s=e.globalAlpha;U0&&(e.globalAlpha=s*(1-bQ((r-je)/(hr()-je)))),e.drawImage(et,0,0,et.width,et.height,0,0,t,n),e.globalAlpha=s}return o&&!U0&&co.length&&SQ(e,o),Ux}function SQ(e,t){for(const s of rc.values())s.length=0;for(const s of co){let i=rc.get(s.couleur);i||(i=[],rc.set(s.couleur,i)),i.push(s)}for(const[s,i]of rc)i.length||rc.delete(s);const n=Qx||co[co.length>>1].couleur,o=e.globalAlpha,r=TR();for(const[s,i]of AQ)if(!(s&&!r)){if(e.globalAlpha=o*i,s){X5(e,co,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of rc)X5(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function EQ(){return!ir||fa===null?null:U0?fa>=hr():nF(ir,fa)}const PQ={x:0,y:0,e:0,rot:0,u:0,vers:0},Q0=[...Zr.echos,[0,wo.opacite]],Z5=new WeakMap;function TQ(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(Gu.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=BO(s.p))}return Math.min(Gu.poulsMax,e+o*Gu.pouls)}function DQ(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)OQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*Q/$e.palit;i<=0||(e.globalAlpha=i,Wm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){RQ();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Ht((r-s.p.tb)*Q/$e.efface);if(i<=0)continue;e.globalAlpha=i,Wm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}qk(s.p);for(let i=0;i<Q0.length;i++){const[a,c]=Q0[i];if(a)continue;const u=_k(s.p,r-a*s.p.T,t.x,t.y,PQ);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){FQ(i,a>0,s,u,f);continue}e.globalAlpha=c,Wm(e,s,u,f)}}$Q(e)}e.restore()}function BQ(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Qc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Ht((o-Qc)/(j8-Qc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Nx=Q0.map(()=>[new Map,new Map,new Map]),hL=new WeakMap;function RQ(){for(const e of Nx)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function FQ(e,t,n,o,r){const s=qQ(n),i=_Q(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Nx[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&hL.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+Zr.etire*o.u*o.u),d=o.e*(1-Zr.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let v=0;v<y.length;v+=2){const M=(y[v]*h-y[v+1]*p)*f,b=(y[v]*p+y[v+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function $Q(e){for(let t=0;t<Q0.length;t++){const n=Q0[t][1],o=Nx[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=Px,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?hL.get(s):void 0;u&&(e.globalAlpha=n*rt.lisereA,e.lineWidth=rt.lisere,e.strokeStyle=u,e.stroke())}}}}function Wm(e,t,n,o){const r=n.e*(1+Zr.etire*n.u*n.u),s=n.e*(1-Zr.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=Z5.get(t);i===void 0&&(i=wk(e.measureText(t.ch),t.corps,-t.h/2,t.h),Z5.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":Ik(e,0,0,t.larg,t.couleur,1,lp.cueilli,t.bord??$e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const Hm=8,e4=new WeakMap,Cd=new Map,IQ=512;function qQ(e){let t=e4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},e4.set(e,t)),t}function _Q(e,t,n){const o=Math.max(0,Math.min(Hm-1,Math.floor(n*Hm)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Cd.get(s),r===void 0){const i=o/(Hm-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Cd.size>=IQ&&Cd.clear(),Cd.set(s,r)}t.crans[o]=r}return r}function OQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*Q/$e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=kk(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const wt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],de=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],St=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Oo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function yi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Jc=1-Qt.part,t4=Math.min(Qt.passage,Qt.part/2),n1={midi:Jc/2,crepuscule:Jc,minuit:Jc+Qt.part/2},kd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:n1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:n1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:wt(e.haut),bas:wt(e.bas),encre:wt(e.encre),soleil:wt(e.soleil)}));function pL(e){let t=0;for(;t<kd.length-2&&e>kd[t+1].h;)t++;const n=kd[t],o=kd[t+1],r=Oo((e-n.h)/(o.h-n.h));return{haut:de(n.haut,o.haut,r),bas:de(n.bas,o.bas,r),encre:de(n.encre,o.encre,r),soleil:de(n.soleil,o.soleil,r)}}function zf(e){return e<=Jc?0:Math.min(Oo((e-Jc)/t4),Oo((1-e)/t4))}const mL=wt("#EEF1F5"),gL=wt("#1E2947"),UQ=de(mL,gL,Qt.haut),QQ=de(mL,gL,Qt.horizon),yL=wt("#141A33");function yl(e,t,n,o=0){const r=GQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:$g(r.haut,NQ,Dt.fonceHaut*o,Dt.encreCiel),bas:$g(r.bas,jQ,Dt.fonceBas*o,Dt.encreCiel),contraste:r.contraste*(1+.15*o)}}const NQ=wt("#0F1426"),jQ=wt("#232B45"),n4=wt(J);function $g(e,t,n,o){if(o4(n4,de(e,t,n))>=o)return de(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;o4(n4,de(e,t,a))>=o?r=a:s=a}return de(e,t,r)}function bL(e){return $g(e,yL,Dt.nuee,Dt.encreMin)}function xL(e,t){return t<=0||e.nuit<=0?e:{...e,haut:de(e.haut,bL(e.haut),SB(t))}}function GQ(e,t,n){const o=pL(e),{trou:r}=t;let s=de(o.haut,wt("#F2D6CC"),n*Wr.force),i=de(o.bas,wt("#F7E4DC"),n*Wr.force*.8),a=de(o.encre,wt("#5C1A10"),n*Wr.encre);s=de(s,wt("#D9D7CF"),r*.9),i=de(i,wt("#E6E4DD"),r*.7),a=de(a,wt("#0B0B07"),r);const c=zf(e),u=Tt.contraste*(1+.6*r)*(1-jx(t))*(1+(Qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=de(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,UQ),bas:f(o.bas,i,QQ),encre:f(o.encre,a,yL),soleil:o.soleil,contraste:u,hautJour:s}}function o1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function o4(e,t){const n=o1(e),o=o1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const zQ=pL(n1.midi).haut;function Ig(e,t){const n=(o1(e.haut)+.05)/(o1(zQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Qt.suit*(1-r4(o)/r4(t))}function r4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const vL=.28,VQ=.163;function ML(e){return 1-Qt.teinte*Math.min(1,Math.max(0,e))}function wr(){const e=kf(),t=xL(yl(U.heure,{trou:0,defi:U.etats.defi},0,e),e),n=Ig(t,vL)/ML(t.nuit);return wt(Ue).map(o=>Math.min(255,Math.round(o*n)))}function JQ(e,t){const n=((e+t)/Qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const po=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function WQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function jx(e){const{paliDefi:t,paliDedale:n}=Tt;return e.defi*(t+(n-t)*(e.dedale??0))}const Gx=667,Vf=375,wL=16,Ki=Math.ceil(Math.max(wL,fe.trait.long)*fe.rouge.couchee*1.3)+4,AL=4,HQ=Math.max(wL,fe.trait.long*1.5)+4;function YQ(e){return 1+fe.profondeur*(e-.5)}const XQ=Math.ceil(fe.gouttes*2*(1+fe.rideaux.part)),qg=10,r1=31,no=(()=>{const e=yi(r1),t=yi(r1+2);return Array.from({length:XQ},()=>{const n=fe.trait.court+e()*(fe.trait.long-fe.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(fe.plans-1,Math.floor(s*fe.plans)),kz:YQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function KQ(){const e=no.length,t=yi(r1+1),n=yi(r1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:CL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function CL(e){return fe.coups.tous*60*(.5+e())}const U={defile:0,image:0,heure:Tt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:yi(Tt.graine+1),allure:Tt.allureCalme,largeur:Gx,hauteur:Vf,pouvoirs:{bleu:0,rouge:0},pluie:KQ(),couloirs:lq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function _g(e=Date.now()){const t=e/1e3/Tt.duree;Og=Ug!==void 0?Ug:ZQ()?n1.minuit:null,U.heure=Og??t%1,U.jours=Math.floor(t)%Qt.lunaison}let Og=null,Ug;function vre(e,t=Date.now()){Ug=e,_g(t)}function ZQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function kL(e){const{monte:t,tient:n,retombe:o}=Wr;return e<0?0:e<t?Oo(e/t):e<t+n?1:1-Oo((e-t-n)/o)}function eN(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:X.active||X.injecting||l.injecting||r5()?1:0,dedale:r5()?1:0}}function tN(){const e=U.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});U.vols.push({x:U.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function nN(e,t){const n=U.hauteur,o=po[e],r=Vx(n)[e].pts,s=BL(t+U.defile*o.vit,Jx(e,n))/(n/Vf);return r[Math.min(r.length-1,Math.round(s/2))].y}function oN(){const e=U,t=yi(Tt.graine+2+l.defisGagnes),n=dn.plan,o=[.7,1,1.4][n],r=e.largeur*dn.depuis,s=Math.ceil((dn.oiseaux-1)/2)*12*o,i=Array.from({length:dn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:nN(n+1,r-m*dn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Gx*(1-dn.depuis)+40+s),u=Math.round(dn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*dn.cime,duree:u,oiseaux:i}}function rN(e,t,n){const o=n-t.rang*dn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Oo(r*3),c=dn.serre+(1-dn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(dn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Oo(o/14)*Oo((e.duree-o)/10)}}function sN(){const e=U;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ne()&&(e.feteAttente=dn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!yx()?oN():e.fete&&++e.fete.age>dn.etale+e.fete.duree&&(e.fete=null)}function iN(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Tt.allureCalme}function aN(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function LL(e,t){return{lx:e+2*Ki,ly:t+AL+HQ}}function SL(){const e=Math.min(2,U.largeur*U.hauteur/(Gx*Vf));return Math.min(no.length,Math.round(fe.gouttes*e*(1+AB())))}function cN(e){const t=e/fe.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return fe.penche+fe.sautes*n}function Qg(e,t){return Oo((e-t*fe.tour)/(1-fe.tour))}function lN(){const e=U.pluie,t=fe.coups.largeur*(.7+.6*e.alea());e.coups.push({x:U.largeur+Ki+t*.5,w:t,a:fe.coups.force*(.6+.4*e.alea()),v:fe.coups.vitesse*(.8+.4*e.alea())})}function EL(e){let t=0;for(const n of U.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function PL(e){const t=fe.rideaux.largeur,n=(e+U.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+U.image*7e-4)}function uN(e,t){let o=0;for(let r=0;r<48;r++)o+=PL(e+(r+.5)/48*t);return o/48}function Ym(e){const t=(e+.5)/fe.plans,n=fe.profondeur;return{encre:Math.min(.95,fe.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function TL(){return Math.min(no.length,Math.ceil(SL()*(1+fe.rideaux.part))+qg)}function fN(e){const t=U,n=t.pluie,o=1/(fe.fondu*60),r=aN();for(const v of["bleu","rouge"])t.pouvoirs[v]+=Math.max(-o,Math.min(o,r[v]-t.pouvoirs[v]));const s=cN(t.image),i=.55+.45*V6(),a=(jb()-Z.penteMin)/(Z.penteMax-Z.penteMin),c=fe.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=LL(t.largeur,t.hauteur),d=ne();!d&&--n.prochainCoup<=0&&(lN(),n.prochainCoup=CL(n.alea));for(const v of n.coups)v.x-=v.v;n.coups.length&&(n.coups=n.coups.filter(v=>v.x+2.5*v.w>-Ki)),d&&(n.coups=[]),n.rideau+=s*1.7+fe.emport*e;const h=SL(),p=uN(-Ki,u),m=d?0:fe.flotte.ampleur*.55,g=Math.PI*2/(fe.flotte.rythme*60),y=TL();for(let v=0;v<y;v++){const M=no[v],b=Qg(t.pouvoirs.bleu,M.tour),w=Qg(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,C=n.x[v]*u-Ki,S=n.coups.length?EL(C):0,L=1.7*(1+2*fe.ecartVitesse*(M.v-.5))*M.kz*(1+.45*S),E=s+fe.ecartPente*.3*M.dp+.9*S,P=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,B=A*L+w*i*T,F=A*(P-E*L)-w*i*c*T,R=A*(1+fe.profondeur*(1.2*M.z-.6))+w,q=F+(b*fe.bleu.remonte-R*fe.emport)*e,$=n.x[v]+q/u,G=n.y[v]+B/f;n.x[v]=$-Math.floor($),n.y[v]=G-Math.floor(G),n.bleu[v]=b,n.rouge[v]=w,n.couche[v]=B>.01?F/B:0;const _=fe.rideaux.part*(PL(n.x[v]*u-Ki)-p);n.vis[v]=Math.max(0,Math.min(1,(h*(1+_)+qg/2-v)/qg))}}function dN(){const e=U;e.image++;const t=1/(Tt.passage*60),n=eN();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Wr.monte+Wr.tient+Wr.retombe&&(e.coupAge=-1)),e.allure+=(iN()-e.allure)*Tt.lissage;const o=e.allure*(1-Tt.freinDefi*e.etats.defi);e.defile+=o,e.heure=Og??e.heure+1/(Tt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Qt.lunaison);const r=yx();wB(zf(e.heure),e.largeur,e.defile,r),!ne()&&e.alea()<Tt.vols/3600&&!r&&tN();for(const s of e.vols)s.x-=.35+o*po[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),sN(),fN(o),dq(e.couloirs)}let Tr=null;function zx(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function s4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Ld=null;function Vx(e){if(Ld&&Ld.H===e)return Ld.plans;const t=yi(Tt.graine),n=po.map((o,r)=>{const s=WQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Ld={H:e,plans:n},n}const hN=14,pN=e=>(30+150*(1-Tt.brume))*(e/375),mN=()=>.06+.3*(1-Tt.brume);function gN(e){return 1+Tt.flou*e.flouMul*.5}function yN(e,t,n){const o=gN(e),r=zx(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])s4(i,a,h,0,n),i.fill();const c=hN,u=pN(n),f=mN(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])s4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const v=i.createLinearGradient(p,0,p+m,0);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,`rgba(0,0,0,${g})`),v.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=v,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function bN(e,t){if(Tr&&Tr.W===e&&Tr.H===t)return Tr;const n=zx(e,t);if(!n)return null;let o=Tr&&Tr.H===t?Tr.masques:null;if(!o){const r=Vx(t);o=[];for(let s=0;s<po.length;s++){const i=yN(po[s],r[s],t);if(!i)return null;o.push(i)}}return Tr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Tr}let Sd=null;function DL(e){if(Sd&&Sd.H===e)return Sd.m;const t=e/Vf,n=Vx(e),o={vit:po.map(r=>r.vit),periode:po.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Sd={H:e,m:o},o}function Jx(e,t){return po[e].periode*(t/Vf)}const BL=(e,t)=>(e%t+t)%t;function Wc(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Jx(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-BL(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=St(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let Xm=null;const Km=new WeakMap;function RL(e){if(!Km.has(e)){if(!Xm){const t=zx(160,160);if(!t)return null;const n=yi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Xm=t[0]}Km.set(e,e.createPattern(Xm,"repeat"))}return Km.get(e)??null}const xN=wt(hi),vN=wt(Ul);function FL(e,t,n,o){const r=U.pluie,s=TL(),{lx:i,ly:a}=LL(t,n),c=A=>r.x[A]*i-Ki,u=A=>r.y[A]*a-AL,f=(A,C,S=1)=>{const L=c(A),E=u(A);e.moveTo(L,E),e.lineTo(L-r.couche[A]*C*S,E-C)},d=iq(),{x:h,y:p}=U.origine,m=A=>!!d?.dedans(c(A)-h,u(A)-p,no[A].l*no[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=HC();if(y>=1)return;const v=y>0?A=>r.vis[A]*(1-Qg(y,no[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<fe.plans;A++){const{encre:C,epaisseur:S}=Ym(A);e.lineWidth=S,e.strokeStyle=St(o,C),e.beginPath();for(let L=0;L<s;L++){const E=no[L];E.plan===A&&v(L)===1&&g(L)&&!m(L)&&f(L,E.l*E.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=St(o,C*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const E=no[L];E.plan===A&&v(L)===1&&g(L)&&m(L)&&f(L,E.l*E.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const C=v(A);if(C<=0||C>=1||!g(A))continue;const S=no[A],{encre:L,epaisseur:E}=Ym(S.plan),P=m(A)?1-(d?.k??0):1;P<=0||(e.lineWidth=E,e.strokeStyle=St(o,L*C*P),e.beginPath(),f(A,S.l*S.kz,P),e.stroke())}if(U.pouvoirs.bleu<=0&&U.pouvoirs.rouge<=0)return;const M=de(o,xN,fe.pigment),b=de(o,vN,fe.pigment),w=fe.bleu.point;e.strokeStyle=St(b,fe.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&v(A)===1&&f(A,no[A].l);e.stroke(),e.fillStyle=St(M,fe.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||v(A)!==1)continue;const C=c(A),S=u(A);e.moveTo(C+w,S),e.arc(C,S,w,0,7)}e.fill();for(let A=0;A<s;A++){const C=r.bleu[A],S=r.rouge[A],L=v(A);if(L<=0||C===0&&S===0||(C===1||S===1)&&L===1)continue;const E=no[A],P=Ym(E.plan),T=1-C-S,B=de(de(o,M,C),b,C<1?S/(1-C):0),F=L*(T*P.encre+C*fe.bleu.encre+S*fe.rouge.encre),R=E.l*(T*E.kz+S);R>.3&&(e.strokeStyle=St(B,F),e.lineWidth=T*P.epaisseur+C*.7+S*.9,e.beginPath(),f(A,R),e.stroke()),C>0&&(e.fillStyle=St(B,F),e.beginPath(),e.arc(c(A),u(A),Math.max(.35,w*C),0,7),e.fill())}}function MN(e,t,n,o){const r=t.k;e.strokeStyle=St(o),e.lineWidth=1.2*r,e.lineCap="round";const s=U.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function wN(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=rN(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=St(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function $L(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Jc));return{sx:e*.72,sy:t*(.42-.22*o+.3*zf(n)),mx:e*.2,my:t*.2}}function AN(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function CN(){return!!l.dlLab||yx()||l.gcOuverture>=0}function kN(){const e=ne()?0:kL(U.coupAge),t=yl(U.heure,U.etats,e,kf());return[...t.bas,...t.encre,255*jx(U.etats),...Xq(l,EQ())]}function LN(e){return e<.7?Oo(e/.7):Oo((1-e)/.3)}function IL(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Hc(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=IL(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,St(r,.55*Tt.brume*LN(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function SN(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),FL(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function EN(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=IL(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Hc(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function PN(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=po[n],d=U.defile*f.vit,h=de(r,s,Math.min(1,i*f.prof));if(a){const w=PF(n,o);if(w<=0)return;Wc(e,t,n,d,h,0,w),Hc(e,f,c,u,r,w);return}const p=DL(u),m=u/yg,g=EF(n,o,c,u,Oq(p,n)*m);if(!g)return;if(g.sec){Wc(e,t,n,d,h),Hc(e,f,c,u,r);return}const y=ye.monts,v=de(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=de(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:Jx(n,u),crete:w=>_q(p,n,w/m)*m,perle:M,grain:null};Wc(e,t,n,d,v,0,1,w=>a_(w,c,u,{...b,grain:RL(w)},g)),Hc(e,f,c,u,r,g.brume)}function qL(e,t,n,o,r,s,i,a){const c=U,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:v,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,St(g)),w.addColorStop(1,St(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=zf(c.heure),{sx:C,sy:S,mx:L,my:E}=$L(n,o,c.heure);if(A<.99&&(e.fillStyle=St(de(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(C,S,46*p,0,Math.PI*2),e.fill()),m>.01&&Qt.lueur>0){const T=Qt.lueurPortee*p,B=e.createRadialGradient(L,E,6*p,L,E,T);for(let F=0;F<=8;F++)B.addColorStop(F/8,St(N0,.55*Qt.lueur*m*Math.pow(1-F/8,2)));e.fillStyle=B,e.fillRect(L-T,E-T,T*2,T*2)}const P=de(y,v,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=St(de(P,N0,m)),AN(e,L,E,16*p,JQ(c.jours,c.heure)),e.fill(),j2(e,n,o,u,p,1),Wc(e,t,1,c.defile*.04,de(y,v,Math.min(1,b*.35)),o*.7),$B(e,n,o,u,bL(g),a,c.defile,c.image),e8(e,u,p,0,y,c.defile,f),w}const Zm=8;function TN(e,t,n,o,r,s,i){const a=U,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=zf(a.heure),{sx:y,sy:v,mx:M,my:b}=$L(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,C=de(f,h,(1-r*.7)*(1-s*.6)),S=.7*(1-g),L=de(de(f,d,Math.min(1,p*1.7)*(1-r*.7)),N0,c),E=Qt.lueurPortee*m;return{peindre:P=>qL(P,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(P,T)=>{const B=(Math.min(Zm-1,Math.floor(Math.max(0,T/n)*Zm))+.5)/Zm;let F=de(u,f,B);w>0&&Math.hypot(P-y,T-v)<w&&(F=de(F,C,S));const R=Math.hypot(P-M,T-b);return c>.01&&Qt.lueur>0&&R<E&&(F=de(F,N0,.55*Qt.lueur*c*Math.pow(1-R/E,2))),R<16*m&&(F=L),F},astres:{sx:y,sy:v,rs:w,mx:M,my:b,rl:A}}}function DN(e,t,n){if(t<1||n<1)return;const o=bN(t,n);if(!o)return;const r=U,s=ne(),{trou:i}=r.etats,a=jx(r.etats),c=a/Tt.paliDedale,u=s?0:kL(r.coupAge),f=kf(),d=yl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,v=L_(n,r.defile,()=>DL(n),s),M=yQ()?wQ(t,n,()=>TN(o,t,n,u?yl(r.heure,r.etats,0,f):d,c,i,f),s):null,b=t_(e,t,n,r.origine,TQ(M?.pouls??0,s));if(b?.couvre){e.save(),o_(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Dt.defi*r.etats.defi),C=kB(A,w),S=M?.peint?LQ(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):qL(e,o,t,n,d,{lueurs:C,attenue:A},{ef:c,et:i},f),L=l.gcPhase==="retour"?ms():null;for(let T=0;T<po.length;T++){const B=po[T];if(L!==null)PN(e,o,T,L,m,g,y,s);else if(!v)Wc(e,o,T,r.defile*B.vit,de(m,g,Math.min(1,y*B.prof))),Hc(e,B,t,n,m);else if(!v.parti[T]){const R=de(m,g,Math.min(1,y*B.prof)),{dec:q,opacite:$}=v,G=K5();Wc(e,o,T,q[T],R,0,$[T],null,G),G?EN(e,o,B,m,$[T],G):Hc(e,B,t,n,m,$[T])}const F=de(m,g,Math.min(1,y*(B.prof+.25)));for(const R of r.vols)R.plan===T&&MN(e,R,n,F);r.fete&&r.fete.plan===T&&wN(e,r.fete,de(m,g,Math.min(1,y*(B.prof+.25)*dn.encre))),T===0?(j2(e,t,n,C,w,.35),e8(e,C,w,1,m,r.defile,A)):T===1&&j2(e,t,n,C,w,.12)}const E=y/(1-a)*gn.encre;if(xq(e,{ox:r.origine.x,oy:r.origine.y,ciel:S,teintes:po.map(T=>St(de(m,g,Math.min(1,E*T.prof)))),image:r.image}),!s){const T=de(de(m,g,Math.min(1,y*1.8)),_h,.5*LB(C)),B=v?K5():null;B?HC()<1&&SN(e,o,T,B):FL(e,t,n,T);const F=de(m,g,Math.min(1,y/(1-a)*1.8));vq(e,r.couloirs,r.origine.x,r.origine.y,R=>St(F,R))}const P=RL(e);if(P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),b){BQ(e,s),DQ(e,b.sphere,s);const T=vx(l,s);v_(e,t,n,b.sphere,T),r_(e,b,t,n,St(g)),M_(e,t,n,b.sphere,T)}if(lQ(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*Wr.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*Wr.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}L!==null?c_(e,t,n,L,p,m,N0,s):b&&ZC(e,b,t,n),e.restore()}const N0=wt(Ue),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Wl(){return jD(l.smokeTimer,l.agite,l.penche)}function BN(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function RN(e){const[t,n]=YD(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function FN(e){const t=Wl(),[n,o]=e==="queue"?RN(t.queue):XD[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function i4(e,t,n,o,r){const[s,i]=FN(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function $N(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),i4("queue",o.queue,Pe.vie,Pe.eventail,n);const r=BN(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);i4(r.de,o.filPointe,i,a,n)}function bl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Wx(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function _L(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function OL(e){return 1-Wx((bl(e)-_L(e))/Pe.bascule.fondu)}function UL(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function IN(e){return Wx(UL(e))}function qN(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=_L(n);if(bl(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Hx(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,QL(n))-i),a:hp*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(bl(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function _N(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function ON(e){return U.pluie.coups.length?EL(e+(U.largeur-l.width)/2):0}function UN(){if(ne())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?_N(n):bl(n),e.depart),r=ON(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=Wx(UL(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Hx(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(bl(e),Pe.courbe))*QL(e)*(1-Pe.bascule.amincit*(1-OL(e)))}function QN(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function QL(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(bl(e),t.depart)*(2*r-1)}function NN(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let v=y.x-g.x,M=y.y-g.y;const b=Math.hypot(v,M);b<1e-6?(v=-1,M=0):(v/=b,M/=b);const w=r[m],A=Hx(w)/2;s.push([w.x-M*A,w.y+v*A]),i.push([w.x+M*A,w.y-v*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Bt=Et;function NL(e,t){const n=Bt;Bt=e;const o=t();return Bt=n,o}function tr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Ob(e),s=Ub(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Bt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Bt=h/n;const p=t();return l.birdX=f,l.birdY=d,Bt=h,p}function jL(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return Fh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return Fh(l.birdX,l.birdY,Bt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Bt+n)*(Bt+n)}function GL(){const{birdX:e,birdY:t}=l,n=Bt*.7;return[[e,t],[e-Bt,t],[e+Bt,t],[e,t-Bt],[e,t+Bt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Yx(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??pe,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of GL())if(O2(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||O2(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function jN(e){const t=I6(e);for(const[n,o]of GL())if(O2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Xx(e){return Af(e,l.height).some(([t,n,o,r])=>Fh(l.birdX,l.birdY,Bt,t,n,o-t,r-n))}function a4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Bt+t)*(Bt+t)}function GN(e,t){return Fh(l.birdX,l.birdY,Bt,e.x-t,(e.y??0)-t,t*2,t*2)}function zL(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??pe;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Be()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Be()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function zN(){Ai("ramassable");const e=l.width+22;l.relic={x:e,y:zL(e,13),s:13,bob:0,rot:0}}function VN(){Ai("ramassable");const e=l.width+22;l.braise={x:e,y:zL(e,11),s:11,bob:0,rot:0}}const Ng={taille:15,pousse:2.4};function JN(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Ng.taille}function WN(e){if(!tr(e,()=>jL(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Et+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||os(e),e.vx0=r*Ng.pousse,e.vy0=s*Ng.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function HN(){if(l.svPhase==="none"){qb(l)||(l.svTimer--,l.svTimer<=0&&YN());return}l.svT++,l.svPhase==="salve"&&l.svT>=hn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=hn.repit&&(l.svPhase="none",l.svT=0,Mf(l,"sv"))}function YN(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,za(),vp()}function XN(){return l.svPhase==="repit"}function KN(e){return Math.max(hn.intervalleMin,Math.round(e/hn.cadence))}function ZN(){return Math.max(hn.mecheMin,p8(zn(hn.pres,hn.loin)))}function ej(e){const t=e<hn.carrees,n=t?e/hn.carrees:(e-hn.carrees)/(1-hn.carrees),o=n<hn.gigognes?"gigogne":n<hn.gigognes+hn.muettes?"muette":"simple";return{carree:t,variante:o}}function tj(e,t,n,o,r=hn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function nj(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const c4={meche:ZN,hauteur:(e,t)=>tj(e,nj(),t,l.height-t)};function oj(){Ai("decor");const{carree:e,variante:t}=ej(Be());e?zd(t,c4):Gd(t,c4)}function rj(){l.bouOn=!1,l.bouT=0,l.bouPh=0,fB()}function sj(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=Z.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function VL(){ax()&&sj()}function jg(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function ij(e){return NL(Z.r,()=>tr(e,()=>e.t==="gate"?Yx(e):Xx(e)))}function JL(e){const t=e.w??pe,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Af(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Kx(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:UT})}function aj(e){const[t,n]=JL(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Nb(Math.atan2(n-l.birdY,t-l.birdX),.75),C0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function cj(e,t){const n=e.w??pe,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(Y8(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function WL(e,t){const[n,o]=JL(e),r=t.length;e.t==="couloir"?ig(e,t):cj(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),YM(a.x,a.y??0),YM(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;C0(n,o,s,0,1),Nb(Math.atan2(o-l.birdY,n-l.birdX),1),Gb(n,o,Z.trophMur),Kx(Z.ptsMur,n,o)}function lj(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||os(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*Z.r,s=l.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;Nb(Math.atan2(n,t),i?.6:.25),C0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Gb(r,s,Z.trophObjet),Kx(Z.ptsObjet,r,s))}function uj(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ns(t)||Mr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&ij(t)&&aj(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=Z.r+jg(t);r>=s||lj(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function fj(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function dj(){const e=cB().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ns(o)||Mr(o)||!fj(o))continue;if(o.t==="couloir"||o.t==="gate"){NL(t,()=>tr(o,()=>o.t==="gate"?Yx(o):Xx(o)))&&WL(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+jg(o))continue;if(i<t*Z.popDetruit){o.dead=!0,C0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Gb(o.x,o.y??0,Z.trophObjet),Kx(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||os(o),o.tnTouche=1;const a=1-i/(t+jg(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,Z.popRepit),zb(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;C0(l.birdX+Math.cos(r)*Z.r,l.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function hj(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,zb(.4)):(l.bouPh+=Z.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/Z.dur),uj(),l.bouT<=0&&(l.bouOn=!1,dj())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&WL(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));uB()}function pj(){l.slowWave=Ut.dur,l.slowGraine=Math.random()}function xl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function s1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ut,a=l.height,c=xl(e/i)*xl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function HL(e){const{veines:t,veineL:n}=Ut,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function YL(){return Ut.dur-l.slowWave}const mj=new Set(["mote","dislo","bcercle","betoile","batt"]);function XL(e,t,n,o){return xl((l.width-e)/n)*xl(t/o)}function gj(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||mj.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of hs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??pe),a=XL(o.x,i,Ut.ecluseAmont,Ut.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??pe,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=l4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=sa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:l4(r,i,c)})}return{ecluses:t,cailloux:n}}function l4(e,t,n){const o=n+Ut.caillouPad;return XL(e,t,o*Ut.caillouAmont,o*Ut.caillouAval)}function Gg(e,t,n,o,r){return e<t?xl(1-(t-e)/o):e>n?xl(1-(e-n)/r):1}function zg(e,t,n){const o=Ut;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Gg(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Gg(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Zx(t,r,n)}}function yj(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ut.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Zx(e,t,n){const o=Ut;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Gg(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function KL(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ut,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function bj(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ut,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function xj(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ut,r=bj(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=YL();let p=f;for(let v=0;v<3;v++)p=f-s1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+s1(p,u,h),y=zg(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:KL(HL(p),m,h)*Zx(u,f+y.y-g,e)})}}function vj(e,t){const{caillouPousse:n,caillouPousseR:o}=Ut;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function Mj(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Ut,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=YL();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=HL(g.ligne),v=zg(g.ligne+s1(g.ligne,g.hx,m),g.hx,t),M=yj(h*(u+(f-u)*y)*v.vite,p,v.serre),b=M.u;let w=g.hx+b,A=g.x+b;const C=w>l.width;C&&(w-=l.width,A-=l.width);const L=zg(g.ligne+s1(g.ligne,w,m),w,t).y-g.hy,E=C?L:Math.max(-2,Math.min(Ut.glisse,L));g.y+=E,g.x=A,g.hx=w,g.hy+=E,g.lum=KL(y,g.ph,m)/M.tasse;const P=g.x-l.birdX,T=g.y-l.birdY,B=P*P+T*T;if(e&&B<d&&B>.01){const F=Math.sqrt(B),R=(1-F/r)*s;g.vx+=P/F*R,g.vy+=T/F*R}e&&vj(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Zx(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function wj(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=gj();e&&(xj(t),l.slowWave--),Mj(e,t)}const ZL=Math.PI/180;function $o(e,t=0,n=1){return e<t?t:e>n?n:e}function u4(e){const t=$o(e);return t*t*(3-2*t)}function Up(e=Je.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Wt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return $o(1-(o-n)/Math.max(1,r-n))*t.fade}function Aj(e){return Je.loin*Math.pow(Je.pres/Je.loin,$o(e))}function eS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Je.pressent*Math.min(1,l.tnWarn/Ud);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Je.pressent+(1-Je.pressent)*Up())}function tS(e=!1){return e?eS():l.peur.effroi}function Cj(e,t,n=!1){const o=tS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Wt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return nS(e,t,a/u,c/u,o)}function nS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const Ku=["Non","!"],i1=.3,oS=5,rS=3.5,sS=Eb,ar=3,f4=56,d4=20;function Vg(e,t,n,o){return e*(t+n+o*i1)+Math.max(0,e-1)*2*o*i1}function kj(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*i1,i:1}),s+=t+n+3*o*i1;return r}function iS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function h4(e){if(Math.cos(e)<-.9)return!1;const t=sS+iS(e,f4,d4)+Je.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=ar+f4/2,s=ar+d4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function Lj(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Je.eventail*ZL;let c=a;if(!h4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&h4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Sj(e=Math.random){const{peur:t}=l;t.effroi+=(eS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Up();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Aj(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Je.maxi&&Lj(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Je.duree)}}function Ej(e,t,n,o){const r=$o(e.age/Je.duree),s=1+Je.grossit*e.p,i=Je.corps*s,a=t*s+2*oS,c=i+2*rS,u=1-Math.pow(1-r,3),f=u4(e.age/5),d=sS+iS(e.a,a,c)*f+Je.elan*e.loin*u;return{x:$o(e.x+Math.cos(e.a)*d,ar+a/2,n-ar-a/2),y:$o(e.y+Math.sin(e.a)*d,ar+c/2,o-ar-c/2),l:a,h:c,corps:i,echelle:f*(1+Je.rebond*Math.sin(Math.PI*$o(e.age/11))),rot:e.penche*Je.penche*ZL*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-u4((r-.6)/.4))}}function Pj(e){return e<=0?0:e<.34?1:e<.67?2:3}function aS(e,t,n,o){const r=Je.corps+2*rS,s=t-18-r<ar,i=e+12+n>o-ar;return{x:$o(i?e-12-n/2:e+12+n/2,ar+n/2,o-ar-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Tj=oS;function Dj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=$o(r-c-5,0,7);if(u<1.5)return null;const f=a?$o(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:$o(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function j0(e,t=0,n=1){return e<t?t:e>n?n:e}function e2(e){const t=j0(e);return t*t*(3-2*t)}function Bj(){return l.injecting||l.dlLock?0:Up(qt.portee)}function Rj(e){return qt.videLoin*Math.pow(qt.videPres/qt.videLoin,j0(e))}function Fj(e){return qt.cadLoin*Math.pow(qt.cadPres/qt.cadLoin,j0(e))}function $j(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Wt()*1.5,r-Eb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Ij(){return Math.floor(qt.plafond*l.avale.entree)}function qj(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Bj();o>0&&n.entree===0&&(n.entree=l.souffle);const r=Ij(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Rj(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Fj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<qt.maxi&&(n.charge=Math.max(0,n.charge-1),$j(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<qt.chute)}function _j(e){const t=j0(e.age/qt.chute),n=Wt()*rn.dessin*.7,o=qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+qt.tours*2*Math.PI*Math.pow(r,1.2),a=e2(e.age/5)*(1+.3*Math.sin(Math.PI*j0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=Eb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:qt.corps*(1+qt.grossit*e.q),echelle:a*(1-.85*e2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-e2((t-.82)/.18)}}function cS(e){return`−${e}`}function Oj(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-qt.corps,o),texte:cS(t.perdu)}}function ev(e,t=0,n=1){return e<t?t:e>n?n:e}function lS(){return Wt()*rn.dessin*1.3}function Uj(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=lS()+On.plein,o=Math.max(n+1,On.portee*Wt());return Math.pow(ev(1-(t-n)/(o-n)),On.monte)*e.fade}function Qj(e){const t=l.happe;t.age++;const n=Uj(),o=n>t.e,r=o?On.tension:On.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-On.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=ev(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Nj=-3;function jj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Nj,g=h,y=Math.hypot(m,g)||.001,v=p*Math.pow(Math.max(0,(m*t+g*n)/y),On.partie)*Math.min(1,y/8);let M=o*On.longueur*v;if(M>0){const A=Math.max(0,r-s-On.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*On.pince*f*v*(.4+.6*ev(M/10));return w-=On.courbe*M*M/28,a||(w+=On.onde*f*v*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function Gj(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return jj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:lS(),age:o.age,reduit:t})}const zj=9;function Vj(){l.serieAge=0,d$()}function Jj(){l.smoke.push({x:l.birdX-zj,y:l.birdY,vx:-1.6,vy:0,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,porte:!0})}function Wj(){const e=l.serieAge;e<0||(e%km.ecart===0&&Jj(),l.serieAge=e+1>(km.bouffees-1)*km.ecart?-1:e+1)}function Hj(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Yj(e){const t=(e%nn.cadence+nn.cadence)%nn.cadence/nn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Xj(e){return 1+nn.ampleur*Yj(e)}const p4=8;function Kj(e){const t=[];for(const n of[0,nn.anneau*nn.second]){const o=(e-n)/nn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:p4+(nn.rayon-p4)*r,encre:nn.encre*(1-Hj(o)),trait:nn.trait*(1-.6*o)})}return t}const Zj=Math.ceil(nn.anneau*(1+nn.second));function uS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const m4=8;function eG(e){const t=e/Nn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:m4+(Nn.rayon-m4)*n,encre:Nn.encre*(1-uS(t)),trait:Nn.trait*(1-.6*t)}}function tG(e){return e<0||e>=Nn.rentre?null:uS(e/Nn.rentre)}function nG(e){return e>=Nn.yeuxApres&&e<Nn.yeuxApres+Nn.yeux}const oG=Math.max(Nn.anneau,Zj,Nn.rentre,Nn.yeuxApres+Nn.yeux);function t2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function fS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Sh;if(e<t){const g=t2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*t2(h),a:f*(h<d?1:1-t2((h-d)/(1-d)))}}function rG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function sG(){if(rG())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const bc=[];function iG(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function dS(){const e=l.coeursPerdus;for(;bc.length>e.length;)bc.shift()?.remove();for(;bc.length<e.length;)bc.push(iG());e.forEach((t,n)=>{const o=fS(t.age),r=bc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function aG(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Sh.elan&&(t.glisse+=Sh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>fS(t.age)!==null)}(bc.length||l.coeursPerdus.length)&&dS()}function tv(){l.coeursPerdus=[],dS(),tR()}const cG=8;function hS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>cG,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,v=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let C=Math.max(0,Math.floor(m-b));C<=Math.min(t-1,Math.ceil(m+b));C++){const S=A*t+C;(C-m)**2+(A-g)**2>w||!c(S)||(a[S]=y,v.push(S))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),C=g-Math.floor(w/2);for(let S=Math.max(0,C);S<Math.min(n,C+w);S++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const E=S*t+L;c(E)&&(a[E]=y,v.push(E))}}u.push(v),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,v=1/0,M=-1/0,b=-1/0;for(const L of h){const E=L%t,P=Math.floor(L/t);m+=E,g+=P,E<y&&(y=E),P<v&&(v=P),E>M&&(M=E),P>b&&(b=P)}const w=h.length||1,A=m/w+.5,C=g/w+.5;let S=0;for(const L of h){const E=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-C);E>S&&(S=E)}return{pixels:h,cx:A,cy:C,rayon:S+.5,x0:y,y0:v,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function lG(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const uG=2;function pS(e,t=1024){const n=uG,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function fG(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Jg(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(fG(e,t,n,o,r)),i.putImageData(a,0,0),s}function mS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const eh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function dG(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ge.lancer*(1-Math.exp(-r/Ge.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=eh(1-o/Ge.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(eh(o/.14),eh((1-o)/.45))}}function gS(e){return e*Ge.ecart}function hG(e){return gS(Math.max(0,e-1))+Ge.effrite+Ge.vie[1]}const pG={cote:40,haut:220,bas:20};function n2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const a1=new Set;function mG(){for(const e of a1)e.boucle.stop(),e.cv.remove();a1.clear()}function gG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function yS(e,t,n){if(gG())return!1;const o=Ak(e,pG);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let P=0;P<c.length;P++)f.push(u[P]*i+c[P]);const{morceaux:d}=hS(a,i,o.ch,f,{forme:"rond",petite:Ge.petite*s,grande:Ge.grande*s},Math.random),h=mS(a,i,f,o);if(!h||!d.length)return!1;const p=pS(d),m=Jg(a,i,d,p);if(!m)return!1;const g=[];d.forEach((P,T)=>{const B=P.cx/s,F=P.cy/s,R=lG(P.cy,o.lignes),q=o.lignes[R],$=q?(q.haut+q.bas)/2/s:F,G=(o.gauche+o.droite)/2/s,_=Math.atan2(F-$,B-G)+(Math.random()-.5)*.8,W=Ge.eclat[0]+Math.random()*(Ge.eclat[1]-Ge.eclat[0]),H=Math.max(1.2,2*P.rayon/s),K=eh((H-Ge.petite)/Math.max(.5,Ge.grande-Ge.petite));g.push({b:{x:B,y:F,d:H,depart:gS(R)+Math.random()*Ge.effrite,vie:Ge.vie[0]+Math.random()*(Ge.vie[1]-Ge.vie[0]),ex:Math.cos(_)*W,ey:Math.sin(_)*W,vitesse:Ge.montee*(.7+.6*K)*(.85+.3*Math.random()),balance:Ge.balance*(.5+.5*K)*(.7+.6*Math.random()),rythme:Ge.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:P,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=P=>P.pixels.length<s*s,v=mn(n2("--muted"),Ge.cerne.gris),M=mn(n2("--bad"),Ge.cerne.faux),b=n2("--surface"),w=mn(b,Ge.reflet),A=mn(b,0),C=hG(o.lignes.length);let S=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:P,m:T,place:B,faux:F}of g){const R=dG(P,S);if(!R)continue;const q=P.d*R.s/2;if(R.encre>0){r.globalAlpha=R.encre;const W=T.x1-T.x0+1,H=T.y1-T.y0+1,K=W/s*R.s,se=H/s*R.s;r.drawImage(m,B.x,B.y,W,H,R.x+(T.x0/s-P.x)*R.s,R.y+(T.y0/s-P.y)*R.s,K,se)}if(y(T)||R.cerne<=0)continue;r.globalAlpha=.9*R.cerne;const $=R.x-.36*q,G=R.y-.4*q,_=r.createRadialGradient($,G,0,$,G,q*.6);_.addColorStop(0,w),_.addColorStop(.6,w),_.addColorStop(1,A),r.fillStyle=_,r.beginPath(),r.arc(R.x,R.y,q,0,Math.PI*2),r.fill(),r.strokeStyle=F?M:v,r.lineWidth=.75,r.beginPath(),r.arc(R.x,R.y,Math.max(.1,q-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},E={boucle:null,cv:o.cv};return E.boucle=ki({step(){S+=1e3/Hn;for(const P of g)P.parti||S<P.b.depart||(P.parti=!0,h.retirer(P.m));return S<C?!0:(E.boucle.stop(),E.cv.remove(),a1.delete(E),!1)},draw:L}),Ck(o,n),L(),a1.add(E),E.boucle.start(),!0}let Me=null,bS=null,Qp=0,qs=0,Np=!1,c1=1,Wg=[],th=0;const xS=560,vS=320,yG=xS+vS,MS=1e3;function G0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function bG(e,t){LS(),Qp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();bS=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=ll(t),s.style.setProperty("--mult-l",`${MG(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),kh.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;G0(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function xG(){return Me}function wS(e,t){Me&&(Me.classList.add("en-paire"),G0(Me,e,t))}function vG(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&wS(t.left+t.width/2,t.top)}function MG(e){return Math.max(ll(Math.max(1,e)).length,...tC.map(t=>ll(t).length))}function wG(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,G0(Me,n.left+n.width/2,n.top)}function AG(){return bS}function CG(){Me?.classList.add("withmult")}function AS(e){if(Np){c1=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=ll(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!jp()&&(n.offsetWidth,n.classList.add("saut"))}const CS=840;function jp(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kG(e){nv(),Me&&(Np=!0,Wg=[setTimeout(()=>ov(e,!0),kh.descente+kh.lecture)])}function nv(){for(const e of Wg)clearTimeout(e);Wg=[],Np=!1,c1=1}function LG(e){kS(e),nv();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(ov(e),!0)}function ov(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++th,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==th)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Np=!1;const f=c1;c1=1,f>1&&AS(f)};if(jp()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Me!==n||r!==th)return;const f=Math.min(1,(performance.now()-c)/CS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function SG(){Me?.classList.add("acquis")}function kS(e){Qp=Math.max(0,Math.floor(e))}const EG=620;function PG(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=HA(Qp,e),r=parseInt(n.textContent??"",10)||0;if(qs&&cancelAnimationFrame(qs),qs=0,jp()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),g4(n,{nombre:5,retard:80,teinte:"faux"}),g4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/EG),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),qs=a<1?requestAnimationFrame(i):0};qs=requestAnimationFrame(i)}function TG(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Rn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function g4(e,t={}){if(jp())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Rn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Rn.min+Math.pow(Math.random(),1.6)*(Rn.max-Rn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Rn.eclatMin+Math.random()*(Rn.eclatMax-Rn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Rn.monteeMin+Math.random()*(Rn.monteeMax-Rn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Rn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Rn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Rn.etalement+50)}}function DG(){if(!Me)return;const e=Me;Me=null,yS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},MS)}function LS(){qs&&cancelAnimationFrame(qs),qs=0,nv(),th++,Qp=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function BG(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,G0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,G0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},vS)},xS)}const ct={setMult:AS,start:bG,toEl:wG,origine:AG,showMult:CG,porterFerveur:kG,valider:LG,fondre:ov,miser:kS,entamer:PG,acquire:SG,setValue:TG,bloc:xG,placer:wS,suivre:vG,evaporate:DG,kill:LS,home:BG};function SS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function y4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const ES=e=>Math.min(5,Math.max(1,e));function PS(e){return xf(Math.round(ES(e.p)))}function TS(e){return e.mode==="ressort"?e.cible:PS(e)}function RG(e,t,n){e.v=t,e.cible=xf(Math.round(ES(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function FG(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Gp(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const b4=4;function $G(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/b4;for(let i=0;i<b4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Gp(e,e.cible),!1):!0}function IG(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const qG=1/60;let Qe=SS(),Hg=null,Zu=!1,z0=!1,Yg=1,zp=0,Xg=[],DS=()=>{},Dc=null,o2=0,x4=0,sc=1,ws=[],cr=0;function rv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const sv=()=>zp*ot.repere,e0=()=>ot.ecart;function _G(e){oe(e),Xg=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Xg.push({el:n,u:t})}}function OG(){const e=D("tiLuCorps");e&&!rv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ot.vibre)}catch{}}function BS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Ju(e)),n&&(n.textContent=ll(S0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Ju(e)}, mise ${ll(S0(e))}`)}function V0(){const e=sv();for(const n of Xg){const o=IG(n.u,Qe.p,ot.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ot.fondu),i=e-o.y*e0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=PS(Qe);t!==Yg&&(Yg=t,BS(t),OG(),DS(t))}function nh(){Hg??=ki({step:()=>$G(Qe,qG,ot.raideur,ot.amorti),draw:V0}),Hg.start()}function Kg(e){if(RG(Qe,e,ot.elan),rv()){Gp(Qe,Qe.cible),V0();return}nh()}function UG(e,t){const n=e-t.getBoundingClientRect().top,o=ot.rayon,r=Math.max(-1,Math.min(1,(sv()-n)/(o*e0())));return xf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function QG(e){e.addEventListener("pointerdown",n=>{if(!(!Zu||z0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Dc=n.pointerId,Qe.mode="tire",Qe.v=0,sc=Qe.p,o2=x4=n.clientY,ws=[{t:n.timeStamp,y:n.clientY}],nh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Dc||Qe.mode!=="tire")return;const o=n.clientY-o2;for(o2=n.clientY,sc+=o*ot.sensibilite/e0(),Qe.p=y4(sc,ot.elastique),ws.push({t:n.timeStamp,y:n.clientY});ws.length>2&&n.timeStamp-(ws[0]?.t??0)>100;)ws.shift()});const t=n=>{if(n.pointerId!==Dc||(Dc=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-x4)<4){FG(Qe,UG(n.clientY,e)),rv()?(Gp(Qe,Qe.cible),V0()):nh();return}const o=ws[0],r=ws[ws.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Kg(s*ot.sensibilite/e0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{Zu&&(zp=e.clientHeight,RS(),V0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!Zu||z0)return;Qe.mode!=="tire"&&(sc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;sc-=o*ot.molette/e0(),Qe.p=y4(sc,ot.elastique),nh(),cr&&clearTimeout(cr),cr=setTimeout(()=>{cr=0,Kg(0)},130)},{passive:!1})}let v4=!1;function RS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ot.largeur}px`),t("--repere",`${sv()}px`),t("--lu-echelle",String(ot.badge)),t("--cran-echelle",String(ot.cranEchelle)),t("--cran-ms",`${ot.cranMs}ms`),t("--jouer-d",`${ot.bouton}px`),t("--jouer-y",`${zp*ot.boutonHaut}px`),t("--jouer-bord",`${ot.boutonBord}px`)}function NG(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(v4||(v4=!0,QG(t)),DS=e,zp=t.clientHeight,RS(),_G(n),Qe=SS(1),Yg=1,z0=!1,Zu=!0,BS(1),V0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function jG(){cr&&(clearTimeout(cr),cr=0),Qe.mode==="tire"&&Kg(0),z0=!0,Dc=null;const e=TS(Qe);return D("tiRoulette")?.classList.add("valide"),e}function GG(){return TS(Qe)}function zG(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function FS(){Zu=!1,z0=!1,Dc=null,cr&&clearTimeout(cr),cr=0,Hg?.stop(),Gp(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Gn.vitrail,Re=JT,bi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ko=(e,[t,n])=>bi((e-t)/(n-t)),Uo=e=>{const t=bi(e);return t*t*(3-2*t)},l1=e=>{const t=bi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Zg=e=>1-(1-bi(e))**3;function r2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function VG(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=bi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Zi=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function JG(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const M4=(1+Math.sqrt(5))/2,WG=(()=>{const e=[];for(const t of[-1,1])for(const n of[-M4,M4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),ri=e=>WG[e],iv=(()=>{const e=(r,s)=>{const i=ri(r),a=ri(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function $S(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const xc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Po=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ur=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],u1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],IS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],t0=e=>Ur(e,1/(Math.hypot(...e)||1));function w4(e,t,n,o){const r=xc(e,t),s=Math.cos(o),i=Math.sin(o);return Po(t,Po(Po(Ur(r,s),Ur(IS(n,r),i)),Ur(n,u1(n,r)*(1-s))))}function ey(e,t){const[n,o,r]=iv[e],s=[ri(n),ri(o),ri(r)].map(c=>$S(c,t.a)),i=t0(Po(Po(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function HG(e,t,n,o,r,s){const i=Re.petale,[a,c,u]=iv[e],[f,d,h]=[ri(a),ri(c),ri(u)].map(_=>$S(_,t.a)),p=(_,W)=>{const H=Ur(Po(_,W),.5);return Ur(H,1+(1/Math.hypot(...H)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),v=_=>[t.cx+_[0]*t.r*t.sx,t.cy+_[1]*t.r*t.sy],M=(_,W,H)=>{const K=t0(IS(xc(W,_),xc(H,_)));return u1(K,Po(Po(_,W),H))<0?Ur(K,-1):K},b=Math.floor(Zi(e+.5)*3)%3,[w,A,C]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],S=t0(xc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Zi(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Zi(e+.8)));let E=i.angle*o+L;Math.hypot(...w4(C,w,S,.1))<Math.hypot(...C)&&(E=-E);const P=_=>{const W=xc(_,w),H=xc(W,Ur(S,u1(W,S)));return w4(Po(_,Ur(H,i.pointe*s+i.effile*o)),w,S,E)},[T,B,F,R,q,$]=[f,d,h,m,g,y].map(P),G=(_,W,H)=>({pts:[v(_),v(W),v(H)],n:M(_,W,H)});return{faces:[G(T,R,$),G(R,B,q),G($,q,F),G(R,q,$)],bord:[T,R,B,q,F,$].map(v),bord0:[f,m,d,g,h,y].map(v),n:t0(Po(Po(f,d),h))}}function qS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function A4(e){return 1-(1-Uo(ko(Math.min(e,le.monte[1]),le.monte)))**1.65}function Hl(e,t){const n=A4(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*l1(ko(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*A4(r)}}function C4(e,t){if(t<0||t>=le.casse)return null;const n=Hl(e,t);return{x:n.cx,y:n.cy,r:n.r}}function k4(e,t){const n=Hl(e,t);return[n.cx,n.cy]}const Vp=e=>e-le.pose[0];function ty(e){const t=Vp(e);if(t<=0)return 0;const n=e-(le.casse-2*Re.souffle.periode);return Uo(t/Re.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Re.souffle.periode))}function YG(e,t){const n=Vp(t),o=n<=0?0:Uo(n/Re.murmure.entree);let r=0,s=0,i=0;for(const a of Re.murmure.vagues){const c=a.tour*n+a.ph,u=t0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=u1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Re.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function XG(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function KG(e,t){const n=Lh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function ZG(e,t){const n=le.escortes,[o,r]=e.p0,s=KG(n,t),i={...Hl(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const u=ey(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return iv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function _S(e,t,n,o){const r=Vp(o),s=Uo((o-t.arrivee)/12),i=.42+.58*l1(ko(o,le.ferme)),a=Zg((o-t.arrivee)/Re.nait),c=(Re.petale.min+(1-Re.petale.min)*ty(o))*s,u=HG(t.f,n,s,c,r,s),f=u.bord0.reduce((y,v)=>[y[0]+v[0]/6,y[1]+v[1]/6],[0,0]),[d,h,p]=YG(u.n,o),m=1+(Re.souffle.ampl*ty(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Re.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Re.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Uo(r/Re.chaos.entree)*s;u.faces.forEach((v,M)=>{const b=v.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*Zi(w))+6.28*Zi(w+.3))+.4*Math.sin(r*(.11+.05*Zi(w+.7))+6.28*Zi(w+.9)),C=Math.max(0,A-Re.chaos.seuil)/(1-Re.chaos.seuil)*y*Re.chaos.ecart,S=[(v.pts[0][0]+v.pts[1][0]+v.pts[2][0])/3,(v.pts[0][1]+v.pts[1][1]+v.pts[2][1])/3];let L=S[0]-f[0],E=S[1]-f[1];(M===3||Math.hypot(L,E)<.5)&&(L=f[0]-n.cx,E=f[1]-n.cy);const P=Math.hypot(L,E)||1,T=L/P*C,B=E/P*C;(b?e.dos:e.devant).push({pts:v.pts.flatMap(F=>{const R=g(F);return[R[0]+T,R[1]+B]}),col:t.col,a:bi(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function ez(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=Hl(t,n);for(const s of e.escortes)n>=s.arrivee&&_S(o,s,r,n);return o}function tz(e,t,n){const o=le.casse-1,r=Hl(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=_S(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function nz(e){const t=Re.feuille;e.t++;const n=Uo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Re.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function OS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function oz(e,t){const n=Re.rond;e.touche&&(e.x-=e.vent*Uo(e.t/45));const o=OS(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],C=o[(w+1)%r];o.push([(A[0]+C[0])/2,(A[1]+C[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,v=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-v*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function rz(e,t,n,o){const r=Vp(n);if(n>=le.casse||r<=10)return;const s=Re.miette,i=n-(le.casse-2*Re.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Re.souffle.periode===Re.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Hl(t,n),u=1+Re.souffle.ampl*ty(n),f=e.escortes.filter(d=>n>=d.arrivee&&ey(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=ey(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function sz(e,t,n,o,r){Number.isFinite(o)&&rz(e,n,o,r),o===le.casse&&e.escortes.length&&tz(e,n,r);for(const i of e.feuilles)nz(i),e.rond&&oz(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Re.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function iz(e,t){const n=[];for(const o of e.feuilles){const r=OS(o).flat(),s=VG(o.teinte,o.col,Uo(o.t/20));n.push({pts:r,col:s,a:bi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:JG(o.x,o.y,o.s,o.rot),col:o.col,a:bi((t.hauteur-6-o.y)/40)});return n}function az(e,t,n,o){const r=qS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=k4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*ko(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*ko(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const v=l1(ko(t,le.elan));s.th=n.th+r2(n.th,r.thTouche)*v,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*v-b*6*v,w[1]-b*4*v+M*6*v];let C=A;if(t>=le.touche[0]){const S=Zg(ko(t+1,le.touche));C=[A[0]+(r.touche[0]-A[0])*S,A[1]+(r.touche[1]-A[1])*S],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Uo(ko(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=k4(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[u[0],u[1]+Re.pese/2*f*f],p=v=>r.thTouche+r2(r.thTouche,Math.PI/2)*(1-.88**v),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const v=t-le.casse;m.cx=u[0],m.cy=u[1]+Re.pese/2*v*v,m.th=p(v),m.sx=1,m.sy=1}else{const v=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*v)*Math.exp(-v/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-v/14);let S=c+C*((A-c)*Math.cos(.24*v)+.22*Math.sin(.24*v));const L=l1(ko(t,le.raccord));S+=(c-S)*L;const E=a+w*(1-L);m.cx=i[0]+E*Math.sin(S),m.cy=i[1]+E*Math.cos(S);const P=Math.PI/2-S;m.th=P+r2(P,p(f))*.65**v;const T=w*(1-L)/b;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<le.lance[1]){const v=Zg(ko(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*v,r.touche[1]+(i[1]-r.touche[1])*v],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Uo(ko(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Uo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const J0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),at=(e,t,n)=>e+(t-e)*n,gt=e=>{const t=J0(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Bc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(gt(e/n),gt((t-e)/n)),L4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,cz=e=>Math.min(L4((e%197+197)%197),L4((e%431+431)%431-14)),Jp=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function US(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function QS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function S4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const hu=3,pu=20,f1=3.5,lz=Gn.debut,uz=Gn.arrivee,cs=Gn.vitrail.debut,W0=cs+Gn.vitrail.duree,fz=128,NS=e=>e>=W0?e-(W0-fz):e,av=e=>e>=cs&&e<W0;function Wp(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Eo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:f1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Es(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function H0(e,t){if(av(t))return az(e,t-cs,H0(e,cs-1),H0(e,W0));const n=NS(t),o=Wp(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return Es(o,s,d,at(24,i,gt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Eo(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-gt(f/30)),o.reg=Jp(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Bc(f,20,6);return Es(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-gt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Eo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=gt(f/14);return Es(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Eo(s,{tours:at(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*gt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=gt((f-9)/5);return o.q={...Eo([at(h[0],s[0],p),at(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Es(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Eo(s,{tours:1.5,extTours:gt(f/6),R:2.4}),o.peur=at(.9,.2,gt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+hu*pu){const f=n-266,d=Math.floor(f/pu),h=f%pu/pu,p=d%2?1:-1,m=c-4,g=(m-i)/hu,y=(f1-1.5)/hu,v=gt(h/.6),M=m-g*(d+v);Es(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=kt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Eo(s,{tours:1.5+y*(d+v),R:at(2.4,2.1,(d+v)/hu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+hu*pu);return Es(o,s,0,i),o.sx=1+.04*kt(u,0,6)-.05*kt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(u,1,14),o.q=Eo(s),o.reg=[0,0],o}function dz(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=S4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:lz,v:0,pose:Wp(),fumee:[],rnd:o,vitrail:XG(),chemin:null,rndVerre:S4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Rc(r),r}function hz(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Gn.suitGeste?e.geste:e.geo.centre}function pz(e){let t=0;for(const n of e.inclins)t+=n.a*Bc(e.v-n.v0,n.d,10);return t}function jS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function mz(e){const t=Wp(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=cz(n),t.reg=e.regard,e.reduit)return Es(t,r,0,o.tige),t.q=Eo(r,{tours:f1}),t.rieur=e.content||e.reactions.some(g=>gz(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=pz(e),c=o.tige,u=2.1,f=f1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const v=gt(y/6);c+=2.5*v,t.sx*=1+.06*v}else if(y<28){const v=(y-6)/22;c+=-12*Math.sin(Math.PI*v)+2.5*(1-gt(v*4)),t.sx*=1+.07*Math.sin(Math.PI*v)}else if(y<38){const v=kt(y,28,38);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const v=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*v,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*J0(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*J0(y/2)*(1-gt((y-4)/18))),u-=.3*kt(y,2,22);const v=Bc(y-22,66,14);a-=.26*v,t.oD=Math.min(t.oD,at(1,.58,v));const M=y-26;M>=0&&M<50&&(t.doute=.55*Bc(M,50,8),t.douteY=2*gt(M/12))}else if(g.type==="penche"&&y<80){const v=Bc(y,76,16);a+=.22*v;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const v=kt(y,34,42)+kt(y,68,76);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Bc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const v=kt(y,0,26);c+=2*v,t.sy*=1-.04*v,t.oG=Math.min(t.oG,1-.35*v),t.oD=Math.min(t.oD,1-.35*v),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=gt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=at(u,1.8,m),f+=.8*m,t.sx=at(t.sx,.965,m),t.sy=at(t.sy,1.02,m),t.oG=at(t.oG,.72,m),t.oD=at(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<jS(g.type))&&(t.rieur=1),Es(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Eo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function gz(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function yz(e){const t=Wp(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=gt(n/8);return t.cx=at(r.cx,i[0],a),t.cy=at(r.cy,i[1],a),t.th=at(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Eo(s)),t.reg=Jp(o[0]-t.cx,o[1]-t.cy),t}if(n<Gn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=gt((n-8)/48),f=US(i,a,c,o,u),d=QS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=at(at(Math.PI/2,h,gt((n-8)/10)),0,gt((u-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-gt((n-10)/16);return s&&m>0&&(t.q=Eo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Rc(e){if(e.mode==="arrivee"){const t=H0(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?yz(e):mz(e)}function si(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const ny=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function da(e,t=.3){return(e.rnd()-.5)*2*t}function oh(e,t,n,o){si(e,[t.cx+da(e,3),t.cy+12],n+da(e),o+da(e),{vie:20,r0:2.2,a:.32})}function E4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();si(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function bz(e,t){if(e.t<cs&&e.t%3===0){const o=ny(t);si(e,[o[0],o[1]+da(e,1.5)],-.5,0)}if(av(e.t))return;const n=NS(e.t);n===150&&si(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&oh(e,t,0,1.3),(n===328||n===332||n===336)&&si(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function xz(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?oh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?E4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?oh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&oh(e,t,.2,1),o===76&&E4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&si(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function vz(e,t){const n=e.retourU;if(n>=9&&n<13&&si(e,ny(t),-1.3*Math.cos(t.th)+da(e),-1.3*Math.sin(t.th)+da(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=ny(t);si(e,[o[0],o[1]+da(e,1.5)],-.6,0)}}function P4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-cs:1/0;if(t===0&&!e.vitrail.choisi){const n=H0(e.geo,cs-1),o=H0(e.geo,W0);e.chemin=qS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=ZG(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||sz(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function Mz(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<jS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=hz(e),o=e.pose,r=n==="joueur"?[0,0]:Jp(n[0]-o.cx,n[1]-o.cy);e.regard=[at(e.regard[0],r[0],.3),at(e.regard[1],r[1],.3)]}function wz(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-cs;if(t<Gn.vitrail.ferme[1])return null;const n=C4(e.chemin,t);if(!n)return null;const o=C4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function Az(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&P4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=uz?(e.mode="vie",e.regard=[0,0],e.pose=Rc(e)):(e.pose=Rc(e),bz(e,e.pose)),P4(e)):e.mode==="vie"?(Mz(e),e.pose=Rc(e),xz(e,e.pose)):(e.retourU++,e.retourU>=Gn.retour&&(e.mode="fini"),e.pose=Rc(e),e.mode==="retour"&&vz(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,GS(e)):e.attente--))}function GS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Rc(e)}function Cz(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function zS(e,t){e.geste=t,e.gesteDepuis=e.v}function kz(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Gn.retour-1;o<0?GS(e):e.attente=o}function Lz(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ue,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ue,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ue,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function Sz(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,pp(e,t.queue),e.fill(),Lz(e,t),e.restore()}function Ez(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=US(i,u,f,a,b),A=QS(i,u,f,a,Math.min(.999,Math.max(.001,b))),C=Jp(-A[1],A[0]),S=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+C[0]*S,y:w[1]+C[1]*S,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=J0(1-(c-13)/60,.55,1),y=M=>d[M].helice?at(1.3,2.4,J0((m-1-M)/10)):at(3,2.4,M/h)*at(1,g,Math.sin(Math.PI*M/h)),v=(M,b,w)=>{const A=d[M-1],C=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||v(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${wr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w),J)}}function Pz(e,t){e.fillStyle=He;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function Tz(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function s2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=sx(t.col),e.fill(),e.globalAlpha=1}}function Dz(e,t){const n=t.pose;Pz(e,t);const o=t.mode==="arrivee"&&av(t.t)&&t.chemin?ez(t.vitrail,t.chemin,t.t-cs):null;if(o)for(const r of o.dos)s2(e,r);if(Ez(e,n,t.geo.K0[1]),Sz(e,n),Tz(e,n),o)for(const r of o.devant)s2(e,r,r6.devant);for(const r of iz(t.vitrail,t.geo))s2(e,r)}const Vs=16,Bz=30,VS=e=>Math.max(Vs,Math.min(Bz,Math.floor(e)));let Yt=null,Ct=null,Js=null,oy=null,ry=[0,0];function Rz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Jf(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function JS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function Fz(){const e=Jf();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function WS(e,t){const n=Jf();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function HS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?WS(t.left+t.width/2,t.top+t.height/2):null}function d1(e){if(!Yt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=WS(e.clientX,e.clientY);t&&zS(Yt,t)}function YS(){if(!Yt)return;const e=HS(document.activeElement);e&&zS(Yt,e)}function $z(e){Yt&&Cz(Yt,e.signal,HS(e.cible))}function Iz(e){if(!Ct||!Js)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=VS(e.top),o=Math.round(e.width+2*Vs),r=Math.round(e.height+Vs+n),s=`${e.left-Vs}px`,i=`${e.top-n}px`;Ct.style.left!==s&&(Ct.style.left=s),Ct.style.top!==i&&(Ct.style.top=i),(Ct.width!==Math.round(o*t)||Ct.height!==Math.round(r*t))&&(Ct.width=Math.round(o*t),Ct.height=Math.round(r*t),Ct.style.width=`${o}px`,Ct.style.height=`${r}px`),Js.setTransform(t,0,0,t,t*Vs,t*n)}function qz(){const e=Yt;if(!e)return;const t=Jf();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){Yl();return}if(Js&&Ct){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};Iz(n);const o=VS(n.top);Js.clearRect(-Vs,-o,n.width+2*Vs,n.height+Vs+o),Dz(Js,e),rx(Js)}}function _z(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Jf(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const XS=ki({step(){Yt&&(Yt.vitrail.rond=Yt.vitrail.feuilles.length?_z():null,Az(Yt))},draw:qz});function Oz(){const e=Yt?wz(Yt):null;return e?{...e,x:e.x-ry[0],y:e.y-ry[1]}:null}function Uz(e,t){Yl();const[n,o]=JS();ry=[n,o];const{w:r,h:s}=Fz(),i=Nl()?Gn.coinTel:Gn.coin,a=Jf()?.r.top??125;Yt=dz({F:[e+n,t+o],K0:[i,.75],tige:Gn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:Rz()}),l.spectateur=!0,Ct=document.createElement("canvas"),Ct.className="zspectateur",Ct.setAttribute("aria-hidden","true"),document.body.appendChild(Ct),Js=Ct.getContext("2d"),oy=X.ecouter($z),document.addEventListener("pointerdown",d1,{capture:!0,passive:!0}),document.addEventListener("pointermove",d1,{capture:!0,passive:!0}),document.addEventListener("keydown",YS,{capture:!0}),XS.start()}function Qz(e,t,n){if(!Yt)return;if(!(n>0)){Yl();return}const[o,r]=JS();kz(Yt,[e+o,t+r],n/1e3*60)}function Yl(){XS.stop(),oy?.(),oy=null,document.removeEventListener("pointerdown",d1,{capture:!0}),document.removeEventListener("pointermove",d1,{capture:!0}),document.removeEventListener("keydown",YS,{capture:!0}),Ct?.remove(),Ct=null,Js=null,Yt=null,l.spectateur=!1}const tn=VT;function T4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const i2=e=>Math.abs(e)<.001?0:e;function a2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=i2(t.bx*tn.amorti),t.by=i2(t.by*tn.amorti),t.bs=i2(t.bs*tn.amorti))}function Nz(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=tn.amorti,n.by*=tn.amorti,n.bs*=tn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function jz(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*tn.biais*Math.abs(m)*i,f+=h*g*tn.biais*Math.abs(m)*i,[u,f]}function Gz(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<tn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+tn.epaisseur+o.s*.5;if(a>=c+tn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=jz(d,h,u,f,a,c),g=T4(o);g.bx+=p*tn.prise,g.by+=m*tn.prise,g.bs+=z((p*-f+m*u)*tn.prise*tn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(tn.sortieMax,c-a);if(r!==null){const m=T4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const Y0=e=>{const t=z(e,0,1);return t*t*(3-2*t)},sy=e=>1-(1-z(e,0,1))**3;function zz(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const KS=2.5*cn.depassement;function Vz(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(cn.etalement*z(o,0,1))}function Jz(e){const t=cn.elan*cn.trajet/(3+KS),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function Wz(e,t,n){const o=e.arc;if(!o)return;const r=z(t/cn.trajet,0,1),s=zz(r,KS),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*sy(r);const u=o.r0+(e.spin??.08)*cn.trajet*.6*sy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*Y0((r-.6)/.4)}function ZS(e){return 1-Y0(e/cn.trajet)}function iy(e){const t=(e+3)/cn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:cn.tache*sy(t),pigment:cn.pigment*.32*(1-Y0(t*.9-.1)),eclat:1-Y0(t*1.5)}}const eE=e=>e+cn.diffusion;function Hz(e,t){const n=cn.diffusion*.35;return Y0((e-(t-n))/n)}function Yz(e){const t=e/cn.bondPas;return t<=0||t>=1?1:1+cn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let wn=[],zi=null,n0=null;function Xz(){const e=new URLSearchParams(location.search).get("defi");return nl.find(t=>t===e)??null}function Mre(e){n0=e}function tE(){wn=[],zi=null,n0=Xz()}function Kz(){Ai("sac"),wn=Vt(nl);const e=wn[wn.length-1];if(wn.length>1&&e===zi){const t=Be()*(wn.length-1)|0;wn[wn.length-1]=wn[t],wn[t]=e}}function Zz(){return wn.length||Kz(),n0?(zi=n0,n0=null,wn=wn.filter(e=>e!==zi),zi):(zi=wn.pop(),zi)}const ay={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let eo=null,Sn=null,qn=null,Fn=null,Do=null,Kt=null;const nE=1.2,oE=1.4;let h1=2.4,cy=0,rE=0,ly=!1,sE={x:0,y:0};function eV(){Sn=null}function tV(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function rh(e,t){return`${s6} ${e}px ${t}`}function uy(e){try{e.letterSpacing=i6}catch{}}function nV(e,t,n,o){try{const r=tV(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,_T));uy(i),i.font=rh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*OT);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=rh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;uy(i),i.font=rh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const v=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&v.push([w-f/2,b-d/2]);if(!v.length)continue;const M=Math.abs(v.length-o);M<g&&(g=M,p=v,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function iE(){return Lh[Math.random()*Lh.length|0]}function oV(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,sE={x:e.x,y:e.y},l.shards=[])}function rV(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Af(o,e))t.push([r,a,c,o.w??pe]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??pe]),t.push([r,s+i/2,s+a,o.w??pe])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:iE()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function sV(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??iE()})}}function iV(){if(!eo)return;const e=z(l.shards.length,170,460),t=nV(l.injName,eo.w,eo.h,e);if(!t||!t.points.length){l.shards=[];return}h1=Math.max(1.6,t.step*.68),Sn={cx:eo.cx,cy:eo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{qn=document.createElement("canvas"),qn.width=Math.round(t.pw*nE*n),qn.height=Math.round(t.ph*oE*n),Fn=qn.getContext("2d"),Do=document.createElement("canvas"),Do.width=qn.width,Do.height=qn.height,Kt=Do.getContext("2d")}catch{qn=null,Fn=null,Do=null,Kt=null}sV(l.shards,t.points.length,l.width,l.height,sE);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=eo.cx+m[0],p.ty=eo.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=Vz(m[0],c,Math.random()),p.pose=p.depart+cn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-eo.cy,d.x-eo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}cy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),ly=fE(),rE=eE(cy)+(ly?0:cn.bondPas)}const c2=new Map;function D4(e,t){const n=`${e}${t?"+":""}`;if(c2.has(n))return c2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return c2.set(n,o),o}function aE(e,t,n,o){uy(e),e.font=rh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function aV(e){if(Sn){if(l.injPhase==="mot"){cV(e,Sn);return}l.injPhase==="tirage"&&(e.save(),aE(e,Sn,Sn.cx,Sn.cy),e.restore())}}function cV(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=iy(n-h.pose);if(p.pigment<=.005)continue;const m=D4(h.cf??J,!1);if(!m)continue;const g=h1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=D4("#000000",!0);if(!Kt||!Do||!Fn||!qn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*nE,i=t.ph*oE,a=t.cx-s/2,c=t.cy-i/2,u=eE(cy);Fn.setTransform(1,0,0,1,0,0),Fn.clearRect(0,0,qn.width,qn.height),Fn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=h1*iy(n-h.pose).rayon;p<=0||Fn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=Hz(n,u);f>0&&(Fn.globalAlpha=f,Fn.fillStyle="#000",Fn.fillRect(0,0,s,i),Fn.globalAlpha=1),Kt.setTransform(1,0,0,1,0,0),Kt.globalCompositeOperation="source-over",Kt.clearRect(0,0,Do.width,Do.height),Kt.setTransform(r,0,0,r,0,0);const d=ly?1:Yz(n-u);Kt.translate(s/2,i/2),Kt.scale(d,d),aE(Kt,t,0,0),Kt.globalCompositeOperation="destination-in",Kt.setTransform(1,0,0,1,0,0),Kt.drawImage(qn,0,0),Kt.globalCompositeOperation="source-over",e.drawImage(Do,a,c,s,i)}function cE(){D("tiScoreSlot")?.classList.remove("on"),FS(),l.tapArm=!1}function lV(){D("tawInject")?.classList.add("on")}function uV(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function fV(){cE();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}eo={cx:r,cy:s,w:n,h:o}}let ha=0,Yc=0,X0=!1;const dV=kh.attente;function lE(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function hV(e,t,n){return Math.floor(lE(e,t)*S0(n))}function uE(){ha&&clearTimeout(ha),Yc&&clearTimeout(Yc),ha=0,Yc=0}function fE(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function dE(){ha&&clearTimeout(ha),ha=0,!(X0||!l.injecting)&&(X0=!0,D("tiScoreSlot")?.classList.add("on"),Ei.onStake(Math.floor(l.souffle),Math.max(1,l.mult),S0(GG())))}function pV(e){X0&&ct.setMult(S0(e))}function mV(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(NG(pV),uE(),X0=!1,l.tapArm=!0,ha=setTimeout(dE,dV))}function B4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function gV(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function R4(e){const t=Oz();t&&Gz(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?ZS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function yV(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/IT);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=$T&&(l.relic=null,rV(),Uz(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)B4(n,.994,e,t),a2(n);if(R4(null),l.injT>=qT){fV();const n=Zz();l.chosenKey=n,l.injName=ay[n].toUpperCase(),iV(),cE(),lV(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){gV(o,n),a2(o);continue}const r=o.depart??0;if(n<r){B4(o,.95,e,t),a2(o);continue}o.arc||Jz(o),Wz(o,n-r,h1),Nz(o,ZS(n-r)),o.a=iy(n-(o.pose??0)).eclat}R4(n),n>=rE&&(l.shards=[],qn=null,Fn=null,Do=null,Kt=null,eo=null,mV())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<o6),l.injPhase!=="tirage"}function bV(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=jG();dE(),l.mise=hV(l.souffle,l.mult,e);const t=ct.valider(l.mise),n=l.chosenKey,o=()=>{if(Yc=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){Yc=setTimeout(o,400);return}Ei.onLaunch(n,e)}},r=fE()?0:ot.lancer+(t?CS:0);return r>0?Yc=setTimeout(o,r):o(),!0}function hE(){uE(),FS(),X0=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,eo=null,Sn=null,qn=null,Fn=null,Do=null,Kt=null}function xV(){const e=D("tawCanvas");if(!Sn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Sn.txt,fs:Sn.fs,fam:Sn.fam,weight:s6,track:i6,x:t.left+Sn.cx,y:t.top+Sn.cy}}catch{return null}}const ze={active:!1,dx:0,dy:0,cote:0},K0=Math.PI/180;function pE(e,t){const n=e*K0,o=t*K0;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function mE(e,t){const n=t*K0,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function gE(e){return{pitch:Math.atan2(e.y,e.z)/K0,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/K0}}function fy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function dy(e){const t=(Math.abs(e)-Hi.mort)/Hi.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Hi.courbe)}function vV(e,t){let n=dy(fy(e.roll,t.roll)),o=dy(fy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function yE(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function bE(){return(Math.round(yE())%360+360)%360}const vl=new Map;let F4=null,Vi=[],$4=0;function xE(){vl.clear(),Vi=[],ze.dx=0,ze.dy=0,ze.cote=0}function MV(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function sh(e){D("taw")?.classList.toggle("prise",e)}function wV(e,t,n=performance.now()){if(e===null||t===null)return;const o=bE(),r=gE(mE(pE(e,t),o));o!==F4&&(F4=o,Vi=[],ze.dx=0,ze.dy=0,ze.cote=0,sh(!1));let s=vl.get(o);if(!s){if(Vi.length||($4=n,sh(!0)),Vi.push(r),n-$4<Hi.prise){I4();return}s=MV(Vi),vl.set(o,s),Vi=[],sh(!1)}const i=vV(r,s);ze.dx+=(i.dx-ze.dx)*Hi.lissage,ze.dy+=(i.dy-ze.dy)*Hi.lissage,ze.cote+=(dy(fy(r.roll,s.roll))-ze.cote)*Hi.lissage,Math.abs(ze.dx)<.02&&(ze.dx=0),Math.abs(ze.dy)<.02&&(ze.dy=0),Math.abs(ze.cote)<.02&&(ze.cote=0),I4()}function I4(){ze.active||(ze.active=!0,D("taw")?.classList.add("tilt"))}let q4=!1,_4=!1,Ri=null;const p1=new Set;function O4(){_4||(_4=!0,window.addEventListener("deviceorientation",AV))}function AV(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(p1.size){const n=gE(mE(pE(e.beta,e.gamma),yE()));for(const o of p1)o(n,t)}wV(e.beta,e.gamma,t)}function m1(){if(Ri)return Ri;if(typeof matchMedia!="function"||!matchMedia(wf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(O4(),Ri=Promise.resolve(!0),Ri):(Ri=t.call(e).then(n=>(n==="granted"&&O4(),n==="granted")).catch(()=>(Ri=null,!1)),Ri)}function vE(e){return p1.add(e),()=>p1.delete(e)}function CV(e){vl.clear(),vl.set(bE(),{...e}),Vi=[],sh(!1)}function ME(){return vl.size>0}function kV(){if(q4||(q4=!0,!matchMedia(wf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){m1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||m1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Cn={u:!1,d:!1,l:!1,r:!1},kn={active:!1,dx:0,dy:0};function LV(){let e=0,t=0,n=0;const o=Cn.l||Cn.r||Cn.u||Cn.d;return kn.active?(e=kn.dx,t=kn.dy,n=e):o||!ze.active?(Cn.l&&(e-=1),Cn.r&&(e+=1),Cn.u&&(t-=1),Cn.d&&(t+=1),n=e):(e=ze.dx,t=ze.dy,n=ze.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Hp(){Cn.u=!1,Cn.d=!1,Cn.l=!1,Cn.r=!1,kn.active=!1,kn.dx=0,kn.dy=0}function U4(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Q4=!1;function SV(e){Q4||(Q4=!0,Xo(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return VL(),t.preventDefault(),!0;const n=U4(t);return n?(Cn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=U4(t);n&&(Cn[n]=!1)}),kb(Hp),kV(),PV(),EV(e),TV(e))}function EV(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function PV(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(kn.dx=0,kn.dy=0):(kn.dx=u/d,kn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}kn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,kn.active=!1,kn.dx=0,kn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function TV(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():VL()})}function ic(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:Wb()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(sG(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,Pf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:ap})),l.lives<=0?(Ei.onDeath(),!0):!1)}function DV(){const e=Math.floor(l.souffle);l.souffle=0,Au(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:ap}),l.mult>1&&(l.mult=1,Pf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Ei.onDeath()}function BV(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*_D(A0())*R6(l.width)*UF(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function RV(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*cl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function FV(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*cl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<on+s?(a=2*(on+s)-a,r<0&&(r=-r)):a>t-on-s&&(a=2*(t-on-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ns(u)||Mr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??pe;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let v,M;if(y>1e-4){const w=Math.sqrt(y);v=m/w,M=g/w;const A=s-w;i+=v*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,C=a-d[1],S=d[3]-a,L=Math.min(w,A,C,S);L===w?(v=-1,M=0,i=d[0]-s):L===A?(v=1,M=0,i=d[2]+s):L===C?(v=0,M=-1,a=d[1]-s):(v=0,M=1,a=d[3]+s)}const b=o*v+r*M;b<0&&(o-=2*b*v,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&g8(e)}const Ps={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function $V(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Ps.ecart+0,y:l.birdY+t*Ps.ecart+o,vx:e*Ps.elan,vy:t*Ps.elan,life:Ps.vie,maxLife:Ps.vie,r0:2,a:.26,glycine:n})}function N4(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=LV();HI(e,t,n);const r=!l.apercu&&!l.dlLock&&(!Yi()||sg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=Zs*(l.injecting?.45:1)*Math.min(1,n),C=b<0?ID(l.currentSpeed*l.slowMul):1,S=l.birdX,L=l.birdY;l.birdX=z(l.birdX+b*A*C,Ee,l.width-Ee),l.birdY=z(l.birdY+w*A,on+Ee,l.height-on-Ee),s=(l.birdX-S)/(Zs*C),i=(l.birdY-L)/Zs}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=GD(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=VD();r&&l.smokeTimer%Ps.tous===0&&s<-.35&&$V(1,0,c),UN(),qN();for(const b of l.smoke)b.vx===void 0?b.x-=Pe.derive:(b.x+=b.vx-(b.derive??Ps.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),$N(r,i,c),wj(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/Pb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!il("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/GT)),!l.injecting&&!l.dlLock&&!il("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/zT)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?ju.relique:l.slowActive?ju.ralenti:1;if(l.frein=QD(l.frein,u),l.slowMul=l.frein*l.bouVit,BV(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(WF(),HF(DV)||(HN(),zU(),sQ(o))))return!1;Mp(),aC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(AT-1)*b*l.tn.fade}const d=f*l.bouVit*FD(l.width,l.height)*(l.apercu?BT:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),KF();const h=l.progress+$D(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*DT),g=!l.injecting&&!Ib(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!F5());g&&!Rh(l)&&eC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=FT&&(zN(),l.relicTimer=n6)),y&&l.mult<R2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(VN(),l.braiseTimer=ET)),l.spawnTimer<=0&&(!l.injecting&&MR()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!XN()&&!Yi()&&!F5()&&(l.svPhase==="salve"?oj():CR()),l.spawnTimer=l.svPhase==="salve"?KN(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)RV(b);else if(b.bouncy)FV(b);else if(b.libre){const w=(b.plaqT??0)>0?l.tnScroll:cl(b.x);b.x+=((b.vx0??0)-l.currentSpeed*w)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:cl(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*l.slowMul,b.y=(b.y??0)+A*l.slowMul}if(hR(),XF(),YF(),hj(),OF()&&GO(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!Yi()){for(const b of l.obs)if(!(b.dead||b.inerte||ns(b)||Mr(b))){if(b.t==="gate"){if(tr(b,()=>Yx(b))&&ic())return!1;const w=b.cy??0,A=b.gap??0,C=b.w??pe;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+C/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const S=A<=80?40:A<=120?15:5;l.progress+=S,l.souffle+=S,b.flash=16,l.floats.push({x:b.x+C/2,y:w,t:`+${S}`,life:42,col:va}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+C/2,y:w-22,t:"+50",life:60,col:va}),Vj()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(tr(b,()=>jN(b))&&ic())return!1}else if(b.t==="couloir"){if(tr(b,()=>Xx(b))&&ic())return!1;!b.passe&&b.x+(b.w??pe)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,tr(b,()=>a4(b,7))&&ic())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];Q2(b).map((C,S)=>[(w[S]??4)*Math.cos(C),(w[S]??4)*Math.sin(C)]).forEach((C,S)=>{b.nested&&S===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:h3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...Ih("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,tr(b,()=>GN(b,8))&&ic())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];Q2(b).map((C,S)=>[(w[S]??8.5)*Math.cos(C),(w[S]??8.5)*Math.sin(C)]).forEach((C,S)=>{if(b.nested&&S===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:h3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...Ih("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),tr(b,()=>a4(b,(b.s??0)*.5))){b.dead=!0;const w=l.lives<(b.rare?_b:io);w&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&f$())}}else if(JN(b))WN(b);else if(tr(b,()=>jL(b))&&ic())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),aG(),eR(),l.cueillette&&++l.cueillette.age>=oG&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!Yi()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:v}=l;if(v&&!l.injecting){const b=l.currentSpeed*l.slowMul*l.tnScroll;if(v.x-=b,v.bob+=.11,v.rot+=.03,v.x<-30)l.braise=null;else if(Ix()&&mU(v,b)||v.noir)gU(v)&&(l.braise=null);else if(Y2(v))v.trem=(v.trem??0)+1,v.rot+=fr.vrille*v.trem/Math.max(1,fr.tremble),v.trem>=fr.tremble&&X8();else{const w=l.birdX-v.x,A=l.birdY-v.y,C=Et+v.s*.7;w*w+A*A<C*C&&(l.braise=null,l.mult=Math.min(R2,l.mult+1),Pf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:di}))}}else v&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Y2(M))M.trem=(M.trem??0)+1,M.trem>=Lr.tremble&&K8();else{const b=l.birdX-M.x,w=l.birdY-M.y,A=Et+M.s*.7;b*b+w*w<A*A&&l.dlPhase==="none"&&!Si()&&!Rh(l)&&Ei.onRelicCaptured()}return SR(),b$(),pU(),Wj(),Sj(),qj(ne()),Qj(ne()),F$(),mI(),yV()}let j4=null,Ji=null,G4=!1;function z4(e,t){t!==G4&&(G4=t,e?.classList.toggle("plie",t))}function IV(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==j4&&(j4=e,Ji=e.getContext("2d")),!Ji)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Ji.setTransform(s,0,0,s,0,0),Ji.clearRect(0,0,o.width,o.height),Ji.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Ts(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function cv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function V4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function hy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[V4(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(V4(e,t,o)),r}function nr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function qV(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=cv(e);return hy(e,r,0,r[r.length-1]*t)}function J4(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function W4(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:nr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function _V(e,t,n,o,r,s,i){const a=Math.min(o+Ne,t.boite.x1+r),c=Ff(e),u=[];for(let C=s;C<a;C+=3)u.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&u.push(C+r);u.push(a),u.sort((C,S)=>C-S);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,v=-1;for(const C of u){const S=C-r;if(C>=f||S>=e.xBouche){y=m.length,v=g.length,m.push(...W4(h,r,d),...J4(h,r,a).slice(1)),g.push(...W4(p,r,d),...J4(p,r,a).slice(1));break}C>f-d||(m.push([C,Bf(e,n,S)]),g.push([C,Rf(e,n,S)]))}const M=e.xPente-c+r,b=C=>C>=Lp?C:0,w=b(z(M-s,0,i)),A=b(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:v<0?g.length:v}}function OV(e,t,n,o,r,s,i){const a=u=>MC(t,u[0]-r,u[1]),c=t.grille?void 0:u=>PI(t,u[0]-r,u[1]);return yI(UV(_V(e,t,n,o,r,s,i)),Lp,!0,void 0,a,c)}function UV(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...nr(i,[0,-1],[1,0],o),...s(t,e.nH),...nr(a,[1,0],[0,1],r),...nr(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...nr(c,[-1,0],[0,-1],o),nr(i,[0,-1],[1,0],o)[0]]}function QV(e,t,n){const o=-Ne,r=e+Ne,s=-Ne,i=t+Ne,a=Math.max(0,n-Ne),c=[[o,t/2],...nr([o,s],[0,-1],[1,0],a),...nr([r,s],[1,0],[0,1],a),[r,t/2]],u=cv(c),f=u[u.length-1];return c.push(...nr([r,i],[0,1],[-1,0],a),...nr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ne-a+Math.PI*a/2}}function NV(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=QV(t,n,o),c=cv(s),u=c[c.length-1],f=(1-r)*a,d=[hy(s,c,f,i-f),hy(s,c,i+f,u-f)];for(const h of d)Ts(e,h)}function jV(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),z4(t,!1);return}e.style.display="block";const r=IV(e,t);if(!r||!Ji)return;z4(t,!0);const s=Ji,{width:i,height:a}=l;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=$f(),h=o.ploie,p=Math.max(0,r.rayon-Ne);if(c==="arrivee"){const m=ne(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Ts(s,OV(n,o,a,i,l.dlS,g,p));const y=m?1:If(n);for(const v of o.murs){const M=SC(y,v.rang);M<=.001||(s.globalAlpha=m?M:1,Ts(s,qV(v.base,m?1:M).map(([b,w])=>[b+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of Hh(o,d,f))Ts(s,m);for(const m of o.murs)Ts(s,Ea(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Ts(s,bC(g));const m=te.sortie;H4(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...Hh(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ea(g.base,g.graine,d,f,h,10),g.graine])];if(u-te.effondre<GV)for(const[g,y]of m)Ts(s,wE(g,y));l.lives>0&&u>=rr.recadre&&H4(s,i,a,r.rayon,(u-rr.recadre)/(rr.recadreFin-rr.recadre));return}}const GV=120;function H4(e,t,n,o,r){const s=Jo(r/.45),i=Jo((r-.4)/.45),a=Math.max(0,o-Ne);if(i<=0&&s>0){const c=(t/2+Ne-a)*s;for(const u of[-Ne,n+Ne])Ts(e,[[t/2-c,u],[t/2+c,u]])}i>0&&NV(e,t,n,o,i)}function wE(e,t){const n=Math.max(0,l.dlT-te.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function zV(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){WV(e,t);return}let[o,r]=Sa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ne()||!m?1:z(If(m)*1.5,0,1)}else n==="porte"?i=Jo((l.dlT/te.porte-.35)/.65):n==="effondre"&&([o,r]=wE([[o,r]],.5)[0]);if(s<=.01)return;const a=aa(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?J:Ue,p=h===J?Ue:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ue,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const VV=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function JV(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=He,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function WV(e,t){const n=l.dlT,o=te.sortie,r=ne(),s=kC(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Jo(n/30):.7;JV(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...HV(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:aa(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=aa(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=aa(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=He;for(const d of VV){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=He,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function HV(e){const[t,n]=Sa(e,e.sortie);return{x:t,y:n}}const YV=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function XV(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=He;const i=a=>r[a];for(const[a,c,u]of YV){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const py=rr,my=Ns,vn=(e,t)=>e[t];function KV(e,t){return ei.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Ed=new Float32Array(Co),Pd=new Float32Array(Co);function ZV(e,t,n){const o=t.t;if(o>=my.retraitFin)return;const r=vn(t.qx,0),s=vn(t.qy,0),i=vn(t.qx,Co-1),a=vn(t.qy,Co-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<py.accroche?1:bt((o-my.lache)/8);for(let p=0;p<Co;p++){const m=p/(Co-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Ed[p]=vn(t.qx,p)+u*g,Pd[p]=vn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Co-1,p+1),v=vn(Ed,y)-vn(Ed,g),M=vn(Pd,y)-vn(Pd,g),b=Math.hypot(v,M)||1,w=m*KV(p/(Co-1),d)/2;return[vn(Ed,p)-M/b*w,vn(Pd,p)+v/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Co;p++)e.lineTo(...h(p,1));for(let p=Co-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function eJ(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function AE(e,t,n,o){if(t.t<py.accroche||t.t>=my.mue+py.efface)return;e.save(),e.globalAlpha*=1-QB(t.t);const r=vn(t.qx,0)-t.vuX,s=vn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])eJ(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,ei.large,o);e.restore()}function tJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,ZV(e,t,n),AE(e,t,!1,n),e.restore())}function nJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,AE(e,t,!0,n),e.restore())}const Y4=Math.PI*2;function X4(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=mk(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=J,e.beginPath(),f.forEach((w,A)=>{const[C,S]=h(w,d);A?e.lineTo(C,S):e.moveTo(C,S)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[C,S]=h(A,d),[L,E]=h(A,A.z);e.moveTo(C,S),e.lineTo(L,E)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,C]=h(f[w],f[w].z);w?e.lineTo(A,C):e.moveTo(A,C)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,Y4),e.fillStyle=Ue,e.fill(),e.lineWidth=1.3,e.stroke();const v=f[p-1],[M,b]=h(v,v.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,Y4),e.fillStyle=o,e.fill(),e.globalAlpha=m}function oJ(e,t,n){const o=e.pts[t],r=o[o.length-1];return mk(e,t,n)(r,r.z)}function gy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=wx(t,c,n),f=K_(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ye.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,X4(e,t,c,f.faux?ap:J,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,X4(e,t,c,a6,3,X_(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const rJ=8,sJ=350,iJ=.0015,aJ=16,K4="Quel tunnel as-tu parcouru ?",Z4="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",cJ="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",lJ="Juste, c’était celui-là.",uJ="Non : c’était celui en vert.";function As(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function fJ(e){const t=As("div","tc");t.style.visibility="hidden",t.inert=!0;const n=As("div","tc-tete"),o=As("button","btn btn-retour tc-retour","Retour");o.type="button";const r=As("div","tc-textes"),s=As("p","tc-question",K4),i=As("p","tc-aide",Z4);r.append(s,i);const a=As("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=As("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&Ax(u,m)})),a.addEventListener("click",()=>{u&&yk(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&bk(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,v=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=Fp(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?lJ:uJ:K4,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?v:p.grand>=0?cJ:Z4;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const C=gk(p);d(a,`${M},${C}`,()=>{h(a,!M),a.disabled=!C}),c.forEach((S,L)=>{const P=L<p.pts.length&&(p.grand<0||p.grand===L)?wx(p,L,m):null,T=P?P.cx-m.x-aJ/2:0,B=P?P.caseY-m.y:0,F=p.coche===L,R=M&&L===p.choisi&&!b,q=M&&L!==p.choisi;d(S,`${!!P},${T},${B},${F},${M},${R},${q}`,()=>{h(S,!!P),P&&(S.style.transform=`translate(${T}px, ${B}px)`),S.setAttribute("aria-checked",String(F)),S.disabled=M,S.classList.toggle("faux",R),S.classList.toggle("pale",q)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,oe(t),t.remove()}}}function dJ(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[v,M]=a(p),b=C5(m,g,v,M),w=b>=0&&G_(m,g,v,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&k5(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){J_(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>rJ&&(s.glisse=!0),s.glisse&&(z_(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Ax(g,m.i);return}const v=performance.now();i&&v-i.t<sJ&&i.i===m.i?(bk(g,m.i),i=null):i={t:v,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[v,M]=a(p),b=C5(m,g,v,M);b<0||(k5(m,b),V_(m,b,Math.exp(-p.deltaY*iJ)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const CE=.05;function g1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of qp){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+CE;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function kE(e,t,n,o,r=CE,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=Fx[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-zs/2)*o-r,c+(d.v-zs/2)*o-r,zs*o+2*r,zs*o+2*r)}}e.clip()}function hJ(e,t,n,o,r){if(t.echelle<=.01)return;const s=jf(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ca){e.beginPath();for(const c of Fx[n])c.h<=r||e.rect(t.x+(c.u-zs/2)*s-.1,t.y+(c.v-zs/2)*s-.1,zs*s+.2,zs*s+.2);e.clip()}e.fillStyle=Ue,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function LE(e,t,n,o,r,s,i,a=!1){const c=oU(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=rt.lisereA,e.lineWidth=rt.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let ih=null;function pJ(e,t,n){const o=`${e.x}|${e.y}|${n}`;return ih?.cle!==o&&(ih={cle:o,ch:sU(e,t)}),ih.ch}Gf(()=>{ih=null});let Bo=null,yy=null,o0=null;const Ra=(e,t)=>({x:0,y:0,w:e,h:t});function SE(){const e={rogne:Dp(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<KO&&!ne()?{...e,balle:mJ}:e}function mJ(e,t,n,o,r){const s=l.gcT,i=o/ss;LE(e,s,t,n,i,l.height,Ue);const a=I0(s);if(!(a>=$0)){if(a<=ca){r();return}e.save(),g1(e,a,t,n,i),r(),e.restore()}}let Mn=null;function gJ(){const e=D("cassureFond"),t=U.largeur,n=U.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!Mn||Mn.canvas!==e){const s=e.getContext("2d");if(!s)return null;Mn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(Mn.l!==t||Mn.h!==n||Mn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),Mn.l=t,Mn.h=n,Mn.dpr=o);const{ctx:r}=Mn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function EE(){Mn&&(Mn.canvas.width=0,Mn.canvas.height=0,Mn=null)}function yJ(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&Tp(n)<1;if(!n||!r){EE();return}const s=gJ();if(s){if(s.translate(U.origine.x,U.origine.y),o==="effondrement"||o==="entree"){xJ(s,e,t);return}bg(s,n,Ra(e,t),SE()),bJ(s,()=>Wq(s,n,Dp()))}}Gf(EE);function bJ(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function xJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Ra(t,n),i=e.globalAlpha;if(ne()){const T=Vo(r).entree;if(T<=0)return;e.globalAlpha=i*T,bg(e,o,s,SE()),e.globalAlpha=i;return}const a=N8(r);if(a<vJ)return;const c=hl(r,!1),u=hl(Math.max(ps,r-g_),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Gl(s),d=c.r/ek(),h=Dp(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const v=(T,B)=>[f.cx+(T-c.x)/d,f.cy+(B-c.y)/d],[M,b]=v(p,m),[w,A]=v(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),bg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:u.r/d*(1+MJ),zephyr:!1,lueur:lk(r)}),e.restore();const C=h.x-u.x,S=h.x+h.w-u.x,L=h.y-u.y,E=h.y+h.h-u.y;Math.max(Math.hypot(C,L),Math.hypot(S,L),Math.hypot(C,E),Math.hypot(S,E))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const vJ=.01,MJ=.05;function wJ(e){const t=D("lavisFond")?.clientHeight||l.height;return Uh(e,t).y-U.origine.y}function AJ(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=ms();if(ne()){gy(e,o,Ra(t,n),rg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=U.origine.y;gy(e,o,Ra(t,n),1,!1,(c,u)=>TF(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function CJ(e,t){const n=l.gcChoix;if(!n)return null;const o=wx(n,n.iVrai,Ra(e,t)),[r,s]=oJ(n,n.iVrai,o);return{x:r,y:s}}let Ii={masque:"",stick:"",bandeau:""};function kJ(e,t,n){if(l.gcPhase!=="retour")return;const o=ms(),r=ne(),s=l.gcChoix,i=D("tawCanvas");if(Bo&&s&&i){const u=wJ(o),f=ye.page.masque,d=r?rg(o)<=0:u-f>=n;Bo.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(rg(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ii.masque&&(Ii.masque=h,Bo.racine.style.maskImage=h,Bo.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ii.bandeau&&(Ii.bandeau=a,iC((u,f)=>$F(u,f,o,r)));const c=(r?o>=V8.main?1:0:IF(o)).toFixed(2);if(c!==Ii.stick){Ii.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function LJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ra(t,n),s=l.gcChoix;if(!s)return!0;const i=ne(),a=Q_(o,i);gy(e,s,r,a,i);const c=D("tawCanvas");return c&&SJ(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,ah()),!0}function SJ(e){return Bo||(Bo=fJ(e.parentElement??document.body),yy=dJ(e,()=>({ch:l.gcChoix,b:Ra(l.width,l.height),ouvert:ah()})),o0=t=>{const n=l.gcChoix;if(!(!n||!ah())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")W_(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||H_(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",o0,!0),Bo.racine.addEventListener("click",t=>{ah()||(t.preventDefault(),t.stopPropagation())},!0),Bo)}function ah(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&N_(l.gcTube)}function EJ(){Bo?.retirer(),Bo=null,yy?.(),yy=null,o0&&window.removeEventListener("keydown",o0,!0),o0=null}function PJ(){EJ(),Ii={masque:"",stick:"",bandeau:""}}Gf(PJ);let x,ch=null;function Mo(e){return ch??e}function TJ(e){x=e}let ew=!1,tw=!1;function DJ(e,t){if(e===ew&&t===tw)return;ew=e,tw=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function y1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function BJ(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;y1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;y1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function PE(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function TE(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);PE(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function DE(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);PE(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function by(e,t){x.fillStyle=e;for(let n=0;n<4;n++)TE(t,n);x.fillStyle=Nf(e,.35);for(let n=0;n<4;n++)DE(t,n)}function RJ(e,t,n){x.fillStyle=e,TE(t,n),x.fillStyle=Nf(e,.35),DE(t,n)}function BE(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function FJ(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function xy(e,t){if(e.muet)return;const n=Q2(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*Xc;x.save(),x.globalAlpha=o,x.strokeStyle=J,x.fillStyle=J,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*FJ(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function Td(e){return e==="mote"?Ma:di}function $J(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-cp/2)}function RE(e,t,n,o,r,s=lp.lavis){Ik(x,e,t,n,o,r,s)}function FE(e){const{couleur:t,alpha:n}=Vd(e*Lr.terniT,Ql);return{couleur:t,alpha:n,queue:Nf(t,ei.encre),alphaQueue:n*ei.opacite}}function IJ(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=FE(e.terni);tJ(x,e,t,n)}function qJ(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=FE(e.terni);nJ(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,RE(0,0,e.largeur,t,e.a*n),x.restore())}function vy(e){const t=e.y??0;if(e.t==="bomb"){const o=Uf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Qf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function _J(e){const t=e.gc,n=Dx(e),o=l.gcT,r=e.x-t.x0,s=oi(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?va:Mo(He):Mo(J),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&nw(a.poly,r,s);x.fill();for(let a=i?pa:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||$E(HO(u))!==a||(c||x.beginPath(),nw(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/pa,x.fill())}x.globalAlpha=n,Xc=n*zk(e),(e.t==="bomb"||e.t==="bombsq")&&Xc>0&&xy(e,vy(e)),Xc=1,x.globalAlpha=1}const pa=8;function $E(e){return Math.max(0,Math.min(pa,Math.round(e*pa)))}function nw(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let Xc=1,Eu=1;function My(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?va:Mo(He);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??pe;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),by(pn(Td("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Vd(e.terni,pn(di),fr),o=n?n.couleur:pn(Td("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Vd(e.terni,pn(di),fr),o=n?n.couleur:pn(Td("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?RJ(o,s,e.branche):by(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:pn(Td("mote")),alpha:1}:Vd(e.terni,pn(Ma)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=cp,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=Mo(He);const n=I6(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=Mo(J);for(const{cote:n,rect:o}of hs(e,l.height)){const[r,s,i,a]=o,c=Rk(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=Mo(J),x.strokeStyle=Mo(J),x.lineWidth=2;const n=Uf(e);x.beginPath(),x.arc(e.x,t,n,0,7),e1(e)?x.stroke():x.fill(),xy(e,vy(e));return}if(e.t==="bombsq"){x.fillStyle=Mo(J),x.strokeStyle=Mo(J),x.lineWidth=2;const n=Qf(e);y1(e.x-n,t-n,n*2,n*2,3),e1(e)?x.stroke():x.fill(),xy(e,vy(e));return}if(e.t==="heart"){const n=e.rare?Ma:Ql,o=e.rare&&!ne()?Xj(e.battu??0):1,r=(e.s??0)*Tx*o;RE(e.x,t,r,n,1,lp.cueilli),e.rare&&(x.globalAlpha=.75*Eu,x.strokeStyle=Nf(n,.35),x.lineWidth=.8,x.beginPath(),$k(x,e.x,t,r+nn.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=Mo(J),x.strokeStyle=Mo(J),x.lineWidth=2,BJ(e)}function OJ(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function ow(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*OJ(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const rw=new WeakMap;function UJ(e){const t=Wt()*rn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*rn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=J;const i=t*LT+tx()*rn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(rw.get(e)??0)+1;rw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,ow(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,ow(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function sw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=Ue,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=J,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=J,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function IE(e,t,n=1){sw(2,-5,e,t,n),sw(2,5,e,t,n)}function QJ(){x.strokeStyle=Ue,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function iw(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=J,x.lineWidth=1,x.lineJoin="round",x.fillStyle=R0(Ue,Je.papier),y1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Dj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=Ue,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=lv(r),x.fillStyle=J,x.textAlign="left",x.textBaseline="middle";const v=x.measureText(Ku[0]).width,M=x.measureText(Ku[1]).width,b=-Vg(s,v,M,r)/2;for(const w of kj(s,v,M,r))x.fillText(Ku[w.i],b+w.x,.5);x.restore()}function lv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function NJ(){if(l.apercu)return;const{bulles:e}=l.peur,t=ne(),n=t?Pj(Up()):0;if(t?n===0:e.length===0)return;x.save(),x.font=lv(Je.corps);const o=x.measureText(Ku[0]).width,r=x.measureText(Ku[1]).width;if(t){const s=Vg(n,o,r,Je.corps)+2*Tj,i=aS(l.birdX,l.birdY,s,l.width);iw(i.x,i.y,s,i.h,Je.corps,n,0,1,1,i.tx,i.ty)}else{const s=Vg(1,o,r,Je.corps);for(const i of e){const a=Ej(i,s,l.width,l.height);iw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function aw(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=lv(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=Ue,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=J,x.fillText(e,0,.5),x.restore()}function jJ(){if(!l.apercu){if(ne()){const e=Oj(aS(l.birdX,l.birdY,0,l.width).h);e&&aw(e.texte,e.x,e.y,qt.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=_j(e);aw(cS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function GJ(){const e=l.cueillette;if(!e||ne())return;const t=tG(e.age);t!==null&&My({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ma:Ql,o=eG(e.age);for(const r of e.rare?Kj(e.age):o?[o]:[])x.strokeStyle=R0(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const ac=[2,80,87],lh=[40,171,186],zJ=[74,145,159],Z0=()=>wp(zJ),wy=[1,99,111],cw=[24,102,113],qE=[15,109,122],VJ=[171,211,235],JJ=[3,79,88],yn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,WJ=18;function sn(e,t){const n=1/(ys()||1),o=Math.min(255,(ac[0]+(lh[0]-ac[0])*e)*n),r=Math.min(255,(ac[1]+(lh[1]-ac[1])*e)*n),s=Math.min(255,(ac[2]+(lh[2]-ac[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function uv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Ws(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?rB(u,r,s):[0,0],h=e*(1+t*(.5+.5*uv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function b1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Hs(e,t=!0){const n=e.length,o=b1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=b1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function lw(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*uv(u-n*1.7,t*1.4))*o,0,1),d=b1(e,a===0?i-1:a-1,a),h=b1(e,a,c),p=e[a];x.strokeStyle=sn(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let l2=null;function HJ(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function YJ(){if(l.bouOn){const e=l.bouPh,t=Z.r,n=Z.dur-l.bouT-(ne()?0:Z.ondeImplo),o=z(n/WJ,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=Z.endWin){const b=l.bouT/Z.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,yn(Z0(),0)),h.addColorStop(.66,yn(Z0(),(.06*r).toFixed(3))),h.addColorStop(.88,yn(wy,(.18*r).toFixed(3))),h.addColorStop(1,yn(wy,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=Ws(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=sn(.06,.2*r),Hs(y),Hs(Ws(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const v=Ws(t*p,.3+a,e*.85+.6,m,g,f),M=Ws(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=sn(.22,.42*r),Hs(v),Hs(M,!1),x.fill("evenodd"),lw(v,e*.85,m,i,r,1.1),lw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*uv(w,e*.7+b*.13),C=(.86+.04*Math.sin(e*.9+b))*t,S=C+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),E=z(A*i,0,1);x.strokeStyle=sn(E,(.1+.3*E)*r),x.lineWidth=.4+.5*A,x.beginPath(),x.moveTo(Math.cos(w)*C,Math.sin(w)*C);const P=w+L,T=(C+S)/2;x.quadraticCurveTo(Math.cos(P)*T,Math.sin(P)*T,Math.cos(w+L*.4)*S,Math.sin(w+L*.4)*S),x.stroke()}l2??=HJ();for(const b of l2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=z((w-.76)/.4,0,1)*i;x.fillStyle=sn(A,(.22+.55*A)*r),x.beginPath(),x.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),x.fill()}x.restore()}else l2=null;sW(),aW(),cW(),uW()}function XJ(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ne()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=yn(Z0(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,yn(cw,0)),r.addColorStop(1,yn(cw,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const KJ={bleue:hi,rouge:Ul};function ZJ(){if(!ne())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=R0(pn(KJ[e.cote]),Number((it.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function eW(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,Z.r*.8,l.birdX,l.birdY,Z.chaleurR);return e.addColorStop(0,yn(lh,.95)),e.addColorStop(.25,yn(Z0(),.8)),e.addColorStop(.6,yn(wy,.35)),e.addColorStop(1,yn(qE,0)),e}function tW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function nW(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??pe;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function oW(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function rW(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/Z.fisDur,0,1),o=e.w??pe,r=oW(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of hs(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=sn(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function sW(){if(l.bouOnde<0||!l.bouOn||ne())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=Z.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<Z.ondeImplo){const a=l.bouOnde/Z.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Hs(Ws(f,.08,s*.9,s*.3)),x.strokeStyle=sn(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,yn(VJ,(.85*d).toFixed(3))),h.addColorStop(.5,yn(Z0(),(.45*d).toFixed(3))),h.addColorStop(1,yn(qE,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-Z.ondeImplo)/Z.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;Hs(Ws(u,.1,s*.9,s*.3)),x.fillStyle=sn(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=sn(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);Hs(Ws(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=sn(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function iW(e,t){if(e===0){BE(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function aW(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),iW(e.forme,e.s),x.globalAlpha=t,x.fillStyle=J,x.fill(),x.fillStyle=sn(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function cW(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=sn(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=He):(x.globalAlpha=1,x.fillStyle=sn(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function lW(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?yn(JJ,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function uW(){if(l.bouPop<0)return;const e=l.bouPop/G6,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(l.bouPopR*1.05-Z.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=sn(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),Hs(Ws(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=sn(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function fW(){const{braise:e}=l;if(!e)return;x.save();const t=pn(di);x.fillStyle=t;const n=e.noir?[]:Yb(e,fr);for(const r of n)x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1;const o=e.trem!==void 0&&!ne()?x8(e.trem,fr):{dx:0,dy:0};if(x.translate(e.x+o.dx,e.y+o.dy),x.rotate(e.rot),e.noir){const{pas:r,c:s}=Xk(e.s),i=r/2+.05;x.beginPath(),s.forEach((a,c)=>{Kk(e,c)||x.rect(a.x-i,a.y-i,2*i,2*i)}),x.clip()}by(t,e.s),x.restore()}function dW(){const{relic:e}=l;if(!e)return;x.save();const t=pn(Ma);if(!l.injecting){x.fillStyle=t;for(const r of Yb(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ne()?x8(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=$J(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=cp,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function hW(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=pn(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=pn(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function pW(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function mW(){if(l.shards.length){x.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of pW(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?sx(e.col):J,x.fill(),x.restore()}}x.restore()}}function gW(){if(l.pulses.length){x.save(),x.strokeStyle=J,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/o6;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function yW(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let u2=!1;function bW(){x.globalAlpha=1;for(const e of NN(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>U6(i.glycine??0,i.life/i.maxLife*OL(i)*Q6(hp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function xW(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=tF(l.gcT);if(t<=.01)return;const n=al(wr(),ts()),o=_e.lisere.largeur;for(let r=pa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ns(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?$E(Dx(a)):pa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&e1(a))!==s)){for(const u of EO(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=_e.lisere.force*t*r/pa,x.lineWidth=s?Px+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function _E(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=J,x.strokeStyle=J,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(vW()||wW()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!u2){u2=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),_E(e),x.restore(),u2=!1;return}const n=_I();if(l.dlBoule>0||n>0){TW(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const b=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/b)%2===1}const r=l.rebuildT>0?1-l.rebuildT/e6:1;if(l.rebuildT>0){x.save(),x.fillStyle=J;for(let b=0;b<11;b++){const w=b*.5712+r*.9,A=(1-r)*(30+b*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+b*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(w)*A,l.birdY+Math.sin(w)*A),x.rotate(w+r*3),BE(0,0,C),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=Wl();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const b=r-1,A=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);x.scale(A,A),x.globalAlpha*=Math.min(1,r*1.9)}const i=ne(),a=l.gcPhase==="montee"?OE(l.gcT,i):0,c=l.gcPhase==="montee"?fv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-$e.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?b=>(u.noirZephyr.get(b)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(b,w)=>(u.noirYeux.get(100*b+w)??1/0)<=f:void 0,g=a>ca||d;g&&(x.save(),g1(x,a,0,0,1,h));const y=Gj(s.rot,i);y?(x.beginPath(),KD(s.queue).forEach((b,w)=>{const[A,C]=y(b);w?x.lineTo(A,C):x.moveTo(A,C)}),x.closePath()):pp(x,s.queue),o?x.stroke():x.fill();const v=l.gcPhase==="montee"&&i?I8(l.gcT):0;if(v>.004&&!o){const b=x.globalAlpha;x.globalAlpha=b*v,x.lineWidth=mx,x.strokeStyle=al(wr(),ts()),x.stroke(),x.globalAlpha=b,x.strokeStyle=J,x.lineWidth=1.5}g&&x.restore();const M=c>ca||p;if(M){x.save();const b=l.gcPhase==="montee"?sl(l.gcT):0;kE(x,c,_p(b),jf(b),void 0,m)}if(l.stunTimer>0)x.strokeStyle=J,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const b=l.cueillette!==null&&nG(l.cueillette.age),w=l.gcPhase==="montee",A=w?sl(l.gcT):tS(i);if(b)QJ();else if(A>.01){const C=w?UE(hl(l.gcT,i),l.birdX,l.birdY,1,A):Cj(...t1(l.lookX,l.lookY),i),S=y?(L,E)=>{const[P,T]=y([L,E],On.yeux);return[P-L,T-E]}:void 0;Cf(x,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:Je.yeux),C,S)}else{const[C,S]=t1(l.lookX,l.lookY);IE(C,S,s.ouv)}}M&&x.restore(),x.restore(),x.globalAlpha=1}function OE(e,t){return e<Ga?I0(Math.max(0,e-$e.relais),t):I0(e,t)}function fv(e,t){return e<Ga?$5(Math.max(0,e-$e.relais),t):$5(e,t)}function vW(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ne(),t={x:l.birdX,y:l.birdY},n=xx(e),o=Mx(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&f2(o,0,o.alpha*(1-o.roule)),o.roule>0&&f2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=al(wr(),ts());LE(x,r,o.x,o.y,o.echelle,l.height,s);const i=$x(r)>.01;return f2(o,o.roule,o.alpha,OE(r,!1),i),i&&MW(o,t,n),!0}function MW(e,t,n){const o=l.gcT,r=sl(o),s=Wl(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=_p(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=pJ(t,n,y_()),p=cU(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=fv(o,!1);m>=$0||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>hJ(x,g,y,r,m)),x.restore())}function wW(){if(l.gcPhase!=="retour")return!1;const e=ms(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ne()?FF(e,t,n):RF(e,CJ(l.width,l.height)??t,t,n);return o&&AW(o),!0}function AW(e){const t=Wl();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),pp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,Hb(x,e.roule,ss,t.queue)}x.fillStyle=J,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*ye.reserve.filLarg)/n,x.strokeStyle=J,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=wr();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=t1(l.lookX,l.lookY);IE(r,s,t.ouv)}else Cf(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function f2(e,t,n,o=0,r=!1){if(o>=$0)return;const s=Wl(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>ca;a&&(x.save(),g1(x,o)),x.fillStyle=J,Hb(x,t,ss,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=mx/e.echelle,x.strokeStyle=al(wr(),ts()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:Vo(l.gcT).entree,u=sl(l.gcT),f=e.croise?0:fv(l.gcT,!1);c<1&&!r&&f<$0&&(x.globalAlpha=n*(1-c),f>ca&&(x.save(),kE(x,f,_p(u),jf(u))),Cf(x,Math.max(s.ouv,Math.min(1,u*3)),u,UE({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ca&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&g1(x,o,e.x,e.y,e.echelle),VC(x,e.x,e.y,ss*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:al(wr(),ts()),liseA:e.lisere}),x.restore())}function UE(e,t,n,o,r){const[s,i]=t1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return nS(s,i,a/u*o,c/u*o,r)}function Dd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const CW=[-2.05,-1.35,-.7,-.05,.6,1.25],kW=[-1.75,-.85,.25],LW=10,SW=8,EW=60;function PW(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=J,x.lineCap="round",x.lineWidth=1,CW.forEach((s,i)=>{if((Math.floor(o/SW)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,kW.forEach((s,i)=>{const a=EW,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=Ue,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function TW(e,t){const n=te.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=qB(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Dd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Dd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/LW),v=Dd(y)*Math.PI*2,M=.55+.45*Dd(y+71),b=[l.lookX+(Math.cos(v)*M-l.lookX)*h,l.lookY+(Math.sin(v)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),C=d*(1-.18*w);if(_B(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(A,C),x.rotate(u),x.fillStyle=J,Hb(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const S=1-.45*s;x.scale(S,S),Cf(x,1-o,h,b),x.restore()}x.restore(),PW(m,g,h),a>0&&XV(x,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function Yp(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),yJ(e,t),LJ(x,e,t)){O3();return}AJ(x,e,t),XJ(e,t),lW(),ZJ(),NJ();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),xW();const o=eW();for(const r of l.obs){if(r.dead||ns(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){_J(r);continue}r.gc&&(Eu=Dx(r),Xc=Eu*zk(r),x.globalAlpha=Eu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Ob(r),c=Ub(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}My(r);const i=r.bouChaud??0;if(i>0||o&&tW(r)&&nW(r)){const a=x.globalAlpha;i>0?(ch=sn(i,1),x.globalAlpha=a*i):(ch=o,x.globalAlpha=a*l.bouFond),My(r),ch=null,x.globalAlpha=a}r.bouFis&&rW(r),s&&x.restore(),r.gc&&(Eu=1,Xc=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=z(r.life/Xe.eclatVie,0,1),x.fillStyle=J,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&UJ(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=pn(hi),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),DJ(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),hW(),fW(),dW(),aV(x),mW(),gW(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=z(r.life/42,0,1),x.fillStyle=r.col||a6,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",bW();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?va:r.pouvoir===void 0?HD(i):pn(Wk(r.pouvoir));const a=r.bulle?IN(r):1,c=r.life/r.maxLife*a*Q6(r.a??hp,i);if(r.bulle){const u=QN(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,U6(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}yW(l.slowMotes,pn(hi)),zV(x),IJ(),GJ(),jJ(),w_(x,e,t),_E(n),qJ(),YJ(),O3(),uQ(x,e,t),dQ(),jV(),rx(x,ts()),hQ(x),kJ(x,e,t)}const uw=24,fw=8;function DW(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Ee+uw,c=n-Ee-uw;for(let u=t*.2;u<=t*.4;u+=fw)for(let f=a;f<=c;f+=fw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,BW(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function BW(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of hs({...e,x:t},r))a=Math.min(a,RW(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Ee,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/Zs*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Ee}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Ee}function RW(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Ee}let Fi=null,dw=null;function QE(){if(Fi)return Fi;const e=k("tawCanvas");return Fi=Cb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,Ee,t-Ee),l.birdY=z(l.birdY,on+Ee,n-on-Ee)}),TJ(Fi.ctx),l.width=Fi.width,l.height=Fi.height,Fi}const NE=MT(()=>jE());function FW(){const e=KA(),t=e?performance.now():0;Yp(),e?.("vol",performance.now()-t)}function yo(){return dw??=ki({step:NE.pas,draw:FW}),dw}const hw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function jE(){if(!l.apercu)return N4();const e=hw.map(n=>l[n]),t=N4();return hw.forEach((n,o)=>{l[n]=e[o]}),t}const $W=40;function IW(e){mv({garderTenue:!0},!0),Xp(),l.apercu=!0,e&&qW(e(l.width,l.height)),yo().start()}function qW({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+$W)/t),Yp()}function _W(e){if(!l.apercu)return;const t=DW(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function OW({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,YE(),(Ks.actif||hv!==null)&&(Mf(l,null),tE()),(!e||!ME())&&xE(),pv(),Mp())}function dv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function GE(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",yo().stop(),Hp(),D("tawPauseOverlay")?.classList.add("on"),dv(!0))}function zE(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),dv(!1),yo().start())}function Ay(){l.injecting||l.apercu||(l.phase==="play"?GE():l.phase==="paused"&&zE())}function wre(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",yo().stop(),Hp(),!0)}function Are(){l.phase==="paused"&&(l.phase="play",yo().start())}function Cre(){return l.phase!=="paused"||(l.phase="play",jE(),Yp(),l.phase!=="play")?!1:l.injecting?(yo().start(),!1):(l.phase="paused",!0)}function kre(e){NE.regler(e)}let hv=null;function Lre(e){hv=e}function UW(){l.apercu||ix()&&(l.slowActive=!0,l.slowTimer=Pb,pj())}let uh=0;const QW=["left","top","width","height"];function VE(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function JE(e){for(const t of QW)e.style.removeProperty(t)}function x1(){uh&&window.clearTimeout(uh),uh=0;const e=k("tawStage");e.classList.remove("part","revient"),JE(e)}function NW(){x1();const e=k("tawStage"),t=()=>{x1(),e.classList.remove("show"),Xp()};if(!VE(e))return t();e.classList.add("part");const n=Ab(e);if(!(n>1))return t();uh=window.setTimeout(t,n)}let fh=0;function r0(){fh&&window.clearTimeout(fh),fh=0;const e=k("tawResult");e.classList.remove("part"),JE(e)}function jW(){r0();const e=k("tawResult"),t=e.classList.contains("show")&&VE(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Ab(e);return n>1?(fh=window.setTimeout(r0,n),!0):(r0(),!1)}const WE="distance",HE="duree",pw={libre:"Vol terminé",jour:"Vol du jour"};function GW(){l.phase="over",l.live=!1,yo().stop(),tv(),Op(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,Ks.actif){const n=Ks.finir(e);Go("#tawResult .g-over-title").textContent=pw.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Ks.resultat().meilleur}`)}else{const n=Mm("zephyr",e);Mm(WE,l.progress);const o=Math.floor(l.dureePas/Hn);Mm(HE,o),vt.noterVol({duree:o,score:e,distance:l.progress}),Go("#tawResult .g-over-title").textContent=pw.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Nu("zephyr")}`)}NW(),r0(),k("tawResult").classList.add("show")}function Xp(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function pv(){D("tawStick")?.classList.add("on")}function zW(){yo().stop(),Yl(),tv(),Op(),wb(null),X.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Hp(),x1(),r0(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),Xp()}function YE(){const e=Ks.commencer();wb(e??hv),X.jour(e!==null),pT()}function VW(){wb(null)}function mv({garderTenue:e=!1}={},t=!1){const n=jW();x1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=QE();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Yl(),tv(),Op(),t?VW():YE(),qD(),rj(),i$(),hE(),tE(),l.phase="play",l.live=!0,(!e||!ME())&&xE(),pr("tawScore",0),pr("tawSouffle",0),Pf(!1),rs(),aC(),pv(),D("tawPauseOverlay")?.classList.remove("on"),dv(!1)}function XE(){yo().start()}function KE(e={}){mv(e),XE()}function JW(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function WW(){eV(),Yp()}function HW(){yo().stop(),l.phase="suspended"}function YW(e,t=0,n=0,o=e){uV(),D("tiScoreSlot")?.classList.remove("on"),hE();const r=o?HA(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,rs(),l.relicTimer=n6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,dp(),Qz(l.birdX,l.birdY,t);const i=Math.round(t6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),pv(),yo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,yo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,Pf(!1)),!o){Au(0),pr("tawScore",Math.floor(l.score)),rs(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Au(r),m&&ct.suivre(m);const g=t>0?Math.max(200,t-yG):1500,y=performance.now(),v=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);pr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ct.setValue(A),Au(A),m&&ct.suivre(m),b<1){requestAnimationFrame(v);return}pr("tawScore",p),ct.setValue(0),Au(0),ct.home(()=>{d=!0,h()})};requestAnimationFrame(v)}let mw=!1;function XW(){if(mw)return;mw=!0,QE(),Z8({onDeath:GW,onRelicCaptured:oV,onStake:(t,n,o)=>{Xp(),ct.start(t,n),requestAnimationFrame(()=>ct.toEl("tiScoreSlot")),n>1?ct.porterFerveur(lE(t,n)):ct.setMult(o)}}),SV({togglePause:Ay,activateSlow:UW,fireTirage:bV}),k("tawAgainBtn").addEventListener("click",()=>KE());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Ay()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),zE())}),kb(()=>{l.phase==="play"&&GE()}),Mp()}function KW(e){l.gaugesHeld=e}const Nt={install:XW,start:KE,preparer:mv,envol:XE,placeDeDepart:JW,apercu:IW,choisirDepart:_W,finApercu:OW,stop:zW,suspend:HW,togglePause:Ay,resumeFromInjection:YW,arreterSpectateur:Yl,holdGauges:KW,nameInfo:xV,hideName:WW,features:eC};function Pn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Cy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function ZW(e,t,n){return n?!!(Pn(e)===n||t.some(o=>Pn(o)===n)||n.length>=4&&(Cy(n,Pn(e))<=2||t.some(o=>{const r=Pn(o);return r.length>=4&&Cy(n,r)<=2}))):!1}function eH(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function ZE(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const tH=5,nH=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ti(e){return Math.max(1,Math.min(tH,e|0))}function oH(e,t){e&&(t!=null&&(e.textContent=String(t)),xa(e,"juice-pop"))}function rH(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function gv(e){return e?.querySelector(":scope > .juice-combo")??null}function Wf(e,t,n=!1){if(!e)return;let o=gv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ti(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),xa(o,"bump"),n&&xa(o,"shake")}function e9(e,t){gv(e)?.classList.toggle("warn",t)}function Wa(e){const t=gv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function sH(e){if(X.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ha(e){const t=e.combo??0,n=Ti(t);if(e.scoreEl&&e.scoreValue!=null&&oH(e.scoreEl,e.scoreValue),e.host&&Wf(e.host,t,e.perfect??!1),X.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&rH(o,r,s);const i=nH.find(a=>a.at===t);i&&sH(i.label)}let d2=null;function t9(){return d2??=Mb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw d2=null,e}),d2}const iH=`[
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
]`,aH=`{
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
}`,cH=`{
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
`,or=JSON.parse(iH),lH=JSON.parse(aH),uH=JSON.parse(cH);function n9(e){return lH[e]??null}function fH(e){return uH[e]??null}function Pu(e){return e!==""&&e!=="—"}function dH(e){return Pu(e)?e.split(" et "):[]}const gw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function hH(e,t){return gw[e.kind]===gw[t.kind]}function yw(e,t){return Pn(e.title)===t||e.accepted.some(n=>Pn(n)===t)}function pH(e,t,n){return ZW(e.title,e.accepted,t)?yw(e,t)?!0:!n.some(o=>o!==e&&yw(o,t)):!1}function Ya(e,t){k(e).addEventListener("click",()=>{X.active||t()})}const v1=new Set;function o9(e){return v1.add(e),()=>v1.delete(e)}function Sre(e){for(const t of v1)e?t.figer():t.rendre()}function Ere(){for(const e of[...v1])e.ecouler()}function Hf({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}X.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return o9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const h2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],mH=["1","2","3","4","5","6","7","8","9","0"],gH=["W","X","C","V","B","N","'","-"],yv="⌫",bw="123",yH="ABC";function bH(e,t){return t===yv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function cc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===yv&&n.setAttribute("aria-label","Effacer"),n}function Bd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function r9(e,t){const n=Bd(h2[0].map(c=>cc(c))),o=cc(bw,"large");e.append(n,Bd(h2[1].map(c=>cc(c))),Bd([...gH.map(c=>cc(c)),cc(yv,"large")]),Bd([o,cc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?mH:h2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?yH:bw};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=bH(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(wf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const xH="(orientation: landscape) and (max-height: 500px)",gr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},s9=42,vH=24,Kc=e=>Math.min(1,Math.max(0,e)),ky=e=>e*e*(3-2*e),i9=e=>1-(1-e)**3;function ea(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function a9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function c9(){return matchMedia(xH).matches}function MH(e,t,n,o=gr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Kc((e-t*s)/r)}function wH(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,s9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function l9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function u9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function bv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function AH(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function f9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/gr.duree):Math.max(n,t-c/gr.retour)},i=ki({step(){return s(1e3/Hn),t!==n},draw:r}),a=c=>{n=c,a9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){c9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*gr.retour):0,pas(c){s(c),r()}}}function CH(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ea(e,s,1)*t,y:ea(e,s,2)*n,rayon:n*.5+ea(e,s,4)*n*.45,retard:ea(e,s,3)*.32}))}function kH(e,t){const{style:n}=e.el;if(t<=0){d9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-ky(Kc((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(gr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),bv(n);return}n.filter=`blur(${(ky(Kc(t*1.7))*gr.flou).toFixed(2)}px)`,u9(n,l9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*i9(Kc((t-o.retard)/.62))}))))}function d9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),bv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function h9(e,t){let n=[];return f9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=wH(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:CH(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>kH(r,MH(o,s,n.length)))},rendre(){for(const o of n)d9(o),o.eau.remove();n=[]}})}function LH(e,t,n=vH){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ea(f,d,7)*.4)*a,p=r+(f+.3+ea(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function SH(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function EH(e,t){let n=null,o=[];return f9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=LH(r,SH(s)).map(v=>({...v,px:(v.x-a)*d,py:(v.y-c)*d})),m=p.map(v=>Math.hypot(f-v.px,s9-v.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((v,M)=>({x:v.px,y:v.py,rayon:h*(.9+ea(v.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-gr.ecart);n.style.opacity=(1-ky(Kc((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(gr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),u9(n.style,l9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*i9(Kc((r-i.d*gr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),bv(n.style),delete n.dataset.eau),n=null,o=[]}})}const M1=new WeakMap;function p9(e){const t=M1.get(e);t!==void 0&&clearTimeout(t),M1.delete(e)}function m9(e){p9(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Kp(e,t=!1){p9(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!c9()||a9()){e.classList.remove("part"),oe(e);return}e.classList.add("part"),M1.set(e,setTimeout(()=>{M1.delete(e),e.classList.remove("part"),oe(e)},gr.listePart))}const PH={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function TH(e,t,n,o=Math.random){const r=PH,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const v=c(g,y,u);v>d&&(d=v,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let v=r.marge;v<=n-u.h-r.marge;v+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,v,u.w,u.h,r.ecartMin)){f={x:M,y:v};break e}const b=a(M,v,u.w,u.h);b<y&&(y=b,f={x:M,y:v})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Rd=2e4,g9=45e3,xw=4e3,vw=.45,DH=2400,BH=2600,RH=3800,FH=2e3,$H=2400,IH=[0,.2,.4,.55,.7];let Zp=!1,qi=[],Wo=null,s0=0,Vr=0,Jn=!1,i0=0,Fr=0,a0=3,w1=0,Io=!1,lr=0,A1=!0,xv=0,Ve=!1,Ys=[],C1=0,Ds=0,Ly=[],em=[],ef=0,Bs=[];const k1=new Set,Fa=h9(()=>k("stage"),()=>Bs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function qH(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function _H(){const e=Ve?IH[Math.min(4,Math.max(0,X.level-1))]:Math.min(1,xv/8);return{cap:vw-(vw-.2)*e,start:xw+(8e3-xw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function OH(){if(Ve){const t=or.filter(n=>n.tier===X.level);return Ch("pixele",t.length?t:or,n=>n.title)}qi.length||(qi=Vt(or.map((t,n)=>n)));let e=qi.pop();return Wo&&or[e].title===Wo.title&&qi.length&&(qi.unshift(e),e=qi.pop()),or[e]}function UH(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=TH(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const QH=/[a-z0-9\u00c0-\u024f]/i;function y9(e){return QH.test(e)}function NH(e){const t=[...e].map(y9),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Vt(n.filter(i=>!o(i)));return r.concat(s)}function jH(e,t){return t>0&&e>=t?1:0}function GH(e){Ly=[...e].map(n=>({ch:n,letter:y9(n)})),em=NH(e),ef=0;const t=k("amask");t.style.setProperty("--mask-n",String(Ly.length)),t.classList.remove("rate")}function Sy(){const e=new Set(em.slice(0,ef)),t=k("amask");oe(t),Ly.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function zH(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),k1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);k1.add(a)})}function b9(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function vv(){for(const e of k1)clearInterval(e);k1.clear()}function VH(e){const t=document.createElement("span");t.className="flag";const n=fH(e);return n?(t.innerHTML=n,t):(t9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function JH(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=n9(e.val)??"";else if(e.kind==="pays")t.append(...dH(e.val).map(VH),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?ZE(n):n}return t}function c0(){Wo=OH();const e=Wo;cancelAnimationFrame(Vr),Jn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",$a(),Fa.oublier(),t.focus(),GH(e.title),Sy();const n=eH(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Pu),r=[];n.forEach((y,v)=>{const M=n.length>1?DH*Math.pow(v/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:BH}),Pu(e.year)&&r.push({kind:"year",val:e.year,at:RH}),Pu(e.studio)&&r.push({kind:"studio",val:e.studio,at:FH}),n9(e.title)&&r.push({kind:"motif",val:e.title,at:$H}),Pu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Rd-6e3,a=Vt(r);a.forEach((y,v)=>{y.at=Math.round(s+(i-s)*(a.length>1?v/(a.length-1):0))}),vv();const c=k("stage");oe(c),Bs=[{kind:"categorie",val:ZE(e.kind),at:0},...a].map(y=>{const v=JH(y);return c.appendChild(v),{...y,shown:!1,gone:!1,hideAt:0,el:v}}),UH(Bs);const f=_H(),d=Ve?0:Math.floor(em.length*f.cap);let h=!1;s0=performance.now();let p=0,m=s0;const g=y=>{if(Ds){m=y,Vr=requestAnimationFrame(g);return}const v=y-s0,M=Math.min(1,v/Rd),b=Fa.enCours();b||(p+=y-m),m=y;let w=0;Ve?w=x9(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(e9(A,Jn&&(Ve?w:M)>.82&&Fr>=2),!b)if(v>=Rd-f.finalWin){if(!h){h=!0;for(const L of Bs)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&b9(L.el,L.val)}}else for(const L of Bs)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+qH(L.kind)*f.flashMul,L.kind==="year"&&zH(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const C=p-f.start,S=Ve?jH(Bs.filter(L=>L.shown).length,Bs.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(Rd-f.start))));if(S>ef&&(ef=S,Sy()),Ve?w>=1:M>=1){Ml(!1);return}Jn&&(Vr=requestAnimationFrame(g))};Vr=requestAnimationFrame(g)}function x9(e){const t=Math.min(1,(e-C1)/g9);return k("timebar").style.width=`${100-t*100}%`,X.showTime(1-t),t}function v9(e){!Ds&&x9(e)>=1||(Vr=requestAnimationFrame(v9))}function Mw(){if(lr=0,Ve&&X.ecoule){Io=!0,k("go").disabled=!0,Ty();return}c0()}function Ml(e){if(!Wo)return;const t=Wo;Jn=!1,cancelAnimationFrame(Vr);const n=e&&Fa.enCours();$a(e);const o=e?0:Fa.retourRestant();X.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(vt.reconnaitre("pixele",t.title),vt.mesurer("pixele",Math.round(performance.now()-s0)));const r=k("score").parentElement;e9(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||Ve,e||(k("go").textContent="Suivant"),vv();for(const a of n?[]:Bs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&b9(a.el,a.val);if(ef=em.length,Sy(),k("amask").classList.toggle("rate",!e),Ve||(k("timebar").style.width="0%"),e){Fr++;const c=100*(Ve?1:Ti(Fr));i0+=c,xv++,Fr>w1&&(w1=Fr),Ha({scoreEl:k("score"),scoreValue:i0,gain:c,host:r,combo:Fr,perfect:!0}),k("result").className="result bad",oe(k("result")),Ve&&(Ys.push(!0),Py(),Kr(Ys)&&(Io=!0,k("go").disabled=!0,Ty())),Io||(lr=setTimeout(Mw,o+Pa))}else Fr=0,Wa(r),a0--,gs("aLives",a0,Ve?It:3),k("result").className="result bad",oe(k("result")),Ve?(Ys.push(!1),Py(),s=Kr(Ys)||X.ecoule,s||(lr=setTimeout(Mw,o+is))):s=a0<=0;k("score").textContent=String(i0),k("streak").textContent=String(Fr),Ve&&!Io&&!s&&(Vr=requestAnimationFrame(v9)),s&&(Io=!0,k("go").disabled=!0,lr=setTimeout(()=>{lr=0,Ty()},o+is))}function Ey(e){if(!Jn||!Wo)return;const t=Pn(e);if(t){if(pH(Wo,t,or)){Ml(!0);return}Ml(!1)}}let ii=[],Lo=-1;function $a(e=!1){Kp(k("sug")),ii=[],Lo=-1,e||Fa.fermer()}function M9(){const e=k("sug");oe(e),ii.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Lo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function WH(){const e=Pn(k("answer").value),t=Wo;if(!Jn||!t||e.length<1){$a();return}if(ii=or.filter(n=>hH(n,t)&&Pn(n.title).includes(e)).slice(0,6),!ii.length){$a();return}Lo=-1,M9(),m9(k("sug")),Fa.ouvrir()}function ww(e){const t=ii[e];t&&(k("answer").value=t.title,$a(!0),Ey(t.title))}function Py(){const e=D("aRemain");if(!e)return;if(!Ve){e.style.display="none";return}const t=Na(Ys);e.textContent=ja(t),e.style.display="",X.showDiamonds(t)}function Ty(){Io=!0,Jn=!1,cancelAnimationFrame(Vr),k("go").disabled=!0,k("answer").disabled=!0;const e=Ve&&!X.ecoule&&Ol(Ys);Va("aOver",e);const t=k("aOverSub");oe(t),Ve?(X.report(e),k("aOverScore").textContent=`${Ys.filter(Boolean).length} / ${Ci}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${i0}`,t.style.display="",t.append(`Série max ${w1}`)),Ve||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function w9(){lr&&clearTimeout(lr),lr=0}function A9(){w9(),Ve=X.active,Ys=[],i0=0,Fr=0,xv=0,a0=Ve?It:3,w1=0,Io=!1,k("score").textContent="0",k("streak").textContent="0",Wf(k("score").parentElement,0),gs("aLives",a0,Ve?It:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,qi=[],Jn=!1,k("result").textContent="",k("result").className="result",Py()}function Dy(){Zp=!0,A9(),A1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",C1=performance.now(),c0()}function HH(){Zp=!0,A1=!0,A9(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function YH(){w9(),Zp=!1,Jn=!1,cancelAnimationFrame(Vr),vv(),$a(),Kp(k("sug"),!0),Fa.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let Aw=!1;function XH(){if(Aw)return;Aw=!0;const e=k("answer");e.addEventListener("input",WH),r9(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&ww(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{Io||A1||lr||(Jn?e.value.trim()?Ey(e.value):Ml(!1):c0())}),k("aGoBtn").addEventListener("click",Dy),Ya("aOverAgain",Dy),Xo(t=>{if(!Zp)return!1;if(lr)return t.key==="Enter";if(Io)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(A1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Lo+=t.key==="ArrowDown"?1:-1,Lo<0&&(Lo=ii.length-1),Lo>=ii.length&&(Lo=0),e.value=ii[Lo].title,M9(),!0):t.key==="Escape"?($a(),!0):t.key!=="Enter"?!1:n&&Lo>=0?(t.preventDefault(),ww(Lo),!0):Jn?(e.value.trim()?Ey(e.value):c0(),!0):(c0(),!0)},{section:"game",allowWhileTyping:!0})}function KH(){Io||!Jn||!Wo||Ml(!1)}function ZH(){Io||!Jn||!Wo||Ml(!0)}o9({figer(){Ve&&!Ds&&(Ds=performance.now())},rendre(){if(!Ds)return;const e=performance.now()-Ds;Ds=0,s0+=e,C1+=e},ecouler(){if(!Ve)return;Ds=0,C1=performance.now()-g9-1}});const eY={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:HH,stop:YH,begin:Dy,passer:KH,reussir:ZH},Yf=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],tY=Yf.length,Mv=3,C9=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],By=C9.length,nY=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],Cw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},oY=4e4;let Tu=0,ta=1,L1=Mv,Wi=0,lt=!1,Xs=[],Qo=2,_s=2,ma=[],ls=[],qo=0,ut="idle",k9=0;const S1=new Set;function wv(e,t){const n=setTimeout(()=>{S1.delete(n),e()},t);S1.add(n)}function Xl(){for(const e of S1)clearTimeout(e);S1.clear()}const tm=Hf({fillId:"mtimeFill",duration:oY,onExpire:()=>{!lt||ut==="over"||$y(!1)}}),L9=e=>C9[Math.min(e,By)-1];function rY(e){const t=L9(e)[2];return e<=By?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-By)))}const kw=e=>25*e;function sY(e){const t=X.level,n=nY[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function iY(e){return up([...Array(Yf.length).keys()]).slice(0,e)}const p2=e=>`var(${Yf[e].jeton})`;function Ry(){const e=k("mhud");oe(e);const t=Na(Xs);if(lt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=ja(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),gs("mLives",L1,lt?It:Mv),lt&&X.showDiamonds(t)}function aY(){const e=k("mgrid");oe(e),e.style.gridTemplateColumns=`repeat(${_s},1fr)`,e.style.width=Cw[_s]??Cw[4];for(let t=0;t<Qo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{ut==="recall"&&(qo=t,xi())}),e.appendChild(n)}}function xi(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),ut==="observe"){t.style.backgroundColor=p2(ma[n]);return}if(ut==="reveal"){t.style.backgroundColor=p2(ma[n]),ls[n]===ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=ls[n];t.style.backgroundColor=r>=0?p2(r):"transparent",ut==="recall"&&n===qo&&t.classList.add("m-cur")})}function cY(){const e=k("mswatches");oe(e),Yf.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>P9(n)),e.appendChild(o)})}function S9(e){for(const t of Wn("#mswatches button"))t.disabled=e}function Fy(){Xl();const e=lt?sY(Math.min(Xs.length,2)):L9(ta);Qo=Math.min(e[0],tY),_s=e[1],ma=iY(Qo),ls=new Array(Qo).fill(-1),qo=0,ut="idle",aY(),Ry(),xi(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),oe(k("mbanner")),wv(E9,950)}function E9(){if(k("mstartBtn").classList.add("hidden"),ut="observe",k9=performance.now(),xi(),oe(k("mbanner")),lt){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}wv(nm,rY(ta))}function Lw(){ut==="observe"&&(k("mstartBtn").classList.add("hidden"),nm())}function nm(){ut="recall",ls=new Array(Qo).fill(-1),qo=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,S9(!1),oe(k("mbanner")),xi()}function P9(e){ut==="recall"&&(ls[qo]=e,qo=Math.min(Qo-1,qo+1),xi())}function E1(){if(ut!=="recall")return;ut="reveal",k("mvalidBtn").disabled=!0,S9(!0);let e=0;for(let r=0;r<Qo;r++)ls[r]===ma[r]&&e++;xi();const t=e===Qo;t&&vt.mesurer("memoire",Math.round(performance.now()-k9));const n=ma.findIndex((r,s)=>ls[s]!==r);X.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){Tu++;const r=kw(ta)*e*(lt?1:Ti(Tu));Wi+=r,k("mtotal").textContent=String(Wi),Ha({scoreEl:k("mtotal"),scoreValue:Wi,gain:r,host:o,combo:Tu,perfect:!0})}else Tu=0,Wi+=kw(ta)*e,k("mtotal").textContent=String(Wi),Wa(o),L1--,Ry();if(lt&&(Xs.push(t),Ry()),!t){const r=k("mbanner");oe(r);const s=document.createElement("b");s.textContent=`${e}/${Qo}`,r.append(s," cases")}lt&&Kr(Xs)&&tm.pause(),wv(()=>{if(lt){if(Kr(Xs)){$y(Ol(Xs));return}ta++,Fy();return}if(L1<=0){$y(!1);return}t&&ta++,Fy()},t?Pa:is)}function $y(e){Xl(),tm.stop(),ut="over",lt||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),oe(k("mbanner"))),Va("mresult",e),lt?(X.report(e),k("mgain").textContent=`${Xs.filter(Boolean).length} / ${Ci}`):k("mgain").textContent=`Total ${Wi} points`,k("mroundName").textContent="",lt||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function T9(){Xl(),lt=X.active,Xs=[],ta=lt?5:1,L1=lt?It:Mv,Wi=0,Tu=0,Wf(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",lt),k("mresult").classList.remove("show"),cY(),k("mswatches").classList.remove("hidden"),Fy(),tm.start(lt)}function lY(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function uY(){Xl(),tm.stop(),ut="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),oe(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function D9(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",T9()}let Sw=!1;function fY(){Sw||(Sw=!0,k("mstartBtn").addEventListener("click",()=>{lt?Lw():E9()}),k("mvalidBtn").addEventListener("click",E1),Ya("mnextBtn",T9),k("mGoBtn").addEventListener("click",D9),Xo(e=>{if(lt&&ut==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),Lw(),!0;if(ut!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Qo/_s);let o=Math.floor(qo/_s),r=qo%_s;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(_s-1,r+1));const s=o*_s+r;return s<Qo&&(qo=s),xi(),!0}if(t==="Enter")return e.preventDefault(),E1(),!0;if(t==="Backspace")return e.preventDefault(),ls[qo]=-1,xi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Yf.length&&(e.preventDefault(),P9(n-1)),!0}return!1},{section:"memoire"}))}function dY(){!lt||ut==="over"||ut==="reveal"||(Xl(),k("mstartBtn").classList.add("hidden"),ut!=="recall"&&nm(),E1())}function hY(){!lt||ut==="over"||ut==="reveal"||(Xl(),k("mstartBtn").classList.add("hidden"),ut!=="recall"&&nm(),ls=[...ma],E1())}const pY={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:lY,stop:uY,begin:D9,passer:dY,reussir:hY};let m2=null;function B9(){return m2??=Mb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw m2=null,e}),m2}function mY(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const gY=1.5,yY=1.04;function bY(e){const[t,n,o,r]=e,s=Av(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function Av(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*gY,Math.max(t,n)*yY)}const xY=.1,vY=.1,Ew=new WeakMap;function R9(e){let t=Ew.get(e);return t||(t=MY(e.d),Ew.set(e,t)),t}function MY(e){const t=wY(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*xY),r=Pw(o.map(c=>c.boite)),s=kY(r),i=Av(r)*vY,a=t.filter(c=>o.includes(c)||LY(c.boite,s)||SY(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:Pw(a.map(c=>c.boite))}}function wY(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:CY(f),aire:AY(f)})}return t}function AY(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function CY(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function Pw(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function kY(e){const[t,n,o,r]=e,s=Av(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function LY(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function SY(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const F9=["contour","drapeau","capitale"],$9=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),EY=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function PY(e){return F9.filter(t=>!(t==="capitale"&&$9.has(e.fr))&&!(t==="drapeau"&&EY.has(e.fr)))}function TY(){const e=new URLSearchParams(location.search).get("forme");return F9.find(t=>t===e)??null}function DY(e,t=Be){const n=PY(e),o=TY();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function BY(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return $9.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const Tw=2,RY=4;function FY(e,t,n){const o=Pn(e);if(!o)return null;const r=t.find(c=>Pn(c.fr)===o);if(r)return r;if(o.length<RY)return null;const s=c=>Cy(o,Pn(c.fr));if(n&&s(n)<=Tw)return n;let i=null,a=Tw+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const Cv=[1e3,750,500,300,150],$Y=45e3,Dw="http://www.w3.org/2000/svg";let Du=0,an=null,Hr=0,ln=!1,wl=0,l0=0,kv=[],Bw=null,Al=3,na=0,mo=!1,De=!1,Ia=[],Ar=!1,I9=0,lo=[],P1=new Map,q9={},Iy=0;const T1=new Set;function D1(e,t){const n=setTimeout(()=>{T1.delete(n),e()},t);T1.add(n)}function _9(){for(const e of T1)clearTimeout(e);T1.clear()}const Lv=Hf({fillId:"ctimeFill",duration:$Y,onExpire:()=>IY()});function IY(){!De||mo||!an||(ln=!0,mo=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,vi(),Sv(an.fr,!0,!0),Wa(Go("#carte .g-hud")),D1(()=>{Ar||rm()},is))}function qy(){return Go("#carte .g-hud")}function om(){k("cHudTotal").textContent=String(wl),k("ctotal").textContent=String(wl),gs("cLives",Al,De?It:3)}function O9(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=Na(Ia);e.textContent=ja(t),e.style.display="block",X.showDiamonds(t)}function qY(e){return FY(e,lo,an)}function Sv(e,t,n=!1){const o=k("cmask");oe(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Qr=[],So=-1,U9=null;const Xf=EH(()=>k("cshape").querySelector("svg"),()=>U9),Kf=h9(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function vi(e=!1){Kp(k("csug")),Qr=[],So=-1,!e&&(Xf.fermer(),Kf.fermer())}function Q9(){const e=k("csug");oe(e),Qr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===So&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function _Y(){const e=Pn(k("canswer").value);if(!De||ln||e.length<1){vi();return}if(Qr=lo.filter(t=>Pn(t.fr).includes(e)).slice(0,6),!Qr.length){vi();return}So=-1,Q9(),m9(k("csug")),Xf.ouvrir(),Kf.ouvrir()}function mu(e){if(!De||ln)return;const t=qY(e);t&&Ev(t===an)}function Ev(e){vi(e),ln=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?R1(!0,Cv[Hr]):(Al--,om(),R1(!1,0))}function OY(){const e=P1.get(X.level)??[];return Ch("carte",e.length?e:lo,t=>t.fr)}function N9(){const e=k("cstages");oe(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Hr&&(r.className="on"),e.appendChild(r)}const t=k("chint");oe(t);const n=document.createElement("b");n.textContent=String(Cv[Hr]),t.append(n," pts en jeu")}function UY(e){const t=kv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function Rw(e){const t=k("cchoices");oe(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>VY(n,o)),t.appendChild(o)}}function QY(){if(!an)return;const e=an;if(De){const o=P1.get(e.tier)??[];let r=Vt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Vt(lo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}Rw(Vt([e,...r]));return}const t=na<=6?4:na<=9?5:6;let n;if(na<=3)n=Vt((P1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Vt(lo.filter(r=>r!==e&&r.cont===e.cont));if(na>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Vt(lo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Vt(lo.filter(o=>o!==e&&!n.includes(o))))),Rw(Vt([e,...n.slice(0,t-1)]))}function NY(e){const t=R9(e),[n,o,r,s]=t.vb;U9=t.vb;let i;if(De)i=bY(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");oe(a);const c=document.createElementNS(Dw,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(Dw,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function jY(e){const t=k("cshape");oe(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(q9[e.fr]??"")}`,t.appendChild(n)}function GY(e){const t=k("cshape");oe(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function zY(e,t){Xf.oublier(),Kf.oublier(),t==="drapeau"?jY(e):t==="capitale"?GY(e):NY(e)}function j9(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=l0<kv.length?"":"hidden")}function B1(){if(ln=!1,Hr=0,l0=0,na++,De)an=OY();else do an=HT(lo);while(lo.length>1&&an.fr===Bw);const e=an;Bw=e.fr;const t=DY(e);if(kv=BY(e,t),zY(e,t),I9=performance.now(),oe(k("cclues")),N9(),De){Sv(e.fr,!1),vi(),oe(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,D1(()=>{!Ar&&De&&!ln&&o.focus()},60)}else QY();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),j9(),k("cnextBtn").textContent="Suivant",om()}function G9(){if(!(Hr>=4)){for(Hr++,N9();l0<Hr;)UY(l0),l0++;j9()}}function VY(e,t){if(!ln){if(e===an){ln=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;R1(!0,Cv[Hr]);return}t.classList.add("wrong"),t.disabled=!0,Al--,om(),Al<=0||Hr>=4?(ln=!0,R1(!1,0)):G9()}}function R1(e,t){if(!an)return;const n=an,o=e?0:Math.max(Xf.retourRestant(),Kf.retourRestant());if(X.signaler(e?"manche-gagnee":"manche-ratee"),e&&(vt.reconnaitre("carte",n.fr),vt.mesurer("carte",Math.round(performance.now()-I9))),!De&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&Sv(n.fr,!0,!e),!e&&!De)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(Du++,r=t*Ti(Du)):Du=0,wl+=r,om(),e?Ha({scoreEl:k("cHudTotal"),scoreValue:wl,gain:r,host:qy(),combo:De?0:Du,perfect:!0}):Wa(qy()),De){Ia.push(e),O9(),mo=Kr(Ia),D1(()=>{Ar||(mo?rm():B1())},o+(e?Pa:is));return}if(e){D1(()=>{Ar||B1()},o+Pa);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(S_);const s=k("cgain");oe(s),s.className="pts",Al<=0&&(mo=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function rm(){Lv.stop(),_9(),De||k("cresult").classList.remove("show");const e=De&&!X.ecoule&&Ol(Ia);Va("cOver",e),De?(X.report(e),k("cOverScore").textContent=`${Ia.filter(Boolean).length} / ${Ci}`,oe(k("cOverSub"))):(k("cOverScore").textContent=`Total ${wl} points`,k("cOverSub").textContent=`${na} pays affrontés`),k("cOver").classList.add("show")}function _y(){De=X.active,Ia=[],Ar=!1,Al=De?It:3,wl=0,na=0,mo=!1,Du=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",De),k("cTotalWrap").style.display=De?"none":"",vi();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,oe(k("cmask")),O9(),Wf(qy(),0),B1(),Lv.start(De)}function z9(){return Promise.all([B9(),t9()]).then(([e,t])=>{lo.length||(lo=e,P1=mY(e),q9=t)})}function V9(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",lo.length){_y();return}const e=++Iy;De=X.active,Ia=[],an=null,mo=!1,Ar=!1,ln=!0,z9().then(()=>{e===Iy&&!Ar&&!mo&&_y()},()=>{})}function JY(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function WY(){ln=!0,Ar=!0,Iy++,vi(),Kp(k("csug"),!0),Xf.oublier(),Kf.oublier(),Lv.stop(),_9(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let Fw=!1;function HY(){if(Fw)return;Fw=!0;const e=k("canswer");e.addEventListener("input",_Y),r9(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),So+=t.key==="ArrowDown"?1:-1,So<0&&(So=Qr.length-1),So>=Qr.length&&(So=0),e.value=Qr[So].fr,Q9();return}if(t.key==="Escape"){vi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||Ar||ln))){if(o&&So>=0){const r=Qr[So];e.value=r.fr,mu(r.fr);return}mu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Qr[Number(n.dataset.i)];o&&(e.value=o.fr,mu(o.fr))}),k("cgo").addEventListener("click",()=>{De&&mu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{ln||G9()}),k("cnextBtn").addEventListener("click",()=>{mo?rm():B1()}),Ya("cOverAgain",_y),k("cGoBtn").addEventListener("click",V9),Xo(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!De||Ar||ln||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),mu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function YY(){if(!(!De||mo)){if(!an){mo=!0,rm();return}ln||Ev(!1)}}function XY(){!De||mo||!an||ln||Ev(!0)}const KY={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:JY,stop:WY,begin:V9,passer:YY,reussir:XY},u0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],J9=e=>`var(${e.jeton})`,W9=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];W9.map(e=>e.tries);const H9=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],ZY=75e3;let Bu=0,F1=0,$1=0,Ft=3,Mi=5,ga=6,Oy=!1,I1=[],_o=[],jn=[],Bn=!1,Cl=0,sm=!1,En=0,q1=3,us=!1,Rt=!1,ya=!1;const $w=e=>Be()*e|0,im=Hf({fillId:"ktimeFill",duration:ZY,onExpire:()=>{!Rt||us||(Bn=!0,ya=!1,us=!0,Wa(Go("#code .g-hud")),Pv(),Dv())}});function Pv(){const e=D("kRemain");if(!e)return;if(!Rt){e.style.display="none",e.textContent="";return}const t=Na(us?[ya]:[],1);e.textContent=ja(t),e.style.display="",X.showDiamonds(t)}function Uy(){k("kHudTotal").textContent=String(Cl),k("ktotal").textContent=String(Cl);const e=D("kHudTotalWrap"),t=D("kLives");if(Rt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),gs("kLives",q1,3)}function eX(){if(Oy)return Array.from({length:Ft},()=>$w(Mi));const e=Array.from({length:Mi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=$w(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ft)}function tX(e){let t=0;const n=new Array(u0.length).fill(0),o=new Array(u0.length).fill(0);for(let s=0;s<Ft;s++)e[s]===I1[s]?t++:(n[I1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<u0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function tf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=u0[e];n.style.backgroundColor=J9(o),n.setAttribute("aria-label",o.name)}return n}function nX(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ft;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function oX(){return Ft<=3?38:Ft===4?36:Ft===5?34:30}function rX(){return Ft<=4?10:9}function Iw(e){for(let t=0;t<Ft;t++){const n=jn[t],o=n!=null?tf(n):tf(-1,"slot");t===En&&o.classList.add("sel"),o.addEventListener("click",()=>{Bn||(En=t,Zf())}),e.appendChild(o)}}function Zf(){const e=k("kboard");oe(e),Rt?(e.style.setProperty("--kpeg",`${oX()}px`),e.style.setProperty("--kgap",`${rX()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(ga)),t.style.setProperty("--k-long",String(Ft)),t.style.setProperty("--k-couleurs",String(Mi));for(let o=0;o<ga;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<_o.length){const a=_o[o];r.classList.add("done");for(const c of a.g)i.appendChild(tf(c));r.appendChild(i),r.appendChild(nX(a.fb.ex,a.fb.co))}else if(o===_o.length&&!Bn)r.classList.add("active"),Iw(i),r.appendChild(i);else{for(let a=0;a<Ft;a++)i.appendChild(tf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(oe(n),!Bn&&_o.length<ga){const o=document.createElement("div");o.className="k-pegs",Iw(o),n.appendChild(o)}k("kokBtn").disabled=Bn||jn.includes(null)||jn.length!==Ft}function sX(){const e=k("kpalette");oe(e);for(let t=0;t<Mi;t++){const n=u0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=J9(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>Y9(t)),e.appendChild(o)}}function qw(){for(let e=0;e<Ft;e++)if(jn[e]==null)return e;return-1}function Y9(e){if(Bn||e>=Mi||((En<0||En>=Ft)&&(En=qw()),En<0))return;jn[En]=e;const t=qw();t>=0&&(En=t),Zf()}function _w(){if(!Bn){if(jn[En]!=null)jn[En]=null;else for(let e=En-1;e>=0;e--)if(jn[e]!=null){jn[e]=null,En=e;break}Zf()}}function Ow(){if(Bn||jn.includes(null))return;const e=jn.map(o=>o),t=tX(e);_o.push({g:e,fb:t});const n=t.ex===Ft;jn=new Array(Ft).fill(null),En=0,(n||_o.length>=ga)&&Tv(n),Zf()}function X9(){const e=Rt?W9[Math.min(4,Math.max(0,X.level-1))]:H9[F1];Ft=e.len,Mi=e.colors,ga=e.tries,Oy=e.repeats,!Rt&&$1>0&&(ga=Math.max(7,ga-$1)),I1=eX(),_o=[],jn=new Array(Ft).fill(null),En=0,Bn=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(oe(t),!Rt){const n=document.createElement("b");n.textContent=String(Ft);const o=document.createElement("b");o.textContent=String(Mi),t.append(n," cases · ",o,Oy?" couleurs · répétitions":" couleurs · sans répétition")}sX(),Zf(),im.start(Rt)}function Tv(e){im.stop(),Bn=!0,X.signaler(e?"manche-gagnee":"manche-ratee",null,It),e&&vt.mesurer("code",_o.length),Rt||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(_o.length-1)*120):0;e?(Bu++,t*=Rt?1:Ti(Bu)):Bu=0,Cl+=t,Uy();const n=Go("#code .g-hud");if(e?Ha({scoreEl:k("kHudTotal"),scoreValue:Cl,gain:t,host:n,combo:Rt?0:Bu,perfect:!0}):Wa(n),Rt){ya=e,us=!0,Pv(),Dv();return}k("kverdict").textContent=e?`résolu en ${_o.length} essai${_o.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");oe(o);for(const s of I1)o.appendChild(tf(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(q1--,Uy()),e&&(F1<H9.length-1?F1++:$1++),q1<=0&&(us=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function Dv(){im.stop(),Rt||k("kresult").classList.remove("show"),Va("kOver",ya),Rt?(X.report(ya),k("kOverScore").textContent=`${ya?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${Cl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function K9(){Rt=X.active,ya=!1,F1=0,$1=0,Cl=0,q1=3,us=!1,sm=!0,Bu=0,k("kPlayArea").classList.toggle("kdefi",Rt),k("kOver").classList.remove("show"),Wf(Go("#code .g-hud"),0),Pv(),Uy(),X9()}function Z9(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",K9(),k("kTotalWrap").style.display=Rt?"none":""}function iX(){sm=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function aX(){sm=!1,Bn=!0,im.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let Uw=!1;function cX(){Uw||(Uw=!0,k("keraseBtn").addEventListener("click",_w),k("kokBtn").addEventListener("click",Ow),k("knextBtn").addEventListener("click",()=>{us?Dv():X9()}),Ya("kOverAgain",K9),k("kGoBtn").addEventListener("click",Z9),Xo(e=>!sm||Bn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Mi?(Y9(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),_w(),!0):e.key==="Enter"?(Ow(),!0):!1,{section:"code"}))}function lX(){!Rt||Bn||us||Tv(!1)}function uX(){!Rt||Bn||us||Tv(!0)}const fX={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:iX,stop:aX,begin:Z9,passer:lX,reussir:uX},dX=["+","−","×","÷"],hX=3,g2=["calcul","voles","symboles"],Bv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],pX=Bv.length;function am(e){return Bv[eP(e)-1]}function eP(e){return Math.min(pX,Math.max(1,Math.floor(e)||1))}function mX(e,t="calcul"){const n=am(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function gX(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const tP=Math.max(...Bv.map(e=>String(gX(e)).length));function Cs(e,t){return Ao(Math.min(e,t),Math.max(e,t))}function Qy(e,t){const n=am(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Cs(o,n.addMax-o),s=Cs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Cs(Math.min(2*o,n.addMax),n.addMax),s=Cs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Cs(n.tableMin,n.tableMax),s=Cs(n.multMin,n.multMax);return Ao(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Cs(n.tableMin,n.tableMax),s=Cs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function nP(){let e=[];return()=>(e.length===0&&(e=Vt(dX)),e.pop())}function yX(e){return`${e.a} ${e.op} ${e.b}`}const bX=400,xX=200;function oP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const y2=e=>String(e).split("").map(Number);function vX(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(oP(u,t,f)===d&&++o>1)return o}return o}function Qw(e,t){const n=t.map((o,r)=>[e,r]);return Vt(n).slice(0,Math.max(1,t.length-1))}function Nw(e,t){const n=[y2(e.a),y2(e.b),y2(e.answer)],o=[Qw(0,n[0]),Qw(1,n[1])],r=Vt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),vX(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function MX(e,t){const n=am(e).trous;for(let o=0;o<bX;o++){const r=o<xX?n:Ao(1,n),s=Nw(Qy(e,t),r);if(s)return s}for(;;){const o=Nw(Qy(e,t),1);if(o)return o}}function wX(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const rP=["rond","triangle","carre","etoile"],jw=["+","−","×"],Gw=999,AX=400;function zw(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=oP(n,o,t[e.symboles[r+1]])}),n}function CX(e,t,n){const o=Array.from({length:e},()=>Ao(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Ao(0,2)]];for(let v=1;v<e;v++){const M=Ao(0,v-1),b=jw[Ao(0,2)],w=Ao(0,1)?[v,M]:[M,v],A=zw({symboles:w,ops:[b]},o);if(!(A>=1)||A>Gw)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(v,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(v)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let v=0;v<e;v++)for(let M=v+1;M<e;M++)(e===2||!a(v,M))&&c.push([v,M]);const u=c.filter(v=>v.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Ao(0,f.length-1)],p=jw.filter(v=>!a(d,h,v)),m=p[Ao(0,p.length-1)],g={symboles:Ao(0,1)?[d,h]:[h,d],ops:[m]},y=zw(g,o);return!(y>=0)||y>Gw?null:{valeurs:o,formes:Vt(rP).slice(0,e),indices:i,question:g,reponse:y}}function kX(e){const t=am(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,rP.length);r>=2;r--)for(let s=0;s<AX;s++){const i=CX(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const LX={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function SX(e){const t=o=>o.symboles.map((r,s)=>LX[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function EX(e,t,n){switch(e){case"calcul":{const o=Qy(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=MX(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=kX(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function PX(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Rv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function TX(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function DX(e){switch(e.epreuve){case"calcul":return yX(e.calcul);case"voles":return wX(e.voles);case"symboles":return SX(e.symboles)}}const BX=" ";function yr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function nf(e,t,n=!1){const o=yr(e||BX,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function sP(e,t,n){const o=n?nf(e.reponse,n,!0):nf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(iP)),o}const iP=tP,gu="http://www.w3.org/2000/svg";function aP(e){const t=document.createElementNS(gu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(gu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(gu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(gu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(gu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function cP(e){const t=yr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function RX(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=cP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(nf(String(a),n));else{const f=t[u];r.append(nf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(yr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(yr(" = ","co-op"))}),r}function Vw(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(aP(e.formes[o]));const s=t.ops[r];s&&n.append(yr(s,"co-op"))}),n}function FX(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(Vw(o,a),yr("=","co-op"),yr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(sP(e,t,n)),r.append(Vw(o,o.question),yr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(aP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function $X(e,t,n,o){switch(oe(e),t.epreuve){case"calcul":{const r=t.calcul,s=cP(`${r.a}${r.b}`.length+6+iP);s.append(String(r.a),yr(` ${r.op} `,"co-op"),String(r.b),yr(" = ","co-op"),sP(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(RX(t.voles,n,o));return;case"symboles":e.appendChild(FX(t,n,o))}}function IX(e,t,n){if(oe(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(nf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const qX=120,Jw=700,_X=75e3;let Ru=0,jt=!1,qa=1,cm=0,of=3,_t=!1,_a=[],Ny=0,tt=null,Ho=!1,lm=null,jy=0,lP=nP(),ur="",Gy=0,Fv=0;const _1=new Set;function um(e,t){const n=setTimeout(()=>{_1.delete(n),e()},t);return _1.add(n),n}function ed(){for(const e of _1)clearTimeout(e);_1.clear(),ai=null,Fu=null}const fm=Hf({duration:_X,onExpire:()=>{jt&&td(!1)}});function rf(){return k("co_frame")}function uP(){rf().classList.remove("on")}function $v(){if(!tt)return;const e=rf();$X(e,tt,ur,lm),e.setAttribute("aria-label",DX(tt)),e.classList.add("on")}function fP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function dP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let ai=null,Fu=null,hP=0,pP=0,Iv=0;function mP(e,t=e){_t||(dP(e,!1,t>0?e/t:1),ai&&clearTimeout(ai),hP=t,pP=Date.now()+e,ai=um(()=>{jt&&td(!1)},e))}function OX(){ai&&(clearTimeout(ai),Iv=Math.max(0,pP-Date.now())),ai=null}const UX=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function QX(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");oe(e);for(const t of UX){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>zy(t)),e.appendChild(n)}O1("")}function O1(e){ur=e,IX(k("co_entry"),jt?tt:null,e),tt&&rf().classList.contains("on")&&$v()}function zy(e){if(!(!jt||Ho||!tt)){if(Fv=performance.now(),e==="⏎"){Rv(tt,ur)&&qv();return}if(e==="⌫")O1(ur.slice(0,-1));else if(ur.length<PX(tt,tP))O1(ur+e);else return;NX()}}function NX(){if(Fu&&clearTimeout(Fu),Fu=null,!tt||!Rv(tt,ur)){!ai&&!_t&&jt&&!Ho&&mP(Math.max(Iv,1),hP);return}OX(),dP(Jw,!0),Fu=um(qv,Jw)}function qv(){!jt||Ho||!tt||td(TX(tt,ur))}function _v(e){k("co_ask").textContent=e}function jX(){const e=D("co_remain");if(!e)return;if(!_t){e.style.display="none";return}const t=Na(_a);e.textContent=ja(t),e.style.display="",X.showDiamonds(t)}function Ov(){gs("co_lives",of,_t?It:3),jX()}function gP(){if(!jt)return;ed();const e=g2[_t?Math.min(_a.length,g2.length-1):jy%g2.length];jy++;const t=EX(e??"calcul",qa,lP);tt=null,Ho=!1,lm=null,uP(),_v(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),_t||fP(),um(()=>GX(t),qX)}function GX(e){jt&&(tt=e,Gy=performance.now(),Fv=Gy,Iv=0,QX(),$v(),mP(mX(qa,e.epreuve)))}function zX(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&tt&&(t.textContent=`${ur||"—"} → ${tt.reponse}`)}function td(e){if(!(!jt||Ho)){Ho=!0,ed(),fP(),X.signaler(e?"manche-gagnee":"manche-ratee"),e&&vt.mesurer("compte",Math.round(Fv-Gy)),tt&&(lm=e?"juste":"faux",zX(e),$v());for(const t of Wn("#co_keys .co-key"))t.style.pointerEvents="none";if(_v(""),e){Ru++;const t=qa*(_t?1:Ti(Ru));cm+=t,_t||Ny++,Ha({gain:t,anchor:k("co_stage"),combo:Ru,perfect:!0})}else Ru=0,of--;_t&&_a.push(e),Ov(),_t||(qa=eP(1+Math.floor(Ny/hX))),um(()=>{if(!jt)return;(_t?Kr(_a)||X.ecoule:of<=0)?VX():gP()},e?Pa:is)}}function VX(){jt=!1,fm.stop(),ed(),_t||k("co_zone").classList.remove("show");const e=_t&&!X.ecoule&&Ol(_a);Va("co_result",e),_t?(X.report(e),k("co_finalScore").textContent=`${_a.filter(Boolean).length} / ${Ci}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${cm}`,k("co_finalLevel").textContent=`Niveau ${qa}`),k("co_result").classList.add("show")}function yP(){uP(),oe(rf()),rf().removeAttribute("aria-label"),_v(""),O1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),oe(k("co_keys"))}function Vy(){_t=X.active,_a=[],Ny=0,qa=_t?X.level:1,cm=0,of=_t?It:3,jt=!0,Ru=0,tt=null,Ho=!1,lm=null,jy=0,lP=nP(),yP(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),Ov(),fm.start(_t),gP()}function JX(){jt=!1,fm.stop(),ed(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),yP(),qa=1,cm=0,of=3,Ov()}function WX(){jt=!1,fm.stop(),ed(),k("co_result").classList.remove("show")}let Ww=!1;function HX(){Ww||(Ww=!0,k("co_goBtn").addEventListener("click",Vy),Ya("co_againBtn",Vy),Xo(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):jt&&!Ho&&tt&&Rv(tt,ur)?(e.preventDefault(),qv(),!0):!1:!jt||Ho||!tt?!1:e.key==="Backspace"?(e.preventDefault(),zy("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),zy(e.key),!0):!1,{section:"compte"}))}function YX(){!jt||Ho||!tt||td(!1)}function XX(){!jt||Ho||!tt||td(!0)}const KX={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:JX,stop:WX,begin:Vy,passer:YX,reussir:XX},ZX=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,eK=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,tK=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,nK=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,oK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",rK=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,sK=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,iK=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,aK=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,cK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",lK=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,uK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",fK=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,dK=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,hK=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,pK=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,mK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",gK=""+new URL("ori-rvMasorS.svg",import.meta.url).href,yK=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,bK=""+new URL("per-C3XGuirF.svg",import.meta.url).href,xK=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,vK=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,MK=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,wK=""+new URL("uma-CazFfclM.svg",import.meta.url).href,AK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",CK=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,kK=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,LK=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,SK=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,EK=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,PK=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,TK=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,DK=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,BK=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,RK=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,FK=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,$K=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,IK=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,qK=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,_K=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,OK=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,UK=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,QK=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,NK=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,jK=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,GK=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,zK=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,VK=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,JK=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,WK=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,HK=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,YK=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,XK=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,KK=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,ZK=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,eZ=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,tZ=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,nZ=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,oZ=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,rZ=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,sZ=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,iZ=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,aZ=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,cZ=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,lZ=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,uZ=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,fZ=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,dZ=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,hZ=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,pZ=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,mZ=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,gZ=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,yZ=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,bZ=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,xZ=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,vZ=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,MZ=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,wZ=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,AZ=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,CZ=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,kZ=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,LZ=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,SZ=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,EZ=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,PZ=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,TZ=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,DZ=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,BZ=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,RZ=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,FZ=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,$Z=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,IZ=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,qZ=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,_Z=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,OZ=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,UZ=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,QZ=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,NZ=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,jZ=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,GZ=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,zZ=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,VZ=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,JZ=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,WZ=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,HZ=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,YZ=Object.assign({"../assets/constellations/and.svg":ZX,"../assets/constellations/aql.svg":eK,"../assets/constellations/aur.svg":tK,"../assets/constellations/boo.svg":nK,"../assets/constellations/cas.svg":oK,"../assets/constellations/cep.svg":rK,"../assets/constellations/cma.svg":sK,"../assets/constellations/crb.svg":iK,"../assets/constellations/cru.svg":aK,"../assets/constellations/crv.svg":cK,"../assets/constellations/cyg.svg":lK,"../assets/constellations/del.svg":uK,"../assets/constellations/dra.svg":fK,"../assets/constellations/gem.svg":dK,"../assets/constellations/her.svg":hK,"../assets/constellations/leo.svg":pK,"../assets/constellations/lyr.svg":mK,"../assets/constellations/ori.svg":gK,"../assets/constellations/peg.svg":yK,"../assets/constellations/per.svg":bK,"../assets/constellations/sco.svg":xK,"../assets/constellations/sgr.svg":vK,"../assets/constellations/tau.svg":MK,"../assets/constellations/uma.svg":wK,"../assets/constellations/umi.svg":AK,"../assets/monuments/aboussimbel.webp":CK,"../assets/monuments/alhambra.webp":kK,"../assets/monuments/angkor.webp":LK,"../assets/monuments/arc.webp":SK,"../assets/monuments/basile.webp":EK,"../assets/monuments/bigben.webp":PK,"../assets/monuments/borobudur.webp":TK,"../assets/monuments/brandebourg.webp":DK,"../assets/monuments/carcassonne.webp":BK,"../assets/monuments/chambord.webp":RK,"../assets/monuments/chichen.webp":FK,"../assets/monuments/citeinterdite.webp":$K,"../assets/monuments/colisee.webp":IK,"../assets/monuments/djenne.webp":qK,"../assets/monuments/eiffel.webp":_K,"../assets/monuments/gizeh.webp":OK,"../assets/monuments/goldengate.webp":UK,"../assets/monuments/himeji.webp":QK,"../assets/monuments/liberte.webp":NK,"../assets/monuments/machupicchu.webp":jK,"../assets/monuments/moais.webp":GK,"../assets/monuments/msm.webp":zK,"../assets/monuments/muraille.webp":VK,"../assets/monuments/neuschwanstein.webp":JK,"../assets/monuments/notredame.webp":WK,"../assets/monuments/pantheon.webp":HK,"../assets/monuments/parthenon.webp":YK,"../assets/monuments/persepolis.webp":XK,"../assets/monuments/petra.webp":KK,"../assets/monuments/pise.webp":ZK,"../assets/monuments/pontcharles.webp":eZ,"../assets/monuments/pontdugard.webp":tZ,"../assets/monuments/potala.webp":nZ,"../assets/monuments/sagrada.webp":oZ,"../assets/monuments/saintesophie.webp":rZ,"../assets/monuments/shwedagon.webp":sZ,"../assets/monuments/stonehenge.webp":iZ,"../assets/monuments/tajmahal.webp":aZ,"../assets/monuments/templeduciel.webp":cZ,"../assets/monuments/towerbridge.webp":lZ,"../assets/portraits/bach.webp":uZ,"../assets/portraits/balzac.webp":fZ,"../assets/portraits/baudelaire.webp":dZ,"../assets/portraits/beethoven.webp":hZ,"../assets/portraits/berlioz.webp":pZ,"../assets/portraits/bernhardt.webp":mZ,"../assets/portraits/catherine2.webp":gZ,"../assets/portraits/chopin.webp":yZ,"../assets/portraits/curie.webp":bZ,"../assets/portraits/darwin.webp":xZ,"../assets/portraits/dumas.webp":vZ,"../assets/portraits/eiffel.webp":MZ,"../assets/portraits/einstein.webp":wZ,"../assets/portraits/elisabeth1.webp":AZ,"../assets/portraits/freud.webp":CZ,"../assets/portraits/galilee.webp":kZ,"../assets/portraits/hugo.webp":LZ,"../assets/portraits/lavoisier.webp":SZ,"../assets/portraits/lincoln.webp":EZ,"../assets/portraits/liszt.webp":PZ,"../assets/portraits/louis14.webp":TZ,"../assets/portraits/lovelace.webp":DZ,"../assets/portraits/marie-antoinette.webp":BZ,"../assets/portraits/marx.webp":RZ,"../assets/portraits/mendeleiev.webp":FZ,"../assets/portraits/mozart.webp":$Z,"../assets/portraits/napoleon.webp":IZ,"../assets/portraits/newton.webp":qZ,"../assets/portraits/nightingale.webp":_Z,"../assets/portraits/pasteur.webp":OZ,"../assets/portraits/rembrandt.webp":UZ,"../assets/portraits/rousseau.webp":QZ,"../assets/portraits/sand.webp":NZ,"../assets/portraits/shakespeare.webp":jZ,"../assets/portraits/sissi.webp":GZ,"../assets/portraits/tesla.webp":zZ,"../assets/portraits/tolstoi.webp":VZ,"../assets/portraits/van-gogh.webp":JZ,"../assets/portraits/verne.webp":WZ,"../assets/portraits/voltaire.webp":HZ}),XZ={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},KZ=(()=>{const e={};for(const[t,n]of Object.entries(YZ)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function ZZ(e){const t=XZ[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function eee(e){const t=ZZ(e);return t?KZ[t]??null:null}function tee(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const bP=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function nee(e,t,n=bP){const o=oee(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return Ch("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return Ch("pansophie",a.length?a:i,c=>c.id)}function oee(){const e=new URLSearchParams(location.search).get("famille");return bP.find(t=>t.famille===e)?.famille??null}function ree(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Be()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const see=3,iee=5,aee=45e3;let xs=!1,Tn=!1,kl=1,nd=3,Uv=0,$u=0,Ll=[],Jy=0,Sl=null,Oa=!1,Wy=null,xP=0;const U1=new Set;function cee(e,t){const n=setTimeout(()=>{U1.delete(n),e()},t);U1.add(n)}function od(){for(const e of U1)clearTimeout(e);U1.clear()}const Kl=Hf({duration:aee,onExpire:()=>{xs&&!Oa&&rd(null)}});function lee(){const e=k("pa_remain");if(!Tn){e.style.display="none";return}const t=Na(Ll);e.textContent=ja(t),e.style.display="",X.showDiamonds(t)}function Qv(){gs("pa_lives",nd,Tn?It:3),lee()}function Nv(){return Wn("#pa_props .pa-prop")}function vP(e){const t=e?eee(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=tee(e.famille)}function MP(){if(!xs)return;od();const e=nee(kl,Wy);Sl=e,Wy=e.famille,Oa=!1,k("pa_question").textContent=e.question,vP(e);const t=k("pa_props");oe(t),ree(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>rd(r)),t.append(r)}),xP=performance.now(),Kl.resume()}function rd(e){if(!xs||Oa||!Sl)return;Oa=!0,Kl.pause();const t=Sl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of Nv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(X.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&vt.mesurer("pansophie",Math.round(performance.now()-xP)),n){$u++;const r=kl*(Tn?1:Ti($u));Uv+=r,Tn||Jy++,Ha({gain:r,anchor:k("pa_lecture"),combo:$u,perfect:!0})}else $u=0,nd--;Tn&&Ll.push(n),Qv(),Tn||(kl=Math.min(iee,1+Math.floor(Jy/see))),cee(uee,n?Pa:is)}function uee(){if(!xs||!Oa)return;(Tn?Kr(Ll)||X.ecoule:nd<=0)?fee():MP()}function fee(){xs=!1,Kl.stop(),od();const e=Tn&&!X.ecoule&&Ol(Ll);Va("pa_result",e),Tn?(X.report(e),k("pa_finalScore").textContent=`${Ll.filter(Boolean).length} / ${Ci}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${Uv}`,k("pa_finalLevel").textContent=`Niveau ${kl}`),k("pa_result").classList.add("show")}function wP(){k("pa_question").textContent="",oe(k("pa_props")),vP(null)}function Hy(){od(),Tn=X.active,kl=Tn?X.level:1,nd=Tn?It:3,Uv=0,$u=0,Ll=[],Jy=0,Sl=null,Oa=!1,Wy=null,xs=!0,wP(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),Qv(),Kl.start(Tn),MP()}function dee(){xs=!1,Kl.stop(),od(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),wP(),kl=1,nd=3,Tn=!1,Qv()}function hee(){xs=!1,Kl.stop(),od(),k("pa_result").classList.remove("show")}function pee(){rd(null)}function mee(){if(!Sl)return;const e=Nv().find(t=>t.textContent===Sl?.bonne)??null;e&&rd(e)}let Hw=!1;function gee(){Hw||(Hw=!0,k("pa_goBtn").addEventListener("click",Hy),Ya("pa_againBtn",Hy),Xo(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!xs||Oa||!/^[1-4]$/.test(e.key))return!1;const t=Nv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),rd(t),!0):!1},{section:"pansophie"}))}const yee={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:dee,stop:hee,begin:Hy,passer:pee,reussir:mee},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},bee=-Math.SQRT1_2,xee=-Math.SQRT1_2,Iu=we.vitesse*we.duree+1;function vee(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Iu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const v=s-e.cx,M=i-e.cy,b=v*a+M*c,w=v*v+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const C=-b-Math.sqrt(A);C>1e-6&&C<g&&(g=C,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Iu){g=Iu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Iu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,C=(i-e.cy)/e.R,S=a*A+c*C;a-=2*S*A,c-=2*S*C,u.coups.push({s:f,ang:Math.atan2(C,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function AP(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=vee(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Mee(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function CP(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function kP(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function LP(e,t){const n=CP(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of kP(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Iu)continue;const u=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(u<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function wee(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of LP(e,t)){for(let m=0;m<r;m++)c[m]=Mee(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],v=a[g],M=Math.hypot(v.x-y.x,v.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,v.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*bee+y.uy*xee;if(b*=1-we.reflets*.5*w,w>.15){const A=we.filet;n(!0,d*.9,Math.min(1,we.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,v.x-v.ux*A,v.y-v.uy*A)}n(!1,d,b,y.x,y.y,v.x,v.y)}}}function Aee(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of LP(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,v=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[v]=i[v]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function Cee(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function kee(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/we.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,C,S,L,E)=>{h[A]=C-t/2,p[A]=S-t/2,m[A]=L,g[A]=E},v=(A,C,S,L)=>y(A,C+s*Math.cos(L),S+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let C=A*d,S=0;for(;S<7&&C>=M[S];)C-=M[S++];S===0?y(A,s+C,0,0,1):S===1?v(A,o-s,s,-Math.PI/2+C/s):S===2?y(A,o,s+C,-1,0):S===3?v(A,o-s,r-s,C/s):S===4?y(A,o-s-C,r,0,-1):S===5?v(A,s,r-s,Math.PI/2+C/s):S===6?y(A,0,r-s-C,1,0):v(A,s,s,Math.PI+C/s)}const b=(A,C,S)=>A<s?-c*(s-A)/s:A>C-s?S+c*(A-(C-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const C=A.x+t/2,S=A.y+t/2,L=A.cote===0?b(C,o,i):A.cote===1?i+c+b(S,r,a):A.cote===2?i+a+2*c+b(o-C,o,i):2*i+a+3*c+b(r-S,r,a);return(Math.round(L/u*f)%f+f)%f}}}const yu=1e3/240;function Lee(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/yu),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of kP(e))if(Number.isFinite(A.delai))for(let C=0;C<A.nb;C++){const S=A.amp0*Math.pow(we.decroit,C),L=A.delai+C*A.ecart;for(const E of e.rais)for(const P of E.bords){const T=L+P.s/we.vitesse;if(T>=we.duree)break;const B=Math.round(T/yu)*o,F=t.indice(P),R=S*CP(T)*Math.pow(a,P.b);for(let q=-u;q<=u;q++){const $=B+(F+q+o)%o;i[$]=i[$]+R*f[q+u]}}}const d=yu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),v=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let P=0;P<o;P++){const T=y[P],B=(y[(P+o-1)%o]-2*T+y[(P+1)%o])/(r*r);v[P]=(2*T-g[P]*(1-m)+d*d*(h*B-p*p*T))/(1+m)+i[(A-1)*o+P]*d}const C=Math.min(1,Math.max(0,(we.duree-A*yu)/n.fin)),S=C*C*(3-2*C),L=A%2===0;for(let P=0;P<o;P++){const T=v[P]*S;Math.abs(T)>w&&(w=Math.abs(T)),L&&(b[A/2*o+P]=T)}const E=g;g=y,y=v,v=E}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:yu*2,lignes:M,table:b}}function See(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let f0=0,dh=!1;function SP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function jv(){dh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function EP(){f0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(f0),f0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),jv()}function PP(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Fd=null;function TP(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Fd?.cle===i)return Fd;const a=kee(e,r,s);return Fd={cle:i,contour:a,ondulation:Lee(n??AP(e),a)},Fd}function Eee(){if(SP())return;const e=PP();e&&TP(e.scene,e.cadre)}function Pee(){if(EP(),SP())return!1;const e=PP();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=AP(e.scene),{contour:p,ondulation:m}=TP(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),v=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),dh=!0;const S=window.devicePixelRatio||1;t.width=Math.round(i*S),t.height=Math.round(a*S);const L=()=>{d.beginPath();for(let F=0;F<p.n;F++){const R=g[F],q=p.x[F]+p.nx[F]*R,$=p.y[F]+p.ny[F]*R;F===0?d.moveTo(q,$):d.lineTo(q,$)}d.closePath()},E=new Map,P=(F,R,q,$,G,_,W)=>{if(q<.004)return;const H=Math.min(1,Math.round(q*48)/48);if(H<=0)return;const K=`${F?1:0}|${R.toFixed(2)}|${H}`;let se=E.get(K);se||(se={papier:F,w:R,a:H,pts:[]},E.set(K,se)),se.pts.push($,G,_,W)},T=performance.now(),B=()=>{const F=performance.now()-T;if(d.setTransform(S,0,0,S,0,0),d.clearRect(0,0,i,a),F>=we.duree){f0=0,n.classList.remove("sur-echo"),jv();return}d.setTransform(S,0,0,S,u*S,f*S),d.save(),dh&&(See(m,F,g),L(),d.clip()),E.clear(),wee(h,F,P),d.lineCap="butt",d.lineJoin="round";for(const K of E.values()){d.strokeStyle=K.papier?mn(C,K.a):mn(v,K.a),d.lineWidth=K.w,d.beginPath();const se=K.pts;let me=NaN,V=NaN;for(let I=0;I<se.length;I+=4)(se[I]!==me||se[I+1]!==V)&&d.moveTo(se[I],se[I+1]),me=se[I+2],V=se[I+3],d.lineTo(me,V);d.stroke()}d.restore(),dh&&(L(),d.strokeStyle=mn(w,1),d.lineWidth=A,d.stroke());const R=n.getBoundingClientRect(),q=R.width/s.width||1,$=(R.left+R.width/2-r.left)*c-u,G=(R.top+R.height/2-r.top)*c-f,_=(R.width-M*q)/2*c,W=Aee(h,F),H=we.contour;d.beginPath();for(let K=0;K<=H;K++){const se=-Math.PI+2*Math.PI*K/H,me=_-Cee(W,se)*q;K===0?d.moveTo($+me*Math.cos(se),G+me*Math.sin(se)):d.lineTo($+me*Math.cos(se),G+me*Math.sin(se))}d.closePath(),d.strokeStyle=mn(v,1),d.lineWidth=M*q*c,d.stroke(),f0=requestAnimationFrame(B)};return B(),!0}const Tee=[[2e3,3200],[3400,5e3],[5200,6800]],Yw=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let Q1="A",fs=0,br="idle";function Cr(e){br=e,k("pstage").dataset.phase=e}let Xw=0,El=3,Yr=0,Ot=!1,qu=1,_i=0,hh=0,Ua=[],Yy=[];const N1=new Set;function Gv(e,t){const n=setTimeout(()=>{N1.delete(n),e()},t);N1.add(n)}let ph=null;function DP(e,t){zv(),ph=setInterval(e,t)}function zv(){ph!==null&&(clearInterval(ph),ph=null)}function vs(){for(const e of N1)clearTimeout(e);N1.clear(),zv()}function Dee(){if(Ot){const e=Yw[X.level-1]??Yw[0],t=Yy[Math.min(Yy.length-1,Yr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Yr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Yr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Bee(){const e=D("pRemain");if(!e)return;if(!Ot){e.style.display="none",e.textContent="";return}const t=Na(Ua);e.textContent=ja(t),e.style.display="",X.showDiamonds(t)}function Vv(){k("pHudRounds").textContent=String(Yr);const e=D("pHudRoundsWrap");e&&(e.style.display=Ot?"none":""),gs("pLives",El,Ot?It:3),Bee()}function BP(){Pee()||xa(k("pwave"),"go")}function Ree(){xa(k("psquare"),"pulse")}function Zc(e){return(e/1e3).toFixed(2).replace(".",",")}function Jv(){vs(),Cr("countdown");const e=Dee();Q1=e.blind?"B":"A",qu=e.mul,_i=e.tol,fs=e.lo+Math.floor(Be()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Ot?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),DP(()=>{t--,t>=1?(k("pnum").textContent=String(t),Eee()):(zv(),Fee())},Ot?1e3:760)}function Fee(){Cr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=Q1==="A"?Zc(0):"",BP();const e=Date.now();Q1==="A"&&DP(()=>{const t=Date.now()-e;t<fs&&(k("pnum").textContent=Zc(t))},40),Gv($ee,fs)}function $ee(){vs(),Cr("wait"),Q1==="A"&&(k("pnum").textContent=Zc(fs)),Ree(),Gv(()=>{k("pnum").textContent="",Cr("ready")},600)}function Kw(){if(br==="ready")Cr("running"),k("pnum").textContent="",BP(),Xw=Date.now();else if(br==="running")Cr("result"),Wv(Date.now()-Xw);else return!1;return!0}function Iee(e,t){const n=k("prows");oe(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function qee(e,t,n,o){const r=k("prows");oe(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Zc(fs)} s · toi ${Zc(n)} s · écart ${i}${Zc(Math.abs(o))} s${a}`,r.append(s,c)}function Wv(e){vs();const t=e-fs,n=Math.abs(t)/fs;let o,r="";if(_i>0){const i=Math.abs(t);i<=_i*.2?(o="Parfait",r="good"):i<=_i*.4?(o="Excellent",r="good"):i<=_i*.7?o="Bien":i<=_i?o="Presque":o="Loin"}else n<=.04*qu?(o="Parfait",r="good"):n<=.08*qu?(o="Excellent",r="good"):n<=.15*qu?o="Bien":n<=.25*qu?o="Presque":o="Loin";Yr++;const s=o!=="Loin";if(X.signaler(s?"manche-gagnee":"manche-ratee"),s&&vt.mesurer("parfait",Math.abs(t)),s?(hh++,Ha({scoreEl:k("pHudRounds"),scoreValue:Yr,host:k("pHud"),combo:Ot?0:hh,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(hh=0,El--,Wa(k("pHud"))),Ot&&Ua.push(s),Vv(),Ot){const i=_i*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Iee(s,a)}else qee(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Ot){Gv(()=>{Kr(Ua)?RP():Jv()},is);return}k("pnextBtn").textContent=El<=0?"Voir le score":"Suivant"}function RP(){vs(),jv(),Ot||k("presult").classList.remove("show");const e=Ot&&Ol(Ua);Va("pOver",e),Ot?(X.report(e),k("pOverScore").textContent=`${Ua.filter(Boolean).length} / ${Ci}`):k("pOverScore").textContent=`${Yr} instants saisis`,k("pOver").classList.add("show")}function _ee(){vs(),Cr("idle"),El=3,Yr=0,Ua=[],Vv(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function Oee(){vs(),EP(),Cr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Xy(){Ot=X.active,Ua=[],El=Ot?It:3,Yr=0,hh=0,Yy=Vt(Tee),k("parfait").classList.toggle("pdefi",Ot),Vv(),Jv()}let Zw=!1;function Uee(){Zw||(Zw=!0,k("pgoBtn").addEventListener("click",Xy),k("pnextBtn").addEventListener("click",()=>{El<=0?RP():Jv()}),Ya("pOverAgain",()=>{k("pOver").classList.remove("show"),Xy()}),Go("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||Kw()&&e.preventDefault()}),Xo(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||br!=="ready"&&br!=="running"?!1:(e.preventDefault(),Kw(),!0),{section:"parfait",allowWhileTyping:!0}),kb(()=>{br!=="idle"&&vs()}))}function Qee(){!Ot||br==="idle"||br==="result"||(vs(),Cr("result"),Wv(fs*3))}function Nee(){!Ot||br==="idle"||br==="result"||(vs(),Cr("result"),Wv(fs))}const jee={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:_ee,stop:Oee,begin:Xy,passer:Qee,reussir:Nee},Gee=.995,Ky=e=>parseFloat(e)||0;function j1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){j1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&j1(n,t))}return t}function zee(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Ky(t.borderTopWidth),{bas:o}=j1(e,{haut:1/0,bas:n});return o>n?o-n+Ky(t.paddingBottom):0}function Vee(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Ky(getComputedStyle(n).paddingBottom):0)}function Jee(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=j1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Wee(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Vee(e),o=zee(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Gee)return;const s=Math.round(Jee(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let eA=!1;function Hee(){if(eA)return;eA=!0;const e=Wn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Wee(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||AH(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Ln={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},$i=1/240,tA=.25,Yee=12;class FP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Ln.longueur*o/Ln.segments;this.reprendre(Array.from({length:Ln.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>tA&&(this.t=t-tA);this.t+$i<=t;)this.t+=$i,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Ln.segments,i=Ln.longueur*n/s,a=Math.max(0,1-Ln.air*$i),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Ln.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*$i*$i,f.y+=h+Ln.poids*n*$i*$i}for(let u=0;u<Yee;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const ks=e=>Math.round(e*100)/100;function $P(e){if(e.length<2)return"";const t=e;let n=`M${ks(t[0].x)} ${ks(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${ks(t[r].x)} ${ks(t[r].y)} ${ks(s.x)} ${ks(s.y)}`}const o=t[t.length-1];return`${n}L${ks(o.x)} ${ks(o.y)}`}function Xee(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Ln.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D($P(t))),e.beginPath(),e.arc(r.x,r.y,Ln.epais*Ln.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Fc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},mh={tenu:0,souplesse:.5,suit:1.4},_u=[12,18.5],Kee=12-2.6,oo={trait:1,tranche:.7,ecrit:.6},G1=new WeakSet,Zy=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return G1.add(n),n},$d=([e,t])=>[24-e,t],Hv=e=>{const t=[$d(e[0]),$d(e[1]),$d(e[2]),$d(e[3])];return G1.has(e)&&G1.add(t),t},Zee=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],nA=[Zee,Zy([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Zy([12,20.8],[12,16.2])],oA=[Zy([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],z1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],rA=[Hv(z1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],ete=[[12,20.8],[12,22.4]],tte=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],IP=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},nte=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},qP=e=>e*e*(3-2*e),sA=e=>Math.max(0,Math.min(1,e));function b2(e,t){const n=[];for(const o of e){const r=G1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(IP(o,s/r))}return t&&n.pop(),n}function _P(e){const t=sA(Math.abs(e-_u[0])/Kee);return qP(sA((t-mh.tenu)/(1-mh.tenu)))**mh.souplesse}function OP([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-_u[0],s=t-_u[1],i=Math.cos(o),a=Math.sin(o);return[_u[0]+r*i-s*a,_u[1]+r*a+s*i]}const x2=(e,t)=>OP(e,t*_P(e[0]));function ote(){const e=z1[0],t=e[3],n=nte(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Fc.descente];return[r,[r[0],r[1]+Fc.galbeCol],[t[0]+n[0]/o*Fc.galbeEcrit,t[1]+n[1]/o*Fc.galbeEcrit],t]}const UP=ote(),rte=Hv(UP);function iA(e,t){const n=t*_P(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(OP(IP(e,s),n*s**mh.suit))}return o}function QP(e,t){const n=(c,u,f=!1)=>({pts:b2(c,f).map(d=>x2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:b2(c.map(Hv),f).map(d=>x2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:b2([c],!1).map(f=>x2(f,-t)),k:u,ferme:!1}),s=[n(nA,oo.trait,!0),o(nA,oo.trait,!0),...oA.map(c=>n([c],oo.tranche)),...oA.map(c=>o([c],oo.tranche)),...z1.slice(1).map(c=>n([c],oo.ecrit)),...rA.slice(1).map(c=>r(c,oo.ecrit))],i=iA(UP,e),a=iA(rte,-t);return{pages:s,ecrits:[n([z1[0]],oo.ecrit),r(rA[0],oo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function NP(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*qP(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const aA=e=>Math.round(e*1e3)/1e3;function Nr(e,t=!1){return"M"+e.map(n=>`${aA(n[0])} ${aA(n[1])}`).join("L")+(t?"Z":"")}const $r={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},cA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],lA=1.5*24/$r.taille,uA=[12,22.4],ste=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,ite=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function fA(e,t=!1){const n={dy:0,aile:0,reflets:cA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/$r.soufflePeriode)*ite(0,.8,e);n.dy=-3*o,n.aile=$r.pages*o;const r=e-$r.premierReflet;if(r>=0){const s=r%$r.periode;cA.forEach((i,a)=>{const c=(s-a*$r.refletEcart)/$r.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+ste(c)*(i.a-i.de),long:$r.refletLong*i.l})})}return n}let eb=!1,dA=0,Id=!1;const qd=new FP;let gh=null;function ate(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/$r.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),cte(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let hA=0;function cte(e,t){if(t===hA)return;hA=t;const n=QP(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Nr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Nr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Nr(NP(i,lA,lA*oo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Nr(n.gomme,!0))}function lte(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:uA[0]+a.x*o,y:uA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",$P(r)),s?.setAttribute("stroke-width",String(Ln.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Ln.epais*Ln.noeud*o))}function ute(e){gh=e}function fte(e,t){if(e&&!eb&&(dA=t,Id=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,gh&&!Id?qd.reprendre(gh,{x:0,y:0},0):qd.pendre({x:0,y:0},0),gh=null),eb=e,!e)return;const n=(t-dA)/1e3;ate(fA(n,Id)),Id||qd.avancer(n,o=>({x:0,y:fA(o).dy})),lte(qd.points())}function dte(){eb=!1}const No={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},jP="http://www.w3.org/2000/svg",hte="retour",bu="RETOUR",Qa=11,pA=1.3,pte=.2*11,mte=[3.7,13,22.1,32.1,42.5,52.5],gte=56.2,GP=e=>e*e*(3-2*e),mA=e=>1-(1-e)**3,$c=e=>Math.max(0,Math.min(1,e)),tb=e=>e*Math.PI/180;function yte(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function bte(){return Math.min(No.largeur,No.largeur*(1-Math.cos(tb(No.ouverture))))}function gA(e,t){const n=No,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Qa+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*bte(),vy:a+n.fuiteY*n.hauteur}}function xte(e,t){const n=No,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Qa};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Qa};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function vte(e,t,n,o){const r=No;if(o<0)return{x:e.lettres[t],y:Qa,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=$c((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-GP($c((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Ou(e){return{angle:No.ouverture,lettres:e.lettres.map(t=>({x:t,y:Qa,sx:1,sy:1,opacite:1,dedans:!1}))}}function zP(e){return Math.max(...e.map((t,n)=>n*No.decalage+t.duree))}function Mte(e){const t=No;return zP(e)+t.fermeture*1.9+t.tenue+t.reouverture}function wte(e,t,n){const o=No,r=zP(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Ou(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>vte(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Qa,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-$c((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*$c((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=$c((n-a)/o.reouverture);return{angle:o.ouverture*mA(u),lettres:e.lettres.map(f=>({x:f,y:Qa-o.revient*(1-mA(u)),sx:1,sy:1,opacite:GP($c(u*1.4-.25)),dedans:!1}))}}function vo(e,t){const n=document.createElementNS(jP,e);return n.setAttribute("class",t),n}function Ls(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Ate=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Cte(e){const t=No;oe(e),e.setAttribute("aria-label",hte);const n=document.createElementNS(jP,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=vo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=vo("rect","");o.append(s);const i=vo("rect","porte-embrasure"),a=vo("g","porte-lettres"),c=vo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...bu].map(E=>{const P=vo("text","porte-lettre");return P.textContent=E,P}),f=vo("path","porte-trait"),d=vo("path","porte-trait"),h=vo("circle","porte-poignee"),p=vo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=mte,g=gte;function y(){const E=vo("text","porte-lettre porte-mesure");n.append(E);const P=B=>(E.textContent=B,E.getComputedTextLength?.()??0),T=P(bu);if(T>0){const B=Number.parseFloat(getComputedStyle(E).letterSpacing),F=Number.isFinite(B)?B:pte;g=T-F,m=[...bu].map((R,q)=>P(bu.slice(0,q))+(P(bu[q])-F)/2)}E.remove()}let v=gA(g,m),M=[],b=0;function w(){v=gA(g,m),M=v.lettres.map((T,B)=>xte(v,B)),b=Mte(M);const E=t.perspective*t.largeur*Math.sin(tb(t.ouverture)),P=v.yB+E+t.trait;Ls(n,{viewBox:`0 0 ${v.large} ${P}`,width:v.large*pA,height:P*pA})}function A(E){const{x0:P,xR:T,yT:B,yB:F}=v,R=tb(E.angle),q=T-t.largeur*Math.cos(R),$=t.perspective*t.largeur*Math.sin(R),G=Math.max(0,Math.min(q,T)-P);Ls(i,{x:P,y:B,width:G,height:t.hauteur}),Ls(s,{x:P-30,y:B-3,width:G+30,height:t.hauteur+6}),Ls(d,{d:`M${T} ${B}L${T} ${F}L${q} ${F+$}L${q} ${B-$}Z`}),Ls(f,{d:yte(P,T,q,B,F)});const _=Math.abs(T-q)/t.largeur,W=.2,H=q+(T-q)*W,K=B-$*(1-W),se=K+(F+$*(1-W)-K)*t.poigneeY,me=_>=.2;Ls(h,{cx:H,cy:se,r:t.poigneeEpais*.75,opacity:me?1:0}),Ls(p,{x1:H,y1:se,x2:H+(Math.sign(T-q)||1)*t.poignee*_,y2:se,"stroke-width":t.poigneeEpais,opacity:me?1:0}),u.forEach((V,I)=>{const N=E.lettres[I],Y=N.dedans?c:a;V.parentNode!==Y&&Y.append(V),Ls(V,{transform:`translate(${N.x} ${N.y}) scale(${N.sx} ${N.sy})`,opacity:N.opacite})})}let C=0,S=!1;const L=ki({step(){C+=1},draw(){const E=C*1e3/Hn-t.premier,P=E<0?-1:E%t.periode,T=P<0||P>=b;T&&S||(S=T,A(T?Ou(v):wte(v,M,P)))}});return w(),A(Ou(v)),{demarrer(){y(),w(),A(Ou(v)),C=0,S=!0,!Ate()&&!L.running&&L.start()},arreter(){L.stop(),A(Ou(v))}}}const V1="http://www.w3.org/2000/svg",sf=" ",Xr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},kte={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Uu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let ci=!1,af=null,Pl="pixele",Rs=null,oa="",Yv=null,VP=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function xu(e,t,n){const o=document.createElementNS(V1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Dn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),wi=(e,t,n)=>`${Dn(e)} ${e>1?n:t}`;function J1(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const Lte=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Ste(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const Ete=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Pte(){const e=ce("div","carnet-vol"),t={duree:Nu(HE),score:Nu("zephyr"),distance:Nu(WE)},n=vt.dernierVol;for(const[o,r]of Lte){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Ste(a,s):o==="distance"?a.append(Dn(s),ce("small","","m")):a.textContent=Dn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Ete(c):o==="distance"?`${Dn(c)} m`:Dn(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${sf}: ${p}`)),i.append(f)}e.append(i)}return e}function Tte(){const{n:e,nuls:t}=vt.vols;if(e===0)return null;const n=`sur${sf}${Dn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Dn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function JP(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&oa&&(oa="",W1()),Xv(e),k("carnetFermer").focus({preventScroll:!0})}),o}function WP(){const e=new Map(or.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:vt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Dte(e){if(e==="pixele"){const t=WP().titres.length;return["films",t>0?wi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=vt.reconnus("carte").length;return["pays",t>0?wi(t,"pays","pays"):"pays"]}return null}const Bte=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Rte(){const e=ce("div","carnet-liste");for(const t of nl){const n=vt.niveaux(t),o=ce("div",t===Pl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",ay[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Pl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${ay[t]}, ${wi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=Dte(t);a&&i.append(JP(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",Bte(u)));o.append(i,c),o.addEventListener("click",()=>Ite(t)),e.append(o)}return e}function Fte(e,t){const{haut:n,rayon:o,bord:r}=Uu,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Uu.pas],c=document.createElementNS(V1,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,v=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(xu("line",v?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(xu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Uu.grains-.1}`}));else{const m=u.gagnes>0;c.append(xu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(xu("circle","carnet-coeur",{cx:d,cy:h,r:Uu.coeur}))}const p=xu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function HP(){const e=D("carnetMontee");e&&(oe(e),e.append(Fte(vt.niveaux(Pl),e.clientWidth||Uu.largeur)))}const vu=e=>`moy. ${Dn(e/1e3,1)}${sf}s`,$te={pixele:vu,memoire:vu,carte:vu,compte:vu,pansophie:vu,code:e=>`${Dn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${sf}${Dn(e/1e3,2)}${sf}s`};function YP(){const e=k("carnetDetail");oe(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of vt.niveaux(Pl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",wi(o.joues,"joué","joués")),ce("span","",wi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",$te[Pl](o.moyenne)))),n.append(r)}e.append(t,n),HP()}function Ite(e){Pl=e;for(const t of Wn(".carnet-jeu",k(Xr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}YP()}function qte(){const e=k(Xr.stats);oe(e);const t=ce("div","carnet-sous-vol"),n=Tte();n&&t.append(n),t.append(JP("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(Pte(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(Rte(),s),e.append(o,r),YP()}function _te(){const e=k(Xr.films);oe(e);const{titres:t,annees:n}=WP();if(t.length===0){J1(e,"Aucun titre",` reconnu sur ${Dn(or.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}J1(e,wi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Dn(or.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Ote(e){const t=R9(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(V1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(V1,"path");return c.setAttribute("d",t.d),a.append(c),a}function W1(){const e=k(Xr.pays);oe(e);const t=new Set(vt.reconnus("carte")),n=Rs?Rs.filter(i=>t.has(i.fr)).length:t.size,o=Rs?` sur ${Dn(Rs.length)}`:"",r=n>0?J1(e,wi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):J1(e,"Aucun pays",` reconnu${o}`);if(oa&&t.has(oa)&&r.append(` · ${oa}`),!Rs)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Rs){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Ote(i)),a.addEventListener("click",()=>{oa=i.fr;const c=e.scrollTop;W1(),e.scrollTop=c}),s.append(a)}e.append(s)}function Ute(){const e=k(Xr.jour);oe(e);const t=ce("div","carnet-jour"),n=Ks.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Dn(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${wi(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{H1(),Ks.armer(),VP()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function Xv(e,t=!0){const n=Xr[e??"stats"],o=Xr[af??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Xr)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,af=e,k("carnetTitre").textContent=kte[e??"stats"]}}function yA(){const e=af;e&&(Xv(null),k(Xr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Qte(){return ci}function Kv(e){fte(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Nte(){const e=D("carnet");ci||!e||(ci=!0,oa="",qte(),_te(),W1(),Ute(),Rs||B9().then(t=>{Rs=t,ci&&W1()},()=>{}),Xv(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),Yv?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function H1(e=!1){if(!ci)return;ci=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),Yv?.arreter(),dte(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function jte(e){VP=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Nte()}),Yv=Cte(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{af?yA():H1(!0)}),window.addEventListener("resize",()=>{ci&&HP()}),Xo(n=>!ci||n.key!=="Escape"?!1:(af?yA():H1(!0),!0),{section:"home",priority:1})}const _d={fenetre:450,appui:120,lent:400};function bA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Gte{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>_d.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/_d.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-_d.fenetre&&r.t<=t-_d.appui);return o.length?bA(o):n.length?bA(n):null}}const yh=3e3,XP=1.2,nb=60,Ss=20,Ir=.75,cf=42*Ir,KP=23*Ir;function zte(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Vte=(()=>{const e=zte(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<yh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=cf/Ir;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Ir});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Ir});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Ir});else{const c=(25+e()*33)*Ir,u=(9+e()*9)*Ir;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function Jte(e,t){return((e.x-t)%yh+yh)%yh-nb}function ZP(e,t){const n=[];for(const o of Vte){const r=Jte(o,e);r<-nb||r>t+nb||n.push({...o,x:r})}return n}function xA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function vA(e,t,n,o){for(const r of ZP(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+KP;e.fillStyle=He;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+cf,i+c*a),e.lineTo(s+cf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")xA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Ir);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&xA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const lc=.5;class Wte{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ss)*lc),u=Math.ceil((n+2*Ss)*lc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(lc,0,0,lc,Ss*lc,Ss*lc),a.globalAlpha=1,a.clearRect(-Ss,-Ss,t+2*Ss,n+2*Ss),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),vA(a,n,t,o)):vA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const qe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Tl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Dl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Hte=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function e7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const uo={descente:56,remontee:38,pose:40},sd=(()=>{let e=0;const t={};for(const n of Object.keys(uo))t[n]=e,e+=uo[n];return t.fin=e,t})(),Yte=sd.fin,MA=440,wA=22,Xte=.82;function t7(e,t){const n=sd,o=-t*Xte;if(e<n.remontee){const r=e/uo.descente;return MA+(o-MA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/uo.remontee;return o+(wA-o)*Dl(r)}if(e<n.fin){const r=(e-n.pose)/uo.pose;return wA*(1-Dl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Kte(e,t){const n=e7(),o=sd;if(n.saut=t7(e,t),e<o.remontee){const r=e/uo.descente,s=qe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/uo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*qe(r),n.sy=.96+.04*qe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/uo.pose,s=1-qe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Zte(e,t){const n=sd,o=[],r=t7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?qe(e/uo.descente*1.6):1-qe((e-n.remontee)/uo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(uo.remontee+uo.pose);o.push([0,1/(1+Math.max(0,r)/70),qe((s-.4)/.6)])}return o}const uc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function ene(e){const t=(e%400+400)%400;let n=0;for(;n+1<uc.length&&uc[n+1][0]<=t;)n++;const o=uc[(n+uc.length-1)%uc.length][1],[r,s]=uc[n],i=qe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function AA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const ob=170,n7=300,bh=34;function tne(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(AA(e%197),AA(e%431-14)),peur:0,regard:ene(e),rieur:!1};if(t&&e>=ob){const r=(e-ob)%n7;if(r<10){const s=qe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<bh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<bh+10){const s=Math.sin(Math.PI*(r-bh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const An={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},Zv=Math.PI/2;function nne(e){return-Zv*Hte((e-An.rotation)/An.rotationDuree)}const one=!1;function o7(e,t){return 0}function rne(e){const t=(n,o)=>({k:Tl(n/An.flecheTrace),alpha:1-qe((n-o)/14)});if(e>=An.fleche&&e<An.flecheFin+14)return t(e-An.fleche,An.flecheFin-An.fleche);if(e>=An.rappel){const n=(e-An.rappel)%An.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function r7(e){return e===270||e===-90?1:-1}const Oi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function s7(e,t=Math.random){const n=()=>({tours:Math.min(Oi.toursMax,Math.floor(t()*(Oi.toursMax+1)))+.25,duree:Math.round(Oi.dureeMin+t()*(Oi.dureeMax-Oi.dureeMin))});return{oiseau:{...n(),tours:Oi.oiseau},lettres:Array.from({length:e},n)}}function sne(e){return 1-(1-Math.max(0,Math.min(1,e)))**Oi.freinage}function i7(e,t,n=.25){return t*n*4*Zv*(1-sne(e))}const a7={ecart:5};function ine(e){return Math.max(0,...e.lettres.map((t,n)=>n*a7.ecart+t.duree))}function ane(e,t,n,o){return i7((t-e*a7.ecart)/o.duree,n,o.tours)}const rb=34;function cne(e,t,n){return(e+t*Zv)*(1-Dl(n/rb))}const lne=34;function une(e,t,n){if(!(n||!(t>=0&&t<lne))){if(t<7){const o=Tl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Y1=60;function fne(e){return e===null||e<=0?1:1-2*qe((e-10)/35)}function eM(e,t){return t.h>0?e.h/t.h:1}function dne(e,t,n,o){const r=eM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of ZP(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+cf):d.x;f.push({t:"gate",x:i(p),w:cf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+KP)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function hne(e,t){return XP/eM(e,t)}function pne(e,t,n){const o=eM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function mne(e){return Dl(e/Y1)}function gne(e){return qe((e-Y1*.4)/(Y1*.6))}const Pt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function c7(){const e=Pt.touche-Pt.entre,t=Pt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Pt.entre,plane:Pt.entre+e*.38,freine:Pt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const l7=(22.4-12)/24,Kn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function v2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Od(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function CA(e){const t=Pt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Pt.ecart+n:e.oiseau.gauche-Pt.ecart-n,a={x:e.cible.x+8*Pt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function yne(e){return[[e.entre,Pt.battements],[e.plane-.06,Pt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function bne(e){return[[e.entre,Pt.ailes],[e.plane-.06,Pt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Pt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function xne(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const fc=1/240;class vne{constructor(t){this.scene=t}horaire=c7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new FP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+l7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=yne(n),r=Math.ceil((n.fin-n.entre)/fc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*fc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let v=0;g<n.plane?v=1+.55*y:g<n.freine?v=1-.25*Kn(n.plane,n.freine,g):g<n.touche&&(v=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=v*fc,a+=2*Math.PI*v2(o,g)*fc}const u=i[Math.round((n.touche-n.entre)/fc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=CA(this.scene),d=[0];let h=Od(f,0);for(let m=1;m<=400;m++){const g=Od(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/fc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=CA(o),i=Pt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Od(r,c);const d=Od(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=v2(bne(n),t);t>n.freine+.08&&t<n.touche&&(p=Pt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=v2(xne(n),t)+p*Math.sin(h);const g=i*26*Kn(n.touche-.02,n.touche+.06,t)*(1-Kn(n.saut-.14,n.saut-.02,t));let y=m+g,v=0,M=1,b=1;if(a<1){const w=.18-.1*Kn(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),v=Math.max(-8,Math.min(8,d*2))*(1-Kn(n.freine-.1,n.freine+.1,t)),v+=-13*Kn(n.freine-.06,n.freine+.2,t)*(1-Kn(n.touche-.1,n.touche,t));const A=Kn(n.plane-.05,n.plane+.15,t)*(1-Kn(n.freine-.15,n.freine,t))*Kn(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;u+=Pt.balance*Math.sin(C)*A,v+=7*Math.cos(C)*A,y+=5*Math.cos(C)*A,m-=5*Math.cos(C)*A}else{const w=(L,E)=>t>=L?E*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const C=(L,E,P)=>t>=L?E*Math.exp(-(t-L)/.28)*Math.sin((t-L)*P):0;if(v=C(n.touche,-11*i,13)+C(n.reTouche,Pt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const S=Kn(n.repos,n.fin,t);v*=1-S,M=1+(M-1)*(1-S),b=1+(b-1)*(1-S)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=Kn(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:v,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let kA=null;function Mne(){return typeof Path2D>"u"?null:(kA??=tte.map(e=>new Path2D(e)),kA)}let dc=null;function wne(e){return dc??=document.createElement("canvas"),(dc.width!==e.width||dc.height!==e.height)&&(dc.width=e.width,dc.height=e.height),dc.getContext("2d")}function Ane(e,t,n,o,r){const s=Mne();if(!s||t.fini)return;const i=wne(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+l7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,v=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||v<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,v),i.setTransform(f),i.save(),u(i);const M=QP(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Nr(w.pts,w.ferme)));i.lineWidth=c*oo.tranche,i.stroke(new Path2D(Nr(ete))),i.globalCompositeOperation="destination-out";const b=new Path2D(Nr(M.gomme,!0));i.lineWidth=c+2*Fc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,v,m,g,y,v),e.restore(),e.save(),u(e),e.lineWidth=c*oo.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Nr(w.pts)));for(const w of M.bords)e.fill(new Path2D(Nr(NP(w,c,c*oo.ecrit),!0)));e.translate(0,Fc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const so={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Cne='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',kne=44,u7=30,f7=34,d7=9;(so.texte.length-1)*d7+u7+f7;function Lne(e,t){return`${e.poids} ${t}px ${Cne}`}function h7(e,t,n){e.font=Lne(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function LA(e,t,n,o,r){const s=h7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function SA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=h7(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*d7,p=Math.max(0,Math.min(1,h/kne)),m=Math.max(0,Math.min(1,(h-u7)/f7)),g=m*m*(3-2*m),y=e.measureText(d).width,v=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),v!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(v),e.translate(-(u+y/2),-(n-w))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const jr=3,lf=20,EA=lf+sd.remontee,Bl=lf+Yte,M2=c7().fin*60,p7=Bl-30,Sne=12,Ene=72,m7=60,Pne=40,Tne=90,Oe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let li=null,kr=null,sb=null,g7=0,re=0,ve="repos",Te=!1,X1=0;const $t=1/0;let Rl=$t,Fl=$t,Yo=$t,d0=-1,K1=0,y7=Math.random,ba=s7([...so.texte].length,y7),uf=0,Z1=0,w2=null,jo=$t,dm=$t,id=$t,ad=$t,ep=$t,hm=!1,tp=null,_n=null,ui=null,fo=null,Ro={x:0,y:0},ff=!1,df=!1,Un=null,h0=!1,ho=!1,tM=$t,pm=0,xh=1,ib=0,p0=null,hf=!1,fi=null,pf=!1;function ds(){return typeof matchMedia=="function"&&matchMedia(wf).matches}function Dne(){if(!ho)return null;if(fi)return fi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Bne=56;function bn(){const e=kr?.width??0,t=kr?.height??0,n=t>e,o=t/2,r=Dne();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Bne:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function b7(e){return e.h/2-11*jr-(e.port?56:22)}function x7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!kr||!t)return null;const n=kr.ctx,o=so.taille*e.titreEch,r=LA(n,e.cx,so,o,0),s=LA(n,e.cx,so,o,[...so.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*jr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function PA(e,t){if(!Te&&e<lf)return null;let n=t.cx,o=t.cy,r=jr,s;Te?s=e7():e<Bl?s=Kte(e-lf,b7(t)):s=tne(e-Bl,ve==="repos"),n+=s.dx,Te||une(s,e-Rl,ds());let i=0;if(e>=Fl&&e<Yo){const h=e-Fl;i=o7();const p=(h-An.rotation)/An.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Yo;if(a>=0&&!Te&&one){i=cne(K1,d0,a);const h=Math.abs(K1+d0*(Math.PI/2));if(h>.1&&a<rb){const p=a/rb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-qe(p*1.4)))}}else if(a>=0&&!Te&&a<ba.oiseau.duree){const h=a/ba.oiseau.duree;i=i7(h,d0,ba.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*qe((h-.75)/.25))}ve==="calibre"&&e>=jo&&(n+=Ro.x,o+=Ro.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Ro.x,Ro.y)/12)));const c=e-id;!Te&&c>=0&&c<m7&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-ad;if(f>=0&&_n)if(f<Oe.elan){const h=qe(f/Oe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Oe.elan)/(Oe.pose-Oe.elan)),p=Dl(h);n=_n.de.x+(_n.vers.x-_n.de.x)*p,o=_n.de.y+(_n.vers.y-_n.de.y)*p,r=jr+(1-jr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-qe(h*2)}let d=o+s.dy*(r/jr)-s.saut*(r/jr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const v=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-v/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Rne(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,pp(e,t.o.queue),e.fill(),t.o.rieur?ZD(e):Cf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Fne(e,t,n){if(t.ombre<=0)return;const o=re-lf;if(!Te&&o>=0&&re<Bl){for(const[i,a,c]of Zte(o,b7(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/jr),3.6*s*(t.s/jr),0,0,7),e.fill(),e.restore()}function $ne(){const e=[],t=Math.min(Rl,re);for(let n=Bl+ob+bh;n<t;n+=n7)e.push([n,.45]);return ds()||e.push([Rl+24,.35]),e}function Ine(e,t){const n=t.base+11*t.s+3;for(const[o,r]of $ne()){const s=re-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=He;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Tl(i)*(.6+u*.3)),n-2-6*Tl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function qne(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function _ne(e,t){if(re<Fl)return;const n=(1-uf)*(1-Math.min(1,Math.max(0,re-Yo)/10));if(n<=0)return;const o=re-Fl,r=Te?-Math.PI/2:nne(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/An.trace);if(e.setLineDash([a*640,9999]),qne(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:qe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),re>=Yo)return;const c=Te?{k:1,alpha:1}:rne(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*qe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function One(e,t){if(ve==="calibre"&&re>=jo){const r=re-jo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Tl(a),0,7),e.stroke(),e.restore()}return}const o=re-id;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-qe(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Tl(r),0,7),e.stroke(),e.restore()}}function Une(e,t){const n=_n?.cadre;if(!n)return;const o=qe(t/.5),r=qe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Ic=0,TA=-1;function v7(e){Math.abs(e-TA)<.004||(TA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function DA(e,t,n){Ic=1-(1-Ic)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function nM(){if(!kr)return;const e=kr.ctx,t=bn();e.clearRect(0,0,t.w,t.h),Ic=0;const n=re-ad;let o=n>=0?1-qe((n-Oe.voile[0])/(Oe.voile[1]-Oe.voile[0])):1;if(ho){o=Math.min(o,1-qe((re-dm)/Tne));const i=1-qe((re-tM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Ic=1-(1-Ic)*(1-i*o),e.fillStyle=Ue,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&DA(e,t,o),sb?.cacher()}else{const i=Te?1:qe(re/50);hf=t.port&&ds(),sb?.dessiner(t.w,t.h,pm,i*.85,o,hf?"couche":"droit"),o>0&&DA(e,t,o)}n>=0&&!ho&&Une(e,(n-Oe.cadre[0])/(Oe.cadre[1]-Oe.cadre[0]));const r=Un&&n<0?Un.etat(re/60):null;if(Te||re>=EA){const i=so.taille*t.titreEch;if(n<Oe.titre[0]||!_n?.titre)n<Oe.titre[0]&&SA(e,t.cx,t.titreY,so,i,Te?1/0:re-EA,h0?0:1,Qne());else{const a=Dl((n-Oe.titre[0])/(Oe.titre[1]-Oe.titre[0])),c=_n.titre,u={...so,esp:so.esp+(c.esp-so.esp)*a};SA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,h0?0:1-qe((a-.7)/.3))}}const s=PA(re,t);if(s&&ff===!1){if(Fne(e,s,t),n<0&&Ine(e,s),_ne(e,t),One(e,t),n>=Oe.elan&&n<Oe.pose+12){e.save(),e.fillStyle=He;for(let i=1;i<=5;i++){const a=PA(re-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-qe((n-Oe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Rne(e,s)}r&&Un&&!r.fini&&!h0&&(Xee(e,Un.ficelle.points(),Un.scene.taille/48,J),Ane(e,r,Un.scene.taille,1.5,J)),v7(Ic)}function Qne(){const e=re-Yo;if(!(Te||!(e>=0)||e>ine(ba)))return t=>ane(t,e,d0,ba.lettres[t])}let ab="";function M7(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&re>=jo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!Te&&re-jo<Pne);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===ab)return;ab=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Nne(){if(bn().port&&ds()){w7();return}A7()}function w7(){ve="tourne",Fl=re,dm=$t,Yo=$t,uf=Z1=0,w2=null,p0=null,fo?.(),fo=hm?vE(e=>{if(ve!=="tourne")return;w2??=e.roll,p0=e.roll-w2;const t=Math.abs(p0);Z1=Math.max(0,Math.min(1,(t-12)/30))}):null}function A7(){if(!hm||pf){ub(RA());return}ve="calibre",jo=re+RA(),dm=jo,ui=new Gte,ep=$t,fo?.(),fo=vE((e,t)=>{ve!=="calibre"||!ui||re<jo||(ui.ajouter(e,t),ep=re)})}function C7(e){if(!li||!kr||ve==="depart"||ve==="parti")return;const t=!Te&&ds()&&!e.port;if(t&&!ho){const n=hf;hf=!1;const o=r7(T7());li.ouvrirApercu(n?(r,s)=>jne(e,o,r,s):void 0),ho=!0,tM=n?-$t:re,D("taw")?.classList.add("apercu","entree-titre"),L7()}else!t&&ho&&(mm(),D("taw")?.classList.remove("apercu","entree-titre"),li.fermerApercu(),ho=!1)}function BA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function jne(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=BA("#tawCanvas",s,i),u=BA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return fi={t:re,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:dne(pm,a,f,t),allure:hne(a,f)}}const oM=()=>document.querySelector("#taw .g-cadre"),k7=()=>document.querySelector("#taw .g-bande");function L7(){if(!fi)return;const e=re-fi.t,t=oM(),n=k7();if(e>=Y1||!t){mm();return}const{canevas:o,ecran:r,origine:s}=fi,i=mne(e),a=pne(i,r,o),c=gne(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function mm(){fi=null,D("taw")?.classList.remove("liaison");const e=oM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=k7();t&&(t.style.opacity="")}function Gne(e){const t=oM();if(!fi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function zne(){const e=Math.max(0,re-ib);if(ib=re,Te)return;const t=ve==="tourne"&&hm?fne(p0):1;xh+=(t-xh)*.3,pm+=XP*xh*e}let cb=!1;function S7(e){const t=cb&&!e.port;cb=e.port,!(!t||!ds())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&E7()}function E7(){K1=ve==="tourne"?o7():0,Yo=re,d0=r7(T7()),ba=s7([...so.texte].length,y7)}function RA(){return Yo===$t?0:Math.max(0,Yo+ba.oiseau.duree+Sne-re)}function P7(e){h0=ds()&&!e.port&&ve!=="repos"&&ve!=="demande"}function lb(){zne(),S7(bn()),C7(bn()),L7(),df&&ve==="repos"&&re>=p7&&np();const e=bn();if(ve==="demande")tp!==null&&(Te||ds()||re-Rl>=24)&&Nne();else if(ve==="tourne")uf+=(Z1-uf)*.3,e.port||(Yo===$t&&E7(),fo?.(),fo=null,A7());else if(ve==="calibre"&&ui){if(e.port&&ds()){w7();return}const t=ui.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Ro={x:Ro.x+(n.x-Ro.x)*.3,y:Ro.y+(n.y-Ro.y)*.3},re-jo>Ene&&ep===$t&&(fo?.(),fo=null,ub())}else if(ve==="note")re-id>=(Te?20:m7)&&ub();else if(ve==="depart"){const t=re-ad,n=D("taw");ho&&t>=Oe.voile[0]&&n?.classList.remove("apercu"),t>=Oe.titreReel&&n?.classList.remove("entree-titre"),t>=Oe.bande&&n?.classList.remove("entree-bande"),t>=Oe.pose&&!ff&&(ff=!0,ho?Nt.finApercu({garderTenue:pf}):Nt.envol()),t>=Oe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Oe.fin&&D7()}}function T7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Vne(){if(ve!=="calibre"||!ui||re<jo)return;const e=ui.reference(performance.now());e&&CV(e),pf=!0,fo?.(),fo=null,ve="note",id=re,Ro={x:0,y:0}}function ub(e=0){if(!li)return;if(ve="depart",ad=re+e,ho){Nt.choisirDepart(Oe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),_n=Gne(FA);return}if(Te){li.ouvrirVol(pf),Nt.envol(),ff=!0,D7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),li.ouvrirVol(pf),_n=FA()}function FA(){const e=bn(),t=Nt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function D7(){ve="parti",v7(0),mm(),ho=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(X1),fo?.(),fo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),li?.fermerAccueil()}function B7(e){if(ve==="parti"||(re=Te?re+1:(e-g7)/1e3*60,lb(),ve==="parti"))return;if(P7(bn()),Un&&re<M2&&(Un.scene=x7(bn())??Un.scene),Un?.avancerFicelle(re/60),Un&&re>=M2){const n=Un.relaisFicelle();n&&ute(n)}nM(),M7(bn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),Kv(ve==="repos"&&!df&&(Te||re>=Math.max(Bl,M2))),X1=requestAnimationFrame(B7)}function np(){if(!(ve!=="repos"||Qte())){if(Kv(!1),!Te&&re<p7){df=!0,m1();return}df=!1,Rl=re,ve="demande",tp=null,m1().then(e=>{hm=e,tp=e,Te&&lb()}),Te&&lb()}}function Jne(){if(!kr)return;kr.measure(),cb=bn().port,cancelAnimationFrame(X1),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,g7=performance.now(),re=0,ve="repos",Rl=Fl=Yo=jo=dm=id=ad=$t,uf=Z1=0,K1=0,h0=!1,ep=$t,tp=null,_n=null,ui=null,ff=!1,df=!1,ho=!1,tM=$t,mm(),pm=0,xh=1,ib=0,p0=null,hf=!1,D("taw")?.classList.remove("apercu"),Ro={x:0,y:0},ab="",D("accueilMot")?.classList.remove("on"),Ks.quitter(),H1();const e=Te?null:x7(bn());Un=e?new vne(e):null,Kv(Te),nM(),X1=requestAnimationFrame(B7)}function Wne(e){li=e,sb=new Wte(k("accueilFond")),kr=Cb(k("accueilCanvas"),()=>{ve!=="parti"&&(C7(bn()),P7(bn()),S7(bn()),nM(),M7(bn()))}),k("home").addEventListener("click",np),k("home").addEventListener("pointerdown",Vne),Xo(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(np(),!0),{section:"home"})}const Hne=new Set(["parfait"]),Yne=8e3;let $l=null,m0=0,Zn=null;function R7(){return $l?D($l.section):null}function F7(){return!!R7()?.querySelector(".g-over.show")}function Xne(){Zn?.classList.remove("on")}function Kne(){if(m0=0,!$l||F7())return;const e=R7()?.querySelector(".g-cadre");e&&(Zn||(Zn=document.createElement("button"),Zn.type="button",Zn.className="link g-passe",Zn.textContent="Je passe",Zn.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Zne()})),Zn.parentElement!==e&&e.appendChild(Zn),Zn.offsetWidth,Zn.classList.add("on"))}function Zne(){const e=$l;!e||F7()||e.passer()}function eoe(e){rM(),!Hne.has(e.key)&&($l=e,m0=setTimeout(Kne,Yne))}function rM(){m0&&clearTimeout(m0),m0=0,Xne(),Zn?.remove(),$l=null}const op=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function toe(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,v=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,b=ht.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*ht.flotte*op(f*2),C=t/u;return{x:e.x+y*w/M+A,y:e.y+b*f+(v-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const noe=ht.effrite+ht.vie[1],ooe={cote:150,haut:140,bas:260};let vh=null;function fb(){vh?.boucle.stop(),vh?.cv.remove(),vh=null}function roe(){return Lh.map(e=>sx(e,1))}function soe(e,t){return ht.effrite*op(e+(t-.5)*.25)}function ioe(e,t){const n=op(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:op(e/ht.installe)}}const aoe=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function coe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function loe(e){if(fb(),coe())return!1;const t=Ak(e,ooe);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let P=0;P<i.length;P++)m.push(a[P]*r+i[P]);const{morceaux:g}=hS(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=mS(s,r,m,t);if(!y||!g.length)return!1;let v=1;for(const P of g)v=Math.max(v,Math.hypot(P.cx/o-h,(P.cy/o-p)*2));const M=pS(g),b=roe(),w=g.map((P,T)=>{const B=P.cx/o,F=P.cy/o,R=[0,0,0,0,0,0,0].map(()=>Math.random()),q=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:B,y:F,ox:h,oy:p,h:R},m:P,place:M.places[T]??{x:0,y:0},depart:soe(Math.hypot(B-h,(F-p)*2)/v,Math.random()),teinte:q,papier:P.pixels.length>=o*o,parti:!1}}),A=Jg(s,r,g,M),C=Jg(s,r,g,M,P=>aoe(w[P]?.teinte??"#16160F"));if(!A||!C)return!1;let S=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const P of w){const T=toe(P.p,S-P.depart);if(!T)continue;const B=ht.vie[0]+(ht.vie[1]-ht.vie[0])*P.p.h[2],{vire:F,installe:R}=ioe(S-P.depart,B),q=P.m,$=q.x1-q.x0+1,G=q.y1-q.y0+1,_=$/o,W=G/o,H=q.x0/o-P.p.x,K=q.y0/o-P.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*R),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*R),F<1&&(n.globalAlpha=T.alpha*(1-F),n.drawImage(A,P.place.x,P.place.y,$,G,H,K,_,W)),!(F<=0))if(P.papier){n.globalAlpha=T.alpha*F*(1-F),n.drawImage(C,P.place.x,P.place.y,$,G,H,K,_,W),n.globalAlpha=T.alpha*F,n.fillStyle=P.teinte;const se=q.long?2:3,me=q.long?4.5:3,V=_+(se-_)*F,I=W+(me-W)*F;n.fillRect(-V/2,-I/2,V,I)}else n.globalAlpha=T.alpha*F,n.drawImage(C,P.place.x,P.place.y,$,G,H,K,_,W)}n.globalAlpha=1},E=ki({step(){S+=1e3/Hn;for(const P of w)P.parti||S<P.depart||(P.parti=!0,y.retirer(P.m));return S<noe?!0:(fb(),!1)},draw:L});return Ck(t,"zconfettis"),L(),vh={boucle:E,cv:t.cv},E.start(),!0}const uoe=420,$A=280,foe=50,gm=380,sM=160,hc=560,$7=180,I7=sM+20+gm,A2=I7+$7,Fs=sM+20+gm,db=uoe,doe=380,C2=170,Mu=1900,q7="rgba(22,22,15,0.08)",_7="var(--slow)",O7="var(--bouclier)",Xa=new Map,hb=new Map;let go=null,U7=null;function hoe(e,t){for(const n of e)Xa.set(n.key,n);U7=t}function pb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function iM(){D("defiBanner")?.classList.remove("on")}let Os=null,Il=!1,g0=null,$s=null,aM="0%",rp="0%",mb=0;function poe(){Il&&ym();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),g0=e.parentElement,!g0))return;$s=document.createElement("div"),$s.dataset.zspacer="1",$s.style.height=`${o.bottom-n.top}px`,$s.style.width="100%",$s.style.pointerEvents="none",g0.insertBefore($s,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=q7};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),mb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";aM=a(s),rp=a(i),s&&(s.style.height="100%",s.style.background=_7),i&&(i.style.height="100%",i.style.background=O7,i.style.marginLeft="auto"),document.body.append(e,t),Os=e,Il=!0,Nt.holdGauges(!0)}function ym(){if(Il){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",aM],["tawWipeFill",rp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??g0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}$s?.remove()}D("zTimebar")?.remove(),Nt.holdGauges(!1),Os=null,Il=!1,g0=null,$s=null}let yt=null,Qn=null,Qu=null,el=null;function moe(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(bm(),yt=document.createElement("div"),yt.id="zHud",yt.style.left=`${o.left}px`,yt.style.top=`${o.top}px`,yt.style.width=`${o.width}px`,yt.style.height=`${o.height}px`,Qn=t.cloneNode(!0),Qn.removeAttribute("id"),Qn.removeAttribute("aria-live"),Qn.style.left=`${r.left+r.width/2-o.left}px`,Qu=n.cloneNode(!0),Qu.removeAttribute("id"),Qu.style.left=`${s.left+s.width/2-o.left}px`,yt.append(Qn,Qu),document.body.appendChild(yt),document.body.classList.add("zhud"),el=e,e.style.visibility="hidden")}let cM=!1,y0=null;function goe(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function mf(){if(!cM||!yt||!Qn)return;const e=parseFloat(yt.style.left)||0,t=parseFloat(yt.style.top)||0,n=e+(parseFloat(yt.style.width)||0)/2,o=Qn.getBoundingClientRect().width,r=ct.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?goe():0,a=s+i+o;Qn.style.left=`${n+a/2-o/2-e}px`,r&&ct.placer(n-a/2+s/2,t)}function yoe(){if(lM(),!(!yt||!Qn)){if(cM=!0,typeof ResizeObserver=="function"){y0=new ResizeObserver(()=>mf()),y0.observe(Qn);const e=ct.bloc();e&&y0.observe(e)}mf()}}function lM(){y0?.disconnect(),y0=null,cM=!1}function boe(){const e=el,t=yt;Eoe(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${C2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${C2}ms ease`,t.style.opacity="0"),el=null,window.setTimeout(()=>{bm(),e&&(e.style.transition="",e.style.opacity="")},C2)}function bm(){lM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),el&&(el.style.visibility=""),el=null,yt=null,Qn=null,Qu=null}function uM(){return go?Xa.get(go)??null:null}function fM(){const e=uM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function gb(e){if(!Os||!go||fM())return;const t=uM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Os.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Os.offsetWidth):Os.style.transition="none",Os.style.top=`${r.top}px`)}function yb(e){if(!yt||!go||fM())return;const t=uM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(yt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",yt.offsetWidth):yt.style.transition="none",yt.style.top=`${o.top}px`,mf())}function IA(){gb(!1),yb(!1)}function qA(e){return e.filter(t=>t==="plein").length}function _A(e,t){oe(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function xoe(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function voe(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Moe={diamonds(e){if(!Qn)return;const t=Qn;if(t.classList.contains("dia")){const n=qA(xoe(t));_A(t,e),qA(e)>n&&voe(t),mf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),_A(t,e),t.style.opacity="1",mf()},170)},entame(e){ct.entamer(e)},time(e){const t=Os?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||X.miseGardee)&&ct.acquire(),Ooe()}};function woe(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Aoe(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Coe(){const e=Nt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Nt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${hc}ms ${s}`,`top ${hc}ms ${s}`,`font-size ${hc}ms ${s}`,`letter-spacing ${hc}ms ${s}`,`text-indent ${hc}ms ${s}`,`font-weight ${hc}ms ${s}`].join(", "),r.style.left=`${Aoe(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function koe(){const e=D("tawLives");e&&Wn(".heart",e).forEach((t,n)=>{const o=90+n*foe;t.style.transition=[`transform ${$A}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${$A}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Loe(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=sM+20+gm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Soe(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=mb>0?mb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Fs}ms ease`,f.style.backgroundColor=q7;n.style.transition=`background-color ${Fs}ms ease, width ${Fs}ms ${r}`,n.style.backgroundColor=_7,n.style.width=aM,o.style.transition=[`background-color ${Fs*.6}ms ease`,`width ${Fs}ms ${r}`,`margin-left ${Fs}ms ${r}`].join(", "),o.style.backgroundColor=O7,o.style.width=rp,o.style.marginLeft=`calc(100% - ${rp})`}function Eoe(){const e=D("tawLives");if(e)for(const t of Wn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Poe(){const e=D("tawLives");if(e)for(const t of Wn(".heart",e))t.style.transition=[`transform ${db}ms cubic-bezier(.42,0,.2,1)`,`opacity ${db*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Toe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${gm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Doe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Fs}ms ease`,t.style.opacity="1")}}function ql(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Wn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Il&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Wn(".zmorph-title"))o.remove()}let bb=null;function Q7(e="taw"){gf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),bb=o}function gf(){bb?.remove(),bb=null}let xb=null;function Boe(e,t,n){if(dM(),!e||!t||!(t.width>0))return;const o=Roe(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),xb=o,n?loe(o):yS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${doe}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Roe(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Wn("[id]",t))n.removeAttribute("id");for(const n of Wn("button",t))n.remove();return t.className="zover",s$(t),t}function dM(){xb?.remove(),xb=null}function Foe(){ym(),bm(),gf(),dM(),ql(),document.body.classList.remove("zdefi")}let qc=null;const $oe="(orientation: landscape) and (max-height: 500px)";function Ioe(e){const t=Xa.get(e);if(!t)return;if(hM(),yt){yoe();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;qc=document.createElement("div"),qc.className="zscore-slot",n.insertAdjacentElement("afterend",qc);const o=qc,r=ct.origine();window.matchMedia($oe).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ct.toEl(o))}function hM(){lM(),qc?.remove(),qc=null}function qoe(e){if(hb.has(e.key))return;const t=D(e.againButtonId);hb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function N7(e){const t=Xa.get(e),n=hb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function _oe(e,t=1){const n=Xa.get(e),o=U7;if(!n||!o)return;go=n.key,qoe(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),mM()},r.style.display="none"),Ai("defi"),X.begin(n.key,t),vt.ramasser(n.key,t),X.setPresenter(Moe),document.body.classList.add("zdefi"),iM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),X.setInjecting(!0),o(n.key),X.setInjecting(!1),n.begin(),eoe(n);const u=D(n.section);u&&!pb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),Ioe(n.key),requestAnimationFrame(()=>{gb(!0),yb(!0)}),setTimeout(()=>{gb(!1),yb(!1)},430)};if(pb()){i();return}yf(!0),setTimeout(()=>yf(!1),A2+480),poe(),Q7(),zG(),woe();const a=Coe();koe(),n.key==="parfait"?Toe():Loe();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{moe(),s&&(s.style.transition=`opacity ${$7}ms ease`,s.style.opacity="0")},I7),setTimeout(gf,A2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(ql,320)):setTimeout(ql,120)},A2)}let b0=0;function pM(){b0&&window.clearTimeout(b0),b0=0}function Ooe(){pM(),b0=window.setTimeout(()=>{b0=0,mM()},n$)}function yf(e){document.body.classList.toggle("zbascule",e)}let sp=!1,vb=[];function Uoe(){for(const e of vb)clearTimeout(e);vb=[],sp=!1}function mM(){if(pM(),!go||sp)return;const e=go,t=Xa.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;rM(),t?.stop(),N7(e);const r=X.erreurs,s=X.miseGardee,i=X.end();if(vt.clore(i&&r===0),X.setPresenter(null),iM(),pb()||!Il){gf(),OA(e,i,0,r,s),ym(),bm(),ql();return}sp=!0,yf(!0),Q7(t?.section),Boe(n,o,i),OA(e,i,Mu,r,s),ql(),boe(),vb=[window.setTimeout(()=>{e==="parfait"?Doe():Soe()},Mu-Fs),window.setTimeout(Poe,Mu-db),window.setTimeout(()=>Qoe(),Mu),window.setTimeout(gf,Mu+380)]}function OA(e,t,n,o=0,r=t){const s=Xa.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-MS):0;a>0?window.setTimeout(()=>ct.evaporate(),a):ct.evaporate()}hM(),go=null,Nt.resumeFromInjection(t,n,o,r)}function Qoe(){sp=!1,yf(!1),ym(),dM(),ql()}function Noe(){Uoe(),mG(),fb(),Nt.arreterSpectateur(),pM(),yf(!1),rM(),Foe(),ct.kill(),hM(),go&&(N7(go),go=null),X.end(),vt.clore(!1),X.setPresenter(null),iM()}let UA=!1;function joe(){UA||(UA=!0,cO(),window.addEventListener("resize",IA),window.addEventListener("scroll",IA,{passive:!0}),Xo(e=>e.key!=="Enter"||!go||!fM()?!1:(e.preventDefault(),e.stopPropagation(),mM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const xm=[eY,pY,KY,fX,KX,jee,yee],gM=["home","taw",...xm.map(e=>e.section)],j7={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Goe(){for(const e of gM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function vm(){zoe();for(const e of xm)e.stop();X.injecting?Nt.suspend():(Nt.stop(),ct.kill())}function G7(e){Goe(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=j7[e]??"Déclic"}function Mh(){Noe(),vm(),G7("home"),Jne()}let x0=0;function zoe(){x0&&window.clearTimeout(x0),x0=0,Go("main").classList.remove("cede")}function Voe(){if(x0)return;const e=Go("main");if(X.injecting||document.body.classList.contains("zbascule"))return Mh();e.classList.remove("monte"),e.classList.add("cede");const t=Ab(e);if(!(t>1))return Mh();x0=window.setTimeout(()=>{Mh(),e.classList.add("monte")},t)}function Joe(e){vm();for(const t of gM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Nt.preparer({garderTenue:e})}function Woe(e){vm();for(const t of gM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Nt.apercu(e)}function Hoe(){Nt.stop(),k("taw").classList.remove("show")}function Yoe(){k("home").style.display="none",document.title=j7.taw??"Déclic"}function Xoe(e){const t=xm.find(n=>n.key===e);t&&(vm(),G7(t.section),t.begin())}function Koe(){Wne({ouvrirVol:Joe,ouvrirApercu:Woe,fermerApercu:Hoe,fermerAccueil:Yoe}),hoe(xm,Xoe);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Voe);const e=Go("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let qr=null,k2=null;function Zoe(e){if(!CN()||A_())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();U.origine.x=n.left+t.clientLeft-o.left,U.origine.y=n.top+t.clientTop-o.top}function ere(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function tre(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const z7=30,nre=3;let QA=z7,NA="",jA=null;function ore(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=nre)}function rre(e){if(++QA<z7)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...kN(),n,t.width,t.height];if(!ore(jA,o)||CB())return;QA=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=tre(t.height,n,i);r=ere(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(jA=o,r!==NA&&(NA=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function L2(){if(qr){Zoe(qr.ctx.canvas);const e=KA(),t=e?performance.now():0;DN(qr.ctx,qr.width,qr.height),e?.("lavis",performance.now()-t),C_(),rre(qr.ctx)}m$()}function sre(){if(k2)return;const e=k("lavisFond");qr=Cb(e,(t,n)=>{U.largeur=t,U.hauteur=n,L2()}),U.largeur=qr.width,U.hauteur=qr.height,_g(),document.addEventListener("visibilitychange",()=>{document.hidden||_g()}),k2=ki({step:dN,draw:L2}),k2.start(),L2()}const ire=8,are=90;function cre(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=ire&&n<=are?n:0}function lre(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function GA(e=lre()){document.documentElement.classList.toggle("ampute",cre(e)>0)}let zA=!1;function ure(){zA||(zA=!0,GA(),window.addEventListener("resize",()=>GA()))}function fre(){Y7(),Nt.install(),XH(),fY(),HY(),cX(),HX(),gee(),Uee(),Z8({onLaunch:_oe}),Nt.features.relics=!0,joe(),Hee(),sre(),ure(),Koe(),jte(np),Mh(),document.documentElement.classList.add("pret"),z9().catch(()=>{})}fre();Mb(()=>import("./essai-CrowriHM.js"),[],import.meta.url).then(e=>e.installEssai());export{y3 as A,zN as B,_e as C,VN as D,DR as E,dre as F,nl as G,n1 as H,Ib as I,ic as J,rs as K,Ei as L,qb as M,ay as N,KE as O,hre as P,Cre as Q,Mre as R,Hn as S,bre as T,io as V,gre as a,yre as b,ER as c,t8 as d,X as e,wre as f,Sre as g,Are as h,vre as i,oe as j,xre as k,pre as l,TR as m,A8 as n,xm as o,mre as p,Sa as q,kre as r,Lre as s,np as t,D as u,JU as v,l as w,Ere as x,mM as y,p3 as z};
