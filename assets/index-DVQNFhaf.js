(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const eT="modulepreload",tT=function(e,t){return new URL(e,t).href},CM={},Eb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=tT(f,o),f in CM)return;CM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":eT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},wu=[];function nT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function oT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Ho(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&oT(i.target)?!1:e(i),priority:n};return wu.push(s),wu.sort((i,a)=>a.priority-i.priority),()=>{const i=wu.indexOf(s);i>=0&&wu.splice(i,1)}}let LM=!1;function rT(){LM||(LM=!0,document.addEventListener("keydown",e=>{for(const t of wu)if(!(t.section!==null&&!nT(t.section))&&t.handler(e)===!0)return},!0))}function zr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function up(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let nl=null,Lh=null;const M0=new Map;function Sb(e){nl=e,M0.clear(),Lh=e===null?null:zr(up(`${e}:depart`))}function EM(){return nl!==null}function Ai(e){if(nl===null)return;const t=M0.get(e)??0;M0.set(e,t+1),Lh=zr(up(`${nl}:${e}:${t}`))}function Eh(e){if(nl===null)return Math.random;const t=M0.get(e)??0;return M0.set(e,t+1),zr(up(`${nl}:${e}:${t}`))}function Re(){return Lh?Lh():Math.random()}const e6="zephyr:",t6=new Map;function Ol(e){try{return localStorage.getItem(e6+e)}catch{return t6.get(e)??null}}function vf(e,t){try{localStorage.setItem(e6+e,t)}catch{t6.set(e,t)}}function ju(e){const t=Ol(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Cm(e,t){const n=Math.max(0,Math.floor(t));return n<=ju(e)?!1:(vf(`best:${e}`,String(n)),!0)}function n6(e){const t=Ol(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function sT(){return n6("reussis")}function iT(e){vf("reussis",JSON.stringify(e))}function aT(){return Ol("reussis")!==null}function cT(){return n6("bandes")}function lT(e){const t=Ol(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function uT(e,t){vf(`vus:${e}`,JSON.stringify(t))}function fT(){const e=Ol("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function dT(e){vf("carnet",JSON.stringify(e))}function hT(){const e=Ol("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function SM(e){vf("jour",JSON.stringify(e))}const ol=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Mf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const pT=.2,$t=3;function o6(e,t){const n=Math.max(0,$t-Math.max(0,Math.floor(t)));return Math.round(e*n/$t)}const ki=$t;function Na(e,t=ki){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Qa(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Yr(e){return e.length>=ki}function Ul(e){return Yr(e)&&e.every(t=>t)}const ce={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let eu=null;const R2=new Set;function Lm(e,t=null){if(ce.active)for(const n of R2)n({signal:e,cible:t})}const vc=new Map;function PM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!ol.includes(n)||o-t<1||vc.set(n,Mf(o-t))}aT()?PM(sT(),0):PM(cT(),1);function TM(){iT(Object.fromEntries(vc))}let Em=!1;const H={get active(){return ce.active},get injecting(){return ce.injecting},get level(){return ce.level},meilleur(e){return vc.get(e)??0},jour(e){Em=e},get duJour(){return Em},get game(){return ce.game},get erreurs(){return ce.erreurs},get ecoule(){return ce.ecoule},get miseGardee(){return ce.outcome!==null&&!ce.ecoule&&ce.erreurs<$t},get outcome(){return ce.outcome},begin(e,t=1){ce.active=!0,ce.game=e,ce.outcome=null,ce.level=t,ce.chronoBas=!1,ce.erreurs=0,ce.ecoule=!1},setInjecting(e){ce.injecting=e},report(e){ce.outcome=e,ce.active&&eu?.verdict(e),Lm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ce.active&&!ce.ecoule&&ce.outcome===null&&(ce.erreurs=Math.min($t,ce.erreurs+Math.max(1,Math.floor(n))),eu?.entame(ce.erreurs)),Lm(e,t)},ecouter(e){return R2.add(e),()=>R2.delete(e)},end(){const e=ce.outcome===!0;return e&&ce.erreurs===0&&ce.game&&!Em&&ce.level>(vc.get(ce.game)??0)&&(vc.set(ce.game,ce.level),TM()),ce.active=!1,ce.injecting=!1,ce.outcome=null,ce.game=null,ce.level=1,ce.erreurs=0,ce.ecoule=!1,e},oublierReussis(){vc.clear(),TM()},setPresenter(e){eu=e},showDiamonds(e){ce.active&&eu?.diamonds(e)},showTime(e){if(!ce.active)return;eu?.time(e),e<=0&&(ce.ecoule=!0);const t=e<=pT;t!==ce.chronoBas&&(ce.chronoBas=t,Lm(t?"chrono-bas":"chrono-repris"))}},r6=["pixele","carte"],mT=5,F2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),$2=()=>Array.from({length:mT},F2),Sr=new Map,Mc=new Map,Ui={pixele:[],carte:[]};let Qr=null,Os={n:0,nuls:0},Di=null;function $n(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function DM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function gT(e){if(!Array.isArray(e))return F2();const t=$n(e[0]);if(t===0)return F2();const n=$n(e[2]),o=n>0?DM(e[3]):0;return{joues:t,gagnes:Math.min(t,$n(e[1])),n,somme:o,meilleur:n>0?Math.min(DM(e[4]),o/n):0}}function yT(){const e=fT(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!ol.includes(i)||!Array.isArray(a))continue;const c=$n(a[0]);c!==0&&Sr.set(i,{ramassees:c,gagnees:Math.min(c,$n(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!ol.includes(i)||!Array.isArray(a))continue;const c=$2().map((u,f)=>gT(a[f]));c.some(u=>u.joues>0)&&Mc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Qr={duree:$n(o[0]),score:$n(o[1]),distance:$n(o[2])});const r=e.vols;if(Array.isArray(r)){const i=$n(r[0]);Os={n:i,nuls:Math.min(i,$n(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of r6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Ui[i]=[...new Set(c)].slice(-600)}}yT();function Xa(){dT({reliques:Object.fromEntries([...Sr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Mc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Qr?{vol:[Qr.duree,Qr.score,Qr.distance]}:{},...Os.n>0?{vols:[Os.n,Os.nuls]}:{},reconnus:Ui})}const xt={ramasser(e,t=1){const n=Sr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Sr.set(e,n);let o=null;if(!H.duJour){const r=Mc.get(e)??$2();Mc.set(e,r),o=r[Mf(t)-1]??null,o&&o.joues++}Di={jeu:e,cumul:o},Xa()},clore(e){const t=Di;if(Di=null,!t||!e)return;const n=Sr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Xa()},mesurer(e,t){const n=Di?.jeu===e?Di.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Xa())},reconnaitre(e,t){Di?.jeu!==e||Ui[e].includes(t)||(Ui[e]=[...Ui[e],t].slice(-600),Xa())},compte(e){return Sr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Mc.get(e)??$2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Sr.get(e)?.ramassees??0)>0},noterVol(e){Qr={duree:$n(e.duree),score:$n(e.score),distance:$n(e.distance)},Os.n++,Qr.score===0&&Os.nuls++,Xa()},get vols(){return{...Os}},get dernierVol(){return Qr},get ramassees(){let e=0;for(const t of Sr.values())e+=t.ramassees;return e},reconnus(e){return Ui[e]},oublier(){Sr.clear(),Mc.clear(),Qr=null,Os={n:0,nuls:0};for(const e of r6)Ui[e]=[];Di=null,Xa()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Qo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Jn(e,t=document){return Array.from(t.querySelectorAll(e))}function xa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Pb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ne(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function BM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function bT(e){return up(`zephyr:${e}`)}function RM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Sm(e){const t=hT();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:RM(t.meilleur),essais:RM(t.essais)}}let Lr=null;const Xs={get actif(){return Lr!==null},armer(e=new Date){Lr=BM(e)},quitter(){Lr=null},commencer(){if(Lr===null)return null;const e=Sm(Lr);return SM({...e,essais:e.essais+1}),bT(Lr)},finir(e){if(Lr===null)return!1;const t=Sm(Lr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(SM({...t,meilleur:n}),!0)},resultat(e=new Date){return Sm(Lr??BM(e))}},xT=.5;function vT(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*xT));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function MT(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function Sh(e,t,n,o=Re){const r=lT(e),s=vT(t,n,EM()?FM(e):r,o);return EM()&&FM(e).push(n(s)),uT(e,MT(r,n(s))),s}const I2=new Map;function FM(e){let t=I2.get(e);return t||I2.set(e,t=[]),t}function wT(){I2.clear()}const AT=520,kT=460;function Tb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||AT,d=e.clientHeight||kT,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let s6=null;function Bre(e){s6=e}function i6(){return s6}const Wn=60,wc=1e3/Wn,$M=5,CT=600,IM=.01,LT=1e-6;function ET(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function ST(e){const t=ET(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=wc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<IM*i)return wc/i;const a=r/wc,c=Math.round(a);return c>=2&&Math.abs(a-c)<IM*c?wc*c:r}function Ci(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=CT;)s-=r.shift();const h=ST(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/wc+LT);g>$M?(g=$M,o=0):o=Math.max(0,o-g*wc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function PT(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const q2=new Set;let qM=!1;function _M(){for(const e of q2)e()}function Db(e){return q2.add(e),TT(),()=>q2.delete(e)}function TT(){qM||(qM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&_M()}),window.addEventListener("blur",_M))}const Se=7,Et=4,pe=36,on=0,Ks=3,a6=.7,w0={largeur:655,hauteur:323,min:.85,max:1.5},Hi={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Bb={reaction:12,allure:.8},_2={garde:40},Xe={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Ph={attente:300,descente:800,lecture:700},nt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},c6=58,Rb=460,rn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},OM={pas:30,devant:40},UM=.35,DT=1.6,BT=6,jd=70,RT=55,FT=1.4,fd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},l6=6,dn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ee={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Vt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Bi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},X={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},O2=5,$T=1500,IT=2400,qT=1e3,_T=1300,OT=1.2,UT=.82,NT=1200,u6=1200,QT=60,jT=60,GT=8,zT=80,cn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},f6=26,Th=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],d6={devant:.55,teinte:.87},ze={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},ht={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},h6="500",VT=46,JT=.78,p6="0.022em",V="#16160F",Ne="#FBFBF9",m6="#0F6435",fp="#962F11",WT="#006467",fi="#9468BF",di="#12649A",Nl="#008A8E",va="#44A766",Ma="#BB8D0C",dp=1.9,Ar={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},lr={...Ar,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Ql="#AF484D",Zs={large:.9,encre:.25,opacite:.6},hp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},NM=14.4,HT=240,YT=2700,U2={jusqua:25,ecart:.15,voisins:2},XT=25,nn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},tr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Dh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Nn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Us={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},Pm={bouffees:3,ecart:6},We={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},qt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},Fb=22,_n={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ye="#9A9A90",$b=360,Gu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},KT=1800,ZT=2700,Ut={dur:$b,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},He={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ae={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},st={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},jn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},eD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},tD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Pt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},mn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Nt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Tt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},fn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Vr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},ue={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},Z={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},dt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},g6={a:360,garde:40},wt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},QM={debut:1.85,echelon:.8,fondu:.3},ge={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:QM,cadre:{debut:QM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},rl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},Xr={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},nD={irregulier:.45,lent:1.6},Oe={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},zu={bouchee:.35,pouls:.012,poulsMax:1.2},vo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ie={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},$e={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},gr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Gd={braise:.25,fil:3,grainMin:1.5,grainMax:6},ot={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:gr.reforme*gr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},j={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Kt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},oD=42,Io={evenements:3,pentes:.4,douceur:11,droit:oD,courbe:.5,glisse:.5,leve:.35,finSansTrou:4},no={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},wf={de:.2,allume:.8,tenue:4.2,disperse:1.6,ecart:.4,cote:.8,hauteur:.42,corps:.14,pas:.065,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},ye={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,droit:14.5,relief:{long:9,angle:40}},tt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function pp(e,t=Re){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function zt(e){return pp(e.slice())}function rD(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Re()*e.length|0]}function Mo(e,t){return e+(Re()*(t-e+1)|0)}function Gn(e,t){return e+Re()*(t-e)}const sD=Math.PI*2,y6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Bh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function b6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function x6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return b6();const o=Bh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function v6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function iD(e){const t=Bh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Bh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=y6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function M6(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Ib(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=y6(r,s);return[i[0]/j.boule,i[1]/j.boule,i[2]/j.boule]}function jM(e,t,n,o=0){v6(x6(t,n),e,e),o%60===0&&iD(e)}function aD(e,t,n){const o=new Float64Array(9);return v6(x6(t,-n),e,o),o}function GM(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Tm=(()=>{const e=Kt.couture.forme,t=1-e,n=[];for(let o=0;o<Kt.points;o++){const r=o/Kt.points*sD;n.push(Bh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function cD(e){return e<.25?0:e<.55?1:2}function lD(e,t){const n=[[],[],[]],o=Tm.length;let r=GM(e,Tm[o-1]);for(let s=0;s<o;s++){const i=GM(e,Tm[s]);i[2]>0&&r[2]>0&&n[cD(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const zM=3,VM=10;function Rr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const uD=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],fD=(e,t)=>(e%t+t)%t;function dD(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[fD(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&uD.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,x=M=>f+(h-f)*M;for(let M=0;M<zM;M++){const b=(M+.25+.5*Rr(e,c,g,M))/zM,w=.06+.05*Rr(e,c,g,M+7),A=.12+.2*Rr(e,c,g,M+3),k=y(b)+(c+.5-y(b))*A*2,E=x(b)+(.5-x(b))*A*2;s.push(y(b-w),x(b-w),k,E,y(b+w),x(b+w))}for(let M=0;M<VM;M++){const b=(M+Rr(e,c,g+30,M))/VM,w=y(b),A=x(b),k=c+.5-w,E=.5-A,L=Math.hypot(k,E)||1,P=(Rr(e,c,g+40,M)-.5)*1.1,S=Math.cos(P),T=Math.sin(P),B=(k*S-E*T)/L,R=(k*T+E*S)/L,F=.06+.12*Rr(e,c,g+50,M);i.push(w,A,w+B*F,A+R*F);for(const _ of[.4,.7]){const $=w+B*F*_,G=A+R*F*_;for(const N of[-.7,.7]){const Y=Math.cos(N),W=Math.sin(N);i.push($,G,$+(B*Y-R*W)*F*.35,G+(B*W+R*Y)*F*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const qb=Math.PI/2,_b=Math.PI/4,w6=e=>Io.douceur*Math.abs(e)/qb;function hD(e){return e.k==="g"?w6(e.a):e.a>0?no.bosseLong:no.plongeLong}function A6(e){return(e.a>0?no.bosse+no.fond:-8)*Math.PI/180}const dd=12;function k6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ye.droit/Io.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=w6(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ye.relief,a=(t?i.long:hD(s))/dd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:A6(s);for(let u=0;u<dd;u++){const f=c*(Math.sin(Math.PI*(u+1)/dd)-Math.sin(Math.PI*u/dd));n.push({len:a,dth:0,dps:f/a})}}}return n}function pD(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of k6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function Ob(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return pD(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function C6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const mD=()=>[_b,qb];function L6(e){const t=mD();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function E6(e){const t={k:"p",a:e()<no.bosses?1:-1};return t.a=A6(t),t}const S6=e=>e()<Io.pentes?E6(e):L6(e);function gD(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function yD(e){const t=Io.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(S6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=E6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=L6(e));for(let r=0;r<=t;r++)n.d.push(Io.droit*(.6+.8*e()));if(!C6(Ob(n,.5,!0)))return n}return gD(n),n}const N2=e=>e.k==="g"?`g${Math.round(e.a/_b)}`:e.a>0?"m":"d";function JM(e){return e.v.map(N2).join(",")}const tu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),zd=(e,t)=>e[Math.floor(t()*e.length)];function Dm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function WM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const HM=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function bD(e,t,n){switch(e){case"miroir":{const o=tu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>N2(t.v[s])!==N2(t.v[s+1]));if(!o.length)return null;const r=zd(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Dm(t,Math.floor(n()*t.v.length)),t);case"plus":return WM(t,Math.floor(n()*(t.v.length+1)),S6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=tu(t,"g");if(!o.length)return null;const r=t.v[zd(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?_b:qb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=tu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=tu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Dm(t,r);return t}case"deplacee":{const o=tu(t,"p");if(!o.length||t.v.length<2)return null;const r=zd(o,n),s=t.v[r];Dm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return WM(t,i,s),t}}}const xD=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function vD(e,t){const n=new Set([JM(e)]),o=[],r=pp([...HM],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:zd(HM,t),a=bD(i,xD(e),t);if(!a)continue;const c=JM(a);n.has(c)||C6(Ob(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const hd=.05;function MD(e){const t=k6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/hd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*hd<=a+f;i++){const p=Math.max(0,i*hd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:hd,longueur:n}}function P6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function Q2(e,t){return P6(e.caps,e.ds,t)}function Rh(e,t){return P6(e.pentes,e.ds,t)}const T6=Math.PI/180,Bm=.05;function wD(e,t){return Rh(e,t)-no.fond*T6}function AD(e,t){const n=j.vitesse,o=no.allureFond*n,r=no.gravite*Math.sin(no.fond*T6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=no.plancher*n,a=no.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function kD(e,t,n){const o=t-j.profondeur,r=Math.max(2,Math.ceil(o/Bm)+2),s=new Float64Array(r);let i=0,a=j.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+AD(a,wD(e,f+j.profondeur-j.entree))*n);for(;c+1<r&&(c+1)*Bm<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Bm,pas:u}}function mp(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const O=1/60,Fh=Math.PI*2,A0=(e,t)=>(e%t+t)%t,gp=(e,t,n)=>Math.max(t,Math.min(n,e));function CD(e=j.vitesse){const t=e/j.longueur;return j.rotation*j.cases/t*j.marge}function D6(e,t=!1,n=0){const o=yD(e),r=vD(o,e).map(d=>d.chemin),s=pp([o,...r],e),i=MD(o),a=j.entree+i.longueur,c=kD(i,a,O);let u=j.sansTrou;for(let d=Math.round(n/O);d>0;d--)u+=mp(c,u-j.sansTrou)*O;const f={avance:0,vitesse:j.vitesse,tour:0,vitesseTour:0,roulis:0,balle:b6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(B6(f)),Ub(f),f}function ra(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Ka(e,t,n){const o=ra(e,t);return!!o&&o.trous[A0(Math.floor(n),j.cases)]===1}function B6(e){return A0(-Math.PI/2+e.roulis-e.tour,Fh)/(Fh/j.cases)}function R6(e){return(e.avance+j.profondeur)/j.longueur}function F6(e){return e.avance+j.profondeur-j.entree}function LD(e,t){const n=j.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=gp(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8)),c=e.alea()*2-1,u=Math.max(Math.min(j.ecart,a),Math.round(Math.abs(c)*a));i({type:"calme",n:o,cible:(c<0?-1:1)*u}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function ED(e,t){const n=j.cases,o=new Uint8Array(n),r=t*j.longueur;if(r<Math.max(j.entree,e.sansTrou)||r>e.fin-Io.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=CD(mp(e.allure,r-j.profondeur));e.motifs.length||LD(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<j.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=gp(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=A0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[A0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function $6(e,t){const n=ra(e,t);n&&(n.givre=dD(t,n.trous,ra(e,t-1)?.trous??null,ra(e,t+1)?.trous??null))}function Ub(e){const t=j.longueur;for(;e.suivante*t<e.avance+j.loin+t;)e.rangees.push(ED(e,e.suivante)),e.suivante++,$6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+j.proche;)e.rangees.shift(),e.base++}function I6(e,t){t>e.avance&&(e.avance=t,Ub(e))}function SD(e,t=j.roulis){return Math.max(-.5,Math.min(j.roulisMax,e*t))}const nr=1-j.boule,PD=Math.round(gr.duree/O),TD=e=>{const t=gp(e,0,1);return t*t*(3-2*t)};function DD(e,t){const n=-Math.PI/2+t*O;e.elan={x:nr*Math.cos(n),y:nr*Math.sin(n),vx:t*nr*Math.sin(n),vy:-t*nr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function j2(e){const t=gr,n=TD((e.pas*O-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-nr-e.y)*n}}function BD(e,t){const n=gr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<nr)return;const r=e.x/o,s=e.y/o;e.x=r*nr,e.y=s*nr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const RD=.03;function FD(e,t){const n=j2(t),o=Math.max(1,Math.round(O/gr.pas));for(let i=0;i<o;i++)BD(t,O/o);t.pas++;const r=j2(t),s=Math.hypot(r.x,r.y);if(e.roulis=A0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Fh)-Math.PI,s>nr-RD){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/O;t.w=Ib(e.vitesse,-i,e.roulis)}t.pas>=PD&&(e.elan=null,e.roulis=0)}function $D(e){if(!e.elan)return nr;const t=j2(e.elan);return Math.hypot(t.x,t.y)}function ID(e){return e.elan?e.elan.w:Ib(e.vitesse,e.vitesseTour,e.roulis)}const YM=Math.ceil(j.grace*j.vitesse*no.plafond*O/j.longueur)+2;function qD(e,t){for(let n=t-1;n<=t+YM;n++)ra(e,n)?.trous.fill(0);for(let n=t-2;n<=t+YM+1;n++)$6(e,n)}function _D(e,t){const n=gp(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=mp(e.allure,e.avance),e.avance+=e.vitesse*O,Ub(e),e.avance+j.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*j.rotation*Fh,s=1-Math.exp(-O/j.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*O,o?(jM(e.balle,o.w,O,e.age),FD(e,o)):(e.roulis+=(SD(e.vitesseTour)-e.roulis)*(1-Math.exp(-O/.15)),jM(e.balle,Ib(e.vitesse,e.vitesseTour,e.roulis),O,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=R6(e),a=Math.floor(i),c=i-a,u=B6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=j.peur;g++)if(Ka(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-O/.12)),e.elan)return;if(e.chute>=0){++e.chute>=j.chute&&(qD(e,a),e.chute=-1,e.grace=j.grace);return}if(e.grace>0||!Ka(e,a,f))return;const p=j.tolerance;d<p&&!Ka(e,a,f-1)||d>1-p&&!Ka(e,a,f+1)||c<p&&!Ka(e,a-1,f)||c>1-p&&!Ka(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=j.eclair,e.grace=j.graceImmortel):e.chute=0)}function Nb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:$h(Ie.fils.bleue),rouge:$h(Ie.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function $h(e){return Math.round(e*Z.montee/O)}const Ih=$h(1)-1;function q6(e){return Math.min(Ih,$h(e))}function OD(e){const t=Ie.eclats,n=[];for(let o=0;o<t.n;o++)n.push(q6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function UD(e,t,n,o,r){const s=Ie.bandeau,i=[],a=c=>{i.push({c,t:q6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function _6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const ND=["tn","dl","sv"];function Qb(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function qh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-g6.garde*Wn}function jb(e){return Qb(e)||qh(e)}function QD(e,t){const n=ND.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function jD(e,t=!1){const[n,o]=t?[fd.premierMin,fd.premierMax]:[fd.ecartMin,fd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function Af(e,t,n=Re){Ai("evenement");const o=QD(t,n),r=jD(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const kf="(hover: none) and (pointer: coarse)";let Rm=null;function jl(){return Rm===null&&(Rm=typeof matchMedia=="function"&&matchMedia(kf).matches),Rm}function G2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(w0.max,Math.max(w0.min,n)):1}function O6(e){return jl()?a6*G2(e,w0.largeur):1}function GD(e,t){return jl()?a6*G2(e,w0.largeur)*G2(t,w0.hauteur):1}function zD(){return jl()?_T:qT}function VD(e){return jl()?1+2*e/Ks:1}const ro=3,Gb=4,l=U6();function U6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:ro,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:NT,motesRejetees:[],ondes:[],braise:null,braiseTimer:$T,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:g6.a*Wn,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:Nb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return Af(e,null),e}function yp(){l.birdX=l.width/3,l.birdY=l.height*.5}function JD(){const{width:e,height:t}=l;Object.assign(l,U6()),l.width=e,l.height=t,yp(),l.currentSpeed=l.targetSpeed=2.4*O6(e)}function z(e,t,n){return e<t?t:e>n?n:e}function _h(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function z2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function zb(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??pe)/2:e.x}function Vb(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function N6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function sa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??pe;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function fs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??pe,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,on,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-on]}),s}function Cf(e,t){return fs(e,t).map(n=>n.rect)}function Q6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const j6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function k0(){return l.flightFrames/Wn}function G6(e){return l.flightFrames>=j6[e]*Wn}const Oh={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Rre=Math.max(...Object.values(j6),...Oh.paliers.map(e=>e.a+Oh.montee))*Wn;function WD(e){let t=1;for(const n of Oh.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/Oh.montee);t+=(n.vitesse-t)*o}return t}const yo=e=>e*Math.PI/180,V2=[[yo(-60),0,yo(60)],[0,yo(120),yo(240)],[yo(90),yo(180),yo(270)],[0,yo(75),yo(165)],[0,yo(100),yo(195)]],HD=Math.PI*(3-Math.sqrt(5)),YD=7,XM=4;function Uh(e){const t=l.fuseTurn++,n=V2[t%V2.length],o=t%YD*HD,r=G6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%XM===XM-1}}function J2(e){return e.dirs??V2[0]}function XD(e,t){const n=t-e;return Math.abs(n)<Gu.seuil?t:e+n*(n<0?Gu.entree:Gu.sortie)}function KM(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const KD=1.4;function ZD(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-KD*Math.max(-1,Math.min(1,n)),ouv:Math.min(KM(e%197),KM(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function eB(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const bp=.4;function ZM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function tB(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(O2-2));return Us.premier+(Us.plafond-Us.premier)*t}function e3(e,t,n){const o=tB(n),r=o>=e?Us.montee:Us.retour;return(e+(o-e)*(r<=0?1:ZM(t/r)))*(1-ZM((t-Us.tenue)/Us.effacement))}function nB(){return l.mult!==l.traineeMult?(l.traineeDe=e3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,e3(l.traineeDe,l.traineeAge,l.traineeMult)}const z6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),oB=z6(Ye),rB=z6(fi);function sB(e){return e<=0?Ye:`rgb(${Jb(e).join(",")})`}function Jb(e){const t=Math.max(0,Math.min(1,e));return oB.map((n,o)=>Math.round(n+((rB[o]??n)-n)*t))}function V6(e,t){return`rgba(${Jb(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function J6(e,t){return e*(1+(Us.encre/bp-1)*Math.max(0,Math.min(1,t)))}function iB(e=0){return[-11,.75*e]}const aB={haut:[-3,-10],bas:[-3,10]};function xp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function cB(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Lf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function lB(e){e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const W6=800,uB=1.3,fB=8,dB=46,H6=54,Y6=36;function t3(e){const t=z(e,0,1);return t*t*(3-2*t)}function Fm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function te(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function hB(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=X.dur-l.bouT-X.ondeImplo,t=t3(e/X.vitIn),n=t3((l.bouT-(X.endWin-X.vitOut))/X.vitOut);return 1+(X.vit-1)*t*n}function Wb(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>fB&&l.bouChocs.shift()}function pB(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Fm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Fm(e,i+u),h=Fm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function Vu(e,t,n,o,r,s,i){l.bouParts.length>=W6||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function C0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);Vu("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;Vu("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;Vu("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function n3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;Vu("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function mB(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=X.r*(1+Math.random()*.15);Vu("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function X6(){return X.dur-l.bouT}function K6(){const e=X6(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function Hb(){const e=X6(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return X.penteMin+(X.penteMax-X.penteMin)*z(.5+.5*t,0,1)}function gB(){if(l.bouOnde>=0&&l.bouOnde<X.ondeImplo)return;const e=K6(),t=z((l.bouVit-1)/(X.vit-1),0,1),n=X.pluie*uB*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Hb(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=W6)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function yB(){const e=l.currentSpeed*l.slowMul,t=Hb();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Yb(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=X.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:X.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:H6})}}function bB(){return l.bouTroph.filter(e=>!e.lache)}function Xb(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=H6}}function xB(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function vB(){const e=hB();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(mB(),gB()),yB(),xB();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<dB);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>X.ondeImplo+X.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>Y6&&(l.bouPop=-1)}function MB(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const wB=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],sl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ei(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Kb=e=>Math.max(0,Math.min(1,e)),Nh=(e,t)=>(e%t+t)%t,Qh=[228,233,246],AB=[174,185,224],kB=[185,166,204],Kr=375,CB=[.05,.15],W2={retard:30,duree:300},wa={alea:zr(Tt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function LB(e){return ei((e-.3)/.6)}function Ef(){return wa.presence*Tt.charge}function EB(e,t){return e<0?0:e<t.monte?ei((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Vd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*EB(e.age-o.d,o));return n}function vp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function o3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),vp(e)}function SB(e,t){const n=Kr*.27,o=Kr*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const x=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(x)*M,p+=Math.cos(x)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function PB(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Kr*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=SB(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Tt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return vp(s)}function TB(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Kr*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return vp(o)}function DB(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Tt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return vp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Kr*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function BB(e,t,n,o=!1){const r=wa;r.presence=LB(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<W2.retard+W2.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=te(),c=i(),u=i(),f=i();if(!o&&c<Tt.lointains/3600*s){const d=TB(i,t,n);r.eclairs.push(a?o3(d):d)}if(!o&&r.calme>Tt.ecart&&u<Tt.eclairs/3600*s*s*1.6){const d=PB(i,t,f<Tt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(o3(d));else{r.eclairs.push(d);const h=Math.round(Tt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(DB(i,d,t))}}}function RB(){let e=0;for(const t of wa.traits){const n=(t-W2.retard)/60;n>0&&(e+=.6*ei(n/.8)*(1-ei((n-1.5)/3.5)))}return Tt.pluie*(.8*wa.presence+Math.min(1,e))}function FB(){return wa.eclairs.length>0}function $B(e,t){const n=[];if(e<=0)return n;for(const o of wa.eclairs){const r=Vd(o)*Tt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ei(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function IB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Zb=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function qB(e){return 1-Zb.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Ac=3;function _B(e,t,n){const o=zr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Kr/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Kb(d-p),y=m*m*(3-2*m),x=g*g*(3-2*g),M=Nh(h,r),b=Nh(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*x}}function $m(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([_B(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Kb((u/i-.5)*2.4+.5)}}function OB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Kr*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ei(a)*Math.min(1,.45+.75*r),u=1-ei((i-o)/120),f=ei(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function UB(e){return{corps:$m(e.graine,e.periode,260,5),detail:$m(e.graine+7,e.periode,70,4),bord:$m(e.graine+13,e.periode,340,3)}}let pd=null,r3=!1;function NB(){if(pd||r3)return pd;const e=[];for(const t of Zb){const n=Math.ceil(Kr*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Ac),r=Math.ceil(n/Ac),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return r3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=UB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=OB(t,f,h*Ac,d*Ac),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return pd=e,pd}let Za=null;function Z6(e,t){if(Za&&Za.W===e&&Za.H===t)return Za;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Ac),a.height=Math.ceil(t/Ac);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Za={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Za)}function e8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function t8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let s3=[];function QB(e,t,n){const o=sl(n),r=s3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),o8(i,t.width,t.height,n),s3[e]={cle:o,toile:s},s):null}let i3=null,nu=null,md=0;const jB=.5/255;function H2(e,t,n,o,r,s){if(!o.length)return;const i=Z6(t,n);if(i){if(i3!==o){i3=o,nu=null,md=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?kB:AB;md=Math.min(1,md+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),x=g*(h?.5:.8);nu=e8(nu,{x0:f-g,y0:y-x,x1:f+g,y1:y+x}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,sl(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}nu&&md*s>=jB&&t8(e,i.c,t,n,nu,s)}}function GB(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),n8(e,t,n,o,r,s,i,a)}function n8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Nh(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function o8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=sl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function zB(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=NB(),u=Z6(t,n);if(!c||!u)return;const f=n/Kr,d=-(1-wa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:x,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=x*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,k=y.r*f;h=e8(h,{x0:M-k,y0:A-k,x1:M+k,y1:A+k});const E=p.createRadialGradient(M,A,0,M,A,k);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-k,A-k,2*k,2*k)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Zb.forEach((y,x)=>{const M=c[x],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=QB(x,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-Nh(w,b);E<t;E+=b)e.drawImage(A,E,d,b,M.haut*f);e.restore()}if(!h)return;x>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,n8(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),GB(u.bx,t,n,M.clair,b,M.haut*f,w,d);const k=u.bx;k.globalCompositeOperation="source-in",k.drawImage(u.a,0,0),o8(k,u.b.width,u.b.height,Qh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&t8(e,u.d,t,n,h)}function VB(e){const t=Vd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Vd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Vd(e,n=>!!n.premier)+3*t),avance:e.age<0?Kb((e.age+5)/5):1}}const r8=[[9,.05],[4,.13],[1.5,.9]];function s8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of r8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,sl(r,0)),d.addColorStop(1,sl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let x=g*m;x<=Math.min(h.length-1,(g+1)*m);x++){const[M,b]=h[x];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let a3=new WeakMap;function c3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=r8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),s8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function i8(e,t,n,o,r,s,i){const a=Math.min(1,Tt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=VB(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?wB(Qh,r,.25):Qh;if(e.save(),e.translate(f.x-(s-f.defile0)*CB[o],0),e.scale(n,n),d.avance<1||!(u>0)){const x=m.y0+(m.y1-m.y0)*d.avance;s8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,x)}else{const x=u*n,M=`${sl(y)}|${x}|${g}`;let b=a3.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:c3(m,m.brins.filter(A=>A.niveau===0),y,g,x),branches:c3(m,m.brins.filter(A=>A.niveau!==0),y,g,x)},a3.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,k]of[[b.branches,p],[b.tronc,h]])!A||k<.01||(e.globalAlpha=k,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const a8={actif:!1};function ex(){return a8.actif&&l.lives<=1}const ou=.17,Im=.43,vs=.83,Ju=e=>Math.max(0,Math.min(1,e)),yt=e=>{const t=Ju(e);return t*t*(3-2*t)},l3=e=>{const t=Ju(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function JB(e){const t=yt(e/ou),n=Ju((e-ou)/(vs-ou)),o=.8*yt((e-ou)/(Im-ou))+.2*yt((e-vs)/((1-vs)*.7)),r=1-yt((e-vs)/((1-vs)*.6)),s=Ju((e-Im)/(vs-Im)),i=Ju((e-vs)/(1-vs)),c=-.3*t*(1-l3(n*3))+3*Math.PI*l3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function tx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,x)=>[r(m,y),r(g,x)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function WB(e,t,n,o,r,s){if(r<=0||r>=1||te())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*yt(r);e.save(),e.strokeStyle=Ye,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=tr,wo=26,Gt=wo,jr=Q.detache+Q.elan,kc=Q.hisse+Q.coups*Q.coup,hi=kc+Q.pose,c8=hi+Q.formation,jo=c8+Q.tient,l8=jo+Q.retrait,Oc=l8,Ni=Oc+Q.fane,Ns={mue:hi,mueFin:c8,lache:jo,retraitFin:l8,vol:jo+Q.reprise,feuille:Ni,fin:Ni+Q.feuille},HB=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),me=(e,t)=>e[t];function YB(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function u8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-yt((n-.5)/.5),u:n}}const XB=e=>yt((e-hi)/Q.efface);function KB(e){return e<jo||e>=Ns.vol?0:-3*Math.sin(Math.PI*(e-jo)/Q.reprise)}function u3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Gt),qy:new Float32Array(Gt),qxAvant:new Float32Array(Gt),qyAvant:new Float32Array(Gt),nee:!1,chute:null,glisse:0}}function f8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function ZB(e,t,n,o){const{poids:r,bas0:s,haut:i}=f8(e.e,o),a=r/Q.raideur,c=k=>{const E=HB[k];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=kc){const k=t>=Oc?i+Q.descend*yt((t-Oc)/Q.fane):i;return{x:n/3,y:k,k:Q.raideur,ecrase:0,effort:0}}const u=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-u*Q.coup)/Q.coup,d=c(u),h=c(u+1),p=k=>k>0&&k<Q.coups?Q.cede*e.e:0,m=d.y+p(u),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let x,M,b,w=0,A=0;if(f<.2)w=yt(f/.2),x=m+g*w,M=d.x,b=Q.raideur*.85;else if(f<.74){const k=(f-.2)/.54;A=Math.sin(Math.PI*k),w=1-yt(k/.3);const E=yt(k);x=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=Q.raideur*1.5}else x=y+(h.y+p(u+1)-y)*yt((f-.74)/.26),M=h.x,b=Q.raideur*.8;return{x:M,y:x-r/b,k:b,ecrase:w,effort:A}}function eR(e,t,n,o){const{L:r,poids:s}=f8(e.e,n),i=t>=Q.accroche&&t<jo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<hi){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,x=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;u+=x*m,f+=x*g,e.tension=x,e.bvx=(e.bvx-x*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(x*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function tR(e,t){return e<Q.arret?t*yt((e-jr)/(Q.arret-jr)):e<jo?t-7:Math.max(.01,(t-7)*(1-yt((e-jo)/Q.retrait)))}function nR(e,t,n,o,r,s){if(t<Q.accroche||t>=jo)return null;if(t<hi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*yt((t-hi)/Q.formation)]}function oR(e,t,n,o,r,s){if(t<jr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=Q.queue*e.e,d=tR(t,f)/(Gt-1),h=nR(e,t,n,o,r,s);for(let p=1;p<Gt;p++){const m=(me(i,p)-me(c,p))*.985,g=(me(a,p)-me(u,p))*.985;c[p]=me(i,p),u[p]=me(a,p),i[p]=me(i,p)+m,a[p]=me(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Gt-7;g<Gt;g++){const y=(g-(Gt-8))/7;i[g]=me(i,g)+z((p-me(i,g))*.05,-3,3)*y,a[g]=me(a,g)+z((m-me(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Gt-1]=h[0],a[Gt-1]=h[1];else for(let p=1;p<Gt-1;p++)i[p]=me(i,p)+(me(i,p-1)+me(i,p+1)-2*me(i,p))*.3,a[p]=me(a,p)+(me(a,p-1)+me(a,p+1)-2*me(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Gt-1;m++){const g=me(i,m+1)-me(i,m),y=me(a,m+1)-me(a,m),x=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Gt-1&&h?0:1,w=M+b;if(!w)continue;const A=(x-d)/x/w;i[m]=me(i,m)+g*A*M,a[m]=me(a,m)+y*A*M,i[m+1]=me(i,m+1)-g*A*b,a[m+1]=me(a,m+1)-y*A*b}if(!(t<jo))for(let p=1;p<Gt;p++){const m=me(i,p)-me(i,p-1),g=me(a,p)-me(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=me(i,p-1)+m/y*d,a[p]=me(a,p-1)+g/y*d)}}function f3(e,t,n){const o=z((t-jr)/(Q.arret-jr),0,1),r=n-Q.tenue*e.e;return YB([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function d8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=me(e.qx,Gt-1),e.by=me(e.qy,Gt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<jr){const g=yt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=f3(e,o,n),[x,M]=f3(e,o-1,n);e.vx=g-x,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+Q.gonfle);e.largeur=b+(Q.largeur-b)*yt((o-jr)/(Q.arret-jr))}else if(o<Ni){const g=ZB(e,o,t,n);r=g.ecrase,s=g.effort,eR(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=u8(o-Ni,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<jo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=yt((o-Oc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Oc&&o<Ni&&(e.largeur=Q.largeur*(1-.12*f));const d=z((o-Q.hisse)/(kc-Q.hisse),0,1)*Q.coute;if(o<Oc?e.terni=d:o<Ni?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<Ni){const g=-Math.atan2(me(e.qx,4)-me(e.qx,0),Math.max(1,me(e.qy,4)-me(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=kc?yt((o-kc)/(hi-kc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;oR(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=jr&&e.y>=Q.largeur*.75&&(e.relais=o)}function rR(e,t,n){return e.t<hi?[e.vuX,e.vuY]:[t/3,n/2+KB(e.t)]}const pt=tr;function Y2(e,t,n){return Math.max(t,Math.min(n,e))}function X2(e){const t=Y2(e,0,1);return t*t*(3-2*t)}function d3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const sR=pt.dessous-pt.detache-pt.elan;function qm(e,t,n,o){const r=Y2((e-pt.elan)/sR,0,1),s=r*r,i=[0,-6*pt.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=d3(i,a,c,u,s),[h,p]=d3(i,a,c,u,Math.max(0,s-.03)),m=Y2(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+pt.gonfle+(o-1-pt.gonfle)*X2(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function iR(e,t,n,o){if(e<pt.elan){const m=X2(e/pt.elan),g=1+pt.gonfle*m;return{dx:0,dy:-6*pt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=pt.flanche-pt.detache;if(e<r)return qm(e,t,n,o);const s=qm(r,t,n,o),i=qm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=pt.tombeDernier-pt.detache,u=Math.min(e,c)-r,f=X2(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+pt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=u8(e-c,pt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function aR(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/pt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function cR(e,t){if(te())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=u3(l.width-30,-20,pt.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+pt.sous-c,bas:i.bottom,porte:pt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=u3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let pc=null;function lR(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function h8(e){return e.dernier?iR(e.age,e.cx,e.cy,e.porte):aR(e)}function p8(){const e=l.sauveur,t=e?h8(e):null;if(!e||!t){pc?.remove(),pc=null;return}pc??=lR(),pc.style.height=`${e.bas}px`;const n=pc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function uR(){const e=l.sauveur;e&&(e.age++,h8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||d8(t,l.width,l.height),t.t>Ns.feuille&&(t.glisse+=Dh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Ns.fin&&(l.porteur=null)),(pc||l.sauveur)&&p8()}function fR(){l.sauveur=null,l.porteur=null,p8()}const L0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],h3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function dR(e){let t=h3[0]?.parts??{};for(const n of h3)e>=n.a&&(t=n.parts);return t}function hR(e,t){const n=L0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of L0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function p3(e,t){const n=L0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of L0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const _m=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",m3=e=>e==="porte"||e==="serie";function Mp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function m8(e){return Math.max(0,e-Et)/2}function pR(e,t){return Math.max(0,e)*Ks*Bb.allure+m8(t)}function mR(e,t){return Math.max(0,e-m8(t))/(Ks*Bb.allure)}function gR(e){return e==="haut"?"bas":"haut"}function K2(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function yR(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Xe.apres||n)return!1;l.dernierFendu=!0;const o=Re()<.5?"haut":"bas",r=t===1?Gn(Xe.distMin,Xe.distMax):Gn(Xe.foncerMin,Xe.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function bR(e,t){if(e.x-t.dist<=l.birdX+Et+Xe.gardeFonce)return!1;const n=e.x-t.dist-Xe.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??pe;if(o.x<e.x&&o.x+r>n)return!1}return!0}function xR(e,t){const n=e.x+(e.w??pe),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Xe.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=mR(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Et-c*Mp())}return r}function g3(e,t){return t.sens===-1&&!bR(e,t)&&(t.sens=1,t.dist=Gn(Xe.distMin,Xe.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,xR(e,t)),t.dist>=Xe.reculMin)}function vR(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-K2(t.t/Xe.recul))*t.dist}function y3(e){return e.x>l.birdX+Et+Xe.garde}function b3(){return!l.injecting&&l.tnPhase==="none"}function MR(e,t){const n=e.w??pe,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Xe.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Xe.eclatVie})}}function wR(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??pe,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=gR(t.cote),t.etat="fini",MR(e,t.cote)}function AR(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??pe,r=n.sens===-1?Xe.declicFonce:Xe.declic;if(t.x+o/2>l.width*r)continue;b3()&&y3(t)&&g3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Xe.presage)continue;b3()&&y3(t)&&g3(t,n)?wR(t,n,e):n.etat="fini"}else{const o=K2(n.t/Xe.recul);n.t=Math.min(Xe.recul,n.t+l.slowMul),t.x+=(K2(n.t/Xe.recul)-o)*n.dist*(n.sens??1),n.t>=Xe.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Z2=["dot","square","diamond","bar"];function g8(e,t){const n=Z2[Re()*Z2.length|0];if(n==="bar"){const o=Gn(22,50),r=Gn(8,16);return Re()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function kR(e=!1){const t=8+Math.min(8,l.progress*.015)+Re()*12,n=22,o=g8(n+Re()*(l.height-2*n),t);ER(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function CR(e,t){const{width:n,height:o}=l,r=Mp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??pe)<=l.birdX-Et)continue;const y=vR(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Et))/r,c=s?Math.max(0,i+(s.w??pe)-(l.birdX-Et))/r:0,u=a-Math.max(Bb.reaction,c),f=s?s.cy??o/2:l.birdY,d=pR(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function eg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function y8(e){return!e.dead&&!e.bouncy&&Z2.includes(e.t)}function LR(e,t,n){const o=_2.garde;return n>e.x-o&&t<e.x+(e.w??pe)+o}function ER(e,t){const[n,o,r,s]=sa(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!LR(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Et,g+y/2+i+Et])}const c=k0()<U2.jusqua?SR():[];if(!a.length&&!c.length)return;const u=l.height,f=U2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=eg(d,t,u-t,[...a,...h])??eg(d,t,u-t,a);p!==null&&(e.y=p)}function SR(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<U2.voisins;t--){const n=l.obs[t];!n||!y8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function tg(e,t){const[n,o]=CR(e,t),r=Re(),s=l.width,i=l.obs.filter(u=>{if(!y8(u))return!1;const[f,,d]=sa(u);return d>s-_2.garde&&f<s+pe+_2.garde}),a=i.map(u=>{const[,f,,d]=sa(u);return[f-e-Et,d+e+Et]}),c=eg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=sa(u);if(d<=c-e-Et||f>=c+e+Et)continue;const h=c-e-Et-d,p=c+e+Et-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function PR(e=null){const t=z(l.currentGap+(Re()-.5)*20,60,180),o=tg(t/2,t/2+8),r={t:"couloir",x:l.width,w:pe,cy:o,gap:t},s=yR(r,e);return l.obs.push(r),s}function TR(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Gn(50,100),m=h/2+20,g=f===null?tg(h/2,m+o):z(f+(Re()<.5?-1:1)*Gn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:pe,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=HT,l.serieCD=YT;return}let r=130-Math.min(70,l.progress*.05)-Re()*55;r=z(r,40,130);const i=r/2+20,a=tg(r/2,i+o);l.obs.push({t:"gate",x:t,w:pe,cy:a,gap:r,half:i,scored:!1,flash:0})}const b8=2;function x8(){const e=z(v8(40),50,110),t=Math.max(40,e-60);return Gn(t,e)}function v8(e){return(l.width-(l.birdX+e))/Mp()-b8}function x3(e,t){return Math.max(1,Math.min(Gn(45,90),M8(e,t)))}function M8(e,t){const n=Mp()+Math.max(0,-t);return(e-(l.birdX+40))/n-b8}function w8(e){const t=Math.max(1,M8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function A8(e,t){const n=e+Re()*(l.height-2*e);return t?t.hauteur(n,e):n}function Jd(e="simple",t){const{dirs:o}=Uh("bomb");l.obs.push({t:"bomb",x:l.width,y:A8(22,t),life:0,fuse:t?t.meche():x8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Wd(e="simple",t){const{dirs:o}=Uh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:A8(30,t),life:0,fuse:t?t.meche():x8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function v3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Re()*(l.height-44),s:e?NM*nn.taille:NM,...e?{rare:!0,battu:0}:{}})}function DR(){const e=pe+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Om=.02,BR=.03*nn.part;function RR(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=k0()+XT),k0()<l.coeurApres}function FR(){Ai("decor");const e=Re(),t=RR();if(e<Om)return l.lives<ro&&!t?v3():l.lives===ro&&e<BR&&G6("coeurRare")?v3(!0):A3(w3(e/Om));A3(w3(k8(e,Om,1)))}function k8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const M3=3;function w3(e){const t=dR(k0()),n=p3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return _m(n)&&l.mursDus.length<M3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=m3(n)&&!r(n)?n:null,u}const s=u=>_m(u)&&l.couloirCD>0||m3(u)&&l.porteCD>0||r(u);if(!s(n))return n;_m(n)?l.mursDus.length<M3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of L0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=hR(n,t);return p3(k8(e,a,c),i)}function A3(e){switch(e){case"flottant":case"retour":return kR(e==="retour");case"porte":case"serie":return TR(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=PR(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Jd("simple");case"gigogne":return Jd("gigogne");case"muette":return Jd("muette");case"carree":return Wd("simple");case"carreeGigogne":return Wd("gigogne");case"carreeMuette":return Wd("muette")}}function $R(e){const{tn:t}=l;if(!t)return;Ai("afflux");const n=26,o=n+Re()*(l.height-2*n),r=g8(o,e*Gn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Re()<.5?-1:1)*Gn(.42,.84),c=Math.atan2(i,s)+a,u=Gn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function ng(e){return e.trem!==void 0}function nx(e,t=Ar){const n=ng(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function C8(e,t=Ar){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Hd(e,t=Ma,n=Ar){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ye.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function L8(e,t=Ar,n=Ma){for(const o of nx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const IR=Math.max(Ar.terniT,lr.terniT);function qR(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<IR&&t.terni++}const _R=[1,1.5,2];let wp=1;function Fre(){return wp}function $re(e){_R.includes(e)&&(wp=e)}function E8(e){return e*wp}function OR(e){return e/Math.sqrt(wp)}let S8=Oe.echos;function UR(){return S8}function Ire(e){S8=e}const NR={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let og={...NR};function P8(){return og}function qre(e){og={...og,...e}}function Be(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const T8=4,Uc=512,Zn=96,D8=1.5,k3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],QR=7,jR=9.4,B8=.9,R8=1.6,C3=Math.PI*2,Ap=nD;function GR(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function zR(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const VR=1+Ap.irregulier*(B8+R8),L3=new Map;function JR(e){let t=L3.get(e);if(t)return t;t=new Float32Array(Uc*Zn);const n=k3.map(([s,i],a)=>({m:s,a:i,p:Be(7,e,a,0)*C3,w:(Be(7,e,a,1)-.5)*jR})),o=k3.reduce((s,[,i])=>s+i,0),r=Array.from({length:QR},(s,i)=>({th:Be(7,e,10+i,0)*C3,l:.12+Be(7,e,10+i,1)*.25,u0:Be(7,e,10+i,2),ul:.25+Be(7,e,10+i,3)*.4}));for(let s=0;s<Uc;s++){const i=zR(s/Uc*4);for(let a=0;a<Zn;a++){const c=a/(Zn-1)*D8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*Zn+a]=1+Ap.irregulier*(B8*u/o+R8*f)}}return L3.set(e,t),t}function WR(e,t,n,o){const r=JR(e),s=GR(t,n)/4*Uc,i=Math.min(Zn-1.001,Math.max(0,o/D8*(Zn-1))),a=Math.floor(s)%Uc,c=(a+1)%Uc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*Zn+u]+(r[c*Zn+u]-r[a*Zn+u])*f,p=r[a*Zn+u+1]+(r[c*Zn+u+1]-r[a*Zn+u+1])*f;return h+(p-h)*d}function HR(e,t,n,o){return Math.min(1,F8(e,t,n,o))**(1/Ap.lent)}function F8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(WR(o,e,t,r/n)*n)}function YR(e,t){return Math.min(1,Math.max(0,e)/(VR*t))**(1/Ap.lent)}const XR=32,E0=4,Ge=Math.round(Oe.de/O),KR=Math.round(Oe.fin/O)-Ge,Qs=(()=>{const e=Oe.accelere,t=Math.max(O,e.fin-Ge*O),n=KR*O,o=Math.LN2/e.doublement,r=c=>Oe.elan.part*-Math.expm1(-c/Oe.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*O);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function $8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Qs.length-1;for(;o-n>1;){const i=n+o>>1;Qs[i]<=t?n=i:o=i}const r=Qs[n],s=Qs[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function ZR(e){const t=e-Ge;if(t<=0)return 0;const n=Qs.length-1;if(t>=n)return 1;const o=Math.floor(t);return Qs[o]+(Qs[o+1]-Qs[o])*(t-o)}function I8(e){return Ge+Math.round($8(e))}function eF(e){return Ge+Math.floor($8(e)-1e-6)}function ur(){return I8(1)}const q8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function _8(e){return Oe.pas*e/375}function O8(e,t,n,o,r){const s=e>0&&e<n?(Be(E0,e,t,0)-.5)*Oe.bouge*r:0,i=t>0&&t<o?(Be(E0,e,t,1)-.5)*Oe.bouge*r:0;return[e*r+s,t*r+i]}function tF(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const ru=new Map;function ox(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=ru.get(o);if(r!==void 0)return r;let s=tF(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,F8(u-n.x,f-n.y,s,T8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return ru.size>=4&&ru.delete(ru.keys().next().value),ru.set(o,s),s}function E3(e,t,n){const o=Math.min(1,e/Oe.elan.part),r=Oe.proche*e+(1-Oe.proche)*o*Be(E0,t,n,2);return I8(r)}function rx(e){return wt.point.coeur*e/Z.ecranRef}function S3(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,x=Math.hypot(g,y),M=x>a?(x-a)/x:0;return HR(g*M,y*M,i,T8)}function*U8(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Oe.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=S3(e,t,u,f,c,n,o,r);if(d>=Oe.morceaux){const h=E3(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,E3(S3(e,t,h,p,1,n,o,r),h,p),1)}}}function nF(e){for(;;){const t=e.next();if(t.done)return t.value}}const su=new Map,oF=4;function rF(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=su.get(o);if(r)return r;const s=_8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=ox(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=O8(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);nF(U8({ny:a,sx:u,sy:f},i,n,c,rx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return su.size>=oF&&su.delete(su.keys().next().value),su.set(o,h),h}function sF(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function iF(e,t,n,o,r,s=!1){const i=rF(n,o,r),a=sF(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*aF(e,t,n,o,r,s=2e3){const i=_8(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=O8(L,P,a,c,i);f[L*(c+1)+P]=S,d[L*(c+1)+P]=T}}const p=Ge,m=ur()-p,g=ox(e,t,n),y=new Int32Array(u),x=new Uint8Array(u);yield*U8({ny:c,sx:f,sy:d},a,n,g,rx(t),(L,P,S,T)=>{y[L*c+P]=S,x[L*c+P]=T},Math.max(1,Math.floor(s/(Oe.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let w=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const P=Math.floor(L/c),S=L-P*c,T=P*(c+1)+S,B=(P+1)*(c+1)+S,R=(f[T]+f[B]+f[B+1]+f[T+1])/4;(d[T]+d[B]+d[B+1]+d[T+1])/4;const F=y[L];if(x[L]){const _=x[L]===1?b*Oe.envolFin:b;M[L]=Be(E0,P,S,3)<_?1:0}S===c-1&&Math.abs(R-e/2)<XR+i&&(w=Math.max(w,F))}const A=new Int32Array(m+2);for(let L=0;L<u;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const k=A.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[k[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:x,ordre:E,debut:A,basFini:w}}function N8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function cF(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function lF(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ge+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function uF(e,t){const n=Math.floor(t/e.ny);return Math.floor(Be(E0,n,t-n*e.ny,4)*4294967296)}function fF(e){if(e<Ge)return 0;const t=Math.max(Oe.lisere.min/O,Oe.lisere.part*(ur()-Ge));return q8((e-Ge)/t)}function Q8(e){return e<Ge?0:q8((e-Ge)/(Oe.zephyr/O))}function dF(e,t){return t>=e.basFini}function hF(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;N8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Nc=(e,t,n)=>Math.max(t,Math.min(n,e)),iu=(e,t,n)=>e+(t-e)*n,jh=e=>{const t=Nc(e,0,1);return t*t*(3-2*t)},ds=Math.round(Z.montee/O),j8=Math.round((Z.montee+Z.effondrement)/O);function pF(e){const t=1-Z.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(Z.accel*o)-1)/(Math.exp(Z.accel)-1)}const P3=(()=>{const t=1-(1-(1-Z.douceur))/2;return Z.accel/(Math.expm1(Z.accel)*t)})(),mF=Math.round(Oe.de/O)*O/Z.montee,G8=1.3;function z8(e,t){const o=G8*(1-t)/((1-mF)*Z.montee)*Aa/Math.max(1e-6,e);return Nc((o-P3)/(1-P3),0,1)}function V8(e,t){return t*e+(1-t)*pF(e)}function gF(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;V8(s,t)<e?n=s:o=s}return(n+o)/2}const Aa=Z.effondrement+Z.entree;function yF(){const e=Z.seuil,t=Z.ecranRef,n=Sf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/Z.rMontee),r=Math.log(e.r*n/Z.rMontee)/o,s=Z.montee+Aa,i=z8(o,wt.point.coeur/Z.rMontee),a=Math.min(Z.montee+gF(r,i)*Aa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/O);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*O,ajout:c}}const Ct=yF(),yr=Math.round((Z.montee+Aa)/O)+Ct.ajout;function ut(e){const t=e*O;if(t<=Ct.a)return e;const n=t-Ct.a;if(n>=Ct.horloge)return e-Ct.ajout;const o=Ct.duree/Ct.horloge,r=Math.PI*n/Ct.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Ct.a+Ct.duree*i/Math.PI)/O}const ec={milieu:Ct.milieu,b:Ct.a+Ct.duree};function bF(e){const t=ut(e)*O-Ct.a;return t>0&&t<Ct.duree?Math.sin(Math.PI*t/Ct.duree)**2:0}const ja=Math.round((Ct.a+Ct.horloge/2)/O);function J8(e){const t=ut(e)*O;return 1-jh((t-(Ct.milieu-Z.seuil.eteint))/Z.seuil.eteint)}const rg=Math.round(Oe.de/O);function W8(e){return jh((ut(e)*O-Z.montee)/Aa)}function xF(e){const t=ut(e)*O;if(t<Z.montee)return{phase:"montee",part:Math.max(0,t/Z.montee)};const n=t-Z.montee;if(n<Z.effondrement)return{phase:"effondrement",part:n/Z.effondrement};const o=n-Z.effondrement;return o<Z.entree?{phase:"entree",part:o/Z.entree}:{phase:"tube",part:0}}function Go(e){const t=ut(e)*O;return{montee:Nc(t/Z.montee,0,1),effondrement:Nc((t-Z.montee)/Z.effondrement,0,1),entree:Nc((t-Z.montee-Z.effondrement)/Z.entree,0,1)}}function Sf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function vF(e,t,n){const o=Go(e).montee,r=t.h/Z.ecranRef,s=Z.rMontee*r,i=Sf(t,n),a=Go(rg).montee;let c=e>=rg?iu(wt.point.coeur*r,s,((o-a)/(1-a))**G8):0;const u=Nc((ut(e)*O-Z.montee)/Aa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*V8(u,z8(g,wt.point.coeur/Z.rMontee)))}const f=jh(ZR(e))**2,d=iu(t.x+t.w*Z.x,t.x+t.w/2,f),h=iu(t.y+t.h*Z.y,t.y+t.h/2,f),p=ur()*O,m=jh((ut(e)*O-p)/Math.max(O,Z.montee+Aa-p));return{x:iu(d,n.x,m),y:iu(h,n.y,m),r:c}}const sg=Ie.cadre,MF=(e,t,n)=>Math.max(t,Math.min(n,e)),gd=(e,t,n)=>e+(t-e)*n,Qc=Ge,H8=yr-Math.round(sg.avance/O),Y8=yr-1,wF=1.5;function AF(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=MF(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:gd(d,p,y/g),y0:gd(h,m,y/g),x1:gd(d,p,(y+1)/g),y1:gd(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,x=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(x),y1:h+a*Math.sin(x),arc:{cx:d,cy:h,r:a,a0:y,a1:x}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function kF(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function CF(e,t,n,o){return e.map((r,s)=>{const i=kF(r);return{...r,tb:Math.min(Y8,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Be(5,s,0,1)<Math.min(1,sg.envol*E8(sg.densite))}})}function LF(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(Y8,Math.max(i.tb,n))}})}function EF(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Li=(e,t,n)=>Math.max(t,Math.min(n,e)),SF=(e,t,n)=>e+(t-e)*n,Wt=e=>{const t=Li(e,0,1);return t*t*(3-2*t)};function PF(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const TF=PF(.2,.7,.3,1),ti=ge.monts,Fn=ge.zephyr,ig=ti.traversee+ti.descente,sx=[0,1,2,3].map(e=>ti.debut+e*ti.ecart),ag=Fn.naissanceDebut,cg=ag+Fn.naissanceDuree,lg=cg+Fn.voyage,X8=lg+Fn.deroule,Gl=X8+Fn.plane,DF=ge.ciel.debut+ge.ciel.duree,or=Math.max(sx[3]+ig+ti.sechage,ge.bandeau.debut+ge.bandeau.echelon+ge.bandeau.fondu,ge.cadre.debut+ge.cadre.fondu,Gl+.3,DF+ge.page.lavage+ge.page.retardVrai),BF=Li(ge.reserve.extinction,Gl,or-.3),K8={main:Gl},RF=Math.round(or*60);function Gh(e,t){const n=ge.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Li((e-n.debut)/n.duree,0,1),a=.7*i+.3*Wt(i);return{y:r+(s-r)*a,e:a}}function FF(e,t){const n=ge.ciel;let o=n.debut,r=n.debut+n.duree;if(Gh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Gh(i,t).y<e?o=i:r=i}return r}function ix(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const zh=Math.PI*2,$F=zh*ix(5,1,2,3),IF=zh*ix(5,4,5,6);function qF(e,t){return ge.ciel.ondulation*t*(1/3*Math.sin(zh*e/(60*t)+$F)+2/3*Math.sin(zh*e/(220*t)+IF))}function Z8(e){return Wt((e-ge.ciel.debut)/ge.ciel.duree)}function ek(e){return 1-Z8(e)}function _F(e,t,n,o,r){const s=sx[e];if(t<s)return null;const i=(t-s-ig)/ti.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Li((t-s)/ig,0,1),u=a*ti.traversee/ti.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Wt(i),seche:!0}}function OF(e,t){return Li((t-sx[e])/.5,0,1)}function UF(e,t,n,o){const r=FF(t,n)+(o?ge.page.retardVrai:0);return Li((e-r)/ge.page.lavage,0,1)}function ug(e){return 1-Wt((e-.15)/.4)}const NF=10.5;function QF(e){if(e>=or)return null;const t=BF,n=1-Wt((e-t)/(.6*(or-t))),o=1-Wt((e-(t+.3*(or-t)))/(.7*(or-t))),r=ge.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function jF(e,t,n,o,r=1){if(e<ag)return null;const s=Fn.naissanceRayon/NF,i=QF(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Fn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),x=Math.hypot(g,y)||1;return[g/x,y/x]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<cg){const p=Wt((e-ag)/Fn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Wt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Fn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<lg){const p=Wt((e-cg)/Fn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:SF(s,1,p),peur:Fn.peur*(1-p),regard:f(g,y)}}if(e<X8){const p=(e-lg)/Fn.deroule,m=Wt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Fn.souffle*r*Math.sin(Math.PI*Li(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Gl?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function GF(e,t,n){const o=Wt((e-.6)/.4);if(o<=0)return null;const r=1-Wt((e-(or-.3))/.3),s=ge.reserve,i=e<Gl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=or?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function zF(e,t,n,o=!1){const r=ge.bandeau;return o?n>=r.debut?1:0:TF((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function tk(e,t=!1){const n=ge.cadre;return t?e>=n.debut?1:0:Wt((e-n.debut)/n.fondu)}function VF(e){return Li((e-Gl)/ge.stick,0,1)}function JF(e){return e<ge.rampe?0:Wt((e-ge.rampe)/(or-ge.rampe))}function WF(e){return 1-Wt((e-(or-ge.pluie))/ge.pluie)}function Ei(e=l){return e.gcPhase!=="none"}function Yi(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function HF(e=l){return e.gcPhase==="montee"&&e.gcT>=rg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function br(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function hs(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*O:0}function fg(e=l){return e.gcPhase==="retour"&&hs(e)>=K8.main}const Um=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function il(e){const t=Go(e),n=$e.zephyr,o=Math.max(Um((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Um(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Um((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function YF(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return JF(hs(e));case"effondrement":return 1-Go(e.gcT).effondrement;default:return 0}}function Zr(e=l){return e.gcPhase==="retour"?Z8(hs(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-W8(e.gcT)}function XF(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Qc+Ie.relais;case"retour":return tk(hs(e),t)<1;default:return!0}}function al(e,t=l){return Yi(t)||Ei(t)&&t.gcPremier.coupe[e]}function KF(e,t=l){const n=t.gcPremier.depart[e];if(!Ei(t)||n<0)return null;const o=(t.gcT-n)*O/Ie.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function cl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ne.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function kp(){return Math.min(l.width,l.height)}function Jt(){return kp()*rn.coeur/Rb}function ZF(){return kp()*.174}function ax(){return kp()*rn.portee/Rb}function T3(){return kp()*rn.rupture/Rb}function e$(){return l.currentSpeed*(rn.vit/2.4)}function ll(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/ZF(),0,1);return n+(1-n)*o}function es(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function t$(e,t,n){N6(e,t,n)}function nk(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function dg(e,t){const n=e.w??pe,o=Cf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(nk(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ts(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function D3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??pe)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*ll(e.x),y=(u-(e.pvy??u))/m;const x=7;g=Math.max(-x,Math.min(x,g)),y=Math.max(-x,Math.min(x,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),ts(b)}function n$(e,t){const n=e.x+(e.w??pe)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(D3(e,n,(i+a)/2,e.w??pe,a-i,1)),u-c>3&&t.push(D3(e,n,(c+u)/2,e.w??pe,u-c,-1))}function Cp(){const{braise:e}=l;e&&(lr.tremble>0?e.trem=0:ok())}function ok(){const{braise:e}=l;if(!e)return;const t=lr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ts({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ts({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}L8(e,t,fi),l.braise=null}function o$(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ts({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ga(){const{relic:e}=l;e&&(Ar.tremble>0?e.trem=0:rk())}function rk(){const{relic:e}=l;if(!e)return;const t=Ar,n=e.s*.6-dp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ts({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ts({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}L8(e),l.relic=null}function r$(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!jb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Ga(),Cp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/jd),s=e+Jt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=rn.fond*r*l.slowMul;l.birdX=Math.min(e-Se,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,on+Se,t-on-Se);const d=Math.min(1,l.tnWarn/jd);l.tnScroll=1-(1-UM)*(1-(1-d)*(1-d)),l.tnWarn>=jd&&(l.tn={x:e+Jt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=e$()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,rn.chase)*l.slowMul,n.y=z(n.y,Jt(),t-Jt()),n.ring+=.05*l.slowMul,n.x<-Jt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/RT)),l.tnScroll=1-(1-UM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",Af(l,"tn"))}function s$(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/ax()),c=Math.max(0,rn.force-rn.fond),u=(rn.fond+c*Math.pow(a,rn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,Se,n-Se),l.birdY=z(l.birdY,on+Se,o-on-Se),i<Jt()?l.invulnTimer>0||a8.actif?(l.birdX=z(l.birdX-r/i*(Jt()+6),Se,n-Se),l.birdY=z(l.birdY-s/i*(Jt()+6),on+Se,o-on-Se),!1):(e(),!0):!1}function B3(e,t,n){N6(e,t,n)}function i$(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||br(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=sa(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||br(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Cf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],x=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=x,A=1):y<x?(w=y,A=-1):(w=x,A=1),M<=w?(B3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&w8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(B3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=sa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function a$(){const{tn:e}=l;if(!e)return;const t=ax()*1.1,n=Jt(),o=[];for(const r of l.obs){if(r.dead||es(r))continue;const s=e.x-zb(r),i=e.y-Vb(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){R3(r)&&(dg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*rn.frag*.06*l.slowMul,(a<T3()||r.fat>=1||R3(r))&&(dg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){o$(r,o),r.dead=!0;continue}}}else t$(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<T3()){n$(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function R3(e){const t=e.w??pe;return e.x+t>l.width||e.x<l.birdX+OM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=OM.pas)}function c$(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&($R(Jt()),l.tnAffluxT=BT):l.tnAffluxT=0}const yd=()=>{},Si={onDeath:yd,onLaunch:yd,onRelicCaptured:yd,onStake:yd};function sk(e){Object.assign(Si,e)}const ik={relics:!1};function Wu(e){return`Niveau ${e}`}const ak=[1,1.5,2,2.5,3];function S0(e){return ak[e-1]??1}function ul(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const l$=120,ck=l$+350,u$=600,f$=1e3,d$=ck+u$+f$,bd=new WeakMap;function h$(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function p$(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&bd.set(e,(bd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Wu(t),o.append(r),o.setAttribute("aria-label",n?`${Wu(t)} réussi`:Wu(t)),!(e instanceof HTMLElement))return;const s=e,i=bd.get(s)??0,a=()=>bd.get(s)===i&&s.isConnected;h$(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},ck)})}function m$(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function ps(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function za(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&p$(o,H.active?H.level:null,t)}let hg=-1,Vh=-1,P0=-1,pg=null,Cc=ro;const ke={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let so=null;const ka=()=>D("taw")?.querySelector(".g-head h2")??null;function fr(e,t){const n=D(e);if(!n)return;const o=String(t),r=ke.chiffres.get(e);if(r?.size){ne(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function g$(){hg=-1,Vh=-1,P0=-1,pg=null,Cc=ro,lx()}function Lp(){const e=Math.floor(l.score);e!==hg&&(hg=e,fr("tawScore",e));const t=Math.floor(l.souffle);t!==Vh&&(Vh=t,fr("tawSouffle",t));const n=l.avale.rougit>0;n!==pg&&(pg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==P0&&(P0=o,ns())}function ns(){const e=Math.max(0,l.lives);e>ro&&(Cc=Gb),ps("tawLives",e,Cc,Cc-ro),cx(),Cc>ro&&e<=ro&&v$()}function cx(){const e=D("tawLives");if(!e||!ke.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",ke.coeurs.has(t.length-1-o)))}function lk(){const e=ka();if(!e)return[];if(so===null){so=e.textContent??"",e.setAttribute("aria-label",so),ne(e);for(const t of so){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function mg(e){switch(e.sorte){case"coeur":ke.coeurs.add(e.rang),cx();return;case"lettre":{ke.lettres.add(e.rang),lk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=ke.chiffres.get(e.id)??new Set;t.add(e.rang),ke.chiffres.set(e.id,t);const n=D(e.id);n&&fr(e.id,n.textContent??"");return}case"case":ke.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":ke.nom=!0,ka()?.classList.add("parti");return}}function uk(){return[...so??ka()?.textContent??""].length}function y$(e){switch(e.sorte){case"coeur":return ke.coeurs.has(e.rang);case"lettre":return ke.nom||ke.lettres.has(e.rang);case"chiffre":return ke.cases.has(e.id)||!!ke.chiffres.get(e.id)?.has(e.rang);case"case":return ke.cases.has(e.id);case"nom":return ke.nom}}function b$(){return ke.coeurs}function Pf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Tf(e){if(e.sorte==="lettre"){const t=ka();if(!t||e.rang<0)return null;if(so!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(ke.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function x$(e,t=!0){if(!ke.coeurs.delete(e)||(P0=Math.max(0,l.lives),ns(),!t))return;const n=Pf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function F3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function fk(){return ke.coeurs.size>0||ke.lettres.size>0||ke.chiffres.size>0||ke.cases.size>0||ke.nom}function lx(){if(!fk())return;const e=ke.coeurs.size>0,t=[...ke.chiffres.keys()];if(ke.coeurs.clear(),ke.lettres.clear(),ke.chiffres.clear(),e&&cx(),so!==null){const n=ka();n&&(n.textContent=so,n.removeAttribute("aria-label")),so=null}for(const n of t){const o=D(n);o&&fr(n,o.textContent??"")}for(const n of ke.cases)F3(D(n));ke.cases.clear(),ke.nom&&F3(ka()),ke.nom=!1}const Nm=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Qm=!1;function dk(e){if(e===null){if(!Qm)return;Qm=!1;for(const s of Nm)D(s)?.style.removeProperty("opacity");const r=ka();r&&so!==null&&!fk()&&(r.textContent=so,r.removeAttribute("aria-label"),so=null);return}Qm=!0;const t=lk(),n=t.length+Nm.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),Nm.forEach((r,s)=>o(D(r),t.length+s))}function v$(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Cc=ro,ns()},{once:!0}))}function M$(){P0=Math.max(0,l.lives),ns();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>ro?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Au(e){Vh=e,fr("tawSouffle",e)}function w$(){const e=D("tawSouffle");e&&(xa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Df(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&xa(t,"bump"))}function hk(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||Yi(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!al("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!al("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const A$=60;function k$(){const e=Ef(),t=LL(bl(U.heure,{trou:0,defi:U.etats.defi},0,e),e);return{jour:Qg(t,EL),gris:Qg(t,tQ),nuit:t.nuit,teinte:SL(t.nuit)}}let T0=1;function ms(){return T0}function ux(e,t=1){const n=e.canvas;T0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-T0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let $3=-1;function C$(e=document.documentElement){const t=k$(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*A$),r=t.nuit>0;if(o===$3&&r===e.classList.contains("nuit"))return;if($3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);T0=1;return}const s=bl(U.heure,{trou:0,defi:U.etats.defi},0,Ef()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),T0=Number((t.teinte*100).toFixed(1))/100}const Jh=new Map;function fx(e,t=ms()){const n=Math.min(1,d6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Jh.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Jh.set(o,r)),r}function Ep(e,t=ms()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function hn(e,t=ms()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Jh.get(n);return o||(o=`#${Ep([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Jh.set(n,o)),o}function dx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!al("bleue")}function hx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!al("rouge")}function Wh(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function xd(e,t){return e+Math.random()*(t-e)}function L$(e){if(e<0||e>=st.duree)return 0;if(e<st.montee)return e/st.montee;const t=(e-st.montee)/(st.duree-st.montee);return 1-t*t*(3-2*t)}function E$(e){const t=Math.round(xd(st.vieMin,st.vieMax)),n=xd(st.elanMin,st.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:xd(-.15,.15),vie:t,vieMax:t,r:xd(st.rMin,st.rMax),cote:e}}function jc(e){if(e<0)return 0;const t=Math.min(1,e/st.course);return(1-Math.cos(Math.PI*t))/2}function I3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=st.course&&(r=-1,o=0)):o>=0&&(o++,n=L$(o),o>=st.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-st.tombe)),{presence:n,t:o,pret:t,c:r}}function q3(e,t){if(!(t<0||t>=st.emission))for(let n=0;n<st.debit;n++)l.nueeGrains.push(E$(e))}function S$(){const e=jl(),t=I3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(dx()||Wh(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=I3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(hx()||Wh(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,q3("bleue",l.nueeBleueT),q3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=st.frein,s.vy=Math.max(-.35,Math.min(st.erranceMax,s.vy+(Math.random()-.5)*st.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const _3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],P$={bleue:_3(di),rouge:_3(Nl)};function Qi(e,t=1){const[n,o,r]=Ep(P$[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const gg=He.coudeTrait,au=gg*.9;function jm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function O3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Ca(e,t+(n-t)*i/s,o));return r}function T$(e,t,n){const o=px(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(jm(e,O3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Qi(t.cote),gg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));jm(e,O3(t,t.sBas,i,o),Qi(t.cote),gg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Lc(t,i,n),u=Lc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Ca(t,t.sBas,o):[a.x,a.y],h=u?Ca(t,t.sHaut,o):[f.x,f.y];let p=Qi(t.cote),m=au;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Qi(t.cote,1-.75*Math.min(1,g)),m=au+(.5-au)*Math.min(1,g)}else{const g=xk(t,i,n);g>0&&(p=Qi(t.cote,1-.5*g),m=au+(.6-au)*g)}jm(e,[d,h],p,m)}}function D$(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)T$(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Qi(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Qi(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function rt(e,t){return e+Math.random()*(t-e)}const Ke={w:He.ref,bord:0,r:He.coudeR,cote:He.coudeCote,rb:He.coinBas,bas:He.basLong};function B$(e){Object.assign(Ke,e)}function Bf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function pk(e=Ke){const t=Bf(e);return t.total>0?t.droit/t.total:1}function R$(e=Ke){const t=Bf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function F$(e,t=Ke){const n=Bf(t),o=n.droit+n.arc+n.cote*He.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function ia(e,t,n=Ke){const o=Bf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function $$(e,t){return ia(e,jc(t)).x/Ke.w}function I$(e,t){return ia(e,jc(t)).y}function Sp(e){l.filetGrains.length<He.max&&l.filetGrains.push(e)}function q$(e,t){const n=$$(e,t),o=I$(e,t),r=e==="bleue"?1:-1;for(let s=0;s<He.traineeDebit;s++){const i=Math.round(rt(22,46));Sp({cote:e,u:n,y:o+rt(-1,1),vx:r*rt(0,.35),vy:rt(-.25,.45),vie:i,vieMax:i,r:rt(.6,1.5)})}}function _$(e){const t=ia(e,1),n=t.x/Ke.w,o=e==="bleue"?1:-1;for(let r=0;r<He.bris;r++){const s=Math.round(rt(20,40));Sp({cote:e,u:n,y:t.y,vx:o*rt(.2,1.4),vy:rt(-.8,1.4),vie:s,vieMax:s,r:rt(.8,1.8)})}}function O$(e){if(N$(e),Math.random()>He.fumee)return;const t=Math.round(rt(50,95)),n=rt(.01,.49);Sp({cote:e,u:e==="bleue"?n:1-n,y:rt(-1,1),vx:rt(-.12,.12),vy:rt(-.22,.22),vie:t,vieMax:t,r:rt(.6,1.7)})}function U$(e,t){const n=Ke.bord+t;return{u:(e==="bleue"?n:Ke.w-n)/Ke.w,y:Ke.r+Math.random()*Ke.cote}}function N$(e){if(Ke.cote<=0||Math.random()>He.fumeeCote)return;const t=Math.random()<.5,n=U$(e,t?-rt(1,3):rt(1,4)),o=Math.round(rt(50,95)),r=e==="bleue"?1:-1;Sp({cote:e,u:n.u,y:n.y,vx:r*(t?-rt(.02,.1):rt(.05,.3)),vy:rt(-.15,.15),vie:o,vieMax:o,r:rt(.6,1.7),pale:t?1:He.dedans})}function Q$(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,jc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-He.coudeTombe),r.a===0&&(r.e=0))}function j$(e){if(l.injecting)return null;const t=KF(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function G$(){const e=te();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(Q$(n,o,r,j$(n)),e)continue;o>0&&q$(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&_$(n),r&&o<0&&O$(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/He.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const U3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),z$={bleue:U3(di),rouge:U3(Nl)};function Xi(e,t){const[n,o,r]=Ep(z$[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let N3=null,mk=0,Ir=null,Hh=!1;function V$(){if(!Ir)return null;const e=Ir.y0-Ir.oy;return{yF:e,r:Ke.r,haut:e+Ke.r,bas:e+Ke.r+Ke.cote,xG:Ke.bord-Ir.ox,xD:Ke.w-Ke.bord-Ir.ox}}let vd=null;function J$(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;mk=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Ir={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return B$({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(He.basLong,(t/2-m-f)/2))}),d}function W$(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=J$(e,t,n);if(e!==N3&&(N3=e,vd=e.getContext("2d"),Hh=!1),!vd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Hh=!1),vd.setTransform(r,0,0,r,0,0),{c:vd,w:t,h:n,y0:o}}function Q3(e,t,n,o){const r=ia(t,jc(n)),s=r.x,i=o+r.y,a=jc(n),c=jc(Math.max(0,n-He.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const x=ia(t,c+(a-c)*y/u),M=ia(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=Xi(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(x.x,o+x.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=xr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Xi(t,1)),h.addColorStop(.45,Xi(t,.55)),h.addColorStop(1,Xi(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Yh(e){const t=l.coudes[e];return t.a>0&&t.e>pk()}function H$(){return!Yh("bleue")&&!Yh("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function j3(e,t,n){const o=l.coudes[t],r=pk();if(!Yh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=R$(),c=Bf(Ke),u=(c.droit+c.arc+c.cote*He.fonduDepuis)/c.total,f=(w,A,k)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/k)),L=[];for(let P=0;P<=E;P++){const S=ia(t,w+(A-w)*P/E);L.push({x:S.x,y:n+S.y})}return L},d=w=>{e.beginPath(),w.forEach((A,k)=>k===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=xr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),x=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=He.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Xi(t,s),e.lineWidth=He.coudeTrait,d(x.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=u+(i-u)*(w+.5)/(b.length-1),k=1-F$(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*k),e.lineWidth=He.coudeGomme,d(E),e.stroke(),e.strokeStyle=Xi(t,s*k),e.lineWidth=He.coudeTrait,d(E),e.stroke()}}function G3(e,t){if(!e)return;const n=Yh(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Ke.bord+Ke.r-mk).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function z3(){const e=W$();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");G3(s,"bleue"),G3(i,"rouge");const a=H$()||Yi();if(!(a&&!Hh)&&(t.clearRect(0,0,n,o),Hh=!a,!a)){j3(t,"bleue",r),j3(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*He.grainAlpha*(c.pale??1);t.fillStyle=Xi(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&Q3(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&Q3(t,"rouge",l.nueeRougeC,r),Ir&&D$(t,Ir.ox,Ir.oy),ux(t)}}function Y$(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function yg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let x=0;x<n;x++){const[M,b]=e[x],[w,A]=e[x+1],[k,E]=Rf(M,b,w,A,s,i),L=Math.hypot(k-s,E-i);L<c&&(c=L,a=x)}const[u,f]=e[a],[d,h]=e[a+1],p=([x,M])=>(x-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let x=1;x<n;x++){const[M,b]=e[x],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=x)}const y=(x,M)=>{const b=[x];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const k=e[w],E=b[b.length-1];if((k[0]!==E[0]||k[1]!==E[1])&&b.push(k),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Pp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function bg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function D0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function Rf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function Gm(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),x=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=x;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const X$=[];function gk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:X$}function Hu(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function K$(e,t,n){const o=e/2,r=t/2;let s=t*Vt.hauteur/2,i=s*Vt.rapport;i>e*Vt.largeur/2&&(i=e*Vt.largeur/2,s=i/Vt.rapport);const a=[];for(let p=2;p<=Vt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Vt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function Z$(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function eI(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],x=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&x<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-x);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(x<=0){const b=p/(p-x);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=x}return[u,f]}function V3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const J3=(e,t)=>(e+1048576)*2097152+(t+1048576);function tI(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function nI(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let x=0;x<c;x++){const M=y%2?.5:0;f.push([r+(x+.5+M+(n()-.5)*Vt.desordre)*t,i+(y+.5+(n()-.5)*Vt.desordre)*t])}const d=Vt.portee*t,h=()=>{let y=1/0,x=1/0,M=-1/0,b=-1/0;for(const[L,P]of f)y=Math.min(y,Math.floor(L/d)),x=Math.min(x,Math.floor(P/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(P/d));const w=M-y+1,A=b-x+1,k=Array.from({length:w*A},()=>[]);f.forEach(([L,P],S)=>{k[(Math.floor(P/d)-x)*w+Math.floor(L/d)-y].push(S)});const E=[];return f.map((L,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const B=Math.floor(L[0]/d),R=Math.floor(L[1]/d);E.length=0;for(let _=-1;_<=1;_++)for(let $=-1;$<=1;$++){const G=B+_-y,N=R+$-x;if(G<0||N<0||G>=w||N>=A)continue;const Y=k[N*w+G];for(const W of Y){const oe=f[W];W!==P&&Math.abs(oe[0]-L[0])<=d&&Math.abs(oe[1]-L[1])<=d&&E.push(W)}}E.sort((_,$)=>_-$);let F=V3(S,L);for(const _ of E){const $=f[_];if(S.length<3||Math.hypot($[0]-L[0],$[1]-L[1])<1e-6)continue;const G=$[0]-L[0],N=$[1]-L[1];G*G+N*N>4*F*(1+1e-9)+1e-6||([S,T]=eI(S,T,L,$,_),F=V3(S,L))}return{x:L[0],y:L[1],poly:S,nb:T}})};let p=h();for(let y=0;y<Vt.detente;y++)f=p.map((x,M)=>x.poly.length>=3?tI(x.poly):f[M]),p=h();const m=new Map,g=([y,x])=>{const M=Math.round(y*100),b=Math.round(x*100);for(let A=-1;A<=1;A++)for(let k=-1;k<=1;k++){const E=m.get(J3(M+A,b+k));if(E&&Math.hypot(E[0]-y,E[1]-x)<.01)return E}const w=[y,x];return m.set(J3(M,b),w),w};for(const y of p){const x=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(x.length&&x[x.length-1]===A){M[M.length-1]=y.nb[w];return}x.push(A),M.push(y.nb[w])});x.length>1&&x[0]===x[x.length-1];)x.pop(),M.pop();y.poly=x,y.nb=M}return p}function oI(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function yk(e,t){return Math.max(Vt.passage*e,2*t+1+2*Vt.ploieMin)}const bk=e=>e/2-1,Md=3;function W3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function rI(e,t,n,o,r,s,i,a=Vt.voronoi){const c=K$(e,t,r),u=o==="voronoi"?nI(c,n*a,r):Z$(c,e,t,n),f=u.map(I=>I.poly.length>=3&&c.dedans(I.x,I.y)),d=yk(o==="voronoi"?n*a:n,s),h=(I,q)=>{const J=u[I],K=J.nb[q];return K>=0&&!!f[K]&&oI(J,q)>=d},p=(I,q)=>{const J=u[I].nb[q];return J<0||!f[J]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((I,q)=>{if(!f[q]||m[q]>=0)return;const J=g.length;let K=0;m[q]=J;for(const re=[q];re.length;K++){const be=re.pop();u[be].nb.forEach((Ce,qe)=>{h(be,qe)&&m[Ce]<0&&(m[Ce]=J,re.push(Ce))})}g.push(K)});const y=g.indexOf(Math.max(...g));let x=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],k=0;if(u.forEach((I,q)=>{if(!f[q]||m[q]!==y)return;const J=I.poly.length,K=re=>{const[be,Ce]=I.poly[re],[qe,vt]=I.poly[(re+1)%J];return p(q,re)&&Ce-vt>=Math.abs(qe-be)&&Ce>vt};for(let re=0;re<J;re++){if(!K(re)||K((re-1+J)%J))continue;let be=re;for(;K((be+1)%J)&&(be+1)%J!==re;)be=(be+1)%J;const Ce=I.poly[re],qe=I.poly[(be+1)%J],vt=Ce[1]-qe[1],de=bk(n);if(de<i+2||vt<2*de+2||Math.abs(qe[0]-Ce[0])>.6*vt)continue;const It=Math.min(Math.max(I.y,qe[1]+de+1),Ce[1]-de-1),we=(Ce[0]+qe[0])/2+Math.abs(It-t/2)*3;if(we>=w)continue;const xs=kM=>[Ce[0]+(qe[0]-Ce[0])*(Ce[1]-kM)/vt,kM],Cr=xs(It-de),ud=xs(It+de),AM=Math.max(Cr[0],ud[0])+de+1;T(I.poly,AM,Cr[1],ud[1])&&S(q,re,be,Math.min(Cr[0],ud[0])-.5,It-de-Md,It+de+Md)&&(w=we,x=q,M=re,b=be,A=[Cr,ud],k=AM)}}),x<0)return null;{const I=u[x],q=I.poly.length;if(b!==M){const J=[];for(let be=0;be<q;be++)(M<=b?be>M&&be<=b:be>M||be<=b)||J.push(be);const K=J.map(be=>I.poly[be]),re=J.map(be=>be===M?-1:I.nb[be]);M=J.indexOf(M),I.poly=K,I.nb=re}}const E=new Uint8Array(u.length);E[x]=1;for(const I=[x];I.length;){const q=I.pop();u[q].nb.forEach((K,re)=>{h(q,re)&&!E[K]&&(E[K]=1,I.push(K))})}u.forEach((I,q)=>{E[q]||(f[q]=!1)});const L=new Int32Array(u.length).fill(-1),P=[];u.forEach((I,q)=>{f[q]&&(L[q]=P.length,P.push({x:I.x,y:I.y,poly:I.poly,nb:[]}))});function S(I,q,J,K,re,be){for(let Ce=0;Ce<u.length;Ce++){if(!f[Ce]||m[Ce]!==y)continue;const qe=u[Ce],vt=qe.poly.length;for(let de=0;de<vt;de++)if(!h(Ce,de)&&!(Ce===I&&(q<=J?de>=q&&de<=J:de>=q||de<=J))&&W3(qe.poly[de],qe.poly[(de+1)%vt],K,re,be))return!1}return!0}function T(I,q,J,K){return[J+s,(J+K)/2,K-s].every(re=>D0(I,q,re)&&iI(I,q,re)>=s)}const B=[];u.forEach((I,q)=>{if(!f[q])return;const J=L[q];P[J].nb=I.nb.map((K,re)=>h(q,re)?L[K]:(K>=0&&f[K]&&K>q&&B.push({base:[I.poly[re],I.poly[(re+1)%I.poly.length]],cases:[J,L[K]]}),-1))});const R=[],F=u[x],_=F.poly[M],$=F.poly[(M+1)%F.poly.length];u.forEach((I,q)=>{f[q]&&I.poly.forEach((J,K)=>{!p(q,K)||q===x&&K===M||R.push({a:J,b:I.poly[(K+1)%I.poly.length],i:L[q],pris:!1})})});const G=(I,q)=>Math.abs(I[0]-q[0])<.01&&Math.abs(I[1]-q[1])<.01,N=[_,$];let Y=$,W=[$[0]-_[0],$[1]-_[1]];for(let I=0;I<=R.length&&!G(Y,_);I++){let q=null,J=1/0;for(const K of R){if(K.pris||!G(K.a,Y))continue;const re=[K.b[0]-K.a[0],K.b[1]-K.a[1]],be=Math.atan2(W[0]*re[1]-W[1]*re[0],W[0]*re[0]+W[1]*re[1]);be<J&&(J=be,q=K)}if(!q)return null;q.pris=!0,N.push(q.b),Y=q.b,W=[q.b[0]-q.a[0],q.b[1]-q.a[1]]}if(!G(Y,_))return null;N[N.length-1]=_;for(const I of R)I.pris||B.push({base:[I.a,I.b],cases:[I.i,I.i]});const{haut:oe,bas:le}=yg(N,A),Le=[oe,le].map(I=>{const[q,J,K]=I,re=Math.hypot(J[0]-q[0],J[1]-q[1])<Vt.recolle,[be,Ce]=re?[J,K]:[q,J];return Ce&&Ce[0]-be[0]<-.5*Math.abs(Ce[1]-be[1])?null:be});if(!Le[0]||!Le[1]||(A=[Le[0],Le[1]],!T(F.poly,k,A[0][1],A[1][1])))return null;{const I=Math.min(A[0][0],A[1][0])-.5,q=A[0][1]-Md,J=A[1][1]+Md;for(let K=1;K<N.length;K++)if(W3(N[K-1],N[K],I,q,J))return null}return{cases:P,cote:n,entree:L[x],contour:aI(N,r),bouche:A,xEntree:k,fixes:B,grille:null,creusage:{suite:Vt.suite,porte:Vt.porte}}}function sI(e,t,n,o,r,s){const i=n,a=bk(n);if(a<r+2)return null;const c=yk(n,o),u=Math.min(t*Bi.hauteur/2,e*Bi.largeur/2),f=Math.max(2,Math.floor(u/i-Bi.coeur)),d=$=>(Bi.coeur+$-1)*i,h=[1,Bi.premier];for(let $=2;$<=f;$++){const G=h[$-1],N=2*Math.PI*(d($)+i/2)/G,Y=2*d($)*Math.sin(Math.PI/(2*G));h.push(N>Bi.dedouble*i&&Y>=c?G*2:G)}const p=[0];for(let $=1;$<=f;$++)p.push(p[$-1]+h[$-1]);const m=h[f],g=($,G)=>{const N=h[$];return p[$]+(G%N+N)%N},y=$=>m/h[$],x=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=$=>w+($%m+m)%m*b,k=($,G)=>{const N=A(G);return[x+$*Math.cos(N),M+$*Math.sin(N)]},E=($,G)=>[x+$*Math.cos(G),M+$*Math.sin(G)],L=($,G,N)=>{const Y=Math.max(2,Math.ceil((N-G)*b*$/4)),W=A(G),oe=[k($,G)];for(let le=1;le<Y;le++)oe.push(E($,W+(N-G)*b*le/Y));return oe.push(k($,N)),oe},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),B=E(P,Math.PI+S),R=()=>{const $=Math.max(1,Math.ceil((b/2-S)*P/4)),G=A(0),N=A(1),Y=[k(P,0)];for(let W=1;W<$;W++)Y.push(E(P,G+(Math.PI-S-G)*W/$));Y.push(T,B);for(let W=1;W<$;W++)Y.push(E(P,Math.PI+S+(N-Math.PI-S)*W/$));return Y.push(k(P,1)),Y},F=[];{const $=d(1),G=y(1),N=Array.from({length:Bi.premier},(Y,W)=>L($,W*G,(W+1)*G));F.push({x,y:M,poly:N.map(Y=>Y[0]),nb:N.map((Y,W)=>g(1,W)),arcs:N,fin:N.flatMap(Y=>Y.slice(0,-1))})}for(let $=1;$<=f;$++){const G=h[$],N=y($),Y=d($),W=d($+1);for(let oe=0;oe<G;oe++){const le=oe*N,Le=le+N,I=[],q=[],J=[];if($===f){const qe=$===f&&oe===0?R():L(W,le,Le);I.push(qe[0]),q.push(-1),J.push(qe)}else{const qe=h[$+1]/G,vt=y($+1);for(let de=0;de<qe;de++){const It=L(W,le+de*vt,le+(de+1)*vt);I.push(It[0]),q.push(g($+1,oe*qe+de)),J.push(It)}}I.push(k(W,Le)),q.push(g($,oe+1)),J.push(null),I.push(k(Y,Le)),q.push($===1?0:g($-1,Math.floor(oe*h[$-1]/G))),J.push(L(Y,le,Le).reverse()),I.push(k(Y,le)),q.push(g($,oe-1)),J.push(null);const K=[];I.forEach((qe,vt)=>{const de=J[vt];de?K.push(...de.slice(0,-1)):K.push(qe)});const re=A(le)+N*b/2,[be,Ce]=E((Y+W)/2,re);F.push({x:be,y:Ce,poly:I,nb:q,arcs:J,fin:K})}}const _=[];for(let $=0;$<m;$++){const G=F[g(f,$)].arcs?.[0];_.push({base:G,graine:s(),chute:s(),rebours:!1})}return{cases:F,cote:n,entree:g(f,0),contour:_,bouche:[B,T],xEntree:Math.max(B[0],T[0])+a+1,fixes:[],grille:null}}function iI(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=Rf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function aI(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function cI(){const e=V$();if(e)return e;const t=l.width,n=l.height,o=He.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-je,xD:t+je}}let Xh=0;const xg=(e,t,n)=>e+(t-e)*n,lI=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},bt=(e,t)=>e+Math.random()*(t-e),he=(e,t)=>e.pts[t],fl=e=>e.cote==="bleue"?-1:1;function uI(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function fI(e){let t=dl(e);const n=yx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=bx(t,n),o++;return Math.max(1,o)}function px(e){if(e.cote==="bleue")return e.bord0+l.dlXG+je;const t=l.dlLab,n=l.width+je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Ca(e,t,n){if(t<e.arc){const o=-Math.PI/2+fl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Lc(e,t,n){const o=he(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function dI(e,t){return lI(e.necrose,e.cede,t)}function xk(e,t,n){return t>=Ae.jonction||n>=e.cede?0:dI(e,n)*(1-t/Ae.jonction*.6)}function hI(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ae.points,c=l.dlFilD,u=Math.round((o<0?Ae.cedeBleue:Ae.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ae.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Ca(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(bt(Ae.boutMin,Ae.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(he(f,g-1).coupe=0),p=g-1}}return f}function pI(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=fI(e),l.dlRetrait={bleue:!1,rouge:!1},Xh=l.dlS,te())return;const t=cI();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(hI(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function mI(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Tp(e){l.dlGrains.length<Ae.grains&&l.dlGrains.push(e)}function H3(e,t,n){Tp({k:"fibre",cote:e.cote,x:t-fl(e),y:n,vx:-fl(e)*bt(15,65)/60,vy:bt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function vk(e,t,n,o,r){const s=Math.round(bt(30,42));Tp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:bt(.6,1.3)})}function vg(e,t,n,o){Tp({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(o?-30:-18,o?30:18)/60,vy:(bt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:bt(.45,1)})}function gI(e,t,n,o){const r=Math.round(bt(Ae.poussiereTientMin,Ae.poussiereTientMax)),s=r+36;Tp({k:"cendre",cote:e.cote,x:t,y:n,vx:bt(-6,6)/60,vy:(bt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:bt(.5,1.1),tient:r,suit:o})}function Mg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)Mk(e,r,s,t);e.cote==="rouge"&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,t));const n=1/(60*Ae.sous),o=he(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=he(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?fl(e):-fl(e);s.px=s.x-a*Ae.fouet*i*n}}function Mk(e,t,n,o){if(he(e,t).chute===1/0){for(let r=t;r<=n;r++)he(e,r).chute=o;for(let r=t;r<n;r++)he(e,r).mort=o+bt(Ae.boutVieMin,Ae.boutVieMax);t-1===e.iM&&(he(e,e.iM).coupe=Math.min(he(e,e.iM).coupe,o))}}function yI(e,t,n){const o=l.height,r=l.dlS,s=px(e),i=t.xPente-If(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:xg(Ff(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:xg($f(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=he(e,h).s&&Mk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=he(e,e.iM).s,Mg(e,n))}function bI(e,t){for(let s=0;s<=e.fin;s++)he(e,s).chute=Math.min(he(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(bt(3,e.fin-3));he(e,i).coupe=Math.min(he(e,i).coupe,t+Math.round(bt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;he(e,s).mort=t+xg(Ae.defaitMin,Ae.defaitMax,z(i,0,1))*bt(.85,1)}}function xI(e,t){const n=l.dlS,o=l.dlXG,r=l.width+je,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-If(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Ff,$f]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function vI(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function MI(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Xh-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+je;for(let f=3;c&&f<=e.fin;f++){const d=he(e,f);if(d.x<u&&D0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of xI(t,c))for(let p=3;p<=e.fin;p++){const m=he(e,p),g=n[p];if(vI([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){he(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)he(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=he(e,f),h=he(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ae.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,x=d.y+(h.y-d.y)*g;p?gI(e,y+bt(-1.2,1.2),x+bt(-1.2,1.2),a):vg(e,y,x,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=he(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=bt(10,50)/60;vk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function wI(e,t,n){const o=e.pts.length-1,r=fl(e),s=1/(60*Ae.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ae.sous;f++){for(let d=0;d<=o;d++){if(Lc(e,d,t))continue;const h=he(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ae.bombe:-r*Ae.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,k]=h.ph;g+=Ae.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ae.tordY*Math.sin(9.1*u+k)}const x=p?Ae.amortiChute:Ae.amorti,M=(h.x-h.px)*x,b=(h.y-h.py)*x;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Ae.g+y)*i}for(let d=0;d<Ae.iterations;d++){if(a){const h=he(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=he(e,h);if(p.coupe<=t)continue;const m=he(e,h+1),g=c*(1+.9*xk(e,h,t)),y=m.x-p.x,x=m.y-p.y,M=Math.hypot(y,x)||1e-6,b=(M-g)/M*Ae.raideur;h===0&&a?(m.x-=y*b,m.y-=x*b):(p.x+=y*b/2,p.y+=x*b/2,m.x-=y*b/2,m.y-=x*b/2)}for(let h=1;h<=o;h++){const p=he(e,h);Lc(e,h,t)?[p.x,p.y]=Ca(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Lc(e,f,t)||he(e,f-1).coupe<=t||he(e,f).coupe<=t)continue;const d=he(e,f-1),h=he(e,f),p=he(e,f+1),m=((d.x+p.x)/2-h.x)*Ae.lisse,g=((d.y+p.y)/2-h.y)*Ae.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=he(e,f);Lc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=he(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function AI(e,t,n){const o=px(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*uI(t/Math.max(1,Ae.decolle*l.dlFilD)),e.sHaut>=e.long&&Mg(e,t)):n?yI(e,n,t):Mg(e,t),e.lache<0)){const[s,i]=Ca(e,e.sHaut,o);if(e.sHaut>0&&H3(e,s,i),e.sBas<e.long){const[a,c]=Ca(e,e.sBas,o);H3(e,a,c)}}t>=e.cede&&he(e,0).chute===1/0&&bI(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(wI(e,t,o),e.cote==="rouge"&&n&&MI(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=he(e,Math.floor(Math.random()*Ae.jonction));vk(e,s.x,s.y,bt(-18,18)/60,bt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=he(e,s);if(t<i.chute||i.coupe<=t)continue;const a=he(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&vg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)vg(e,c,u,!0)}}function kI(e,t){for(let n=0;n<e.pts.length-1;n++){const o=he(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function CI(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)AI(r,e,t);l.dlFils=l.dlFils.filter(r=>!kI(r,e));const n=l.dlS-Xh;Xh=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Dp=6,wk=Math.PI/6,Y3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Yd(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function X3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function K3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Ak(e,t,n,o,r){const s=X3(e,t,n),i=X3(e,t,o),a=K3(e,t,n),c=K3(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),x=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=x;b++){const w=b/x,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function mx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const LI=Math.PI/9;function Kh(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=mx(e[a-n],e[a],e[a+n]),s>LI))break}return r}function Z3(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=mx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Yd(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(Kh(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(Kh(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),x=Math.min(t,g,y);for(;f<e.length&&a[f]<m-x;)u.push(e[f++]);for(u.push(...Ak(e,a,m-x,m+x,e[h]));f<e.length&&a[f]<=m+x;)f++});f<e.length;)u.push(e[f++]);return u}function e5(e,t,n=Dp){const o=Yd(e),r=Yd(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,Kh(a,c,-1,u),Kh(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=Yd(a),h=Ak(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,x)=>o[x]<s-f),g=t.filter((y,x)=>r[x]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const t5=()=>!1;function EI(e,t=Dp,n=!1,o=wk,r=t5,s=t5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!Y3(c,a))&&i.push(a)}if(n){for(;i.length>2&&Y3(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,x]=i[(p+1)%i.length],M=Math.hypot(y-m,x-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return Z3([d,...h,d],t,o,r,s)}return i.length<3?i:Z3(i,t,o,r,s)}const SI=.12,n5=.14;function o5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function kk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function PI(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function TI(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=PI(kk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-n5,Math.min(n5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*SI}}}const je=.75,zo=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function La(){return ee.boule+.75}function DI(e){return Math.max(0,(e-2*La()-1)/2)}function BI(e,t,n){let o=Math.max(5,Math.floor(t*ee.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ee.largeur,r*ee.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-ee.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+je,xPente:Math.min(u-n,Math.max(n,e*ee.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function r5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=Hu(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-ee.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ee.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const RI=["rectangle","grille","voronoi","rond"];function FI(e,t=Re){const n=RI.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*$I(e,t,n,o,r){if(o==="rond"){const i=sI(e,t,n,La(),Se,r);if(i)return{plan:r5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=rI(e,t,n,o,r,La(),Se);if(a)return{plan:r5(e,t,a),forme:a};yield}const s=BI(e,t,n);return{plan:s,forme:Y$(s)}}let Ck=null;function _re(e){Ck=e}function Ff(e,t,n){return n>=e.xBouche?null:Lk(e,n,t/2-e.demi,e.milieu-e.g)}function $f(e,t,n){return n>=e.xBouche?null:Lk(e,n,t/2+e.demi,e.milieu+e.g)}function If(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function Lk(e,t,n,o){const r=If(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Gc=e=>1<<e;function gx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function s5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of gx(e,s))e.ouvert[s]&Gc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ea(e,t){const n=e.cases[t];return[n.x,n.y]}function II(e,t){return gx(e,t).filter(([,n])=>e.ouvert[t]&Gc(n)).length}function qI(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),P=f[L],S=gx(e,P).filter(([R])=>!u[R]);if(!S.length){f.splice(L,1);continue}const[T,B]=S[Math.floor(t()*S.length)];c[P]=c[P]|Gc(B),c[T]=c[T]|Gc(s[T].nb.indexOf(P)),u[T]=1,f.push(T)}const d=s5({cases:s,ouvert:c},i),h=Array.from({length:a},(L,P)=>P).filter(L=>L!==i&&II({cases:s,ouvert:c},L)===1).sort((L,P)=>d[P]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=s5({cases:s,ouvert:c},p),g=bg(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,x,M,b]=Hu(g),w={x0:y,y0:x,x1:M,y1:b},A=yg(g,e.bouche);let k=e.cote;s.forEach((L,P)=>{L.poly.forEach((S,T)=>{if(!(c[P]&Gc(T)))return;const B=L.poly[(T+1)%L.poly.length];k=Math.min(k,Math.hypot(B[0]-S[0],B[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:DI(k),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:Gm(s.map(L=>Hu(L.fin??L.poly)),w,e.cote,0),seauxMurs:Gm([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=NI(E,e.fixes,t),E.joints=_I(E.murs,g),e.grille||(E.contour=UI(e.contour,E.joints),E.enroule=yg(bg(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=Gm(E.murs.map(L=>Hu(L.base)),w,e.cote,2*La()+E.ploie),E}function _I(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=Rf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function OI(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function Ek(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function UI(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function NI(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ea(e,e.entree),[d,h]=Ea(e,e.sortie),p=[],m=(g,y,x)=>{const[M,b]=x[0],[w,A]=x[x.length-1],E=Math.hypot(M-u,b-f)<=Math.hypot(w-u,A-f)?x:[...x].reverse(),[L,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((x,M)=>{if(x<=y||r[y]&Gc(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,x,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,x]}of t)m(y,x,[...g]);return p}function Sa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,x=(a+u)/2,M=Math.sin(.018*y+.011*x+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*b+.2*T)},A=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=w(S);A.push([i+f*S+p*T,a+d*S+m*T])}return A}const k=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[B,R]=e[P];k.push(k[P-1]+Math.hypot(B-S,R-T))}const E=k[k.length-1];let L=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;L<e.length-1&&k[L]<T;)L++;const[B,R]=e[L-1],[F,_]=e[L],$=Math.hypot(F-B,_-R)||1,G=P===s?1:(T-k[L-1])/$,N=w(S);A.push([B+(F-B)*G-(_-R)/$*N,R+(_-R)*G+(F-B)/$*N])}return A}function qf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-ee.mouDebut)/(1-ee.mouDebut),0,1),1.2)}function Sk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const x=Math.hypot(i,a)||1;g=-a/x,y=i/x}return e.x=f+g*t,e.y=d+y*t,[g,y]}function i5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=Sk(e,t,s,i,a,c);u&&o(u)}}function Pk(e){return Math.ceil(Pp(e)/4)}function QI(e,t,n,o,r){const s=La(),i=e.ploie,a=gk(e.seauxMurs,t.x,t.y);for(const c of e.contour)i5(t,s,Sa(c.base,c.graine,n,o,i,Pk(c.base)),r);for(const c of a){const u=e.murs[c];i5(t,s,Sa(u.base,u.graine,n,o,i),r)}jI(e,t,s)}function jI(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Rf(h,p,m,g,t.x,t.y),x=Math.hypot(t.x-y[0],t.y-y[1]);if(x<i){i=x,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=D0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function GI(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ee.elan)*(1-ee.frottement),i.vy=(i.vy+o*ee.elan)*(1-ee.frottement);const a=Math.hypot(i.vx,i.vy);a>ee.vMax&&(i.vx*=ee.vMax/a,i.vy*=ee.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,QI(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+ee.rebond)*d*u,i.vy-=(1+ee.rebond)*d*f)});return i}function aa(e){return e.cote*.42}function zI(e,t,n){const[o,r]=Ea(e,e.sortie);return Math.hypot(t-o,n-r)<aa(e)}function Zh(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Sa(u.base,u.graine,t,n,o,Pk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(Ek(e,g[0],g[1])||mx(p[p.length-2],g,m[1])<=wk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=e5(s[f],s[u]);continue}const[y,x]=e5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(x,h.rebours)}return s}function Tk(e,t,n){return bg(Zh(e,t,n),e.contour.map(o=>o.rebours))}function Dk(e,t,n){const o=ee.sortie,r=aa(e);if(n<o.effaceFin){const[a,c]=Ea(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*zo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Bp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return VI(h)}function VI(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function JI(e,t,n){return t+n>=e.xGoulot}function WI(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return zo(Math.min(1,e/ee.paniqueMonte))}return 0}function HI(e){return e.xEntree-La()+.5}function Bk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Ff(e,t,f+m),y=$f(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function yx(e,t){const n=e/(ee.arriveeMax-ee.freinage/2);return Math.max(.5,t,n)}function bx(e,t){const n=Math.max(.5,t),o=n*ee.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function _f(e){const t=1-l.dlS/dl(e);return z((t-.45)/.5,0,1)}function Rk(e,t){return zo((e-.1-.6*t)/.3)}function YI(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,un=null,Ga(),Cp()}let un=null;function XI(){const e=l.width,t=l.height;if(un&&(un.W!==e||un.H!==t)&&(un=null),!un){const n=Eh("formeDedale"),o=Ck??FI(l.dlForme,n),r=Eh("dedale");un={W:e,H:t,forme:o,rng:r,essais:$I(e,t,Fk(ee.cases),o,r),trace:null}}if(!un.trace){const n=un.essais.next();return n.done&&(un.trace=n.value),!1}return!0}function Fk(e){return e[Math.min(l.dlCompte,e.length-1)]}function KI(){const e=XI(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<ee.blanc||!e||!un?.trace)return;const{plan:o,forme:r}=un.trace;l.dlForme=un.forme,l.dlPlan=o,l.dlLab=qI(r,un.rng),un=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=dl(o),l.dlXG=-je,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Fk(ee.chrono)*60),l.dlChrono=l.dlChronoMax,pI(o)}function dl(e){return l.width+je-e.xPente+If(e)+10}function Of(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,mI(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,Af(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=c6,l.invulnTimer=90)}function ZI(e){(l.dlBoule>0||eq(l.dlS,yx(dl(e),l.currentSpeed))<=ee.mue+ee.roulade||JI(e,l.birdX-l.dlS,Se))&&$k()}function eq(e,t){let n=0;for(;e>0&&n<1e4;)e=bx(e,t),n++;return n}function $k(){const e=l.dlBoule+1/ee.mue;l.dlBoule=e>1-1e-9?1:e}function tq(){return Se+(La()-Se)*l.dlBoule}function nq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Ff(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:$f(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function oq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ee.elan)*(1-ee.frottement),c.vy=(c.vy+i*ee.elan)*(1-ee.frottement);const u=Math.hypot(c.vx,c.vy);u>ee.vMax&&(c.vx*=ee.vMax/u,c.vy*=ee.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ee.rebond)*p*d,c.vy-=(1+ee.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[x,M,b,w]of nq(e,t,n,o,c.x,a)){const A=Sk(c,a,x,M,b,w);A&&f(A)}const[h,p]=Bk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function rq(e,t,n,o){const r=l.birdX,s=l.birdY;ZI(e);const i=tq();if(l.dlBoule>0){const a=o>1?1/o:1,c=oq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Bp(l.dlRot,c.x-r,c.y-s,ee.boule);return}if(o>.001){const a=Ks*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=Bk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function sq(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!jb(l)&&(l.dlTimer--,l.dlTimer<=0&&YI());return}if(l.dlPeurT++,l.dlPhase==="calme"){KI();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Of(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=bx(l.dlS,yx(dl(o),l.currentSpeed));const i=1-l.dlS/dl(o);l.dlXG=-je+(HI(o)+je)*i,rq(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/ee.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){$k(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=GI(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,qf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Bp(l.dlRot,u.x-a,u.y-c,ee.boule),zI(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*ee.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ea(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-zo((s/ee.porte-.05)/.4),s>=ee.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,lq(r));return}if(l.dlPhase==="teleporte"){uq(r,s);return}iq(s)}function iq(e){const t=tr;if(e===t.detache&&(ex()||(l.lives--,l.lives>0&&l.coups++),cR(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){xx(e),e>=t.finPartie&&(l.lives=0,ns(),Of(!1),Si.onDeath());return}e>=t.detache&&!te()&&l.porteur?aq(e):cq(e)}function aq(e){const t=tr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)d8(n,o,r);if(e<t.accroche){xx(e);return}const[s,i]=rR(n,o,r);e>t.accroche&&(l.dlRot=Bp(l.dlRot,s-l.birdX,i-l.birdY,ee.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+ee.boule*3?0:1,e>=Ns.mue&&(l.dlBoule=Math.max(0,1-(e-Ns.mue)/t.formation)),e>=Ns.mueFin&&(l.lookX=0,l.lookY=-1),e>=Ns.vol&&Of(!0)}function cq(e){const t=tr.repli;if(e<t.remonte){xx(e);return}l.dlEchelle=1,yp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Of(!0)}function xx(e){e<=ee.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+ee.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function lq(e){const t=qf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...Zh(e,t,n).map((r,s)=>o5(r,e.contour[s].chute)),...e.murs.map(r=>o5(Sa(r.base,r.graine,t,n,o,10),r.graine))]}function uq(e,t){const n=ee.sortie,o=Dk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+je+.5}:null;for(const a of l.dlDebris)TI(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=aa(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Bp(l.dlRot,c-l.birdX,0,ee.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Of(!0)}const Rp=-1,Ik=-2,a5=new WeakMap;function pi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function fq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const wd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function dq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=Rf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function hq(e,t){const n=t[0],o=t[t.length-1],r=fq(t);for(const a of gk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(wd(u,n)&&wd(f,o)||wd(u,o)&&wd(f,n))return a}let s=Ik,i=.05;return e.contour.forEach((a,c)=>{const u=dq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function pq(e,t){const n=Pp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function qk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=pi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function _k(e,t,n,o){const r=qk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Ok(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Uk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function c5(e,t,n){const o=pi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const mq=.7;function l5(e,t,n){const o=pi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>mq*Math.abs(i-r)}function Uf(e){const t=a5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Pp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let x=0;x<d;x++)h[x]=o[f]&1<<x?Rp:hq(e,pi(u,x));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([x,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=x*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=Hu(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,x=u.rebours?p-g:g-p;Math.abs(x)<=Math.abs(y)?y>0&&a.couches.push(d):x>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=_k(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:pq(pi(u,h[1].k),1.5),yc:h[1].y})}),a5.set(e,a),a}function Nf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-ee.effondre):0}function u5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return _f(e)>0;case"jeu":case"porte":return!0;case"effondre":return Nf()===0;default:return!1}}function Fp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return zo(_f(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-zo(Nf()/(mn.retombee*60));default:return 0}}function gq(){const e=l.dlLab,t=Fp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Uf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||D0(u,f-n,d)||D0(u,f-n,d-h))}}const Ad=0,wg=1,ku=2,zc=3,Xo=mn.gouttes*2,yq=169,f5=1.2,bq=.035;function Nk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Qk=(()=>{const e=Nk(53);return Array.from({length:Xo},()=>({l:4+e()*5,v:e()}))})();function xq(){return{lab:null,alea:Nk(4321),x:new Float32Array(Xo),y:new Float32Array(Xo),al:new Float32Array(Xo),mode:new Uint8Array(Xo).fill(zc),dir:new Int8Array(Xo),cible:new Float32Array(Xo),ici:new Int16Array(Xo),bord:new Int16Array(Xo)}}function jk(e){return Math.min(Xo,Math.round(mn.gouttes*e.cases.length/yq))}function Gk(e,t,n,o){return Sa(e.base,e.graine,t,n,o,e.n)}function zk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Gk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,x=Math.min(g-1,Math.floor(y)),M=h[x][1],b=h[x+1][1];return M+(b-M)*(y-x)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,x]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=x+(b-x)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:Ok(h,t)}function Vk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(c5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Rp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return c5(f,p,d)?{i:u,k:p,passe:!0}:null}function vq(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(l5(e.cases[n],o,g))return null;let y={i:n,k:o},x=0;for(let M=0;M<s;M++){const b=Vk(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(l5(w,b.k,g))return null;b.passe&&x++;const A=t.bords[b.i]?.[b.k];if(A===Rp)return{d:x,ligne:pi(w,b.k)};if(A===Ik)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=Mq(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const d5=1.5;function Mq(e,t){const[n,o]=Uk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-d5){a=d;continue}a=f===h?u:u+(d-u)*(i-d5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function h5(e){e.lab=null,e.mode.fill(zc),e.al.fill(0)}function wq(e){const t=l.dlLab;if(!t){e.lab&&h5(e);return}e.lab!==t&&(h5(e),e.lab=t);const n=Fp(),o=Nf()>0,r=Uf(t),{cases:s}=t,i=jk(t),a=qf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>zk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+Qk[p].v*.8)*mn.chute;if(m===zc){if(n<=0||o||e.alea()>bq)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),k=b+A+e.alea()*(w-2*A),E=qk(s[M],k)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=k,e.y[p]=(L>=0?h(L,k,E.y):E.y)+2,e.mode[p]=Ad,e.al[p]=0;continue}const x=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?zc:Ad;continue}if(m===Ad){const M=e.x[p];let b=e.y[p]+y;const w=_k(s[x],M,e.y[p],f)?.[1];if(!w)e.mode[p]=ku;else{const A=r.bords[x]?.[w.k];if(A>=0){const k=h(A,M,w.y)-f5;if(b>=k){b=k;const E=vq(t,r,x,w.k,e.alea);E?(e.mode[p]=wg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=ku}}else b>=w.y&&(A===Rp?e.ici[p]=s[x].nb[w.k]:e.mode[p]=ku)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===wg){const M=e.dir[p],b=e.x[p]+M*mn.glisse;let w=x,A=e.bord[p],k=!1;for(let E=0;E<32;E++){const[L,P]=Uk(pi(s[w],A));if(M<0?b>=L:b<P)break;const S=Vk(t,r,w,A,M);if(!S){k=!0;break}w=S.i,A=S.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,k)e.mode[p]=ku;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,Ok(pi(s[w],A),b))-f5);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=Ad)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=zc)}}}function Aq(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?_f(e):1,s:t?l.dlS:0,tau:Nf(),mol:qf(),q:l.dlJeuT,reduit:te()}}const p5=14;function kq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Pp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function Cq(e,t){const n=Uf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Rk(t.f,a.rang);d>.001&&i.push(kq(a.base,d));continue}const c=Gk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=p5*(1-Math.exp(-u/p5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Jk=5;function Lq(e,t,n,o){const r=Uf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:zk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+mn.respire*.35*Math.sin(n*.021+i*1.7),p=mn.brumeHaut*e.cote*h*(1-o/Jk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function Eq(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Tk(e,t.mol,t.q)]}const bn=16,zm=8,Vm=4;let Pr=null;function Sq(e,t){if(!Pr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Pr={c:n,x:o}}return(Pr.c.width!==e||Pr.c.height!==t)&&(Pr.c.width=e,Pr.c.height=t),Pr.x}function cu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function Pq(e,t){const n=l.dlLab,o=l.dlPlan,r=Fp();if(!n||!o||r<=.001)return;const s=Uf(n),i=Aq(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Tk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const R of y?[y]:Eq(n,i))cu(e,[R],m,g),e.fill();e.globalAlpha=1;const x=c>0?zo(c/(mn.retombee*60)):0,M=u?1:1+(mn.resserre-1)*(1-r),b=mn.portee*n.cote*(a?M:1)*(1+1.2*x),w=a?.35+.65*r:1-x,A=2/mn.flou,k=Math.ceil((h+2*bn)*A),E=Math.ceil((p+2*bn)*A),L=Sq(k,E);if(!L||!Pr)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,k,E),L.setTransform(A,0,0,A,(bn-f)*A,(bn-d)*A);const P=s.droit||c>0?null:y??n.tour;P&&(L.save(),cu(L,[P]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:S,debout:T}=Cq(n,i);for(let R=0;R<zm;R++){const F=(R+1)*b/zm;L.globalAlpha=.04+.42*(1-R/zm),L.lineWidth=F,cu(L,S,0,F/2),L.stroke()}for(let R=0;R<Vm;R++){const F=(R+1)*b*.5/Vm;L.globalAlpha=(.06+.5*(1-R/Vm))*mn.debout,L.lineWidth=F,cu(L,T,-F/2,0),L.stroke()}for(let R=0;R<Jk;R++)L.globalAlpha=mn.brume*.24*(a?r:1),cu(L,Lq(n,i,t.image,R)),L.fill();P&&L.restore();const B=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((R,F)=>B.addColorStop(F/Math.max(1,t.teintes.length-1),R)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=B,L.fillRect(f-bn,d-bn,h+2*bn,p+2*bn),e.globalAlpha=w,e.drawImage(Pr.c,0,0,(h+2*bn)*A,(p+2*bn)*A,m+f-bn+i.s,g+d-bn,h+2*bn,p+2*bn),e.globalAlpha=1}function Tq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Nf()>0?1:Fp();if(a<=0)return;const c=jk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===zc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,x=Qk[p].l;e.moveTo(g,y),t.mode[p]===wg?e.lineTo(g-t.dir[p]*x*.8,y):t.mode[p]===ku?e.lineTo(g+.5,y):e.lineTo(g,y-x),h=!1}h||(e.strokeStyle=r(mn.encreGouttes*a*d/f),e.stroke())}}const Jm=2026,Dq=7e3,Bq=2200,kd=1500,m5=10,Vc=.4,Rq=2,Fq=8e6;function $q(e,t,n){return n*Vc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function Iq(e,t,n){const o=e*2*t*(1+2*Vc),r=Math.min(Rq,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(Fq/o)):r}function*qq(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Vc),i=Iq(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=zr(Jm),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=tt.fond,c.fillRect(0,0,r,s);const d=(x,M,b,w,A)=>{for(const k of[0,-s,s])if(!(k&&(M+k+b<=0||M+k-b>=s)))for(const E of[-r,0,r]){const L=c.createRadialGradient(x+E,M+k,0,x+E,M+k,b);L.addColorStop(0,`rgba(${w},${A})`),L.addColorStop(1,`rgba(${w},0)`),c.fillStyle=L,c.fillRect(x+E-b,M+k-b,2*b,2*b)}},h=x=>$q(x,r,n);for(let x=0;x<6;x++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?tt.nebuleuses[0]:tt.nebuleuses[1],.12);yield;for(let x=0;x<90;x++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?tt.lueurs[0]:tt.lueurs[1],.07),x%m5===m5-1&&(yield)}for(let x=0;x<Dq;x++){const M=u()*r,b=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?tt.etoiles[0]:tt.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,b,u()<.94?.8:1.5,u()<.94?.8:1.5),x%kd===kd-1&&(yield)}for(let x=0;x<40;x++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,tt.poussiere,.5)}yield;for(let x=0;x<Bq;x++){c.fillStyle=`rgba(${tt.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),x%kd===kd-1&&(yield)}const p=r*.3,m=n*Vc+n*.22,g=n*.07;_q(c,r,s,{x:p,y:m,r:g},zr(Jm+1)),yield,Oq(c,p,m,g,i,zr(Jm+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Vc,densite:i}:null}function _q(e,t,n,o,r){const s=tt.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?tt.etoiles[0]:tt.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,x]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-x*h,m+y*h,c+x*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-x*h),e.lineTo(m+y*h,c+x*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function Oq(e,t,n,o,r,s){const i=tt.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=tt.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=tt.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[w,A,k]of i.mers){const E=h.createRadialGradient(w*o,A*o,0,w*o,A*o,k*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((w-k)*o,(A-k)*o,2*k*o,2*k*o)}for(let w=0;w<i.crateres;w++){const A=s()*a,k=Math.sqrt(s())*.9,E=Math.cos(A)*k*o,L=Math.sin(A)*k*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,L,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,L,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,L,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=w=>{const A=e.globalAlpha;e.globalAlpha=A*w,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=A};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const x=document.createElement("canvas");x.width=f,x.height=f;const M=x.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const b=10;M.fillStyle="#000",M.globalAlpha=1/b;for(let w=0;w<b;w++){const A=i.terminateur+i.flou*(w/(b-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),A>=0?M.ellipse(0,0,Math.max(.001,A*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-A*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(x,0,0),y(1)}const Tr=tt.filantes;function Uq(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Tr.periode),r=Math.max(0,Tr.periode-Tr.duree),s=o*Tr.periode+Be(8,o,0,0)*r,i=(e-s)/Tr.duree;if(i<0||i>1)return null;const a=Be(8,o,1,0)<.5?-1:1,c=.25+Be(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Tr.course*t,h=a>0?t*(.08+Be(8,o,3,0)*.55):t*(.37+Be(8,o,3,0)*.55),p=n*(.06+Be(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,x=Tr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*x,qy:y-f*x,eclat:Math.sin(Math.PI*i)}}function Nq(e,t,n,o,r,s){const i=Uq(t,r,s);if(!i||i.eclat<=.01)return;const a=tt.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Tr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Tr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Ag=375,Qq=(e,t,n)=>e+(t-e)*n,jq=(e,t)=>(e%t+t)%t,e1=4;function Wk(){return{debut:Ge,fin:ur()}}const Gq=Array.from({length:e1},Wk);function vx(e){return Gq[e]??Wk()}function zq(e,t){const{debut:n,fin:o}=vx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function Vq(e,t){return t>=vx(e).fin}function Hk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function Jq(e,t,n,o,r){return r.vit[e]*(n.d0+Hk(o,t))/n.s0}function Wq(e,t,n){const o=e.cretes[t],r=jq(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return Qq(o[s],o[s+1],r-s)}function Hq(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function zl(e){const t=e.y+e.h*j.horizon,n=e.y+e.h*j.bas,o=j.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-j.boule),zb:o}}function Wm(e,t){const n=(t-e.za)/j.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Yq(e,t){const n=j.longueur,o=Math.floor((e+j.proche)/n-1)+1,r=Math.ceil((e+j.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+j.profondeur,d=F6({avance:e}),h=Q2(u,d),p=Rh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-j.entree,y=b=>Io.courbe*(Q2(u,g(b))-h),x=b=>Io.courbe*(Rh(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-x(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+x(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-x(b)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(j.proche,f),h=Math.min(j.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/j.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function Yk(e,t){const n=F6(e),o=-(Q2(e.table,n)/(Math.PI/2)*t.w*Io.glisse),r=Rh(e.table,n)/(Math.PI/4)*t.h*Io.leve*Io.glisse,s=Vc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function $p(e){return e.sortie<0?0:Math.min(1,e.sortie*O/ye.blanc)}function Xk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*O:0,r=$D(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*j.boule/t.zb}}function Xq(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*O):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ft=(e,t)=>`rgba(${e.join(",")},${t})`,g5=4,y5=.03,lu=3,Kq=.012,Cu=(e,t)=>(e%t+t)%t,os=10.5,Mx=1.6,Kk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],wx=Kk(V),ji=Kk(Ne),Zq=wx.map((e,t)=>Math.round(e+(ji[t]-e)*.42)),e_=wx.map((e,t)=>Math.round(e+(ji[t]-e)*.21));function Zk(e,t,n,o,r){const s=te(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Kt.ecrase,1+Kt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,ft(Zq,.85*Kt.volume)),u.addColorStop(.45,ft(e_,.5*Kt.volume)),u.addColorStop(1,ft(wx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const x=y?aD(r.balle,r.w,O*Kt.flou*y):r.balle,M=Kt.couture.force*(y?.4:1)/(f>1?1.25:1);lD(x,o).forEach((b,w)=>{if(b.length){e.lineWidth=Kt.couture.large*o*[.55,.8,1][w],e.strokeStyle=ft(ji,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,ft(j.sombre,0)),u.addColorStop(1,ft(j.sombre,.85*Kt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,ft(j.lumiere,.55*Kt.verre)),u.addColorStop(1,ft(j.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,ft(ji,.35*Kt.reflet)),u.addColorStop(1,ft(ji,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,ft(ji,.9*Kt.reflet)),u.addColorStop(1,ft(ji,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Mx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function t_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=M6(e.roulis),s=R6(e)%1*j.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Kt.cahots*t*Math.sin(Math.PI*i),c=Kt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function n_(e,t,n){return new DOMMatrix().translateSelf(t.x+Cu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function o_(e,t,n,o=Ne){const r=$p(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function kg(e,t,n,o){const r=zl(n),{cx:s,cy:i,f:a}=r,c=j.cases,u=j.longueur,f=Math.PI*2/c,d=o?.rogne??n,h=j.paroi,p=h.lignes;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const m=(w,A,k,E=1)=>s+a*(E*Math.cos(w)+k)/A,g=(w,A,k,E=1)=>i-a*(E*Math.sin(w)+k)/A,y=[];for(const w of Yq(t.avance,t)){const{k:A,z0:k,z1:E,fondu:L}=w;if(o&&a/E>o.rayonMax)continue;const[P,S]=Wm(w,k),[T,B]=Wm(w,E),R=ra(t,A),F=ra(t,A-1),_=I=>!!R&&R.trous[Cu(I,c)]===1,$=I=>!!F&&F.trous[Cu(I,c)]===1,G=I=>{const q=I*f+t.tour,J=q+f;e.moveTo(m(q,k,P),g(q,k,S)),e.lineTo(m(J,k,P),g(J,k,S)),e.lineTo(m(J,E,T),g(J,E,B)),e.lineTo(m(q,E,T),g(q,E,B)),e.closePath()};e.beginPath();for(let I=0;I<c;I++)_(I)||G(I);e.fillStyle=ft(j.verre,j.voile*h.voile*L),e.fill();const N=Math.pow(Math.max(0,1-k/j.loin),p.fuite)*L;if(N>.01){const I=J=>{e.beginPath();for(let K=0;K<p.n;K++){const re=t.tour+(K+.5)*Math.PI*2/p.n+J;_(Math.floor(Cu(re-t.tour,Math.PI*2)/f))||(e.moveTo(m(re,k,P),g(re,k,S)),e.lineTo(m(re,E,T),g(re,E,B)))}},q=Math.max(p.fine,Math.min(p.epaisse,p.largeur/k));I(0),e.lineWidth=q,e.strokeStyle=ft(j.clair,p.force*N),e.stroke(),I(p.filet.ecart),e.lineWidth=Math.max(p.fine*.7,q*p.filet.largeur),e.strokeStyle=ft(j.clair,p.filet.force*N),e.stroke()}const Y=A*u-t.avance,W=(k+E)/2;if(R?.givre&&Y>j.proche&&W<j.givre){const I=Math.min(1,(j.givre-W)/2)*L,q=1/Y,J=1/(Y+u),K=(w.xb-w.xa)/u,re=(w.yb-w.ya)/u,be=w.xa-K*w.za,Ce=w.ya-re*w.za,qe=(we,xs)=>s+a*K+a*(Math.cos(we*f+t.tour)+be)*(q+(J-q)*xs),vt=(we,xs)=>i-a*re-a*(Math.sin(we*f+t.tour)+Ce)*(q+(J-q)*xs),{pointes:de,cristaux:It}=R.givre;e.beginPath();for(let we=0;we+5<de.length;we+=6)e.moveTo(qe(de[we],de[we+1]),vt(de[we],de[we+1])),e.lineTo(qe(de[we+2],de[we+3]),vt(de[we+2],de[we+3])),e.lineTo(qe(de[we+4],de[we+5]),vt(de[we+4],de[we+5])),e.closePath();e.fillStyle=ft(j.pointe,.18*I),e.fill(),e.lineWidth=.8,e.strokeStyle=ft(j.pointeTrait,.6*I),e.stroke(),e.beginPath();for(let we=0;we+3<It.length;we+=4)e.moveTo(qe(It[we],It[we+1]),vt(It[we],It[we+1])),e.lineTo(qe(It[we+2],It[we+3]),vt(It[we+2],It[we+3]));if(e.strokeStyle=ft(j.cristal,.85*I),e.stroke(),W>.5){const[we,xs]=Wm(w,W);for(let Cr=0;Cr<c;Cr++)_(Cr)&&y.push([A,Cr,W,we,xs])}}const oe=Cu(A,h.joint)===0,le=I=>{e.beginPath();for(let q=0;q<c;q++){const J=q*f+t.tour;!I&&_(q)!==_(q-1)&&(e.moveTo(m(J,k,P),g(J,k,S)),e.lineTo(m(J,E,T),g(J,E,B))),(I?!(_(q)&&$(q)):_(q)!==$(q))&&(e.moveTo(m(J,k,P),g(J,k,S)),e.lineTo(m(J+f,k,P),g(J+f,k,S)))}},Le=Math.max(.3,Math.min(2.4,1.4/k));for(const I of oe?[!1,!0]:[!1]){const q=I?h.jointForce:1;le(I),e.lineWidth=(I?Le*.6:Le)+1.4,e.strokeStyle=ft(j.clair,j.lisere*q*L),e.stroke(),e.lineWidth=I?Le*.6:Le,e.strokeStyle=ft(j.sombre,.95*q*L),e.stroke()}}if(y.length&&!te()){const w=t.age*O,A=Array.from({length:g5*lu},()=>[]);let k=0,E=0;const L=(S,T,B,R)=>{const F=Math.max(j.proche,T);R.push(m(S,F,k,B),g(S,F,E,B))};for(const[S,T,B,R,F]of y){k=R,E=F;const _=(T+.5)*f+t.tour,$=Math.pow(Math.max(0,1-B/j.loin),1.2)*.45*j.brume;for(let G=0;G<j.filets;G++){const N=Rr(S,T,20,G),Y=Rr(S,T,21,G),W=Rr(S,T,22,G),oe=(w*.42+G/j.filets+W)%1,le=.42*Math.sin(Math.PI*oe)*$*Math.min(1,B/3);if(le<Kq)continue;const Le=Math.max(.8,Math.min(3.5,5/B))*(.6+Y),I=[];for(const K of[Math.max(0,oe-.05),oe])if(K<.72){const re=yt(K/.72);L(_+(N-.5)*f*5*(1-re),B+(Y*1.6-.3)*u*5*(1-re),.97,I)}else{const re=(K-.72)/.28;L(_+(W-.5)*f*.8*re,B+(W-.5)*u*re,1+re*.9,I)}if(Math.hypot(I[2]-I[0],I[3]-I[1])<1)continue;const q=Math.min(g5-1,Math.floor(le/y5)),J=Math.min(lu-1,Math.floor(Le/1.4));A[q*lu+J].push(...I)}}e.lineCap="round",e.strokeStyle=ft(j.brumeTeinte,1);const P=e.globalAlpha;A.forEach((S,T)=>{if(S.length){e.globalAlpha=P*(Math.floor(T/lu)+.5)*y5,e.lineWidth=(T%lu+.5)*1.4,e.beginPath();for(let B=0;B+3<S.length;B+=4)e.moveTo(S[B],S[B+1]),e.lineTo(S[B+2],S[B+3]);e.stroke()}}),e.globalAlpha=P,e.lineCap="butt"}const x=Xk(t,r),M=Xq(t,te()),b=e.globalAlpha;if(e.globalAlpha=b*M,M>0&&(o?.zephyr??!0)){const w=te(),A=t_(t,x.r,w||t.chute>=0||t.sortie>=0),k=x.x+A.x,E=x.y+A.y,L=()=>Zk(e,k,E,x.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:ID(t),contact:M6(t.roulis),lisere:t.eclair>0?fp:Ne});o?.balle?o.balle(e,k,E,x.r,L):L()}e.globalAlpha=b,e.restore()}const B0=Math.PI*2,eC=(e,t,n)=>Math.max(t,Math.min(n,e)),Cg=e=>{const t=eC(e,0,1);return t*t*(3-2*t)};function r_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function tC(e,t,n,o=!1){const r=zl(n);return vF(o?Math.min(e,j8):e,t,{x:r.cx,y:r.cy})}function s_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=zl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?Yk(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-yr)*O*j.derive,d=o?-1:Math.max(0,e.gcT-yr)*O;return{...a,couvre:!0,papier:c?$p(c):0,decal:{x:f+u.x,y:u.y},ciel:d}}case"retour":return a;default:{const c=Go(e.gcT),u=tC(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-Cg((u.r-.85*d)/(.25*d)))*J8(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Sf(t,i),couvre:f>=1||u.r>0&&r_(u,t),fondu:f,anneau:Math.min(1,rl.anneau*h*(1+r)),largeur:wt.point.contour*t.h/Z.ecranRef,fil:rl.fil*(1-Cg(c.entree/.6))}}}}function nC(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=rl.pluie;return Cg((e.gcT*O-t)/(n-t))}case"retour":return WF(Math.max(0,e.gcRetour)*O);default:return 1}}function Ax(e=l){return e.gcPhase!=="none"}const uu=3;function i_(e=l,t=null){const n=o=>Math.round(eC(o,0,1)*8)*uu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*uu]:Vq(e1-1,e.gcT)?[3*uu]:[];case"tube":case"choix":return[uu,n(e.gcTube?$p(e.gcTube):0)];case"retour":return[2*uu,n(ek(Math.max(0,e.gcRetour)*O))];default:return[]}}const oC=[1024,512,256,128,64];let dr=null,Lu=null,t1="",hl=[],Xd="",mc=null;function kx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(n_(e,{x:0,y:0},r)))}function*a_(e,t,n){const o=[];let r=null;for(const s of oC){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);kx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,B0),a.fill(),r=i,o.unshift(i),yield}rC(hl),hl=o}function rC(e){for(const t of e)t.width=0}function c_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==t1&&(t1=r,Xd="",mc=null,Lu=qq(e,t.w,t.h,o)),Lu){const a=Lu.next();a.done&&(dr=a.value,Lu=null);return}if(!dr||!n.sphere)return;const s=Sf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==Xd&&(Xd=i,mc=a_(dr,n.fond,s)),mc&&mc.next().done&&(mc=null)}function l_(){dr=null,Lu=null,t1="",rC(hl),hl=[],Xd="",mc=null}function u_(e,t,n,o,r=0){if(l.gcPhase==="none")return t1&&l_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=s_(l,s,i,te(),r);return a&&c_(e,s,a),a}function sC(e,t,n,o,r,s,i,a){dr?(kx(dr,n,o,t.fond,t.decal),e.fillStyle=dr.motif):e.fillStyle=tt.fond,e.fillRect(r,s,i,a)}function f_(e,t,n){e.fillStyle=tt.fond,e.fillRect(0,0,t,n)}function d_(e,t,n,o){if(t.papier<1){const r=t.sphere;sC(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&Nq(e,t.ciel,0,0,n,o)}iC(e,t,n,o)}function h_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=hl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=oC[0]&&!hl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,B0),dr&&!c?(kx(dr,s,t.echelle,t.fond,t.decal),e.fillStyle=dr.motif):e.fillStyle=tt.fond,e.fill()}if(t.anneau>.004&&p_(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+rl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,B0),e.lineWidth=rl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,sC(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function p_(e,t,n,o){const[r,s,i]=rl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,B0),e.arc(t.x,t.y,t.r,0,B0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}function iC(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=Ne,e.fillRect(0,0,n,o),e.globalAlpha=r}const b5=Math.PI*2,Kd=(e,t,n)=>Math.max(t,Math.min(n,e)),x5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],gc=(e,t=1)=>`rgba(${Math.round(Kd(e[0],0,255))},${Math.round(Kd(e[1],0,255))},${Math.round(Kd(e[2],0,255))},${t})`,en=4,Hm=3;function m_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=b5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+b5*ix(e,c,31,7))}),r*ge.monts.ondulation*o}function g_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-en;f<=t+en;f+=en){const d=f+o.dec;c.push(o.crete(d)+m_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-en,n+20),c.forEach((h,p)=>e.lineTo(-en+p*en,h+f)),d&&(e.lineTo(t+en,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ge.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<Hm;h++){const p=1-(h+1)/Hm;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(Hm-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ge.monts.perleLarg*s,d=ge.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=gc(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ge.monts.granulation>0&&(e.globalAlpha=ge.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function y_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=ek(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=gc(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=Gh(o,n),d=ge.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const k=[];for(let E=-en;E<=t+en;E+=en)k.push(f.y+qF(E,u)+A);return k},g=(A,k)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-en+L*en,E)),k)for(let E=k.length-1;E>=0;E--)e.lineTo(-en+E*en,k[E]);else e.lineTo(t+en,n+2),e.lineTo(-en,n+2);e.closePath()},y=x5(r,s,Kd(f.y/n,0,1)),x=x5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,gc(x,0)),b.addColorStop(1,gc(x,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=gc(x),g(M,w),e.fill(),e.fillStyle=gc(i),g(w,null),e.fill()}const v5=Math.PI*2,b_=(e,t,n)=>Math.max(t,Math.min(n,e)),tc=e=>{const t=b_(e,0,1);return t*t*(3-2*t)},Cd=Z.montee+Z.effondrement+Z.entree;function x_(e,t=!1){const n=ut(e)*O,o=Z.montee,r=Go(e).montee,s=bF(e),i=n>=0&&n<Cd,a=1-tc((n-ec.b)/Math.max(.05,Cd-ec.b)),c=tc((n-o)/Math.max(.1,ec.milieu-o)),u=(.25*tc((r-.3)/.7)+.75*c)*a,f=i?dt.noircit*(1-J8(e)):0,d=i?dt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,dt.ondule/3),p=Cd-dt.tourDuree,m=(n-p)/dt.tourDuree,g=m>0&&m<1&&dt.tours>0,y=Z.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:dt.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:dt.allonge*tc((n-(ec.milieu-y))/y)*(1-tc((n-ec.milieu)/Math.max(.1,Cd-ec.milieu))),angle:g?dt.tours*v5*tc(m):0,vit:g?dt.tours*v5*6*m*(1-m)/dt.tourDuree:0}}function v_(e,t,n,o,r=dt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function M_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function w_(){return{x:0,y:0,w:U.largeur,h:U.hauteur}}function A_(){return{x:U.origine.x,y:U.origine.y,w:l.width,h:l.height}}function Vl(e=l.gcT,t=te()){const n=U.origine,o=`${e}|${+t}|${U.largeur}|${U.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=fu.get(o);if(r)return r;const s=tC(e,w_(),A_(),t);return fu.size>=k_&&fu.delete(fu.keys().next().value),fu.set(o,s),s}const k_=8,fu=new Map;function pl(e=l.gcT,t=te()){const n=Vl(e,t);return{x:n.x-U.origine.x,y:n.y-U.origine.y,r:n.r}}const C_=2;function R0(){return{x:-U.origine.x,y:-U.origine.y,w:U.largeur,h:U.hauteur}}function aC(){const e=zl({x:0,y:0,w:l.width,h:l.height});return Sf(R0(),{x:e.cx,y:e.cy})}function Cx(e=te()){return{sphere:t=>pl(t,e),rFin:aC(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function L_(){const e=U.origine;return`${U.largeur}|${U.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const E_=Math.PI*2,nc=tt.fondRgb.join(","),S_=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Lx(e=l,t=te()){if(!S_(e))return null;const n=x_(e.gcT,t),o=P8(),r=Math.max(0,Math.min(1,(n.t-Z.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const n1={copie:0,pose:0,appels:0};function Ip(e,t,n){n1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),n1.appels++}const M5=new WeakMap;function cC(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=M5.get(t);n||(n=document.createElement("canvas"),M5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),n1.copie+=n.width*n.height,n):null}function lC(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const uC=()=>(U.hauteur||375)/Z.ecranRef;function fC(e,t,n,o,r,s,i){const a=uC();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=cC(e);if(!c)return;const u=c.height/n,f=U.hauteur||n,d=s.ondule*a,h=v_(f,o.y+r,d,s.t,d<dt.onduleFine?dt.bandes/2:dt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),lC(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const x=g*u,M=Math.min(c.height-x,(y-g)*u+1);M<=0||(e.drawImage(c,0,x,c.width,M,h[m],g,t,M/u),Ip(e.canvas,c.width,M))}e.restore()}const w5=new WeakMap;function dC(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=w5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},w5.set(s,i));const a=Math.max(1,Math.round(s.width*dt.traineReduite)),c=Math.max(1,Math.round(s.height*dt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),lC(u,o.x,o.y,-r.vit*.025,1+r.allonge/dt.echos),u.globalAlpha=.24*(1-1/(dt.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=dt.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),n1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Ip(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function A5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function P_(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=uC();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${nc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${nc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${nc},0)`),e.fillStyle=a,A5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${nc},${i})`),c.addColorStop(.6,`rgba(${nc},${.6*i})`),c.addColorStop(1,`rgba(${nc},0)`),e.fillStyle=c,A5(e,t,n,o,a)}}function T_(e,t,n,o,r){!o||!r||o.r<=0||(fC(e,t,n,o,0,r,!1),dC(e,t,n,o,r))}function D_(e,t,n){const o=Lx();if(!o||!P8().surLeVol)return;const r=Vl();if(r.r<=0)return;const s=U.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,fC(e,t,n,i,s.y,o,!0),dC(e,t,n,i,o),e.restore()}let Eu=!1;function B_(){return Eu}function R_(e=document.body){const t=Lx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-E_*dt.tours)<1e-4){Eu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Eu=!1);return}const o=Vl(),r=U.largeur,s=U.hauteur,i=M_(n,o.x,o.y,r,s);Eu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Eu=!0}let Lg=null,Zd=null;function k5(){Lg=null,Zd=null}const F_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $_(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Zd&&k5(),null;const s=l.gcDefile;Zd!==s&&(k5(),Zd=s);const i=l.gcT,a=n();Lg??={d0:t-Hk(s,i),s0:e/Ag};const c=Lg,u=e/Ag,f=Array.from({length:e1},(h,p)=>Jq(p,i,c,s,a)*u),d=i>=vx(e1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-F_(zq(p,i)):1)}}const I_="nom-juste",rs=1200,Pa=1e3,hC=Math.round(Oe.de*Wn),pC=Math.round(wt.duree*Wn)-hC,$s=[0,1,2].map(e=>wt.calme+e*(wt.onde.fin+wt.entre)-(e===2?wt.point.monte:0));function mC(e){for(let t=0;t<$s.length-1;t++)if(e<$s[t]+wt.onde.fin)return $s[t];return $s[$s.length-1]}function q_(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*O;return t-mC(t)}const C5=Math.atan(Math.PI)/Math.PI,__=1/(Math.sin(Math.PI*C5)*Math.exp(-C5));function O_(e,t,n){const o=wt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function eh(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=wt.onde.queue||t<=0)return 0;const o=e.creux*__*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function U_(e,t,n=wt.onde.couture){const o=[],r=Math.max(0,e.R-wt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=eh(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),x=eh(e,y);if(Math.max(u,x)-Math.min(c,x)>n&&f>a){d(f),a=f;const M=eh(e,f);c=Math.min(M,x),u=Math.max(M,x)}else c=Math.min(c,x),u=Math.max(u,x);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Yu=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};$s[1]+wt.onde.fin;function N_(e,t=wt.point.coeurAcoup){const n=wt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Yu((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Yu(e/n.monte):t+(1-t)*Yu((e-n.monte)/n.retombe)}function Q_(e,t,n=!1){const o=wt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<hC?pC+(e.gcT??0):-1;if(r<0)return null;const s=r*O,i=Yu(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Yu(s/o.grandit),c=mC(s),u=c===$s[$s.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*N_(s-c,u)}}const qp=(e,t,n)=>Math.max(t,Math.min(n,e)),Gi=(e,t,n)=>e+(t-e)*n,F0=e=>{const t=qp(e,0,1);return t*t*(3-2*t)},Ym=Math.PI*2,j_=(e,t)=>(e%t+t)%t,Ta=ds+Math.round($e.zephyr.spirale*Z.effondrement/O);function gC(e){return 1-(1-qp((ut(e)-Ta)/(ut(yr)-Ta),0,1))**2}function G_(e){const t=Go(e).effondrement,n=$e.zephyr;return F0((t-n.rouleDe)/n.rouleEn)}function Xm(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function yC(e){const t=zl(e);return{...Xk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function z_(e,t){const n=t.sphere(e),o=yC(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/os,s:n}}function V_(e,t,n){const o=$e.zephyr,r=yC(n.cadre).r/os,s=F0((ut(e)-Ta)*O/o.retrecit),i=n.sphere(ds).r,a=i>0&&n.rFin>i&&t.r>0?qp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Gi(Gi(1,o.fond,s),r,F0((a-.25)/.75))}function bC(e,t){const n=$e.zephyr,o=t.sphere(Ta),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=j_(Math.PI/2-i,Ym)+Ym*n.tours,u=J_,f=Math.min(n.prise,u),[d,h]=xC(f,u,u);let p=2*Ym*gr.elan/gr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const J_=Math.max(.1,(ut(yr)-ut(Ta))*O);function xC(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function W_(e,t){const n=qp((ut(t)-ut(Ta))*O,0,e.duree),[o,r]=xC(Math.min($e.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function L5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Ex(e,t,n,o=!1){const r=Go(e);if(e<ds||r.entree>=1)return null;const s=$e.zephyr,i=G_(e);if(o){const F=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:Q8(e),regard:1,alpha:1-r.entree,croise:!0,sx:F.x,sy:F.y}}const a=gC(e),c=n.sphere(e),u=F0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=bC(t,n),d=z_(e,n),h=Gi(s.plat,1,a),p=Gi(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+W_(f,e),g=Math.cos(m),y=Math.sin(m)*h,x=V_(e,c,n),M=F0(a/s.borneEn),b=s.marge*x+1,w=n.cadre,A=F=>Gi(Math.min(Math.max(0,F),b),b,M),k=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),P=w.y+w.h-A(w.y+w.h-t.y);let S=p;if(c.x>k&&c.x<E&&c.y>L&&c.y<P){const F=L5(c,g,y,k,E,L,P),_=n.sphere(Ta),$=Math.min(Math.max(0,t.x-w.x),b),G=Math.min(Math.max(0,w.x+w.w-t.x),b),N=Math.min(Math.max(0,t.y-w.y),b),Y=Math.min(Math.max(0,w.y+w.h-t.y),b),W=L5(_,Math.cos(f.a0),Math.sin(f.a0),w.x+$,w.x+w.w-G,w.y+N,w.y+w.h-Y),oe=Gi(Math.max(1,f.d0/W),1,M);S=Math.max(0,Xm(p,-1e9,F*oe,s.borneDouce*M))}const T=Xm(c.x+g*S,k,E,s.borneDouce*M),B=Xm(c.y+y*S,L,P,s.borneDouce*M),R=Gi(1,s.regardTube,r.entree);return{x:T,y:B,echelle:x,roule:i,lisere:u,regard:R,alpha:1,croise:!1,sx:c.x,sy:c.y}}const E5=new WeakMap,vC=()=>({beta:ye.vue,el:ye.regard}),ss=(e,t,n)=>Math.max(t,Math.min(n,e));function H_(e){const t=e.traces.map(n=>Ob(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(vC),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function Y_(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*O-ye.parait)/ye.paraitEn;return t?n>=1?1:0:ss(n,0,1)}function X_(e){return e.sortie>=0&&e.sortie*O>=ye.parait+ye.paraitEn}function S5(e,t,n,o){return MC(o)(e,t,n)}function MC(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function P5(e,t,n,o){let r=0,s=0,i=0;const a=vC();for(const u of t){const f=e.pts[u],d=e.sols[u],h=S5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=S5(p,m,d,a),y=g[0]-h[0],x=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-x),s=Math.max(s,x)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function K_(e,t){const n=(t.h-ye.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+ye.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function Sx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-ye.haut-6,a=P5(e,[t],n.w-40,i-ye.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+ye.haut+2,boite:{x:n.x,y:n.y+ye.haut+ye.caseH,w:n.w,h:i-ye.caseH},ax:n.x+n.w/2,ay:n.y+ye.haut+ye.caseH+a.ay,e:a.e*o}}const r=K_(t,n);let s=E5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=P5(e,i,r.w-16,r.h-ye.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+ye.caseH},E5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+ye.caseH,w:r.w-4,h:r.h-ye.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function wC(e,t,n){const o=e.pts[t],r=e.sols[t],s=MC(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function T5(e,t,n,o){if(o<t.y+ye.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-ye.haut-6)/2;return ss(Math.floor((o-t.y-ye.haut)/r),0,1)*3+ss(Math.floor((n-t.x)/t.w*3),0,2)}function Z_(e,t,n,o){if(e.grand>=0)return o<=t.y+ye.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-ye.haut-6)/2,s=ss(Math.floor((o-t.y-ye.haut)/r),0,1),i=t.y+ye.haut+s*r+2;return o>=i-8&&o<=i+24}const Jl=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function D5(e,t){Jl(e,t)&&(e.sel=t)}function Px(e,t){Jl(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function AC(e){return e.verdict<0&&e.coche>=0}function kC(e){return AC(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function _p(e){return e.choisi>=0&&e.choisi===e.iVrai}function eO(e,t,n,o){if(!Jl(e,t))return;const r=e.vues[t];r.beta=ss(r.beta+n*ye.tourParLargeur,-180,180),r.el=ss(r.el+o*ye.regardParHauteur,0,89)}function tO(e,t,n){Jl(e,t)&&(e.zooms[t]=ss(e.zooms[t]*n,ye.zoomMin,ye.zoomMax))}function nO(e,t,n){Jl(e,t)&&(e.zooms[t]=ss(n,ye.zoomMin,ye.zoomMax))}function CC(e,t){Jl(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function oO(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:ss(e.sel+t,0,n-1)}function rO(e){e.verdict>=0||(e.coche>=0?kC(e):e.sel>=0&&Px(e,e.sel))}function sO(e){e.verdict>=0&&e.verdict++}function iO(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*O/ye.encre)}function aO(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!_p(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const So={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function cO(e,t,n){const o=e-t<So.memoire,r=e-n<So.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const lO=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],qr=[];let Yo=null,B5=!1;function uO(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function fO(){Yo||(Yo=document.createElement("canvas"),Yo.className="etincelles",Yo.setAttribute("aria-hidden","true"),document.body.appendChild(Yo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Yo.width!==Math.round(t*e)||Yo.height!==Math.round(n*e))&&(Yo.width=Math.round(t*e),Yo.height=Math.round(n*e));const o=Yo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function dO(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Zt(e,t){return e+Math.random()*(t-e)}function pn(e,t){const[n,o,r]=LC(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function LC(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function hO(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=So.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,pn(o,.85*r)),u.addColorStop(.35,pn(o,.35*r)),u.addColorStop(1,pn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=So.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,pn(o,.45*r)),h.addColorStop(1,pn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,pn(o,.9*r)),p.addColorStop(1,pn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function pO(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Zt(-.4,.4),n+Zt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function R5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function mO(e,t,n,o){const r=n?1:-1,s=Math.floor(So.debit*o+Math.random());for(let i=0;i<s&&qr.length<So.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Zt(30,48):c==="gerbe"?Zt(16,26):Zt(So.vieMin,So.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;qr.push({x:e,y:t,vx:d?Zt(-.4,.9)*r:Zt(1.2,3.4)*r*f,vy:d?h*Zt(1.1,2.3)*f:Zt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&qr.length<So.max+8){const i=Math.round(Zt(34,56));qr.push({x:e,y:t-1,vx:Zt(.15,.35)*r,vy:Zt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function gO(e){e.lineCap="round";const t=[];for(let n=qr.length-1;n>=0;n--){const o=qr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Zt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){qr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=R5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Zt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Zt(-.5,.5),vy:o.vy*.5+Zt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=R5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)qr.length<So.max+12&&qr.push(n);e.globalAlpha=1}function EC(e){requestAnimationFrame(EC);const t=fO();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of lO){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&dO(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>So.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=cO(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;hO(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(pO(t,u,f,o.meche),mO(u,f,o.bout==="droite",o.meche))}gO(t)}function yO(){B5||uO()||typeof requestAnimationFrame!="function"||(B5=!0,requestAnimationFrame(EC))}function bO(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function SC(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function Tx(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function xO(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function PC(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function vO(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:SC(r,i).trim(),boite:c,st:i})}return t}function Op(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:SC(n,i),boite:s,st:i}}function TC(e,t){if(typeof requestAnimationFrame!="function")return null;const n=vO(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),x=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!x||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:B,st:R}of n){M.font=Tx(R),"letterSpacing"in M&&(M.letterSpacing=xO(R)),M.fillStyle=R.color;const F=M.measureText(T),_=parseFloat(R.fontSize)||16;M.fillText(T,B.left,PC(F,_,B.top,B.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let k=1/0,E=-1/0,L=1/0,P=-1/0;for(let T=0;T<d;T++)for(let B=0;B<f;B++)(b[(T*f+B)*4+3]??0)<=8||(w.push(B),A.push(T),T<k&&(k=T),T>E&&(E=T),B<L&&(L=B),B>P&&(P=B));if(!w.length)return null;const S=bO(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:x,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:k,bas:E,gauche:L,droite:P,lignes:S}}function DC(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const ml=Ie.fil;function MO(e,t,n,o,r,s,i,a,c,u){const f=ml.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function wO(e){const t=ml.effrite;return t.de+e/Math.max(1,ml.points-1)*t.duree}function AO(e,t){const n=(t-1-e.tb)*O;if(n<0)return[];const o=[];for(let r=0;r<ml.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<wO(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function F5(e){return e.manges.every(Boolean)}function BC(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*O/ml.minceEn));return e.larg*(1+(ml.mince-1)*n)}const RC=Math.PI*2;function Dx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Pi(e){return Math.abs(Dx(e))}function Va(e){if(Dx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Bx(e){return Math.max($e.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function Rx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function kO(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),x=a(m,g);if(y>=0&&u.push(d,h),y>=0!=x>=0){const M=y/(y-x);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function FC(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function Fx(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*RC;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function o1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function CO(e){return OR($e.pas)*e}function $C(e,t){return{parts:Math.max($e.partsMin.rond,Math.round(RC*e/t)),anneaux:Math.max($e.anneauxMin,Math.round(e/t))}}function LO(e,t,n,o){const{parts:r}=$C(n,o);return Fx(e,t,n,Math.max(Bx(n),3*r))}function IC(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*$e.bougeX*a:0,m=h%s?(i()-.5)*$e.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function qC(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function EO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const SO=1e-6;function PO(e,t){const n=t.length/2,o=Dx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<SO)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,x=r[2*y],M=r[2*y+1],b=f(m,g),w=f(x,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(x-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const TO=1e-6,DO=64;function Eg(e,t,n,o){const[r,s,i,a]=FC(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of IC(r,s,i,a,c,u,o)){const h=PO(d,e);h.length&&Pi(h)>TO&&f.push(h)}if(f.length>=n||c*u>=DO)return f;c++,u++}}function BO(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function $5(e,t,n,o){if(EO(e))return Eg(e,t,n,o);const[r,s]=Rx(e),i=Math.max(n,Math.round(BO(e)/t)),a=Math.max($e.anneauxMin,Math.round(Math.sqrt(Pi(e)/Math.PI)/t));return qC(r,s,e,i,a,o)}function I5(e,t,n,o,r){const{parts:s,anneaux:i}=$C(n,o);return qC(e,t,LO(e,t,n,o),s,i,r)}function Up(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function RO(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Up(e)&&!e.ar}function FO(e){return Up(e)&&!!e.ar||e.t==="heart"}const $x=2;function r1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Qf(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function jf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function $O(e,t,n,o){return IO(e,t,CO(n),o).map(Va)}function IO(e,t,n,o){const r=e.y??0,s=$e.partsMin;if(e.t==="dot"&&!e.ar)return I5(e.x,r,(e.s??0)*.5,n,o);if(Up(e)&&!e.ar)return $5(_C(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of fs(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...IC(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??pe,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Eg(f,n,s.forme,o),...Eg(d,n,s.forme,o)]}case"bomb":return I5(e.x,r,Qf(e),n,o);case"bombsq":{const i=jf(e),a=o1(e.x-i,r-i,2*i,2*i,3,$e.pointsCoin);return $5(a,n,s.carre,o)}default:return[]}}function _C(e){return Va(OC(e))}function OC(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return Fx(e.x,t,n*.5,Bx(n*.5));case"square":return o1(e.x-n/2,t-n/2,n,n,4,$e.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return o1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,$e.pointsCoin)}default:return[]}}function qO(e,t){const n=e.y??0;if(Up(e))return[OC(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of fs(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=UC(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??pe;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Qf(e);return[Fx(e.x,n,o,Bx(o))]}case"bombsq":{const o=jf(e);return[o1(e.x-o,n-o,2*o,2*o,3,$e.pointsCoin)]}default:return[]}}function UC(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const q5=24,_O=22,Sg=[12,21],NC=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Sg.join(" ")}${NC.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function QC(e,t,n,o){const r=o/q5,s=a=>t+(a[0]-q5/2)*r,i=a=>n+(a[1]-_O/2)*r;e.moveTo(s(Sg),i(Sg));for(const[a,c,u]of NC)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const Ix=1.2;function $0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Gf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function jC(e,t,n,o,r,s,i=hp.lavis,a=Zs.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,$0(r,i.centre)),f.addColorStop(.75,$0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),QC(e,t,n,o),e.fill(),e.globalAlpha=u*s*Zs.opacite,e.strokeStyle=Gf(r,Zs.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const OO=(e,t,n)=>e+(t-e)*n,UO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function go(e,t,n,o,r,s,i){const a=vo.duree/O*(.7+.6*r())*(o.sorte==="obstacle"?vo.obstacle:1),c=(r()-.5)*2*vo.ecart,u=vo.loin*s*(.4+.6*r()),f=(r()-.5)*2*vo.tourne,d=n*O/vo.grandit,h=i===void 0?1:vo.grain*OO(vo.petit,1,UO(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function GC(e){return!1}function zC(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**vo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function NO(e,t){return 0}function _5(e,t){return 0}function Hn(e){return e/Z.ecranRef}const js=$e.obstacles;function ni(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Wl(e,t){if(e.t==="couloir")return fs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??pe;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function VC(e,t,n){return Wl(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function QO(e,t){let n=1/0;for(const[o,r,s,i]of Wl(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function O5(e,t,n){let o=n?1/0:-1/0;for(const r of Wl(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function jO(e,t,n){return Wl(e,n).every(o=>o[2]<=t)}function kr(){const e=pl(Ge,!1),t=U.origine,n=U.largeur||l.width,o=U.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:ox(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Da(e,t,n){return Ba(e,t+e.ox,n+e.oy)}function Ba(e,t,n){return iF(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Pg=3;let Ld=null;function GO(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Ld&&Ld.cle===o)return Ld.t;const r=Math.max(1,Math.ceil(n/Pg)),s=[];for(let a=0;a<=r;a++)s.push(Da(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil($e.bordNoir*s.length)-1)];return Ld={cle:o,t:i},i}function U5(){return l.gcPhase!=="montee"||l.gcT<Ge?!1:l.gcT>=GO(kr())}function zO(e,t,n){const o=[];for(const[r,s,i,a]of Wl(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Pg)),p=Math.max(1,Math.ceil((d-u)/Pg));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function VO(e,t){let n=1/0;for(const[r,s,i,a]of Wl(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Oe.proche*YR(n-rx(t.H),t.dmax);return eF(o)}function JO(e,t,n=l.gcT,o=!1,r=0){const s=VO(e,t);if(s>n+r)return s;const i=zO(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=Da(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Ec(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:ni(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??ni(e):ni(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function JC(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),te()?Ec(e,"palit",o,o,n):RO(e)?Ec(e,"fendu",o,-1,n):FO(e)&&!(e.t==="heart"&&e.rare)?Ec(e,"entier",o,-1,n):Ec(e,"palit",o,o,n)}function WC(e){if((e.t==="bomb"||e.t==="bombsq")&&r1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function WO(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||WC(o),!o.gc)){if(!VC(o,e,t)){o.dead=!0;continue}o.gc=JC(o,n,!1)}}function HO(e,t,n){WC(e),t.x0=e.x,t.y0=ni(e);for(const o of $O(e,l.height,Hn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function HC(){return 1-(1-ms())*Zr()}function Tg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function YO(e){return e.t==="gate"?(e.flash??0)>0?va:Ye:V}function Dg(e,t){const n=pl(l.gcT,!1);return n.r>js.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-js.margeSphere}function YC(e,t,n,o,r,s,i=0){const a=l.height,c=XC(t,-o,-r),u=i?c:kO(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=Rx(u),h=HC();return l.gcPremier.pieces.push({sorte:"eclat",p:go(f+U.origine.x,d+U.origine.y,n,{sorte:"obstacle"},s,Hn(a),Pi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Ie.elan*o,encre:Tg(YO(e),h),terne:Tg(Ye,h),trait:i}),!0}function XO(e,t,n,o,r){const s=HC(),i=Tg(Ql,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:go(n+U.origine.x,o+U.origine.y,t,{sorte:"obstacle"},r,Hn(l.height)),rang:-1,larg:(e.s??0)*Ix,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Zs.large})}function KO(e){const[t,n,o,r]=FC(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function XC(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function ZO(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=kr();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Ec(c,"palit",t,t);else if(VC(c,n,o)&&jO(c,n,o))c.gc=JC(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-ni(c);if(u.px=c.x,u.py=ni(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!br(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=JO(c,a,t,!m,m?$e.fleches/O:0);m?g-t<=$e.fleches/O&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round($e.fleches/O)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=O5(c,o,u.sorte==="entier"),p=s&&(QO(c,o)<js.pres||f>0&&h<js.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*O>=Ie.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*O>=js.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&HO(c,u,e);const m=c.x-u.x0,g=ni(c)-u.y0;let y=0;const x=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=XC(M.poly,m,g),[A,k]=Rx(w);if(M.tb===1/0&&t>=u.tb&&(x||Da(a,A,k)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Dg(A,k))M.avale=t;else{const E=YC(c,w,t,f,d,e);M.cache=E?t+Ie.relais:t}}!(M.avale>=0&&(t-M.avale)*O>=js.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!eU(c,u,t,f,d,e)&&f>0&&O5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||br(c))&&(c.flash=(c.flash??0)-1)}function eU(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*Ix/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(Dg(e.x,i)?t.avale=n:(XO(e,n,e.x-o,i-r,s),t.cache=n+Ie.relais),!0)}const a=_C(e);return KO(a)?(Dg(e.x,i)?t.avale=n:(YC(e,a,n,o,r,s,e.ar?$x:0),t.cache=n+Ie.relais),!0):!1}function tU(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Ec(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function nU(){for(const e of l.obs)e.gc&&(br(e)?e.dead=!0:delete e.gc)}function oU(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function qx(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*O/js.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*O/Ie.palit)):1}function rU(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*O/js.avale))}function KC(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min($e.fleches/O,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const I0=(e,t,n)=>Math.max(t,Math.min(n,e)),Sc=(e,t,n)=>e+(t-e)*n,_x=e=>{const t=I0(e,0,1);return t*t*(3-2*t)},sU=Math.PI*2,th=6,ca=.001,q0=.999,iU=Ge,la=ut(ja),Ox=ut(yr)+ot.reforme/O,aU=Math.ceil(yr+ot.reforme/O);function _0(e,t=!1){if(t)return 0;const n=ut(e);return n<la?n>=ur()?1:0:(1-I0((n-la)/(Ox-la),0,1))**2}function N5(e,t=!1){return t?0:e>=ja?1:_0(e)}function ZC(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Np=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ot.boite,r=ot.pas,{queue:s,bec:i}=ot.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=I0((d-s)/(i-s),0,1),m=I0(ot.hasard*Be(th,u,f,0)+(1-ot.hasard)*p,.001,.999),g=ZC(iU,ja,x=>_0(x)>=m),y=la+(1-Math.sqrt(m))*(Ox-la);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=os,tr:y,an:sU*Be(th,u,f,1),loin:ot.loin+ot.plusLoin*Be(th,u,f,2)})}return a})(),cU=(()=>{const e=new Map;for(const t of Np){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function lU(e){return cU.get(e)??[]}const Ux=[0,1].map(e=>{const t=ot.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ot.oeilDe+ot.oeilEn*Be(th,100+e,o,r)});return n});function Qp(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Gs=2/ot.oeil;function uU(e,t=0){const n=(m,g)=>m+(g-m)*e,o=os,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let x=1;x<=8;x++){const M=x/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function fU(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function dU(e,t=!1){if(t)return[];const n=ut(e),o=ot.revient/O;if(n<la-o||n>=Ox)return[];const r=[];for(const s of Np){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function Nx(e){const t=Go(e).effondrement;return _x((t-$e.zephyr.rouleDe-ot.detacheApres)/ot.detacheEn)}function hU(e){const t=ot.rentre/O;return _x((ut(e)-(la-t))/t)}const Bg=ZC(ds,ja,e=>Nx(e)>0);function pU(e,t){const n=ja-Bg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Ex(Bg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function mU(e,t){const n=I0(t-Bg,0,e.long.length-1);return e.long[Math.floor(n)]}function gU(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Sc(e.xs[r],e.xs[s],i),y:Sc(e.ys[r],e.ys[s],i)}}const zf=e=>3.5*(1+.75*e);function yU(e,t,n,o){const r=Nx(e),s=hU(e);if(r<=.01||s>=q0)return null;const i=mU(o,e),a=os*t.echelle,c=zf(t.peur)*t.echelle,u=ot.chevauche,f=1-_x(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=gU(o,m),[y,x]=n[h];return{x:Sc(Sc(g.x,y,f),t.x,s),y:Sc(Sc(g.y,x,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Q5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const eL=2*Ee.aller+Ee.tenue,bU=Math.max(eL,Ee.retard+1);function xU(e){return e<0||e>=eL?0:e<Ee.aller?Q5(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-Q5((e-Ee.aller-Ee.tenue)/Ee.aller)}function vU(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function s1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=xU(s),[a,c]=vU(r);return[e+(a-e)*i,t+(c-t)*i]}function tL(e){return e<0?di:Nl}const MU=9;function wU(e){l.smoke.push({x:l.birdX+e*MU,y:l.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function j5(e,t){return e<0?-1:(e===Ee.retard&&wU(t),e+1>=bU?-1:e+1)}function AU(){if(l.apercu)return;const e=dx()||Wh(l.pretBleu,l.slowGauge,l.slowActive),t=hx()||Wh(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:j5(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:j5(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function Qx(){return l.gcPhase==="montee"&&l.gcT>=Ge}const O0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Rg=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function nL(){return 1-(1-ms())*Zr()}function oL(e,t,n,o,r,s,i,a){const c=o/2,u=Va([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:go(t+U.origine.x,n+U.origine.y,r,{sorte:"vol"},a,Hn(l.height),Pi(u)),poly:u,v:0,encre:s,terne:i})}function G5(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const z5=new Map;function rL(e){const t=z5.get(e);if(t)return t;const n=Gd.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;G5(c,u,e,n*.75)&&r.push({x:c,y:u,encre:G5(c,u,e)})}const s={pas:n,c:r};return z5.set(e,s),s}function kU(e,t,n=l.gcT,o=kr(),r=Math.random){const{pas:s,c:i}=rL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=te(),f=O0(fi),d=Rg(O0(Ye),nL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Da(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&oL(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function sL(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ie.relais}function CU(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!sL(e,n,t))return!1;return!0}function LU(e){return e.porte?O0(va):e.pouvoir!==void 0?O0(tL(e.pouvoir)):Jb(e.glycine??0)}function EU(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Gd.fil!==0)return;const s=t.fil!==void 0?tv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=LU(t),a=t.pouvoir!==void 0||!!t.porte;oL(e,t.x,t.y,Math.max(Gd.grainMin,Math.min(Gd.grainMax,s)),n,a?i:Rg(i,o),Rg(O0(Ye),o),r)}let du=new Uint8Array(64);function SU(e,t=l.gcT,n=kr(),o=Math.random){const r=l.smoke;if(!r.length)return;du.length<r.length&&(du=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Da(n,d.x,d.y)<=t?1:0;du[f]=h,s+=h}if(!s)return;const i=te(),a=nL(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=du[f]===1;if(h&&!i&&EU(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>du[d]!==1)}const PU=zu.bouchee/O;function TU(e=Math.random){l.gcPremier=Nb(),l.gcPremier.heuresEclats=OD(e),l.gcPremier.bandeau=UD(uk(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Gb,e),DU(l.gcPremier)}function DU(e){const t=kr(),n=gs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ba(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>Ih?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Tf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(Op(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Pf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Ba(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>Ih?1/0:u}}function iL(){l.gcPremier=Nb()}function BU(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?RU(t,n,e):l.gcPhase==="effondrement"&&WU(t,n,e),l.gcPhase==="montee"&&XU(t),NU(t,n),Qx()&&SU(t,n),YU(t,n),jU(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of AO(s,n))OU(t,s,a,i,n,e)}t.fils.some(F5)&&(t.fils=t.fils.filter(s=>!F5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+PU>=n&&(o[r++]=i)}o.length=r}function RU(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=qU(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};gl(e,s)||Fg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!gl(e,s)&&Tf(s)&&Fg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&V5(e,t,n,"tawFerveur")}else V5(e,t,n,"tawPauseBtn")}FU(e,t,n),$U(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&cL(e,t,o);for(const o of e.heuresEclats)o===t&&UU(e,t,n)}function FU(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Tf(i),f=u?Op(u.n,u.i)?.boite:null,d=gs();c=f&&f.width>0?Ba(kr(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!gl(e,i)&&Fg(e,t,n,i)}}}function $U(e,t,n){if(e.heuresCoeurs.size)for(const o of _6(Math.max(0,l.lives),jx(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Pf(o)?.getBoundingClientRect(),i=gs();r=s&&s.width>0?Ba(kr(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&aL(e,t,n,o)}}function V5(e,t,n,o){const r={sorte:"case",id:o};if(!gl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of uL(r,gs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:go(i,a,t,{sorte:"bandeau"},n,Hn(l.height))})}}}function gs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function IU(){return Vl(l.gcT,!1)}function jx(e){const t=new Set(b$());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function qU(e,t,n){const o=_6(Math.max(0,l.lives),jx(e));return o.length?(aL(e,t,n,o[0]),!0):!1}function aL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Pf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=gs();e.pieces.push({sorte:"coeur",p:go(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Hn(l.height)),rang:o,larg:s.width,couleur:fL(getComputedStyle(r).color)??Ql})}function Fg(e,t,n,o){const r=Tf(o);e.aCacher.push({piece:o,des:t});const s=r?Op(r.n,r.i):null;if(!s)return;const i=gs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:go(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Hn(l.height)),ch:s.ch,police:Tx(s.st),couleur:U0(mi(s.st.color)??zn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function cL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Ie.fil.vide)return;const f=gs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(MO(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,IU(),Hn(U.hauteur),n==="bleue"?di:Nl,U.largeur>0?_U(kr()):void 0))}const _U=e=>(t,n)=>Math.min(Ih,Ba(e,t,n));function OU(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=BC(t,r)*Ie.fil.effrite.grain/2,x=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:go(a,c,r,{sorte:"cadre"},s,t.s,Pi(x)),poly:Va(x),v:0,encre:mi(t.couleur)??zn(t.couleur),terne:zn(Ye)})}function J5(e,t){return br(e)||!!e.gc&&t>=e.gc.tb}function UU(e,t,n){const o=Ie.eclats,r=pe/o.mur,s=o.bout*r,i=Hn(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||es(b)||J5(b,t)))for(const w of fs(b,l.height)){const[A,k,E,L]=w.rect;(c(A)||c(E))&&L-k>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||es(b)||b.bouncy||b.libre||J5(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,w,A,k]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,k-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*ll(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Qf(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=jf(f),A=Math.floor(n()*4),k=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:k),h=b+(A===2?-w:A===3?w:k)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Va([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,x=(g[1]+g[3]+g[5])/3,M=ms();e.pieces.push({sorte:"eclat",p:go(y+U.origine.x,x+U.origine.y,t,{sorte:"bordDeMur"},n,i,Pi(g)),poly:g.map((b,w)=>b-(w%2?x:y)),v:Ie.elan*m,encre:Jc(zn(V),M),terne:Jc(zn(Ye),M)})}function NU(e,t){const n=lU(t),o=Qx();if(!n.length&&!o||te())return;const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return;let s=l.birdX,i=l.birdY,a=1,c=0;if(r!=="montee"){const P=Ex(t,{x:l.birdX,y:l.birdY},Cx(!1));if(!P)return;s=P.x,i=P.y,a=P.echelle,c=P.roule}const u=Hl(),f=1-c,d=Math.cos(u.rot*f),h=Math.sin(u.rot*f),p=(1+(u.sx-1)*f)*a,m=(1+(u.sy-1)*f)*a,g=uU(c,u.queue),y=Zr(),x=1-(1-ms())*y,M=Jc(zn(V),x),b=Jc(zn(Ye),x),w=mi(cl(xr(),y))??zn(V),A=U0(Jc(w,x)),k=Hn(l.height),E=(P,S)=>{const T=P*p,B=S*m;return[s+T*d-B*h,i+T*h+B*d]},L=P=>{if(!fU(P.x,P.y,g))return;const[S,T]=E(P.x,P.y),B=S+U.origine.x,R=T+U.origine.y,F=P.s*a/2,_=Va([-F,-F,F,-F,F,F,-F,F]);let $=0;const G=()=>Be(6,P.i,50,$++);e.pieces.push({sorte:"miette",p:go(B,R,t,{sorte:"zephyr"},G,k,Pi(_)),poly:_,encre:M,terne:b,lisere:A})};for(const P of n)e.noirZephyr.has(P.i)||L(P);o&&QU(e,t,E,L)}function QU(e,t,n,o){const r=kr();for(const c of Np){if(c.tb<=t||e.noirZephyr.has(c.i))continue;const[u,f]=n(c.x,c.y);Da(r,u,f)>t||(e.noirZephyr.set(c.i,t),o(c))}const s=il(t),i=Qp(s),a=zf(s);for(let c=0;c<2;c++){const[u,f]=i[c],d=Ux[c];for(let h=0;h<d.length;h++){const p=100*c+h;if(e.noirYeux.has(p))continue;const[m,g]=n(u+d[h].u*a,f+d[h].v*a);Da(r,m,g)<=t&&e.noirYeux.set(p,t)}}}function jU(e,t,n){const o=lL(t);if(!(!o||te()))for(const r of o.segs)r.vole&&r.tb===t&&zU(e,t,n,r,o)}function lL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Qc-1)return null;const n=l.gcCadre,o=U.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=GU(n,e)}function GU(e,t){const n=U.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:wF),c=e?.encre??(s&&mi(s.borderTopColor))??zn(V),u=Jc(zn(Ye),ms()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=gs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=AF(m,Math.max(0,p-a/2),Ie.cadre.pas),y=kr();d=CF(g,(x,M)=>Ba(y,x,M),Qc,H8),e&&(d=LF(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function zU(e,t,n,o,r){const s=Va(EF(o,r.largeur));e.pieces.push({sorte:"eclat",p:go((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Hn(l.height),Pi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function VU(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function gl(e,t){return y$(t)||e.aCacher.some(n=>VU(n.piece,t))}function W5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function H5(e,t,n){const o=Op(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:Tx(o.st),couleur:U0(mi(o.st.color)??zn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function uL(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Tf(e),o=n?H5(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Pf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...W5(o,t),rang:e.rang,larg:o.width,couleur:fL(getComputedStyle(n).color)??Ql}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=H5(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...W5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:U0(mi(r.borderTopColor)??zn(V)),barres:U0(mi(r.color)??zn(V))}]}default:return[]}}function JU(e=Math.random){Lp();const t=l.gcPremier,n=gs(),o=[],r=d=>{if(gl(t,d))return;const h=uL(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=uk();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=$e.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ds+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*Z.effondrement/O),fait:!1}))}function WU(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||cL(e,t,r.cote);continue}if(!gl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:go(i,a,t,{sorte:"bandeau"},n,Hn(l.height))})}}}}function HU(){for(const e of l.gcPremier.restes)e.fait=!0}function YU(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ie.relais?!0:(mg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function XU(e){const t=Math.max(0,l.lives);for(const n of jx(e))n>=t&&KU(e,n,!1)}function KU(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):x$(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function mi(e){return LC(e)}function fL(e){const t=mi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function zn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Jc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function U0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const dL=["montee","effondrement","entree","tube","choix","retour"],ua=e=>dL.indexOf(e),ZU=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function eN(){if(!Ei()){if(l.gcOuverture>=0){++l.gcOuverture>=pC&&nN();return}!l.gcGarde&&qh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Ga()),l.flightFrames>=l.gcA&&!Qb(l)&&tN()}}function tN(){Ei()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Ga())}function nN(){Ei()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=D6(Eh("tube"),!1,gr.duree),l.gcTube.avance=mL(ds),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,TU(),Ga())}const oN={effondrement:ds,entree:j8,tube:yr};function rN(e){l.gcPhase=e;const t=oN[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{WO(),JU(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&Cp(),l.relic&&l.relic.trem===void 0&&Ga(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Xb(.4));break}case"entree":tU(),HU();for(const n of ZU)mg({sorte:"case",id:n});mg({sorte:"nom"});break;case"tube":{iL(),oU();const n=l.gcTube??(l.gcTube=D6(Eh("tube"),!1,gr.duree));if(I6(n,0),n.peur=$e.zephyr.peurTube,!te()){const o={x:l.birdX,y:l.birdY};DD(n,bC(o,Cx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=H_(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,yp(),lx(),D("tawStick")?.classList.add("on");break}}function hL(e){D("taw")?.classList.toggle("cadre-casse",e)}function pL(){return D("taw")?.querySelector(".g-cadre")??null}let Pc=-1;function sN(e){const t=pL();if(e>=1){Pc>=0&&t?.style.removeProperty("border-color"),Pc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==Pc&&(Pc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function $g(){const e=te();l.gcPhase==="retour"&&sN(tk(hs(),e)),hL(XF(l,e))}function iN(){hL(!1),Pc>=0&&pL()?.style.removeProperty("border-color"),Pc=-1}function Xu(e){for(;ua(l.gcPhase)<ua(e);)rN(dL[ua(l.gcPhase)+1])}function aN(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(_p(e)?Pa:rs)/1e3;return e.verdict*O>=ye.encre+t}function cN(){jp();const e=l6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const lN=ds;function mL(e){return(ut(e)+1-ut(yr))*j.vitesse*O}function uN(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>lN||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function fN(){if(!ex()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=j.chute-1}}function dN(){l.gcMort=-1,l.lives=0,ns(),Si.onDeath()}function hN(){const e=l.gcChoix;if(!e||!_p(e))return;const t=ye.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function pN(e){if(!Ei())return!1;l.gcT++,uN(),ua(l.gcPhase)<ua("tube")&&(Xu(xF(l.gcT).phase),BU(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(I6(l.gcTube,mL(l.gcT)),l.gcTube.peur=il(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(_D(t,e),t.chutes>n&&fN(),l.gcMort>=0)return l.gcMort--===0?(dN(),!0):!1;t.sortie>=0&&Xu("choix"),l.gcChoix&&sO(l.gcChoix),aN()&&Xu("retour")}if(l.gcPhase==="retour"){const n=fg();if(++l.gcRetour,!n&&fg()&&hN(),l.gcRetour>=RF)return cN(),!1}return $g(),!1}function Ore(e){if(!(!Ei()||ua(l.gcPhase)>=ua(e)||l.gcMort>=0)){if(e==="choix"){Xu("tube"),$g();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-j.profondeur-mp(t.allure,t.fin)*O/2);return}Xu(e),lL(),$g()}}function jp(){nU(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,iL(),lx(),dk(null),D("tawStick")?.style.removeProperty("opacity"),iN();for(const e of Ig)e()}const Ig=[];function Vf(e){Ig.includes(e)||Ig.push(e)}const qg=Math.PI*2,nh=()=>(U.hauteur||Z.ecranRef)/Z.ecranRef;function gL(e){const t=Vl(0,e);return{x:t.x,y:t.y}}function mN(e,t){const n=U.largeur,o=U.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Gx(e){if(e)return null;const t=q_(l);if(t<0||!U.largeur||!U.hauteur)return null;const n=gL(e),o=mN(n.x,n.y),r=O_(t,o,nh());return r?{o:r,x:n.x,y:n.y,anneaux:U_(r,o)}:null}function Km(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const Y5=new WeakMap;function gN(e){let t=Y5.get(e);return t||(t=document.createElement("canvas"),Y5.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function yL(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,qg),o>0&&e.arc(t,n,o,0,qg,!0)}function X5(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,x=r+(n-r)*h,M=s+(o-s)*h;e.save(),yL(e,r,s,a,u),e.clip();for(const[b,w,A,k]of c){const E=Math.max(b,g),L=Math.max(w,y),P=Math.min(A,x),S=Math.min(k,M);if(P-E<.5||S-L<.5)continue;const T=r+(E-r)/h,B=s+(L-s)/h;e.drawImage(t,T*p,B*m,(P-E)/h*p,(S-L)/h*m,E,L,P-E,S-L),Ip(e.canvas,(P-E)*p,(S-L)*m)}e.restore()}function bL(e,t,n,o,r,s,i){if(!s.length)return;const a=cC(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];X5(e,a,t,n,o,r,g,0,Km(o,r,g.a,g.b,t,n))}e.restore();return}const c=gN(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=Km(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,x]of d)c.clearRect(m,g,y-m,x-g);c.globalCompositeOperation="lighter";for(const m of s)X5(c,a,t,n,o,r,m,m.a,Km(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",yL(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,x]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(x-g)*p,m,g,y-m,x-g),Ip(e.canvas,(y-m)*h,(x-g)*p);e.restore()}function yN(e,t,n,o){const r=wt.point,s=Q_(l,nh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,qg);const i=Math.min(1,s.coeur/(r.coeur*nh()));e.lineWidth=2*r.contour*nh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function bN(e,t,n,o=te()){if(l.gcOuverture<0)return;const r=Gx(o);r&&bL(e,t,n,r.x,r.y,r.anneaux,!1)}function xN(e,t,n){if(l.gcOuverture<0)return;const o=Gx(te());if(!o)return;const r=U.origine;bL(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const vN="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",Ku=new Map;function K5(){for(const e of Ku.keys())e.style.removeProperty("translate");Ku.clear()}function MN(){const e=l.gcOuverture>=0?Gx(te()):null,t=e?D("lavisFond"):null;if(!e||!t){Ku.size&&K5();return}const n=t.getBoundingClientRect();for(const o of Jn(vN)){let r=Ku.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},Ku.set(o,r),Vf(K5)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?eh(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function wN(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=te(),n=gL(t);yN(e,n.x-U.origine.x,n.y-U.origine.y,t)}const AN=60,kN=5e3;let zx="",_g=null,yc=null,rr=null,Ze=null,Vx=null,N0=null,Jx="",yl=-1/0,Og=-1/0,fa=null,Q0=!1,Z5=0,e4=0,t4=!1;const io=[],Tc=[];function Ug(){Ze&&(Ze.width=0),Ze=null,Vx=null,N0=null,Jx="",rr=null,yc=null,zx="",_g=null,yl=-1/0,Og=-1/0,fa=null,io.length=0,Tc.length=0}const CN=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function LN(){return CN()&&l.gcT>=Ge-AN?!0:(zx&&Ug(),!1)}const EN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function xL(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function n4(e,t,n){Ze||(Ze=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Ze.width=Math.max(1,Math.ceil(e*o)),Ze.height=Math.max(1,Math.ceil(t*o));const r=Ze.getContext("2d");if(!r){Ze=null;return}r.setTransform(o,0,0,o,0,0),Vx=n.peindre(r),N0=n.teinte,Jx=xL(N0(e/2,t/2)),rr&&hF(rr,n.astres),yl=Ge-1,io.length=0,Tc.length=0}const Yt=new Float32Array(8),SN={};function PN(e,t){const n=rr,{i0:o,i1:r}=lF(n,yl,e);if(yl=e,r<=o||!Ze)return;const s=Ze.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Hn(t);for(let a=o;a<r;a++){const c=n.ordre[a];N8(n,c,Yt),s.moveTo(Yt[0],Yt[1]);for(let y=2;y<8;y+=2)s.lineTo(Yt[y],Yt[y+1]);if(s.closePath(),!n.envol[c])continue;cF(n,c,Yt);const u=(Yt[0]+Yt[2]+Yt[4]+Yt[6])/4,f=(Yt[1]+Yt[3]+Yt[5]+Yt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Yt[y]-u,h[y+1]=Yt[y+1]-f;for(let y=0;y<8;y+=2){const x=(y+2)%8;p+=h[y]*h[x+1]-h[x]*h[y+1]}const m=go(u,f,d,{sorte:"ciel"},zr(uF(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||io.push({p:m,poly:h,couleur:xL(N0?N0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function TN(e){let t=0;for(const r of io)r.fin>e?io[t++]=r:Tc.push(r.p);io.length=t;const n=zu.bouchee/O;let o=0;for(const r of Tc)r.tb+r.T>e-n&&(Tc[o++]=r);Tc.length=o}function DN(e,t,n,o){t4||(Vf(Ug),t4=!0);const r=l.gcT;if((_g!==l.gcDefile||e!==Z5||t!==e4)&&(Ug(),_g=l.gcDefile,Z5=e,e4=t,zx=`${e}x${t}`),!rr){if(yc||(yc=aF(e,t,Vl(Ge),SN,E8(Oe.envol*Oe.densite),kN)),r>=Ge){for(let i=yc.next();;i=yc.next())if(i.done){rr=i.value;break}}else if(r!==Og){Og=r;const i=yc.next();i.done&&(rr=i.value)}}return fa=r,Q0=o,r<Ge||!rr?{pouls:0,peint:!1}:r>ur()&&!io.length?(Ze&&(Ze.width=0),Ze=null,{pouls:_5(),peint:!0}):((!Ze&&r<=ur()||Ze&&r<yl)&&n4(e,t,n()),!o&&Ze&&r>yl&&PN(Math.min(r,ur()),t),TN(r),{pouls:_5(),peint:!0})}const BN=[...Xr.echos,[0,vo.opacite]],RN={x:0,y:0,e:0,rot:0,u:0,vers:0},oc=new Map;function FN(e,t,n,o,r){const s=o.e*(1+Xr.etire*o.u*o.u)*n,i=o.e*(1-Xr.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,x=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(x,M):e.moveTo(x,M)}e.closePath()}function o4(e,t,n,o){const r=fa;let s=0;for(const i of t){if(o&&(r-i.p.tb<Xr.echoDes*i.p.T||!GC(i.p)))continue;const a=zC(i.p,r-o*i.p.T,n.x,n.y,RN);a&&(s||e.beginPath(),FN(e,i.poly,1,a,0),s++)}return s>0}function r4(){return!Q0&&Ze?Ze:null}function $N(e,t,n,o){const r=fa??l.gcT;if(f_(e,t,n),Ze){const s=e.globalAlpha;Q0&&(e.globalAlpha=s*(1-EN((r-Ge)/(ur()-Ge)))),e.drawImage(Ze,0,0,Ze.width,Ze.height,0,0,t,n),e.globalAlpha=s}return o&&!Q0&&io.length&&IN(e,o),Vx}function IN(e,t){for(const s of oc.values())s.length=0;for(const s of io){let i=oc.get(s.couleur);i||(i=[],oc.set(s.couleur,i)),i.push(s)}for(const[s,i]of oc)i.length||oc.delete(s);const n=Jx||io[io.length>>1].couleur,o=e.globalAlpha,r=UR();for(const[s,i]of BN)if(!(s&&!r)){if(e.globalAlpha=o*i,s){o4(e,io,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of oc)o4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function qN(){return!rr||fa===null?null:Q0?fa>=ur():dF(rr,fa)}const _N={x:0,y:0,e:0,rot:0,u:0,vers:0},j0=[...Xr.echos,[0,vo.opacite]],s4=new WeakMap;function ON(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(zu.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=NO(s.p))}return Math.min(zu.poulsMax,e+o*zu.pouls)}function UN(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)WN(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*O/Ie.palit;i<=0||(e.globalAlpha=i,Zm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){QN();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Wt((r-s.p.tb)*O/Ie.efface);if(i<=0)continue;e.globalAlpha=i,Zm(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}GC(s.p);for(let i=0;i<j0.length;i++){const[a,c]=j0[i];if(a)continue;const u=zC(s.p,r-a*s.p.T,t.x,t.y,_N);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){jN(i,a>0,s,u,f);continue}e.globalAlpha=c,Zm(e,s,u,f)}}GN(e)}e.restore()}function NN(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Qc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Wt((o-Qc)/(H8-Qc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Wx=j0.map(()=>[new Map,new Map,new Map]),vL=new WeakMap;function QN(){for(const e of Wx)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function jN(e,t,n,o,r){const s=VN(n),i=JN(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Wx[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&vL.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+Xr.etire*o.u*o.u),d=o.e*(1-Xr.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let x=0;x<y.length;x+=2){const M=(y[x]*h-y[x+1]*p)*f,b=(y[x]*p+y[x+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function GN(e){for(let t=0;t<j0.length;t++){const n=j0[t][1],o=Wx[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=$x,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?vL.get(s):void 0;u&&(e.globalAlpha=n*ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=u,e.stroke())}}}}function Zm(e,t,n,o){const r=n.e*(1+Xr.etire*n.u*n.u),s=n.e*(1-Xr.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=s4.get(t);i===void 0&&(i=PC(e.measureText(t.ch),t.corps,-t.h/2,t.h),s4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":jC(e,0,0,t.larg,t.couleur,1,hp.cueilli,t.bord??Ie.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const e2=8,i4=new WeakMap,Ed=new Map,zN=512;function VN(e){let t=i4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},i4.set(e,t)),t}function JN(e,t,n){const o=Math.max(0,Math.min(e2-1,Math.floor(n*e2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Ed.get(s),r===void 0){const i=o/(e2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Ed.size>=zN&&Ed.clear(),Ed.set(s,r)}t.crans[o]=r}return r}function WN(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*O/Ie.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=BC(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Mt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],fe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Lt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function qo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function gi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Wc=1-Nt.part,a4=Math.min(Nt.passage,Nt.part/2),i1={midi:Wc/2,crepuscule:Wc,minuit:Wc+Nt.part/2},Sd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:i1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:i1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Mt(e.haut),bas:Mt(e.bas),encre:Mt(e.encre),soleil:Mt(e.soleil)}));function ML(e){let t=0;for(;t<Sd.length-2&&e>Sd[t+1].h;)t++;const n=Sd[t],o=Sd[t+1],r=qo((e-n.h)/(o.h-n.h));return{haut:fe(n.haut,o.haut,r),bas:fe(n.bas,o.bas,r),encre:fe(n.encre,o.encre,r),soleil:fe(n.soleil,o.soleil,r)}}function Jf(e){return e<=Wc?0:Math.min(qo((e-Wc)/a4),qo((1-e)/a4))}const wL=Mt("#EEF1F5"),AL=Mt("#1E2947"),HN=fe(wL,AL,Nt.haut),YN=fe(wL,AL,Nt.horizon),kL=Mt("#141A33");function bl(e,t,n,o=0){const r=ZN(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Ng(r.haut,XN,Tt.fonceHaut*o,Tt.encreCiel),bas:Ng(r.bas,KN,Tt.fonceBas*o,Tt.encreCiel),contraste:r.contraste*(1+.15*o)}}const XN=Mt("#0F1426"),KN=Mt("#232B45"),c4=Mt(V);function Ng(e,t,n,o){if(l4(c4,fe(e,t,n))>=o)return fe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;l4(c4,fe(e,t,a))>=o?r=a:s=a}return fe(e,t,r)}function CL(e){return Ng(e,kL,Tt.nuee,Tt.encreMin)}function LL(e,t){return t<=0||e.nuit<=0?e:{...e,haut:fe(e.haut,CL(e.haut),qB(t))}}function ZN(e,t,n){const o=ML(e),{trou:r}=t;let s=fe(o.haut,Mt("#F2D6CC"),n*Vr.force),i=fe(o.bas,Mt("#F7E4DC"),n*Vr.force*.8),a=fe(o.encre,Mt("#5C1A10"),n*Vr.encre);s=fe(s,Mt("#D9D7CF"),r*.9),i=fe(i,Mt("#E6E4DD"),r*.7),a=fe(a,Mt("#0B0B07"),r);const c=Jf(e),u=Pt.contraste*(1+.6*r)*(1-Hx(t))*(1+(Nt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=fe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,HN),bas:f(o.bas,i,YN),encre:f(o.encre,a,kL),soleil:o.soleil,contraste:u,hautJour:s}}function a1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function l4(e,t){const n=a1(e),o=a1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const eQ=ML(i1.midi).haut;function Qg(e,t){const n=(a1(e.haut)+.05)/(a1(eQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Nt.suit*(1-u4(o)/u4(t))}function u4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const EL=.28,tQ=.163;function SL(e){return 1-Nt.teinte*Math.min(1,Math.max(0,e))}function xr(){const e=Ef(),t=LL(bl(U.heure,{trou:0,defi:U.etats.defi},0,e),e),n=Qg(t,EL)/SL(t.nuit);return Mt(Ne).map(o=>Math.min(255,Math.round(o*n)))}function nQ(e,t){const n=((e+t)/Nt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const fo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function oQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Hx(e){const{paliDefi:t,paliDedale:n}=Pt;return e.defi*(t+(n-t)*(e.dedale??0))}const Yx=667,Wf=375,PL=16,Ki=Math.ceil(Math.max(PL,ue.trait.long)*ue.rouge.couchee*1.3)+4,TL=4,rQ=Math.max(PL,ue.trait.long*1.5)+4;function sQ(e){return 1+ue.profondeur*(e-.5)}const iQ=Math.ceil(ue.gouttes*2*(1+ue.rideaux.part)),jg=10,c1=31,eo=(()=>{const e=gi(c1),t=gi(c1+2);return Array.from({length:iQ},()=>{const n=ue.trait.court+e()*(ue.trait.long-ue.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(ue.plans-1,Math.floor(s*ue.plans)),kz:sQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function aQ(){const e=eo.length,t=gi(c1+1),n=gi(c1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:DL(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function DL(e){return ue.coups.tous*60*(.5+e())}const U={defile:0,image:0,heure:Pt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:gi(Pt.graine+1),allure:Pt.allureCalme,largeur:Yx,hauteur:Wf,pouvoirs:{bleu:0,rouge:0},pluie:aQ(),couloirs:xq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Gg(e=Date.now()){const t=e/1e3/Pt.duree;zg=Vg!==void 0?Vg:cQ()?i1.minuit:null,U.heure=zg??t%1,U.jours=Math.floor(t)%Nt.lunaison}let zg=null,Vg;function Ure(e,t=Date.now()){Vg=e,Gg(t)}function cQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function BL(e){const{monte:t,tient:n,retombe:o}=Vr;return e<0?0:e<t?qo(e/t):e<t+n?1:1-qo((e-t-n)/o)}function lQ(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||u5()?1:0,dedale:u5()?1:0}}function uQ(){const e=U.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});U.vols.push({x:U.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function fQ(e,t){const n=U.hauteur,o=fo[e],r=Kx(n)[e].pts,s=OL(t+U.defile*o.vit,Zx(e,n))/(n/Wf);return r[Math.min(r.length-1,Math.round(s/2))].y}function dQ(){const e=U,t=gi(Pt.graine+2+l.defisGagnes),n=fn.plan,o=[.7,1,1.4][n],r=e.largeur*fn.depuis,s=Math.ceil((fn.oiseaux-1)/2)*12*o,i=Array.from({length:fn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:fQ(n+1,r-m*fn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Yx*(1-fn.depuis)+40+s),u=Math.round(fn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*fn.cime,duree:u,oiseaux:i}}function hQ(e,t,n){const o=n-t.rang*fn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=qo(r*3),c=fn.serre+(1-fn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(fn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:qo(o/14)*qo((e.duree-o)/10)}}function pQ(){const e=U;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!te()&&(e.feteAttente=fn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!Ax()?dQ():e.fete&&++e.fete.age>fn.etale+e.fete.duree&&(e.fete=null)}function mQ(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Pt.allureCalme}function gQ(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function RL(e,t){return{lx:e+2*Ki,ly:t+TL+rQ}}function FL(){const e=Math.min(2,U.largeur*U.hauteur/(Yx*Wf));return Math.min(eo.length,Math.round(ue.gouttes*e*(1+RB())))}function yQ(e){const t=e/ue.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return ue.penche+ue.sautes*n}function Jg(e,t){return qo((e-t*ue.tour)/(1-ue.tour))}function bQ(){const e=U.pluie,t=ue.coups.largeur*(.7+.6*e.alea());e.coups.push({x:U.largeur+Ki+t*.5,w:t,a:ue.coups.force*(.6+.4*e.alea()),v:ue.coups.vitesse*(.8+.4*e.alea())})}function $L(e){let t=0;for(const n of U.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function IL(e){const t=ue.rideaux.largeur,n=(e+U.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+U.image*7e-4)}function xQ(e,t){let o=0;for(let r=0;r<48;r++)o+=IL(e+(r+.5)/48*t);return o/48}function t2(e){const t=(e+.5)/ue.plans,n=ue.profondeur;return{encre:Math.min(.95,ue.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function qL(){return Math.min(eo.length,Math.ceil(FL()*(1+ue.rideaux.part))+jg)}function vQ(e){const t=U,n=t.pluie,o=1/(ue.fondu*60),r=gQ();for(const x of["bleu","rouge"])t.pouvoirs[x]+=Math.max(-o,Math.min(o,r[x]-t.pouvoirs[x]));const s=yQ(t.image),i=.55+.45*K6(),a=(Hb()-X.penteMin)/(X.penteMax-X.penteMin),c=ue.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=RL(t.largeur,t.hauteur),d=te();!d&&--n.prochainCoup<=0&&(bQ(),n.prochainCoup=DL(n.alea));for(const x of n.coups)x.x-=x.v;n.coups.length&&(n.coups=n.coups.filter(x=>x.x+2.5*x.w>-Ki)),d&&(n.coups=[]),n.rideau+=s*1.7+ue.emport*e;const h=FL(),p=xQ(-Ki,u),m=d?0:ue.flotte.ampleur*.55,g=Math.PI*2/(ue.flotte.rythme*60),y=qL();for(let x=0;x<y;x++){const M=eo[x],b=Jg(t.pouvoirs.bleu,M.tour),w=Jg(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,k=n.x[x]*u-Ki,E=n.coups.length?$L(k):0,L=1.7*(1+2*ue.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+ue.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,B=A*L+w*i*T,R=A*(S-P*L)-w*i*c*T,F=A*(1+ue.profondeur*(1.2*M.z-.6))+w,_=R+(b*ue.bleu.remonte-F*ue.emport)*e,$=n.x[x]+_/u,G=n.y[x]+B/f;n.x[x]=$-Math.floor($),n.y[x]=G-Math.floor(G),n.bleu[x]=b,n.rouge[x]=w,n.couche[x]=B>.01?R/B:0;const N=ue.rideaux.part*(IL(n.x[x]*u-Ki)-p);n.vis[x]=Math.max(0,Math.min(1,(h*(1+N)+jg/2-x)/jg))}}function MQ(){const e=U;e.image++;const t=1/(Pt.passage*60),n=lQ();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Vr.monte+Vr.tient+Vr.retombe&&(e.coupAge=-1)),e.allure+=(mQ()-e.allure)*Pt.lissage;const o=e.allure*(1-Pt.freinDefi*e.etats.defi);e.defile+=o,e.heure=zg??e.heure+1/(Pt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Nt.lunaison);const r=Ax();BB(Jf(e.heure),e.largeur,e.defile,r),!te()&&e.alea()<Pt.vols/3600&&!r&&uQ();for(const s of e.vols)s.x-=.35+o*fo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),pQ(),vQ(o),wq(e.couloirs)}let Er=null;function Xx(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function f4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Pd=null;function Kx(e){if(Pd&&Pd.H===e)return Pd.plans;const t=gi(Pt.graine),n=fo.map((o,r)=>{const s=oQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Pd={H:e,plans:n},n}const wQ=14,AQ=e=>(30+150*(1-Pt.brume))*(e/375),kQ=()=>.06+.3*(1-Pt.brume);function CQ(e){return 1+Pt.flou*e.flouMul*.5}function LQ(e,t,n){const o=CQ(e),r=Xx(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])f4(i,a,h,0,n),i.fill();const c=wQ,u=AQ(n),f=kQ(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])f4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const x=i.createLinearGradient(p,0,p+m,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,`rgba(0,0,0,${g})`),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function EQ(e,t){if(Er&&Er.W===e&&Er.H===t)return Er;const n=Xx(e,t);if(!n)return null;let o=Er&&Er.H===t?Er.masques:null;if(!o){const r=Kx(t);o=[];for(let s=0;s<fo.length;s++){const i=LQ(fo[s],r[s],t);if(!i)return null;o.push(i)}}return Er={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Er}let Td=null;function _L(e){if(Td&&Td.H===e)return Td.m;const t=e/Wf,n=Kx(e),o={vit:fo.map(r=>r.vit),periode:fo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Td={H:e,m:o},o}function Zx(e,t){return fo[e].periode*(t/Wf)}const OL=(e,t)=>(e%t+t)%t;function Hc(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Zx(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-OL(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Lt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let n2=null;const o2=new WeakMap;function UL(e){if(!o2.has(e)){if(!n2){const t=Xx(160,160);if(!t)return null;const n=gi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);n2=t[0]}o2.set(e,e.createPattern(n2,"repeat"))}return o2.get(e)??null}const SQ=Mt(di),PQ=Mt(Nl);function NL(e,t,n,o){const r=U.pluie,s=qL(),{lx:i,ly:a}=RL(t,n),c=A=>r.x[A]*i-Ki,u=A=>r.y[A]*a-TL,f=(A,k,E=1)=>{const L=c(A),P=u(A);e.moveTo(L,P),e.lineTo(L-r.couche[A]*k*E,P-k)},d=gq(),{x:h,y:p}=U.origine,m=A=>!!d?.dedans(c(A)-h,u(A)-p,eo[A].l*eo[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=nC();if(y>=1)return;const x=y>0?A=>r.vis[A]*(1-Jg(y,eo[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<ue.plans;A++){const{encre:k,epaisseur:E}=t2(A);e.lineWidth=E,e.strokeStyle=Lt(o,k),e.beginPath();for(let L=0;L<s;L++){const P=eo[L];P.plan===A&&x(L)===1&&g(L)&&!m(L)&&f(L,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Lt(o,k*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const P=eo[L];P.plan===A&&x(L)===1&&g(L)&&m(L)&&f(L,P.l*P.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const k=x(A);if(k<=0||k>=1||!g(A))continue;const E=eo[A],{encre:L,epaisseur:P}=t2(E.plan),S=m(A)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=Lt(o,L*k*S),e.beginPath(),f(A,E.l*E.kz,S),e.stroke())}if(U.pouvoirs.bleu<=0&&U.pouvoirs.rouge<=0)return;const M=fe(o,SQ,ue.pigment),b=fe(o,PQ,ue.pigment),w=ue.bleu.point;e.strokeStyle=Lt(b,ue.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&x(A)===1&&f(A,eo[A].l);e.stroke(),e.fillStyle=Lt(M,ue.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||x(A)!==1)continue;const k=c(A),E=u(A);e.moveTo(k+w,E),e.arc(k,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const k=r.bleu[A],E=r.rouge[A],L=x(A);if(L<=0||k===0&&E===0||(k===1||E===1)&&L===1)continue;const P=eo[A],S=t2(P.plan),T=1-k-E,B=fe(fe(o,M,k),b,k<1?E/(1-k):0),R=L*(T*S.encre+k*ue.bleu.encre+E*ue.rouge.encre),F=P.l*(T*P.kz+E);F>.3&&(e.strokeStyle=Lt(B,R),e.lineWidth=T*S.epaisseur+k*.7+E*.9,e.beginPath(),f(A,F),e.stroke()),k>0&&(e.fillStyle=Lt(B,R),e.beginPath(),e.arc(c(A),u(A),Math.max(.35,w*k),0,7),e.fill())}}function TQ(e,t,n,o){const r=t.k;e.strokeStyle=Lt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=U.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function DQ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=hQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Lt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function QL(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Wc));return{sx:e*.72,sy:t*(.42-.22*o+.3*Jf(n)),mx:e*.2,my:t*.2}}function BQ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function RQ(){return!!l.dlLab||Ax()||l.gcOuverture>=0}function FQ(){const e=te()?0:BL(U.coupAge),t=bl(U.heure,U.etats,e,Ef());return[...t.bas,...t.encre,255*Hx(U.etats),...i_(l,qN())]}function $Q(e){return e<.7?qo(e/.7):qo((1-e)/.3)}function jL(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Yc(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=jL(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Lt(r,.55*Pt.brume*$Q(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function IQ(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),NL(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function qQ(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=jL(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Yc(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function _Q(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=fo[n],d=U.defile*f.vit,h=fe(r,s,Math.min(1,i*f.prof));if(a){const w=OF(n,o);if(w<=0)return;Hc(e,t,n,d,h,0,w),Yc(e,f,c,u,r,w);return}const p=_L(u),m=u/Ag,g=_F(n,o,c,u,Hq(p,n)*m);if(!g)return;if(g.sec){Hc(e,t,n,d,h),Yc(e,f,c,u,r);return}const y=ge.monts,x=fe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=fe(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:Zx(n,u),crete:w=>Wq(p,n,w/m)*m,perle:M,grain:null};Hc(e,t,n,d,x,0,1,w=>g_(w,c,u,{...b,grain:UL(w)},g)),Yc(e,f,c,u,r,g.brume)}function GL(e,t,n,o,r,s,i,a){const c=U,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:x,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,Lt(g)),w.addColorStop(1,Lt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Jf(c.heure),{sx:k,sy:E,mx:L,my:P}=QL(n,o,c.heure);if(A<.99&&(e.fillStyle=Lt(fe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(k,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Nt.lueur>0){const T=Nt.lueurPortee*p,B=e.createRadialGradient(L,P,6*p,L,P,T);for(let R=0;R<=8;R++)B.addColorStop(R/8,Lt(G0,.55*Nt.lueur*m*Math.pow(1-R/8,2)));e.fillStyle=B,e.fillRect(L-T,P-T,T*2,T*2)}const S=fe(y,x,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=Lt(fe(S,G0,m)),BQ(e,L,P,16*p,nQ(c.jours,c.heure)),e.fill(),H2(e,n,o,u,p,1),Hc(e,t,1,c.defile*.04,fe(y,x,Math.min(1,b*.35)),o*.7),zB(e,n,o,u,CL(g),a,c.defile,c.image),i8(e,u,p,0,y,c.defile,f),w}const r2=8;function OQ(e,t,n,o,r,s,i){const a=U,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Jf(a.heure),{sx:y,sy:x,mx:M,my:b}=QL(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,k=fe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=fe(fe(f,d,Math.min(1,p*1.7)*(1-r*.7)),G0,c),P=Nt.lueurPortee*m;return{peindre:S=>GL(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const B=(Math.min(r2-1,Math.floor(Math.max(0,T/n)*r2))+.5)/r2;let R=fe(u,f,B);w>0&&Math.hypot(S-y,T-x)<w&&(R=fe(R,k,E));const F=Math.hypot(S-M,T-b);return c>.01&&Nt.lueur>0&&F<P&&(R=fe(R,G0,.55*Nt.lueur*c*Math.pow(1-F/P,2))),F<16*m&&(R=L),R},astres:{sx:y,sy:x,rs:w,mx:M,my:b,rl:A}}}function UQ(e,t,n){if(t<1||n<1)return;const o=EQ(t,n);if(!o)return;const r=U,s=te(),{trou:i}=r.etats,a=Hx(r.etats),c=a/Pt.paliDedale,u=s?0:BL(r.coupAge),f=Ef(),d=bl(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,x=$_(n,r.defile,()=>_L(n),s),M=LN()?DN(t,n,()=>OQ(o,t,n,u?bl(r.heure,r.etats,0,f):d,c,i,f),s):null,b=u_(e,t,n,r.origine,ON(M?.pouls??0,s));if(b?.couvre){e.save(),d_(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Tt.defi*r.etats.defi),k=$B(A,w),E=M?.peint?$N(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):GL(e,o,t,n,d,{lueurs:k,attenue:A},{ef:c,et:i},f),L=l.gcPhase==="retour"?hs():null;for(let T=0;T<fo.length;T++){const B=fo[T];if(L!==null)_Q(e,o,T,L,m,g,y,s);else if(!x)Hc(e,o,T,r.defile*B.vit,fe(m,g,Math.min(1,y*B.prof))),Yc(e,B,t,n,m);else if(!x.parti[T]){const F=fe(m,g,Math.min(1,y*B.prof)),{dec:_,opacite:$}=x,G=r4();Hc(e,o,T,_[T],F,0,$[T],null,G),G?qQ(e,o,B,m,$[T],G):Yc(e,B,t,n,m,$[T])}const R=fe(m,g,Math.min(1,y*(B.prof+.25)));for(const F of r.vols)F.plan===T&&TQ(e,F,n,R);r.fete&&r.fete.plan===T&&DQ(e,r.fete,fe(m,g,Math.min(1,y*(B.prof+.25)*fn.encre))),T===0?(H2(e,t,n,k,w,.35),i8(e,k,w,1,m,r.defile,A)):T===1&&H2(e,t,n,k,w,.12)}const P=y/(1-a)*mn.encre;if(Pq(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:fo.map(T=>Lt(fe(m,g,Math.min(1,P*T.prof)))),image:r.image}),!s){const T=fe(fe(m,g,Math.min(1,y*1.8)),Qh,.5*IB(k)),B=x?r4():null;B?nC()<1&&IQ(e,o,T,B):NL(e,t,n,T);const R=fe(m,g,Math.min(1,y/(1-a)*1.8));Tq(e,r.couloirs,r.origine.x,r.origine.y,F=>Lt(R,F))}const S=UL(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),b){NN(e,s),UN(e,b.sphere,s);const T=Lx(l,s);P_(e,t,n,b.sphere,T),h_(e,b,t,n,Lt(g)),T_(e,t,n,b.sphere,T)}if(bN(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*Vr.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*Vr.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}L!==null?y_(e,t,n,L,p,m,G0,s):b&&iC(e,b,t,n),e.restore()}const G0=Mt(Ne),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Hl(){return ZD(l.smokeTimer,l.agite,l.penche)}function NQ(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function QQ(e){const[t,n]=iB(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function jQ(e){const t=Hl(),[n,o]=e==="queue"?QQ(t.queue):aB[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function d4(e,t,n,o,r){const[s,i]=jQ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function GQ(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),d4("queue",o.queue,Pe.vie,Pe.eventail,n);const r=NQ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);d4(r.de,o.filPointe,i,a,n)}function xl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function ev(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function zL(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function VL(e){return 1-ev((xl(e)-zL(e))/Pe.bascule.fondu)}function JL(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function zQ(e){return ev(JL(e))}function VQ(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=zL(n);if(xl(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=tv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,WL(n))-i),a:bp*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(xl(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function JQ(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function WQ(e){return U.pluie.coups.length?$L(e+(U.largeur-l.width)/2):0}function HQ(){if(te())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?JQ(n):xl(n),e.depart),r=WQ(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=ev(JL(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function tv(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(xl(e),Pe.courbe))*WL(e)*(1-Pe.bascule.amincit*(1-VL(e)))}function YQ(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function WL(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(xl(e),t.depart)*(2*r-1)}function XQ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let x=y.x-g.x,M=y.y-g.y;const b=Math.hypot(x,M);b<1e-6?(x=-1,M=0):(x/=b,M/=b);const w=r[m],A=tv(w)/2;s.push([w.x-M*A,w.y+x*A]),i.push([w.x+M*A,w.y-x*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Dt=Et;function HL(e,t){const n=Dt;Dt=e;const o=t();return Dt=n,o}function Ko(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=zb(e),s=Vb(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Dt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Dt=h/n;const p=t();return l.birdX=f,l.birdY=d,Dt=h,p}function YL(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return _h(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return _h(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Dt+n)*(Dt+n)}function XL(){const{birdX:e,birdY:t}=l,n=Dt*.7;return[[e,t],[e-Dt,t],[e+Dt,t],[e,t-Dt],[e,t+Dt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function nv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??pe,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of XL())if(z2(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||z2(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function KQ(e){const t=Q6(e);for(const[n,o]of XL())if(z2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function ov(e){return Cf(e,l.height).some(([t,n,o,r])=>_h(l.birdX,l.birdY,Dt,t,n,o-t,r-n))}function h4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Dt+t)*(Dt+t)}function ZQ(e,t){return _h(l.birdX,l.birdY,Dt,e.x-t,(e.y??0)-t,t*2,t*2)}function KL(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??pe;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Re()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Re()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function ej(){Ai("ramassable");const e=l.width+22;l.relic={x:e,y:KL(e,13),s:13,bob:0,rot:0}}function tj(){Ai("ramassable");const e=l.width+22;l.braise={x:e,y:KL(e,11),s:11,bob:0,rot:0}}const Wg={taille:15,pousse:2.4};function nj(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Wg.taille}function oj(e){if(!Ko(e,()=>YL(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Et+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ts(e),e.vx0=r*Wg.pousse,e.vy0=s*Wg.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function rj(){if(l.svPhase==="none"){jb(l)||(l.svTimer--,l.svTimer<=0&&sj());return}l.svT++,l.svPhase==="salve"&&l.svT>=dn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=dn.repit&&(l.svPhase="none",l.svT=0,Af(l,"sv"))}function sj(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Ga(),Cp()}function ij(){return l.svPhase==="repit"}function aj(e){return Math.max(dn.intervalleMin,Math.round(e/dn.cadence))}function cj(){return Math.max(dn.mecheMin,v8(Gn(dn.pres,dn.loin)))}function lj(e){const t=e<dn.carrees,n=t?e/dn.carrees:(e-dn.carrees)/(1-dn.carrees),o=n<dn.gigognes?"gigogne":n<dn.gigognes+dn.muettes?"muette":"simple";return{carree:t,variante:o}}function uj(e,t,n,o,r=dn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function fj(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const p4={meche:cj,hauteur:(e,t)=>uj(e,fj(),t,l.height-t)};function dj(){Ai("decor");const{carree:e,variante:t}=lj(Re());e?Wd(t,p4):Jd(t,p4)}function hj(){l.bouOn=!1,l.bouT=0,l.bouPh=0,MB()}function pj(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=X.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function ZL(){hx()&&pj()}function Hg(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function mj(e){return HL(X.r,()=>Ko(e,()=>e.t==="gate"?nv(e):ov(e)))}function eE(e){const t=e.w??pe,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Cf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function rv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:WT})}function gj(e){const[t,n]=eE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Wb(Math.atan2(n-l.birdY,t-l.birdX),.75),C0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function yj(e,t){const n=e.w??pe,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(nk(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function tE(e,t){const[n,o]=eE(e),r=t.length;e.t==="couloir"?dg(e,t):yj(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(X.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),n3(a.x,a.y??0),n3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;C0(n,o,s,0,1),Wb(Math.atan2(o-l.birdY,n-l.birdX),1),Yb(n,o,X.trophMur),rv(X.ptsMur,n,o)}function bj(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ts(e),e.tnTouche=1,e.vx0=t*X.push,e.vy0=n*X.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*X.r,s=l.birdY+n*X.r,i=!e.bouCompte&&e.bouLife===void 0;Wb(Math.atan2(n,t),i?.6:.25),C0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Yb(r,s,X.trophObjet),rv(X.ptsObjet,r,s))}function xj(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||es(t)||br(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&mj(t)&&gj(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=X.r+Hg(t);r>=s||bj(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function vj(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function Mj(){const e=bB().length,t=Math.min(X.popRMax,X.popR0+X.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||es(o)||br(o)||!vj(o))continue;if(o.t==="couloir"||o.t==="gate"){HL(t,()=>Ko(o,()=>o.t==="gate"?nv(o):ov(o)))&&tE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Hg(o))continue;if(i<t*X.popDetruit){o.dead=!0,C0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Yb(o.x,o.y??0,X.trophObjet),rv(X.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ts(o),o.tnTouche=1;const a=1-i/(t+Hg(o));o.vx0=r/i*X.push*(.8+.9*a),o.vy0=s/i*X.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,X.popRepit),Xb(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;C0(l.birdX+Math.cos(r)*X.r,l.birdY+Math.sin(r)*X.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/X.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function wj(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Xb(.4)):(l.bouPh+=X.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/X.dur),xj(),l.bouT<=0&&(l.bouOn=!1,Mj())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=X.fisDur&&tE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));vB()}function Aj(){l.slowWave=Ut.dur,l.slowGraine=Math.random()}function vl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function l1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ut,a=l.height,c=vl(e/i)*vl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function nE(e){const{veines:t,veineL:n}=Ut,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function oE(){return Ut.dur-l.slowWave}const kj=new Set(["mote","dislo","bcercle","betoile","batt"]);function rE(e,t,n,o){return vl((l.width-e)/n)*vl(t/o)}function Cj(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||kj.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of fs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??pe),a=rE(o.x,i,Ut.ecluseAmont,Ut.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??pe,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=m4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=sa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:m4(r,i,c)})}return{ecluses:t,cailloux:n}}function m4(e,t,n){const o=n+Ut.caillouPad;return rE(e,t,o*Ut.caillouAmont,o*Ut.caillouAval)}function Yg(e,t,n,o,r){return e<t?vl(1-(t-e)/o):e>n?vl(1-(e-n)/r):1}function Xg(e,t,n){const o=Ut;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Yg(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Yg(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:sv(t,r,n)}}function Lj(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ut.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function sv(e,t,n){const o=Ut;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Yg(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function sE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ut,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function Ej(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ut,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function Sj(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ut,r=Ej(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=oE();let p=f;for(let x=0;x<3;x++)p=f-l1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+l1(p,u,h),y=Xg(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:sE(nE(p),m,h)*sv(u,f+y.y-g,e)})}}function Pj(e,t){const{caillouPousse:n,caillouPousseR:o}=Ut;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function Tj(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Ut,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=oE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=nE(g.ligne),x=Xg(g.ligne+l1(g.ligne,g.hx,m),g.hx,t),M=Lj(h*(u+(f-u)*y)*x.vite,p,x.serre),b=M.u;let w=g.hx+b,A=g.x+b;const k=w>l.width;k&&(w-=l.width,A-=l.width);const L=Xg(g.ligne+l1(g.ligne,w,m),w,t).y-g.hy,P=k?L:Math.max(-2,Math.min(Ut.glisse,L));g.y+=P,g.x=A,g.hx=w,g.hy+=P,g.lum=sE(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,T=g.y-l.birdY,B=S*S+T*T;if(e&&B<d&&B>.01){const R=Math.sqrt(B),F=(1-R/r)*s;g.vx+=S/R*F,g.vy+=T/R*F}e&&Pj(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=sv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function Dj(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=Cj();e&&(Sj(t),l.slowWave--),Tj(e,t)}const iE=Math.PI/180;function Bo(e,t=0,n=1){return e<t?t:e>n?n:e}function g4(e){const t=Bo(e);return t*t*(3-2*t)}function Gp(e=We.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Jt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Bo(1-(o-n)/Math.max(1,r-n))*t.fade}function Bj(e){return We.loin*Math.pow(We.pres/We.loin,Bo(e))}function aE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return We.pressent*Math.min(1,l.tnWarn/jd);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(We.pressent+(1-We.pressent)*Gp())}function cE(e=!1){return e?aE():l.peur.effroi}function Rj(e,t,n=!1){const o=cE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Jt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return lE(e,t,a/u,c/u,o)}function lE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const Zu=["Non","!"],u1=.3,uE=5,fE=3.5,dE=Fb,sr=3,y4=56,b4=20;function Kg(e,t,n,o){return e*(t+n+o*u1)+Math.max(0,e-1)*2*o*u1}function Fj(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*u1,i:1}),s+=t+n+3*o*u1;return r}function hE(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function x4(e){if(Math.cos(e)<-.9)return!1;const t=dE+hE(e,y4,b4)+We.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=sr+y4/2,s=sr+b4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function $j(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*We.eventail*iE;let c=a;if(!x4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&x4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function Ij(e=Math.random){const{peur:t}=l;t.effroi+=(aE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Gp();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Bj(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<We.maxi&&$j(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<We.duree)}}function qj(e,t,n,o){const r=Bo(e.age/We.duree),s=1+We.grossit*e.p,i=We.corps*s,a=t*s+2*uE,c=i+2*fE,u=1-Math.pow(1-r,3),f=g4(e.age/5),d=dE+hE(e.a,a,c)*f+We.elan*e.loin*u;return{x:Bo(e.x+Math.cos(e.a)*d,sr+a/2,n-sr-a/2),y:Bo(e.y+Math.sin(e.a)*d,sr+c/2,o-sr-c/2),l:a,h:c,corps:i,echelle:f*(1+We.rebond*Math.sin(Math.PI*Bo(e.age/11))),rot:e.penche*We.penche*iE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-g4((r-.6)/.4))}}function _j(e){return e<=0?0:e<.34?1:e<.67?2:3}function pE(e,t,n,o){const r=We.corps+2*fE,s=t-18-r<sr,i=e+12+n>o-sr;return{x:Bo(i?e-12-n/2:e+12+n/2,sr+n/2,o-sr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Oj=uE;function Uj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Bo(r-c-5,0,7);if(u<1.5)return null;const f=a?Bo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Bo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function z0(e,t=0,n=1){return e<t?t:e>n?n:e}function s2(e){const t=z0(e);return t*t*(3-2*t)}function Nj(){return l.injecting||l.dlLock?0:Gp(qt.portee)}function Qj(e){return qt.videLoin*Math.pow(qt.videPres/qt.videLoin,z0(e))}function jj(e){return qt.cadLoin*Math.pow(qt.cadPres/qt.cadLoin,z0(e))}function Gj(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Jt()*1.5,r-Fb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function zj(){return Math.floor(qt.plafond*l.avale.entree)}function Vj(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Nj();o>0&&n.entree===0&&(n.entree=l.souffle);const r=zj(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Qj(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=qt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/jj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<qt.maxi&&(n.charge=Math.max(0,n.charge-1),Gj(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<qt.chute)}function Jj(e){const t=z0(e.age/qt.chute),n=Jt()*rn.dessin*.7,o=qt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+qt.tours*2*Math.PI*Math.pow(r,1.2),a=s2(e.age/5)*(1+.3*Math.sin(Math.PI*z0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=Fb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:qt.corps*(1+qt.grossit*e.q),echelle:a*(1-.85*s2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-s2((t-.82)/.18)}}function mE(e){return`−${e}`}function Wj(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-qt.corps,o),texte:mE(t.perdu)}}function iv(e,t=0,n=1){return e<t?t:e>n?n:e}function gE(){return Jt()*rn.dessin*1.3}function Hj(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=gE()+_n.plein,o=Math.max(n+1,_n.portee*Jt());return Math.pow(iv(1-(t-n)/(o-n)),_n.monte)*e.fade}function Yj(e){const t=l.happe;t.age++;const n=Hj(),o=n>t.e,r=o?_n.tension:_n.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-_n.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=iv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Xj=-3;function Kj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Xj,g=h,y=Math.hypot(m,g)||.001,x=p*Math.pow(Math.max(0,(m*t+g*n)/y),_n.partie)*Math.min(1,y/8);let M=o*_n.longueur*x;if(M>0){const A=Math.max(0,r-s-_n.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*_n.pince*f*x*(.4+.6*iv(M/10));return w-=_n.courbe*M*M/28,a||(w+=_n.onde*f*x*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function Zj(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Kj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:gE(),age:o.age,reduit:t})}const eG=9;function tG(){l.serieAge=0,w$()}function nG(){l.smoke.push({x:l.birdX-eG,y:l.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function oG(){const e=l.serieAge;e<0||(e%Pm.ecart===0&&nG(),l.serieAge=e+1>(Pm.bouffees-1)*Pm.ecart?-1:e+1)}function rG(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function sG(e){const t=(e%nn.cadence+nn.cadence)%nn.cadence/nn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function iG(e){return 1+nn.ampleur*sG(e)}const v4=8;function aG(e){const t=[];for(const n of[0,nn.anneau*nn.second]){const o=(e-n)/nn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:v4+(nn.rayon-v4)*r,encre:nn.encre*(1-rG(o)),trait:nn.trait*(1-.6*o)})}return t}const cG=Math.ceil(nn.anneau*(1+nn.second));function yE(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const M4=8;function lG(e){const t=e/Nn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:M4+(Nn.rayon-M4)*n,encre:Nn.encre*(1-yE(t)),trait:Nn.trait*(1-.6*t)}}function uG(e){return e<0||e>=Nn.rentre?null:yE(e/Nn.rentre)}function fG(e){return e>=Nn.yeuxApres&&e<Nn.yeuxApres+Nn.yeux}const dG=Math.max(Nn.anneau,cG,Nn.rentre,Nn.yeuxApres+Nn.yeux);function i2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function bE(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Dh;if(e<t){const g=i2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*i2(h),a:f*(h<d?1:1-i2((h-d)/(1-d)))}}function hG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pG(){if(hG())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const bc=[];function mG(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function xE(){const e=l.coeursPerdus;for(;bc.length>e.length;)bc.shift()?.remove();for(;bc.length<e.length;)bc.push(mG());e.forEach((t,n)=>{const o=bE(t.age),r=bc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function gG(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Dh.elan&&(t.glisse+=Dh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>bE(t.age)!==null)}(bc.length||l.coeursPerdus.length)&&xE()}function av(){l.coeursPerdus=[],xE(),fR()}const yG=8;function vE(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>yG,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,x=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let k=Math.max(0,Math.floor(m-b));k<=Math.min(t-1,Math.ceil(m+b));k++){const E=A*t+k;(k-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,x.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),k=g-Math.floor(w/2);for(let E=Math.max(0,k);E<Math.min(n,k+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const P=E*t+L;c(P)&&(a[P]=y,x.push(P))}}u.push(x),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,x=1/0,M=-1/0,b=-1/0;for(const L of h){const P=L%t,S=Math.floor(L/t);m+=P,g+=S,P<y&&(y=P),S<x&&(x=S),P>M&&(M=P),S>b&&(b=S)}const w=h.length||1,A=m/w+.5,k=g/w+.5;let E=0;for(const L of h){const P=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-k);P>E&&(E=P)}return{pixels:h,cx:A,cy:k,rayon:E+.5,x0:y,y0:x,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function bG(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const xG=2;function ME(e,t=1024){const n=xG,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function vG(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Zg(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(vG(e,t,n,o,r)),i.putImageData(a,0,0),s}function wE(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const oh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function MG(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-ze.lancer*(1-Math.exp(-r/ze.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=oh(1-o/ze.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(oh(o/.14),oh((1-o)/.45))}}function AE(e){return e*ze.ecart}function wG(e){return AE(Math.max(0,e-1))+ze.effrite+ze.vie[1]}const AG={cote:40,haut:220,bas:20};function a2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const f1=new Set;function kG(){for(const e of f1)e.boucle.stop(),e.cv.remove();f1.clear()}function CG(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kE(e,t,n){if(CG())return!1;const o=TC(e,AG);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=vE(a,i,o.ch,f,{forme:"rond",petite:ze.petite*s,grande:ze.grande*s},Math.random),h=wE(a,i,f,o);if(!h||!d.length)return!1;const p=ME(d),m=Zg(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const B=S.cx/s,R=S.cy/s,F=bG(S.cy,o.lignes),_=o.lignes[F],$=_?(_.haut+_.bas)/2/s:R,G=(o.gauche+o.droite)/2/s,N=Math.atan2(R-$,B-G)+(Math.random()-.5)*.8,Y=ze.eclat[0]+Math.random()*(ze.eclat[1]-ze.eclat[0]),W=Math.max(1.2,2*S.rayon/s),oe=oh((W-ze.petite)/Math.max(.5,ze.grande-ze.petite));g.push({b:{x:B,y:R,d:W,depart:AE(F)+Math.random()*ze.effrite,vie:ze.vie[0]+Math.random()*(ze.vie[1]-ze.vie[0]),ex:Math.cos(N)*Y,ey:Math.sin(N)*Y,vitesse:ze.montee*(.7+.6*oe)*(.85+.3*Math.random()),balance:ze.balance*(.5+.5*oe)*(.7+.6*Math.random()),rythme:ze.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,x=pn(a2("--muted"),ze.cerne.gris),M=pn(a2("--bad"),ze.cerne.faux),b=a2("--surface"),w=pn(b,ze.reflet),A=pn(b,0),k=wG(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:B,faux:R}of g){const F=MG(S,E);if(!F)continue;const _=S.d*F.s/2;if(F.encre>0){r.globalAlpha=F.encre;const Y=T.x1-T.x0+1,W=T.y1-T.y0+1,oe=Y/s*F.s,le=W/s*F.s;r.drawImage(m,B.x,B.y,Y,W,F.x+(T.x0/s-S.x)*F.s,F.y+(T.y0/s-S.y)*F.s,oe,le)}if(y(T)||F.cerne<=0)continue;r.globalAlpha=.9*F.cerne;const $=F.x-.36*_,G=F.y-.4*_,N=r.createRadialGradient($,G,0,$,G,_*.6);N.addColorStop(0,w),N.addColorStop(.6,w),N.addColorStop(1,A),r.fillStyle=N,r.beginPath(),r.arc(F.x,F.y,_,0,Math.PI*2),r.fill(),r.strokeStyle=R?M:x,r.lineWidth=.75,r.beginPath(),r.arc(F.x,F.y,Math.max(.1,_-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Ci({step(){E+=1e3/Wn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<k?!0:(P.boucle.stop(),P.cv.remove(),f1.delete(P),!1)},draw:L}),DC(o,n),L(),f1.add(P),P.boucle.start(),!0}let ve=null,CE=null,zp=0,Is=0,Vp=!1,d1=1,ey=[],rh=0;const LE=560,EE=320,LG=LE+EE,SE=1e3;function V0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function EG(e,t){RE(),zp=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();CE=o,ve=document.createElement("div"),ve.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=ul(t),s.style.setProperty("--mult-l",`${TG(t)}ch`),ve.append(r,s),ve.classList.add("descente"),t>1&&ve.classList.add("withmult","porte");const i=ve;setTimeout(()=>i.classList.remove("descente"),Ph.descente+100),document.body.appendChild(ve);const a=ve.getBoundingClientRect().width;V0(ve,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function SG(){return ve}function PE(e,t){ve&&(ve.classList.add("en-paire"),V0(ve,e,t))}function PG(e){if(!ve)return;const t=e.getBoundingClientRect();t.width>0&&PE(t.left+t.width/2,t.top)}function TG(e){return Math.max(ul(Math.max(1,e)).length,...ak.map(t=>ul(t).length))}function DG(e){if(!ve)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();ve.offsetWidth,V0(ve,n.left+n.width/2,n.top)}function BG(){return CE}function RG(){ve?.classList.add("withmult")}function TE(e){if(Vp){d1=e;return}const t=ve,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=ul(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Jp()&&(n.offsetWidth,n.classList.add("saut"))}const DE=840;function Jp(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function FG(e){cv(),ve&&(Vp=!0,ey=[setTimeout(()=>lv(e,!0),Ph.descente+Ph.lecture)])}function cv(){for(const e of ey)clearTimeout(e);ey=[],Vp=!1,d1=1}function $G(e){BE(e),cv();const t=ve,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(lv(e),!0)}function lv(e,t=!1){const n=ve,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++rh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(ve!==n||r!==rh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Vp=!1;const f=d1;d1=1,f>1&&TE(f)};if(Jp()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(ve!==n||r!==rh)return;const f=Math.min(1,(performance.now()-c)/DE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function IG(){ve?.classList.add("acquis")}function BE(e){zp=Math.max(0,Math.floor(e))}const qG=620;function _G(e){const t=ve,n=t?.querySelector("b");if(!t||!n)return;const o=o6(zp,e),r=parseInt(n.textContent??"",10)||0;if(Is&&cancelAnimationFrame(Is),Is=0,Jp()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),w4(n,{nombre:5,retard:80,teinte:"faux"}),w4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(ve!==t)return;const a=Math.min(1,(performance.now()-s)/qG),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Is=a<1?requestAnimationFrame(i):0};Is=requestAnimationFrame(i)}function OG(e){const t=ve?.querySelector("b");t&&(t.textContent=String(e))}const Bn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function w4(e,t={}){if(Jp())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Bn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Bn.min+Math.pow(Math.random(),1.6)*(Bn.max-Bn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Bn.eclatMin+Math.random()*(Bn.eclatMax-Bn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Bn.monteeMin+Math.random()*(Bn.monteeMax-Bn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Bn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Bn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Bn.etalement+50)}}function UG(){if(!ve)return;const e=ve;ve=null,kE(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},SE)}function RE(){Is&&cancelAnimationFrame(Is),Is=0,cv(),rh++,zp=0,ve&&(ve.remove(),ve=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function NG(e){if(!ve){e();return}const t=ve;ve=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,V0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,V0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},EE)},LE)}const at={setMult:TE,start:EG,toEl:DG,origine:BG,showMult:RG,porterFerveur:FG,valider:$G,fondre:lv,miser:BE,entamer:_G,acquire:IG,setValue:OG,bloc:SG,placer:PE,suivre:PG,evaporate:UG,kill:RE,home:NG};function FE(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function A4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const $E=e=>Math.min(5,Math.max(1,e));function IE(e){return Mf(Math.round($E(e.p)))}function qE(e){return e.mode==="ressort"?e.cible:IE(e)}function QG(e,t,n){e.v=t,e.cible=Mf(Math.round($E(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function jG(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Wp(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const k4=4;function GG(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/k4;for(let i=0;i<k4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Wp(e,e.cible),!1):!0}function zG(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const VG=1/60;let Qe=FE(),ty=null,e0=!1,J0=!1,ny=1,Hp=0,oy=[],_E=()=>{},Dc=null,c2=0,C4=0,rc=1,Ms=[],ir=0;function uv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const fv=()=>Hp*nt.repere,t0=()=>nt.ecart;function JG(e){ne(e),oy=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),oy.push({el:n,u:t})}}function WG(){const e=D("tiLuCorps");e&&!uv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(nt.vibre)}catch{}}function OE(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Wu(e)),n&&(n.textContent=ul(S0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Wu(e)}, mise ${ul(S0(e))}`)}function W0(){const e=fv();for(const n of oy){const o=zG(n.u,Qe.p,nt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/nt.fondu),i=e-o.y*t0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=IE(Qe);t!==ny&&(ny=t,OE(t),WG(),_E(t))}function sh(){ty??=Ci({step:()=>GG(Qe,VG,nt.raideur,nt.amorti),draw:W0}),ty.start()}function ry(e){if(QG(Qe,e,nt.elan),uv()){Wp(Qe,Qe.cible),W0();return}sh()}function HG(e,t){const n=e-t.getBoundingClientRect().top,o=nt.rayon,r=Math.max(-1,Math.min(1,(fv()-n)/(o*t0())));return Mf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function YG(e){e.addEventListener("pointerdown",n=>{if(!(!e0||J0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Dc=n.pointerId,Qe.mode="tire",Qe.v=0,rc=Qe.p,c2=C4=n.clientY,Ms=[{t:n.timeStamp,y:n.clientY}],sh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Dc||Qe.mode!=="tire")return;const o=n.clientY-c2;for(c2=n.clientY,rc+=o*nt.sensibilite/t0(),Qe.p=A4(rc,nt.elastique),Ms.push({t:n.timeStamp,y:n.clientY});Ms.length>2&&n.timeStamp-(Ms[0]?.t??0)>100;)Ms.shift()});const t=n=>{if(n.pointerId!==Dc||(Dc=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-C4)<4){jG(Qe,HG(n.clientY,e)),uv()?(Wp(Qe,Qe.cible),W0()):sh();return}const o=Ms[0],r=Ms[Ms.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),ry(s*nt.sensibilite/t0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{e0&&(Hp=e.clientHeight,UE(),W0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!e0||J0)return;Qe.mode!=="tire"&&(rc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;rc-=o*nt.molette/t0(),Qe.p=A4(rc,nt.elastique),sh(),ir&&clearTimeout(ir),ir=setTimeout(()=>{ir=0,ry(0)},130)},{passive:!1})}let L4=!1;function UE(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${nt.largeur}px`),t("--repere",`${fv()}px`),t("--lu-echelle",String(nt.badge)),t("--cran-echelle",String(nt.cranEchelle)),t("--cran-ms",`${nt.cranMs}ms`),t("--jouer-d",`${nt.bouton}px`),t("--jouer-y",`${Hp*nt.boutonHaut}px`),t("--jouer-bord",`${nt.boutonBord}px`)}function XG(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(L4||(L4=!0,YG(t)),_E=e,Hp=t.clientHeight,UE(),JG(n),Qe=FE(1),ny=1,J0=!1,e0=!0,OE(1),W0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function KG(){ir&&(clearTimeout(ir),ir=0),Qe.mode==="tire"&&ry(0),J0=!0,Dc=null;const e=qE(Qe);return D("tiRoulette")?.classList.add("valide"),e}function ZG(){return qE(Qe)}function ez(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function NE(){e0=!1,J0=!1,Dc=null,ir&&clearTimeout(ir),ir=0,ty?.stop(),Wp(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ae=jn.vitrail,Fe=tD,yi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ao=(e,[t,n])=>yi((e-t)/(n-t)),_o=e=>{const t=yi(e);return t*t*(3-2*t)},h1=e=>{const t=yi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},sy=e=>1-(1-yi(e))**3;function l2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function tz(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=yi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Zi=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function nz(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const E4=(1+Math.sqrt(5))/2,oz=(()=>{const e=[];for(const t of[-1,1])for(const n of[-E4,E4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),oi=e=>oz[e],dv=(()=>{const e=(r,s)=>{const i=oi(r),a=oi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function QE(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const xc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Eo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],_r=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],p1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],jE=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],n0=e=>_r(e,1/(Math.hypot(...e)||1));function S4(e,t,n,o){const r=xc(e,t),s=Math.cos(o),i=Math.sin(o);return Eo(t,Eo(Eo(_r(r,s),_r(jE(n,r),i)),_r(n,p1(n,r)*(1-s))))}function iy(e,t){const[n,o,r]=dv[e],s=[oi(n),oi(o),oi(r)].map(c=>QE(c,t.a)),i=n0(Eo(Eo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function rz(e,t,n,o,r,s){const i=Fe.petale,[a,c,u]=dv[e],[f,d,h]=[oi(a),oi(c),oi(u)].map(N=>QE(N,t.a)),p=(N,Y)=>{const W=_r(Eo(N,Y),.5);return _r(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),x=N=>[t.cx+N[0]*t.r*t.sx,t.cy+N[1]*t.r*t.sy],M=(N,Y,W)=>{const oe=n0(jE(xc(Y,N),xc(W,N)));return p1(oe,Eo(Eo(N,Y),W))<0?_r(oe,-1):oe},b=Math.floor(Zi(e+.5)*3)%3,[w,A,k]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=n0(xc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Zi(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Zi(e+.8)));let P=i.angle*o+L;Math.hypot(...S4(k,w,E,.1))<Math.hypot(...k)&&(P=-P);const S=N=>{const Y=xc(N,w),W=xc(Y,_r(E,p1(Y,E)));return S4(Eo(N,_r(W,i.pointe*s+i.effile*o)),w,E,P)},[T,B,R,F,_,$]=[f,d,h,m,g,y].map(S),G=(N,Y,W)=>({pts:[x(N),x(Y),x(W)],n:M(N,Y,W)});return{faces:[G(T,F,$),G(F,B,_),G($,_,R),G(F,_,$)],bord:[T,F,B,_,R,$].map(x),bord0:[f,m,d,g,h,y].map(x),n:n0(Eo(Eo(f,d),h))}}function GE(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function P4(e){return 1-(1-_o(Ao(Math.min(e,ae.monte[1]),ae.monte)))**1.65}function Yl(e,t){const n=P4(t),o=1-n,r=Math.min(t,ae.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ae.rayonLache+(e.rayon-ae.rayonLache)*h1(Ao(t,ae.serre)),sx:1,sy:1,a:.03*r+2.4*P4(r)}}function T4(e,t){if(t<0||t>=ae.casse)return null;const n=Yl(e,t);return{x:n.cx,y:n.cy,r:n.r}}function D4(e,t){const n=Yl(e,t);return[n.cx,n.cy]}const Yp=e=>e-ae.pose[0];function ay(e){const t=Yp(e);if(t<=0)return 0;const n=e-(ae.casse-2*Fe.souffle.periode);return _o(t/Fe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Fe.souffle.periode))}function sz(e,t){const n=Yp(t),o=n<=0?0:_o(n/Fe.murmure.entree);let r=0,s=0,i=0;for(const a of Fe.murmure.vagues){const c=a.tour*n+a.ph,u=n0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=p1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Fe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function iz(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function az(e,t){const n=Th,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function cz(e,t){const n=ae.escortes,[o,r]=e.p0,s=az(n,t),i={...Yl(e,ae.pose[1]),cx:o,cy:r,r:ae.rayonLache},a=c=>{const u=iy(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return dv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:ae.pose[0]+(ae.pose[1]-ae.pose[0])*u/(n-1),col:s[u]}))}function zE(e,t,n,o){const r=Yp(o),s=_o((o-t.arrivee)/12),i=.42+.58*h1(Ao(o,ae.ferme)),a=sy((o-t.arrivee)/Fe.nait),c=(Fe.petale.min+(1-Fe.petale.min)*ay(o))*s,u=rz(t.f,n,s,c,r,s),f=u.bord0.reduce((y,x)=>[y[0]+x[0]/6,y[1]+x[1]/6],[0,0]),[d,h,p]=sz(u.n,o),m=1+(Fe.souffle.ampl*ay(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Fe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Fe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=_o(r/Fe.chaos.entree)*s;u.faces.forEach((x,M)=>{const b=x.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*Zi(w))+6.28*Zi(w+.3))+.4*Math.sin(r*(.11+.05*Zi(w+.7))+6.28*Zi(w+.9)),k=Math.max(0,A-Fe.chaos.seuil)/(1-Fe.chaos.seuil)*y*Fe.chaos.ecart,E=[(x.pts[0][0]+x.pts[1][0]+x.pts[2][0])/3,(x.pts[0][1]+x.pts[1][1]+x.pts[2][1])/3];let L=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(L,P)<.5)&&(L=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(L,P)||1,T=L/S*k,B=P/S*k;(b?e.dos:e.devant).push({pts:x.pts.flatMap(R=>{const F=g(R);return[F[0]+T,F[1]+B]}),col:t.col,a:yi(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function lz(e,t,n){const o={dos:[],devant:[]};if(n>=ae.casse||!e.escortes.length)return o;const r=Yl(t,n);for(const s of e.escortes)n>=s.arrivee&&zE(o,s,r,n);return o}function uz(e,t,n){const o=ae.casse-1,r=Yl(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=zE(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function fz(e){const t=Fe.feuille;e.t++;const n=_o(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Fe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function VE(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function dz(e,t){const n=Fe.rond;e.touche&&(e.x-=e.vent*_o(e.t/45));const o=VE(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],k=o[(w+1)%r];o.push([(A[0]+k[0])/2,(A[1]+k[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,x=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-x*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function hz(e,t,n,o){const r=Yp(n);if(n>=ae.casse||r<=10)return;const s=Fe.miette,i=n-(ae.casse-2*Fe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Fe.souffle.periode===Fe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Yl(t,n),u=1+Fe.souffle.ampl*ay(n),f=e.escortes.filter(d=>n>=d.arrivee&&iy(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=iy(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function pz(e,t,n,o,r){Number.isFinite(o)&&hz(e,n,o,r),o===ae.casse&&e.escortes.length&&uz(e,n,r);for(const i of e.feuilles)fz(i),e.rond&&dz(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Fe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function mz(e,t){const n=[];for(const o of e.feuilles){const r=VE(o).flat(),s=tz(o.teinte,o.col,_o(o.t/20));n.push({pts:r,col:s,a:yi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:nz(o.x,o.y,o.s,o.rot),col:o.col,a:yi((t.hauteur-6-o.y)/40)});return n}function gz(e,t,n,o){const r=GE(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ae.casse){if([s.cx,s.cy]=D4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ae.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ae.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ae.monte[0]?.35*Ao(t,[0,ae.ferme[1]]):0,t>=ae.monte[0]&&t<ae.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Ao(t,[ae.monte[0],ae.arret[0]]))),t>=ae.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ae.elan[0]){const x=h1(Ao(t,ae.elan));s.th=n.th+l2(n.th,r.thTouche)*x,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*x-b*6*x,w[1]-b*4*x+M*6*x];let k=A;if(t>=ae.touche[0]){const E=sy(Ao(t+1,ae.touche));k=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ae.touche[1]&&(s.peur=.6*_o(Ao(t,[ae.touche[1],ae.casse]))),s.q={libre:!0,K:k,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=D4(r,ae.casse),f=ae.lance[1]-ae.casse,d=ae.casse+f,h=[u[0],u[1]+Fe.pese/2*f*f],p=x=>r.thTouche+l2(r.thTouche,Math.PI/2)*(1-.88**x),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const x=t-ae.casse;m.cx=u[0],m.cy=u[1]+Fe.pese/2*x*x,m.th=p(x),m.sx=1,m.sy=1}else{const x=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*x)*Math.exp(-x/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),k=Math.exp(-x/14);let E=c+k*((A-c)*Math.cos(.24*x)+.22*Math.sin(.24*x));const L=h1(Ao(t,ae.raccord));E+=(c-E)*L;const P=a+w*(1-L);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+l2(S,p(f))*.65**x;const T=w*(1-L)/b;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<ae.lance[1]){const x=sy(Ao(t+1,ae.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*x,r.touche[1]+(i[1]-r.touche[1])*x],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=_o(Ao(t,ae.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-_o(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const H0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),it=(e,t,n)=>e+(t-e)*n,mt=e=>{const t=H0(e);return t*t*(3-2*t)},kt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Bc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(mt(e/n),mt((t-e)/n)),B4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,yz=e=>Math.min(B4((e%197+197)%197),B4((e%431+431)%431-14)),Xp=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function JE(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function WE(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function R4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const hu=3,pu=20,m1=3.5,bz=jn.debut,xz=jn.arrivee,is=jn.vitrail.debut,Y0=is+jn.vitrail.duree,vz=128,HE=e=>e>=Y0?e-(Y0-vz):e,hv=e=>e>=is&&e<Y0;function Kp(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Lo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:m1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Es(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function X0(e,t){if(hv(t))return gz(e,t-is,X0(e,is-1),X0(e,Y0));const n=HE(t),o=Kp(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=kt(f,0,10);return Es(o,s,d,it(24,i,mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Lo(s,{tours:2.5,R:2.6-.5*kt(f,0,12)}),o.peur=.3*(1-mt(f/30)),o.reg=Xp(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Bc(f,20,6);return Es(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Lo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=mt(f/14);return Es(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Lo(s,{tours:it(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=mt((f-9)/5);return o.q={...Lo([it(h[0],s[0],p),it(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Es(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Lo(s,{tours:1.5,extTours:mt(f/6),R:2.4}),o.peur=it(.9,.2,mt(f/22)),o.reg=[0,-1],o.oG=1-.95*kt(f,26,33),o.oD=1-.95*kt(f,29,36),o}if(n<266+hu*pu){const f=n-266,d=Math.floor(f/pu),h=f%pu/pu,p=d%2?1:-1,m=c-4,g=(m-i)/hu,y=(m1-1.5)/hu,x=mt(h/.6),M=m-g*(d+x);Es(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=kt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Lo(s,{tours:1.5+y*(d+x),R:it(2.4,2.1,(d+x)/hu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+hu*pu);return Es(o,s,0,i),o.sx=1+.04*kt(u,0,6)-.05*kt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*kt(u,1,14),o.q=Lo(s),o.reg=[0,0],o}function Mz(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=R4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:bz,v:0,pose:Kp(),fumee:[],rnd:o,vitrail:iz(),chemin:null,rndVerre:R4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Rc(r),r}function wz(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<jn.suitGeste?e.geste:e.geo.centre}function Az(e){let t=0;for(const n of e.inclins)t+=n.a*Bc(e.v-n.v0,n.d,10);return t}function YE(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function kz(e){const t=Kp(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=yz(n),t.reg=e.regard,e.reduit)return Es(t,r,0,o.tige),t.q=Lo(r,{tours:m1}),t.rieur=e.content||e.reactions.some(g=>Cz(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=Az(e),c=o.tige,u=2.1,f=m1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=kt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const x=mt(y/6);c+=2.5*x,t.sx*=1+.06*x}else if(y<28){const x=(y-6)/22;c+=-12*Math.sin(Math.PI*x)+2.5*(1-mt(x*4)),t.sx*=1+.07*Math.sin(Math.PI*x)}else if(y<38){const x=kt(y,28,38);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const x=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*x,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*H0(y/2)),c+=2*kt(y,0,8),t.peur=Math.max(t.peur,.75*H0(y/2)*(1-mt((y-4)/18))),u-=.3*kt(y,2,22);const x=Bc(y-22,66,14);a-=.26*x,t.oD=Math.min(t.oD,it(1,.58,x));const M=y-26;M>=0&&M<50&&(t.doute=.55*Bc(M,50,8),t.douteY=2*mt(M/12))}else if(g.type==="penche"&&y<80){const x=Bc(y,76,16);a+=.22*x;const M=kt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const x=kt(y,34,42)+kt(y,68,76);c+=3*x,t.sx*=1+.08*x,t.sy*=1-.05*x,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Bc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const x=kt(y,0,26);c+=2*x,t.sy*=1-.04*x,t.oG=Math.min(t.oG,1-.35*x),t.oD=Math.min(t.oD,1-.35*x),a+=.12*(kt(y,34,52)+kt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=it(u,1.8,m),f+=.8*m,t.sx=it(t.sx,.965,m),t.sy=it(t.sy,1.02,m),t.oG=it(t.oG,.72,m),t.oD=it(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<YE(g.type))&&(t.rieur=1),Es(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Lo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function Cz(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function Lz(e){const t=Kp(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=mt(n/8);return t.cx=it(r.cx,i[0],a),t.cy=it(r.cy,i[1],a),t.th=it(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Lo(s)),t.reg=Xp(o[0]-t.cx,o[1]-t.cy),t}if(n<jn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=mt((n-8)/48),f=JE(i,a,c,o,u),d=WE(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=it(it(Math.PI/2,h,mt((n-8)/10)),0,mt((u-.75)/.25));const p=kt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-mt((n-10)/16);return s&&m>0&&(t.q=Lo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Rc(e){if(e.mode==="arrivee"){const t=X0(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?Lz(e):kz(e)}function ri(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const cy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function da(e,t=.3){return(e.rnd()-.5)*2*t}function ih(e,t,n,o){ri(e,[t.cx+da(e,3),t.cy+12],n+da(e),o+da(e),{vie:20,r0:2.2,a:.32})}function F4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();ri(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function Ez(e,t){if(e.t<is&&e.t%3===0){const o=cy(t);ri(e,[o[0],o[1]+da(e,1.5)],-.5,0)}if(hv(e.t))return;const n=HE(e.t);n===150&&ri(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&ih(e,t,0,1.3),(n===328||n===332||n===336)&&ri(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function Sz(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?ih(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?F4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?ih(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&ih(e,t,.2,1),o===76&&F4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&ri(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function Pz(e,t){const n=e.retourU;if(n>=9&&n<13&&ri(e,cy(t),-1.3*Math.cos(t.th)+da(e),-1.3*Math.sin(t.th)+da(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=cy(t);ri(e,[o[0],o[1]+da(e,1.5)],-.6,0)}}function $4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-is:1/0;if(t===0&&!e.vitrail.choisi){const n=X0(e.geo,is-1),o=X0(e.geo,Y0);e.chemin=GE(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=cz(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||pz(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function Tz(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<YE(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=wz(e),o=e.pose,r=n==="joueur"?[0,0]:Xp(n[0]-o.cx,n[1]-o.cy);e.regard=[it(e.regard[0],r[0],.3),it(e.regard[1],r[1],.3)]}function Dz(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-is;if(t<jn.vitrail.ferme[1])return null;const n=T4(e.chemin,t);if(!n)return null;const o=T4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function Bz(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&$4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=xz?(e.mode="vie",e.regard=[0,0],e.pose=Rc(e)):(e.pose=Rc(e),Ez(e,e.pose)),$4(e)):e.mode==="vie"?(Tz(e),e.pose=Rc(e),Sz(e,e.pose)):(e.retourU++,e.retourU>=jn.retour&&(e.mode="fini"),e.pose=Rc(e),e.mode==="retour"&&Pz(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,XE(e)):e.attente--))}function XE(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Rc(e)}function Rz(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function KE(e,t){e.geste=t,e.gesteDepuis=e.v}function Fz(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-jn.retour-1;o<0?XE(e):e.attente=o}function $z(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ne,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ne,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ne,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function Iz(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,xp(e,t.queue),e.fill(),$z(e,t),e.restore()}function qz(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=JE(i,u,f,a,b),A=WE(i,u,f,a,Math.min(.999,Math.max(.001,b))),k=Xp(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+k[0]*E,y:w[1]+k[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=H0(1-(c-13)/60,.55,1),y=M=>d[M].helice?it(1.3,2.4,H0((m-1-M)/10)):it(3,2.4,M/h)*it(1,g,Math.sin(Math.PI*M/h)),x=(M,b,w)=>{const A=d[M-1],k=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(k.x,k.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||x(M,y(M),V)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${xr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&x(w,y(w),V)}}function _z(e,t){e.fillStyle=Ye;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function Oz(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function u2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=fx(t.col),e.fill(),e.globalAlpha=1}}function Uz(e,t){const n=t.pose;_z(e,t);const o=t.mode==="arrivee"&&hv(t.t)&&t.chemin?lz(t.vitrail,t.chemin,t.t-is):null;if(o)for(const r of o.dos)u2(e,r);if(qz(e,n,t.geo.K0[1]),Iz(e,n),Oz(e,n),o)for(const r of o.devant)u2(e,r,d6.devant);for(const r of mz(t.vitrail,t.geo))u2(e,r)}const zs=16,Nz=30,ZE=e=>Math.max(zs,Math.min(Nz,Math.floor(e)));let Ht=null,At=null,Vs=null,ly=null,uy=[0,0];function Qz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Hf(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function eS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function jz(){const e=Hf();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function tS(e,t){const n=Hf();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function nS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?tS(t.left+t.width/2,t.top+t.height/2):null}function g1(e){if(!Ht||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=tS(e.clientX,e.clientY);t&&KE(Ht,t)}function oS(){if(!Ht)return;const e=nS(document.activeElement);e&&KE(Ht,e)}function Gz(e){Ht&&Rz(Ht,e.signal,nS(e.cible))}function zz(e){if(!At||!Vs)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=ZE(e.top),o=Math.round(e.width+2*zs),r=Math.round(e.height+zs+n),s=`${e.left-zs}px`,i=`${e.top-n}px`;At.style.left!==s&&(At.style.left=s),At.style.top!==i&&(At.style.top=i),(At.width!==Math.round(o*t)||At.height!==Math.round(r*t))&&(At.width=Math.round(o*t),At.height=Math.round(r*t),At.style.width=`${o}px`,At.style.height=`${r}px`),Vs.setTransform(t,0,0,t,t*zs,t*n)}function Vz(){const e=Ht;if(!e)return;const t=Hf();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){Xl();return}if(Vs&&At){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};zz(n);const o=ZE(n.top);Vs.clearRect(-zs,-o,n.width+2*zs,n.height+zs+o),Uz(Vs,e),ux(Vs)}}function Jz(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Hf(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const rS=Ci({step(){Ht&&(Ht.vitrail.rond=Ht.vitrail.feuilles.length?Jz():null,Bz(Ht))},draw:Vz});function Wz(){const e=Ht?Dz(Ht):null;return e?{...e,x:e.x-uy[0],y:e.y-uy[1]}:null}function Hz(e,t){Xl();const[n,o]=eS();uy=[n,o];const{w:r,h:s}=jz(),i=jl()?jn.coinTel:jn.coin,a=Hf()?.r.top??125;Ht=Mz({F:[e+n,t+o],K0:[i,.75],tige:jn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:Qz()}),l.spectateur=!0,At=document.createElement("canvas"),At.className="zspectateur",At.setAttribute("aria-hidden","true"),document.body.appendChild(At),Vs=At.getContext("2d"),ly=H.ecouter(Gz),document.addEventListener("pointerdown",g1,{capture:!0,passive:!0}),document.addEventListener("pointermove",g1,{capture:!0,passive:!0}),document.addEventListener("keydown",oS,{capture:!0}),rS.start()}function Yz(e,t,n){if(!Ht)return;if(!(n>0)){Xl();return}const[o,r]=eS();Fz(Ht,[e+o,t+r],n/1e3*60)}function Xl(){rS.stop(),ly?.(),ly=null,document.removeEventListener("pointerdown",g1,{capture:!0}),document.removeEventListener("pointermove",g1,{capture:!0}),document.removeEventListener("keydown",oS,{capture:!0}),At?.remove(),At=null,Vs=null,Ht=null,l.spectateur=!1}const tn=eD;function I4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const f2=e=>Math.abs(e)<.001?0:e;function d2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=f2(t.bx*tn.amorti),t.by=f2(t.by*tn.amorti),t.bs=f2(t.bs*tn.amorti))}function Xz(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=tn.amorti,n.by*=tn.amorti,n.bs*=tn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function Kz(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*tn.biais*Math.abs(m)*i,f+=h*g*tn.biais*Math.abs(m)*i,[u,f]}function Zz(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<tn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+tn.epaisseur+o.s*.5;if(a>=c+tn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=Kz(d,h,u,f,a,c),g=I4(o);g.bx+=p*tn.prise,g.by+=m*tn.prise,g.bs+=z((p*-f+m*u)*tn.prise*tn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(tn.sortieMax,c-a);if(r!==null){const m=I4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const K0=e=>{const t=z(e,0,1);return t*t*(3-2*t)},fy=e=>1-(1-z(e,0,1))**3;function eV(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const sS=2.5*cn.depassement;function tV(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(cn.etalement*z(o,0,1))}function nV(e){const t=cn.elan*cn.trajet/(3+sS),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function oV(e,t,n){const o=e.arc;if(!o)return;const r=z(t/cn.trajet,0,1),s=eV(r,sS),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*fy(r);const u=o.r0+(e.spin??.08)*cn.trajet*.6*fy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*K0((r-.6)/.4)}function iS(e){return 1-K0(e/cn.trajet)}function dy(e){const t=(e+3)/cn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:cn.tache*fy(t),pigment:cn.pigment*.32*(1-K0(t*.9-.1)),eclat:1-K0(t*1.5)}}const aS=e=>e+cn.diffusion;function rV(e,t){const n=cn.diffusion*.35;return K0((e-(t-n))/n)}function sV(e){const t=e/cn.bondPas;return t<=0||t>=1?1:1+cn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Mn=[],zi=null,o0=null;function iV(){const e=new URLSearchParams(location.search).get("defi");return ol.find(t=>t===e)??null}function Nre(e){o0=e}function cS(){Mn=[],zi=null,o0=iV()}function aV(){Ai("sac"),Mn=zt(ol);const e=Mn[Mn.length-1];if(Mn.length>1&&e===zi){const t=Re()*(Mn.length-1)|0;Mn[Mn.length-1]=Mn[t],Mn[t]=e}}function cV(){return Mn.length||aV(),o0?(zi=o0,o0=null,Mn=Mn.filter(e=>e!==zi),zi):(zi=Mn.pop(),zi)}const hy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let Kn=null,Ln=null,In=null,Rn=null,Po=null,Xt=null;const lS=1.2,uS=1.4;let y1=2.4,py=0,fS=0,my=!1,dS={x:0,y:0};function lV(){Ln=null}function uV(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function ah(e,t){return`${h6} ${e}px ${t}`}function gy(e){try{e.letterSpacing=p6}catch{}}function fV(e,t,n,o){try{const r=uV(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,VT));gy(i),i.font=ah(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*JT);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=ah(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;gy(i),i.font=ah(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const x=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&x.push([w-f/2,b-d/2]);if(!x.length)continue;const M=Math.abs(x.length-o);M<g&&(g=M,p=x,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function hS(){return Th[Math.random()*Th.length|0]}function dV(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,dS={x:e.x,y:e.y},l.shards=[])}function hV(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Cf(o,e))t.push([r,a,c,o.w??pe]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??pe]),t.push([r,s+i/2,s+a,o.w??pe])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:hS()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function pV(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??hS()})}}function mV(){if(!Kn)return;const e=z(l.shards.length,170,460),t=fV(l.injName,Kn.w,Kn.h,e);if(!t||!t.points.length){l.shards=[];return}y1=Math.max(1.6,t.step*.68),Ln={cx:Kn.cx,cy:Kn.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{In=document.createElement("canvas"),In.width=Math.round(t.pw*lS*n),In.height=Math.round(t.ph*uS*n),Rn=In.getContext("2d"),Po=document.createElement("canvas"),Po.width=In.width,Po.height=In.height,Xt=Po.getContext("2d")}catch{In=null,Rn=null,Po=null,Xt=null}pV(l.shards,t.points.length,l.width,l.height,dS);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=Kn.cx+m[0],p.ty=Kn.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=tV(m[0],c,Math.random()),p.pose=p.depart+cn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-Kn.cy,d.x-Kn.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}py=u.reduce((f,d)=>Math.max(f,d.pose??0),0),my=bS(),fS=aS(py)+(my?0:cn.bondPas)}const h2=new Map;function q4(e,t){const n=`${e}${t?"+":""}`;if(h2.has(n))return h2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return h2.set(n,o),o}function pS(e,t,n,o){gy(e),e.font=ah(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function gV(e){if(Ln){if(l.injPhase==="mot"){yV(e,Ln);return}l.injPhase==="tirage"&&(e.save(),pS(e,Ln,Ln.cx,Ln.cy),e.restore())}}function yV(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=dy(n-h.pose);if(p.pigment<=.005)continue;const m=q4(h.cf??V,!1);if(!m)continue;const g=y1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=q4("#000000",!0);if(!Xt||!Po||!Rn||!In||!o)return;const r=window.devicePixelRatio||1,s=t.pw*lS,i=t.ph*uS,a=t.cx-s/2,c=t.cy-i/2,u=aS(py);Rn.setTransform(1,0,0,1,0,0),Rn.clearRect(0,0,In.width,In.height),Rn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=y1*dy(n-h.pose).rayon;p<=0||Rn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=rV(n,u);f>0&&(Rn.globalAlpha=f,Rn.fillStyle="#000",Rn.fillRect(0,0,s,i),Rn.globalAlpha=1),Xt.setTransform(1,0,0,1,0,0),Xt.globalCompositeOperation="source-over",Xt.clearRect(0,0,Po.width,Po.height),Xt.setTransform(r,0,0,r,0,0);const d=my?1:sV(n-u);Xt.translate(s/2,i/2),Xt.scale(d,d),pS(Xt,t,0,0),Xt.globalCompositeOperation="destination-in",Xt.setTransform(1,0,0,1,0,0),Xt.drawImage(In,0,0),Xt.globalCompositeOperation="source-over",e.drawImage(Po,a,c,s,i)}function mS(){D("tiScoreSlot")?.classList.remove("on"),NE(),l.tapArm=!1}function bV(){D("tawInject")?.classList.add("on")}function xV(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function vV(){mS();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}Kn={cx:r,cy:s,w:n,h:o}}let ha=0,Xc=0,Z0=!1;const MV=Ph.attente;function gS(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function wV(e,t,n){return Math.floor(gS(e,t)*S0(n))}function yS(){ha&&clearTimeout(ha),Xc&&clearTimeout(Xc),ha=0,Xc=0}function bS(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function xS(){ha&&clearTimeout(ha),ha=0,!(Z0||!l.injecting)&&(Z0=!0,D("tiScoreSlot")?.classList.add("on"),Si.onStake(Math.floor(l.souffle),Math.max(1,l.mult),S0(ZG())))}function AV(e){Z0&&at.setMult(S0(e))}function kV(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(XG(AV),yS(),Z0=!1,l.tapArm=!0,ha=setTimeout(xS,MV))}function _4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function CV(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function O4(e){const t=Wz();t&&Zz(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?iS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function LV(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/GT);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=jT&&(l.relic=null,hV(),Hz(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)_4(n,.994,e,t),d2(n);if(O4(null),l.injT>=zT){vV();const n=cV();l.chosenKey=n,l.injName=hy[n].toUpperCase(),mV(),mS(),bV(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){CV(o,n),d2(o);continue}const r=o.depart??0;if(n<r){_4(o,.95,e,t),d2(o);continue}o.arc||nV(o),oV(o,n-r,y1),Xz(o,iS(n-r)),o.a=dy(n-(o.pose??0)).eclat}O4(n),n>=fS&&(l.shards=[],In=null,Rn=null,Po=null,Xt=null,Kn=null,kV())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<f6),l.injPhase!=="tirage"}function EV(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=KG();xS(),l.mise=wV(l.souffle,l.mult,e);const t=at.valider(l.mise),n=l.chosenKey,o=()=>{if(Xc=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){Xc=setTimeout(o,400);return}Si.onLaunch(n,e)}},r=bS()?0:nt.lancer+(t?DE:0);return r>0?Xc=setTimeout(o,r):o(),!0}function vS(){yS(),NE(),Z0=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,Kn=null,Ln=null,In=null,Rn=null,Po=null,Xt=null}function SV(){const e=D("tawCanvas");if(!Ln||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Ln.txt,fs:Ln.fs,fam:Ln.fam,weight:h6,track:p6,x:t.left+Ln.cx,y:t.top+Ln.cy}}catch{return null}}const Ve={active:!1,dx:0,dy:0,cote:0},ef=Math.PI/180;function MS(e,t){const n=e*ef,o=t*ef;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function wS(e,t){const n=t*ef,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function AS(e){return{pitch:Math.atan2(e.y,e.z)/ef,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/ef}}function yy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function by(e){const t=(Math.abs(e)-Hi.mort)/Hi.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Hi.courbe)}function PV(e,t){let n=by(yy(e.roll,t.roll)),o=by(yy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function kS(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function CS(){return(Math.round(kS())%360+360)%360}const Ml=new Map;let U4=null,Vi=[],N4=0;function LS(){Ml.clear(),Vi=[],Ve.dx=0,Ve.dy=0,Ve.cote=0}function TV(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function ch(e){D("taw")?.classList.toggle("prise",e)}function DV(e,t,n=performance.now()){if(e===null||t===null)return;const o=CS(),r=AS(wS(MS(e,t),o));o!==U4&&(U4=o,Vi=[],Ve.dx=0,Ve.dy=0,Ve.cote=0,ch(!1));let s=Ml.get(o);if(!s){if(Vi.length||(N4=n,ch(!0)),Vi.push(r),n-N4<Hi.prise){Q4();return}s=TV(Vi),Ml.set(o,s),Vi=[],ch(!1)}const i=PV(r,s);Ve.dx+=(i.dx-Ve.dx)*Hi.lissage,Ve.dy+=(i.dy-Ve.dy)*Hi.lissage,Ve.cote+=(by(yy(r.roll,s.roll))-Ve.cote)*Hi.lissage,Math.abs(Ve.dx)<.02&&(Ve.dx=0),Math.abs(Ve.dy)<.02&&(Ve.dy=0),Math.abs(Ve.cote)<.02&&(Ve.cote=0),Q4()}function Q4(){Ve.active||(Ve.active=!0,D("taw")?.classList.add("tilt"))}let j4=!1,G4=!1,Ri=null;const b1=new Set;function z4(){G4||(G4=!0,window.addEventListener("deviceorientation",BV))}function BV(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(b1.size){const n=AS(wS(MS(e.beta,e.gamma),kS()));for(const o of b1)o(n,t)}DV(e.beta,e.gamma,t)}function x1(){if(Ri)return Ri;if(typeof matchMedia!="function"||!matchMedia(kf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(z4(),Ri=Promise.resolve(!0),Ri):(Ri=t.call(e).then(n=>(n==="granted"&&z4(),n==="granted")).catch(()=>(Ri=null,!1)),Ri)}function ES(e){return b1.add(e),()=>b1.delete(e)}function RV(e){Ml.clear(),Ml.set(CS(),{...e}),Vi=[],ch(!1)}function SS(){return Ml.size>0}function FV(){if(j4||(j4=!0,!matchMedia(kf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){x1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||x1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const An={u:!1,d:!1,l:!1,r:!1},kn={active:!1,dx:0,dy:0};function $V(){let e=0,t=0,n=0;const o=An.l||An.r||An.u||An.d;return kn.active?(e=kn.dx,t=kn.dy,n=e):o||!Ve.active?(An.l&&(e-=1),An.r&&(e+=1),An.u&&(t-=1),An.d&&(t+=1),n=e):(e=Ve.dx,t=Ve.dy,n=Ve.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Zp(){An.u=!1,An.d=!1,An.l=!1,An.r=!1,kn.active=!1,kn.dx=0,kn.dy=0}function V4(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let J4=!1;function IV(e){J4||(J4=!0,Ho(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return ZL(),t.preventDefault(),!0;const n=V4(t);return n?(An[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=V4(t);n&&(An[n]=!1)}),Db(Zp),FV(),_V(),qV(e),OV(e))}function qV(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function _V(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(kn.dx=0,kn.dy=0):(kn.dx=u/d,kn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}kn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,kn.active=!1,kn.dx=0,kn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function OV(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():ZL()})}function sc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:ex()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(pG(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,Df(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:fp})),l.lives<=0?(Si.onDeath(),!0):!1)}function UV(){const e=Math.floor(l.souffle);l.souffle=0,Au(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:fp}),l.mult>1&&(l.mult=1,Df(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Si.onDeath()}function NV(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*WD(k0())*O6(l.width)*YF(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function QV(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*ll(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function jV(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*ll(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<on+s?(a=2*(on+s)-a,r<0&&(r=-r)):a>t-on-s&&(a=2*(t-on-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||es(u)||br(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??pe;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let x,M;if(y>1e-4){const w=Math.sqrt(y);x=m/w,M=g/w;const A=s-w;i+=x*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,k=a-d[1],E=d[3]-a,L=Math.min(w,A,k,E);L===w?(x=-1,M=0,i=d[0]-s):L===A?(x=1,M=0,i=d[2]+s):L===k?(x=0,M=-1,a=d[1]-s):(x=0,M=1,a=d[3]+s)}const b=o*x+r*M;b<0&&(o-=2*b*x,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&w8(e)}const Ss={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function GV(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Ss.ecart+0,y:l.birdY+t*Ss.ecart+o,vx:e*Ss.elan,vy:t*Ss.elan,life:Ss.vie,maxLife:Ss.vie,r0:2,a:.26,glycine:n})}function W4(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=$V();sq(e,t,n);const r=!l.apercu&&!l.dlLock&&(!Yi()||fg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=Ks*(l.injecting?.45:1)*Math.min(1,n),k=b<0?VD(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=z(l.birdX+b*A*k,Se,l.width-Se),l.birdY=z(l.birdY+w*A,on+Se,l.height-on-Se),s=(l.birdX-E)/(Ks*k),i=(l.birdY-L)/Ks}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=eB(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=nB();r&&l.smokeTimer%Ss.tous===0&&s<-.35&&GV(1,0,c),HQ(),VQ();for(const b of l.smoke)b.vx===void 0?b.x-=Pe.derive:(b.x+=b.vx-(b.derive??Ss.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),GQ(r,i,c),Dj(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/$b),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!al("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/KT)),!l.injecting&&!l.dlLock&&!al("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/ZT)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?Gu.relique:l.slowActive?Gu.ralenti:1;if(l.frein=XD(l.frein,u),l.slowMul=l.frein*l.bouVit,NV(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(r$(),s$(UV)||(rj(),eN(),pN(o))))return!1;Lp(),hk();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(DT-1)*b*l.tn.fade}const d=f*l.bouVit*GD(l.width,l.height)*(l.apercu?UT:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),c$();const h=l.progress+zD(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*OT),g=!l.injecting&&!Qb(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!U5());g&&!qh(l)&&ik.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=QT&&(ej(),l.relicTimer=u6)),y&&l.mult<O2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(tj(),l.braiseTimer=IT)),l.spawnTimer<=0&&(!l.injecting&&DR()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!ij()&&!Yi()&&!U5()&&(l.svPhase==="salve"?dj():FR()),l.spawnTimer=l.svPhase==="salve"?aj(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)QV(b);else if(b.bouncy)jV(b);else if(b.libre){const w=(b.plaqT??0)>0?l.tnScroll:ll(b.x);b.x+=((b.vx0??0)-l.currentSpeed*w)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:ll(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*l.slowMul,b.y=(b.y??0)+A*l.slowMul}if(AR(),a$(),i$(),wj(),HF()&&ZO(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!Yi()){for(const b of l.obs)if(!(b.dead||b.inerte||es(b)||br(b))){if(b.t==="gate"){if(Ko(b,()=>nv(b))&&sc())return!1;const w=b.cy??0,A=b.gap??0,k=b.w??pe;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+k/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;l.progress+=E,l.souffle+=E,b.flash=16,l.floats.push({x:b.x+k/2,y:w,t:`+${E}`,life:42,col:va}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+k/2,y:w-22,t:"+50",life:60,col:va}),tG()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(Ko(b,()=>KQ(b))&&sc())return!1}else if(b.t==="couloir"){if(Ko(b,()=>ov(b))&&sc())return!1;!b.passe&&b.x+(b.w??pe)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,Ko(b,()=>h4(b,7))&&sc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];J2(b).map((k,E)=>[(w[E]??4)*Math.cos(k),(w[E]??4)*Math.sin(k)]).forEach((k,E)=>{b.nested&&E===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:x3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,...Uh("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,Ko(b,()=>ZQ(b,8))&&sc())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];J2(b).map((k,E)=>[(w[E]??8.5)*Math.cos(k),(w[E]??8.5)*Math.sin(k)]).forEach((k,E)=>{if(b.nested&&E===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:x3(b.x,k[0]),nested:!1,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97,...Uh("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:k[0],vy0:k[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),Ko(b,()=>h4(b,(b.s??0)*.5))){b.dead=!0;const w=l.lives<(b.rare?Gb:ro);w&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&M$())}}else if(nj(b))oj(b);else if(Ko(b,()=>YL(b))&&sc())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),gG(),uR(),l.cueillette&&++l.cueillette.age>=dG&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!Yi()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:x}=l;if(x&&!l.injecting){const b=l.currentSpeed*l.slowMul*l.tnScroll;if(x.x-=b,x.bob+=.11,x.rot+=.03,x.x<-30)l.braise=null;else if(Qx()&&kU(x,b)||x.noir)CU(x)&&(l.braise=null);else if(ng(x))x.trem=(x.trem??0)+1,x.rot+=lr.vrille*x.trem/Math.max(1,lr.tremble),x.trem>=lr.tremble&&ok();else{const w=l.birdX-x.x,A=l.birdY-x.y,k=Et+x.s*.7;w*w+A*A<k*k&&(l.braise=null,l.mult=Math.min(O2,l.mult+1),Df(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:fi}))}}else x&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(ng(M))M.trem=(M.trem??0)+1,M.trem>=Ar.tremble&&rk();else{const b=l.birdX-M.x,w=l.birdY-M.y,A=Et+M.s*.7;b*b+w*w<A*A&&l.dlPhase==="none"&&!Ei()&&!qh(l)&&Si.onRelicCaptured()}return qR(),S$(),AU(),oG(),Ij(),Vj(te()),Yj(te()),G$(),CI(),LV()}let H4=null,Ji=null,Y4=!1;function X4(e,t){t!==Y4&&(Y4=t,e?.classList.toggle("plie",t))}function zV(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==H4&&(H4=e,Ji=e.getContext("2d")),!Ji)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Ji.setTransform(s,0,0,s,0,0),Ji.clearRect(0,0,o.width,o.height),Ji.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Ps(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function pv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function K4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function xy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[K4(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(K4(e,t,o)),r}function Zo(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function VV(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=pv(e);return xy(e,r,0,r[r.length-1]*t)}function Z4(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function ew(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Zo([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function JV(e,t,n,o,r,s,i){const a=Math.min(o+je,t.boite.x1+r),c=If(e),u=[];for(let k=s;k<a;k+=3)u.push(k);for(const k of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])k+r>s&&k+r<a&&u.push(k+r);u.push(a),u.sort((k,E)=>k-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,x=-1;for(const k of u){const E=k-r;if(k>=f||E>=e.xBouche){y=m.length,x=g.length,m.push(...ew(h,r,d),...Z4(h,r,a).slice(1)),g.push(...ew(p,r,d),...Z4(p,r,a).slice(1));break}k>f-d||(m.push([k,Ff(e,n,E)]),g.push([k,$f(e,n,E)]))}const M=e.xPente-c+r,b=k=>k>=Dp?k:0,w=b(z(M-s,0,i)),A=b(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:x<0?g.length:x}}function WV(e,t,n,o,r,s,i){const a=u=>Ek(t,u[0]-r,u[1]),c=t.grille?void 0:u=>OI(t,u[0]-r,u[1]);return EI(HV(JV(e,t,n,o,r,s,i)),Dp,!0,void 0,a,c)}function HV(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...Zo(i,[0,-1],[1,0],o),...s(t,e.nH),...Zo(a,[1,0],[0,1],r),...Zo(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Zo(c,[-1,0],[0,-1],o),Zo(i,[0,-1],[1,0],o)[0]]}function YV(e,t,n){const o=-je,r=e+je,s=-je,i=t+je,a=Math.max(0,n-je),c=[[o,t/2],...Zo([o,s],[0,-1],[1,0],a),...Zo([r,s],[1,0],[0,1],a),[r,t/2]],u=pv(c),f=u[u.length-1];return c.push(...Zo([r,i],[0,1],[-1,0],a),...Zo([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+je-a+Math.PI*a/2}}function XV(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=YV(t,n,o),c=pv(s),u=c[c.length-1],f=(1-r)*a,d=[xy(s,c,f,i-f),xy(s,c,i+f,u-f)];for(const h of d)Ps(e,h)}function KV(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),X4(t,!1);return}e.style.display="block";const r=zV(e,t);if(!r||!Ji)return;X4(t,!0);const s=Ji,{width:i,height:a}=l;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=qf(),h=o.ploie,p=Math.max(0,r.rayon-je);if(c==="arrivee"){const m=te(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Ps(s,WV(n,o,a,i,l.dlS,g,p));const y=m?1:_f(n);for(const x of o.murs){const M=Rk(y,x.rang);M<=.001||(s.globalAlpha=m?M:1,Ps(s,VV(x.base,m?1:M).map(([b,w])=>[b+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of Zh(o,d,f))Ps(s,m);for(const m of o.murs)Ps(s,Sa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Ps(s,kk(g));const m=ee.sortie;tw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...Zh(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Sa(g.base,g.graine,d,f,h,10),g.graine])];if(u-ee.effondre<ZV)for(const[g,y]of m)Ps(s,PS(g,y));l.lives>0&&u>=tr.recadre&&tw(s,i,a,r.rayon,(u-tr.recadre)/(tr.recadreFin-tr.recadre));return}}const ZV=120;function tw(e,t,n,o,r){const s=zo(r/.45),i=zo((r-.4)/.45),a=Math.max(0,o-je);if(i<=0&&s>0){const c=(t/2+je-a)*s;for(const u of[-je,n+je])Ps(e,[[t/2-c,u],[t/2+c,u]])}i>0&&XV(e,t,n,o,i)}function PS(e,t){const n=Math.max(0,l.dlT-ee.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function eJ(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){oJ(e,t);return}let[o,r]=Ea(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=te()||!m?1:z(_f(m)*1.5,0,1)}else n==="porte"?i=zo((l.dlT/ee.porte-.35)/.65):n==="effondre"&&([o,r]=PS([[o,r]],.5)[0]);if(s<=.01)return;const a=aa(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?V:Ne,p=h===V?Ne:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ne,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const tJ=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function nJ(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ye,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function oJ(e,t){const n=l.dlT,o=ee.sortie,r=te(),s=Dk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*zo(n/30):.7;nJ(e,s.x,s.y,s.r,s.tourne,f,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...rJ(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:aa(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=aa(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=aa(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ye;for(const d of tJ){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ye,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function rJ(e){const[t,n]=Ea(e,e.sortie);return{x:t,y:n}}const sJ=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function iJ(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ye;const i=a=>r[a];for(const[a,c,u]of sJ){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const vy=tr,My=Ns,xn=(e,t)=>e[t];function aJ(e,t){return Zs.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Dd=new Float32Array(wo),Bd=new Float32Array(wo);function cJ(e,t,n){const o=t.t;if(o>=My.retraitFin)return;const r=xn(t.qx,0),s=xn(t.qy,0),i=xn(t.qx,wo-1),a=xn(t.qy,wo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<vy.accroche?1:yt((o-My.lache)/8);for(let p=0;p<wo;p++){const m=p/(wo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Dd[p]=xn(t.qx,p)+u*g,Bd[p]=xn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(wo-1,p+1),x=xn(Dd,y)-xn(Dd,g),M=xn(Bd,y)-xn(Bd,g),b=Math.hypot(x,M)||1,w=m*aJ(p/(wo-1),d)/2;return[xn(Dd,p)-M/b*w,xn(Bd,p)+x/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<wo;p++)e.lineTo(...h(p,1));for(let p=wo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function lJ(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function TS(e,t,n,o){if(t.t<vy.accroche||t.t>=My.mue+vy.efface)return;e.save(),e.globalAlpha*=1-XB(t.t);const r=xn(t.qx,0)-t.vuX,s=xn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])lJ(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,Zs.large,o);e.restore()}function uJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,cJ(e,t,n),TS(e,t,!1,n),e.restore())}function fJ(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,TS(e,t,!0,n),e.restore())}const dJ="Retiens le chemin",p2=["Retiens","le chemin"];function hJ(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:Be(11,o,1,0),v:Be(11,o,2,0),allume:Be(11,o,3,0),depart:Be(11,o,4,0),phase:Be(11,o,5,0)*Math.PI*2,taille:Be(11,o,6,0)}))}const nw=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function DS(){const e=wf,t=e.de+e.allume+e.tenue;return{allume:e.de+e.allume,lu:t,fin:t+e.disperse}}function pJ(e,t,n=!1){const o=wf,r=t*O,s=DS();if(r<o.de)return{part:0,eclat:1,alpha:0};if(n){const d=r<s.lu?1:1-(r-s.lu)/o.disperse;return{part:0,eclat:1,alpha:Math.max(0,d)}}const i=o.de+e.allume*o.allume*.75,a=nw((r-i)/(o.allume*.25)),c=o.disperse*(1-o.ecart),u=s.lu+e.depart*o.disperse*o.ecart,f=nw((r-u)/c);return{part:f,eclat:1-f,alpha:a}}function mJ(e){const t=e*O,n=DS();return t>=wf.de&&t<n.lu}function gJ(e){const t=document.createElement("p");t.className="sr-only tube-annonce",t.setAttribute("role","status"),t.textContent="",e.append(t);let n=null;return{poser(o){o!==n&&(n=o,t.textContent=o?dJ:"")},retirer(){t.remove()}}}let lh=null,Su=null;function yJ(e,t){const n=document.createElement("canvas"),o=n.getContext("2d",{willReadFrequently:!0});if(!o)return{pts:[],demi:0};const r=`800 ${e}px system-ui, -apple-system, sans-serif`;o.font=r;const s=Math.ceil(Math.max(...p2.map(u=>o.measureText(u).width))),i=e*1.15;n.width=s+4,n.height=Math.ceil(i*p2.length+4),o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillStyle="#000",p2.forEach((u,f)=>o.fillText(u,n.width/2,2+i*(f+.5)));const a=o.getImageData(0,0,n.width,n.height).data,c=[];for(let u=t/2;u<n.height;u+=t)for(let f=t/2;f<n.width;f+=t)a[(Math.floor(u)*n.width+Math.floor(f))*4+3]>128&&c.push([f-n.width/2,u-n.height/2]);return{pts:c,demi:n.width/2}}function bJ(e){const t=wf,n=Math.round(e.h*t.corps),o=`${n}`;if(lh?.cle!==o){const{pts:r,demi:s}=yJ(n,Math.max(2,n*t.pas));lh={cle:o,etoiles:hJ(r),demi:s}}return lh}function xJ(e,t,n){const o=Yk(e,t);return{x:(te()?0:-n*O*j.derive)+o.x,y:o.y}}const ow=(e,t)=>(e%t+t)%t,ic=8;function vJ(e,t,n,o){const r=wf,s=t.age*O;if(s<r.de)return;const i=te();if(i&&s>=r.de+r.allume+r.tenue+r.disperse)return;const{etoiles:a,demi:c}=bJ(o);if(!a.length)return;const u=Math.min(o.x+o.w*r.cote,o.x+o.w-c-12),f=o.y+o.h*r.hauteur,d=xJ(t,n,t.age),h=Math.round((r.de+r.allume+r.tenue)/O);(t.age<h||Su?.tube!==t)&&(Su={tube:t,...d});const p=d.x-Su.x,m=d.y-Su.y,g=Array.from({length:ic},()=>new Path2D),y=Array.from({length:ic},()=>new Path2D);for(const M of a){const{part:b,eclat:w,alpha:A}=pJ(M,t.age,i);if(A<=.01)continue;const k=o.x+M.u*o.w,E=o.y+M.v*o.h,L=u+M.tx,P=f+M.ty,S=L+(k-L)*b+Math.sin(b*Math.PI)*(M.v-.5)*40,T=P+(E-P)*b,B=o.x+ow(S+p*b-o.x,o.w),R=o.y+ow(T+m*b-o.y,o.h),F=.85+.15*Math.sin(s*5+M.phase),_=r.etoile.r*(.6+.8*M.taille)*(1-w)+r.eclat.r*w,$=(r.etoile.force*(1-w)+F*w)*A,G=Math.min(ic-1,Math.floor($*ic));if(!(G<=0)&&(y[G].moveTo(B+_,R),y[G].arc(B,R,_,0,Math.PI*2),w>.05)){const N=r.eclat.halo*w;g[G].moveTo(B+N,R),g[G].arc(B,R,N,0,Math.PI*2)}}const x=tt.etoiles[0];for(let M=1;M<ic;M++){const b=(M+.5)/ic;e.fillStyle=`rgba(${x},${(b*r.eclat.force).toFixed(3)})`,e.fill(g[M]),e.fillStyle=`rgba(${x},${b.toFixed(3)})`,e.fill(y[M])}}function MJ(){lh=null,Su=null}const rw=Math.PI*2;function sw(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=wC(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=V,e.beginPath(),f.forEach((w,A)=>{const[k,E]=h(w,d);A?e.lineTo(k,E):e.moveTo(k,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[k,E]=h(A,d),[L,P]=h(A,A.z);e.moveTo(k,E),e.lineTo(L,P)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,k]=h(f[w],f[w].z);w?e.lineTo(A,k):e.moveTo(A,k)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,rw),e.fillStyle=Ne,e.fill(),e.lineWidth=1.3,e.stroke();const x=f[p-1],[M,b]=h(x,x.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,rw),e.fillStyle=o,e.fill(),e.globalAlpha=m}function wJ(e,t,n){const o=e.pts[t],r=o[o.length-1];return wC(e,t,n)(r,r.z)}function wy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=Sx(t,c,n),f=aO(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ge.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,sw(e,t,c,f.faux?fp:V,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,sw(e,t,c,m6,3,iO(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const AJ=8,kJ=350,CJ=.0015,LJ=16,iw="Quel tunnel as-tu parcouru ?",aw="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",EJ="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",SJ="Juste, c’était celui-là.",PJ="Non : c’était celui en vert.";function ws(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function TJ(e){const t=ws("div","tc");t.style.visibility="hidden",t.inert=!0;const n=ws("div","tc-tete"),o=ws("button","btn btn-retour tc-retour","Retour");o.type="button";const r=ws("div","tc-textes"),s=ws("p","tc-question",iw),i=ws("p","tc-aide",aw);r.append(s,i);const a=ws("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=ws("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&Px(u,m)})),a.addEventListener("click",()=>{u&&kC(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&CC(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,x=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=_p(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?SJ:PJ:iw,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?x:p.grand>=0?EJ:aw;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const k=AC(p);d(a,`${M},${k}`,()=>{h(a,!M),a.disabled=!k}),c.forEach((E,L)=>{const S=L<p.pts.length&&(p.grand<0||p.grand===L)?Sx(p,L,m):null,T=S?S.cx-m.x-LJ/2:0,B=S?S.caseY-m.y:0,R=p.coche===L,F=M&&L===p.choisi&&!b,_=M&&L!==p.choisi;d(E,`${!!S},${T},${B},${R},${M},${F},${_}`,()=>{h(E,!!S),S&&(E.style.transform=`translate(${T}px, ${B}px)`),E.setAttribute("aria-checked",String(R)),E.disabled=M,E.classList.toggle("faux",F),E.classList.toggle("pale",_)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ne(t),t.remove()}}}function DJ(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[x,M]=a(p),b=T5(m,g,x,M),w=b>=0&&Z_(m,g,x,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&D5(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){nO(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>AJ&&(s.glisse=!0),s.glisse&&(eO(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){Px(g,m.i);return}const x=performance.now();i&&x-i.t<kJ&&i.i===m.i?(CC(g,m.i),i=null):i={t:x,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[x,M]=a(p),b=T5(m,g,x,M);b<0||(D5(m,b),tO(m,b,Math.exp(-p.deltaY*CJ)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const BS=.05;function v1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of Np){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+BS;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function RS(e,t,n,o,r=BS,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=Ux[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Gs/2)*o-r,c+(d.v-Gs/2)*o-r,Gs*o+2*r,Gs*o+2*r)}}e.clip()}function BJ(e,t,n,o,r){if(t.echelle<=.01)return;const s=zf(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ca){e.beginPath();for(const c of Ux[n])c.h<=r||e.rect(t.x+(c.u-Gs/2)*s-.1,t.y+(c.v-Gs/2)*s-.1,Gs*s+.2,Gs*s+.2);e.clip()}e.fillStyle=Ne,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function FS(e,t,n,o,r,s,i,a=!1){const c=dU(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let uh=null;function RJ(e,t,n){const o=`${e.x}|${e.y}|${n}`;return uh?.cle!==o&&(uh={cle:o,ch:pU(e,t)}),uh.ch}Vf(()=>{uh=null});let To=null,Fc=null,Ay=null,r0=null;const bi=(e,t)=>({x:0,y:0,w:e,h:t});function $S(){const e={rogne:R0(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<aU&&!te()?{...e,balle:FJ}:e}function FJ(e,t,n,o,r){const s=l.gcT,i=o/os;FS(e,s,t,n,i,l.height,Ne);const a=_0(s);if(!(a>=q0)){if(a<=ca){r();return}e.save(),v1(e,a,t,n,i),r(),e.restore()}}let vn=null;function $J(){const e=D("cassureFond"),t=U.largeur,n=U.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!vn||vn.canvas!==e){const s=e.getContext("2d");if(!s)return null;vn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(vn.l!==t||vn.h!==n||vn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),vn.l=t,vn.h=n,vn.dpr=o);const{ctx:r}=vn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function IS(){vn&&(vn.canvas.width=0,vn.canvas.height=0,vn=null)}function IJ(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&$p(n)<1;if(!n||!r){IS();return}const s=$J();if(s){if(s.translate(U.origine.x,U.origine.y),o==="effondrement"||o==="entree"){_J(s,e,t);return}vJ(s,n,bi(e,t),R0()),kg(s,n,bi(e,t),$S()),qJ(s,()=>o_(s,n,R0()))}}Vf(IS);function qJ(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function _J(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=bi(t,n),i=e.globalAlpha;if(te()){const T=Go(r).entree;if(T<=0)return;e.globalAlpha=i*T,kg(e,o,s,$S()),e.globalAlpha=i;return}const a=W8(r);if(a<OJ)return;const c=pl(r,!1),u=pl(Math.max(ds,r-C_),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=zl(s),d=c.r/aC(),h=R0(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const x=(T,B)=>[f.cx+(T-c.x)/d,f.cy+(B-c.y)/d],[M,b]=x(p,m),[w,A]=x(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),kg(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:u.r/d*(1+UJ),zephyr:!1,lueur:gC(r)}),e.restore();const k=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,P=h.y+h.h-u.y;Math.max(Math.hypot(k,L),Math.hypot(E,L),Math.hypot(k,P),Math.hypot(E,P))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const OJ=.01,UJ=.05;function NJ(e){const t=D("lavisFond")?.clientHeight||l.height;return Gh(e,t).y-U.origine.y}function QJ(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=hs();if(te()){wy(e,o,bi(t,n),ug(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=U.origine.y;wy(e,o,bi(t,n),1,!1,(c,u)=>UF(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function jJ(e,t){const n=l.gcChoix;if(!n)return null;const o=Sx(n,n.iVrai,bi(e,t)),[r,s]=wJ(n,n.iVrai,o);return{x:r,y:s}}let Ii={masque:"",stick:"",bandeau:""};function GJ(e,t,n){if(l.gcPhase!=="retour")return;const o=hs(),r=te(),s=l.gcChoix,i=D("tawCanvas");if(To&&s&&i){const u=NJ(o),f=ge.page.masque,d=r?ug(o)<=0:u-f>=n;To.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(ug(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ii.masque&&(Ii.masque=h,To.racine.style.maskImage=h,To.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ii.bandeau&&(Ii.bandeau=a,dk((u,f)=>zF(u,f,o,r)));const c=(r?o>=K8.main?1:0:VF(o)).toFixed(2);if(c!==Ii.stick){Ii.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function zJ(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=bi(t,n),s=l.gcChoix,i=te();if(VJ(!s&&mJ(o.age)),!s)return!0;const a=Y_(o,i);wy(e,s,r,a,i);const c=D("tawCanvas");return c&&JJ(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,fh()),!0}function VJ(e){if(!(!Fc&&!e)){if(!Fc){const t=D("tawStage");if(!t)return;Fc=gJ(t)}Fc.poser(e)}}function JJ(e){return To||(To=TJ(e.parentElement??document.body),Ay=DJ(e,()=>({ch:l.gcChoix,b:bi(l.width,l.height),ouvert:fh()})),r0=t=>{const n=l.gcChoix;if(!(!n||!fh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")oO(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||rO(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",r0,!0),To.racine.addEventListener("click",t=>{fh()||(t.preventDefault(),t.stopPropagation())},!0),To)}function fh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&X_(l.gcTube)}function WJ(){To?.retirer(),To=null,Fc?.retirer(),Fc=null,MJ(),Ay?.(),Ay=null,r0&&window.removeEventListener("keydown",r0,!0),r0=null}function HJ(){WJ(),Ii={masque:"",stick:"",bandeau:""}}Vf(HJ);let v,dh=null;function xo(e){return dh??e}function YJ(e){v=e}let cw=!1,lw=!1;function XJ(e,t){if(e===cw&&t===lw)return;cw=e,lw=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function M1(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function KJ(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;M1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;M1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function qS(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function _S(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);qS(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function OS(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);qS(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function ky(e,t){v.fillStyle=e;for(let n=0;n<4;n++)_S(t,n);v.fillStyle=Gf(e,.35);for(let n=0;n<4;n++)OS(t,n)}function ZJ(e,t,n){v.fillStyle=e,_S(t,n),v.fillStyle=Gf(e,.35),OS(t,n)}function US(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function eW(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function Cy(e,t){if(e.muet)return;const n=J2(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*Kc;v.save(),v.globalAlpha=o,v.strokeStyle=V,v.fillStyle=V,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*eW(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;v.beginPath(),v.moveTo(c,u),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function Rd(e){return e==="mote"?Ma:fi}function tW(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-dp/2)}function NS(e,t,n,o,r,s=hp.lavis){jC(v,e,t,n,o,r,s)}function QS(e){const{couleur:t,alpha:n}=Hd(e*Ar.terniT,Ql);return{couleur:t,alpha:n,queue:Gf(t,Zs.encre),alphaQueue:n*Zs.opacite}}function nW(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=QS(e.terni);uJ(v,e,t,n)}function oW(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=QS(e.terni);fJ(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,NS(0,0,e.largeur,t,e.a*n),v.restore())}function Ly(e){const t=e.y??0;if(e.t==="bomb"){const o=Qf(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=jf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function rW(e){const t=e.gc,n=qx(e),o=l.gcT,r=e.x-t.x0,s=ni(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?va:xo(Ye):xo(V),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&uw(a.poly,r,s);v.fill();for(let a=i?pa:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||jS(rU(u))!==a||(c||v.beginPath(),uw(u.poly,r,s),c++);c&&(v.globalAlpha=n*a/pa,v.fill())}v.globalAlpha=n,Kc=n*KC(e),(e.t==="bomb"||e.t==="bombsq")&&Kc>0&&Cy(e,Ly(e)),Kc=1,v.globalAlpha=1}const pa=8;function jS(e){return Math.max(0,Math.min(pa,Math.round(e*pa)))}function uw(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let Kc=1,Pu=1;function Ey(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?va:xo(Ye);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??pe;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),ky(hn(Rd("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Hd(e.terni,hn(fi),lr),o=n?n.couleur:hn(Rd("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Hd(e.terni,hn(fi),lr),o=n?n.couleur:hn(Rd("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?ZJ(o,s,e.branche):ky(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:hn(Rd("mote")),alpha:1}:Hd(e.terni,hn(Ma)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=dp,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=xo(Ye);const n=Q6(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=xo(V);for(const{cote:n,rect:o}of fs(e,l.height)){const[r,s,i,a]=o,c=UC(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=xo(V),v.strokeStyle=xo(V),v.lineWidth=2;const n=Qf(e);v.beginPath(),v.arc(e.x,t,n,0,7),r1(e)?v.stroke():v.fill(),Cy(e,Ly(e));return}if(e.t==="bombsq"){v.fillStyle=xo(V),v.strokeStyle=xo(V),v.lineWidth=2;const n=jf(e);M1(e.x-n,t-n,n*2,n*2,3),r1(e)?v.stroke():v.fill(),Cy(e,Ly(e));return}if(e.t==="heart"){const n=e.rare?Ma:Ql,o=e.rare&&!te()?iG(e.battu??0):1,r=(e.s??0)*Ix*o;NS(e.x,t,r,n,1,hp.cueilli),e.rare&&(v.globalAlpha=.75*Pu,v.strokeStyle=Gf(n,.35),v.lineWidth=.8,v.beginPath(),QC(v,e.x,t,r+nn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=xo(V),v.strokeStyle=xo(V),v.lineWidth=2,KJ(e)}function sW(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function fw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*sW(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}v.closePath()}const dw=new WeakMap;function iW(e){const t=Jt()*rn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*rn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=V;const i=t*FT+ax()*rn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(dw.get(e)??0)+1;dw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,fw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,fw(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function hw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ne,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=V,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=V,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function GS(e,t,n=1){hw(2,-5,e,t,n),hw(2,5,e,t,n)}function aW(){v.strokeStyle=Ne,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function pw(e,t,n,o,r,s,i,a,c,u,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=V,v.lineWidth=1,v.lineJoin="round",v.fillStyle=$0(Ne,We.papier),M1(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Uj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ne,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=mv(r),v.fillStyle=V,v.textAlign="left",v.textBaseline="middle";const x=v.measureText(Zu[0]).width,M=v.measureText(Zu[1]).width,b=-Kg(s,x,M,r)/2;for(const w of Fj(s,x,M,r))v.fillText(Zu[w.i],b+w.x,.5);v.restore()}function mv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function cW(){if(l.apercu)return;const{bulles:e}=l.peur,t=te(),n=t?_j(Gp()):0;if(t?n===0:e.length===0)return;v.save(),v.font=mv(We.corps);const o=v.measureText(Zu[0]).width,r=v.measureText(Zu[1]).width;if(t){const s=Kg(n,o,r,We.corps)+2*Oj,i=pE(l.birdX,l.birdY,s,l.width);pw(i.x,i.y,s,i.h,We.corps,n,0,1,1,i.tx,i.ty)}else{const s=Kg(1,o,r,We.corps);for(const i of e){const a=qj(i,s,l.width,l.height);pw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function mw(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=mv(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ne,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=V,v.fillText(e,0,.5),v.restore()}function lW(){if(!l.apercu){if(te()){const e=Wj(pE(l.birdX,l.birdY,0,l.width).h);e&&mw(e.texte,e.x,e.y,qt.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Jj(e);mw(mE(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function uW(){const e=l.cueillette;if(!e||te())return;const t=uG(e.age);t!==null&&Ey({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ma:Ql,o=lG(e.age);for(const r of e.rare?aG(e.age):o?[o]:[])v.strokeStyle=$0(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(l.birdX,l.birdY,r.r,0,7),v.stroke()}const ac=[2,80,87],hh=[40,171,186],fW=[74,145,159],tf=()=>Ep(fW),Sy=[1,99,111],gw=[24,102,113],zS=[15,109,122],dW=[171,211,235],hW=[3,79,88],gn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,pW=18;function sn(e,t){const n=1/(ms()||1),o=Math.min(255,(ac[0]+(hh[0]-ac[0])*e)*n),r=Math.min(255,(ac[1]+(hh[1]-ac[1])*e)*n),s=Math.min(255,(ac[2]+(hh[2]-ac[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function gv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Js(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?pB(u,r,s):[0,0],h=e*(1+t*(.5+.5*gv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function w1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Ws(e,t=!0){const n=e.length,o=w1(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=w1(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function yw(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*gv(u-n*1.7,t*1.4))*o,0,1),d=w1(e,a===0?i-1:a-1,a),h=w1(e,a,c),p=e[a];v.strokeStyle=sn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let m2=null;function mW(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function gW(){if(l.bouOn){const e=l.bouPh,t=X.r,n=X.dur-l.bouT-(te()?0:X.ondeImplo),o=z(n/pW,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=X.endWin){const b=l.bouT/X.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,u);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,gn(tf(),0)),h.addColorStop(.66,gn(tf(),(.06*r).toFixed(3))),h.addColorStop(.88,gn(Sy,(.18*r).toFixed(3))),h.addColorStop(1,gn(Sy,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=Js(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=sn(.06,.2*r),Ws(y),Ws(Js(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const x=Js(t*p,.3+a,e*.85+.6,m,g,f),M=Js(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=sn(.22,.42*r),Ws(x),Ws(M,!1),v.fill("evenodd"),yw(x,e*.85,m,i,r,1.1),yw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*gv(w,e*.7+b*.13),k=(.86+.04*Math.sin(e*.9+b))*t,E=k+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),P=z(A*i,0,1);v.strokeStyle=sn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*A,v.beginPath(),v.moveTo(Math.cos(w)*k,Math.sin(w)*k);const S=w+L,T=(k+E)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),v.stroke()}m2??=mW();for(const b of m2){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=z((w-.76)/.4,0,1)*i;v.fillStyle=sn(A,(.22+.55*A)*r),v.beginPath(),v.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),v.fill()}v.restore()}else m2=null;CW(),EW(),SW(),TW()}function yW(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!te()?.85+.15*Math.sin(l.bouPh*1.6):1;v.fillStyle=gn(tf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,gn(gw,0)),r.addColorStop(1,gn(gw,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const bW={bleue:di,rouge:Nl};function xW(){if(!te())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=$0(hn(bW[e.cote]),Number((st.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function vW(){if(!l.bouOn||l.bouFond<.02)return null;const e=v.createRadialGradient(l.birdX,l.birdY,X.r*.8,l.birdX,l.birdY,X.chaleurR);return e.addColorStop(0,gn(hh,.95)),e.addColorStop(.25,gn(tf(),.8)),e.addColorStop(.6,gn(Sy,.35)),e.addColorStop(1,gn(zS,0)),e}function MW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function wW(e){const t=X.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??pe;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function AW(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function kW(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/X.fisDur,0,1),o=e.w??pe,r=AW(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of fs(e,l.height)){const[i,a,c,u]=s;v.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=sn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function CW(){if(l.bouOnde<0||!l.bouOn||te())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=X.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",l.bouOnde<X.ondeImplo){const a=l.bouOnde/X.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Ws(Js(f,.08,s*.9,s*.3)),v.strokeStyle=sn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,gn(dW,(.85*d).toFixed(3))),h.addColorStop(.5,gn(tf(),(.45*d).toFixed(3))),h.addColorStop(1,gn(zS,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(l.bouOnde-X.ondeImplo)/X.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;Ws(Js(u,.1,s*.9,s*.3)),v.fillStyle=sn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=sn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);Ws(Js(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=sn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function LW(e,t){if(e===0){US(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function EW(){if(l.bouTroph.length){v.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),LW(e.forme,e.s),v.globalAlpha=t,v.fillStyle=V,v.fill(),v.fillStyle=sn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function SW(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=sn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=Ye):(v.globalAlpha=1,v.fillStyle=sn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function PW(){if(l.bouParts.length){v.save(),v.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?gn(hW,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function TW(){if(l.bouPop<0)return;const e=l.bouPop/Y6,t=1-(1-e)*(1-e)*(1-e),n=X.r+(l.bouPopR*1.05-X.r)*t;v.save(),v.translate(l.bouPopX,l.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=sn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),Ws(Js(n,.2,l.bouPop*.2,l.bouPop*.05)),v.strokeStyle=sn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function DW(){const{braise:e}=l;if(!e)return;v.save();const t=hn(fi);v.fillStyle=t;const n=e.noir?[]:nx(e,lr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!te()?C8(e.trem,lr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=rL(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{sL(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}ky(t,e.s),v.restore()}function BW(){const{relic:e}=l;if(!e)return;v.save();const t=hn(Ma);if(!l.injecting){v.fillStyle=t;for(const r of nx(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!te()?C8(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=tW(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=dp,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function RW(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=hn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=hn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function FW(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function $W(){if(l.shards.length){v.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of FW(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?fx(e.col):V,v.fill(),v.restore()}}v.restore()}}function IW(){if(l.pulses.length){v.save(),v.strokeStyle=V,v.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/f6;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(l.width/2,l.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function qW(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let g2=!1;function _W(){v.globalAlpha=1;for(const e of XQ(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>V6(i.glycine??0,i.life/i.maxLife*VL(i)*J6(bp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function OW(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=fF(l.gcT);if(t<=.01)return;const n=cl(xr(),Zr()),o=Oe.lisere.largeur;for(let r=pa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||es(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?jS(qx(a)):pa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&r1(a))!==s)){for(const u of qO(a,l.height))if(!(u.length<6)){i||v.beginPath(),v.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)v.lineTo(u[f],u[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=Oe.lisere.force*t*r/pa,v.lineWidth=s?$x+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function VS(e){if(l.apercu||l.spectateur)return;if(v.globalAlpha=l.injPhase==="blink"?e?1:.2:1,v.fillStyle=V,v.strokeStyle=V,v.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){v.globalAlpha=1;return}if(UW()||QW()){v.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!g2){g2=!0,v.save(),v.translate(l.birdX,l.birdY),v.scale(t,t),v.translate(-l.birdX,-l.birdY),VS(e),v.restore(),g2=!1;return}const n=WI();if(l.dlBoule>0||n>0){YW(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const b=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/b)%2===1}const r=l.rebuildT>0?1-l.rebuildT/c6:1;if(l.rebuildT>0){v.save(),v.fillStyle=V;for(let b=0;b<11;b++){const w=b*.5712+r*.9,A=(1-r)*(30+b*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const k=2.2+b*7%5*.5;v.save(),v.translate(l.birdX+Math.cos(w)*A,l.birdY+Math.sin(w)*A),v.rotate(w+r*3),US(0,0,k),v.fill(),v.restore()}v.restore()}v.save(),v.translate(l.birdX,l.birdY);const s=Hl();if(v.rotate(s.rot),v.scale(s.sx,s.sy),l.rebuildT>0){const b=r-1,A=.55+.45*(1+2.70158*b*b*b+1.70158*b*b);v.scale(A,A),v.globalAlpha*=Math.min(1,r*1.9)}const i=te(),a=l.gcPhase==="montee"?JS(l.gcT,i):0,c=l.gcPhase==="montee"?yv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-Ie.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?b=>(u.noirZephyr.get(b)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(b,w)=>(u.noirYeux.get(100*b+w)??1/0)<=f:void 0,g=a>ca||d;g&&(v.save(),v1(v,a,0,0,1,h));const y=Zj(s.rot,i);y?(v.beginPath(),cB(s.queue).forEach((b,w)=>{const[A,k]=y(b);w?v.lineTo(A,k):v.moveTo(A,k)}),v.closePath()):xp(v,s.queue),o?v.stroke():v.fill();const x=l.gcPhase==="montee"&&i?Q8(l.gcT):0;if(x>.004&&!o){const b=v.globalAlpha;v.globalAlpha=b*x,v.lineWidth=Mx,v.strokeStyle=cl(xr(),Zr()),v.stroke(),v.globalAlpha=b,v.strokeStyle=V,v.lineWidth=1.5}g&&v.restore();const M=c>ca||p;if(M){v.save();const b=l.gcPhase==="montee"?il(l.gcT):0;RS(v,c,Qp(b),zf(b),void 0,m)}if(l.stunTimer>0)v.strokeStyle=V,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{l.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const b=l.cueillette!==null&&fG(l.cueillette.age),w=l.gcPhase==="montee",A=w?il(l.gcT):cE(i);if(b)aW();else if(A>.01){const k=w?WS(pl(l.gcT,i),l.birdX,l.birdY,1,A):Rj(...s1(l.lookX,l.lookY),i),E=y?(L,P)=>{const[S,T]=y([L,P],_n.yeux);return[S-L,T-P]}:void 0;Lf(v,Math.max(s.ouv,Math.min(1,A*3)),A*(w?1:We.yeux),k,E)}else{const[k,E]=s1(l.lookX,l.lookY);GS(k,E,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function JS(e,t){return e<ja?_0(Math.max(0,e-Ie.relais),t):_0(e,t)}function yv(e,t){return e<ja?N5(Math.max(0,e-Ie.relais),t):N5(e,t)}function UW(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=te(),t={x:l.birdX,y:l.birdY},n=Cx(e),o=Ex(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&y2(o,0,o.alpha*(1-o.roule)),o.roule>0&&y2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=cl(xr(),Zr());FS(v,r,o.x,o.y,o.echelle,l.height,s);const i=Nx(r)>.01;return y2(o,o.roule,o.alpha,JS(r,!1),i),i&&NW(o,t,n),!0}function NW(e,t,n){const o=l.gcT,r=il(o),s=Hl(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Qp(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=RJ(t,n,L_()),p=yU(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=yv(o,!1);m>=q0||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>BJ(v,g,y,r,m)),v.restore())}function QW(){if(l.gcPhase!=="retour")return!1;const e=hs(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=te()?GF(e,t,n):jF(e,jJ(l.width,l.height)??t,t,n);return o&&jW(o),!0}function jW(e){const t=Hl();v.save(),v.globalAlpha=e.alpha,v.translate(e.x,e.y);let n=1;if(e.vol)v.rotate(t.rot),v.scale(t.sx,t.sy),xp(v,t.queue);else{const r=e.g;v.rotate(t.rot*r),v.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),v.scale(e.echelle,e.echelle),n=e.echelle,tx(v,e.roule,os,t.queue)}v.fillStyle=V,v.fill();const o=e.reserve;if(o){if(o.fil>.002&&(v.globalAlpha=e.alpha*o.fil,v.lineWidth=(o.lisere+2*ge.reserve.filLarg)/n,v.strokeStyle=V,v.stroke()),o.liseA>.002&&o.lisere>.01){v.globalAlpha=e.alpha*o.liseA,v.lineWidth=o.lisere/n;const[r,s,i]=xr();v.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,v.stroke()}v.globalAlpha=e.alpha}if(e.vol){const[r,s]=s1(l.lookX,l.lookY);GS(r,s,t.ouv)}else Lf(v,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);v.restore()}function y2(e,t,n,o=0,r=!1){if(o>=q0)return;const s=Hl(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>ca;a&&(v.save(),v1(v,o)),v.fillStyle=V,tx(v,t,os,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=Mx/e.echelle,v.strokeStyle=cl(xr(),Zr()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!l.gcTube?0:Go(l.gcT).entree,u=il(l.gcT),f=e.croise?0:yv(l.gcT,!1);c<1&&!r&&f<q0&&(v.globalAlpha=n*(1-c),f>ca&&(v.save(),RS(v,f,Qp(u),zf(u))),Lf(v,Math.max(s.ouv,Math.min(1,u*3)),u,WS({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ca&&v.restore()),v.restore(),c>0&&l.gcTube&&(v.save(),v.globalAlpha=n*c,a&&v1(v,o,e.x,e.y,e.echelle),Zk(v,e.x,e.y,os*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:cl(xr(),Zr()),liseA:e.lisere}),v.restore())}function WS(e,t,n,o,r){const[s,i]=s1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return lE(s,i,a/u*o,c/u*o,r)}function Fd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const GW=[-2.05,-1.35,-.7,-.05,.6,1.25],zW=[-1.75,-.85,.25],VW=10,JW=8,WW=60;function HW(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;v.save(),v.strokeStyle=V,v.lineCap="round",v.lineWidth=1,GW.forEach((s,i)=>{if((Math.floor(o/JW)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,zW.forEach((s,i)=>{const a=WW,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ne,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function YW(e,t){const n=ee.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=JB(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Fd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Fd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/VW),x=Fd(y)*Math.PI*2,M=.55+.45*Fd(y+71),b=[l.lookX+(Math.cos(x)*M-l.lookX)*h,l.lookY+(Math.sin(x)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),k=d*(1-.18*w);if(WB(v,m,g,u,r,l.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(A,k),v.rotate(u),v.fillStyle=V,tx(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const E=1-.45*s;v.scale(E,E),Lf(v,1-o,h,b),v.restore()}v.restore(),HW(m,g,h),a>0&&iJ(v,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function em(){const{width:e,height:t}=l;if(v.clearRect(0,0,e,t),IJ(e,t),zJ(v,e,t)){z3();return}QJ(v,e,t),yW(e,t),PW(),xW(),cW();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(v.globalAlpha=.2),OW();const o=vW();for(const r of l.obs){if(r.dead||es(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){rW(r);continue}r.gc&&(Pu=qx(r),Kc=Pu*KC(r),v.globalAlpha=Pu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=zb(r),c=Vb(r),u=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(u,u),v.translate(-a,-c)}Ey(r);const i=r.bouChaud??0;if(i>0||o&&MW(r)&&wW(r)){const a=v.globalAlpha;i>0?(dh=sn(i,1),v.globalAlpha=a*i):(dh=o,v.globalAlpha=a*l.bouFond),Ey(r),dh=null,v.globalAlpha=a}r.bouFis&&kW(r),s&&v.restore(),r.gc&&(Pu=1,Kc=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of l.eclatsFente)v.globalAlpha=z(r.life/Xe.eclatVie,0,1),v.fillStyle=V,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,l.tn&&iW(l.tn),l.slowActive&&(v.globalAlpha=.06,v.fillStyle=hn(di),v.fillRect(0,0,e,t),v.globalAlpha=1),l.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),XJ(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),RW(),DW(),BW(),gV(v),$W(),IW(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of l.floats)v.globalAlpha=z(r.life/42,0,1),v.fillStyle=r.col||m6,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",_W();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?va:r.pouvoir===void 0?sB(i):hn(tL(r.pouvoir));const a=r.bulle?zQ(r):1,c=r.life/r.maxLife*a*J6(r.a??bp,i);if(r.bulle){const u=YQ(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,V6(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,u.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}qW(l.slowMotes,hn(di)),eJ(v),nW(),uW(),lW(),D_(v,e,t),VS(n),oW(),gW(),z3(),xN(v,e,t),MN(),KV(),ux(v,Zr()),wN(v),GJ(v,e,t)}const bw=24,xw=8;function XW(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+bw,c=n-Se-bw;for(let u=t*.2;u<=t*.4;u+=xw)for(let f=a;f<=c;f+=xw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,KW(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function KW(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of fs({...e,x:t},r))a=Math.min(a,ZW(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Se,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/Ks*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function ZW(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let Fi=null,vw=null;function HS(){if(Fi)return Fi;const e=C("tawCanvas");return Fi=Tb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,Se,t-Se),l.birdY=z(l.birdY,on+Se,n-on-Se)}),YJ(Fi.ctx),l.width=Fi.width,l.height=Fi.height,Fi}const YS=PT(()=>XS());function eH(){const e=i6(),t=e?performance.now():0;em(),e?.("vol",performance.now()-t)}function mo(){return vw??=Ci({step:YS.pas,draw:eH}),vw}const Mw=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function XS(){if(!l.apercu)return W4();const e=Mw.map(n=>l[n]),t=W4();return Mw.forEach((n,o)=>{l[n]=e[o]}),t}const tH=40;function nH(e){Mv({garderTenue:!0},!0),tm(),l.apercu=!0,e&&oH(e(l.width,l.height)),mo().start()}function oH({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+tH)/t),em()}function rH(e){if(!l.apercu)return;const t=XW(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function sH({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,r9(),(Xs.actif||xv!==null)&&(Af(l,null),cS()),(!e||!SS())&&LS(),vv(),Lp())}function bv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function KS(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",mo().stop(),Zp(),D("tawPauseOverlay")?.classList.add("on"),bv(!0))}function ZS(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),bv(!1),mo().start())}function Py(){l.injecting||l.apercu||(l.phase==="play"?KS():l.phase==="paused"&&ZS())}function Qre(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",mo().stop(),Zp(),!0)}function jre(){l.phase==="paused"&&(l.phase="play",mo().start())}function Gre(){return l.phase!=="paused"||(l.phase="play",XS(),em(),l.phase!=="play")?!1:l.injecting?(mo().start(),!1):(l.phase="paused",!0)}function zre(e){YS.regler(e)}let xv=null;function Vre(e){xv=e}function iH(){l.apercu||dx()&&(l.slowActive=!0,l.slowTimer=$b,Aj())}let ph=0;const aH=["left","top","width","height"];function e9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function t9(e){for(const t of aH)e.style.removeProperty(t)}function A1(){ph&&window.clearTimeout(ph),ph=0;const e=C("tawStage");e.classList.remove("part","revient"),t9(e)}function cH(){A1();const e=C("tawStage"),t=()=>{A1(),e.classList.remove("show"),tm()};if(!e9(e))return t();e.classList.add("part");const n=Pb(e);if(!(n>1))return t();ph=window.setTimeout(t,n)}let mh=0;function s0(){mh&&window.clearTimeout(mh),mh=0;const e=C("tawResult");e.classList.remove("part"),t9(e)}function lH(){s0();const e=C("tawResult"),t=e.classList.contains("show")&&e9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Pb(e);return n>1?(mh=window.setTimeout(s0,n),!0):(s0(),!1)}const n9="distance",o9="duree",ww={libre:"Vol terminé",jour:"Vol du jour"};function uH(){l.phase="over",l.live=!1,mo().stop(),av(),jp(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,Xs.actif){const n=Xs.finir(e);Qo("#tawResult .g-over-title").textContent=ww.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Xs.resultat().meilleur}`)}else{const n=Cm("zephyr",e);Cm(n9,l.progress);const o=Math.floor(l.dureePas/Wn);Cm(o9,o),xt.noterVol({duree:o,score:e,distance:l.progress}),Qo("#tawResult .g-over-title").textContent=ww.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${ju("zephyr")}`)}cH(),s0(),C("tawResult").classList.add("show")}function tm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function vv(){D("tawStick")?.classList.add("on")}function fH(){mo().stop(),Xl(),av(),jp(),Sb(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Zp(),A1(),s0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),tm()}function r9(){const e=Xs.commencer();Sb(e??xv),H.jour(e!==null),wT()}function dH(){Sb(null)}function Mv({garderTenue:e=!1}={},t=!1){const n=lH();A1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=HS();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Xl(),av(),jp(),t?dH():r9(),JD(),hj(),g$(),vS(),cS(),l.phase="play",l.live=!0,(!e||!SS())&&LS(),fr("tawScore",0),fr("tawSouffle",0),Df(!1),ns(),hk(),vv(),D("tawPauseOverlay")?.classList.remove("on"),bv(!1)}function s9(){mo().start()}function i9(e={}){Mv(e),s9()}function hH(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function pH(){lV(),em()}function mH(){mo().stop(),l.phase="suspended"}function gH(e,t=0,n=0,o=e){xV(),D("tiScoreSlot")?.classList.remove("on"),vS();const r=o?o6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,ns(),l.relicTimer=u6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,yp(),Yz(l.birdX,l.birdY,t);const i=Math.round(l6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),vv(),mo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,mo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,Df(!1)),!o){Au(0),fr("tawScore",Math.floor(l.score)),ns(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Au(r),m&&at.suivre(m);const g=t>0?Math.max(200,t-LG):1500,y=performance.now(),x=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);fr("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(at.setValue(A),Au(A),m&&at.suivre(m),b<1){requestAnimationFrame(x);return}fr("tawScore",p),at.setValue(0),Au(0),at.home(()=>{d=!0,h()})};requestAnimationFrame(x)}let Aw=!1;function yH(){if(Aw)return;Aw=!0,HS(),sk({onDeath:uH,onRelicCaptured:dV,onStake:(t,n,o)=>{tm(),at.start(t,n),requestAnimationFrame(()=>at.toEl("tiScoreSlot")),n>1?at.porterFerveur(gS(t,n)):at.setMult(o)}}),IV({togglePause:Py,activateSlow:iH,fireTirage:EV}),C("tawAgainBtn").addEventListener("click",()=>i9());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Py()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),ZS())}),Db(()=>{l.phase==="play"&&KS()}),Lp()}function bH(e){l.gaugesHeld=e}const Qt={install:yH,start:i9,preparer:Mv,envol:s9,placeDeDepart:hH,apercu:nH,choisirDepart:rH,finApercu:sH,stop:fH,suspend:mH,togglePause:Py,resumeFromInjection:gH,arreterSpectateur:Xl,holdGauges:bH,nameInfo:SV,hideName:pH,features:ik};function Sn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Ty(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function xH(e,t,n){return n?!!(Sn(e)===n||t.some(o=>Sn(o)===n)||n.length>=4&&(Ty(n,Sn(e))<=2||t.some(o=>{const r=Sn(o);return r.length>=4&&Ty(n,r)<=2}))):!1}function vH(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function a9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const MH=5,wH=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Ti(e){return Math.max(1,Math.min(MH,e|0))}function AH(e,t){e&&(t!=null&&(e.textContent=String(t)),xa(e,"juice-pop"))}function kH(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function wv(e){return e?.querySelector(":scope > .juice-combo")??null}function Yf(e,t,n=!1){if(!e)return;let o=wv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Ti(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),xa(o,"bump"),n&&xa(o,"shake")}function c9(e,t){wv(e)?.classList.toggle("warn",t)}function Ja(e){const t=wv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function CH(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Wa(e){const t=e.combo??0,n=Ti(t);if(e.scoreEl&&e.scoreValue!=null&&AH(e.scoreEl,e.scoreValue),e.host&&Yf(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&kH(o,r,s);const i=wH.find(a=>a.at===t);i&&CH(i.label)}let b2=null;function l9(){return b2??=Eb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw b2=null,e}),b2}const LH=`[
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
]`,EH=`{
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
}`,SH=`{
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
`,er=JSON.parse(LH),PH=JSON.parse(EH),TH=JSON.parse(SH);function u9(e){return PH[e]??null}function DH(e){return TH[e]??null}function Tu(e){return e!==""&&e!=="—"}function BH(e){return Tu(e)?e.split(" et "):[]}const kw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function RH(e,t){return kw[e.kind]===kw[t.kind]}function Cw(e,t){return Sn(e.title)===t||e.accepted.some(n=>Sn(n)===t)}function FH(e,t,n){return xH(e.title,e.accepted,t)?Cw(e,t)?!0:!n.some(o=>o!==e&&Cw(o,t)):!1}function Ha(e,t){C(e).addEventListener("click",()=>{H.active||t()})}const k1=new Set;function f9(e){return k1.add(e),()=>k1.delete(e)}function Jre(e){for(const t of k1)e?t.figer():t.rendre()}function Wre(){for(const e of[...k1])e.ecouler()}function Xf({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return f9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const x2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],$H=["1","2","3","4","5","6","7","8","9","0"],IH=["W","X","C","V","B","N","'","-"],Av="⌫",Lw="123",qH="ABC";function _H(e,t){return t===Av?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function cc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Av&&n.setAttribute("aria-label","Effacer"),n}function $d(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function d9(e,t){const n=$d(x2[0].map(c=>cc(c))),o=cc(Lw,"large");e.append(n,$d(x2[1].map(c=>cc(c))),$d([...IH.map(c=>cc(c)),cc(Av,"large")]),$d([o,cc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?$H:x2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?qH:Lw};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=_H(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(kf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const OH="(orientation: landscape) and (max-height: 500px)",hr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},h9=42,UH=24,Zc=e=>Math.min(1,Math.max(0,e)),Dy=e=>e*e*(3-2*e),p9=e=>1-(1-e)**3;function ea(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function m9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function g9(){return matchMedia(OH).matches}function NH(e,t,n,o=hr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Zc((e-t*s)/r)}function QH(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,h9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function y9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function b9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function kv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function jH(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function x9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/hr.duree):Math.max(n,t-c/hr.retour)},i=Ci({step(){return s(1e3/Wn),t!==n},draw:r}),a=c=>{n=c,m9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){g9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*hr.retour):0,pas(c){s(c),r()}}}function GH(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ea(e,s,1)*t,y:ea(e,s,2)*n,rayon:n*.5+ea(e,s,4)*n*.45,retard:ea(e,s,3)*.32}))}function zH(e,t){const{style:n}=e.el;if(t<=0){v9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-Dy(Zc((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(hr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),kv(n);return}n.filter=`blur(${(Dy(Zc(t*1.7))*hr.flou).toFixed(2)}px)`,b9(n,y9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*p9(Zc((t-o.retard)/.62))}))))}function v9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),kv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function M9(e,t){let n=[];return x9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=QH(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:GH(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>zH(r,NH(o,s,n.length)))},rendre(){for(const o of n)v9(o),o.eau.remove();n=[]}})}function VH(e,t,n=UH){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ea(f,d,7)*.4)*a,p=r+(f+.3+ea(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function JH(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function WH(e,t){let n=null,o=[];return x9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=VH(r,JH(s)).map(x=>({...x,px:(x.x-a)*d,py:(x.y-c)*d})),m=p.map(x=>Math.hypot(f-x.px,h9-x.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((x,M)=>({x:x.px,y:x.py,rayon:h*(.9+ea(x.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-hr.ecart);n.style.opacity=(1-Dy(Zc((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(hr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),b9(n.style,y9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*p9(Zc((r-i.d*hr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),kv(n.style),delete n.dataset.eau),n=null,o=[]}})}const C1=new WeakMap;function w9(e){const t=C1.get(e);t!==void 0&&clearTimeout(t),C1.delete(e)}function A9(e){w9(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function nm(e,t=!1){w9(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!g9()||m9()){e.classList.remove("part"),ne(e);return}e.classList.add("part"),C1.set(e,setTimeout(()=>{C1.delete(e),e.classList.remove("part"),ne(e)},hr.listePart))}const HH={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function YH(e,t,n,o=Math.random){const r=HH,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const x=c(g,y,u);x>d&&(d=x,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let x=r.marge;x<=n-u.h-r.marge;x+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,x,u.w,u.h,r.ecartMin)){f={x:M,y:x};break e}const b=a(M,x,u.w,u.h);b<y&&(y=b,f={x:M,y:x})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Id=2e4,k9=45e3,Ew=4e3,Sw=.45,XH=2400,KH=2600,ZH=3800,eY=2e3,tY=2400,nY=[0,.2,.4,.55,.7];let om=!1,qi=[],Vo=null,i0=0,Gr=0,Vn=!1,a0=0,Dr=0,c0=3,L1=0,Ro=!1,ar=0,E1=!0,Cv=0,Je=!1,Hs=[],S1=0,Ts=0,By=[],rm=[],nf=0,Ds=[];const P1=new Set,Ra=M9(()=>C("stage"),()=>Ds.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function oY(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function rY(){const e=Je?nY[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,Cv/8);return{cap:Sw-(Sw-.2)*e,start:Ew+(8e3-Ew)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function sY(){if(Je){const t=er.filter(n=>n.tier===H.level);return Sh("pixele",t.length?t:er,n=>n.title)}qi.length||(qi=zt(er.map((t,n)=>n)));let e=qi.pop();return Vo&&er[e].title===Vo.title&&qi.length&&(qi.unshift(e),e=qi.pop()),er[e]}function iY(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=YH(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const aY=/[a-z0-9\u00c0-\u024f]/i;function C9(e){return aY.test(e)}function cY(e){const t=[...e].map(C9),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=zt(n.filter(i=>!o(i)));return r.concat(s)}function lY(e,t){return t>0&&e>=t?1:0}function uY(e){By=[...e].map(n=>({ch:n,letter:C9(n)})),rm=cY(e),nf=0;const t=C("amask");t.style.setProperty("--mask-n",String(By.length)),t.classList.remove("rate")}function Ry(){const e=new Set(rm.slice(0,nf)),t=C("amask");ne(t),By.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function fY(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),P1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);P1.add(a)})}function L9(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function Lv(){for(const e of P1)clearInterval(e);P1.clear()}function dY(e){const t=document.createElement("span");t.className="flag";const n=DH(e);return n?(t.innerHTML=n,t):(l9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function hY(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=u9(e.val)??"";else if(e.kind==="pays")t.append(...BH(e.val).map(dY),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?a9(n):n}return t}function l0(){Vo=sY();const e=Vo;cancelAnimationFrame(Gr),Vn=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",Fa(),Ra.oublier(),t.focus(),uY(e.title),Ry();const n=vH(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Tu),r=[];n.forEach((y,x)=>{const M=n.length>1?XH*Math.pow(x/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:KH}),Tu(e.year)&&r.push({kind:"year",val:e.year,at:ZH}),Tu(e.studio)&&r.push({kind:"studio",val:e.studio,at:eY}),u9(e.title)&&r.push({kind:"motif",val:e.title,at:tY}),Tu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Id-6e3,a=zt(r);a.forEach((y,x)=>{y.at=Math.round(s+(i-s)*(a.length>1?x/(a.length-1):0))}),Lv();const c=C("stage");ne(c),Ds=[{kind:"categorie",val:a9(e.kind),at:0},...a].map(y=>{const x=hY(y);return c.appendChild(x),{...y,shown:!1,gone:!1,hideAt:0,el:x}}),iY(Ds);const f=rY(),d=Je?0:Math.floor(rm.length*f.cap);let h=!1;i0=performance.now();let p=0,m=i0;const g=y=>{if(Ts){m=y,Gr=requestAnimationFrame(g);return}const x=y-i0,M=Math.min(1,x/Id),b=Ra.enCours();b||(p+=y-m),m=y;let w=0;Je?w=E9(y):C("timebar").style.width=`${100-M*100}%`;const A=C("score").parentElement;if(c9(A,Vn&&(Je?w:M)>.82&&Dr>=2),!b)if(x>=Id-f.finalWin){if(!h){h=!0;for(const L of Ds)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&L9(L.el,L.val)}}else for(const L of Ds)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+oY(L.kind)*f.flashMul,L.kind==="year"&&fY(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const k=p-f.start,E=Je?lY(Ds.filter(L=>L.shown).length,Ds.length):k<=0?0:Math.min(d,Math.floor(d*Math.min(1,k/(Id-f.start))));if(E>nf&&(nf=E,Ry()),Je?w>=1:M>=1){wl(!1);return}Vn&&(Gr=requestAnimationFrame(g))};Gr=requestAnimationFrame(g)}function E9(e){const t=Math.min(1,(e-S1)/k9);return C("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function S9(e){!Ts&&E9(e)>=1||(Gr=requestAnimationFrame(S9))}function Pw(){if(ar=0,Je&&H.ecoule){Ro=!0,C("go").disabled=!0,Iy();return}l0()}function wl(e){if(!Vo)return;const t=Vo;Vn=!1,cancelAnimationFrame(Gr);const n=e&&Ra.enCours();Fa(e);const o=e?0:Ra.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(xt.reconnaitre("pixele",t.title),xt.mesurer("pixele",Math.round(performance.now()-i0)));const r=C("score").parentElement;c9(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||Je,e||(C("go").textContent="Suivant"),Lv();for(const a of n?[]:Ds)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&L9(a.el,a.val);if(nf=rm.length,Ry(),C("amask").classList.toggle("rate",!e),Je||(C("timebar").style.width="0%"),e){Dr++;const c=100*(Je?1:Ti(Dr));a0+=c,Cv++,Dr>L1&&(L1=Dr),Wa({scoreEl:C("score"),scoreValue:a0,gain:c,host:r,combo:Dr,perfect:!0}),C("result").className="result bad",ne(C("result")),Je&&(Hs.push(!0),$y(),Yr(Hs)&&(Ro=!0,C("go").disabled=!0,Iy())),Ro||(ar=setTimeout(Pw,o+Pa))}else Dr=0,Ja(r),c0--,ps("aLives",c0,Je?$t:3),C("result").className="result bad",ne(C("result")),Je?(Hs.push(!1),$y(),s=Yr(Hs)||H.ecoule,s||(ar=setTimeout(Pw,o+rs))):s=c0<=0;C("score").textContent=String(a0),C("streak").textContent=String(Dr),Je&&!Ro&&!s&&(Gr=requestAnimationFrame(S9)),s&&(Ro=!0,C("go").disabled=!0,ar=setTimeout(()=>{ar=0,Iy()},o+rs))}function Fy(e){if(!Vn||!Vo)return;const t=Sn(e);if(t){if(FH(Vo,t,er)){wl(!0);return}wl(!1)}}let si=[],ko=-1;function Fa(e=!1){nm(C("sug")),si=[],ko=-1,e||Ra.fermer()}function P9(){const e=C("sug");ne(e),si.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===ko&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function pY(){const e=Sn(C("answer").value),t=Vo;if(!Vn||!t||e.length<1){Fa();return}if(si=er.filter(n=>RH(n,t)&&Sn(n.title).includes(e)).slice(0,6),!si.length){Fa();return}ko=-1,P9(),A9(C("sug")),Ra.ouvrir()}function Tw(e){const t=si[e];t&&(C("answer").value=t.title,Fa(!0),Fy(t.title))}function $y(){const e=D("aRemain");if(!e)return;if(!Je){e.style.display="none";return}const t=Na(Hs);e.textContent=Qa(t),e.style.display="",H.showDiamonds(t)}function Iy(){Ro=!0,Vn=!1,cancelAnimationFrame(Gr),C("go").disabled=!0,C("answer").disabled=!0;const e=Je&&!H.ecoule&&Ul(Hs);za("aOver",e);const t=C("aOverSub");ne(t),Je?(H.report(e),C("aOverScore").textContent=`${Hs.filter(Boolean).length} / ${ki}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${a0}`,t.style.display="",t.append(`Série max ${L1}`)),Je||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function T9(){ar&&clearTimeout(ar),ar=0}function D9(){T9(),Je=H.active,Hs=[],a0=0,Dr=0,Cv=0,c0=Je?$t:3,L1=0,Ro=!1,C("score").textContent="0",C("streak").textContent="0",Yf(C("score").parentElement,0),ps("aLives",c0,Je?$t:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,qi=[],Vn=!1,C("result").textContent="",C("result").className="result",$y()}function qy(){om=!0,D9(),E1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",S1=performance.now(),l0()}function mY(){om=!0,E1=!0,D9(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function gY(){T9(),om=!1,Vn=!1,cancelAnimationFrame(Gr),Lv(),Fa(),nm(C("sug"),!0),Ra.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let Dw=!1;function yY(){if(Dw)return;Dw=!0;const e=C("answer");e.addEventListener("input",pY),d9(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Tw(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{Ro||E1||ar||(Vn?e.value.trim()?Fy(e.value):wl(!1):l0())}),C("aGoBtn").addEventListener("click",qy),Ha("aOverAgain",qy),Ho(t=>{if(!om)return!1;if(ar)return t.key==="Enter";if(Ro)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(E1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),ko+=t.key==="ArrowDown"?1:-1,ko<0&&(ko=si.length-1),ko>=si.length&&(ko=0),e.value=si[ko].title,P9(),!0):t.key==="Escape"?(Fa(),!0):t.key!=="Enter"?!1:n&&ko>=0?(t.preventDefault(),Tw(ko),!0):Vn?(e.value.trim()?Fy(e.value):l0(),!0):(l0(),!0)},{section:"game",allowWhileTyping:!0})}function bY(){Ro||!Vn||!Vo||wl(!1)}function xY(){Ro||!Vn||!Vo||wl(!0)}f9({figer(){Je&&!Ts&&(Ts=performance.now())},rendre(){if(!Ts)return;const e=performance.now()-Ts;Ts=0,i0+=e,S1+=e},ecouler(){if(!Je)return;Ts=0,S1=performance.now()-k9-1}});const vY={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:mY,stop:gY,begin:qy,passer:bY,reussir:xY},Kf=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],MY=Kf.length,Ev=3,B9=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],_y=B9.length,wY=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],Bw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},AY=4e4;let Du=0,ta=1,T1=Ev,Wi=0,ct=!1,Ys=[],Oo=2,qs=2,ma=[],as=[],Fo=0,lt="idle",R9=0;const D1=new Set;function Sv(e,t){const n=setTimeout(()=>{D1.delete(n),e()},t);D1.add(n)}function Kl(){for(const e of D1)clearTimeout(e);D1.clear()}const sm=Xf({fillId:"mtimeFill",duration:AY,onExpire:()=>{!ct||lt==="over"||Ny(!1)}}),F9=e=>B9[Math.min(e,_y)-1];function kY(e){const t=F9(e)[2];return e<=_y?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-_y)))}const Rw=e=>25*e;function CY(e){const t=H.level,n=wY[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function LY(e){return pp([...Array(Kf.length).keys()]).slice(0,e)}const v2=e=>`var(${Kf[e].jeton})`;function Oy(){const e=C("mhud");ne(e);const t=Na(Ys);if(ct){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Qa(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),ps("mLives",T1,ct?$t:Ev),ct&&H.showDiamonds(t)}function EY(){const e=C("mgrid");ne(e),e.style.gridTemplateColumns=`repeat(${qs},1fr)`,e.style.width=Bw[qs]??Bw[4];for(let t=0;t<Oo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{lt==="recall"&&(Fo=t,xi())}),e.appendChild(n)}}function xi(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),lt==="observe"){t.style.backgroundColor=v2(ma[n]);return}if(lt==="reveal"){t.style.backgroundColor=v2(ma[n]),as[n]===ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=as[n];t.style.backgroundColor=r>=0?v2(r):"transparent",lt==="recall"&&n===Fo&&t.classList.add("m-cur")})}function SY(){const e=C("mswatches");ne(e),Kf.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>q9(n)),e.appendChild(o)})}function $9(e){for(const t of Jn("#mswatches button"))t.disabled=e}function Uy(){Kl();const e=ct?CY(Math.min(Ys.length,2)):F9(ta);Oo=Math.min(e[0],MY),qs=e[1],ma=LY(Oo),as=new Array(Oo).fill(-1),Fo=0,lt="idle",EY(),Oy(),xi(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),ne(C("mbanner")),Sv(I9,950)}function I9(){if(C("mstartBtn").classList.add("hidden"),lt="observe",R9=performance.now(),xi(),ne(C("mbanner")),ct){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}Sv(im,kY(ta))}function Fw(){lt==="observe"&&(C("mstartBtn").classList.add("hidden"),im())}function im(){lt="recall",as=new Array(Oo).fill(-1),Fo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,$9(!1),ne(C("mbanner")),xi()}function q9(e){lt==="recall"&&(as[Fo]=e,Fo=Math.min(Oo-1,Fo+1),xi())}function B1(){if(lt!=="recall")return;lt="reveal",C("mvalidBtn").disabled=!0,$9(!0);let e=0;for(let r=0;r<Oo;r++)as[r]===ma[r]&&e++;xi();const t=e===Oo;t&&xt.mesurer("memoire",Math.round(performance.now()-R9));const n=ma.findIndex((r,s)=>as[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){Du++;const r=Rw(ta)*e*(ct?1:Ti(Du));Wi+=r,C("mtotal").textContent=String(Wi),Wa({scoreEl:C("mtotal"),scoreValue:Wi,gain:r,host:o,combo:Du,perfect:!0})}else Du=0,Wi+=Rw(ta)*e,C("mtotal").textContent=String(Wi),Ja(o),T1--,Oy();if(ct&&(Ys.push(t),Oy()),!t){const r=C("mbanner");ne(r);const s=document.createElement("b");s.textContent=`${e}/${Oo}`,r.append(s," cases")}ct&&Yr(Ys)&&sm.pause(),Sv(()=>{if(ct){if(Yr(Ys)){Ny(Ul(Ys));return}ta++,Uy();return}if(T1<=0){Ny(!1);return}t&&ta++,Uy()},t?Pa:rs)}function Ny(e){Kl(),sm.stop(),lt="over",ct||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),ne(C("mbanner"))),za("mresult",e),ct?(H.report(e),C("mgain").textContent=`${Ys.filter(Boolean).length} / ${ki}`):C("mgain").textContent=`Total ${Wi} points`,C("mroundName").textContent="",ct||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function _9(){Kl(),ct=H.active,Ys=[],ta=ct?5:1,T1=ct?$t:Ev,Wi=0,Du=0,Yf(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ct),C("mresult").classList.remove("show"),SY(),C("mswatches").classList.remove("hidden"),Uy(),sm.start(ct)}function PY(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function TY(){Kl(),sm.stop(),lt="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),ne(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function O9(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",_9()}let $w=!1;function DY(){$w||($w=!0,C("mstartBtn").addEventListener("click",()=>{ct?Fw():I9()}),C("mvalidBtn").addEventListener("click",B1),Ha("mnextBtn",_9),C("mGoBtn").addEventListener("click",O9),Ho(e=>{if(ct&&lt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),Fw(),!0;if(lt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Oo/qs);let o=Math.floor(Fo/qs),r=Fo%qs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(qs-1,r+1));const s=o*qs+r;return s<Oo&&(Fo=s),xi(),!0}if(t==="Enter")return e.preventDefault(),B1(),!0;if(t==="Backspace")return e.preventDefault(),as[Fo]=-1,xi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Kf.length&&(e.preventDefault(),q9(n-1)),!0}return!1},{section:"memoire"}))}function BY(){!ct||lt==="over"||lt==="reveal"||(Kl(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&im(),B1())}function RY(){!ct||lt==="over"||lt==="reveal"||(Kl(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&im(),as=[...ma],B1())}const FY={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:PY,stop:TY,begin:O9,passer:BY,reussir:RY};let M2=null;function U9(){return M2??=Eb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw M2=null,e}),M2}function $Y(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const IY=1.5,qY=1.04;function _Y(e){const[t,n,o,r]=e,s=Pv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function Pv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*IY,Math.max(t,n)*qY)}const OY=.1,UY=.1,Iw=new WeakMap;function N9(e){let t=Iw.get(e);return t||(t=NY(e.d),Iw.set(e,t)),t}function NY(e){const t=QY(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*OY),r=qw(o.map(c=>c.boite)),s=zY(r),i=Pv(r)*UY,a=t.filter(c=>o.includes(c)||VY(c.boite,s)||JY(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:qw(a.map(c=>c.boite))}}function QY(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:GY(f),aire:jY(f)})}return t}function jY(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function GY(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function qw(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function zY(e){const[t,n,o,r]=e,s=Pv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function VY(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function JY(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const Q9=["contour","drapeau","capitale"],j9=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),WY=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function HY(e){return Q9.filter(t=>!(t==="capitale"&&j9.has(e.fr))&&!(t==="drapeau"&&WY.has(e.fr)))}function YY(){const e=new URLSearchParams(location.search).get("forme");return Q9.find(t=>t===e)??null}function XY(e,t=Re){const n=HY(e),o=YY();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function KY(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return j9.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const _w=2,ZY=4;function eX(e,t,n){const o=Sn(e);if(!o)return null;const r=t.find(c=>Sn(c.fr)===o);if(r)return r;if(o.length<ZY)return null;const s=c=>Ty(o,Sn(c.fr));if(n&&s(n)<=_w)return n;let i=null,a=_w+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const Tv=[1e3,750,500,300,150],tX=45e3,Ow="http://www.w3.org/2000/svg";let Bu=0,an=null,Jr=0,ln=!1,Al=0,u0=0,Dv=[],Uw=null,kl=3,na=0,ho=!1,De=!1,$a=[],vr=!1,G9=0,ao=[],R1=new Map,z9={},Qy=0;const F1=new Set;function $1(e,t){const n=setTimeout(()=>{F1.delete(n),e()},t);F1.add(n)}function V9(){for(const e of F1)clearTimeout(e);F1.clear()}const Bv=Xf({fillId:"ctimeFill",duration:tX,onExpire:()=>nX()});function nX(){!De||ho||!an||(ln=!0,ho=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,vi(),Rv(an.fr,!0,!0),Ja(Qo("#carte .g-hud")),$1(()=>{vr||cm()},rs))}function jy(){return Qo("#carte .g-hud")}function am(){C("cHudTotal").textContent=String(Al),C("ctotal").textContent=String(Al),ps("cLives",kl,De?$t:3)}function J9(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=Na($a);e.textContent=Qa(t),e.style.display="block",H.showDiamonds(t)}function oX(e){return eX(e,ao,an)}function Rv(e,t,n=!1){const o=C("cmask");ne(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Or=[],Co=-1,W9=null;const Zf=WH(()=>C("cshape").querySelector("svg"),()=>W9),ed=M9(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function vi(e=!1){nm(C("csug")),Or=[],Co=-1,!e&&(Zf.fermer(),ed.fermer())}function H9(){const e=C("csug");ne(e),Or.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Co&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function rX(){const e=Sn(C("canswer").value);if(!De||ln||e.length<1){vi();return}if(Or=ao.filter(t=>Sn(t.fr).includes(e)).slice(0,6),!Or.length){vi();return}Co=-1,H9(),A9(C("csug")),Zf.ouvrir(),ed.ouvrir()}function mu(e){if(!De||ln)return;const t=oX(e);t&&Fv(t===an)}function Fv(e){vi(e),ln=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?q1(!0,Tv[Jr]):(kl--,am(),q1(!1,0))}function sX(){const e=R1.get(H.level)??[];return Sh("carte",e.length?e:ao,t=>t.fr)}function Y9(){const e=C("cstages");ne(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Jr&&(r.className="on"),e.appendChild(r)}const t=C("chint");ne(t);const n=document.createElement("b");n.textContent=String(Tv[Jr]),t.append(n," pts en jeu")}function iX(e){const t=Dv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function Nw(e){const t=C("cchoices");ne(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>dX(n,o)),t.appendChild(o)}}function aX(){if(!an)return;const e=an;if(De){const o=R1.get(e.tier)??[];let r=zt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=zt(ao.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}Nw(zt([e,...r]));return}const t=na<=6?4:na<=9?5:6;let n;if(na<=3)n=zt((R1.get(e.tier)??[]).filter(o=>o!==e));else{let o=zt(ao.filter(r=>r!==e&&r.cont===e.cont));if(na>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(zt(ao.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(zt(ao.filter(o=>o!==e&&!n.includes(o))))),Nw(zt([e,...n.slice(0,t-1)]))}function cX(e){const t=N9(e),[n,o,r,s]=t.vb;W9=t.vb;let i;if(De)i=_Y(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");ne(a);const c=document.createElementNS(Ow,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(Ow,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function lX(e){const t=C("cshape");ne(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(z9[e.fr]??"")}`,t.appendChild(n)}function uX(e){const t=C("cshape");ne(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function fX(e,t){Zf.oublier(),ed.oublier(),t==="drapeau"?lX(e):t==="capitale"?uX(e):cX(e)}function X9(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=u0<Dv.length?"":"hidden")}function I1(){if(ln=!1,Jr=0,u0=0,na++,De)an=sX();else do an=rD(ao);while(ao.length>1&&an.fr===Uw);const e=an;Uw=e.fr;const t=XY(e);if(Dv=KY(e,t),fX(e,t),G9=performance.now(),ne(C("cclues")),Y9(),De){Rv(e.fr,!1),vi(),ne(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,$1(()=>{!vr&&De&&!ln&&o.focus()},60)}else aX();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),X9(),C("cnextBtn").textContent="Suivant",am()}function K9(){if(!(Jr>=4)){for(Jr++,Y9();u0<Jr;)iX(u0),u0++;X9()}}function dX(e,t){if(!ln){if(e===an){ln=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;q1(!0,Tv[Jr]);return}t.classList.add("wrong"),t.disabled=!0,kl--,am(),kl<=0||Jr>=4?(ln=!0,q1(!1,0)):K9()}}function q1(e,t){if(!an)return;const n=an,o=e?0:Math.max(Zf.retourRestant(),ed.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(xt.reconnaitre("carte",n.fr),xt.mesurer("carte",Math.round(performance.now()-G9))),!De&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&Rv(n.fr,!0,!e),!e&&!De)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(Bu++,r=t*Ti(Bu)):Bu=0,Al+=r,am(),e?Wa({scoreEl:C("cHudTotal"),scoreValue:Al,gain:r,host:jy(),combo:De?0:Bu,perfect:!0}):Ja(jy()),De){$a.push(e),J9(),ho=Yr($a),$1(()=>{vr||(ho?cm():I1())},o+(e?Pa:rs));return}if(e){$1(()=>{vr||I1()},o+Pa);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(I_);const s=C("cgain");ne(s),s.className="pts",kl<=0&&(ho=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function cm(){Bv.stop(),V9(),De||C("cresult").classList.remove("show");const e=De&&!H.ecoule&&Ul($a);za("cOver",e),De?(H.report(e),C("cOverScore").textContent=`${$a.filter(Boolean).length} / ${ki}`,ne(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Al} points`,C("cOverSub").textContent=`${na} pays affrontés`),C("cOver").classList.add("show")}function Gy(){De=H.active,$a=[],vr=!1,kl=De?$t:3,Al=0,na=0,ho=!1,Bu=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",De),C("cTotalWrap").style.display=De?"none":"",vi();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,ne(C("cmask")),J9(),Yf(jy(),0),I1(),Bv.start(De)}function Z9(){return Promise.all([U9(),l9()]).then(([e,t])=>{ao.length||(ao=e,R1=$Y(e),z9=t)})}function eP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",ao.length){Gy();return}const e=++Qy;De=H.active,$a=[],an=null,ho=!1,vr=!1,ln=!0,Z9().then(()=>{e===Qy&&!vr&&!ho&&Gy()},()=>{})}function hX(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function pX(){ln=!0,vr=!0,Qy++,vi(),nm(C("csug"),!0),Zf.oublier(),ed.oublier(),Bv.stop(),V9(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let Qw=!1;function mX(){if(Qw)return;Qw=!0;const e=C("canswer");e.addEventListener("input",rX),d9(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Co+=t.key==="ArrowDown"?1:-1,Co<0&&(Co=Or.length-1),Co>=Or.length&&(Co=0),e.value=Or[Co].fr,H9();return}if(t.key==="Escape"){vi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||vr||ln))){if(o&&Co>=0){const r=Or[Co];e.value=r.fr,mu(r.fr);return}mu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Or[Number(n.dataset.i)];o&&(e.value=o.fr,mu(o.fr))}),C("cgo").addEventListener("click",()=>{De&&mu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{ln||K9()}),C("cnextBtn").addEventListener("click",()=>{ho?cm():I1()}),Ha("cOverAgain",Gy),C("cGoBtn").addEventListener("click",eP),Ho(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!De||vr||ln||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),mu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function gX(){if(!(!De||ho)){if(!an){ho=!0,cm();return}ln||Fv(!1)}}function yX(){!De||ho||!an||ln||Fv(!0)}const bX={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:hX,stop:pX,begin:eP,passer:gX,reussir:yX},f0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],tP=e=>`var(${e.jeton})`,nP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];nP.map(e=>e.tries);const oP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],xX=75e3;let Ru=0,_1=0,O1=0,Rt=3,Mi=5,ga=6,zy=!1,U1=[],$o=[],Qn=[],Dn=!1,Cl=0,lm=!1,En=0,N1=3,cs=!1,Bt=!1,ya=!1;const jw=e=>Re()*e|0,um=Xf({fillId:"ktimeFill",duration:xX,onExpire:()=>{!Bt||cs||(Dn=!0,ya=!1,cs=!0,Ja(Qo("#code .g-hud")),$v(),qv())}});function $v(){const e=D("kRemain");if(!e)return;if(!Bt){e.style.display="none",e.textContent="";return}const t=Na(cs?[ya]:[],1);e.textContent=Qa(t),e.style.display="",H.showDiamonds(t)}function Vy(){C("kHudTotal").textContent=String(Cl),C("ktotal").textContent=String(Cl);const e=D("kHudTotalWrap"),t=D("kLives");if(Bt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),ps("kLives",N1,3)}function vX(){if(zy)return Array.from({length:Rt},()=>jw(Mi));const e=Array.from({length:Mi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=jw(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Rt)}function MX(e){let t=0;const n=new Array(f0.length).fill(0),o=new Array(f0.length).fill(0);for(let s=0;s<Rt;s++)e[s]===U1[s]?t++:(n[U1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<f0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function of(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=f0[e];n.style.backgroundColor=tP(o),n.setAttribute("aria-label",o.name)}return n}function wX(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Rt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function AX(){return Rt<=3?38:Rt===4?36:Rt===5?34:30}function kX(){return Rt<=4?10:9}function Gw(e){for(let t=0;t<Rt;t++){const n=Qn[t],o=n!=null?of(n):of(-1,"slot");t===En&&o.classList.add("sel"),o.addEventListener("click",()=>{Dn||(En=t,td())}),e.appendChild(o)}}function td(){const e=C("kboard");ne(e),Bt?(e.style.setProperty("--kpeg",`${AX()}px`),e.style.setProperty("--kgap",`${kX()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(ga)),t.style.setProperty("--k-long",String(Rt)),t.style.setProperty("--k-couleurs",String(Mi));for(let o=0;o<ga;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<$o.length){const a=$o[o];r.classList.add("done");for(const c of a.g)i.appendChild(of(c));r.appendChild(i),r.appendChild(wX(a.fb.ex,a.fb.co))}else if(o===$o.length&&!Dn)r.classList.add("active"),Gw(i),r.appendChild(i);else{for(let a=0;a<Rt;a++)i.appendChild(of(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(ne(n),!Dn&&$o.length<ga){const o=document.createElement("div");o.className="k-pegs",Gw(o),n.appendChild(o)}C("kokBtn").disabled=Dn||Qn.includes(null)||Qn.length!==Rt}function CX(){const e=C("kpalette");ne(e);for(let t=0;t<Mi;t++){const n=f0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=tP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>rP(t)),e.appendChild(o)}}function zw(){for(let e=0;e<Rt;e++)if(Qn[e]==null)return e;return-1}function rP(e){if(Dn||e>=Mi||((En<0||En>=Rt)&&(En=zw()),En<0))return;Qn[En]=e;const t=zw();t>=0&&(En=t),td()}function Vw(){if(!Dn){if(Qn[En]!=null)Qn[En]=null;else for(let e=En-1;e>=0;e--)if(Qn[e]!=null){Qn[e]=null,En=e;break}td()}}function Jw(){if(Dn||Qn.includes(null))return;const e=Qn.map(o=>o),t=MX(e);$o.push({g:e,fb:t});const n=t.ex===Rt;Qn=new Array(Rt).fill(null),En=0,(n||$o.length>=ga)&&Iv(n),td()}function sP(){const e=Bt?nP[Math.min(4,Math.max(0,H.level-1))]:oP[_1];Rt=e.len,Mi=e.colors,ga=e.tries,zy=e.repeats,!Bt&&O1>0&&(ga=Math.max(7,ga-O1)),U1=vX(),$o=[],Qn=new Array(Rt).fill(null),En=0,Dn=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(ne(t),!Bt){const n=document.createElement("b");n.textContent=String(Rt);const o=document.createElement("b");o.textContent=String(Mi),t.append(n," cases · ",o,zy?" couleurs · répétitions":" couleurs · sans répétition")}CX(),td(),um.start(Bt)}function Iv(e){um.stop(),Dn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,$t),e&&xt.mesurer("code",$o.length),Bt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-($o.length-1)*120):0;e?(Ru++,t*=Bt?1:Ti(Ru)):Ru=0,Cl+=t,Vy();const n=Qo("#code .g-hud");if(e?Wa({scoreEl:C("kHudTotal"),scoreValue:Cl,gain:t,host:n,combo:Bt?0:Ru,perfect:!0}):Ja(n),Bt){ya=e,cs=!0,$v(),qv();return}C("kverdict").textContent=e?`résolu en ${$o.length} essai${$o.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");ne(o);for(const s of U1)o.appendChild(of(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(N1--,Vy()),e&&(_1<oP.length-1?_1++:O1++),N1<=0&&(cs=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function qv(){um.stop(),Bt||C("kresult").classList.remove("show"),za("kOver",ya),Bt?(H.report(ya),C("kOverScore").textContent=`${ya?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${Cl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function iP(){Bt=H.active,ya=!1,_1=0,O1=0,Cl=0,N1=3,cs=!1,lm=!0,Ru=0,C("kPlayArea").classList.toggle("kdefi",Bt),C("kOver").classList.remove("show"),Yf(Qo("#code .g-hud"),0),$v(),Vy(),sP()}function aP(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",iP(),C("kTotalWrap").style.display=Bt?"none":""}function LX(){lm=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function EX(){lm=!1,Dn=!0,um.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let Ww=!1;function SX(){Ww||(Ww=!0,C("keraseBtn").addEventListener("click",Vw),C("kokBtn").addEventListener("click",Jw),C("knextBtn").addEventListener("click",()=>{cs?qv():sP()}),Ha("kOverAgain",iP),C("kGoBtn").addEventListener("click",aP),Ho(e=>!lm||Dn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Mi?(rP(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),Vw(),!0):e.key==="Enter"?(Jw(),!0):!1,{section:"code"}))}function PX(){!Bt||Dn||cs||Iv(!1)}function TX(){!Bt||Dn||cs||Iv(!0)}const DX={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:LX,stop:EX,begin:aP,passer:PX,reussir:TX},BX=["+","−","×","÷"],RX=3,w2=["calcul","voles","symboles"],_v=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],FX=_v.length;function fm(e){return _v[cP(e)-1]}function cP(e){return Math.min(FX,Math.max(1,Math.floor(e)||1))}function $X(e,t="calcul"){const n=fm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function IX(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const lP=Math.max(..._v.map(e=>String(IX(e)).length));function As(e,t){return Mo(Math.min(e,t),Math.max(e,t))}function Jy(e,t){const n=fm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=As(o,n.addMax-o),s=As(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=As(Math.min(2*o,n.addMax),n.addMax),s=As(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=As(n.tableMin,n.tableMax),s=As(n.multMin,n.multMax);return Mo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=As(n.tableMin,n.tableMax),s=As(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function uP(){let e=[];return()=>(e.length===0&&(e=zt(BX)),e.pop())}function qX(e){return`${e.a} ${e.op} ${e.b}`}const _X=400,OX=200;function fP(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const A2=e=>String(e).split("").map(Number);function UX(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(fP(u,t,f)===d&&++o>1)return o}return o}function Hw(e,t){const n=t.map((o,r)=>[e,r]);return zt(n).slice(0,Math.max(1,t.length-1))}function Yw(e,t){const n=[A2(e.a),A2(e.b),A2(e.answer)],o=[Hw(0,n[0]),Hw(1,n[1])],r=zt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),UX(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function NX(e,t){const n=fm(e).trous;for(let o=0;o<_X;o++){const r=o<OX?n:Mo(1,n),s=Yw(Jy(e,t),r);if(s)return s}for(;;){const o=Yw(Jy(e,t),1);if(o)return o}}function QX(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const dP=["rond","triangle","carre","etoile"],Xw=["+","−","×"],Kw=999,jX=400;function Zw(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=fP(n,o,t[e.symboles[r+1]])}),n}function GX(e,t,n){const o=Array.from({length:e},()=>Mo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Mo(0,2)]];for(let x=1;x<e;x++){const M=Mo(0,x-1),b=Xw[Mo(0,2)],w=Mo(0,1)?[x,M]:[M,x],A=Zw({symboles:w,ops:[b]},o);if(!(A>=1)||A>Kw)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(x,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(x)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let x=0;x<e;x++)for(let M=x+1;M<e;M++)(e===2||!a(x,M))&&c.push([x,M]);const u=c.filter(x=>x.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Mo(0,f.length-1)],p=Xw.filter(x=>!a(d,h,x)),m=p[Mo(0,p.length-1)],g={symboles:Mo(0,1)?[d,h]:[h,d],ops:[m]},y=Zw(g,o);return!(y>=0)||y>Kw?null:{valeurs:o,formes:zt(dP).slice(0,e),indices:i,question:g,reponse:y}}function zX(e){const t=fm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,dP.length);r>=2;r--)for(let s=0;s<jX;s++){const i=GX(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const VX={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function JX(e){const t=o=>o.symboles.map((r,s)=>VX[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function WX(e,t,n){switch(e){case"calcul":{const o=Jy(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=NX(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=zX(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function HX(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Ov(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function YX(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function XX(e){switch(e.epreuve){case"calcul":return qX(e.calcul);case"voles":return QX(e.voles);case"symboles":return JX(e.symboles)}}const KX=" ";function pr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function rf(e,t,n=!1){const o=pr(e||KX,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function hP(e,t,n){const o=n?rf(e.reponse,n,!0):rf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(pP)),o}const pP=lP,gu="http://www.w3.org/2000/svg";function mP(e){const t=document.createElementNS(gu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(gu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(gu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(gu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(gu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function gP(e){const t=pr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function ZX(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=gP(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(rf(String(a),n));else{const f=t[u];r.append(rf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(pr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(pr(" = ","co-op"))}),r}function eA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(mP(e.formes[o]));const s=t.ops[r];s&&n.append(pr(s,"co-op"))}),n}function eK(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(eA(o,a),pr("=","co-op"),pr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(hP(e,t,n)),r.append(eA(o,o.question),pr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(mP(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function tK(e,t,n,o){switch(ne(e),t.epreuve){case"calcul":{const r=t.calcul,s=gP(`${r.a}${r.b}`.length+6+pP);s.append(String(r.a),pr(` ${r.op} `,"co-op"),String(r.b),pr(" = ","co-op"),hP(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(ZX(t.voles,n,o));return;case"symboles":e.appendChild(eK(t,n,o))}}function nK(e,t,n){if(ne(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(rf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const oK=120,tA=700,rK=75e3;let Fu=0,jt=!1,Ia=1,dm=0,sf=3,_t=!1,qa=[],Wy=0,et=null,Jo=!1,hm=null,Hy=0,yP=uP(),cr="",Yy=0,Uv=0;const Q1=new Set;function pm(e,t){const n=setTimeout(()=>{Q1.delete(n),e()},t);return Q1.add(n),n}function nd(){for(const e of Q1)clearTimeout(e);Q1.clear(),ii=null,$u=null}const mm=Xf({duration:rK,onExpire:()=>{jt&&od(!1)}});function af(){return C("co_frame")}function bP(){af().classList.remove("on")}function Nv(){if(!et)return;const e=af();tK(e,et,cr,hm),e.setAttribute("aria-label",XX(et)),e.classList.add("on")}function xP(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function vP(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let ii=null,$u=null,MP=0,wP=0,Qv=0;function AP(e,t=e){_t||(vP(e,!1,t>0?e/t:1),ii&&clearTimeout(ii),MP=t,wP=Date.now()+e,ii=pm(()=>{jt&&od(!1)},e))}function sK(){ii&&(clearTimeout(ii),Qv=Math.max(0,wP-Date.now())),ii=null}const iK=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function aK(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");ne(e);for(const t of iK){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Xy(t)),e.appendChild(n)}j1("")}function j1(e){cr=e,nK(C("co_entry"),jt?et:null,e),et&&af().classList.contains("on")&&Nv()}function Xy(e){if(!(!jt||Jo||!et)){if(Uv=performance.now(),e==="⏎"){Ov(et,cr)&&jv();return}if(e==="⌫")j1(cr.slice(0,-1));else if(cr.length<HX(et,lP))j1(cr+e);else return;cK()}}function cK(){if($u&&clearTimeout($u),$u=null,!et||!Ov(et,cr)){!ii&&!_t&&jt&&!Jo&&AP(Math.max(Qv,1),MP);return}sK(),vP(tA,!0),$u=pm(jv,tA)}function jv(){!jt||Jo||!et||od(YX(et,cr))}function Gv(e){C("co_ask").textContent=e}function lK(){const e=D("co_remain");if(!e)return;if(!_t){e.style.display="none";return}const t=Na(qa);e.textContent=Qa(t),e.style.display="",H.showDiamonds(t)}function zv(){ps("co_lives",sf,_t?$t:3),lK()}function kP(){if(!jt)return;nd();const e=w2[_t?Math.min(qa.length,w2.length-1):Hy%w2.length];Hy++;const t=WX(e??"calcul",Ia,yP);et=null,Jo=!1,hm=null,bP(),Gv(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),_t||xP(),pm(()=>uK(t),oK)}function uK(e){jt&&(et=e,Yy=performance.now(),Uv=Yy,Qv=0,aK(),Nv(),AP($X(Ia,e.epreuve)))}function fK(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&et&&(t.textContent=`${cr||"—"} → ${et.reponse}`)}function od(e){if(!(!jt||Jo)){Jo=!0,nd(),xP(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&xt.mesurer("compte",Math.round(Uv-Yy)),et&&(hm=e?"juste":"faux",fK(e),Nv());for(const t of Jn("#co_keys .co-key"))t.style.pointerEvents="none";if(Gv(""),e){Fu++;const t=Ia*(_t?1:Ti(Fu));dm+=t,_t||Wy++,Wa({gain:t,anchor:C("co_stage"),combo:Fu,perfect:!0})}else Fu=0,sf--;_t&&qa.push(e),zv(),_t||(Ia=cP(1+Math.floor(Wy/RX))),pm(()=>{if(!jt)return;(_t?Yr(qa)||H.ecoule:sf<=0)?dK():kP()},e?Pa:rs)}}function dK(){jt=!1,mm.stop(),nd(),_t||C("co_zone").classList.remove("show");const e=_t&&!H.ecoule&&Ul(qa);za("co_result",e),_t?(H.report(e),C("co_finalScore").textContent=`${qa.filter(Boolean).length} / ${ki}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${dm}`,C("co_finalLevel").textContent=`Niveau ${Ia}`),C("co_result").classList.add("show")}function CP(){bP(),ne(af()),af().removeAttribute("aria-label"),Gv(""),j1(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),ne(C("co_keys"))}function Ky(){_t=H.active,qa=[],Wy=0,Ia=_t?H.level:1,dm=0,sf=_t?$t:3,jt=!0,Fu=0,et=null,Jo=!1,hm=null,Hy=0,yP=uP(),CP(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),zv(),mm.start(_t),kP()}function hK(){jt=!1,mm.stop(),nd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),CP(),Ia=1,dm=0,sf=3,zv()}function pK(){jt=!1,mm.stop(),nd(),C("co_result").classList.remove("show")}let nA=!1;function mK(){nA||(nA=!0,C("co_goBtn").addEventListener("click",Ky),Ha("co_againBtn",Ky),Ho(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):jt&&!Jo&&et&&Ov(et,cr)?(e.preventDefault(),jv(),!0):!1:!jt||Jo||!et?!1:e.key==="Backspace"?(e.preventDefault(),Xy("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Xy(e.key),!0):!1,{section:"compte"}))}function gK(){!jt||Jo||!et||od(!1)}function yK(){!jt||Jo||!et||od(!0)}const bK={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:hK,stop:pK,begin:Ky,passer:gK,reussir:yK},xK=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,vK=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,MK=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,wK=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,AK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",kK=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,CK=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,LK=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,EK=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,SK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",PK=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,TK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",DK=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,BK=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,RK=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,FK=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,$K="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",IK=""+new URL("ori-rvMasorS.svg",import.meta.url).href,qK=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,_K=""+new URL("per-C3XGuirF.svg",import.meta.url).href,OK=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,UK=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,NK=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,QK=""+new URL("uma-CazFfclM.svg",import.meta.url).href,jK="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",GK=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,zK=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,VK=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,JK=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,WK=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,HK=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,YK=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,XK=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,KK=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,ZK=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,eZ=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,tZ=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,nZ=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,oZ=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,rZ=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,sZ=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,iZ=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,aZ=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,cZ=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,lZ=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,uZ=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,fZ=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,dZ=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,hZ=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,pZ=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,mZ=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,gZ=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,yZ=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,bZ=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,xZ=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,vZ=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,MZ=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,wZ=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,AZ=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,kZ=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,CZ=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,LZ=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,EZ=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,SZ=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,PZ=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,TZ=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,DZ=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,BZ=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,RZ=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,FZ=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,$Z=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,IZ=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,qZ=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,_Z=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,OZ=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,UZ=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,NZ=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,QZ=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,jZ=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,GZ=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,zZ=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,VZ=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,JZ=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,WZ=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,HZ=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,YZ=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,XZ=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,KZ=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,ZZ=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,eee=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,tee=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,nee=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,oee=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,ree=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,see=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,iee=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,aee=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,cee=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,lee=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,uee=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,fee=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,dee=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,hee=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,pee=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,mee=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,gee=Object.assign({"../assets/constellations/and.svg":xK,"../assets/constellations/aql.svg":vK,"../assets/constellations/aur.svg":MK,"../assets/constellations/boo.svg":wK,"../assets/constellations/cas.svg":AK,"../assets/constellations/cep.svg":kK,"../assets/constellations/cma.svg":CK,"../assets/constellations/crb.svg":LK,"../assets/constellations/cru.svg":EK,"../assets/constellations/crv.svg":SK,"../assets/constellations/cyg.svg":PK,"../assets/constellations/del.svg":TK,"../assets/constellations/dra.svg":DK,"../assets/constellations/gem.svg":BK,"../assets/constellations/her.svg":RK,"../assets/constellations/leo.svg":FK,"../assets/constellations/lyr.svg":$K,"../assets/constellations/ori.svg":IK,"../assets/constellations/peg.svg":qK,"../assets/constellations/per.svg":_K,"../assets/constellations/sco.svg":OK,"../assets/constellations/sgr.svg":UK,"../assets/constellations/tau.svg":NK,"../assets/constellations/uma.svg":QK,"../assets/constellations/umi.svg":jK,"../assets/monuments/aboussimbel.webp":GK,"../assets/monuments/alhambra.webp":zK,"../assets/monuments/angkor.webp":VK,"../assets/monuments/arc.webp":JK,"../assets/monuments/basile.webp":WK,"../assets/monuments/bigben.webp":HK,"../assets/monuments/borobudur.webp":YK,"../assets/monuments/brandebourg.webp":XK,"../assets/monuments/carcassonne.webp":KK,"../assets/monuments/chambord.webp":ZK,"../assets/monuments/chichen.webp":eZ,"../assets/monuments/citeinterdite.webp":tZ,"../assets/monuments/colisee.webp":nZ,"../assets/monuments/djenne.webp":oZ,"../assets/monuments/eiffel.webp":rZ,"../assets/monuments/gizeh.webp":sZ,"../assets/monuments/goldengate.webp":iZ,"../assets/monuments/himeji.webp":aZ,"../assets/monuments/liberte.webp":cZ,"../assets/monuments/machupicchu.webp":lZ,"../assets/monuments/moais.webp":uZ,"../assets/monuments/msm.webp":fZ,"../assets/monuments/muraille.webp":dZ,"../assets/monuments/neuschwanstein.webp":hZ,"../assets/monuments/notredame.webp":pZ,"../assets/monuments/pantheon.webp":mZ,"../assets/monuments/parthenon.webp":gZ,"../assets/monuments/persepolis.webp":yZ,"../assets/monuments/petra.webp":bZ,"../assets/monuments/pise.webp":xZ,"../assets/monuments/pontcharles.webp":vZ,"../assets/monuments/pontdugard.webp":MZ,"../assets/monuments/potala.webp":wZ,"../assets/monuments/sagrada.webp":AZ,"../assets/monuments/saintesophie.webp":kZ,"../assets/monuments/shwedagon.webp":CZ,"../assets/monuments/stonehenge.webp":LZ,"../assets/monuments/tajmahal.webp":EZ,"../assets/monuments/templeduciel.webp":SZ,"../assets/monuments/towerbridge.webp":PZ,"../assets/portraits/bach.webp":TZ,"../assets/portraits/balzac.webp":DZ,"../assets/portraits/baudelaire.webp":BZ,"../assets/portraits/beethoven.webp":RZ,"../assets/portraits/berlioz.webp":FZ,"../assets/portraits/bernhardt.webp":$Z,"../assets/portraits/catherine2.webp":IZ,"../assets/portraits/chopin.webp":qZ,"../assets/portraits/curie.webp":_Z,"../assets/portraits/darwin.webp":OZ,"../assets/portraits/dumas.webp":UZ,"../assets/portraits/eiffel.webp":NZ,"../assets/portraits/einstein.webp":QZ,"../assets/portraits/elisabeth1.webp":jZ,"../assets/portraits/freud.webp":GZ,"../assets/portraits/galilee.webp":zZ,"../assets/portraits/hugo.webp":VZ,"../assets/portraits/lavoisier.webp":JZ,"../assets/portraits/lincoln.webp":WZ,"../assets/portraits/liszt.webp":HZ,"../assets/portraits/louis14.webp":YZ,"../assets/portraits/lovelace.webp":XZ,"../assets/portraits/marie-antoinette.webp":KZ,"../assets/portraits/marx.webp":ZZ,"../assets/portraits/mendeleiev.webp":eee,"../assets/portraits/mozart.webp":tee,"../assets/portraits/napoleon.webp":nee,"../assets/portraits/newton.webp":oee,"../assets/portraits/nightingale.webp":ree,"../assets/portraits/pasteur.webp":see,"../assets/portraits/rembrandt.webp":iee,"../assets/portraits/rousseau.webp":aee,"../assets/portraits/sand.webp":cee,"../assets/portraits/shakespeare.webp":lee,"../assets/portraits/sissi.webp":uee,"../assets/portraits/tesla.webp":fee,"../assets/portraits/tolstoi.webp":dee,"../assets/portraits/van-gogh.webp":hee,"../assets/portraits/verne.webp":pee,"../assets/portraits/voltaire.webp":mee}),yee={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},bee=(()=>{const e={};for(const[t,n]of Object.entries(gee)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function xee(e){const t=yee[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function vee(e){const t=xee(e);return t?bee[t]??null:null}function Mee(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const LP=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function wee(e,t,n=LP){const o=Aee(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return Sh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return Sh("pansophie",a.length?a:i,c=>c.id)}function Aee(){const e=new URLSearchParams(location.search).get("famille");return LP.find(t=>t.famille===e)?.famille??null}function kee(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Re()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Cee=3,Lee=5,Eee=45e3;let ys=!1,Pn=!1,Ll=1,rd=3,Vv=0,Iu=0,El=[],Zy=0,Sl=null,_a=!1,eb=null,EP=0;const G1=new Set;function See(e,t){const n=setTimeout(()=>{G1.delete(n),e()},t);G1.add(n)}function sd(){for(const e of G1)clearTimeout(e);G1.clear()}const Zl=Xf({duration:Eee,onExpire:()=>{ys&&!_a&&id(null)}});function Pee(){const e=C("pa_remain");if(!Pn){e.style.display="none";return}const t=Na(El);e.textContent=Qa(t),e.style.display="",H.showDiamonds(t)}function Jv(){ps("pa_lives",rd,Pn?$t:3),Pee()}function Wv(){return Jn("#pa_props .pa-prop")}function SP(e){const t=e?vee(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Mee(e.famille)}function PP(){if(!ys)return;sd();const e=wee(Ll,eb);Sl=e,eb=e.famille,_a=!1,C("pa_question").textContent=e.question,SP(e);const t=C("pa_props");ne(t),kee(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>id(r)),t.append(r)}),EP=performance.now(),Zl.resume()}function id(e){if(!ys||_a||!Sl)return;_a=!0,Zl.pause();const t=Sl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of Wv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&xt.mesurer("pansophie",Math.round(performance.now()-EP)),n){Iu++;const r=Ll*(Pn?1:Ti(Iu));Vv+=r,Pn||Zy++,Wa({gain:r,anchor:C("pa_lecture"),combo:Iu,perfect:!0})}else Iu=0,rd--;Pn&&El.push(n),Jv(),Pn||(Ll=Math.min(Lee,1+Math.floor(Zy/Cee))),See(Tee,n?Pa:rs)}function Tee(){if(!ys||!_a)return;(Pn?Yr(El)||H.ecoule:rd<=0)?Dee():PP()}function Dee(){ys=!1,Zl.stop(),sd();const e=Pn&&!H.ecoule&&Ul(El);za("pa_result",e),Pn?(H.report(e),C("pa_finalScore").textContent=`${El.filter(Boolean).length} / ${ki}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${Vv}`,C("pa_finalLevel").textContent=`Niveau ${Ll}`),C("pa_result").classList.add("show")}function TP(){C("pa_question").textContent="",ne(C("pa_props")),SP(null)}function tb(){sd(),Pn=H.active,Ll=Pn?H.level:1,rd=Pn?$t:3,Vv=0,Iu=0,El=[],Zy=0,Sl=null,_a=!1,eb=null,ys=!0,TP(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),Jv(),Zl.start(Pn),PP()}function Bee(){ys=!1,Zl.stop(),sd(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),TP(),Ll=1,rd=3,Pn=!1,Jv()}function Ree(){ys=!1,Zl.stop(),sd(),C("pa_result").classList.remove("show")}function Fee(){id(null)}function $ee(){if(!Sl)return;const e=Wv().find(t=>t.textContent===Sl?.bonne)??null;e&&id(e)}let oA=!1;function Iee(){oA||(oA=!0,C("pa_goBtn").addEventListener("click",tb),Ha("pa_againBtn",tb),Ho(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!ys||_a||!/^[1-4]$/.test(e.key))return!1;const t=Wv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),id(t),!0):!1},{section:"pansophie"}))}const qee={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:Bee,stop:Ree,begin:tb,passer:Fee,reussir:$ee},Me={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},_ee=-Math.SQRT1_2,Oee=-Math.SQRT1_2,qu=Me.vitesse*Me.duree+1;function Uee(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<qu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const x=s-e.cx,M=i-e.cy,b=x*a+M*c,w=x*x+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const k=-b-Math.sqrt(A);k>1e-6&&k<g&&(g=k,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=qu){g=qu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(qu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,k=(i-e.cy)/e.R,E=a*A+c*k;a-=2*E*A,c-=2*E*k,u.coups.push({s:f,ang:Math.atan2(k,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function DP(e,t=Me.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Uee(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Nee(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function BP(e){return e<0||e>=Me.duree?0:Math.pow(1-e/Me.duree,1.6)}function RP(e){const t=Me.clapotis;return[{delai:0,nb:Me.anneaux,ecart:Me.ecart,amp0:1,k0:0},{delai:e.retour/Me.vitesse,nb:t.anneaux,ecart:Me.ecart*t.ecart,amp0:t.part*(1-Me.amorti),k0:2}]}function FP(e,t){const n=BP(t);if(n<=0)return[];const o=[],r=Me.vitesse;for(const s of RP(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>qu)continue;const u=Me.encre*s.amp0*Math.pow(Me.decroit,i)*n;if(u<.004)continue;const f=Math.max(Me.traitMin,Me.trait*(1-Me.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Qee(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Me.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of FP(e,t)){for(let m=0;m<r;m++)c[m]=Nee(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],x=a[g],M=Math.hypot(x.x-y.x,x.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,x.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*_ee+y.uy*Oee;if(b*=1-Me.reflets*.5*w,w>.15){const A=Me.filet;n(!0,d*.9,Math.min(1,Me.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,x.x-x.ux*A,x.y-x.uy*A)}n(!1,d,b,y.x,y.y,x.x,x.y)}}}function jee(e,t){const n=Me.cases,o=Me.tau,r=Me.vitesse,s=1-Me.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of FP(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,x=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[x]=i[x]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Me.encre*.3)))*Me.flex;return i}function Gee(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function zee(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Me.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,k,E,L,P)=>{h[A]=k-t/2,p[A]=E-t/2,m[A]=L,g[A]=P},x=(A,k,E,L)=>y(A,k+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let k=A*d,E=0;for(;E<7&&k>=M[E];)k-=M[E++];E===0?y(A,s+k,0,0,1):E===1?x(A,o-s,s,-Math.PI/2+k/s):E===2?y(A,o,s+k,-1,0):E===3?x(A,o-s,r-s,k/s):E===4?y(A,o-s-k,r,0,-1):E===5?x(A,s,r-s,Math.PI/2+k/s):E===6?y(A,0,r-s-k,1,0):x(A,s,s,Math.PI+k/s)}const b=(A,k,E)=>A<s?-c*(s-A)/s:A>k-s?E+c*(A-(k-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const k=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(k,o,i):A.cote===1?i+c+b(E,r,a):A.cote===2?i+a+2*c+b(o-k,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const yu=1e3/240;function Vee(e,t){const n=Me.cadre,{n:o,pas:r}=t,s=Math.ceil(Me.duree/yu),i=new Float32Array((s+1)*o),a=1-Me.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of RP(e))if(Number.isFinite(A.delai))for(let k=0;k<A.nb;k++){const E=A.amp0*Math.pow(Me.decroit,k),L=A.delai+k*A.ecart;for(const P of e.rais)for(const S of P.bords){const T=L+S.s/Me.vitesse;if(T>=Me.duree)break;const B=Math.round(T/yu)*o,R=t.indice(S),F=E*BP(T)*Math.pow(a,S.b);for(let _=-u;_<=u;_++){const $=B+(R+_+o)%o;i[$]=i[$]+F*f[_+u]}}}const d=yu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),x=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let S=0;S<o;S++){const T=y[S],B=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);x[S]=(2*T-g[S]*(1-m)+d*d*(h*B-p*p*T))/(1+m)+i[(A-1)*o+S]*d}const k=Math.min(1,Math.max(0,(Me.duree-A*yu)/n.fin)),E=k*k*(3-2*k),L=A%2===0;for(let S=0;S<o;S++){const T=x[S]*E;Math.abs(T)>w&&(w=Math.abs(T)),L&&(b[A/2*o+S]=T)}const P=g;g=y,y=x,x=P}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:yu*2,lignes:M,table:b}}function Jee(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let d0=0,gh=!1;function $P(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Hv(){gh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function IP(){d0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(d0),d0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),Hv()}function qP(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let qd=null;function _P(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(qd?.cle===i)return qd;const a=zee(e,r,s);return qd={cle:i,contour:a,ondulation:Vee(n??DP(e),a)},qd}function Wee(){if($P())return;const e=qP();e&&_P(e.scene,e.cadre)}function Hee(){if(IP(),$P())return!1;const e=qP();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=DP(e.scene),{contour:p,ondulation:m}=_P(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),x=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,k=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),gh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let R=0;R<p.n;R++){const F=g[R],_=p.x[R]+p.nx[R]*F,$=p.y[R]+p.ny[R]*F;R===0?d.moveTo(_,$):d.lineTo(_,$)}d.closePath()},P=new Map,S=(R,F,_,$,G,N,Y)=>{if(_<.004)return;const W=Math.min(1,Math.round(_*48)/48);if(W<=0)return;const oe=`${R?1:0}|${F.toFixed(2)}|${W}`;let le=P.get(oe);le||(le={papier:R,w:F,a:W,pts:[]},P.set(oe,le)),le.pts.push($,G,N,Y)},T=performance.now(),B=()=>{const R=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),R>=Me.duree){d0=0,n.classList.remove("sur-echo"),Hv();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),gh&&(Jee(m,R,g),L(),d.clip()),P.clear(),Qee(h,R,S),d.lineCap="butt",d.lineJoin="round";for(const oe of P.values()){d.strokeStyle=oe.papier?pn(k,oe.a):pn(x,oe.a),d.lineWidth=oe.w,d.beginPath();const le=oe.pts;let Le=NaN,I=NaN;for(let q=0;q<le.length;q+=4)(le[q]!==Le||le[q+1]!==I)&&d.moveTo(le[q],le[q+1]),Le=le[q+2],I=le[q+3],d.lineTo(Le,I);d.stroke()}d.restore(),gh&&(L(),d.strokeStyle=pn(w,1),d.lineWidth=A,d.stroke());const F=n.getBoundingClientRect(),_=F.width/s.width||1,$=(F.left+F.width/2-r.left)*c-u,G=(F.top+F.height/2-r.top)*c-f,N=(F.width-M*_)/2*c,Y=jee(h,R),W=Me.contour;d.beginPath();for(let oe=0;oe<=W;oe++){const le=-Math.PI+2*Math.PI*oe/W,Le=N-Gee(Y,le)*_;oe===0?d.moveTo($+Le*Math.cos(le),G+Le*Math.sin(le)):d.lineTo($+Le*Math.cos(le),G+Le*Math.sin(le))}d.closePath(),d.strokeStyle=pn(x,1),d.lineWidth=M*_*c,d.stroke(),d0=requestAnimationFrame(B)};return B(),!0}const Yee=[[2e3,3200],[3400,5e3],[5200,6800]],rA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let z1="A",ls=0,mr="idle";function Mr(e){mr=e,C("pstage").dataset.phase=e}let sA=0,Pl=3,Wr=0,Ot=!1,_u=1,_i=0,yh=0,Oa=[],nb=[];const V1=new Set;function Yv(e,t){const n=setTimeout(()=>{V1.delete(n),e()},t);V1.add(n)}let bh=null;function OP(e,t){Xv(),bh=setInterval(e,t)}function Xv(){bh!==null&&(clearInterval(bh),bh=null)}function bs(){for(const e of V1)clearTimeout(e);V1.clear(),Xv()}function Xee(){if(Ot){const e=rA[H.level-1]??rA[0],t=nb[Math.min(nb.length-1,Wr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Wr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Wr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Kee(){const e=D("pRemain");if(!e)return;if(!Ot){e.style.display="none",e.textContent="";return}const t=Na(Oa);e.textContent=Qa(t),e.style.display="",H.showDiamonds(t)}function Kv(){C("pHudRounds").textContent=String(Wr);const e=D("pHudRoundsWrap");e&&(e.style.display=Ot?"none":""),ps("pLives",Pl,Ot?$t:3),Kee()}function UP(){Hee()||xa(C("pwave"),"go")}function Zee(){xa(C("psquare"),"pulse")}function el(e){return(e/1e3).toFixed(2).replace(".",",")}function Zv(){bs(),Mr("countdown");const e=Xee();z1=e.blind?"B":"A",_u=e.mul,_i=e.tol,ls=e.lo+Math.floor(Re()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=Ot?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),OP(()=>{t--,t>=1?(C("pnum").textContent=String(t),Wee()):(Xv(),ete())},Ot?1e3:760)}function ete(){Mr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=z1==="A"?el(0):"",UP();const e=Date.now();z1==="A"&&OP(()=>{const t=Date.now()-e;t<ls&&(C("pnum").textContent=el(t))},40),Yv(tte,ls)}function tte(){bs(),Mr("wait"),z1==="A"&&(C("pnum").textContent=el(ls)),Zee(),Yv(()=>{C("pnum").textContent="",Mr("ready")},600)}function iA(){if(mr==="ready")Mr("running"),C("pnum").textContent="",UP(),sA=Date.now();else if(mr==="running")Mr("result"),eM(Date.now()-sA);else return!1;return!0}function nte(e,t){const n=C("prows");ne(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function ote(e,t,n,o){const r=C("prows");ne(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${el(ls)} s · toi ${el(n)} s · écart ${i}${el(Math.abs(o))} s${a}`,r.append(s,c)}function eM(e){bs();const t=e-ls,n=Math.abs(t)/ls;let o,r="";if(_i>0){const i=Math.abs(t);i<=_i*.2?(o="Parfait",r="good"):i<=_i*.4?(o="Excellent",r="good"):i<=_i*.7?o="Bien":i<=_i?o="Presque":o="Loin"}else n<=.04*_u?(o="Parfait",r="good"):n<=.08*_u?(o="Excellent",r="good"):n<=.15*_u?o="Bien":n<=.25*_u?o="Presque":o="Loin";Wr++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&xt.mesurer("parfait",Math.abs(t)),s?(yh++,Wa({scoreEl:C("pHudRounds"),scoreValue:Wr,host:C("pHud"),combo:Ot?0:yh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(yh=0,Pl--,Ja(C("pHud"))),Ot&&Oa.push(s),Kv(),Ot){const i=_i*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));nte(s,a)}else ote(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",Ot){Yv(()=>{Yr(Oa)?NP():Zv()},rs);return}C("pnextBtn").textContent=Pl<=0?"Voir le score":"Suivant"}function NP(){bs(),Hv(),Ot||C("presult").classList.remove("show");const e=Ot&&Ul(Oa);za("pOver",e),Ot?(H.report(e),C("pOverScore").textContent=`${Oa.filter(Boolean).length} / ${ki}`):C("pOverScore").textContent=`${Wr} instants saisis`,C("pOver").classList.add("show")}function rte(){bs(),Mr("idle"),Pl=3,Wr=0,Oa=[],Kv(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function ste(){bs(),IP(),Mr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function ob(){Ot=H.active,Oa=[],Pl=Ot?$t:3,Wr=0,yh=0,nb=zt(Yee),C("parfait").classList.toggle("pdefi",Ot),Kv(),Zv()}let aA=!1;function ite(){aA||(aA=!0,C("pgoBtn").addEventListener("click",ob),C("pnextBtn").addEventListener("click",()=>{Pl<=0?NP():Zv()}),Ha("pOverAgain",()=>{C("pOver").classList.remove("show"),ob()}),Qo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||iA()&&e.preventDefault()}),Ho(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||mr!=="ready"&&mr!=="running"?!1:(e.preventDefault(),iA(),!0),{section:"parfait",allowWhileTyping:!0}),Db(()=>{mr!=="idle"&&bs()}))}function ate(){!Ot||mr==="idle"||mr==="result"||(bs(),Mr("result"),eM(ls*3))}function cte(){!Ot||mr==="idle"||mr==="result"||(bs(),Mr("result"),eM(ls))}const lte={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:rte,stop:ste,begin:ob,passer:ate,reussir:cte},ute=.995,rb=e=>parseFloat(e)||0;function J1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){J1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&J1(n,t))}return t}function fte(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+rb(t.borderTopWidth),{bas:o}=J1(e,{haut:1/0,bas:n});return o>n?o-n+rb(t.paddingBottom):0}function dte(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?rb(getComputedStyle(n).paddingBottom):0)}function hte(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=J1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function pte(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=dte(e),o=fte(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=ute)return;const s=Math.round(hte(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let cA=!1;function mte(){if(cA)return;cA=!0;const e=Jn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=pte(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||jH(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Cn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},$i=1/240,lA=.25,gte=12;class QP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Cn.longueur*o/Cn.segments;this.reprendre(Array.from({length:Cn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>lA&&(this.t=t-lA);this.t+$i<=t;)this.t+=$i,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Cn.segments,i=Cn.longueur*n/s,a=Math.max(0,1-Cn.air*$i),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Cn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*$i*$i,f.y+=h+Cn.poids*n*$i*$i}for(let u=0;u<gte;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const ks=e=>Math.round(e*100)/100;function jP(e){if(e.length<2)return"";const t=e;let n=`M${ks(t[0].x)} ${ks(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${ks(t[r].x)} ${ks(t[r].y)} ${ks(s.x)} ${ks(s.y)}`}const o=t[t.length-1];return`${n}L${ks(o.x)} ${ks(o.y)}`}function yte(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Cn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(jP(t))),e.beginPath(),e.arc(r.x,r.y,Cn.epais*Cn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const $c={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},xh={tenu:0,souplesse:.5,suit:1.4},Ou=[12,18.5],bte=12-2.6,to={trait:1,tranche:.7,ecrit:.6},W1=new WeakSet,sb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return W1.add(n),n},_d=([e,t])=>[24-e,t],tM=e=>{const t=[_d(e[0]),_d(e[1]),_d(e[2]),_d(e[3])];return W1.has(e)&&W1.add(t),t},xte=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],uA=[xte,sb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],sb([12,20.8],[12,16.2])],fA=[sb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],H1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],dA=[tM(H1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],vte=[[12,20.8],[12,22.4]],Mte=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],GP=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},wte=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},zP=e=>e*e*(3-2*e),hA=e=>Math.max(0,Math.min(1,e));function k2(e,t){const n=[];for(const o of e){const r=W1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(GP(o,s/r))}return t&&n.pop(),n}function VP(e){const t=hA(Math.abs(e-Ou[0])/bte);return zP(hA((t-xh.tenu)/(1-xh.tenu)))**xh.souplesse}function JP([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Ou[0],s=t-Ou[1],i=Math.cos(o),a=Math.sin(o);return[Ou[0]+r*i-s*a,Ou[1]+r*a+s*i]}const C2=(e,t)=>JP(e,t*VP(e[0]));function Ate(){const e=H1[0],t=e[3],n=wte(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+$c.descente];return[r,[r[0],r[1]+$c.galbeCol],[t[0]+n[0]/o*$c.galbeEcrit,t[1]+n[1]/o*$c.galbeEcrit],t]}const WP=Ate(),kte=tM(WP);function pA(e,t){const n=t*VP(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(JP(GP(e,s),n*s**xh.suit))}return o}function HP(e,t){const n=(c,u,f=!1)=>({pts:k2(c,f).map(d=>C2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:k2(c.map(tM),f).map(d=>C2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:k2([c],!1).map(f=>C2(f,-t)),k:u,ferme:!1}),s=[n(uA,to.trait,!0),o(uA,to.trait,!0),...fA.map(c=>n([c],to.tranche)),...fA.map(c=>o([c],to.tranche)),...H1.slice(1).map(c=>n([c],to.ecrit)),...dA.slice(1).map(c=>r(c,to.ecrit))],i=pA(WP,e),a=pA(kte,-t);return{pages:s,ecrits:[n([H1[0]],to.ecrit),r(dA[0],to.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function YP(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*zP(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const mA=e=>Math.round(e*1e3)/1e3;function Ur(e,t=!1){return"M"+e.map(n=>`${mA(n[0])} ${mA(n[1])}`).join("L")+(t?"Z":"")}const Br={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},gA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],yA=1.5*24/Br.taille,bA=[12,22.4],Cte=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Lte=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function xA(e,t=!1){const n={dy:0,aile:0,reflets:gA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Br.soufflePeriode)*Lte(0,.8,e);n.dy=-3*o,n.aile=Br.pages*o;const r=e-Br.premierReflet;if(r>=0){const s=r%Br.periode;gA.forEach((i,a)=>{const c=(s-a*Br.refletEcart)/Br.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Cte(c)*(i.a-i.de),long:Br.refletLong*i.l})})}return n}let ib=!1,vA=0,Od=!1;const Ud=new QP;let vh=null;function Ete(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Br.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Ste(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let MA=0;function Ste(e,t){if(t===MA)return;MA=t;const n=HP(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Ur(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Ur(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Ur(YP(i,yA,yA*to.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Ur(n.gomme,!0))}function Pte(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:bA[0]+a.x*o,y:bA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",jP(r)),s?.setAttribute("stroke-width",String(Cn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Cn.epais*Cn.noeud*o))}function Tte(e){vh=e}function Dte(e,t){if(e&&!ib&&(vA=t,Od=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,vh&&!Od?Ud.reprendre(vh,{x:0,y:0},0):Ud.pendre({x:0,y:0},0),vh=null),ib=e,!e)return;const n=(t-vA)/1e3;Ete(xA(n,Od)),Od||Ud.avancer(n,o=>({x:0,y:xA(o).dy})),Pte(Ud.points())}function Bte(){ib=!1}const Uo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},XP="http://www.w3.org/2000/svg",Rte="retour",bu="RETOUR",Ua=11,wA=1.3,Fte=.2*11,$te=[3.7,13,22.1,32.1,42.5,52.5],Ite=56.2,KP=e=>e*e*(3-2*e),AA=e=>1-(1-e)**3,Ic=e=>Math.max(0,Math.min(1,e)),ab=e=>e*Math.PI/180;function qte(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function _te(){return Math.min(Uo.largeur,Uo.largeur*(1-Math.cos(ab(Uo.ouverture))))}function kA(e,t){const n=Uo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ua+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*_te(),vy:a+n.fuiteY*n.hauteur}}function Ote(e,t){const n=Uo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ua};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ua};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Ute(e,t,n,o){const r=Uo;if(o<0)return{x:e.lettres[t],y:Ua,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Ic((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-KP(Ic((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Uu(e){return{angle:Uo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ua,sx:1,sy:1,opacite:1,dedans:!1}))}}function ZP(e){return Math.max(...e.map((t,n)=>n*Uo.decalage+t.duree))}function Nte(e){const t=Uo;return ZP(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Qte(e,t,n){const o=Uo,r=ZP(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Uu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Ute(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ua,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Ic((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Ic((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Ic((n-a)/o.reouverture);return{angle:o.ouverture*AA(u),lettres:e.lettres.map(f=>({x:f,y:Ua-o.revient*(1-AA(u)),sx:1,sy:1,opacite:KP(Ic(u*1.4-.25)),dedans:!1}))}}function bo(e,t){const n=document.createElementNS(XP,e);return n.setAttribute("class",t),n}function Cs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const jte=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Gte(e){const t=Uo;ne(e),e.setAttribute("aria-label",Rte);const n=document.createElementNS(XP,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=bo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=bo("rect","");o.append(s);const i=bo("rect","porte-embrasure"),a=bo("g","porte-lettres"),c=bo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...bu].map(P=>{const S=bo("text","porte-lettre");return S.textContent=P,S}),f=bo("path","porte-trait"),d=bo("path","porte-trait"),h=bo("circle","porte-poignee"),p=bo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=$te,g=Ite;function y(){const P=bo("text","porte-lettre porte-mesure");n.append(P);const S=B=>(P.textContent=B,P.getComputedTextLength?.()??0),T=S(bu);if(T>0){const B=Number.parseFloat(getComputedStyle(P).letterSpacing),R=Number.isFinite(B)?B:Fte;g=T-R,m=[...bu].map((F,_)=>S(bu.slice(0,_))+(S(bu[_])-R)/2)}P.remove()}let x=kA(g,m),M=[],b=0;function w(){x=kA(g,m),M=x.lettres.map((T,B)=>Ote(x,B)),b=Nte(M);const P=t.perspective*t.largeur*Math.sin(ab(t.ouverture)),S=x.yB+P+t.trait;Cs(n,{viewBox:`0 0 ${x.large} ${S}`,width:x.large*wA,height:S*wA})}function A(P){const{x0:S,xR:T,yT:B,yB:R}=x,F=ab(P.angle),_=T-t.largeur*Math.cos(F),$=t.perspective*t.largeur*Math.sin(F),G=Math.max(0,Math.min(_,T)-S);Cs(i,{x:S,y:B,width:G,height:t.hauteur}),Cs(s,{x:S-30,y:B-3,width:G+30,height:t.hauteur+6}),Cs(d,{d:`M${T} ${B}L${T} ${R}L${_} ${R+$}L${_} ${B-$}Z`}),Cs(f,{d:qte(S,T,_,B,R)});const N=Math.abs(T-_)/t.largeur,Y=.2,W=_+(T-_)*Y,oe=B-$*(1-Y),le=oe+(R+$*(1-Y)-oe)*t.poigneeY,Le=N>=.2;Cs(h,{cx:W,cy:le,r:t.poigneeEpais*.75,opacity:Le?1:0}),Cs(p,{x1:W,y1:le,x2:W+(Math.sign(T-_)||1)*t.poignee*N,y2:le,"stroke-width":t.poigneeEpais,opacity:Le?1:0}),u.forEach((I,q)=>{const J=P.lettres[q],K=J.dedans?c:a;I.parentNode!==K&&K.append(I),Cs(I,{transform:`translate(${J.x} ${J.y}) scale(${J.sx} ${J.sy})`,opacity:J.opacite})})}let k=0,E=!1;const L=Ci({step(){k+=1},draw(){const P=k*1e3/Wn-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=b;T&&E||(E=T,A(T?Uu(x):Qte(x,M,S)))}});return w(),A(Uu(x)),{demarrer(){y(),w(),A(Uu(x)),k=0,E=!0,!jte()&&!L.running&&L.start()},arreter(){L.stop(),A(Uu(x))}}}const Y1="http://www.w3.org/2000/svg",cf=" ",Hr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},zte={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Nu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let ai=!1,lf=null,Tl="pixele",Bs=null,oa="",nM=null,e7=()=>{};function ie(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function xu(e,t,n){const o=document.createElementNS(Y1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Tn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),wi=(e,t,n)=>`${Tn(e)} ${e>1?n:t}`;function X1(e,t,n){const o=ie("p","carnet-legende");return o.append(ie("b","",t),n),e.append(o),o}const Vte=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Jte(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ie("small","","min")),e.append(o,ie("small","","s"))}const Wte=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Hte(){const e=ie("div","carnet-vol"),t={duree:ju(o9),score:ju("zephyr"),distance:ju(n9)},n=xt.dernierVol;for(const[o,r]of Vte){const s=t[o],i=ie("div","carnet-vol-case");i.append(ie("div","carnet-etq",r));const a=ie("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Jte(a,s):o==="distance"?a.append(Tn(s),ie("small","","m")):a.textContent=Tn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ie("div",u?"carnet-suite battu":"carnet-suite"),d=ie("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ie("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Wte(c):o==="distance"?`${Tn(c)} m`:Tn(c);f.append(d,ie("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${cf}: ${p}`)),i.append(f)}e.append(i)}return e}function Yte(){const{n:e,nuls:t}=xt.vols;if(e===0)return null;const n=`sur${cf}${Tn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Tn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ie("div","carnet-nuls",o)}function t7(e,t,n=!1){const o=ie("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ie("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ie("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&oa&&(oa="",K1()),oM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function n7(){const e=new Map(er.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:xt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Xte(e){if(e==="pixele"){const t=n7().titres.length;return["films",t>0?wi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=xt.reconnus("carte").length;return["pays",t>0?wi(t,"pays","pays"):"pays"]}return null}const Kte=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Zte(){const e=ie("div","carnet-liste");for(const t of ol){const n=xt.niveaux(t),o=ie("div",t===Tl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ie("button","carnet-jeu-nom",hy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Tl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${hy[t]}, ${wi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ie("span","carnet-jeu-tete");i.append(r);const a=Xte(t);a&&i.append(t7(a[0],a[1]));const c=ie("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ie("i",Kte(u)));o.append(i,c),o.addEventListener("click",()=>nne(t)),e.append(o)}return e}function ene(e,t){const{haut:n,rayon:o,bord:r}=Nu,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Nu.pas],c=document.createElementNS(Y1,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,x=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(xu("line",x?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(xu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Nu.grains-.1}`}));else{const m=u.gagnes>0;c.append(xu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(xu("circle","carnet-coeur",{cx:d,cy:h,r:Nu.coeur}))}const p=xu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function o7(){const e=D("carnetMontee");e&&(ne(e),e.append(ene(xt.niveaux(Tl),e.clientWidth||Nu.largeur)))}const vu=e=>`moy. ${Tn(e/1e3,1)}${cf}s`,tne={pixele:vu,memoire:vu,carte:vu,compte:vu,pansophie:vu,code:e=>`${Tn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${cf}${Tn(e/1e3,2)}${cf}s`};function r7(){const e=C("carnetDetail");ne(e);const t=ie("div","carnet-anneaux");t.id="carnetMontee";const n=ie("div","carnet-chiffres");for(const o of xt.niveaux(Tl)){const r=ie("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ie("span","",wi(o.joues,"joué","joués")),ie("span","",wi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ie("b","",tne[Tl](o.moyenne)))),n.append(r)}e.append(t,n),o7()}function nne(e){Tl=e;for(const t of Jn(".carnet-jeu",C(Hr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}r7()}function one(){const e=C(Hr.stats);ne(e);const t=ie("div","carnet-sous-vol"),n=Yte();n&&t.append(n),t.append(t7("jour","vol du jour",!0));const o=ie("div","carnet-tete-vol");o.append(Hte(),t);const r=ie("div","carnet-jeux"),s=ie("div","carnet-detail");s.id="carnetDetail",r.append(Zte(),s),e.append(o,r),r7()}function rne(){const e=C(Hr.films);ne(e);const{titres:t,annees:n}=n7();if(t.length===0){X1(e,"Aucun titre",` reconnu sur ${Tn(er.length)}`),e.append(ie("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}X1(e,wi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Tn(er.length)}`);const o=ie("div","carnet-films");for(const r of t.slice().reverse()){const s=ie("div","carnet-film");s.append(ie("span","carnet-titre",r),ie("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function sne(e){const t=N9(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(Y1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(Y1,"path");return c.setAttribute("d",t.d),a.append(c),a}function K1(){const e=C(Hr.pays);ne(e);const t=new Set(xt.reconnus("carte")),n=Bs?Bs.filter(i=>t.has(i.fr)).length:t.size,o=Bs?` sur ${Tn(Bs.length)}`:"",r=n>0?X1(e,wi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):X1(e,"Aucun pays",` reconnu${o}`);if(oa&&t.has(oa)&&r.append(` · ${oa}`),!Bs)return;const s=ie("div","carnet-pays carnet-corps");for(const i of Bs){if(!t.has(i.fr)){const c=ie("div","carnet-case");c.append(ie("span","carnet-point")),s.append(c);continue}const a=ie("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(sne(i)),a.addEventListener("click",()=>{oa=i.fr;const c=e.scrollTop;K1(),e.scrollTop=c}),s.append(a)}e.append(s)}function ine(){const e=C(Hr.jour);ne(e);const t=ie("div","carnet-jour"),n=Xs.resultat(),o=ie("div","carnet-ligne");n.essais===0?o.append(ie("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Tn(n.meilleur)}`:"Aucun vol fini",ie("span","",` · ${wi(n.essais,"essai","essais")}`));const r=ie("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Z1(),Xs.armer(),e7()}),t.append(ie("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function oM(e,t=!0){const n=Hr[e??"stats"],o=Hr[lf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Hr)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,lf=e,C("carnetTitre").textContent=zte[e??"stats"]}}function CA(){const e=lf;e&&(oM(null),C(Hr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function ane(){return ai}function rM(e){Dte(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function cne(){const e=D("carnet");ai||!e||(ai=!0,oa="",one(),rne(),K1(),ine(),Bs||U9().then(t=>{Bs=t,ai&&K1()},()=>{}),oM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),nM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Z1(e=!1){if(!ai)return;ai=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),nM?.arreter(),Bte(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function lne(e){e7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&cne()}),nM=Gte(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{lf?CA():Z1(!0)}),window.addEventListener("resize",()=>{ai&&o7()}),Ho(n=>!ai||n.key!=="Escape"?!1:(lf?CA():Z1(!0),!0),{section:"home",priority:1})}const Nd={fenetre:450,appui:120,lent:400};function LA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class une{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Nd.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Nd.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Nd.fenetre&&r.t<=t-Nd.appui);return o.length?LA(o):n.length?LA(n):null}}const Mh=3e3,s7=1.2,cb=60,Ls=20,Fr=.75,uf=42*Fr,i7=23*Fr;function fne(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const dne=(()=>{const e=fne(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Mh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=uf/Fr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Fr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Fr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Fr});else{const c=(25+e()*33)*Fr,u=(9+e()*9)*Fr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function hne(e,t){return((e.x-t)%Mh+Mh)%Mh-cb}function a7(e,t){const n=[];for(const o of dne){const r=hne(o,e);r<-cb||r>t+cb||n.push({...o,x:r})}return n}function EA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function SA(e,t,n,o){for(const r of a7(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+i7;e.fillStyle=Ye;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+uf,i+c*a),e.lineTo(s+uf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")EA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Fr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&EA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const lc=.5;class pne{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Ls)*lc),u=Math.ceil((n+2*Ls)*lc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(lc,0,0,lc,Ls*lc,Ls*lc),a.globalAlpha=1,a.clearRect(-Ls,-Ls,t+2*Ls,n+2*Ls),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),SA(a,n,t,o)):SA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const _e=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Dl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Bl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},mne=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function c7(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const co={descente:56,remontee:38,pose:40},ad=(()=>{let e=0;const t={};for(const n of Object.keys(co))t[n]=e,e+=co[n];return t.fin=e,t})(),gne=ad.fin,PA=440,TA=22,yne=.82;function l7(e,t){const n=ad,o=-t*yne;if(e<n.remontee){const r=e/co.descente;return PA+(o-PA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/co.remontee;return o+(TA-o)*Bl(r)}if(e<n.fin){const r=(e-n.pose)/co.pose;return TA*(1-Bl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function bne(e,t){const n=c7(),o=ad;if(n.saut=l7(e,t),e<o.remontee){const r=e/co.descente,s=_e((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/co.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*_e(r),n.sy=.96+.04*_e(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/co.pose,s=1-_e(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function xne(e,t){const n=ad,o=[],r=l7(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?_e(e/co.descente*1.6):1-_e((e-n.remontee)/co.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(co.remontee+co.pose);o.push([0,1/(1+Math.max(0,r)/70),_e((s-.4)/.6)])}return o}const uc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function vne(e){const t=(e%400+400)%400;let n=0;for(;n+1<uc.length&&uc[n+1][0]<=t;)n++;const o=uc[(n+uc.length-1)%uc.length][1],[r,s]=uc[n],i=_e((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function DA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const lb=170,u7=300,wh=34;function Mne(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(DA(e%197),DA(e%431-14)),peur:0,regard:vne(e),rieur:!1};if(t&&e>=lb){const r=(e-lb)%u7;if(r<10){const s=_e(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<wh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<wh+10){const s=Math.sin(Math.PI*(r-wh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const wn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},sM=Math.PI/2;function wne(e){return-sM*mne((e-wn.rotation)/wn.rotationDuree)}const Ane=!1;function f7(e,t){return 0}function kne(e){const t=(n,o)=>({k:Dl(n/wn.flecheTrace),alpha:1-_e((n-o)/14)});if(e>=wn.fleche&&e<wn.flecheFin+14)return t(e-wn.fleche,wn.flecheFin-wn.fleche);if(e>=wn.rappel){const n=(e-wn.rappel)%wn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function d7(e){return e===270||e===-90?1:-1}const Oi={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function h7(e,t=Math.random){const n=()=>({tours:Math.min(Oi.toursMax,Math.floor(t()*(Oi.toursMax+1)))+.25,duree:Math.round(Oi.dureeMin+t()*(Oi.dureeMax-Oi.dureeMin))});return{oiseau:{...n(),tours:Oi.oiseau},lettres:Array.from({length:e},n)}}function Cne(e){return 1-(1-Math.max(0,Math.min(1,e)))**Oi.freinage}function p7(e,t,n=.25){return t*n*4*sM*(1-Cne(e))}const m7={ecart:5};function Lne(e){return Math.max(0,...e.lettres.map((t,n)=>n*m7.ecart+t.duree))}function Ene(e,t,n,o){return p7((t-e*m7.ecart)/o.duree,n,o.tours)}const ub=34;function Sne(e,t,n){return(e+t*sM)*(1-Bl(n/ub))}const Pne=34;function Tne(e,t,n){if(!(n||!(t>=0&&t<Pne))){if(t<7){const o=Dl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const ep=60;function Dne(e){return e===null||e<=0?1:1-2*_e((e-10)/35)}function iM(e,t){return t.h>0?e.h/t.h:1}function Bne(e,t,n,o){const r=iM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of a7(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+uf):d.x;f.push({t:"gate",x:i(p),w:uf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+i7)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function Rne(e,t){return s7/iM(e,t)}function Fne(e,t,n){const o=iM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function $ne(e){return Bl(e/ep)}function Ine(e){return _e((e-ep*.4)/(ep*.6))}const St={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function g7(){const e=St.touche-St.entre,t=St.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:St.entre,plane:St.entre+e*.38,freine:St.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const y7=(22.4-12)/24,Yn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function L2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Qd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function BA(e){const t=St.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+St.ecart+n:e.oiseau.gauche-St.ecart-n,a={x:e.cible.x+8*St.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function qne(e){return[[e.entre,St.battements],[e.plane-.06,St.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function _ne(e){return[[e.entre,St.ailes],[e.plane-.06,St.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,St.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function One(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const fc=1/240;class Une{constructor(t){this.scene=t}horaire=g7();signature="";phases=[];parcours=[];longueurs=[];ficelle=new QP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+y7*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=qne(n),r=Math.ceil((n.fin-n.entre)/fc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*fc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let x=0;g<n.plane?x=1+.55*y:g<n.freine?x=1-.25*Yn(n.plane,n.freine,g):g<n.touche&&(x=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=x*fc,a+=2*Math.PI*L2(o,g)*fc}const u=i[Math.round((n.touche-n.entre)/fc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=BA(this.scene),d=[0];let h=Qd(f,0);for(let m=1;m<=400;m++){const g=Qd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/fc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=BA(o),i=St.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Qd(r,c);const d=Qd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=L2(_ne(n),t);t>n.freine+.08&&t<n.touche&&(p=St.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=L2(One(n),t)+p*Math.sin(h);const g=i*26*Yn(n.touche-.02,n.touche+.06,t)*(1-Yn(n.saut-.14,n.saut-.02,t));let y=m+g,x=0,M=1,b=1;if(a<1){const w=.18-.1*Yn(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),x=Math.max(-8,Math.min(8,d*2))*(1-Yn(n.freine-.1,n.freine+.1,t)),x+=-13*Yn(n.freine-.06,n.freine+.2,t)*(1-Yn(n.touche-.1,n.touche,t));const A=Yn(n.plane-.05,n.plane+.15,t)*(1-Yn(n.freine-.15,n.freine,t))*Yn(o.nom.bas+20,o.nom.bas+110,f),k=2*Math.PI*(t-n.plane)/1.4;u+=St.balance*Math.sin(k)*A,x+=7*Math.cos(k)*A,y+=5*Math.cos(k)*A,m-=5*Math.cos(k)*A}else{const w=(L,P)=>t>=L?P*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const k=(L,P,S)=>t>=L?P*Math.exp(-(t-L)/.28)*Math.sin((t-L)*S):0;if(x=k(n.touche,-11*i,13)+k(n.reTouche,St.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=Yn(n.repos,n.fin,t);x*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=Yn(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:x,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let RA=null;function Nne(){return typeof Path2D>"u"?null:(RA??=Mte.map(e=>new Path2D(e)),RA)}let dc=null;function Qne(e){return dc??=document.createElement("canvas"),(dc.width!==e.width||dc.height!==e.height)&&(dc.width=e.width,dc.height=e.height),dc.getContext("2d")}function jne(e,t,n,o,r){const s=Nne();if(!s||t.fini)return;const i=Qne(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+y7*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,x=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||x<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,x),i.setTransform(f),i.save(),u(i);const M=HP(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Ur(w.pts,w.ferme)));i.lineWidth=c*to.tranche,i.stroke(new Path2D(Ur(vte))),i.globalCompositeOperation="destination-out";const b=new Path2D(Ur(M.gomme,!0));i.lineWidth=c+2*$c.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,x,m,g,y,x),e.restore(),e.save(),u(e),e.lineWidth=c*to.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Ur(w.pts)));for(const w of M.bords)e.fill(new Path2D(Ur(YP(w,c,c*to.ecrit),!0)));e.translate(0,$c.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const oo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Gne='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',zne=44,b7=30,x7=34,v7=9;(oo.texte.length-1)*v7+b7+x7;function Vne(e,t){return`${e.poids} ${t}px ${Gne}`}function M7(e,t,n){e.font=Vne(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function FA(e,t,n,o,r){const s=M7(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function $A(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=M7(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*v7,p=Math.max(0,Math.min(1,h/zne)),m=Math.max(0,Math.min(1,(h-b7)/x7)),g=m*m*(3-2*m),y=e.measureText(d).width,x=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=V,e.fillText(d,M,n))};if(e.save(),x!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(x),e.translate(-(u+y/2),-(n-w))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Nr=3,ff=20,IA=ff+ad.remontee,Rl=ff+gne,E2=g7().fin*60,w7=Rl-30,Jne=12,Wne=72,A7=60,Hne=40,Yne=90,Ue={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let ci=null,wr=null,fb=null,k7=0,se=0,xe="repos",Te=!1,tp=0;const Ft=1/0;let Fl=Ft,$l=Ft,Wo=Ft,h0=-1,np=0,C7=Math.random,ba=h7([...oo.texte].length,C7),df=0,op=0,S2=null,No=Ft,gm=Ft,cd=Ft,ld=Ft,rp=Ft,ym=!1,sp=null,qn=null,li=null,lo=null,Do={x:0,y:0},hf=!1,pf=!1,On=null,p0=!1,uo=!1,aM=Ft,bm=0,Ah=1,db=0,m0=null,mf=!1,ui=null,gf=!1;function us(){return typeof matchMedia=="function"&&matchMedia(kf).matches}function Xne(){if(!uo)return null;if(ui)return ui.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Kne=56;function yn(){const e=wr?.width??0,t=wr?.height??0,n=t>e,o=t/2,r=Xne();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Kne:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function L7(e){return e.h/2-11*Nr-(e.port?56:22)}function E7(e){const t=D("accueilCarnet")?.querySelector("svg");if(!wr||!t)return null;const n=wr.ctx,o=oo.taille*e.titreEch,r=FA(n,e.cx,oo,o,0),s=FA(n,e.cx,oo,o,[...oo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Nr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function qA(e,t){if(!Te&&e<ff)return null;let n=t.cx,o=t.cy,r=Nr,s;Te?s=c7():e<Rl?s=bne(e-ff,L7(t)):s=Mne(e-Rl,xe==="repos"),n+=s.dx,Te||Tne(s,e-Fl,us());let i=0;if(e>=$l&&e<Wo){const h=e-$l;i=f7();const p=(h-wn.rotation)/wn.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Wo;if(a>=0&&!Te&&Ane){i=Sne(np,h0,a);const h=Math.abs(np+h0*(Math.PI/2));if(h>.1&&a<ub){const p=a/ub;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-_e(p*1.4)))}}else if(a>=0&&!Te&&a<ba.oiseau.duree){const h=a/ba.oiseau.duree;i=p7(h,h0,ba.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*_e((h-.75)/.25))}xe==="calibre"&&e>=No&&(n+=Do.x,o+=Do.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Do.x,Do.y)/12)));const c=e-cd;!Te&&c>=0&&c<A7&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-ld;if(f>=0&&qn)if(f<Ue.elan){const h=_e(f/Ue.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ue.elan)/(Ue.pose-Ue.elan)),p=Bl(h);n=qn.de.x+(qn.vers.x-qn.de.x)*p,o=qn.de.y+(qn.vers.y-qn.de.y)*p,r=Nr+(1-Nr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-_e(h*2)}let d=o+s.dy*(r/Nr)-s.saut*(r/Nr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const x=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-x/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Zne(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,xp(e,t.o.queue),e.fill(),t.o.rieur?lB(e):Lf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function eoe(e,t,n){if(t.ombre<=0)return;const o=se-ff;if(!Te&&o>=0&&se<Rl){for(const[i,a,c]of xne(o,L7(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Nr),3.6*s*(t.s/Nr),0,0,7),e.fill(),e.restore()}function toe(){const e=[],t=Math.min(Fl,se);for(let n=Rl+lb+wh;n<t;n+=u7)e.push([n,.45]);return us()||e.push([Fl+24,.35]),e}function noe(e,t){const n=t.base+11*t.s+3;for(const[o,r]of toe()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ye;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Dl(i)*(.6+u*.3)),n-2-6*Dl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function ooe(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function roe(e,t){if(se<$l)return;const n=(1-df)*(1-Math.min(1,Math.max(0,se-Wo)/10));if(n<=0)return;const o=se-$l,r=Te?-Math.PI/2:wne(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/wn.trace);if(e.setLineDash([a*640,9999]),ooe(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:_e((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=Wo)return;const c=Te?{k:1,alpha:1}:kne(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*_e((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function soe(e,t){if(xe==="calibre"&&se>=No){const r=se-No;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Dl(a),0,7),e.stroke(),e.restore()}return}const o=se-cd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-_e(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Dl(r),0,7),e.stroke(),e.restore()}}function ioe(e,t){const n=qn?.cadre;if(!n)return;const o=_e(t/.5),r=_e((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let qc=0,_A=-1;function S7(e){Math.abs(e-_A)<.004||(_A=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function OA(e,t,n){qc=1-(1-qc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function cM(){if(!wr)return;const e=wr.ctx,t=yn();e.clearRect(0,0,t.w,t.h),qc=0;const n=se-ld;let o=n>=0?1-_e((n-Ue.voile[0])/(Ue.voile[1]-Ue.voile[0])):1;if(uo){o=Math.min(o,1-_e((se-gm)/Yne));const i=1-_e((se-aM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,qc=1-(1-qc)*(1-i*o),e.fillStyle=Ne,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&OA(e,t,o),fb?.cacher()}else{const i=Te?1:_e(se/50);mf=t.port&&us(),fb?.dessiner(t.w,t.h,bm,i*.85,o,mf?"couche":"droit"),o>0&&OA(e,t,o)}n>=0&&!uo&&ioe(e,(n-Ue.cadre[0])/(Ue.cadre[1]-Ue.cadre[0]));const r=On&&n<0?On.etat(se/60):null;if(Te||se>=IA){const i=oo.taille*t.titreEch;if(n<Ue.titre[0]||!qn?.titre)n<Ue.titre[0]&&$A(e,t.cx,t.titreY,oo,i,Te?1/0:se-IA,p0?0:1,aoe());else{const a=Bl((n-Ue.titre[0])/(Ue.titre[1]-Ue.titre[0])),c=qn.titre,u={...oo,esp:oo.esp+(c.esp-oo.esp)*a};$A(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,p0?0:1-_e((a-.7)/.3))}}const s=qA(se,t);if(s&&hf===!1){if(eoe(e,s,t),n<0&&noe(e,s),roe(e,t),soe(e,t),n>=Ue.elan&&n<Ue.pose+12){e.save(),e.fillStyle=Ye;for(let i=1;i<=5;i++){const a=qA(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-_e((n-Ue.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Zne(e,s)}r&&On&&!r.fini&&!p0&&(yte(e,On.ficelle.points(),On.scene.taille/48,V),jne(e,r,On.scene.taille,1.5,V)),S7(qc)}function aoe(){const e=se-Wo;if(!(Te||!(e>=0)||e>Lne(ba)))return t=>Ene(t,e,h0,ba.lettres[t])}let hb="";function P7(e){const t=D("accueilMot");if(!t)return;let n="",o="";xe==="tourne"?n="Tourne ton téléphone":xe==="calibre"&&se>=No?(n="Calibre ton téléphone",o="Appuie sur l’écran"):xe==="note"&&(n="C’est noté"),t.classList.toggle("attend",xe==="calibre"&&!Te&&se-No<Hne);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===hb)return;hb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function coe(){if(yn().port&&us()){T7();return}D7()}function T7(){xe="tourne",$l=se,gm=Ft,Wo=Ft,df=op=0,S2=null,m0=null,lo?.(),lo=ym?ES(e=>{if(xe!=="tourne")return;S2??=e.roll,m0=e.roll-S2;const t=Math.abs(m0);op=Math.max(0,Math.min(1,(t-12)/30))}):null}function D7(){if(!ym||gf){gb(NA());return}xe="calibre",No=se+NA(),gm=No,li=new une,rp=Ft,lo?.(),lo=ES((e,t)=>{xe!=="calibre"||!li||se<No||(li.ajouter(e,t),rp=se)})}function B7(e){if(!ci||!wr||xe==="depart"||xe==="parti")return;const t=!Te&&us()&&!e.port;if(t&&!uo){const n=mf;mf=!1;const o=d7(_7());ci.ouvrirApercu(n?(r,s)=>loe(e,o,r,s):void 0),uo=!0,aM=n?-Ft:se,D("taw")?.classList.add("apercu","entree-titre"),F7()}else!t&&uo&&(xm(),D("taw")?.classList.remove("apercu","entree-titre"),ci.fermerApercu(),uo=!1)}function UA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function loe(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=UA("#tawCanvas",s,i),u=UA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return ui={t:se,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:Bne(bm,a,f,t),allure:Rne(a,f)}}const lM=()=>document.querySelector("#taw .g-cadre"),R7=()=>document.querySelector("#taw .g-bande");function F7(){if(!ui)return;const e=se-ui.t,t=lM(),n=R7();if(e>=ep||!t){xm();return}const{canevas:o,ecran:r,origine:s}=ui,i=$ne(e),a=Fne(i,r,o),c=Ine(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function xm(){ui=null,D("taw")?.classList.remove("liaison");const e=lM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=R7();t&&(t.style.opacity="")}function uoe(e){const t=lM();if(!ui||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function foe(){const e=Math.max(0,se-db);if(db=se,Te)return;const t=xe==="tourne"&&ym?Dne(m0):1;Ah+=(t-Ah)*.3,bm+=s7*Ah*e}let pb=!1;function $7(e){const t=pb&&!e.port;pb=e.port,!(!t||!us())&&(xe==="repos"||xe==="demande"||xe==="tourne")&&I7()}function I7(){np=xe==="tourne"?f7():0,Wo=se,h0=d7(_7()),ba=h7([...oo.texte].length,C7)}function NA(){return Wo===Ft?0:Math.max(0,Wo+ba.oiseau.duree+Jne-se)}function q7(e){p0=us()&&!e.port&&xe!=="repos"&&xe!=="demande"}function mb(){foe(),$7(yn()),B7(yn()),F7(),pf&&xe==="repos"&&se>=w7&&ip();const e=yn();if(xe==="demande")sp!==null&&(Te||us()||se-Fl>=24)&&coe();else if(xe==="tourne")df+=(op-df)*.3,e.port||(Wo===Ft&&I7(),lo?.(),lo=null,D7());else if(xe==="calibre"&&li){if(e.port&&us()){T7();return}const t=li.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Do={x:Do.x+(n.x-Do.x)*.3,y:Do.y+(n.y-Do.y)*.3},se-No>Wne&&rp===Ft&&(lo?.(),lo=null,gb())}else if(xe==="note")se-cd>=(Te?20:A7)&&gb();else if(xe==="depart"){const t=se-ld,n=D("taw");uo&&t>=Ue.voile[0]&&n?.classList.remove("apercu"),t>=Ue.titreReel&&n?.classList.remove("entree-titre"),t>=Ue.bande&&n?.classList.remove("entree-bande"),t>=Ue.pose&&!hf&&(hf=!0,uo?Qt.finApercu({garderTenue:gf}):Qt.envol()),t>=Ue.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ue.fin&&O7()}}function _7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function doe(){if(xe!=="calibre"||!li||se<No)return;const e=li.reference(performance.now());e&&RV(e),gf=!0,lo?.(),lo=null,xe="note",cd=se,Do={x:0,y:0}}function gb(e=0){if(!ci)return;if(xe="depart",ld=se+e,uo){Qt.choisirDepart(Ue.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),qn=uoe(QA);return}if(Te){ci.ouvrirVol(gf),Qt.envol(),hf=!0,O7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),ci.ouvrirVol(gf),qn=QA()}function QA(){const e=yn(),t=Qt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function O7(){xe="parti",S7(0),xm(),uo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(tp),lo?.(),lo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),ci?.fermerAccueil()}function U7(e){if(xe==="parti"||(se=Te?se+1:(e-k7)/1e3*60,mb(),xe==="parti"))return;if(q7(yn()),On&&se<E2&&(On.scene=E7(yn())??On.scene),On?.avancerFicelle(se/60),On&&se>=E2){const n=On.relaisFicelle();n&&Tte(n)}cM(),P7(yn());const t=D("accueilJouer");t&&(t.disabled=xe!=="repos"),rM(xe==="repos"&&!pf&&(Te||se>=Math.max(Rl,E2))),tp=requestAnimationFrame(U7)}function ip(){if(!(xe!=="repos"||ane())){if(rM(!1),!Te&&se<w7){pf=!0,x1();return}pf=!1,Fl=se,xe="demande",sp=null,x1().then(e=>{ym=e,sp=e,Te&&mb()}),Te&&mb()}}function hoe(){if(!wr)return;wr.measure(),pb=yn().port,cancelAnimationFrame(tp),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,k7=performance.now(),se=0,xe="repos",Fl=$l=Wo=No=gm=cd=ld=Ft,df=op=0,np=0,p0=!1,rp=Ft,sp=null,qn=null,li=null,hf=!1,pf=!1,uo=!1,aM=Ft,xm(),bm=0,Ah=1,db=0,m0=null,mf=!1,D("taw")?.classList.remove("apercu"),Do={x:0,y:0},hb="",D("accueilMot")?.classList.remove("on"),Xs.quitter(),Z1();const e=Te?null:E7(yn());On=e?new Une(e):null,rM(Te),cM(),tp=requestAnimationFrame(U7)}function poe(e){ci=e,fb=new pne(C("accueilFond")),wr=Tb(C("accueilCanvas"),()=>{xe!=="parti"&&(B7(yn()),q7(yn()),$7(yn()),cM(),P7(yn()))}),C("home").addEventListener("click",ip),C("home").addEventListener("pointerdown",doe),Ho(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(ip(),!0),{section:"home"})}const moe=new Set(["parfait"]),goe=8e3;let Il=null,g0=0,Xn=null;function N7(){return Il?D(Il.section):null}function Q7(){return!!N7()?.querySelector(".g-over.show")}function yoe(){Xn?.classList.remove("on")}function boe(){if(g0=0,!Il||Q7())return;const e=N7()?.querySelector(".g-cadre");e&&(Xn||(Xn=document.createElement("button"),Xn.type="button",Xn.className="link g-passe",Xn.textContent="Je passe",Xn.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),xoe()})),Xn.parentElement!==e&&e.appendChild(Xn),Xn.offsetWidth,Xn.classList.add("on"))}function xoe(){const e=Il;!e||Q7()||e.passer()}function voe(e){uM(),!moe.has(e.key)&&(Il=e,g0=setTimeout(boe,goe))}function uM(){g0&&clearTimeout(g0),g0=0,yoe(),Xn?.remove(),Il=null}const ap=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Moe(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=ht.vie[0]+(ht.vie[1]-ht.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=ht.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,x=Math.sin(g)*m-(ht.monte[0]+(ht.monte[1]-ht.monte[0])*a),M=ht.frein,b=ht.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*ht.flotte*ap(f*2),k=t/u;return{x:e.x+y*w/M+A,y:e.y+b*f+(x-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:k<.75?1:1-(k-.75)/.25}}const woe=ht.effrite+ht.vie[1],Aoe={cote:150,haut:140,bas:260};let kh=null;function yb(){kh?.boucle.stop(),kh?.cv.remove(),kh=null}function koe(){return Th.map(e=>fx(e,1))}function Coe(e,t){return ht.effrite*ap(e+(t-.5)*.25)}function Loe(e,t){const n=ap(e/(t*ht.vert));return{vire:n*n*(3-2*n),installe:ap(e/ht.installe)}}const Eoe=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Soe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Poe(e){if(yb(),Soe())return!1;const t=TC(e,Aoe);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=vE(s,r,t.ch,m,{forme:"papier",petite:ht.petit*o,grande:ht.grand*o,long:ht.long},Math.random),y=wE(s,r,m,t);if(!y||!g.length)return!1;let x=1;for(const S of g)x=Math.max(x,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=ME(g),b=koe(),w=g.map((S,T)=>{const B=S.cx/o,R=S.cy/o,F=[0,0,0,0,0,0,0].map(()=>Math.random()),_=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:B,y:R,ox:h,oy:p,h:F},m:S,place:M.places[T]??{x:0,y:0},depart:Coe(Math.hypot(B-h,(R-p)*2)/x,Math.random()),teinte:_,papier:S.pixels.length>=o*o,parti:!1}}),A=Zg(s,r,g,M),k=Zg(s,r,g,M,S=>Eoe(w[S]?.teinte??"#16160F"));if(!A||!k)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of w){const T=Moe(S.p,E-S.depart);if(!T)continue;const B=ht.vie[0]+(ht.vie[1]-ht.vie[0])*S.p.h[2],{vire:R,installe:F}=Loe(E-S.depart,B),_=S.m,$=_.x1-_.x0+1,G=_.y1-_.y0+1,N=$/o,Y=G/o,W=_.x0/o-S.p.x,oe=_.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*F),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*F),R<1&&(n.globalAlpha=T.alpha*(1-R),n.drawImage(A,S.place.x,S.place.y,$,G,W,oe,N,Y)),!(R<=0))if(S.papier){n.globalAlpha=T.alpha*R*(1-R),n.drawImage(k,S.place.x,S.place.y,$,G,W,oe,N,Y),n.globalAlpha=T.alpha*R,n.fillStyle=S.teinte;const le=_.long?2:3,Le=_.long?4.5:3,I=N+(le-N)*R,q=Y+(Le-Y)*R;n.fillRect(-I/2,-q/2,I,q)}else n.globalAlpha=T.alpha*R,n.drawImage(k,S.place.x,S.place.y,$,G,W,oe,N,Y)}n.globalAlpha=1},P=Ci({step(){E+=1e3/Wn;for(const S of w)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<woe?!0:(yb(),!1)},draw:L});return DC(t,"zconfettis"),L(),kh={boucle:P,cv:t.cv},P.start(),!0}const Toe=420,jA=280,Doe=50,vm=380,fM=160,hc=560,j7=180,G7=fM+20+vm,P2=G7+j7,Rs=fM+20+vm,bb=Toe,Boe=380,T2=170,Mu=1900,z7="rgba(22,22,15,0.08)",V7="var(--slow)",J7="var(--bouclier)",Ya=new Map,xb=new Map;let po=null,W7=null;function Roe(e,t){for(const n of e)Ya.set(n.key,n);W7=t}function vb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function dM(){D("defiBanner")?.classList.remove("on")}let _s=null,ql=!1,y0=null,Fs=null,hM="0%",cp="0%",Mb=0;function Foe(){ql&&Mm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),y0=e.parentElement,!y0))return;Fs=document.createElement("div"),Fs.dataset.zspacer="1",Fs.style.height=`${o.bottom-n.top}px`,Fs.style.width="100%",Fs.style.pointerEvents="none",y0.insertBefore(Fs,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=z7};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Mb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";hM=a(s),cp=a(i),s&&(s.style.height="100%",s.style.background=V7),i&&(i.style.height="100%",i.style.background=J7,i.style.marginLeft="auto"),document.body.append(e,t),_s=e,ql=!0,Qt.holdGauges(!0)}function Mm(){if(ql){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",hM],["tawWipeFill",cp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??y0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Fs?.remove()}D("zTimebar")?.remove(),Qt.holdGauges(!1),_s=null,ql=!1,y0=null,Fs=null}let gt=null,Un=null,Qu=null,tl=null;function $oe(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(wm(),gt=document.createElement("div"),gt.id="zHud",gt.style.left=`${o.left}px`,gt.style.top=`${o.top}px`,gt.style.width=`${o.width}px`,gt.style.height=`${o.height}px`,Un=t.cloneNode(!0),Un.removeAttribute("id"),Un.removeAttribute("aria-live"),Un.style.left=`${r.left+r.width/2-o.left}px`,Qu=n.cloneNode(!0),Qu.removeAttribute("id"),Qu.style.left=`${s.left+s.width/2-o.left}px`,gt.append(Un,Qu),document.body.appendChild(gt),document.body.classList.add("zhud"),tl=e,e.style.visibility="hidden")}let pM=!1,b0=null;function Ioe(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function yf(){if(!pM||!gt||!Un)return;const e=parseFloat(gt.style.left)||0,t=parseFloat(gt.style.top)||0,n=e+(parseFloat(gt.style.width)||0)/2,o=Un.getBoundingClientRect().width,r=at.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Ioe():0,a=s+i+o;Un.style.left=`${n+a/2-o/2-e}px`,r&&at.placer(n-a/2+s/2,t)}function qoe(){if(mM(),!(!gt||!Un)){if(pM=!0,typeof ResizeObserver=="function"){b0=new ResizeObserver(()=>yf()),b0.observe(Un);const e=at.bloc();e&&b0.observe(e)}yf()}}function mM(){b0?.disconnect(),b0=null,pM=!1}function _oe(){const e=tl,t=gt;Woe(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${T2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${T2}ms ease`,t.style.opacity="0"),tl=null,window.setTimeout(()=>{wm(),e&&(e.style.transition="",e.style.opacity="")},T2)}function wm(){mM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),tl&&(tl.style.visibility=""),tl=null,gt=null,Un=null,Qu=null}function gM(){return po?Ya.get(po)??null:null}function yM(){const e=gM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function wb(e){if(!_s||!po||yM())return;const t=gM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(_s.style.transition="top .30s cubic-bezier(.42,0,.18,1)",_s.offsetWidth):_s.style.transition="none",_s.style.top=`${r.top}px`)}function Ab(e){if(!gt||!po||yM())return;const t=gM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(gt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",gt.offsetWidth):gt.style.transition="none",gt.style.top=`${o.top}px`,yf())}function GA(){wb(!1),Ab(!1)}function zA(e){return e.filter(t=>t==="plein").length}function VA(e,t){ne(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Ooe(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Uoe(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Noe={diamonds(e){if(!Un)return;const t=Un;if(t.classList.contains("dia")){const n=zA(Ooe(t));VA(t,e),zA(e)>n&&Uoe(t),yf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),VA(t,e),t.style.opacity="1",yf()},170)},entame(e){at.entamer(e)},time(e){const t=_s?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&at.acquire(),sre()}};function Qoe(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function joe(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Goe(){const e=Qt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Qt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${hc}ms ${s}`,`top ${hc}ms ${s}`,`font-size ${hc}ms ${s}`,`letter-spacing ${hc}ms ${s}`,`text-indent ${hc}ms ${s}`,`font-weight ${hc}ms ${s}`].join(", "),r.style.left=`${joe(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function zoe(){const e=D("tawLives");e&&Jn(".heart",e).forEach((t,n)=>{const o=90+n*Doe;t.style.transition=[`transform ${jA}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${jA}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Voe(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=fM+20+vm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Joe(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Mb>0?Mb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Rs}ms ease`,f.style.backgroundColor=z7;n.style.transition=`background-color ${Rs}ms ease, width ${Rs}ms ${r}`,n.style.backgroundColor=V7,n.style.width=hM,o.style.transition=[`background-color ${Rs*.6}ms ease`,`width ${Rs}ms ${r}`,`margin-left ${Rs}ms ${r}`].join(", "),o.style.backgroundColor=J7,o.style.width=cp,o.style.marginLeft=`calc(100% - ${cp})`}function Woe(){const e=D("tawLives");if(e)for(const t of Jn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Hoe(){const e=D("tawLives");if(e)for(const t of Jn(".heart",e))t.style.transition=[`transform ${bb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${bb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Yoe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${vm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Xoe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Rs}ms ease`,t.style.opacity="1")}}function _l(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Jn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(ql&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Jn(".zmorph-title"))o.remove()}let kb=null;function H7(e="taw"){bf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),kb=o}function bf(){kb?.remove(),kb=null}let Cb=null;function Koe(e,t,n){if(bM(),!e||!t||!(t.width>0))return;const o=Zoe(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),Cb=o,n?Poe(o):kE(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Boe}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Zoe(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Jn("[id]",t))n.removeAttribute("id");for(const n of Jn("button",t))n.remove();return t.className="zover",m$(t),t}function bM(){Cb?.remove(),Cb=null}function ere(){Mm(),wm(),bf(),bM(),_l(),document.body.classList.remove("zdefi")}let _c=null;const tre="(orientation: landscape) and (max-height: 500px)";function nre(e){const t=Ya.get(e);if(!t)return;if(xM(),gt){qoe();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;_c=document.createElement("div"),_c.className="zscore-slot",n.insertAdjacentElement("afterend",_c);const o=_c,r=at.origine();window.matchMedia(tre).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>at.toEl(o))}function xM(){mM(),_c?.remove(),_c=null}function ore(e){if(xb.has(e.key))return;const t=D(e.againButtonId);xb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function Y7(e){const t=Ya.get(e),n=xb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function rre(e,t=1){const n=Ya.get(e),o=W7;if(!n||!o)return;po=n.key,ore(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),MM()},r.style.display="none"),Ai("defi"),H.begin(n.key,t),xt.ramasser(n.key,t),H.setPresenter(Noe),document.body.classList.add("zdefi"),dM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),voe(n);const u=D(n.section);u&&!vb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),nre(n.key),requestAnimationFrame(()=>{wb(!0),Ab(!0)}),setTimeout(()=>{wb(!1),Ab(!1)},430)};if(vb()){i();return}xf(!0),setTimeout(()=>xf(!1),P2+480),Foe(),H7(),ez(),Qoe();const a=Goe();zoe(),n.key==="parfait"?Yoe():Voe();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{$oe(),s&&(s.style.transition=`opacity ${j7}ms ease`,s.style.opacity="0")},G7),setTimeout(bf,P2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(_l,320)):setTimeout(_l,120)},P2)}let x0=0;function vM(){x0&&window.clearTimeout(x0),x0=0}function sre(){vM(),x0=window.setTimeout(()=>{x0=0,MM()},d$)}function xf(e){document.body.classList.toggle("zbascule",e)}let lp=!1,Lb=[];function ire(){for(const e of Lb)clearTimeout(e);Lb=[],lp=!1}function MM(){if(vM(),!po||lp)return;const e=po,t=Ya.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;uM(),t?.stop(),Y7(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(xt.clore(i&&r===0),H.setPresenter(null),dM(),vb()||!ql){bf(),JA(e,i,0,r,s),Mm(),wm(),_l();return}lp=!0,xf(!0),H7(t?.section),Koe(n,o,i),JA(e,i,Mu,r,s),_l(),_oe(),Lb=[window.setTimeout(()=>{e==="parfait"?Xoe():Joe()},Mu-Rs),window.setTimeout(Hoe,Mu-bb),window.setTimeout(()=>are(),Mu),window.setTimeout(bf,Mu+380)]}function JA(e,t,n,o=0,r=t){const s=Ya.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-SE):0;a>0?window.setTimeout(()=>at.evaporate(),a):at.evaporate()}xM(),po=null,Qt.resumeFromInjection(t,n,o,r)}function are(){lp=!1,xf(!1),Mm(),bM(),_l()}function cre(){ire(),kG(),yb(),Qt.arreterSpectateur(),vM(),xf(!1),uM(),ere(),at.kill(),xM(),po&&(Y7(po),po=null),H.end(),xt.clore(!1),H.setPresenter(null),dM()}let WA=!1;function lre(){WA||(WA=!0,yO(),window.addEventListener("resize",GA),window.addEventListener("scroll",GA,{passive:!0}),Ho(e=>e.key!=="Enter"||!po||!yM()?!1:(e.preventDefault(),e.stopPropagation(),MM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Am=[vY,FY,bX,DX,bK,lte,qee],wM=["home","taw",...Am.map(e=>e.section)],X7={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function ure(){for(const e of wM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function km(){fre();for(const e of Am)e.stop();H.injecting?Qt.suspend():(Qt.stop(),at.kill())}function K7(e){ure(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=X7[e]??"Déclic"}function Ch(){cre(),km(),K7("home"),hoe()}let v0=0;function fre(){v0&&window.clearTimeout(v0),v0=0,Qo("main").classList.remove("cede")}function dre(){if(v0)return;const e=Qo("main");if(H.injecting||document.body.classList.contains("zbascule"))return Ch();e.classList.remove("monte"),e.classList.add("cede");const t=Pb(e);if(!(t>1))return Ch();v0=window.setTimeout(()=>{Ch(),e.classList.add("monte")},t)}function hre(e){km();for(const t of wM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Qt.preparer({garderTenue:e})}function pre(e){km();for(const t of wM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Qt.apercu(e)}function mre(){Qt.stop(),C("taw").classList.remove("show")}function gre(){C("home").style.display="none",document.title=X7.taw??"Déclic"}function yre(e){const t=Am.find(n=>n.key===e);t&&(km(),K7(t.section),t.begin())}function bre(){poe({ouvrirVol:hre,ouvrirApercu:pre,fermerApercu:mre,fermerAccueil:gre}),Roe(Am,yre);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",dre);const e=Qo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let $r=null,D2=null;function xre(e){if(!RQ()||B_())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();U.origine.x=n.left+t.clientLeft-o.left,U.origine.y=n.top+t.clientTop-o.top}function vre(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Mre(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const Z7=30,wre=3;let HA=Z7,YA="",XA=null;function Are(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=wre)}function kre(e){if(++HA<Z7)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...FQ(),n,t.width,t.height];if(!Are(XA,o)||FB())return;HA=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Mre(t.height,n,i);r=vre(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(XA=o,r!==YA&&(YA=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function B2(){if($r){xre($r.ctx.canvas);const e=i6(),t=e?performance.now():0;UQ($r.ctx,$r.width,$r.height),e?.("lavis",performance.now()-t),R_(),kre($r.ctx)}C$()}function Cre(){if(D2)return;const e=C("lavisFond");$r=Tb(e,(t,n)=>{U.largeur=t,U.hauteur=n,B2()}),U.largeur=$r.width,U.hauteur=$r.height,Gg(),document.addEventListener("visibilitychange",()=>{document.hidden||Gg()}),D2=Ci({step:MQ,draw:B2}),D2.start(),B2()}const Lre=8,Ere=90;function Sre(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Lre&&n<=Ere?n:0}function Pre(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function KA(e=Pre()){document.documentElement.classList.toggle("ampute",Sre(e)>0)}let ZA=!1;function Tre(){ZA||(ZA=!0,KA(),window.addEventListener("resize",()=>KA()))}function Dre(){rT(),Qt.install(),yY(),DY(),mX(),SX(),mK(),Iee(),ite(),sk({onLaunch:rre}),Qt.features.relics=!0,lre(),mte(),Cre(),Tre(),bre(),lne(ip),Ch(),document.documentElement.classList.add("pret"),Z9().catch(()=>{})}Dre();Eb(()=>import("./essai-ClJ82Dv2.js"),[],import.meta.url).then(e=>e.installEssai());export{A3 as A,ej as B,Oe as C,tj as D,NR as E,Bre as F,ol as G,i1 as H,Qb as I,sc as J,ns as K,Si as L,jb as M,hy as N,i9 as O,Rre as P,Gre as Q,Nre as R,Wn as S,_re as T,ro as V,Ire as a,qre as b,_R as c,a8 as d,H as e,Qre as f,Jre as g,jre as h,Ure as i,ne as j,Ore as k,Fre as l,UR as m,P8 as n,Am as o,$re as p,Ea as q,zre as r,Vre as s,ip as t,D as u,nN as v,l as w,Wre as x,MM as y,v3 as z};
