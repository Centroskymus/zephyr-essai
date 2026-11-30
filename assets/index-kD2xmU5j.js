(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const w7="modulepreload",A7=function(e,t){return new URL(e,t).href},aM={},cb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=A7(f,o),f in aM)return;aM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":w7,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},lu=[];function k7(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function C7(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Go(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&C7(i.target)?!1:e(i),priority:n};return lu.push(s),lu.sort((i,a)=>a.priority-i.priority),()=>{const i=lu.indexOf(s);i>=0&&lu.splice(i,1)}}let cM=!1;function L7(){cM||(cM=!0,document.addEventListener("keydown",e=>{for(const t of lu)if(!(t.section!==null&&!k7(t.section))&&t.handler(e)===!0)return},!0))}function Da(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function J1(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let zc=null,uh=null;const i0=new Map;function lb(e){zc=e,i0.clear(),uh=e===null?null:Da(J1(`${e}:depart`))}function lM(){return zc!==null}function pi(e){if(zc===null)return;const t=i0.get(e)??0;i0.set(e,t+1),uh=Da(J1(`${zc}:${e}:${t}`))}function fh(e){if(zc===null)return Math.random;const t=i0.get(e)??0;return i0.set(e,t+1),Da(J1(`${zc}:${e}:${t}`))}function Be(){return uh?uh():Math.random()}const DA="zephyr:",BA=new Map;function El(e){try{return localStorage.getItem(DA+e)}catch{return BA.get(e)??null}}function rf(e,t){try{localStorage.setItem(DA+e,t)}catch{BA.set(e,t)}}function Su(e){const t=El(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function am(e,t){const n=Math.max(0,Math.floor(t));return n<=Su(e)?!1:(rf(`best:${e}`,String(n)),!0)}function RA(e){const t=El(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function E7(){return RA("reussis")}function S7(e){rf("reussis",JSON.stringify(e))}function P7(){return El("reussis")!==null}function T7(){return RA("bandes")}function D7(e){const t=El(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function B7(e,t){rf(`vus:${e}`,JSON.stringify(t))}function R7(){const e=El("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function F7(e){rf("carnet",JSON.stringify(e))}function $7(){const e=El("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function uM(e){rf("jour",JSON.stringify(e))}const Vc=["pixele","memoire","carte","code","compte","parfait","pansophie"];function sf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const q7=.2,Dt=3;function FA(e,t){const n=Math.max(0,Dt-Math.max(0,Math.floor(t)));return Math.round(e*n/Dt)}const mi=Dt;function Ba(e,t=mi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ra(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function jr(e){return e.length>=mi}function Sl(e){return jr(e)&&e.every(t=>t)}const ue={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let jl=null;const p2=new Set;function cm(e,t=null){if(ue.active)for(const n of p2)n({signal:e,cible:t})}const fc=new Map;function fM(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Vc.includes(n)||o-t<1||fc.set(n,sf(o-t))}P7()?fM(E7(),0):fM(T7(),1);function dM(){S7(Object.fromEntries(fc))}let lm=!1;const H={get active(){return ue.active},get injecting(){return ue.injecting},get level(){return ue.level},meilleur(e){return fc.get(e)??0},jour(e){lm=e},get duJour(){return lm},get game(){return ue.game},get erreurs(){return ue.erreurs},get ecoule(){return ue.ecoule},get miseGardee(){return ue.outcome!==null&&!ue.ecoule&&ue.erreurs<Dt},get outcome(){return ue.outcome},begin(e,t=1){ue.active=!0,ue.game=e,ue.outcome=null,ue.level=t,ue.chronoBas=!1,ue.erreurs=0,ue.ecoule=!1},setInjecting(e){ue.injecting=e},report(e){ue.outcome=e,ue.active&&jl?.verdict(e),cm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&ue.active&&!ue.ecoule&&ue.outcome===null&&(ue.erreurs=Math.min(Dt,ue.erreurs+Math.max(1,Math.floor(n))),jl?.entame(ue.erreurs)),cm(e,t)},ecouter(e){return p2.add(e),()=>p2.delete(e)},end(){const e=ue.outcome===!0;return e&&ue.erreurs===0&&ue.game&&!lm&&ue.level>(fc.get(ue.game)??0)&&(fc.set(ue.game,ue.level),dM()),ue.active=!1,ue.injecting=!1,ue.outcome=null,ue.game=null,ue.level=1,ue.erreurs=0,ue.ecoule=!1,e},oublierReussis(){fc.clear(),dM()},setPresenter(e){jl=e},showDiamonds(e){ue.active&&jl?.diamonds(e)},showTime(e){if(!ue.active)return;jl?.time(e),e<=0&&(ue.ecoule=!0);const t=e<=q7;t!==ue.chronoBas&&(ue.chronoBas=t,cm(t?"chrono-bas":"chrono-repris"))}},$A=["pixele","carte"],_7=5,m2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),g2=()=>Array.from({length:_7},m2),wr=new Map,dc=new Map,Di={pixele:[],carte:[]};let $r=null,Ts={n:0,nuls:0},wi=null;function Bn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function hM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function I7(e){if(!Array.isArray(e))return m2();const t=Bn(e[0]);if(t===0)return m2();const n=Bn(e[2]),o=n>0?hM(e[3]):0;return{joues:t,gagnes:Math.min(t,Bn(e[1])),n,somme:o,meilleur:n>0?Math.min(hM(e[4]),o/n):0}}function O7(){const e=R7(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Vc.includes(i)||!Array.isArray(a))continue;const c=Bn(a[0]);c!==0&&wr.set(i,{ramassees:c,gagnees:Math.min(c,Bn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Vc.includes(i)||!Array.isArray(a))continue;const c=g2().map((u,f)=>I7(a[f]));c.some(u=>u.joues>0)&&dc.set(i,c)}const o=e.vol;Array.isArray(o)&&($r={duree:Bn(o[0]),score:Bn(o[1]),distance:Bn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Bn(r[0]);Ts={n:i,nuls:Math.min(i,Bn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of $A){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Di[i]=[...new Set(c)].slice(-600)}}O7();function ja(){F7({reliques:Object.fromEntries([...wr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...dc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...$r?{vol:[$r.duree,$r.score,$r.distance]}:{},...Ts.n>0?{vols:[Ts.n,Ts.nuls]}:{},reconnus:Di})}const mt={ramasser(e,t=1){const n=wr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,wr.set(e,n);let o=null;if(!H.duJour){const r=dc.get(e)??g2();dc.set(e,r),o=r[sf(t)-1]??null,o&&o.joues++}wi={jeu:e,cumul:o},ja()},clore(e){const t=wi;if(wi=null,!t||!e)return;const n=wr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),ja()},mesurer(e,t){const n=wi?.jeu===e?wi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,ja())},reconnaitre(e,t){wi?.jeu!==e||Di[e].includes(t)||(Di[e]=[...Di[e],t].slice(-600),ja())},compte(e){return wr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(dc.get(e)??g2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(wr.get(e)?.ramassees??0)>0},noterVol(e){$r={duree:Bn(e.duree),score:Bn(e.score),distance:Bn(e.distance)},Ts.n++,$r.score===0&&Ts.nuls++,ja()},get vols(){return{...Ts}},get dernierVol(){return $r},get ramassees(){let e=0;for(const t of wr.values())e+=t.ramassees;return e},reconnus(e){return Di[e]},oublier(){wr.clear(),dc.clear(),$r=null,Ts={n:0,nuls:0};for(const e of $A)Di[e]=[];wi=null,ja()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function _o(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Gn(e,t=document){return Array.from(t.querySelectorAll(e))}function ua(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function ub(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function te(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function pM(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function U7(e){return J1(`zephyr:${e}`)}function mM(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function um(e){const t=$7();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:mM(t.meilleur),essais:mM(t.essais)}}let vr=null;const Ns={get actif(){return vr!==null},armer(e=new Date){vr=pM(e)},quitter(){vr=null},commencer(){if(vr===null)return null;const e=um(vr);return uM({...e,essais:e.essais+1}),U7(vr)},finir(e){if(vr===null)return!1;const t=um(vr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(uM({...t,meilleur:n}),!0)},resultat(e=new Date){return um(vr??pM(e))}},Q7=.5;function N7(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*Q7));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function j7(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function dh(e,t,n,o=Be){const r=D7(e),s=N7(t,n,lM()?gM(e):r,o);return lM()&&gM(e).push(n(s)),B7(e,j7(r,n(s))),s}const y2=new Map;function gM(e){let t=y2.get(e);return t||y2.set(e,t=[]),t}function G7(){y2.clear()}const z7=520,V7=460;function fb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||z7,d=e.clientHeight||V7,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let qA=null;function qoe(e){qA=e}function _A(){return qA}const uo=60,hc=1e3/uo,yM=5,J7=600,bM=.01,W7=1e-6;function H7(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function Y7(e){const t=H7(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=hc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<bM*i)return hc/i;const a=r/hc,c=Math.round(a);return c>=2&&Math.abs(a-c)<bM*c?hc*c:r}function gi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=J7;)s-=r.shift();const h=Y7(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/hc+W7);g>yM?(g=yM,o=0):o=Math.max(0,o-g*hc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function X7(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const b2=new Set;let xM=!1;function vM(){for(const e of b2)e()}function db(e){return b2.add(e),K7(),()=>b2.delete(e)}function K7(){xM||(xM=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&vM()}),window.addEventListener("blur",vM))}const Se=7,At=4,me=36,en=0,js=3,IA=.7,a0={largeur:655,hauteur:323,min:.85,max:1.5},Ui={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},hb={reaction:12,allure:.8},x2={garde:40},We={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},hh={attente:300,descente:800,lecture:700},Ke={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},OA=58,pb=460,tn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},MM={pas:30,devant:40},wM=.35,Z7=1.6,eT=6,Pd=70,tT=55,nT=1.4,Yf={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},UA=6,ln={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},ee={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Nt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Ai={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},v2=5,oT=1500,rT=2400,sT=1e3,iT=1300,aT=1.2,cT=.82,lT=1200,QA=1200,uT=60,fT=60,dT=8,hT=80,rn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},NA=26,ph=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],jA={devant:.55,teinte:.87},Qe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},lt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},GA="500",pT=46,mT=.78,zA="0.022em",V="#16160F",_e="#FBFBF9",VA="#0F6435",W1="#962F11",gT="#006467",fa="#9468BF",oi="#12649A",Pl="#008A8E",Jc="#44A766",da="#BB8D0C",H1=1.9,br={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},sr={...br,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Tl="#AF484D",Gs={large:.9,encre:.25,opacite:.6},Y1={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},AM=14.4,yT=240,bT=2700,M2={jusqua:25,ecart:.15,voisins:2},xT=25,Zt={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Ko={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},mh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},In={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ds={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Ee={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},fm={bouffees:3,ecart:6},Ge={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Bt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},mb=22,$n={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},it="#9A9A90",gb=360,Pu={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},vT=1800,MT=2700,$t={dur:gb,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},ze={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Ce={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},tt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Un={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},wT={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},AT={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Ct={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},dn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},qt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Lt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},cn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Ir={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},de={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:12,effondrement:2.5,entree:1.5,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:.15,marge:.05,eteint:1.2},x:.62,y:.33},ct={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:1,tourDuree:2.6},JA={a:360,garde:40},Io={duree:6.35,calme:3,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:8,rayons:3.2,diag:.55,largeur:.2,scintille:.14,frequence:1.3,contour:1.1,encre:.8,parait:.15,coeurAcoup:1.6,monte:.04,retombe:.1,eteint:.25}},kM={debut:1.85,echelon:.8,fondu:.3},ye={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:kM,cadre:{debut:kM.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Qi={fil:.3,filLargeur:1.2,anneau:.6,anneauPart:.08,anneauLargeur:12,lumiere:[252,250,242],pluie:[2,14]},Gr={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},kT={irregulier:.45,lent:1.6},at={de:.6,fin:27,accelere:{fin:11.8,doublement:1.5},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},Tu={bouchee:.35,pouls:.012,poulsMax:1.2},Wo={duree:1.1,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ie={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Fe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:.2,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},dr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Ze={pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:dr.reforme*dr.duree,lisere:.7,lisereA:.75,revient:.5,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},U={vitesse:3.15,rotation:.7,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,eclaire:.16,verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.3,entree:6,sansTrou:12.75,marge:.6,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Ot={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ombre:.35,ecrase:.04,cahots:.025,tremble:.05},ir={evenements:4,pentes:.4,douceur:11,droit:14.5,courbe:.7,glisse:.7,leve:.35,finSansTrou:4},Xn={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:.45,plafond:1.5},xe={prime:240,blanc:.9,parait:.7,paraitEn:.6,vue:25,regard:40,tourParLargeur:360,regardParHauteur:150,zoomMin:.4,zoomMax:6,haut:78,caseH:24,encre:1.6,relief:{long:9,angle:40}},Wt={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6"};function X1(e,t=Be){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Qt(e){return X1(e.slice())}function CT(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Be()*e.length|0]}function go(e,t){return e+(Be()*(t-e+1)|0)}function Qn(e,t){return e+Be()*(t-e)}const LT=Math.PI*2,WA=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],gh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function HA(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function YA(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return HA();const o=gh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function XA(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function ET(e){const t=gh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=gh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=WA(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function KA(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function yb(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=WA(r,s);return[i[0]/U.boule,i[1]/U.boule,i[2]/U.boule]}function CM(e,t,n,o=0){XA(YA(t,n),e,e),o%60===0&&ET(e)}function ST(e,t,n){const o=new Float64Array(9);return XA(YA(t,-n),e,o),o}function LM(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const dm=(()=>{const e=Ot.couture.forme,t=1-e,n=[];for(let o=0;o<Ot.points;o++){const r=o/Ot.points*LT;n.push(gh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function PT(e){return e<.25?0:e<.55?1:2}function TT(e,t){const n=[[],[],[]],o=dm.length;let r=LM(e,dm[o-1]);for(let s=0;s<o;s++){const i=LM(e,dm[s]);i[2]>0&&r[2]>0&&n[PT(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const EM=3,SM=10;function Lr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const DT=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],BT=(e,t)=>(e%t+t)%t;function RT(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[BT(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&DT.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,v=M=>f+(h-f)*M;for(let M=0;M<EM;M++){const b=(M+.25+.5*Lr(e,c,g,M))/EM,w=.06+.05*Lr(e,c,g,M+7),A=.12+.2*Lr(e,c,g,M+3),C=y(b)+(c+.5-y(b))*A*2,E=v(b)+(.5-v(b))*A*2;s.push(y(b-w),v(b-w),C,E,y(b+w),v(b+w))}for(let M=0;M<SM;M++){const b=(M+Lr(e,c,g+30,M))/SM,w=y(b),A=v(b),C=c+.5-w,E=.5-A,L=Math.hypot(C,E)||1,T=(Lr(e,c,g+40,M)-.5)*1.1,S=Math.cos(T),P=Math.sin(T),R=(C*S-E*P)/L,B=(C*P+E*S)/L,$=.06+.12*Lr(e,c,g+50,M);i.push(w,A,w+R*$,A+B*$);for(const _ of[.4,.7]){const F=w+R*$*_,J=A+B*$*_;for(const q of[-.7,.7]){const Y=Math.cos(q),N=Math.sin(q);i.push(F,J,F+(R*Y-B*N)*$*.35,J+(R*N+B*Y)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const bb=Math.PI/2,xb=Math.PI/4,ZA=e=>ir.douceur*Math.abs(e)/bb;function FT(e){return e.k==="g"?ZA(e.a):e.a>0?Xn.bosseLong:Xn.plongeLong}function e6(e){return(e.a>0?Xn.bosse+Xn.fond:-8)*Math.PI/180}const Xf=12;function t6(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){n.push({len:e.d[o]??0,dth:0,dps:0});const r=e.v[o];if(!r)break;if(r.k==="g"){const s=ZA(r.a);n.push({len:s,dth:r.a/s,dps:0})}else{const s=xe.relief,i=(t?s.long:FT(r))/Xf,a=t?Math.sign(r.a)*s.angle*Math.PI/180:e6(r);for(let c=0;c<Xf;c++){const u=a*(Math.sin(Math.PI*(c+1)/Xf)-Math.sin(Math.PI*c/Xf));n.push({len:i,dth:0,dps:u/i})}}}return n}function $T(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of t6(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function vb(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return $T(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function n6(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const qT=()=>[xb,bb];function o6(e){const t=qT();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function r6(e){const t={k:"p",a:e()<Xn.bosses?1:-1};return t.a=e6(t),t}const s6=e=>e()<ir.pentes?r6(e):o6(e);function _T(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function IT(e){const t=ir.evenements;let n={v:[],d:[]};for(let o=0;o<100;o++){n={v:[],d:[]};for(let r=0;r<t;r++)n.v.push(s6(e));n.v.some(r=>r.k==="p")||(n.v[Math.floor(e()*n.v.length)]=r6(e)),n.v.some(r=>r.k==="g")||(n.v[Math.floor(e()*n.v.length)]=o6(e));for(let r=0;r<=t;r++)n.d.push(ir.droit*(.6+.8*e()));if(!n6(vb(n,.5,!0)))return n}return _T(n),n}const w2=e=>e.k==="g"?`g${Math.round(e.a/xb)}`:e.a>0?"m":"d";function PM(e){return e.v.map(w2).join(",")}const Gl=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Td=(e,t)=>e[Math.floor(t()*e.length)];function hm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function TM(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const DM=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function OT(e,t,n){switch(e){case"miroir":{const o=Gl(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>w2(t.v[s])!==w2(t.v[s+1]));if(!o.length)return null;const r=Td(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(hm(t,Math.floor(n()*t.v.length)),t);case"plus":return TM(t,Math.floor(n()*(t.v.length+1)),s6(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=Gl(t,"g");if(!o.length)return null;const r=t.v[Td(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?xb:bb),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Gl(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Gl(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())hm(t,r);return t}case"deplacee":{const o=Gl(t,"p");if(!o.length||t.v.length<2)return null;const r=Td(o,n),s=t.v[r];hm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return TM(t,i,s),t}}}const UT=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function QT(e,t){const n=new Set([PM(e)]),o=[],r=X1([...DM],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Td(DM,t),a=OT(i,UT(e),t);if(!a)continue;const c=PM(a);n.has(c)||n6(vb(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Kf=.05;function NT(e){const t=t6(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Kf)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Kf<=a+f;i++){const p=Math.max(0,i*Kf-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:Kf,longueur:n}}function i6(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function A2(e,t){return i6(e.caps,e.ds,t)}function yh(e,t){return i6(e.pentes,e.ds,t)}const a6=Math.PI/180,pm=.05;function jT(e,t){return yh(e,t)-Xn.fond*a6}function GT(e,t){const n=U.vitesse,o=Xn.allureFond*n,r=Xn.gravite*Math.sin(Xn.fond*a6)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=Xn.plancher*n,a=Xn.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function zT(e,t,n){const o=t-U.profondeur,r=Math.max(2,Math.ceil(o/pm)+2),s=new Float64Array(r);let i=0,a=U.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+GT(a,jT(e,f+U.profondeur-U.entree))*n);for(;c+1<r&&(c+1)*pm<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:pm,pas:u}}function K1(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const j=1/60,bh=Math.PI*2,c0=(e,t)=>(e%t+t)%t,af=(e,t,n)=>Math.max(t,Math.min(n,e));function VT(e=U.vitesse){const t=e/U.longueur;return U.rotation*U.cases/t*U.marge}function c6(e,t=!1,n=0){const o=IT(e),r=QT(o,e).map(d=>d.chemin),s=X1([o,...r],e),i=NT(o),a=U.entree+i.longueur,c=zT(i,a,j);let u=U.sansTrou;for(let d=Math.round(n/j);d>0;d--)u+=K1(c,u-U.sansTrou)*j;const f={avance:0,vitesse:U.vitesse,tour:0,vitesseTour:0,roulis:0,balle:HA(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:o,table:i,fin:a,allure:c,traces:s,iVrai:s.indexOf(o),sortie:-1,sansTrou:u,elan:null};return f.sure=f.sureCible=Math.floor(l6(f)),Mb(f),f}function Yi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Ga(e,t,n){const o=Yi(e,t);return!!o&&o.trous[c0(Math.floor(n),U.cases)]===1}function l6(e){return c0(-Math.PI/2+e.roulis-e.tour,bh)/(bh/U.cases)}function u6(e){return(e.avance+U.profondeur)/U.longueur}function f6(e){return e.avance+U.profondeur-U.entree}function JT(e,t){const n=U.densite,o=Math.max(2,Math.round(7*(1.3-n))),r=af(Math.round(1.6-1.2*(n-.5)),0,3),s=e.alea(),i=a=>{e.motifs.push({motif:a,i:0,parti:!1})};if(s<.45)i({type:"calme",n:Math.ceil(o/2)}),i({type:"epars",n:Math.round(6+8*n),demi:1,p:.08+.22*n});else if(s<.6)i({type:"calme",n:Math.ceil(o/2)}),i({type:"spirale",n:10,demi:r+1,pas:(e.alea()<.5?-1:1)*t*.5});else{const a=Math.max(1,Math.floor(t*o*.8));i({type:"calme",n:o,cible:Math.round((e.alea()*2-1)*a)}),i({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:r})}}function WT(e,t){const n=U.cases,o=new Uint8Array(n),r=t*U.longueur;if(r<Math.max(U.entree,e.sansTrou)||r>e.fin-ir.finSansTrou)return{trous:o,sure:Math.round(e.sure),givre:null};const s=VT(K1(e.allure,r-U.profondeur));e.motifs.length||JT(e,s);const i=e.motifs[0];i.parti||(i.parti=!0,i.motif.type==="calme"&&i.motif.cible!==void 0&&(e.sureCible=e.sure+i.motif.cible));const a=Math.round(e.sure);if(i.motif.type==="spirale"&&(e.sureCible=e.sure+i.motif.pas),i.motif.type==="epars"&&e.alea()<.15&&(e.sureCible=e.sure+(e.alea()*2-1)*s*3),e.sure+=af(e.sureCible-e.sure,-s,s),i.motif.type==="epars")for(let u=0;u<n;u++)e.alea()<i.motif.p&&(o[u]=1);else(i.motif.type==="rangee"||i.motif.type==="spirale")&&o.fill(1);const c=Math.round(e.sure);if(i.motif.type!=="calme"){const u=Math.floor(n/2),f=c0(c-a+u,n)-u;for(let d=Math.min(0,f)-i.motif.demi;d<=Math.max(0,f)+i.motif.demi;d++)o[c0(a+d,n)]=0}return i.i++,i.i>=i.motif.n&&e.motifs.shift(),{trous:o,sure:c,givre:null}}function d6(e,t){const n=Yi(e,t);n&&(n.givre=RT(t,n.trous,Yi(e,t-1)?.trous??null,Yi(e,t+1)?.trous??null))}function Mb(e){const t=U.longueur;for(;e.suivante*t<e.avance+U.loin+t;)e.rangees.push(WT(e,e.suivante)),e.suivante++,d6(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+U.proche;)e.rangees.shift(),e.base++}function h6(e,t){t>e.avance&&(e.avance=t,Mb(e))}function HT(e,t=U.roulis){return Math.max(-.5,Math.min(U.roulisMax,e*t))}const Eo=1-U.boule,YT=Math.round(dr.duree/j),XT=e=>{const t=af(e,0,1);return t*t*(3-2*t)};function KT(e,t){const n=-Math.PI/2+t*j;e.elan={x:Eo*Math.cos(n),y:Eo*Math.sin(n),vx:t*Eo*Math.sin(n),vy:-t*Eo*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function k2(e){const t=dr,n=XT((e.pas*j-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-Eo-e.y)*n}}function ZT(e,t){const n=dr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<Eo)return;const r=e.x/o,s=e.y/o;e.x=r*Eo,e.y=s*Eo;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const p6=.03;function eD(e,t){const n=k2(t),o=Math.max(1,Math.round(j/dr.pas));for(let i=0;i<o;i++)ZT(t,j/o);t.pas++;const r=k2(t),s=Math.hypot(r.x,r.y);if(e.roulis=c0(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,bh)-Math.PI,s>Eo-p6){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/j;t.w=yb(e.vitesse,-i,e.roulis)}t.pas>=YT&&(e.elan=null,e.roulis=0)}function m6(e){if(!e.elan)return Eo;const t=k2(e.elan);return Math.hypot(t.x,t.y)}function tD(e){return af(1-(Eo-m6(e))/(4*p6),0,1)}function nD(e){return e.elan?e.elan.w:yb(e.vitesse,e.vitesseTour,e.roulis)}const BM=Math.ceil(U.grace*U.vitesse*Xn.plafond*j/U.longueur)+2;function oD(e,t){for(let n=t-1;n<=t+BM;n++)Yi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+BM+1;n++)d6(e,n)}function rD(e,t){const n=af(t,-1,1);if(e.age++,e.sortie>=0){e.sortie++;return}if(e.vitesse=K1(e.allure,e.avance),e.avance+=e.vitesse*j,Mb(e),e.avance+U.profondeur>=e.fin){e.sortie=0,e.chute=-1,e.vitesseTour=0;return}const o=e.elan,r=o?0:-n*U.rotation*bh,s=1-Math.exp(-j/U.reponse);e.vitesseTour+=(r-e.vitesseTour)*s,e.tour+=e.vitesseTour*j,o?(CM(e.balle,o.w,j,e.age),eD(e,o)):(e.roulis+=(HT(e.vitesseTour)-e.roulis)*(1-Math.exp(-j/.15)),CM(e.balle,yb(e.vitesse,e.vitesseTour,e.roulis),j,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const i=u6(e),a=Math.floor(i),c=i-a,u=l6(e),f=Math.floor(u),d=u-f;let h=0;for(let g=1;g<=U.peur;g++)if(Ga(e,a+g,f)){h=1;break}if(e.peur+=(h-e.peur)*(1-Math.exp(-j/.12)),e.elan)return;if(e.chute>=0){++e.chute>=U.chute&&(oD(e,a),e.chute=-1,e.grace=U.grace);return}if(e.grace>0||!Ga(e,a,f))return;const p=U.tolerance;d<p&&!Ga(e,a,f-1)||d>1-p&&!Ga(e,a,f+1)||c<p&&!Ga(e,a-1,f)||c>1-p&&!Ga(e,a+1,f)||(e.chutes++,e.immortel?(e.eclair=U.eclair,e.grace=U.graceImmortel):e.chute=0)}function wb(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:xh(Ie.fils.bleue),rouge:xh(Ie.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1}}}function xh(e){return Math.round(e*ne.montee/j)}const vh=xh(1)-1;function g6(e){return Math.min(vh,xh(e))}function sD(e){const t=Ie.eclats,n=[];for(let o=0;o<t.n;o++)n.push(g6(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function iD(e,t,n,o,r){const s=Ie.bandeau,i=[],a=c=>{i.push({c,t:g6(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function y6(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const aD=["tn","dl","sv"];function Ab(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Mh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-JA.garde*uo}function kb(e){return Ab(e)||Mh(e)}function cD(e,t){const n=aD.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function lD(e,t=!1){const[n,o]=t?[Yf.premierMin,Yf.premierMax]:[Yf.ecartMin,Yf.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function cf(e,t,n=Be){pi("evenement");const o=cD(t,n),r=lD(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const lf="(hover: none) and (pointer: coarse)";let mm=null;function Dl(){return mm===null&&(mm=typeof matchMedia=="function"&&matchMedia(lf).matches),mm}function C2(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(a0.max,Math.max(a0.min,n)):1}function b6(e){return Dl()?IA*C2(e,a0.largeur):1}function uD(e,t){return Dl()?IA*C2(e,a0.largeur)*C2(t,a0.hauteur):1}function fD(){return Dl()?iT:sT}function dD(e){return Dl()?1+2*e/js:1}const Zn=3,Cb=4,l=x6();function x6(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:Zn,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:lT,motesRejetees:[],ondes:[],braise:null,braiseTimer:oT,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:JA.a*uo,gcGarde:!1,gcMort:-1,gcDefile:[],gcPremier:wb(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return cf(e,null),e}function Z1(){l.birdX=l.width/3,l.birdY=l.height*.5}function hD(){const{width:e,height:t}=l;Object.assign(l,x6()),l.width=e,l.height=t,Z1(),l.currentSpeed=l.targetSpeed=2.4*b6(e)}function Q(e,t,n){return e<t?t:e>n?n:e}function wh(e,t,n,o,r,s,i){const a=Q(e,o,o+s),c=Q(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function L2(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function Lb(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??me)/2:e.x}function Eb(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function v6(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Xi(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??me;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function os(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??me,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,en,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-en]}),s}function uf(e,t){return os(e,t).map(n=>n.rect)}function M6(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const w6={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function l0(){return l.flightFrames/uo}function A6(e){return l.flightFrames>=w6[e]*uo}const Ah={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},_oe=Math.max(...Object.values(w6),...Ah.paliers.map(e=>e.a+Ah.montee))*uo;function pD(e){let t=1;for(const n of Ah.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/Ah.montee);t+=(n.vitesse-t)*o}return t}const ho=e=>e*Math.PI/180,E2=[[ho(-60),0,ho(60)],[0,ho(120),ho(240)],[ho(90),ho(180),ho(270)],[0,ho(75),ho(165)],[0,ho(100),ho(195)]],mD=Math.PI*(3-Math.sqrt(5)),gD=7,RM=4;function kh(e){const t=l.fuseTurn++,n=E2[t%E2.length],o=t%gD*mD,r=A6(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%RM===RM-1}}function S2(e){return e.dirs??E2[0]}function yD(e,t){const n=t-e;return Math.abs(n)<Pu.seuil?t:e+n*(n<0?Pu.entree:Pu.sortie)}function FM(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const bD=1.4;function xD(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-bD*Math.max(-1,Math.min(1,n)),ouv:Math.min(FM(e%197),FM(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function vD(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const ep=.4;function $M(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function MD(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(v2-2));return Ds.premier+(Ds.plafond-Ds.premier)*t}function qM(e,t,n){const o=MD(n),r=o>=e?Ds.montee:Ds.retour;return(e+(o-e)*(r<=0?1:$M(t/r)))*(1-$M((t-Ds.tenue)/Ds.effacement))}function wD(){return l.mult!==l.traineeMult?(l.traineeDe=qM(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,qM(l.traineeDe,l.traineeAge,l.traineeMult)}const k6=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),AD=k6(it),kD=k6(fa);function CD(e){return e<=0?it:`rgb(${C6(e).join(",")})`}function C6(e){const t=Math.max(0,Math.min(1,e));return AD.map((n,o)=>Math.round(n+((kD[o]??n)-n)*t))}function L6(e,t){return`rgba(${C6(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function E6(e,t){return e*(1+(Ds.encre/ep-1)*Math.max(0,Math.min(1,t)))}function LD(e=0){return[-11,.75*e]}const ED={haut:[-3,-10],bas:[-3,10]};function tp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function SD(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function ff(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=_e,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=_e,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function PD(e){e.strokeStyle=_e,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const S6=800,TD=1.3,DD=8,BD=46,P6=54,T6=36;function _M(e){const t=Q(e,0,1);return t*t*(3-2*t)}function gm(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function oe(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function RD(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=Z.dur-l.bouT-Z.ondeImplo,t=_M(e/Z.vitIn),n=_M((l.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function Sb(e,t){l.bouChocs.push({an:e,t:0,f:Q(t,0,1)}),l.bouChocs.length>DD&&l.bouChocs.shift()}function FD(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=gm(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=gm(e,i+u),h=gm(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function Du(e,t,n,o,r,s,i){l.bouParts.length>=S6||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function u0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);Du("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;Du("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;Du("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function IM(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;Du("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function $D(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);Du("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function D6(){return Z.dur-l.bouT}function B6(){const e=D6(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return Q(.5+.5*t,0,1)}function Pb(){const e=D6(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*Q(.5+.5*t,0,1)}function qD(){if(l.bouOnde>=0&&l.bouOnde<Z.ondeImplo)return;const e=B6(),t=Q((l.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*TD*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Pb(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=S6)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function _D(){const e=l.currentSpeed*l.slowMul,t=Pb();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Tb(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:P6})}}function ID(){return l.bouTroph.filter(e=>!e.lache)}function Db(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=P6}}function OD(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function UD(){const e=RD();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&($D(),qD()),_D(),OD();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<BD);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>Z.ondeImplo+Z.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>T6&&(l.bouPop=-1)}function QD(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const ND=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Wc=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function zs(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Bb=e=>Math.max(0,Math.min(1,e)),Ch=(e,t)=>(e%t+t)%t,Lh=[228,233,246],jD=[174,185,224],GD=[185,166,204],zr=375,zD=[.05,.15],P2={retard:30,duree:300},ha={alea:Da(Lt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function VD(e){return zs((e-.3)/.6)}function df(){return ha.presence*Lt.charge}function JD(e,t){return e<0?0:e<t.monte?zs((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Dd(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*JD(e.age-o.d,o));return n}function np(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function OM(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),np(e)}function WD(e,t){const n=zr*.27,o=zr*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const v=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(v)*M,p+=Math.cos(v)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const b=e()<.5?-1:1,w=(u?25:45)+e()*(u?40:110);s(h,p,m+b*(.45+e()*.6),u+1,w,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function HD(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:zr*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=WD(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Lt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return np(s)}function YD(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:zr*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return np(o)}function XD(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Lt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return np({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:zr*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function KD(e,t,n,o=!1){const r=ha;r.presence=VD(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<P2.retard+P2.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=oe(),c=i(),u=i(),f=i();if(!o&&c<Lt.lointains/3600*s){const d=YD(i,t,n);r.eclairs.push(a?OM(d):d)}if(!o&&r.calme>Lt.ecart&&u<Lt.eclairs/3600*s*s*1.6){const d=HD(i,t,f<Lt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(OM(d));else{r.eclairs.push(d);const h=Math.round(Lt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(XD(i,d,t))}}}function ZD(){let e=0;for(const t of ha.traits){const n=(t-P2.retard)/60;n>0&&(e+=.6*zs(n/.8)*(1-zs((n-1.5)/3.5)))}return Lt.pluie*(.8*ha.presence+Math.min(1,e))}function eB(){return ha.eclairs.length>0}function tB(e,t){const n=[];if(e<=0)return n;for(const o of ha.eclairs){const r=Dd(o)*Lt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*zs(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function nB(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Rb=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function oB(e){return 1-Rb.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const pc=3;function rB(e,t,n){const o=Da(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(zr/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Bb(d-p),y=m*m*(3-2*m),v=g*g*(3-2*g),M=Ch(h,r),b=Ch(h+1,r),w=a[p*r+M]+(a[p*r+b]-a[p*r+M])*y,A=a[(p+1)*r+M]+(a[(p+1)*r+b]-a[(p+1)*r+M])*y;return w+(A-w)*v}}function ym(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([rB(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Bb((u/i-.5)*2.4+.5)}}function sB(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=zr*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=zs(a)*Math.min(1,.45+.75*r),u=1-zs((i-o)/120),f=zs(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function iB(e){return{corps:ym(e.graine,e.periode,260,5),detail:ym(e.graine+7,e.periode,70,4),bord:ym(e.graine+13,e.periode,340,3)}}let Zf=null,UM=!1;function aB(){if(Zf||UM)return Zf;const e=[];for(const t of Rb){const n=Math.ceil(zr*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/pc),r=Math.ceil(n/pc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return UM=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=iB(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=sB(t,f,h*pc,d*pc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Zf=e,Zf}let za=null;function R6(e,t){if(za&&za.W===e&&za.H===t)return za;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/pc),a.height=Math.ceil(t/pc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(za={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},za)}function F6(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function $6(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let QM=[];function cB(e,t,n){const o=Wc(n),r=QM[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),_6(i,t.width,t.height,n),QM[e]={cle:o,toile:s},s):null}let NM=null,zl=null,ed=0;const lB=.5/255;function T2(e,t,n,o,r,s){if(!o.length)return;const i=R6(t,n);if(i){if(NM!==o){NM=o,zl=null,ed=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?GD:jD;ed=Math.min(1,ed+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),v=g*(h?.5:.8);zl=F6(zl,{x0:f-g,y0:y-v,x1:f+g,y1:y+v}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let b=0;b<=6;b++)M.addColorStop(b/6,Wc(m,p*Math.pow(1-b/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}zl&&ed*s>=lB&&$6(e,i.c,t,n,zl,s)}}function uB(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),q6(e,t,n,o,r,s,i,a)}function q6(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-Ch(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function _6(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Wc(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function fB(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=aB(),u=R6(t,n);if(!c||!u)return;const f=n/zr,d=-(1-ha.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:v,x:M,y:b}of o){if(y.sorte==="loin")continue;const w=v*(y.sorte==="echo"?.8:1);if(w<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const A=b+d*.6,C=y.r*f;h=F6(h,{x0:M-C,y0:A-C,x1:M+C,y1:A+C});const E=p.createRadialGradient(M,A,0,M,A,C);for(let L=0;L<=6;L++)E.addColorStop(L/6,`rgba(255,255,255,${Math.min(1,w*Math.pow(1-L/6,1.6))})`);p.fillStyle=E,p.fillRect(M-C,A-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Rb.forEach((y,v)=>{const M=c[v],b=y.periode*f,w=y.vit*i+y.vent*a*f/60,A=cB(v,M.sombre,r);if(A){e.save(),e.globalAlpha=s*y.part;for(let E=-Ch(w,b);E<t;E+=b)e.drawImage(A,E,d,b,M.haut*f);e.restore()}if(!h)return;v>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,q6(g,t,n,M.sombre,b,M.haut*f,w,d),g.globalAlpha=1),uB(u.bx,t,n,M.clair,b,M.haut*f,w,d);const C=u.bx;C.globalCompositeOperation="source-in",C.drawImage(u.a,0,0),_6(C,u.b.width,u.b.height,Lh),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&$6(e,u.d,t,n,h)}function dB(e){const t=Dd(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Dd(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Dd(e,n=>!!n.premier)+3*t),avance:e.age<0?Bb((e.age+5)/5):1}}const I6=[[9,.05],[4,.13],[1.5,.9]];function O6(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of I6)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Wc(r,0)),d.addColorStop(1,Wc(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let v=g*m;v<=Math.min(h.length-1,(g+1)*m);v++){const[M,b]=h[v];if(b>i)break;y?e.lineTo(M,b):(e.moveTo(M,b),y=!0)}e.stroke()}}}let jM=new WeakMap;function GM(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=I6[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),O6(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function U6(e,t,n,o,r,s,i){const a=Math.min(1,Lt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=dB(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?ND(Lh,r,.25):Lh;if(e.save(),e.translate(f.x-(s-f.defile0)*zD[o],0),e.scale(n,n),d.avance<1||!(u>0)){const v=m.y0+(m.y1-m.y0)*d.avance;O6(e,m,m.brins,M=>M.niveau===0?h:p,y,g,v)}else{const v=u*n,M=`${Wc(y)}|${v}|${g}`;let b=jM.get(f);(!b||b.cle!==M)&&(b={cle:M,tronc:GM(m,m.brins.filter(A=>A.niveau===0),y,g,v),branches:GM(m,m.brins.filter(A=>A.niveau!==0),y,g,v)},jM.set(f,b));const w=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[A,C]of[[b.branches,p],[b.tronc,h]])!A||C<.01||(e.globalAlpha=C,e.drawImage(A.toile,Math.round(w.e+w.a*A.x0),Math.round(w.f+w.d*A.y0)))}e.restore()}}const Q6={actif:!1};function Fb(){return Q6.actif&&l.lives<=1}const Vl=.17,bm=.43,ds=.83,Bu=e=>Math.max(0,Math.min(1,e)),ht=e=>{const t=Bu(e);return t*t*(3-2*t)},zM=e=>{const t=Bu(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function hB(e){const t=ht(e/Vl),n=Bu((e-Vl)/(ds-Vl)),o=.8*ht((e-Vl)/(bm-Vl))+.2*ht((e-ds)/((1-ds)*.7)),r=1-ht((e-ds)/((1-ds)*.6)),s=Bu((e-bm)/(ds-bm)),i=Bu((e-ds)/(1-ds)),c=-.3*t*(1-zM(n*3))+3*Math.PI*zM(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function $b(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,v)=>[r(m,y),r(g,v)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function pB(e,t,n,o,r,s){if(r<=0||r>=1||oe())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*ht(r);e.save(),e.strokeStyle=it,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const I=Ko,yo=26,Ut=yo,qr=I.detache+I.elan,mc=I.hisse+I.coups*I.coup,ri=mc+I.pose,N6=ri+I.formation,Oo=N6+I.tient,j6=Oo+I.retrait,Pc=j6,Bi=Pc+I.fane,Bs={mue:ri,mueFin:N6,lache:Oo,retraitFin:j6,vol:Oo+I.reprise,feuille:Bi,fin:Bi+I.feuille},mB=(()=>{const e=Array.from({length:I.coups},(o,r)=>r===0?.55:r===I.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ge=(e,t)=>e[t];function gB(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function G6(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*I.vaEtVient*n;return{dx:I.balance*Math.sin(r)*o,dy:I.chute*Math.pow(n,1.3),rot:I.incline*Math.cos(r)*o,a:n<.5?1:1-ht((n-.5)/.5),u:n}}const yB=e=>ht((e-ri)/I.efface);function bB(e){return e<Oo||e>=Bs.vol?0:-3*Math.sin(Math.PI*(e-Oo)/I.reprise)}function VM(e,t,n,o,r,s){return{t:I.detache-1,e:s/I.cadreRef,x0:e,y0:t,large0:n,xBille:Q(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Ut),qy:new Float32Array(Ut),qxAvant:new Float32Array(Ut),qyAvant:new Float32Array(Ut),nee:!1,chute:null,glisse:0}}function z6(e,t){const n=I.queue*e,o=I.masse*I.pesanteur*e,r=o/I.raideur,s=t/2-n-I.pointe-o/I.raideurQueue-r;return{L:n,poids:o,bas0:t-I.tenue*e,haut:s}}function xB(e,t,n,o){const{poids:r,bas0:s,haut:i}=z6(e.e,o),a=r/I.raideur,c=C=>{const E=mB[C];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<I.hisse)return{x:e.xBille,y:s,k:I.raideur,ecrase:0,effort:0};if(t>=mc){const C=t>=Pc?i+I.descend*ht((t-Pc)/I.fane):i;return{x:n/3,y:C,k:I.raideur,ecrase:0,effort:0}}const u=Math.min(I.coups-1,Math.floor((t-I.hisse)/I.coup)),f=(t-I.hisse-u*I.coup)/I.coup,d=c(u),h=c(u+1),p=C=>C>0&&C<I.coups?I.cede*e.e:0,m=d.y+p(u),g=I.creux*e.e,y=h.y-I.depasse*e.e;let v,M,b,w=0,A=0;if(f<.2)w=ht(f/.2),v=m+g*w,M=d.x,b=I.raideur*.85;else if(f<.74){const C=(f-.2)/.54;A=Math.sin(Math.PI*C),w=1-ht(C/.3);const E=ht(C);v=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,b=I.raideur*1.5}else v=y+(h.y+p(u+1)-y)*ht((f-.74)/.26),M=h.x,b=I.raideur*.8;return{x:M,y:v-r/b,k:b,ecrase:w,effort:A}}function vB(e,t,n,o){const{L:r,poids:s}=z6(e.e,n),i=t>=I.accroche&&t<Oo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-I.freinCoeur*e.vx,f=o.k*(o.y-e.y)-I.freinCoeur*e.vy;if(i&&t<ri){const d=e.bx-(e.x-Math.sin(e.rot)*I.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*I.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,v=p>r?Math.max(0,I.raideurQueue*(p-r)+I.freinQueue*y):0;u+=v*m,f+=v*g,e.tension=v,e.bvx=(e.bvx-v*m/I.masse*.25)*I.freinBalance,e.bvy=(e.bvy+(-(v*g)/I.masse+I.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function MB(e,t){return e<I.arret?t*ht((e-qr)/(I.arret-qr)):e<Oo?t-7:Math.max(.01,(t-7)*(1-ht((e-Oo)/I.retrait)))}function wB(e,t,n,o,r,s){if(t<I.accroche||t>=Oo)return null;if(t<ri){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*ht((t-ri)/I.formation)]}function AB(e,t,n,o,r,s){if(t<qr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=I.queue*e.e,d=MB(t,f)/(Ut-1),h=wB(e,t,n,o,r,s);for(let p=1;p<Ut;p++){const m=(ge(i,p)-ge(c,p))*.985,g=(ge(a,p)-ge(u,p))*.985;c[p]=ge(i,p),u[p]=ge(a,p),i[p]=ge(i,p)+m,a[p]=ge(a,p)+g+.12}if(t>=I.arret-4&&t<I.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Ut-7;g<Ut;g++){const y=(g-(Ut-8))/7;i[g]=ge(i,g)+Q((p-ge(i,g))*.05,-3,3)*y,a[g]=ge(a,g)+Q((m-ge(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Ut-1]=h[0],a[Ut-1]=h[1];else for(let p=1;p<Ut-1;p++)i[p]=ge(i,p)+(ge(i,p-1)+ge(i,p+1)-2*ge(i,p))*.3,a[p]=ge(a,p)+(ge(a,p-1)+ge(a,p+1)-2*ge(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Ut-1;m++){const g=ge(i,m+1)-ge(i,m),y=ge(a,m+1)-ge(a,m),v=Math.hypot(g,y)||1e-4,M=m===0?0:1,b=m+1===Ut-1&&h?0:1,w=M+b;if(!w)continue;const A=(v-d)/v/w;i[m]=ge(i,m)+g*A*M,a[m]=ge(a,m)+y*A*M,i[m+1]=ge(i,m+1)-g*A*b,a[m+1]=ge(a,m+1)-y*A*b}if(!(t<Oo))for(let p=1;p<Ut;p++){const m=ge(i,p)-ge(i,p-1),g=ge(a,p)-ge(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ge(i,p-1)+m/y*d,a[p]=ge(a,p-1)+g/y*d)}}function JM(e,t,n){const o=Q((t-qr)/(I.arret-qr),0,1),r=n-I.tenue*e.e;return gB([e.x0,e.y0-6*I.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function V6(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===I.accroche&&(e.bx=ge(e.qx,Ut-1),e.by=ge(e.qy,Ut-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<qr){const g=ht((o-I.detache)/I.elan);e.y=e.y0-6*I.gonfle*g,e.largeur=e.large0*(1+I.gonfle*g)}else if(o<I.arret-6){const[g,y]=JM(e,o,n),[v,M]=JM(e,o-1,n);e.vx=g-v,e.vy=y-M,e.x=g,e.y=y,e.vise=Q(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const b=e.large0*(1+I.gonfle);e.largeur=b+(I.largeur-b)*ht((o-qr)/(I.arret-qr))}else if(o<Bi){const g=xB(e,o,t,n);r=g.ecrase,s=g.effort,vB(e,o,n,g),e.largeur=I.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=G6(o-Bi,I.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=I.masse*I.pesanteur*e.e,c=o>=I.accroche&&o<Oo,u=c?Q((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=ht((o-Pc)/I.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Pc&&o<Bi&&(e.largeur=I.largeur*(1-.12*f));const d=Q((o-I.hisse)/(mc-I.hisse),0,1)*I.coute;if(o<Pc?e.terni=d:o<Bi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=I.arret-6&&o<Bi){const g=-Math.atan2(ge(e.qx,4)-ge(e.qx,0),Math.max(1,ge(e.qy,4)-ge(e.qy,0)))*.7;e.vise+=(Q(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+I.penche*f;const h=o>=mc?ht((o-mc)/(ri-mc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/I.largeur;AB(e,o,t,n,e.x-Math.sin(e.rot)*I.pointe*e.sy*p,e.y+Math.cos(e.rot)*I.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=qr&&e.y>=I.largeur*.75&&(e.relais=o)}function kB(e,t,n){return e.t<ri?[e.vuX,e.vuY]:[t/3,n/2+bB(e.t)]}const ut=Ko;function D2(e,t,n){return Math.max(t,Math.min(n,e))}function B2(e){const t=D2(e,0,1);return t*t*(3-2*t)}function WM(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const CB=ut.dessous-ut.detache-ut.elan;function xm(e,t,n,o){const r=D2((e-ut.elan)/CB,0,1),s=r*r,i=[0,-6*ut.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=WM(i,a,c,u,s),[h,p]=WM(i,a,c,u,Math.max(0,s-.03)),m=D2(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+ut.gonfle+(o-1-ut.gonfle)*B2(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function LB(e,t,n,o){if(e<ut.elan){const m=B2(e/ut.elan),g=1+ut.gonfle*m;return{dx:0,dy:-6*ut.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=ut.flanche-ut.detache;if(e<r)return xm(e,t,n,o);const s=xm(r,t,n,o),i=xm(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=ut.tombeDernier-ut.detache,u=Math.min(e,c)-r,f=B2(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+ut.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=G6(e-c,ut.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function EB(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/ut.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function SB(e,t){if(oe())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=VM(l.width-30,-20,ut.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+ut.sous-c,bas:i.bottom,porte:ut.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=VM(a-i.left,c-i.top,s.width,t,l.width,l.height))}let sc=null;function PB(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function J6(e){return e.dernier?LB(e.age,e.cx,e.cy,e.porte):EB(e)}function W6(){const e=l.sauveur,t=e?J6(e):null;if(!e||!t){sc?.remove(),sc=null;return}sc??=PB(),sc.style.height=`${e.bas}px`;const n=sc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function TB(){const e=l.sauveur;e&&(e.age++,J6(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||V6(t,l.width,l.height),t.t>Bs.feuille&&(t.glisse+=mh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Bs.fin&&(l.porteur=null)),(sc||l.sauveur)&&W6()}function DB(){l.sauveur=null,l.porteur=null,W6()}const f0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],HM=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function BB(e){let t=HM[0]?.parts??{};for(const n of HM)e>=n.a&&(t=n.parts);return t}function RB(e,t){const n=f0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of f0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function YM(e,t){const n=f0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of f0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const vm=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",XM=e=>e==="porte"||e==="serie";function op(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function H6(e){return Math.max(0,e-At)/2}function FB(e,t){return Math.max(0,e)*js*hb.allure+H6(t)}function $B(e,t){return Math.max(0,e-H6(t))/(js*hb.allure)}function qB(e){return e==="haut"?"bas":"haut"}function R2(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function _B(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<We.apres||n)return!1;l.dernierFendu=!0;const o=Be()<.5?"haut":"bas",r=t===1?Qn(We.distMin,We.distMax):Qn(We.foncerMin,We.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function IB(e,t){if(e.x-t.dist<=l.birdX+At+We.gardeFonce)return!1;const n=e.x-t.dist-We.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??me;if(o.x<e.x&&o.x+r>n)return!1}return!0}function OB(e,t){const n=e.x+(e.w??me),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-We.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=$B(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*At-c*op())}return r}function KM(e,t){return t.sens===-1&&!IB(e,t)&&(t.sens=1,t.dist=Qn(We.distMin,We.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,OB(e,t)),t.dist>=We.reculMin)}function UB(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-R2(t.t/We.recul))*t.dist}function ZM(e){return e.x>l.birdX+At+We.garde}function e3(){return!l.injecting&&l.tnPhase==="none"}function QB(e,t){const n=e.w??me,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<We.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:We.eclatVie})}}function NB(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??me,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=qB(t.cote),t.etat="fini",QB(e,t.cote)}function jB(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??me,r=n.sens===-1?We.declicFonce:We.declic;if(t.x+o/2>l.width*r)continue;e3()&&ZM(t)&&KM(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<We.presage)continue;e3()&&ZM(t)&&KM(t,n)?NB(t,n,e):n.etat="fini"}else{const o=R2(n.t/We.recul);n.t=Math.min(We.recul,n.t+l.slowMul),t.x+=(R2(n.t/We.recul)-o)*n.dist*(n.sens??1),n.t>=We.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const F2=["dot","square","diamond","bar"];function Y6(e,t){const n=F2[Be()*F2.length|0];if(n==="bar"){const o=Qn(22,50),r=Qn(8,16);return Be()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function GB(e=!1){const t=8+Math.min(8,l.progress*.015)+Be()*12,n=22,o=Y6(n+Be()*(l.height-2*n),t);JB(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function zB(e,t){const{width:n,height:o}=l,r=op();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??me)<=l.birdX-At)continue;const y=UB(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+At))/r,c=s?Math.max(0,i+(s.w??me)-(l.birdX-At))/r:0,u=a-Math.max(hb.reaction,c),f=s?s.cy??o/2:l.birdY,d=FB(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=Q(f,t,o-t);return[m,m]}function $2(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function X6(e){return!e.dead&&!e.bouncy&&F2.includes(e.t)}function VB(e,t,n){const o=x2.garde;return n>e.x-o&&t<e.x+(e.w??me)+o}function JB(e,t){const[n,o,r,s]=Xi(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!VB(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-At,g+y/2+i+At])}const c=l0()<M2.jusqua?WB():[];if(!a.length&&!c.length)return;const u=l.height,f=M2.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=$2(d,t,u-t,[...a,...h])??$2(d,t,u-t,a);p!==null&&(e.y=p)}function WB(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<M2.voisins;t--){const n=l.obs[t];!n||!X6(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function q2(e,t){const[n,o]=zB(e,t),r=Be(),s=l.width,i=l.obs.filter(u=>{if(!X6(u))return!1;const[f,,d]=Xi(u);return d>s-x2.garde&&f<s+me+x2.garde}),a=i.map(u=>{const[,f,,d]=Xi(u);return[f-e-At,d+e+At]}),c=$2(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=Xi(u);if(d<=c-e-At||f>=c+e+At)continue;const h=c-e-At-d,p=c+e+At-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function HB(e=null){const t=Q(l.currentGap+(Be()-.5)*20,60,180),o=q2(t/2,t/2+8),r={t:"couloir",x:l.width,w:me,cy:o,gap:t},s=_B(r,e);return l.obs.push(r),s}function YB(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Qn(50,100),m=h/2+20,g=f===null?q2(h/2,m+o):Q(f+(Be()<.5?-1:1)*Qn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:me,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=yT,l.serieCD=bT;return}let r=130-Math.min(70,l.progress*.05)-Be()*55;r=Q(r,40,130);const i=r/2+20,a=q2(r/2,i+o);l.obs.push({t:"gate",x:t,w:me,cy:a,gap:r,half:i,scored:!1,flash:0})}const K6=2;function Z6(){const e=Q(e8(40),50,110),t=Math.max(40,e-60);return Qn(t,e)}function e8(e){return(l.width-(l.birdX+e))/op()-K6}function t3(e,t){return Math.max(1,Math.min(Qn(45,90),t8(e,t)))}function t8(e,t){const n=op()+Math.max(0,-t);return(e-(l.birdX+40))/n-K6}function n8(e){const t=Math.max(1,t8(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function o8(e,t){const n=e+Be()*(l.height-2*e);return t?t.hauteur(n,e):n}function Bd(e="simple",t){const{dirs:o}=kh("bomb");l.obs.push({t:"bomb",x:l.width,y:o8(22,t),life:0,fuse:t?t.meche():Z6(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Rd(e="simple",t){const{dirs:o}=kh("bombsq");l.obs.push({t:"bombsq",x:l.width,y:o8(30,t),life:0,fuse:t?t.meche():Z6(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function n3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Be()*(l.height-44),s:e?AM*Zt.taille:AM,...e?{rare:!0,battu:0}:{}})}function XB(){const e=me+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const Mm=.02,KB=.03*Zt.part;function ZB(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=l0()+xT),l0()<l.coeurApres}function eR(){pi("decor");const e=Be(),t=ZB();if(e<Mm)return l.lives<Zn&&!t?n3():l.lives===Zn&&e<KB&&A6("coeurRare")?n3(!0):s3(r3(e/Mm));s3(r3(r8(e,Mm,1)))}function r8(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const o3=3;function r3(e){const t=BB(l0()),n=YM(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return vm(n)&&l.mursDus.length<o3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=XM(n)&&!r(n)?n:null,u}const s=u=>vm(u)&&l.couloirCD>0||XM(u)&&l.porteCD>0||r(u);if(!s(n))return n;vm(n)?l.mursDus.length<o3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of f0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=RB(n,t);return YM(r8(e,a,c),i)}function s3(e){switch(e){case"flottant":case"retour":return GB(e==="retour");case"porte":case"serie":return YB(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=HB(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return Bd("simple");case"gigogne":return Bd("gigogne");case"muette":return Bd("muette");case"carree":return Rd("simple");case"carreeGigogne":return Rd("gigogne");case"carreeMuette":return Rd("muette")}}function tR(e){const{tn:t}=l;if(!t)return;pi("afflux");const n=26,o=n+Be()*(l.height-2*n),r=Y6(o,e*Qn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Be()<.5?-1:1)*Qn(.42,.84),c=Math.atan2(i,s)+a,u=Qn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function _2(e){return e.trem!==void 0}function qb(e,t=br){const n=_2(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function s8(e,t=br){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Fd(e,t=da,n=br){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(it.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function i8(e,t=br,n=da){for(const o of qb(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const nR=Math.max(br.terniT,sr.terniT);function oR(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<nR&&t.terni++}const rR=[1,1.5,2];let rp=1;function Ioe(){return rp}function Ooe(e){rR.includes(e)&&(rp=e)}function a8(e){return e*rp}function sR(e){return e/Math.sqrt(rp)}let c8=at.echos;function iR(){return c8}function Uoe(e){c8=e}const aR={onde:!0,traine:!0,tour:!0,surLeVol:!0,desLaMontee:!0};let I2={...aR};function l8(){return I2}function Qoe(e){I2={...I2,...e}}function jt(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const u8=4,Tc=512,Wn=96,f8=1.5,i3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],cR=7,lR=9.4,d8=.9,h8=1.6,a3=Math.PI*2,sp=kT;function uR(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function fR(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const dR=1+sp.irregulier*(d8+h8),c3=new Map;function hR(e){let t=c3.get(e);if(t)return t;t=new Float32Array(Tc*Wn);const n=i3.map(([s,i],a)=>({m:s,a:i,p:jt(7,e,a,0)*a3,w:(jt(7,e,a,1)-.5)*lR})),o=i3.reduce((s,[,i])=>s+i,0),r=Array.from({length:cR},(s,i)=>({th:jt(7,e,10+i,0)*a3,l:.12+jt(7,e,10+i,1)*.25,u0:jt(7,e,10+i,2),ul:.25+jt(7,e,10+i,3)*.4}));for(let s=0;s<Tc;s++){const i=fR(s/Tc*4);for(let a=0;a<Wn;a++){const c=a/(Wn-1)*f8;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*Wn+a]=1+sp.irregulier*(d8*u/o+h8*f)}}return c3.set(e,t),t}function pR(e,t,n,o){const r=hR(e),s=uR(t,n)/4*Tc,i=Math.min(Wn-1.001,Math.max(0,o/f8*(Wn-1))),a=Math.floor(s)%Tc,c=(a+1)%Tc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*Wn+u]+(r[c*Wn+u]-r[a*Wn+u])*f,p=r[a*Wn+u+1]+(r[c*Wn+u+1]-r[a*Wn+u+1])*f;return h+(p-h)*d}function mR(e,t,n,o){return Math.min(1,p8(e,t,n,o))**(1/sp.lent)}function p8(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(pR(o,e,t,r/n)*n)}function gR(e,t){return Math.min(1,Math.max(0,e)/(dR*t))**(1/sp.lent)}const yR=32,d0=4,Ve=Math.round(at.de/j),bR=Math.round(at.fin/j)-Ve,Rs=(()=>{const e=at.accelere,t=Math.max(j,e.fin-Ve*j),n=bR*j,o=Math.LN2/e.doublement,r=Math.max(0,(n-t)/(Math.expm1(o*t)/o-t)),s=a=>(a+r*(Math.expm1(o*a)/o-a))/n,i=[0];for(let a=1;;a++){const c=s(a*j);if(i.push(Math.min(1,c)),c>=1)break}return Float64Array.from(i)})();function m8(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Rs.length-1;for(;o-n>1;){const i=n+o>>1;Rs[i]<=t?n=i:o=i}const r=Rs[n],s=Rs[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function xR(e){const t=e-Ve;if(t<=0)return 0;const n=Rs.length-1;if(t>=n)return 1;const o=Math.floor(t);return Rs[o]+(Rs[o+1]-Rs[o])*(t-o)}function g8(e){return Ve+Math.round(m8(e))}function vR(e){return Ve+Math.floor(m8(e)-1e-6)}function Or(){return g8(1)}const y8=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function b8(e){return at.pas*e/375}function x8(e,t,n,o,r){const s=e>0&&e<n?(jt(d0,e,t,0)-.5)*at.bouge*r:0,i=t>0&&t<o?(jt(d0,e,t,1)-.5)*at.bouge*r:0;return[e*r+s,t*r+i]}function MR(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Jl=new Map;function _b(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Jl.get(o);if(r!==void 0)return r;let s=MR(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,p8(u-n.x,f-n.y,s,u8))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return Jl.size>=4&&Jl.delete(Jl.keys().next().value),Jl.set(o,s),s}function l3(e,t,n){const o=at.proche*e+(1-at.proche)*jt(d0,t,n,2);return g8(o)}function u3(e,t,n,o,r,s,i){const a=e.ny,c=Math.min(t,n+r),u=Math.min(a,o+r),f=n*(a+1)+o,d=c*(a+1)+o,h=(e.sx[f]+e.sx[d]+e.sx[d+u-o]+e.sx[f+u-o])/4,p=(e.sy[f]+e.sy[d]+e.sy[d+u-o]+e.sy[f+u-o])/4;return mR(h-s.x,p-s.y,i,u8)}function*v8(e,t,n,o,r,s=1/0){const i=e.ny,a=at.bloc;for(let c=0;c<t;c+=a){c&&c/a%s===0&&(yield);for(let u=0;u<i;u+=a){const f=u3(e,t,c,u,a,n,o);if(f>=at.morceaux){const d=l3(f,c,u);for(let h=c;h<Math.min(t,c+a);h++)for(let p=u;p<Math.min(i,u+a);p++)r(h,p,d,h===c&&p===u?a:0);continue}for(let d=c;d<Math.min(t,c+a);d++)for(let h=u;h<Math.min(i,u+a);h++)r(d,h,l3(u3(e,t,d,h,1,n,o),d,h),1)}}}function wR(e){for(;;){const t=e.next();if(t.done)return t.value}}const Wl=new Map,AR=4;function kR(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Wl.get(o);if(r)return r;const s=b8(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=_b(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=x8(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);wR(v8({ny:a,sx:u,sy:f},i,n,c,(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Wl.size>=AR&&Wl.delete(Wl.keys().next().value),Wl.set(o,h),h}function CR(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function LR(e,t,n,o,r,s=!1){const i=kR(n,o,r),a=CR(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*ER(e,t,n,o,r,s=2e3){const i=b8(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let L=0;L<=a;L++){L&&L%h===0&&(yield);for(let T=0;T<=c;T++){const[S,P]=x8(L,T,a,c,i);f[L*(c+1)+T]=S,d[L*(c+1)+T]=P}}const p=Ve,m=Or()-p,g=_b(e,t,n),y=new Int32Array(u),v=new Uint8Array(u);yield*v8({ny:c,sx:f,sy:d},a,n,g,(L,T,S,P)=>{y[L*c+T]=S,v[L*c+T]=P},Math.max(1,Math.floor(s/(at.bloc*c))));const M=new Uint8Array(u),b=Math.min(1,r);let w=p;for(let L=0;L<u;L++){L&&L%s===0&&(yield);const T=Math.floor(L/c),S=L-T*c,P=T*(c+1)+S,R=(T+1)*(c+1)+S,B=(f[P]+f[R]+f[R+1]+f[P+1])/4;(d[P]+d[R]+d[R+1]+d[P+1])/4;const $=y[L];if(v[L]){const _=v[L]===1?b*at.envolFin:b;M[L]=jt(d0,T,S,3)<_?1:0}S===c-1&&Math.abs(B-e/2)<yR+i&&(w=Math.max(w,$))}const A=new Int32Array(m+2);for(let L=0;L<u;L++)A[y[L]-p+1]++;for(let L=1;L<A.length;L++)A[L]+=A[L-1];const C=A.slice(0,m+1),E=new Uint32Array(u);for(let L=0;L<u;L++)E[C[y[L]-p]++]=L;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:v,ordre:E,debut:A,basFini:w}}function M8(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function SR(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function PR(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ve+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function TR(e,t){const n=Math.floor(t/e.ny);return Math.floor(jt(d0,n,t-n*e.ny,4)*4294967296)}function DR(e){if(e<Ve)return 0;const t=Math.max(at.lisere.min/j,at.lisere.part*(Or()-Ve));return y8((e-Ve)/t)}function O2(e){return e<Ve?0:y8((e-Ve)/(at.zephyr/j))}function BR(e,t){return t>=e.basFini}function RR(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;M8(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Ru=(e,t,n)=>Math.max(t,Math.min(n,e)),wm=(e,t,n)=>e+(t-e)*n,Ib=e=>{const t=Ru(e,0,1);return t*t*(3-2*t)},rs=Math.round(ne.montee/j),w8=Math.round((ne.montee+ne.effondrement)/j);function FR(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}function $R(e){const t=Math.log(1+e*(Math.exp(ne.accel)-1))/ne.accel,n=1-ne.douceur,o=t*(1-ne.douceur/2);return o<=n?o:n+(1-n)*(1-Math.sqrt(Math.max(0,1-2*(o-n)/(1-n))))}const h0=ne.effondrement+ne.entree;function qR(){const e=ne.seuil,t=ne.ecranRef,n=hf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(e.r*n/ne.rMontee)/Math.log(n/ne.rMontee),r=ne.montee+h0,s=Math.min(ne.montee+$R(o)*h0,r-e.duree/2-e.marge),i=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/j);return{a:s-e.duree/2,milieu:s,duree:e.duree,horloge:e.duree+i*j,ajout:i}}const Mt=qR(),ss=Math.round((ne.montee+h0)/j)+Mt.ajout;function gt(e){const t=e*j;if(t<=Mt.a)return e;const n=t-Mt.a;if(n>=Mt.horloge)return e-Mt.ajout;const o=Mt.duree/Mt.horloge,r=Math.PI*n/Mt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Mt.a+Mt.duree*i/Math.PI)/j}const Va={milieu:Mt.milieu,b:Mt.a+Mt.duree};function _R(e){const t=gt(e)*j-Mt.a;return t>0&&t<Mt.duree?Math.sin(Math.PI*t/Mt.duree)**2:0}const Fa=Math.round((Mt.a+Mt.horloge/2)/j);function A8(e){const t=gt(e)*j;return 1-Ib((t-(Mt.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const IR=Math.round(at.de/j);function k8(e){return Ib((gt(e)*j-ne.montee)/h0)}function OR(e){const t=gt(e)*j;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function xr(e){const t=gt(e)*j;return{montee:Ru(t/ne.montee,0,1),effondrement:Ru((t-ne.montee)/ne.effondrement,0,1),entree:Ru((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function hf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function UR(e,t,n){const o=xr(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=hf(t,n);let a=e>0?wm(2*r,s,o**1.3):0;const c=Ru((gt(e)*j-ne.montee)/h0,0,1);c>0&&(a=s*Math.pow(i/s,FR(c)));const u=Ib(c);return{x:wm(t.x+t.w*ne.x,n.x,u),y:wm(t.y+t.h*ne.y,n.y,u),r:a}}const U2=Ie.cadre,QR=(e,t,n)=>Math.max(t,Math.min(n,e)),td=(e,t,n)=>e+(t-e)*n,Dc=Ve,C8=ss-Math.round(U2.avance/j),L8=ss-1,NR=1.5;function jR(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=QR(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:td(d,p,y/g),y0:td(h,m,y/g),x1:td(d,p,(y+1)/g),y1:td(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,v=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(v),y1:h+a*Math.sin(v),arc:{cx:d,cy:h,r:a,a0:y,a1:v}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function GR(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function zR(e,t,n,o){return e.map((r,s)=>{const i=GR(r);return{...r,tb:Math.min(L8,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:jt(5,s,0,1)<Math.min(1,U2.envol*a8(U2.densite))}})}function VR(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(L8,Math.max(i.tb,n))}})}function JR(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const yi=(e,t,n)=>Math.max(t,Math.min(n,e)),WR=(e,t,n)=>e+(t-e)*n,zt=e=>{const t=yi(e,0,1);return t*t*(3-2*t)};function HR(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const YR=HR(.2,.7,.3,1),Vs=ye.monts,Dn=ye.zephyr,Q2=Vs.traversee+Vs.descente,Ob=[0,1,2,3].map(e=>Vs.debut+e*Vs.ecart),N2=Dn.naissanceDebut,j2=N2+Dn.naissanceDuree,G2=j2+Dn.voyage,E8=G2+Dn.deroule,Bl=E8+Dn.plane,XR=ye.ciel.debut+ye.ciel.duree,Zo=Math.max(Ob[3]+Q2+Vs.sechage,ye.bandeau.debut+ye.bandeau.echelon+ye.bandeau.fondu,ye.cadre.debut+ye.cadre.fondu,Bl+.3,XR+ye.page.lavage+ye.page.retardVrai),KR=yi(ye.reserve.extinction,Bl,Zo-.3),S8={main:Bl},ZR=Math.round(Zo*60);function Eh(e,t){const n=ye.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=yi((e-n.debut)/n.duree,0,1),a=.7*i+.3*zt(i);return{y:r+(s-r)*a,e:a}}function eF(e,t){const n=ye.ciel;let o=n.debut,r=n.debut+n.duree;if(Eh(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;Eh(i,t).y<e?o=i:r=i}return r}function Ub(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Sh=Math.PI*2,tF=Sh*Ub(5,1,2,3),nF=Sh*Ub(5,4,5,6);function oF(e,t){return ye.ciel.ondulation*t*(1/3*Math.sin(Sh*e/(60*t)+tF)+2/3*Math.sin(Sh*e/(220*t)+nF))}function P8(e){return zt((e-ye.ciel.debut)/ye.ciel.duree)}function T8(e){return 1-P8(e)}function rF(e,t,n,o,r){const s=Ob[e];if(t<s)return null;const i=(t-s-Q2)/Vs.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=yi((t-s)/Q2,0,1),u=a*Vs.traversee/Vs.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:zt(i),seche:!0}}function sF(e,t){return yi((t-Ob[e])/.5,0,1)}function iF(e,t,n,o){const r=eF(t,n)+(o?ye.page.retardVrai:0);return yi((e-r)/ye.page.lavage,0,1)}function z2(e){return 1-zt((e-.15)/.4)}const aF=10.5;function cF(e){if(e>=Zo)return null;const t=KR,n=1-zt((e-t)/(.6*(Zo-t))),o=1-zt((e-(t+.3*(Zo-t)))/(.7*(Zo-t))),r=ye.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function lF(e,t,n,o,r=1){if(e<N2)return null;const s=Dn.naissanceRayon/aF,i=cF(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(Dn.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),v=Math.hypot(g,y)||1;return[g/v,y/v]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<j2){const p=zt((e-N2)/Dn.naissanceDuree),m=s*p;if(m<=.001)return null;const g=zt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:Dn.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<G2){const p=zt((e-j2)/Dn.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:WR(s,1,p),peur:Dn.peur*(1-p),regard:f(g,y)}}if(e<E8){const p=(e-G2)/Dn.deroule,m=zt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-Dn.souffle*r*Math.sin(Math.PI*yi(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<Bl?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function uF(e,t,n){const o=zt((e-.6)/.4);if(o<=0)return null;const r=1-zt((e-(Zo-.3))/.3),s=ye.reserve,i=e<Bl?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=Zo?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function fF(e,t,n,o=!1){const r=ye.bandeau;return o?n>=r.debut?1:0:YR((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function D8(e,t=!1){const n=ye.cadre;return t?e>=n.debut?1:0:zt((e-n.debut)/n.fondu)}function dF(e){return yi((e-Bl)/ye.stick,0,1)}function hF(e){return e<ye.rampe?0:zt((e-ye.rampe)/(Zo-ye.rampe))}function pF(e){return 1-zt((e-(Zo-ye.pluie))/ye.pluie)}function bi(e=l){return e.gcPhase!=="none"}function Ni(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function mF(e=l){return e.gcPhase==="montee"&&e.gcT>=IR||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function hr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function is(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*j:0}function V2(e=l){return e.gcPhase==="retour"&&is(e)>=S8.main}const Am=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function p0(e){const t=xr(e),n=Fe.zephyr,o=Math.max(Am((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,Am(t.effondrement/n.peurEn));return o+(n.peurTube-o)*Am((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function gF(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return hF(is(e));case"effondrement":return 1-xr(e.gcT).effondrement;default:return 0}}function si(e=l){return e.gcPhase==="retour"?P8(is(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-k8(e.gcT)}function yF(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Dc+Ie.relais;case"retour":return D8(is(e),t)<1;default:return!0}}function Hc(e,t=l){return Ni(t)||bi(t)&&t.gcPremier.coupe[e]}function bF(e,t=l){const n=t.gcPremier.depart[e];if(!bi(t)||n<0)return null;const o=(t.gcT-n)*j/Ie.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Yc(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(_e.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function ip(){return Math.min(l.width,l.height)}function Gt(){return ip()*tn.coeur/pb}function xF(){return ip()*.174}function Qb(){return ip()*tn.portee/pb}function f3(){return ip()*tn.rupture/pb}function vF(){return l.currentSpeed*(tn.vit/2.4)}function Xc(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=Q((e-t.x)/xF(),0,1);return n+(1-n)*o}function Vr(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function MF(e,t,n){v6(e,t,n)}function B8(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function J2(e,t){const n=e.w??me,o=uf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(B8(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Jr(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function d3(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??me)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Xc(e.x),y=(u-(e.pvy??u))/m;const v=7;g=Math.max(-v,Math.min(v,g)),y=Math.max(-v,Math.min(v,y));const M=1+Math.random()*.35,b={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(b.tnS=e.tnS),Jr(b)}function wF(e,t){const n=e.x+(e.w??me)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(d3(e,n,(i+a)/2,e.w??me,a-i,1)),u-c>3&&t.push(d3(e,n,(c+u)/2,e.w??me,u-c,-1))}function ap(){const{braise:e}=l;e&&(sr.tremble>0?e.trem=0:R8())}function R8(){const{braise:e}=l;if(!e)return;const t=sr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(Jr({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(Jr({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}i8(e,t,fa),l.braise=null}function AF(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Jr({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function $a(){const{relic:e}=l;e&&(br.tremble>0?e.trem=0:F8())}function F8(){const{relic:e}=l;if(!e)return;const t=br,n=e.s*.6-H1/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(Jr({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(Jr({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}i8(e),l.relic=null}function kF(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!kb(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,$a(),ap())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/Pd),s=e+Gt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=tn.fond*r*l.slowMul;l.birdX=Math.min(e-Se,l.birdX+a/u*f),l.birdY=Q(l.birdY+c/u*f,en+Se,t-en-Se);const d=Math.min(1,l.tnWarn/Pd);l.tnScroll=1-(1-wM)*(1-(1-d)*(1-d)),l.tnWarn>=Pd&&(l.tn={x:e+Gt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=vF()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=Q(o,-.5,tn.chase)*l.slowMul,n.y=Q(n.y,Gt(),t-Gt()),n.ring+=.05*l.slowMul,n.x<-Gt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/tT)),l.tnScroll=1-(1-wM)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",cf(l,"tn"))}function CF(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Qb()),c=Math.max(0,tn.force-tn.fond),u=(tn.fond+c*Math.pow(a,tn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=Q(l.birdX,Se,n-Se),l.birdY=Q(l.birdY,en+Se,o-en-Se),i<Gt()?l.invulnTimer>0||Q6.actif?(l.birdX=Q(l.birdX-r/i*(Gt()+6),Se,n-Se),l.birdY=Q(l.birdY-s/i*(Gt()+6),en+Se,o-en-Se),!1):(e(),!0):!1}function h3(e,t,n){v6(e,t,n)}function LF(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||hr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Xi(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||hr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of uf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],v=p[3]-a[1];let M,b,w,A;f>.001?(M=m,b=-1):f<-.001?(M=g,b=1):m<g?(M=m,b=-1):(M=g,b=1),h>.001?(w=y,A=-1):h<-.001?(w=v,A=1):y<v?(w=y,A=-1):(w=v,A=1),M<=w?(h3(n,b*M,0),o?((n.vx0??0)*b<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&n8(n)):(n.vx0=0,n.plaqX=b,n.plaqY=0,n.plaqT=3)):(h3(n,0,A*w),o?(n.vy0??0)*A<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=A,n.plaqT=3)),a=Xi(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function EF(){const{tn:e}=l;if(!e)return;const t=Qb()*1.1,n=Gt(),o=[];for(const r of l.obs){if(r.dead||Vr(r))continue;const s=e.x-Lb(r),i=e.y-Eb(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){p3(r)&&(J2(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*tn.frag*.06*l.slowMul,(a<f3()||r.fat>=1||p3(r))&&(J2(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){AF(r,o),r.dead=!0;continue}}}else MF(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<f3()){wF(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function p3(e){const t=e.w??me;return e.x+t>l.width||e.x<l.birdX+MM.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=MM.pas)}function SF(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(tR(Gt()),l.tnAffluxT=eT):l.tnAffluxT=0}const nd=()=>{},xi={onDeath:nd,onLaunch:nd,onRelicCaptured:nd,onStake:nd};function $8(e){Object.assign(xi,e)}const q8={relics:!1};function Fu(e){return`Niveau ${e}`}const _8=[1,1.5,2,2.5,3];function m0(e){return _8[e-1]??1}function Kc(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const PF=120,I8=PF+350,TF=600,DF=1e3,BF=I8+TF+DF,od=new WeakMap;function RF(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function FF(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&od.set(e,(od.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=Fu(t),o.append(r),o.setAttribute("aria-label",n?`${Fu(t)} réussi`:Fu(t)),!(e instanceof HTMLElement))return;const s=e,i=od.get(s)??0,a=()=>od.get(s)===i&&s.isConnected;RF(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},I8)})}function $F(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function as(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function qa(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=H.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&FF(o,H.active?H.level:null,t)}let W2=-1,Ph=-1,g0=-1,H2=null,gc=Zn;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let eo=null;const pa=()=>D("taw")?.querySelector(".g-head h2")??null;function ar(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){te(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function qF(){W2=-1,Ph=-1,g0=-1,H2=null,gc=Zn,jb()}function cp(){const e=Math.floor(l.score);e!==W2&&(W2=e,ar("tawScore",e));const t=Math.floor(l.souffle);t!==Ph&&(Ph=t,ar("tawSouffle",t));const n=l.avale.rougit>0;n!==H2&&(H2=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==g0&&(g0=o,Wr())}function Wr(){const e=Math.max(0,l.lives);e>Zn&&(gc=Cb),as("tawLives",e,gc,gc-Zn),Nb(),gc>Zn&&e<=Zn&&UF()}function Nb(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function O8(){const e=pa();if(!e)return[];if(eo===null){eo=e.textContent??"",e.setAttribute("aria-label",eo),te(e);for(const t of eo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Y2(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Nb();return;case"lettre":{Le.lettres.add(e.rang),O8()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&ar(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,pa()?.classList.add("parti");return}}function U8(){return[...eo??pa()?.textContent??""].length}function _F(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function IF(){return Le.coeurs}function pf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function mf(e){if(e.sorte==="lettre"){const t=pa();if(!t||e.rang<0)return null;if(eo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function OF(e,t=!0){if(!Le.coeurs.delete(e)||(g0=Math.max(0,l.lives),Wr(),!t))return;const n=pf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function m3(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function Q8(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function jb(){if(!Q8())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Nb(),eo!==null){const n=pa();n&&(n.textContent=eo,n.removeAttribute("aria-label")),eo=null}for(const n of t){const o=D(n);o&&ar(n,o.textContent??"")}for(const n of Le.cases)m3(D(n));Le.cases.clear(),Le.nom&&m3(pa()),Le.nom=!1}const km=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let Cm=!1;function N8(e){if(e===null){if(!Cm)return;Cm=!1;for(const s of km)D(s)?.style.removeProperty("opacity");const r=pa();r&&eo!==null&&!Q8()&&(r.textContent=eo,r.removeAttribute("aria-label"),eo=null);return}Cm=!0;const t=O8(),n=t.length+km.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),km.forEach((r,s)=>o(D(r),t.length+s))}function UF(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{gc=Zn,Wr()},{once:!0}))}function QF(){g0=Math.max(0,l.lives),Wr();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>Zn?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function uu(e){Ph=e,ar("tawSouffle",e)}function NF(){const e=D("tawSouffle");e&&(ua(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function gf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&ua(t,"bump"))}function j8(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||Ni(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!Hc("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!Hc("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const jF=60;function GF(){const e=df(),t=JC(il(O.heure,{trou:0,defi:O.etats.defi},0,e),e);return{jour:Ag(t,WC),gris:Ag(t,lQ),nuit:t.nuit,teinte:HC(t.nuit)}}let y0=1;function vi(){return y0}function Gb(e,t=1){const n=e.canvas;y0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-y0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let g3=-1;function zF(e=document.documentElement){const t=GF(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*jF),r=t.nuit>0;if(o===g3&&r===e.classList.contains("nuit"))return;if(g3=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);y0=1;return}const s=il(O.heure,{trou:0,defi:O.etats.defi},0,df()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),y0=Number((t.teinte*100).toFixed(1))/100}const Th=new Map;function zb(e,t=vi()){const n=Math.min(1,jA.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=Th.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,Th.set(o,r)),r}function lp(e,t=vi()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function un(e,t=vi()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=Th.get(n);return o||(o=`#${lp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,Th.set(n,o)),o}function Vb(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!Hc("bleue")}function Jb(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!Hc("rouge")}function Dh(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function rd(e,t){return e+Math.random()*(t-e)}function VF(e){if(e<0||e>=tt.duree)return 0;if(e<tt.montee)return e/tt.montee;const t=(e-tt.montee)/(tt.duree-tt.montee);return 1-t*t*(3-2*t)}function JF(e){const t=Math.round(rd(tt.vieMin,tt.vieMax)),n=rd(tt.elanMin,tt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:rd(-.15,.15),vie:t,vieMax:t,r:rd(tt.rMin,tt.rMax),cote:e}}function Bc(e){if(e<0)return 0;const t=Math.min(1,e/tt.course);return(1-Math.cos(Math.PI*t))/2}function y3(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=tt.course&&(r=-1,o=0)):o>=0&&(o++,n=VF(o),o>=tt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-tt.tombe)),{presence:n,t:o,pret:t,c:r}}function b3(e,t){if(!(t<0||t>=tt.emission))for(let n=0;n<tt.debit;n++)l.nueeGrains.push(JF(e))}function WF(){const e=Dl(),t=y3({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Vb()||Dh(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=y3({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Jb()||Dh(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,b3("bleue",l.nueeBleueT),b3("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=tt.frein,s.vy=Math.max(-.35,Math.min(tt.erranceMax,s.vy+(Math.random()-.5)*tt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const x3=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],HF={bleue:x3(oi),rouge:x3(Pl)};function Ri(e,t=1){const[n,o,r]=lp(HF[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const X2=ze.coudeTrait,Hl=X2*.9;function Lm(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function v3(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(ma(e,t+(n-t)*i/s,o));return r}function YF(e,t,n){const o=Wb(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(Lm(e,v3(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Ri(t.cote),X2),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));Lm(e,v3(t,t.sBas,i,o),Ri(t.cote),X2)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=yc(t,i,n),u=yc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?ma(t,t.sBas,o):[a.x,a.y],h=u?ma(t,t.sHaut,o):[f.x,f.y];let p=Ri(t.cote),m=Hl;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Ri(t.cote,1-.75*Math.min(1,g)),m=Hl+(.5-Hl)*Math.min(1,g)}else{const g=H8(t,i,n);g>0&&(p=Ri(t.cote,1-.5*g),m=Hl+(.6-Hl)*g)}Lm(e,[d,h],p,m)}}function XF(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)YF(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Ri(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Ri(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function et(e,t){return e+Math.random()*(t-e)}const He={w:ze.ref,bord:0,r:ze.coudeR,cote:ze.coudeCote,rb:ze.coinBas,bas:ze.basLong};function KF(e){Object.assign(He,e)}function yf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function G8(e=He){const t=yf(e);return t.total>0?t.droit/t.total:1}function ZF(e=He){const t=yf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function e$(e,t=He){const n=yf(t),o=n.droit+n.arc+n.cote*ze.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Ki(e,t,n=He){const o=yf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function t$(e,t){return Ki(e,Bc(t)).x/He.w}function n$(e,t){return Ki(e,Bc(t)).y}function up(e){l.filetGrains.length<ze.max&&l.filetGrains.push(e)}function o$(e,t){const n=t$(e,t),o=n$(e,t),r=e==="bleue"?1:-1;for(let s=0;s<ze.traineeDebit;s++){const i=Math.round(et(22,46));up({cote:e,u:n,y:o+et(-1,1),vx:r*et(0,.35),vy:et(-.25,.45),vie:i,vieMax:i,r:et(.6,1.5)})}}function r$(e){const t=Ki(e,1),n=t.x/He.w,o=e==="bleue"?1:-1;for(let r=0;r<ze.bris;r++){const s=Math.round(et(20,40));up({cote:e,u:n,y:t.y,vx:o*et(.2,1.4),vy:et(-.8,1.4),vie:s,vieMax:s,r:et(.8,1.8)})}}function s$(e){if(a$(e),Math.random()>ze.fumee)return;const t=Math.round(et(50,95)),n=et(.01,.49);up({cote:e,u:e==="bleue"?n:1-n,y:et(-1,1),vx:et(-.12,.12),vy:et(-.22,.22),vie:t,vieMax:t,r:et(.6,1.7)})}function i$(e,t){const n=He.bord+t;return{u:(e==="bleue"?n:He.w-n)/He.w,y:He.r+Math.random()*He.cote}}function a$(e){if(He.cote<=0||Math.random()>ze.fumeeCote)return;const t=Math.random()<.5,n=i$(e,t?-et(1,3):et(1,4)),o=Math.round(et(50,95)),r=e==="bleue"?1:-1;up({cote:e,u:n.u,y:n.y,vx:r*(t?-et(.02,.1):et(.05,.3)),vy:et(-.15,.15),vie:o,vieMax:o,r:et(.6,1.7),pale:t?1:ze.dedans})}function c$(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Bc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-ze.coudeTombe),r.a===0&&(r.e=0))}function l$(e){if(l.injecting)return null;const t=bF(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function u$(){const e=oe();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(c$(n,o,r,l$(n)),e)continue;o>0&&o$(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&r$(n),r&&o<0&&s$(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/ze.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const M3=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),f$={bleue:M3(oi),rouge:M3(Pl)};function ji(e,t){const[n,o,r]=lp(f$[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let w3=null,z8=0,Pr=null,Bh=!1;function d$(){if(!Pr)return null;const e=Pr.y0-Pr.oy;return{yF:e,r:He.r,haut:e+He.r,bas:e+He.r+He.cote,xG:He.bord-Pr.ox,xD:He.w-He.bord-Pr.ox}}let sd=null;function h$(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;z8=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Pr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return KF({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(ze.basLong,(t/2-m-f)/2))}),d}function p$(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=h$(e,t,n);if(e!==w3&&(w3=e,sd=e.getContext("2d"),Bh=!1),!sd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,Bh=!1),sd.setTransform(r,0,0,r,0,0),{c:sd,w:t,h:n,y0:o}}function A3(e,t,n,o){const r=Ki(t,Bc(n)),s=r.x,i=o+r.y,a=Bc(n),c=Bc(Math.max(0,n-ze.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const v=Ki(t,c+(a-c)*y/u),M=Ki(t,c+(a-c)*(y+1)/u),b=(y+1)/u;e.strokeStyle=ji(t,b<.6?.45*b/.6:.45+(b-.6)/.4*.5),e.beginPath(),e.moveTo(v.x,o+v.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=pr();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,ji(t,1)),h.addColorStop(.45,ji(t,.55)),h.addColorStop(1,ji(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function Rh(e){const t=l.coudes[e];return t.a>0&&t.e>G8()}function m$(){return!Rh("bleue")&&!Rh("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function k3(e,t,n){const o=l.coudes[t],r=G8();if(!Rh(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=ZF(),c=yf(He),u=(c.droit+c.arc+c.cote*ze.fonduDepuis)/c.total,f=(w,A,C)=>{const E=Math.max(2,Math.ceil((A-w)*c.total/C)),L=[];for(let T=0;T<=E;T++){const S=Ki(t,w+(A-w)*T/E);L.push({x:S.x,y:n+S.y})}return L},d=w=>{e.beginPath(),w.forEach((A,C)=>C===0?e.moveTo(A.x,A.y):e.lineTo(A.x,A.y))},[h,p,m]=pr(),g=w=>`rgba(${h},${p},${m},${w.toFixed(3)})`,y=Math.min(i,u),v=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=ze.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=ji(t,s),e.lineWidth=ze.coudeTrait,d(v.concat(M.slice(1))),e.stroke(),i<=u)return;const b=f(u,i,3);e.lineCap="butt";for(let w=0;w+1<b.length;w++){const A=u+(i-u)*(w+.5)/(b.length-1),C=1-e$(A),E=[b[w],b[w+1]];e.strokeStyle=g(o.a*C),e.lineWidth=ze.coudeGomme,d(E),e.stroke(),e.strokeStyle=ji(t,s*C),e.lineWidth=ze.coudeTrait,d(E),e.stroke()}}function C3(e,t){if(!e)return;const n=Rh(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(He.bord+He.r-z8).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function L3(){const e=p$();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");C3(s,"bleue"),C3(i,"rouge");const a=m$()||Ni();if(!(a&&!Bh)&&(t.clearRect(0,0,n,o),Bh=!a,!a)){k3(t,"bleue",r),k3(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*ze.grainAlpha*(c.pale??1);t.fillStyle=ji(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&A3(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&A3(t,"rouge",l.nueeRougeC,r),Pr&&XF(t,Pr.ox,Pr.oy),Gb(t)}}function g$(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function K2(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let v=0;v<n;v++){const[M,b]=e[v],[w,A]=e[v+1],[C,E]=bf(M,b,w,A,s,i),L=Math.hypot(C-s,E-i);L<c&&(c=L,a=v)}const[u,f]=e[a],[d,h]=e[a+1],p=([v,M])=>(v-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let v=1;v<n;v++){const[M,b]=e[v],[w,A]=e[g];(M>w+1e-6||M>w-1e-6&&Math.abs(b-i)<Math.abs(A-i))&&(g=v)}const y=(v,M)=>{const b=[v];let w=M>0?(a+1)%n:a;for(let A=0;A<n;A++){const C=e[w],E=b[b.length-1];if((C[0]!==E[0]||C[1]!==E[1])&&b.push(C),w===g)break;w=(w+M+n)%n}return b};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function fp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Z2(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function b0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function bf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function Em(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),v=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let b=v;b<=M;b++)for(let w=g;w<=y;w++)c[b*i+w].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const y$=[];function V8(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:y$}function $u(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function b$(e,t,n){const o=e/2,r=t/2;let s=t*Nt.hauteur/2,i=s*Nt.rapport;i>e*Nt.largeur/2&&(i=e*Nt.largeur/2,s=i/Nt.rapport);const a=[];for(let p=2;p<=Nt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Nt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function x$(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function v$(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],v=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&v<=0)u.push(h),f.push(M);else if(p<=0){const b=p/(p-v);u.push(h,[h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M,r)}else if(v<=0){const b=p/(p-v);u.push([h[0]+(y[0]-h[0])*b,h[1]+(y[1]-h[1])*b]),f.push(M)}h=y,p=v}return[u,f]}function E3(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const S3=(e,t)=>(e+1048576)*2097152+(t+1048576);function M$(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function w$(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let v=0;v<c;v++){const M=y%2?.5:0;f.push([r+(v+.5+M+(n()-.5)*Nt.desordre)*t,i+(y+.5+(n()-.5)*Nt.desordre)*t])}const d=Nt.portee*t,h=()=>{let y=1/0,v=1/0,M=-1/0,b=-1/0;for(const[L,T]of f)y=Math.min(y,Math.floor(L/d)),v=Math.min(v,Math.floor(T/d)),M=Math.max(M,Math.floor(L/d)),b=Math.max(b,Math.floor(T/d));const w=M-y+1,A=b-v+1,C=Array.from({length:w*A},()=>[]);f.forEach(([L,T],S)=>{C[(Math.floor(T/d)-v)*w+Math.floor(L/d)-y].push(S)});const E=[];return f.map((L,T)=>{let S=[[r,i],[s,i],[s,a],[r,a]],P=[-1,-1,-1,-1];const R=Math.floor(L[0]/d),B=Math.floor(L[1]/d);E.length=0;for(let _=-1;_<=1;_++)for(let F=-1;F<=1;F++){const J=R+_-y,q=B+F-v;if(J<0||q<0||J>=w||q>=A)continue;const Y=C[q*w+J];for(const N of Y){const W=f[N];N!==T&&Math.abs(W[0]-L[0])<=d&&Math.abs(W[1]-L[1])<=d&&E.push(N)}}E.sort((_,F)=>_-F);let $=E3(S,L);for(const _ of E){const F=f[_];if(S.length<3||Math.hypot(F[0]-L[0],F[1]-L[1])<1e-6)continue;const J=F[0]-L[0],q=F[1]-L[1];J*J+q*q>4*$*(1+1e-9)+1e-6||([S,P]=v$(S,P,L,F,_),$=E3(S,L))}return{x:L[0],y:L[1],poly:S,nb:P}})};let p=h();for(let y=0;y<Nt.detente;y++)f=p.map((v,M)=>v.poly.length>=3?M$(v.poly):f[M]),p=h();const m=new Map,g=([y,v])=>{const M=Math.round(y*100),b=Math.round(v*100);for(let A=-1;A<=1;A++)for(let C=-1;C<=1;C++){const E=m.get(S3(M+A,b+C));if(E&&Math.hypot(E[0]-y,E[1]-v)<.01)return E}const w=[y,v];return m.set(S3(M,b),w),w};for(const y of p){const v=[],M=[];for(y.poly.forEach((b,w)=>{const A=g(b);if(v.length&&v[v.length-1]===A){M[M.length-1]=y.nb[w];return}v.push(A),M.push(y.nb[w])});v.length>1&&v[0]===v[v.length-1];)v.pop(),M.pop();y.poly=v,y.nb=M}return p}function A$(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function J8(e,t){return Math.max(Nt.passage*e,2*t+1+2*Nt.ploieMin)}const W8=e=>e/2-1,id=3;function P3(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function k$(e,t,n,o,r,s,i,a=Nt.voronoi){const c=b$(e,t,r),u=o==="voronoi"?w$(c,n*a,r):x$(c,e,t,n),f=u.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=J8(o==="voronoi"?n*a:n,s),h=(z,G)=>{const X=u[z],K=X.nb[G];return K>=0&&!!f[K]&&A$(X,G)>=d},p=(z,G)=>{const X=u[z].nb[G];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((z,G)=>{if(!f[G]||m[G]>=0)return;const X=g.length;let K=0;m[G]=X;for(const fe=[G];fe.length;K++){const ae=fe.pop();u[ae].nb.forEach((be,re)=>{h(ae,re)&&m[be]<0&&(m[be]=X,fe.push(be))})}g.push(K)});const y=g.indexOf(Math.max(...g));let v=-1,M=-1,b=-1,w=1/0,A=[[0,0],[0,0]],C=0;if(u.forEach((z,G)=>{if(!f[G]||m[G]!==y)return;const X=z.poly.length,K=fe=>{const[ae,be]=z.poly[fe],[re,yt]=z.poly[(fe+1)%X];return p(G,fe)&&be-yt>=Math.abs(re-ae)&&be>yt};for(let fe=0;fe<X;fe++){if(!K(fe)||K((fe-1+X)%X))continue;let ae=fe;for(;K((ae+1)%X)&&(ae+1)%X!==fe;)ae=(ae+1)%X;const be=z.poly[fe],re=z.poly[(ae+1)%X],yt=be[1]-re[1],ke=W8(n);if(ke<i+2||yt<2*ke+2||Math.abs(re[0]-be[0])>.6*yt)continue;const fs=Math.min(Math.max(z.y,re[1]+ke+1),be[1]-ke-1),oM=(be[0]+re[0])/2+Math.abs(fs-t/2)*3;if(oM>=w)continue;const rM=iM=>[be[0]+(re[0]-be[0])*(be[1]-iM)/yt,iM],Wf=rM(fs-ke),Hf=rM(fs+ke),sM=Math.max(Wf[0],Hf[0])+ke+1;P(z.poly,sM,Wf[1],Hf[1])&&S(G,fe,ae,Math.min(Wf[0],Hf[0])-.5,fs-ke-id,fs+ke+id)&&(w=oM,v=G,M=fe,b=ae,A=[Wf,Hf],C=sM)}}),v<0)return null;{const z=u[v],G=z.poly.length;if(b!==M){const X=[];for(let ae=0;ae<G;ae++)(M<=b?ae>M&&ae<=b:ae>M||ae<=b)||X.push(ae);const K=X.map(ae=>z.poly[ae]),fe=X.map(ae=>ae===M?-1:z.nb[ae]);M=X.indexOf(M),z.poly=K,z.nb=fe}}const E=new Uint8Array(u.length);E[v]=1;for(const z=[v];z.length;){const G=z.pop();u[G].nb.forEach((K,fe)=>{h(G,fe)&&!E[K]&&(E[K]=1,z.push(K))})}u.forEach((z,G)=>{E[G]||(f[G]=!1)});const L=new Int32Array(u.length).fill(-1),T=[];u.forEach((z,G)=>{f[G]&&(L[G]=T.length,T.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function S(z,G,X,K,fe,ae){for(let be=0;be<u.length;be++){if(!f[be]||m[be]!==y)continue;const re=u[be],yt=re.poly.length;for(let ke=0;ke<yt;ke++)if(!h(be,ke)&&!(be===z&&(G<=X?ke>=G&&ke<=X:ke>=G||ke<=X))&&P3(re.poly[ke],re.poly[(ke+1)%yt],K,fe,ae))return!1}return!0}function P(z,G,X,K){return[X+s,(X+K)/2,K-s].every(fe=>b0(z,G,fe)&&L$(z,G,fe)>=s)}const R=[];u.forEach((z,G)=>{if(!f[G])return;const X=L[G];T[X].nb=z.nb.map((K,fe)=>h(G,fe)?L[K]:(K>=0&&f[K]&&K>G&&R.push({base:[z.poly[fe],z.poly[(fe+1)%z.poly.length]],cases:[X,L[K]]}),-1))});const B=[],$=u[v],_=$.poly[M],F=$.poly[(M+1)%$.poly.length];u.forEach((z,G)=>{f[G]&&z.poly.forEach((X,K)=>{!p(G,K)||G===v&&K===M||B.push({a:X,b:z.poly[(K+1)%z.poly.length],i:L[G],pris:!1})})});const J=(z,G)=>Math.abs(z[0]-G[0])<.01&&Math.abs(z[1]-G[1])<.01,q=[_,F];let Y=F,N=[F[0]-_[0],F[1]-_[1]];for(let z=0;z<=B.length&&!J(Y,_);z++){let G=null,X=1/0;for(const K of B){if(K.pris||!J(K.a,Y))continue;const fe=[K.b[0]-K.a[0],K.b[1]-K.a[1]],ae=Math.atan2(N[0]*fe[1]-N[1]*fe[0],N[0]*fe[0]+N[1]*fe[1]);ae<X&&(X=ae,G=K)}if(!G)return null;G.pris=!0,q.push(G.b),Y=G.b,N=[G.b[0]-G.a[0],G.b[1]-G.a[1]]}if(!J(Y,_))return null;q[q.length-1]=_;for(const z of B)z.pris||R.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:W,bas:ie}=K2(q,A),Ae=[W,ie].map(z=>{const[G,X,K]=z,fe=Math.hypot(X[0]-G[0],X[1]-G[1])<Nt.recolle,[ae,be]=fe?[X,K]:[G,X];return be&&be[0]-ae[0]<-.5*Math.abs(be[1]-ae[1])?null:ae});if(!Ae[0]||!Ae[1]||(A=[Ae[0],Ae[1]],!P($.poly,C,A[0][1],A[1][1])))return null;{const z=Math.min(A[0][0],A[1][0])-.5,G=A[0][1]-id,X=A[1][1]+id;for(let K=1;K<q.length;K++)if(P3(q[K-1],q[K],z,G,X))return null}return{cases:T,cote:n,entree:L[v],contour:E$(q,r),bouche:A,xEntree:C,fixes:R,grille:null,creusage:{suite:Nt.suite,porte:Nt.porte}}}function C$(e,t,n,o,r,s){const i=n,a=W8(n);if(a<r+2)return null;const c=J8(n,o),u=Math.min(t*Ai.hauteur/2,e*Ai.largeur/2),f=Math.max(2,Math.floor(u/i-Ai.coeur)),d=F=>(Ai.coeur+F-1)*i,h=[1,Ai.premier];for(let F=2;F<=f;F++){const J=h[F-1],q=2*Math.PI*(d(F)+i/2)/J,Y=2*d(F)*Math.sin(Math.PI/(2*J));h.push(q>Ai.dedouble*i&&Y>=c?J*2:J)}const p=[0];for(let F=1;F<=f;F++)p.push(p[F-1]+h[F-1]);const m=h[f],g=(F,J)=>{const q=h[F];return p[F]+(J%q+q)%q},y=F=>m/h[F],v=e/2,M=t/2,b=2*Math.PI/m,w=Math.PI-b/2,A=F=>w+(F%m+m)%m*b,C=(F,J)=>{const q=A(J);return[v+F*Math.cos(q),M+F*Math.sin(q)]},E=(F,J)=>[v+F*Math.cos(J),M+F*Math.sin(J)],L=(F,J,q)=>{const Y=Math.max(2,Math.ceil((q-J)*b*F/4)),N=A(J),W=[C(F,J)];for(let ie=1;ie<Y;ie++)W.push(E(F,N+(q-J)*b*ie/Y));return W.push(C(F,q)),W},T=d(f+1),S=Math.asin(a/T),P=E(T,Math.PI-S),R=E(T,Math.PI+S),B=()=>{const F=Math.max(1,Math.ceil((b/2-S)*T/4)),J=A(0),q=A(1),Y=[C(T,0)];for(let N=1;N<F;N++)Y.push(E(T,J+(Math.PI-S-J)*N/F));Y.push(P,R);for(let N=1;N<F;N++)Y.push(E(T,Math.PI+S+(q-Math.PI-S)*N/F));return Y.push(C(T,1)),Y},$=[];{const F=d(1),J=y(1),q=Array.from({length:Ai.premier},(Y,N)=>L(F,N*J,(N+1)*J));$.push({x:v,y:M,poly:q.map(Y=>Y[0]),nb:q.map((Y,N)=>g(1,N)),arcs:q,fin:q.flatMap(Y=>Y.slice(0,-1))})}for(let F=1;F<=f;F++){const J=h[F],q=y(F),Y=d(F),N=d(F+1);for(let W=0;W<J;W++){const ie=W*q,Ae=ie+q,z=[],G=[],X=[];if(F===f){const re=F===f&&W===0?B():L(N,ie,Ae);z.push(re[0]),G.push(-1),X.push(re)}else{const re=h[F+1]/J,yt=y(F+1);for(let ke=0;ke<re;ke++){const fs=L(N,ie+ke*yt,ie+(ke+1)*yt);z.push(fs[0]),G.push(g(F+1,W*re+ke)),X.push(fs)}}z.push(C(N,Ae)),G.push(g(F,W+1)),X.push(null),z.push(C(Y,Ae)),G.push(F===1?0:g(F-1,Math.floor(W*h[F-1]/J))),X.push(L(Y,ie,Ae).reverse()),z.push(C(Y,ie)),G.push(g(F,W-1)),X.push(null);const K=[];z.forEach((re,yt)=>{const ke=X[yt];ke?K.push(...ke.slice(0,-1)):K.push(re)});const fe=A(ie)+q*b/2,[ae,be]=E((Y+N)/2,fe);$.push({x:ae,y:be,poly:z,nb:G,arcs:X,fin:K})}}const _=[];for(let F=0;F<m;F++){const J=$[g(f,F)].arcs?.[0];_.push({base:J,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:_,bouche:[R,P],xEntree:Math.max(R[0],P[0])+a+1,fixes:[],grille:null}}function L$(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=bf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function E$(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function S$(){const e=d$();if(e)return e;const t=l.width,n=l.height,o=ze.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-Ue,xD:t+Ue}}let Fh=0;const eg=(e,t,n)=>e+(t-e)*n,P$=(e,t,n)=>{const o=Q((n-e)/(t-e),0,1);return o*o*(3-2*o)},pt=(e,t)=>e+Math.random()*(t-e),pe=(e,t)=>e.pts[t],Zc=e=>e.cote==="bleue"?-1:1;function T$(e){const t=Q(e,0,1);return Q(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function D$(e){let t=el(e);const n=Xb(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Kb(t,n),o++;return Math.max(1,o)}function Wb(e){if(e.cote==="bleue")return e.bord0+l.dlXG+Ue;const t=l.dlLab,n=l.width+Ue;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function ma(e,t,n){if(t<e.arc){const o=-Math.PI/2+Zc(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function yc(e,t,n){const o=pe(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function B$(e,t){return P$(e.necrose,e.cede,t)}function H8(e,t,n){return t>=Ce.jonction||n>=e.cede?0:B$(e,n)*(1-t/Ce.jonction*.6)}function R$(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Ce.points,c=l.dlFilD,u=Math.round((o<0?Ce.cedeBleue:Ce.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Ce.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=ma(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=Q(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(pt(Ce.boutMin,Ce.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(pe(f,g-1).coupe=0),p=g-1}}return f}function F$(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=D$(e),l.dlRetrait={bleue:!1,rouge:!1},Fh=l.dlS,oe())return;const t=S$();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(R$(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function $$(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function dp(e){l.dlGrains.length<Ce.grains&&l.dlGrains.push(e)}function T3(e,t,n){dp({k:"fibre",cote:e.cote,x:t-Zc(e),y:n,vx:-Zc(e)*pt(15,65)/60,vy:pt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function Y8(e,t,n,o,r){const s=Math.round(pt(30,42));dp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:pt(.6,1.3)})}function tg(e,t,n,o){dp({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(o?-30:-18,o?30:18)/60,vy:(pt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:pt(.45,1)})}function q$(e,t,n,o){const r=Math.round(pt(Ce.poussiereTientMin,Ce.poussiereTientMax)),s=r+36;dp({k:"cendre",cote:e.cote,x:t,y:n,vx:pt(-6,6)/60,vy:(pt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:pt(.5,1.1),tient:r,suit:o})}function ng(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)X8(e,r,s,t);e.cote==="rouge"&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,t));const n=1/(60*Ce.sous),o=pe(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=pe(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Zc(e):-Zc(e);s.px=s.x-a*Ce.fouet*i*n}}function X8(e,t,n,o){if(pe(e,t).chute===1/0){for(let r=t;r<=n;r++)pe(e,r).chute=o;for(let r=t;r<n;r++)pe(e,r).mort=o+pt(Ce.boutVieMin,Ce.boutVieMax);t-1===e.iM&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,o))}}function _$(e,t,n){const o=l.height,r=l.dlS,s=Wb(e),i=t.xPente-Mf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*Q(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=Q((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:eg(xf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:eg(vf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,Q(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,Q(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=pe(e,h).s&&X8(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=pe(e,e.iM).s,ng(e,n))}function I$(e,t){for(let s=0;s<=e.fin;s++)pe(e,s).chute=Math.min(pe(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(pt(3,e.fin-3));pe(e,i).coupe=Math.min(pe(e,i).coupe,t+Math.round(pt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;pe(e,s).mort=t+eg(Ce.defaitMin,Ce.defaitMax,Q(i,0,1))*pt(.85,1)}}function O$(e,t){const n=l.dlS,o=l.dlXG,r=l.width+Ue,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Mf(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[xf,vf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function U$(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Q$(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=Fh-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+Ue;for(let f=3;c&&f<=e.fin;f++){const d=pe(e,f);if(d.x<u&&b0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of O$(t,c))for(let p=3;p<=e.fin;p++){const m=pe(e,p),g=n[p];if(U$([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){pe(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)pe(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=pe(e,f),h=pe(e,f+1);f>=s&&(d.mort=o);const p=f-s<Ce.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,v=d.y+(h.y-d.y)*g;p?q$(e,y+pt(-1.2,1.2),v+pt(-1.2,1.2),a):tg(e,y,v,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=pe(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=pt(10,50)/60;Y8(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function N$(e,t,n){const o=e.pts.length-1,r=Zc(e),s=1/(60*Ce.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Ce.sous;f++){for(let d=0;d<=o;d++){if(yc(e,d,t))continue;const h=pe(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Ce.bombe:-r*Ce.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[w,A,C]=h.ph;g+=Ce.tord*(Math.sin(7.3*u+w)+.7*Math.sin(12.9*u+A)),y+=Ce.tordY*Math.sin(9.1*u+C)}const v=p?Ce.amortiChute:Ce.amorti,M=(h.x-h.px)*v,b=(h.y-h.py)*v;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=b+(Ce.g+y)*i}for(let d=0;d<Ce.iterations;d++){if(a){const h=pe(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=pe(e,h);if(p.coupe<=t)continue;const m=pe(e,h+1),g=c*(1+.9*H8(e,h,t)),y=m.x-p.x,v=m.y-p.y,M=Math.hypot(y,v)||1e-6,b=(M-g)/M*Ce.raideur;h===0&&a?(m.x-=y*b,m.y-=v*b):(p.x+=y*b/2,p.y+=v*b/2,m.x-=y*b/2,m.y-=v*b/2)}for(let h=1;h<=o;h++){const p=pe(e,h);yc(e,h,t)?[p.x,p.y]=ma(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(yc(e,f,t)||pe(e,f-1).coupe<=t||pe(e,f).coupe<=t)continue;const d=pe(e,f-1),h=pe(e,f),p=pe(e,f+1),m=((d.x+p.x)/2-h.x)*Ce.lisse,g=((d.y+p.y)/2-h.y)*Ce.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=pe(e,f);yc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=pe(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function j$(e,t,n){const o=Wb(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*T$(t/Math.max(1,Ce.decolle*l.dlFilD)),e.sHaut>=e.long&&ng(e,t)):n?_$(e,n,t):ng(e,t),e.lache<0)){const[s,i]=ma(e,e.sHaut,o);if(e.sHaut>0&&T3(e,s,i),e.sBas<e.long){const[a,c]=ma(e,e.sBas,o);T3(e,a,c)}}t>=e.cede&&pe(e,0).chute===1/0&&I$(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(N$(e,t,o),e.cote==="rouge"&&n&&Q$(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=pe(e,Math.floor(Math.random()*Ce.jonction));Y8(e,s.x,s.y,pt(-18,18)/60,pt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=pe(e,s);if(t<i.chute||i.coupe<=t)continue;const a=pe(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&tg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)tg(e,c,u,!0)}}function G$(e,t){for(let n=0;n<e.pts.length-1;n++){const o=pe(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function z$(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)j$(r,e,t);l.dlFils=l.dlFils.filter(r=>!G$(r,e));const n=l.dlS-Fh;Fh=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const hp=6,K8=Math.PI/6,D3=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function $d(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function B3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function R3(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function Z8(e,t,n,o,r){const s=B3(e,t,n),i=B3(e,t,o),a=R3(e,t,n),c=R3(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),v=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let b=0;b<=v;b++){const w=b/v,A=1-w;M.push([A*A*s[0]+2*A*w*g[0]+w*w*i[0],A*A*s[1]+2*A*w*g[1]+w*w*i[1]])}return M}function Hb(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const V$=Math.PI/9;function $h(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Hb(e[a-n],e[a],e[a+n]),s>V$))break}return r}function F3(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Hb(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=$d(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min($h(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min($h(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),v=Math.min(t,g,y);for(;f<e.length&&a[f]<m-v;)u.push(e[f++]);for(u.push(...Z8(e,a,m-v,m+v,e[h]));f<e.length&&a[f]<=m+v;)f++});f<e.length;)u.push(e[f++]);return u}function $3(e,t,n=hp){const o=$d(e),r=$d(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,$h(a,c,-1,u),$h(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=$d(a),h=Z8(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,v)=>o[v]<s-f),g=t.filter((y,v)=>r[v]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const q3=()=>!1;function J$(e,t=hp,n=!1,o=K8,r=q3,s=q3){const i=[];for(const a of e){const c=i[i.length-1];(!c||!D3(c,a))&&i.push(a)}if(n){for(;i.length>2&&D3(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,v]=i[(p+1)%i.length],M=Math.hypot(y-m,v-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return F3([d,...h,d],t,o,r,s)}return i.length<3?i:F3(i,t,o,r,s)}const W$=.12,_3=.14;function I3(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function ek(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function H$(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Y$(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=H$(ek(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-_3,Math.min(_3,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*W$}}}const Ue=.75,Uo=e=>{const t=Q(e,0,1);return t*t*(3-2*t)};function ga(){return ee.boule+.75}function X$(e){return Math.max(0,(e-2*ga()-1)/2)}function K$(e,t,n){let o=Math.max(5,Math.floor(t*ee.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*ee.largeur,r*ee.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-ee.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+Ue,xPente:Math.min(u-n,Math.max(n,e*ee.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function O3(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=$u(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-ee.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+Ue,xPente:Math.min(f-n.cote,Math.max(n.cote,e*ee.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const Z$=["rectangle","grille","voronoi","rond"];function eq(e,t=Be){const n=Z$.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*tq(e,t,n,o,r){if(o==="rond"){const i=C$(e,t,n,ga(),Se,r);if(i)return{plan:O3(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=k$(e,t,n,o,r,ga(),Se);if(a)return{plan:O3(e,t,a),forme:a};yield}const s=K$(e,t,n);return{plan:s,forme:g$(s)}}let tk=null;function Noe(e){tk=e}function xf(e,t,n){return n>=e.xBouche?null:nk(e,n,t/2-e.demi,e.milieu-e.g)}function vf(e,t,n){return n>=e.xBouche?null:nk(e,n,t/2+e.demi,e.milieu+e.g)}function Mf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function nk(e,t,n,o){const r=Mf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Rc=e=>1<<e;function Yb(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function U3(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Yb(e,s))e.ouvert[s]&Rc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function ya(e,t){const n=e.cases[t];return[n.x,n.y]}function nq(e,t){return Yb(e,t).filter(([,n])=>e.ouvert[t]&Rc(n)).length}function oq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const L=t()<o?f.length-1:Math.floor(t()*f.length),T=f[L],S=Yb(e,T).filter(([B])=>!u[B]);if(!S.length){f.splice(L,1);continue}const[P,R]=S[Math.floor(t()*S.length)];c[T]=c[T]|Rc(R),c[P]=c[P]|Rc(s[P].nb.indexOf(T)),u[P]=1,f.push(P)}const d=U3({cases:s,ouvert:c},i),h=Array.from({length:a},(L,T)=>T).filter(L=>L!==i&&nq({cases:s,ouvert:c},L)===1).sort((L,T)=>d[T]-d[L]),p=h[Math.floor(h.length*r)]??a-1,m=U3({cases:s,ouvert:c},p),g=Z2(e.contour.map(L=>L.base),e.contour.map(L=>L.rebours)),[y,v,M,b]=$u(g),w={x0:y,y0:v,x1:M,y1:b},A=K2(g,e.bouche);let C=e.cote;s.forEach((L,T)=>{L.poly.forEach((S,P)=>{if(!(c[T]&Rc(P)))return;const R=L.poly[(P+1)%L.poly.length];C=Math.min(C,Math.hypot(R[0]-S[0],R[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:X$(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:w,enroule:A,seauxCases:Em(s.map(L=>$u(L.fin??L.poly)),w,e.cote,0),seauxMurs:Em([],w,e.cote,0),grille:e.grille,joints:[]};return E.murs=aq(E,e.fixes,t),E.joints=rq(E.murs,g),e.grille||(E.contour=iq(e.contour,E.joints),E.enroule=K2(Z2(E.contour.map(L=>L.base),E.contour.map(L=>L.rebours)),e.bouche)),E.seauxMurs=Em(E.murs.map(L=>$u(L.base)),w,e.cote,2*ga()+E.ploie),E}function rq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=bf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function sq(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function ok(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function iq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function aq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=ya(e,e.entree),[d,h]=ya(e,e.sortie),p=[],m=(g,y,v)=>{const[M,b]=v[0],[w,A]=v[v.length-1],E=Math.hypot(M-u,b-f)<=Math.hypot(w-u,A-f)?v:[...v].reverse(),[L,T]=E[0],[S,P]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(L-d,T-h)<=Math.hypot(S-d,P-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((v,M)=>{if(v<=y||r[y]&Rc(M))return;const b=g.poly[M],w=g.poly[(M+1)%g.poly.length],A=g.arcs?.[M]??[b,w];m(y,v,b[0]<w[0]||b[0]===w[0]&&b[1]<=w[1]?[...A]:[...A].reverse())})});for(const{base:g,cases:[y,v]}of t)m(y,v,[...g]);return p}function ba(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,v=(a+u)/2,M=Math.sin(.018*y+.011*v+o*.006),b=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,w=T=>{const S=Math.pow(Math.sin(Math.PI*T),1.3),P=Math.sin(Math.PI*T+o*.03+t*6);return r*n*S*(.8*b+.2*P)},A=[];if(e.length===2){for(let T=0;T<=s;T++){const S=T/s,P=w(S);A.push([i+f*S+p*P,a+d*S+m*P])}return A}const C=[0];for(let T=1;T<e.length;T++){const[S,P]=e[T-1],[R,B]=e[T];C.push(C[T-1]+Math.hypot(R-S,B-P))}const E=C[C.length-1];let L=1;for(let T=0;T<=s;T++){const S=T/s,P=S*E;for(;L<e.length-1&&C[L]<P;)L++;const[R,B]=e[L-1],[$,_]=e[L],F=Math.hypot($-R,_-B)||1,J=T===s?1:(P-C[L-1])/F,q=w(S);A.push([R+($-R)*J-(_-B)/F*q,B+(_-B)*J+($-R)/F*q])}return A}function wf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(Q((e-ee.mouDebut)/(1-ee.mouDebut),0,1),1.2)}function rk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=Q(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const v=Math.hypot(i,a)||1;g=-a/v,y=i/v}return e.x=f+g*t,e.y=d+y*t,[g,y]}function Q3(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=rk(e,t,s,i,a,c);u&&o(u)}}function sk(e){return Math.ceil(fp(e)/4)}function cq(e,t,n,o,r){const s=ga(),i=e.ploie,a=V8(e.seauxMurs,t.x,t.y);for(const c of e.contour)Q3(t,s,ba(c.base,c.graine,n,o,i,sk(c.base)),r);for(const c of a){const u=e.murs[c];Q3(t,s,ba(u.base,u.graine,n,o,i),r)}lq(e,t,s)}function lq(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=bf(h,p,m,g,t.x,t.y),v=Math.hypot(t.x-y[0],t.y-y[1]);if(v<i){i=v,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=b0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function uq(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*ee.elan)*(1-ee.frottement),i.vy=(i.vy+o*ee.elan)*(1-ee.frottement);const a=Math.hypot(i.vx,i.vy);a>ee.vMax&&(i.vx*=ee.vMax/a,i.vy*=ee.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,cq(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+ee.rebond)*d*u,i.vy-=(1+ee.rebond)*d*f)});return i}function Zi(e){return e.cote*.42}function fq(e,t,n){const[o,r]=ya(e,e.sortie);return Math.hypot(t-o,n-r)<Zi(e)}function qh(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>ba(u.base,u.graine,t,n,o,sk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(ok(e,g[0],g[1])||Hb(p[p.length-2],g,m[1])<=K8)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=$3(s[f],s[u]);continue}const[y,v]=$3(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(v,h.rebours)}return s}function ik(e,t,n){return Z2(qh(e,t,n),e.contour.map(o=>o.rebours))}function ak(e,t,n){const o=ee.sortie,r=Zi(e);if(n<o.effaceFin){const[a,c]=ya(e,e.sortie),u=Q((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=Q((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Uo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=Q((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=Q((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=Q((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function pp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return dq(h)}function dq(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function hq(e,t,n){return t+n>=e.xGoulot}function pq(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Uo(Math.min(1,e/ee.paniqueMonte))}return 0}function mq(e){return e.xEntree-ga()+.5}function ck(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=xf(e,t,f+m),y=vf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=Q(s,d+i,Math.max(d+i,h-i));return[u,p]}function Xb(e,t){const n=e/(ee.arriveeMax-ee.freinage/2);return Math.max(.5,t,n)}function Kb(e,t){const n=Math.max(.5,t),o=n*ee.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Af(e){const t=1-l.dlS/el(e);return Q((t-.45)/.5,0,1)}function lk(e,t){return Uo((e-.1-.6*t)/.3)}function gq(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,an=null,$a(),ap()}let an=null;function yq(){const e=l.width,t=l.height;if(an&&(an.W!==e||an.H!==t)&&(an=null),!an){const n=fh("formeDedale"),o=tk??eq(l.dlForme,n),r=fh("dedale");an={W:e,H:t,forme:o,rng:r,essais:tq(e,t,uk(ee.cases),o,r),trace:null}}if(!an.trace){const n=an.essais.next();return n.done&&(an.trace=n.value),!1}return!0}function uk(e){return e[Math.min(l.dlCompte,e.length-1)]}function bq(){const e=yq(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<ee.blanc||!e||!an?.trace)return;const{plan:o,forme:r}=an.trace;l.dlForme=an.forme,l.dlPlan=o,l.dlLab=oq(r,an.rng),an=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=el(o),l.dlXG=-Ue,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(uk(ee.chrono)*60),l.dlChrono=l.dlChronoMax,F$(o)}function el(e){return l.width+Ue-e.xPente+Mf(e)+10}function kf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,$$(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,cf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=OA,l.invulnTimer=90)}function xq(e){(l.dlBoule>0||vq(l.dlS,Xb(el(e),l.currentSpeed))<=ee.mue+ee.roulade||hq(e,l.birdX-l.dlS,Se))&&fk()}function vq(e,t){let n=0;for(;e>0&&n<1e4;)e=Kb(e,t),n++;return n}function fk(){const e=l.dlBoule+1/ee.mue;l.dlBoule=e>1-1e-9?1:e}function Mq(){return Se+(ga()-Se)*l.dlBoule}function wq(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:xf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:vf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function Aq(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*ee.elan)*(1-ee.frottement),c.vy=(c.vy+i*ee.elan)*(1-ee.frottement);const u=Math.hypot(c.vx,c.vy);u>ee.vMax&&(c.vx*=ee.vMax/u,c.vy*=ee.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+ee.rebond)*p*d,c.vy-=(1+ee.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[v,M,b,w]of wq(e,t,n,o,c.x,a)){const A=rk(c,a,v,M,b,w);A&&f(A)}const[h,p]=ck(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function kq(e,t,n,o){const r=l.birdX,s=l.birdY;xq(e);const i=Mq();if(l.dlBoule>0){const a=o>1?1/o:1,c=Aq(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=pp(l.dlRot,c.x-r,c.y-s,ee.boule);return}if(o>.001){const a=js*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=ck(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function Cq(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!kb(l)&&(l.dlTimer--,l.dlTimer<=0&&gq());return}if(l.dlPeurT++,l.dlPhase==="calme"){bq();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){kf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Kb(l.dlS,Xb(el(o),l.currentSpeed));const i=1-l.dlS/el(o);l.dlXG=-Ue+(mq(o)+Ue)*i,kq(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/ee.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){fk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=uq(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,wf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=pp(l.dlRot,u.x-a,u.y-c,ee.boule),fq(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*ee.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=ya(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Uo((s/ee.porte-.05)/.4),s>=ee.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,Pq(r));return}if(l.dlPhase==="teleporte"){Tq(r,s);return}Lq(s)}function Lq(e){const t=Ko;if(e===t.detache&&(Fb()||(l.lives--,l.lives>0&&l.coups++),SB(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Zb(e),e>=t.finPartie&&(l.lives=0,Wr(),kf(!1),xi.onDeath());return}e>=t.detache&&!oe()&&l.porteur?Eq(e):Sq(e)}function Eq(e){const t=Ko,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)V6(n,o,r);if(e<t.accroche){Zb(e);return}const[s,i]=kB(n,o,r);e>t.accroche&&(l.dlRot=pp(l.dlRot,s-l.birdX,i-l.birdY,ee.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+ee.boule*3?0:1,e>=Bs.mue&&(l.dlBoule=Math.max(0,1-(e-Bs.mue)/t.formation)),e>=Bs.mueFin&&(l.lookX=0,l.lookY=-1),e>=Bs.vol&&kf(!0)}function Sq(e){const t=Ko.repli;if(e<t.remonte){Zb(e);return}l.dlEchelle=1,Z1(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&kf(!0)}function Zb(e){e<=ee.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+ee.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function Pq(e){const t=wf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...qh(e,t,n).map((r,s)=>I3(r,e.contour[s].chute)),...e.murs.map(r=>I3(ba(r.base,r.graine,t,n,o,10),r.graine))]}function Tq(e,t){const n=ee.sortie,o=ak(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+Ue+.5}:null;for(const a of l.dlDebris)Y$(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=Zi(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=Q((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=pp(l.dlRot,c-l.birdX,0,ee.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-Q(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&kf(!0)}const mp=-1,dk=-2,N3=new WeakMap;function ii(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function Dq(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const ad=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function Bq(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=bf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Rq(e,t){const n=t[0],o=t[t.length-1],r=Dq(t);for(const a of V8(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(ad(u,n)&&ad(f,o)||ad(u,o)&&ad(f,n))return a}let s=dk,i=.05;return e.contour.forEach((a,c)=>{const u=Bq(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function Fq(e,t){const n=fp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function hk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=ii(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function pk(e,t,n,o){const r=hk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function mk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function gk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function j3(e,t,n){const o=ii(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const $q=.7;function G3(e,t,n){const o=ii(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>$q*Math.abs(i-r)}function Cf(e){const t=N3.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(fp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let v=0;v<d;v++)h[v]=o[f]&1<<v?mp:Rq(e,ii(u,v));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([v,M],b)=>{const[w,A]=p[(b+1)%p.length];m+=v*A-w*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=$u(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,v=u.rebours?p-g:g-p;Math.abs(v)<=Math.abs(y)?y>0&&a.couches.push(d):v>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=pk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:Fq(ii(u,h[1].k),1.5),yc:h[1].y})}),N3.set(e,a),a}function Lf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-ee.effondre):0}function z3(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Af(e)>0;case"jeu":case"porte":return!0;case"effondre":return Lf()===0;default:return!1}}function gp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Uo(Af(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Uo(Lf()/(dn.retombee*60));default:return 0}}function qq(){const e=l.dlLab,t=gp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Cf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||b0(u,f-n,d)||b0(u,f-n,d-h))}}const cd=0,og=1,fu=2,Fc=3,Jo=dn.gouttes*2,_q=169,V3=1.2,Iq=.035;function yk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bk=(()=>{const e=yk(53);return Array.from({length:Jo},()=>({l:4+e()*5,v:e()}))})();function Oq(){return{lab:null,alea:yk(4321),x:new Float32Array(Jo),y:new Float32Array(Jo),al:new Float32Array(Jo),mode:new Uint8Array(Jo).fill(Fc),dir:new Int8Array(Jo),cible:new Float32Array(Jo),ici:new Int16Array(Jo),bord:new Int16Array(Jo)}}function xk(e){return Math.min(Jo,Math.round(dn.gouttes*e.cases.length/_q))}function vk(e,t,n,o){return ba(e.base,e.graine,t,n,o,e.n)}function Mk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=vk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,v=Math.min(g-1,Math.floor(y)),M=h[v][1],b=h[v+1][1];return M+(b-M)*(y-v)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,v]=h[g-1],[M,b]=h[g];if(y<=t==M<=t)continue;const w=v+(b-v)*(t-y)/(M-y);Math.abs(w-n)<m&&(m=Math.abs(w-n),p=w)}return m<1/0?p:mk(h,t)}function wk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(j3(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==mp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return j3(f,p,d)?{i:u,k:p,passe:!0}:null}function Uq(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(G3(e.cases[n],o,g))return null;let y={i:n,k:o},v=0;for(let M=0;M<s;M++){const b=wk(e,t,y.i,y.k,g);if(!b)return null;const w=e.cases[b.i];if(G3(w,b.k,g))return null;b.passe&&v++;const A=t.bords[b.i]?.[b.k];if(A===mp)return{d:v,ligne:ii(w,b.k)};if(A===dk)return null;y=b}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=Qq(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const J3=1.5;function Qq(e,t){const[n,o]=gk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-J3){a=d;continue}a=f===h?u:u+(d-u)*(i-J3-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function W3(e){e.lab=null,e.mode.fill(Fc),e.al.fill(0)}function Nq(e){const t=l.dlLab;if(!t){e.lab&&W3(e);return}e.lab!==t&&(W3(e),e.lab=t);const n=gp(),o=Lf()>0,r=Cf(t),{cases:s}=t,i=xk(t),a=wf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>Mk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+bk[p].v*.8)*dn.chute;if(m===Fc){if(n<=0||o||e.alea()>Iq)continue;const M=Math.floor(e.alea()*s.length),b=r.gauche[M],w=r.droite[M]-b,A=Math.min(3,w/4),C=b+A+e.alea()*(w-2*A),E=hk(s[M],C)[0];if(!E)continue;const L=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(L>=0?h(L,C,E.y):E.y)+2,e.mode[p]=cd,e.al[p]=0;continue}const v=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Fc:cd;continue}if(m===cd){const M=e.x[p];let b=e.y[p]+y;const w=pk(s[v],M,e.y[p],f)?.[1];if(!w)e.mode[p]=fu;else{const A=r.bords[v]?.[w.k];if(A>=0){const C=h(A,M,w.y)-V3;if(b>=C){b=C;const E=Uq(t,r,v,w.k,e.alea);E?(e.mode[p]=og,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=w.k):e.mode[p]=fu}}else b>=w.y&&(A===mp?e.ici[p]=s[v].nb[w.k]:e.mode[p]=fu)}e.y[p]=b,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===og){const M=e.dir[p],b=e.x[p]+M*dn.glisse;let w=v,A=e.bord[p],C=!1;for(let E=0;E<32;E++){const[L,T]=gk(ii(s[w],A));if(M<0?b>=L:b<T)break;const S=wk(t,r,w,A,M);if(!S){C=!0;break}w=S.i,A=S.k}if(e.ici[p]=w,e.bord[p]=A,e.x[p]=b,C)e.mode[p]=fu;else{const E=r.bords[w]?.[A];E>=0&&(e.y[p]=h(E,b,mk(ii(s[w],A),b))-V3);const L=e.cible[p];(M>0?b>=L:b<=L)&&(e.mode[p]=cd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Fc)}}}function jq(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Af(e):1,s:t?l.dlS:0,tau:Lf(),mol:wf(),q:l.dlJeuT,reduit:oe()}}const H3=14;function Gq(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*fp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function zq(e,t){const n=Cf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:lk(t.f,a.rang);d>.001&&i.push(Gq(a.base,d));continue}const c=vk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=H3*(1-Math.exp(-u/H3));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Ak=5;function Vq(e,t,n,o){const r=Cf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:Mk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+dn.respire*.35*Math.sin(n*.021+i*1.7),p=dn.brumeHaut*e.cote*h*(1-o/Ak),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function Jq(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[ik(e,t.mol,t.q)]}const mn=16,Sm=8,Pm=4;let Ar=null;function Wq(e,t){if(!Ar){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Ar={c:n,x:o}}return(Ar.c.width!==e||Ar.c.height!==t)&&(Ar.c.width=e,Ar.c.height=t),Ar.x}function Yl(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function Hq(e,t){const n=l.dlLab,o=l.dlPlan,r=gp();if(!n||!o||r<=.001)return;const s=Cf(n),i=jq(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?ik(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:Jq(n,i))Yl(e,[B],m,g),e.fill();e.globalAlpha=1;const v=c>0?Uo(c/(dn.retombee*60)):0,M=u?1:1+(dn.resserre-1)*(1-r),b=dn.portee*n.cote*(a?M:1)*(1+1.2*v),w=a?.35+.65*r:1-v,A=2/dn.flou,C=Math.ceil((h+2*mn)*A),E=Math.ceil((p+2*mn)*A),L=Wq(C,E);if(!L||!Ar)return;L.setTransform(1,0,0,1,0,0),L.globalCompositeOperation="source-over",L.globalAlpha=1,L.clearRect(0,0,C,E),L.setTransform(A,0,0,A,(mn-f)*A,(mn-d)*A);const T=s.droit||c>0?null:y??n.tour;T&&(L.save(),Yl(L,[T]),L.clip()),L.strokeStyle="#000",L.fillStyle="#000",L.lineCap="butt",L.lineJoin="round";const{couches:S,debout:P}=zq(n,i);for(let B=0;B<Sm;B++){const $=(B+1)*b/Sm;L.globalAlpha=.04+.42*(1-B/Sm),L.lineWidth=$,Yl(L,S,0,$/2),L.stroke()}for(let B=0;B<Pm;B++){const $=(B+1)*b*.5/Pm;L.globalAlpha=(.06+.5*(1-B/Pm))*dn.debout,L.lineWidth=$,Yl(L,P,-$/2,0),L.stroke()}for(let B=0;B<Ak;B++)L.globalAlpha=dn.brume*.24*(a?r:1),Yl(L,Vq(n,i,t.image,B)),L.fill();T&&L.restore();const R=L.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>R.addColorStop($/Math.max(1,t.teintes.length-1),B)),L.globalCompositeOperation="source-in",L.globalAlpha=1,L.fillStyle=R,L.fillRect(f-mn,d-mn,h+2*mn,p+2*mn),e.globalAlpha=w,e.drawImage(Ar.c,0,0,(h+2*mn)*A,(p+2*mn)*A,m+f-mn+i.s,g+d-mn,h+2*mn,p+2*mn),e.globalAlpha=1}function Yq(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Lf()>0?1:gp();if(a<=0)return;const c=xk(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Fc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,v=bk[p].l;e.moveTo(g,y),t.mode[p]===og?e.lineTo(g-t.dir[p]*v*.8,y):t.mode[p]===fu?e.lineTo(g+.5,y):e.lineTo(g,y-v),h=!1}h||(e.strokeStyle=r(dn.encreGouttes*a*d/f),e.stroke())}}const Xq=2026,Kq=7e3,Zq=2200,ld=1500,Y3=10,$c=.4,e_=2,t_=8e6;function n_(e,t,n){return n*$c+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function o_(e,t,n){const o=e*2*t*(1+2*$c),r=Math.min(e_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(t_/o)):r}function*r_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*$c),i=o_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=Da(Xq),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Wt.fond,c.fillRect(0,0,r,s);const d=(M,b,w,A,C)=>{for(const E of[0,-s,s])if(!(E&&(b+E+w<=0||b+E-w>=s)))for(const L of[-r,0,r]){const T=c.createRadialGradient(M+L,b+E,0,M+L,b+E,w);T.addColorStop(0,`rgba(${A},${C})`),T.addColorStop(1,`rgba(${A},0)`),c.fillStyle=T,c.fillRect(M+L-w,b+E-w,2*w,2*w)}},h=M=>n_(M,r,n);for(let M=0;M<6;M++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Wt.nebuleuses[0]:Wt.nebuleuses[1],.12);yield;for(let M=0;M<90;M++){const b=u()*r;d(b,h(b)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Wt.lueurs[0]:Wt.lueurs[1],.07),M%Y3===Y3-1&&(yield)}for(let M=0;M<Kq;M++){const b=u()*r,w=h(b)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Wt.etoiles[0]:Wt.etoiles[1]},${.25+u()*.6})`,c.fillRect(b,w,u()<.94?.8:1.5,u()<.94?.8:1.5),M%ld===ld-1&&(yield)}for(let M=0;M<40;M++){const b=u()*r;d(b,h(b)+f()*n*.04,(.04+u()*.08)*n,Wt.poussiere,.5)}yield;for(let M=0;M<Zq;M++){c.fillStyle=`rgba(${Wt.etoiles[0]},${.2+u()*.55})`;const b=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,b,b),M%ld===ld-1&&(yield)}const p=r*.3,m=n*$c+n*.22,g=n*.07;c.beginPath(),c.arc(p,m,g,0,Math.PI*2),c.fillStyle=Wt.planete,c.fill();const y=c.createRadialGradient(p+g*.5,m-g*.3,g*.2,p+g*.2,m,g*1.3);y.addColorStop(0,`rgba(${Wt.fondRgb.join(",")},0)`),y.addColorStop(1,`rgba(${Wt.fondRgb.join(",")},0.85)`),c.fillStyle=y,c.fill();const v=e.createPattern(a,"repeat");return v?{motif:v,periode:r,marge:n*$c,densite:i}:null}const rg=375,s_=(e,t,n)=>e+(t-e)*n,i_=(e,t)=>(e%t+t)%t,_h=4;function kk(){return{debut:Ve,fin:Or()}}const a_=Array.from({length:_h},kk);function ex(e){return a_[e]??kk()}function c_(e,t){const{debut:n,fin:o}=ex(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function l_(e,t){return t>=ex(e).fin}function Ck(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function u_(e,t,n,o,r){return r.vit[e]*(n.d0+Ck(o,t))/n.s0}function f_(e,t,n){const o=e.cretes[t],r=i_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return s_(o[s],o[s+1],r-s)}function d_(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Rl(e){const t=e.y+e.h*U.horizon,n=e.y+e.h*U.bas,o=U.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-U.boule),zb:o}}function Tm(e,t){const n=(t-e.za)/U.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function h_(e,t){const n=U.longueur,o=Math.floor((e+U.proche)/n-1)+1,r=Math.ceil((e+U.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:u}=t,f=e+U.profondeur,d=f6({avance:e}),h=A2(u,d),p=yh(u,d),m=Math.max(o,Math.min(r,Math.floor(f/n))),g=b=>b*n+n/2-U.entree,y=b=>ir.courbe*(A2(u,g(b))-h),v=b=>ir.courbe*(yh(u,g(b))-p),M=b=>b-o;s[M(m)]=-y(m)*(f-m*n),i[M(m)]=-v(m)*(f-m*n);for(let b=m+1;b<=r+1;b++)s[M(b)]=s[M(b-1)]+y(b-1)*n,i[M(b)]=i[M(b-1)]+v(b-1)*n;for(let b=m-1;b>=o;b--)s[M(b)]=s[M(b+1)]-y(b)*n,i[M(b)]=i[M(b+1)]-v(b)*n}const a=t?t.fin+1:1/0,c=[];for(let u=r;u>=o;u--){if(u*n>a)continue;const f=u*n-e,d=Math.max(U.proche,f),h=Math.min(U.loin,f+n);if(h<=d)continue;const p=Math.pow(Math.max(0,1-(d+h)/2/U.loin),1.2),m=u-o;c.push({k:u,z0:d,z1:h,fondu:p,za:f,xa:s[m],xb:s[m+1],ya:i[m],yb:i[m+1]})}return c}function p_(e,t){const n=f6(e),o=-(A2(e.table,n)/(Math.PI/2)*t.w*ir.glisse),r=yh(e.table,n)/(Math.PI/4)*t.h*ir.leve*ir.glisse,s=$c*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function yp(e){return e.sortie<0?0:Math.min(1,e.sortie*j/xe.blanc)}function Lk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*j:0,r=m6(e)+2.4*o*o;return{x:t.cx+t.f*r*Math.cos(n)/t.zb,y:t.cy-t.f*r*Math.sin(n)/t.zb,r:t.f*U.boule/t.zb}}function m_(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*j):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Je=(e,t)=>`rgba(${e.join(",")},${t})`,X3=4,K3=.03,Xl=3,g_=.012,sg=(e,t)=>(e%t+t)%t,Hr=10.5,tx=1.6,Ek=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],nx=Ek(V),Fi=Ek(_e),y_=nx.map((e,t)=>Math.round(e+(Fi[t]-e)*.42)),b_=nx.map((e,t)=>Math.round(e+(Fi[t]-e)*.21));function Sk(e,t,n,o,r){const s=oe(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Ot.ecrase,1+Ot.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(V);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,Je(y_,.85*Ot.volume)),u.addColorStop(.45,Je(b_,.5*Ot.volume)),u.addColorStop(1,Je(nx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const v=y?ST(r.balle,r.w,j*Ot.flou*y):r.balle,M=Ot.couture.force*(y?.4:1)/(f>1?1.25:1);TT(v,o).forEach((b,w)=>{if(b.length){e.lineWidth=Ot.couture.large*o*[.55,.8,1][w],e.strokeStyle=Je(Fi,M*[.35,.7,1][w]),e.beginPath();for(let A=0;A+3<b.length;A+=4)e.moveTo(b[A],b[A+1]),e.lineTo(b[A+2],b[A+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,Je(U.sombre,0)),u.addColorStop(1,Je(U.sombre,.85*Ot.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,Je(U.lumiere,.55*Ot.verre)),u.addColorStop(1,Je(U.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,Je(Fi,.35*Ot.reflet)),u.addColorStop(1,Je(Fi,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,Je(Fi,.9*Ot.reflet)),u.addColorStop(1,Je(Fi,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=tx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function x_(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=KA(e.roulis),s=u6(e)%1*U.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Ot.cahots*t*Math.sin(Math.PI*i),c=Ot.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function v_(e,t,n){return new DOMMatrix().translateSelf(t.x+sg(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function M_(e,t,n,o=_e){const r=yp(t);if(r<=0)return;const s=e.globalAlpha;e.globalAlpha=s*r,e.fillStyle=o,e.fillRect(n.x,n.y,n.w,n.h),e.globalAlpha=s}function ig(e,t,n,o){const r=Rl(n),{cx:s,cy:i,f:a}=r,c=U.cases,u=U.longueur,f=Math.PI*2/c,d=o?.rogne??n;e.save(),e.beginPath(),e.rect(d.x,d.y,d.w,d.h),e.clip();const h=(b,w,A,C=1)=>s+a*(C*Math.cos(b)+A)/w,p=(b,w,A,C=1)=>i-a*(C*Math.sin(b)+A)/w,m=[];for(const b of h_(t.avance,t)){const{k:w,z0:A,z1:C,fondu:E}=b;if(o&&a/C>o.rayonMax)continue;const[L,T]=Tm(b,A),[S,P]=Tm(b,C),R=Yi(t,w),B=Yi(t,w-1),$=N=>!!R&&R.trous[sg(N,c)]===1,_=N=>!!B&&B.trous[sg(N,c)]===1,F=N=>{const W=N*f+t.tour,ie=W+f;e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(ie,A,L),p(ie,A,T)),e.lineTo(h(ie,C,S),p(ie,C,P)),e.lineTo(h(W,C,S),p(W,C,P)),e.closePath()};for(const N of[0,1]){e.beginPath();for(let W=0;W<c;W++)!$(W)&&(W+w&1)===N&&F(W);e.fillStyle=Je(U.verre,U.voile*(N?1:.55)*E),e.fill()}const J=w*u-t.avance,q=(A+C)/2;if(R?.givre&&J>U.proche&&q<U.givre){const N=Math.min(1,(U.givre-q)/2)*E,W=1/J,ie=1/(J+u),Ae=(b.xb-b.xa)/u,z=(b.yb-b.ya)/u,G=b.xa-Ae*b.za,X=b.ya-z*b.za,K=(re,yt)=>s+a*Ae+a*(Math.cos(re*f+t.tour)+G)*(W+(ie-W)*yt),fe=(re,yt)=>i-a*z-a*(Math.sin(re*f+t.tour)+X)*(W+(ie-W)*yt),{pointes:ae,cristaux:be}=R.givre;e.beginPath();for(let re=0;re+5<ae.length;re+=6)e.moveTo(K(ae[re],ae[re+1]),fe(ae[re],ae[re+1])),e.lineTo(K(ae[re+2],ae[re+3]),fe(ae[re+2],ae[re+3])),e.lineTo(K(ae[re+4],ae[re+5]),fe(ae[re+4],ae[re+5])),e.closePath();e.fillStyle=Je(U.pointe,.18*N),e.fill(),e.lineWidth=.8,e.strokeStyle=Je(U.pointeTrait,.6*N),e.stroke(),e.beginPath();for(let re=0;re+3<be.length;re+=4)e.moveTo(K(be[re],be[re+1]),fe(be[re],be[re+1])),e.lineTo(K(be[re+2],be[re+3]),fe(be[re+2],be[re+3]));if(e.strokeStyle=Je(U.cristal,.85*N),e.stroke(),q>.5){const[re,yt]=Tm(b,q);for(let ke=0;ke<c;ke++)$(ke)&&m.push([w,ke,q,re,yt])}}e.beginPath();for(let N=0;N<c;N++){const W=N*f+t.tour;$(N)&&$(N-1)||(e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(W,C,S),p(W,C,P))),$(N)&&_(N)||(e.moveTo(h(W,A,L),p(W,A,T)),e.lineTo(h(W+f,A,L),p(W+f,A,T)))}const Y=Math.max(.3,Math.min(2.4,1.4/A));e.lineWidth=Y+1.4,e.strokeStyle=Je(U.clair,U.lisere*E),e.stroke(),e.lineWidth=Y,e.strokeStyle=Je(U.sombre,.95*E),e.stroke()}if(m.length&&!oe()){const b=t.age*j,w=Array.from({length:X3*Xl},()=>[]);let A=0,C=0;const E=(T,S,P,R)=>{const B=Math.max(U.proche,S);R.push(h(T,B,A,P),p(T,B,C,P))};for(const[T,S,P,R,B]of m){A=R,C=B;const $=(S+.5)*f+t.tour,_=Math.pow(Math.max(0,1-P/U.loin),1.2)*.45*U.brume;for(let F=0;F<U.filets;F++){const J=Lr(T,S,20,F),q=Lr(T,S,21,F),Y=Lr(T,S,22,F),N=(b*.42+F/U.filets+Y)%1,W=.42*Math.sin(Math.PI*N)*_*Math.min(1,P/3);if(W<g_)continue;const ie=Math.max(.8,Math.min(3.5,5/P))*(.6+q),Ae=[];for(const X of[Math.max(0,N-.05),N])if(X<.72){const K=ht(X/.72);E($+(J-.5)*f*5*(1-K),P+(q*1.6-.3)*u*5*(1-K),.97,Ae)}else{const K=(X-.72)/.28;E($+(Y-.5)*f*.8*K,P+(Y-.5)*u*K,1+K*.9,Ae)}if(Math.hypot(Ae[2]-Ae[0],Ae[3]-Ae[1])<1)continue;const z=Math.min(X3-1,Math.floor(W/K3)),G=Math.min(Xl-1,Math.floor(ie/1.4));w[z*Xl+G].push(...Ae)}}e.lineCap="round",e.strokeStyle=Je(U.brumeTeinte,1);const L=e.globalAlpha;w.forEach((T,S)=>{if(T.length){e.globalAlpha=L*(Math.floor(S/Xl)+.5)*K3,e.lineWidth=(S%Xl+.5)*1.4,e.beginPath();for(let P=0;P+3<T.length;P+=4)e.moveTo(T[P],T[P+1]),e.lineTo(T[P+2],T[P+3]);e.stroke()}}),e.globalAlpha=L,e.lineCap="butt"}const g=Lk(t,r),y=m_(t,oe()),v=e.globalAlpha;e.globalAlpha=v*y;const M=tD(t);if(t.chute<0&&y>0&&(o?.lueur??1)>0&&M>0){e.globalAlpha=v*y*(o?.lueur??1)*M;const b=-Math.PI/2+t.roulis,w=s+a*Math.cos(b)/r.zb,A=i-a*Math.sin(b)/r.zb,C=g.r*2.4,E=e.createRadialGradient(w,A,0,w,A,C);E.addColorStop(0,Je(U.lumiere,U.eclaire)),E.addColorStop(1,Je(U.lumiere,0)),e.fillStyle=E,e.beginPath(),e.ellipse(w,A,C,C*.35,-t.roulis,0,Math.PI*2),e.fill();const L=e.createRadialGradient(w,A,0,w,A,g.r*1.1);L.addColorStop(0,Je(U.sombre,.75*Ot.ombre)),L.addColorStop(1,Je(U.sombre,0)),e.fillStyle=L,e.beginPath(),e.ellipse(w,A,g.r*1.1,g.r*.3,-t.roulis,0,Math.PI*2),e.fill()}if(e.globalAlpha=v*y,y>0&&(o?.zephyr??!0)){const b=oe(),w=x_(t,g.r,b||t.chute>=0||t.sortie>=0),A=g.x+w.x,C=g.y+w.y,E=()=>Sk(e,A,C,g.r,{balle:t.balle,w:t.sortie>=0?[0,0,0]:nD(t),contact:KA(t.roulis),lisere:t.eclair>0?W1:_e});o?.balle?o.balle(e,A,C,g.r,E):E()}e.globalAlpha=v,e.restore()}const x0=Math.PI*2,Pk=(e,t,n)=>Math.max(t,Math.min(n,e)),w_=(e,t,n)=>e+(t-e)*n,qd=e=>{const t=Pk(e,0,1);return t*t*(3-2*t)};function A_(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Tk(e,t,n,o=!1){const r=Rl(n);return UR(o?Math.min(e,w8):e,t,{x:r.cx,y:r.cy})}function k_(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Rl(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,papier:0,decal:{x:0,y:0}};switch(e.gcPhase){case"tube":case"choix":{const c=e.gcTube,u=c?p_(c,n):{x:0,y:0},f=o?0:-Math.max(0,e.gcT-ss)*j*U.derive;return{...a,couvre:!0,papier:c?yp(c):0,decal:{x:f+u.x,y:u.y}}}case"retour":return a;default:{const c=xr(e.gcT),u=Tk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?w_(.35,1,qd(c.montee*1.2))*(1-qd((u.r-.85*d)/(.25*d)))*A8(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/hf(t,i),couvre:f>=1||u.r>0&&A_(u,t),fondu:f,anneau:Math.min(1,Qi.anneau*h*(1+r)),largeur:Math.min(Qi.anneauPart*u.r,Qi.anneauLargeur*t.h/ne.ecranRef)+1,fil:Qi.fil*(1-qd(c.entree/.6))}}}}function Dk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Qi.pluie;return qd((e.gcT*j-t)/(n-t))}case"retour":return pF(Math.max(0,e.gcRetour)*j);default:return 1}}function ox(e=l){return e.gcPhase!=="none"}const Kl=3;function C_(e=l,t=null){const n=o=>Math.round(Pk(o,0,1)*8)*Kl;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Kl]:l_(_h-1,e.gcT)?[3*Kl]:[];case"tube":case"choix":return[Kl,n(e.gcTube?yp(e.gcTube):0)];case"retour":return[2*Kl,n(T8(Math.max(0,e.gcRetour)*j))];default:return[]}}const Bk=[1024,512,256,128,64];let cr=null,du=null,Ih="",tl=[],_d="",ic=null;function rx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(v_(e,{x:0,y:0},r)))}function*L_(e,t,n){const o=[];let r=null;for(const s of Bk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);rx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,x0),a.fill(),r=i,o.unshift(i),yield}Rk(tl),tl=o}function Rk(e){for(const t of e)t.width=0}function E_(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==Ih&&(Ih=r,_d="",ic=null,du=r_(e,t.w,t.h,o)),du){const a=du.next();a.done&&(cr=a.value,du=null);return}if(!cr||!n.sphere)return;const s=hf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==_d&&(_d=i,ic=L_(cr,n.fond,s)),ic&&ic.next().done&&(ic=null)}function S_(){cr=null,du=null,Ih="",Rk(tl),tl=[],_d="",ic=null}function P_(e,t,n,o,r=0){if(l.gcPhase==="none")return Ih&&S_(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=k_(l,s,i,oe(),r);return a&&E_(e,s,a),a}function Fk(e,t,n,o,r,s,i,a){cr?(rx(cr,n,o,t.fond,t.decal),e.fillStyle=cr.motif):e.fillStyle=Wt.fond,e.fillRect(r,s,i,a)}function T_(e,t,n){e.fillStyle=Wt.fond,e.fillRect(0,0,t,n)}function D_(e,t,n,o){if(t.papier<1){const r=t.sphere;Fk(e,t,r??t.fond,r?t.echelle:1,0,0,n,o)}$k(e,t,n,o)}function B_(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=tl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Bk[0]&&!tl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,x0),cr&&!c?(rx(cr,s,t.echelle,t.fond,t.decal),e.fillStyle=cr.motif):e.fillStyle=Wt.fond,e.fill()}if(t.anneau>.004&&R_(e,s,t.anneau,t.largeur),t.fil>.004){e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r),0,x0),e.lineWidth=Qi.filLargeur,e.strokeStyle=r;const c=e.globalAlpha;e.globalAlpha=c*t.fil,e.stroke(),e.globalAlpha=c}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Fk(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function R_(e,t,n,o){const r=3*o,s=e.createRadialGradient(t.x,t.y,t.r,t.x,t.y,t.r+r),[i,a,c]=Qi.lumiere;for(let u=0;u<=8;u++){const f=u/8,d=u===8?0:n*Math.exp(-((f*r/o)**2));s.addColorStop(f,`rgba(${i},${a},${c},${d.toFixed(4)})`)}e.beginPath(),e.arc(t.x,t.y,t.r+r,0,x0),e.arc(t.x,t.y,t.r,0,x0,!0),e.fillStyle=s,e.fill()}function $k(e,t,n,o){if(t.papier<=0)return;const r=e.globalAlpha;e.globalAlpha=r*t.papier,e.fillStyle=_e,e.fillRect(0,0,n,o),e.globalAlpha=r}const Z3=Math.PI*2,Id=(e,t,n)=>Math.max(t,Math.min(n,e)),e5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ac=(e,t=1)=>`rgba(${Math.round(Id(e[0],0,255))},${Math.round(Id(e[1],0,255))},${Math.round(Id(e[2],0,255))},${t})`,Xt=4,Dm=3;function F_(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=Z3*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+Z3*Ub(e,c,31,7))}),r*ye.monts.ondulation*o}function $_(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-Xt;f<=t+Xt;f+=Xt){const d=f+o.dec;c.push(o.crete(d)+F_(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-Xt,n+20),c.forEach((h,p)=>e.lineTo(-Xt+p*Xt,h+f)),d&&(e.lineTo(t+Xt,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=ye.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<Dm;h++){const p=1-(h+1)/Dm;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(Dm-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=ye.monts.perleLarg*s,d=ye.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=ac(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&ye.monts.granulation>0&&(e.globalAlpha=ye.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function q_(e,t,n,o,r,s,i,a){const c=e.globalAlpha;if(a){const A=T8(o);if(A<=0)return;e.globalAlpha=c*A,e.fillStyle=ac(i),e.fillRect(0,0,t,n),e.globalAlpha=c;return}const u=n/375,f=Eh(o,n),d=ye.ciel,h=d.perle*u,p=d.traine*u;if(f.y-(h+p+d.ondulation*u)>=n)return;const m=A=>{const C=[];for(let E=-Xt;E<=t+Xt;E+=Xt)C.push(f.y+oF(E,u)+A);return C},g=(A,C)=>{if(e.beginPath(),A.forEach((E,L)=>e.lineTo(-Xt+L*Xt,E)),C)for(let E=C.length-1;E>=0;E--)e.lineTo(-Xt+E*Xt,C[E]);else e.lineTo(t+Xt,n+2),e.lineTo(-Xt,n+2);e.closePath()},y=e5(r,s,Id(f.y/n,0,1)),v=e5(y,i,-.6),M=m(-h),b=e.createLinearGradient(0,f.y-h-p,0,f.y-h);b.addColorStop(0,ac(v,0)),b.addColorStop(1,ac(v,1)),e.fillStyle=b,g(m(-h-p),M),e.fill();const w=m(0);e.fillStyle=ac(v),g(M,w),e.fill(),e.fillStyle=ac(i),g(w,null),e.fill()}const t5=Math.PI*2,__=(e,t,n)=>Math.max(t,Math.min(n,e)),Ja=e=>{const t=__(e,0,1);return t*t*(3-2*t)},ud=ne.montee+ne.effondrement+ne.entree;function I_(e,t=!1){const n=gt(e)*j,o=ne.montee,r=xr(e).montee,s=_R(e),i=n>=0&&n<ud,a=1-Ja((n-Va.b)/Math.max(.05,ud-Va.b)),c=Ja((n-o)/Math.max(.1,Va.milieu-o)),u=(.25*Ja((r-.3)/.7)+.75*c)*a,f=i?ct.noircit*(1-A8(e)):0,d=i?ct.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ct.ondule/3),p=ud-ct.tourDuree,m=(n-p)/ct.tourDuree,g=m>0&&m<1&&ct.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:ct.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:ct.allonge*Ja((n-(Va.milieu-y))/y)*(1-Ja((n-Va.milieu)/Math.max(.1,ud-Va.milieu))),angle:g?ct.tours*t5*Ja(m):0,vit:g?ct.tours*t5*6*m*(1-m)/ct.tourDuree:0}}function O_(e,t,n,o,r=ct.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function U_(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function Q_(){return{x:0,y:0,w:O.largeur,h:O.hauteur}}function N_(){return{x:O.origine.x,y:O.origine.y,w:l.width,h:l.height}}function Fl(e=l.gcT,t=oe()){const n=O.origine,o=`${e}|${+t}|${O.largeur}|${O.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Zl.get(o);if(r)return r;const s=Tk(e,Q_(),N_(),t);return Zl.size>=j_&&Zl.delete(Zl.keys().next().value),Zl.set(o,s),s}const j_=8,Zl=new Map;function nl(e=l.gcT,t=oe()){const n=Fl(e,t);return{x:n.x-O.origine.x,y:n.y-O.origine.y,r:n.r}}const G_=2;function bp(){return{x:-O.origine.x,y:-O.origine.y,w:O.largeur,h:O.hauteur}}function qk(){const e=Rl({x:0,y:0,w:l.width,h:l.height});return hf(bp(),{x:e.cx,y:e.cy})}function sx(e=oe()){return{sphere:t=>nl(t,e),rFin:qk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function z_(){const e=O.origine;return`${O.largeur}|${O.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const V_=Math.PI*2,Wa=Wt.fondRgb.join(","),J_=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function ix(e=l,t=oe()){if(!J_(e))return null;const n=I_(e.gcT,t),o=l8(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const Oh={copie:0,pose:0,appels:0};function xp(e,t,n){Oh.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),Oh.appels++}const n5=new WeakMap;function _k(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=n5.get(t);n||(n=document.createElement("canvas"),n5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),Oh.copie+=n.width*n.height,n):null}function Ik(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const Ok=()=>(O.hauteur||375)/ne.ecranRef;function Uk(e,t,n,o,r,s,i){const a=Ok();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=_k(e);if(!c)return;const u=c.height/n,f=O.hauteur||n,d=s.ondule*a,h=O_(f,o.y+r,d,s.t,d<ct.onduleFine?ct.bandes/2:ct.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Ik(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const v=g*u,M=Math.min(c.height-v,(y-g)*u+1);M<=0||(e.drawImage(c,0,v,c.width,M,h[m],g,t,M/u),xp(e.canvas,c.width,M))}e.restore()}const o5=new WeakMap;function Qk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=o5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},o5.set(s,i));const a=Math.max(1,Math.round(s.width*ct.traineReduite)),c=Math.max(1,Math.round(s.height*ct.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Ik(u,o.x,o.y,-r.vit*.025,1+r.allonge/ct.echos),u.globalAlpha=.24*(1-1/(ct.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=ct.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),Oh.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),xp(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function r5(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function W_(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=Ok();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Wa},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Wa},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Wa},0)`),e.fillStyle=a,r5(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Wa},${i})`),c.addColorStop(.6,`rgba(${Wa},${.6*i})`),c.addColorStop(1,`rgba(${Wa},0)`),e.fillStyle=c,r5(e,t,n,o,a)}}function H_(e,t,n,o,r){!o||!r||o.r<=0||(Uk(e,t,n,o,0,r,!1),Qk(e,t,n,o,r))}function Y_(e,t,n){const o=ix();if(!o||!l8().surLeVol)return;const r=Fl();if(r.r<=0)return;const s=O.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,Uk(e,t,n,i,s.y,o,!0),Qk(e,t,n,i,o),e.restore()}let hu=!1;function X_(){return hu}function K_(e=document.body){const t=ix(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-V_*ct.tours)<1e-4){hu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),hu=!1);return}const o=Fl(),r=O.largeur,s=O.hauteur,i=U_(n,o.x,o.y,r,s);hu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,hu=!0}let ag=null,Od=null;function s5(){ag=null,Od=null}const Z_=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eI(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Od&&s5(),null;const s=l.gcDefile;Od!==s&&(s5(),Od=s);const i=l.gcT,a=n();ag??={d0:t-Ck(s,i),s0:e/rg};const c=ag,u=e/rg,f=Array.from({length:_h},(h,p)=>u_(p,i,c,s,a)*u),d=i>=ex(_h-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-Z_(c_(p,i)):1)}}const tI="nom-juste",Yr=1200,xa=1e3,nI=Math.round(Io.duree*uo);function oI(e){return e.gcOuverture>=0?e.gcOuverture*j-Io.calme:-1}const i5=Math.atan(Math.PI)/Math.PI,rI=1/(Math.sin(Math.PI*i5)*Math.exp(-i5));function sI(e,t,n){const o=Io.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Ud(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Io.onde.queue||t<=0)return 0;const o=e.creux*rI*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function iI(e,t,n=Io.onde.couture){const o=[],r=Math.max(0,e.R-Io.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Ud(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),v=Ud(e,y);if(Math.max(u,v)-Math.min(c,v)>n&&f>a){d(f),a=f;const M=Ud(e,f);c=Math.min(M,v),u=Math.max(M,v)}else c=Math.min(c,v),u=Math.max(u,v);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const fd=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},aI=Io.calme+Io.onde.fin;function cI(e,t,n=!1){const o=Io.point;if(e.gcOuverture<0)return null;const r=e.gcOuverture*j,s=fd(r/o.parait)*(1-fd((r-aI)/o.eteint));if(s<=.002)return null;const i=r-Io.calme,a=n||i<0?0:i<o.monte?fd(i/o.monte):1-fd((i-o.monte)/o.retombe),c=o.coeur*t*(1+(o.coeurAcoup-1)*a),u=n?0:o.scintille*Math.sin(r*Math.PI*2*o.frequence);return{force:s,coeur:c,droits:c*o.rayons*(1+u),diagonaux:c*o.rayons*o.diag*(1-u)}}const vp=(e,t,n)=>Math.max(t,Math.min(n,e)),$i=(e,t,n)=>e+(t-e)*n,v0=e=>{const t=vp(e,0,1);return t*t*(3-2*t)},Bm=Math.PI*2,lI=(e,t)=>(e%t+t)%t,va=rs+Math.round(Fe.zephyr.spirale*ne.effondrement/j);function Nk(e){return 1-(1-vp((gt(e)-va)/(gt(ss)-va),0,1))**2}function uI(e){const t=xr(e).effondrement,n=Fe.zephyr;return v0((t-n.rouleDe)/n.rouleEn)}function Rm(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function jk(e){const t=Rl(e);return{...Lk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function fI(e,t){const n=t.sphere(e),o=jk(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Hr,s:n}}function dI(e,t,n){const o=Fe.zephyr,r=jk(n.cadre).r/Hr,s=v0((gt(e)-va)*j/o.retrecit),i=n.sphere(rs).r,a=i>0&&n.rFin>i&&t.r>0?vp(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return $i($i(1,o.fond,s),r,v0((a-.25)/.75))}function Gk(e,t){const n=Fe.zephyr,o=t.sphere(va),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=lI(Math.PI/2-i,Bm)+Bm*n.tours,u=hI,f=Math.min(n.prise,u),[d,h]=zk(f,u,u);let p=2*Bm*dr.elan/dr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const hI=Math.max(.1,(gt(ss)-gt(va))*j);function zk(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function pI(e,t){const n=vp((gt(t)-gt(va))*j,0,e.duree),[o,r]=zk(Math.min(Fe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function a5(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function ax(e,t,n,o=!1){const r=xr(e);if(e<rs||r.entree>=1)return null;const s=Fe.zephyr,i=uI(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:O2(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=Nk(e),c=n.sphere(e),u=Math.max(v0((a-s.lisereDe)/s.lisereEn),O2(e));if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=Gk(t,n),d=fI(e,n),h=$i(s.plat,1,a),p=$i(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+pI(f,e),g=Math.cos(m),y=Math.sin(m)*h,v=dI(e,c,n),M=v0(a/s.borneEn),b=s.marge*v+1,w=n.cadre,A=$=>$i(Math.min(Math.max(0,$),b),b,M),C=w.x+A(t.x-w.x),E=w.x+w.w-A(w.x+w.w-t.x),L=w.y+A(t.y-w.y),T=w.y+w.h-A(w.y+w.h-t.y);let S=p;if(c.x>C&&c.x<E&&c.y>L&&c.y<T){const $=a5(c,g,y,C,E,L,T),_=n.sphere(va),F=Math.min(Math.max(0,t.x-w.x),b),J=Math.min(Math.max(0,w.x+w.w-t.x),b),q=Math.min(Math.max(0,t.y-w.y),b),Y=Math.min(Math.max(0,w.y+w.h-t.y),b),N=a5(_,Math.cos(f.a0),Math.sin(f.a0),w.x+F,w.x+w.w-J,w.y+q,w.y+w.h-Y),W=$i(Math.max(1,f.d0/N),1,M);S=Math.max(0,Rm(p,-1e9,$*W,s.borneDouce*M))}const P=Rm(c.x+g*S,C,E,s.borneDouce*M),R=Rm(c.y+y*S,L,T,s.borneDouce*M),B=$i(1,s.regardTube,r.entree);return{x:P,y:R,echelle:v,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const c5=new WeakMap,Vk=()=>({beta:xe.vue,el:xe.regard}),Xr=(e,t,n)=>Math.max(t,Math.min(n,e));function mI(e){const t=e.traces.map(n=>vb(n,.5,!0));return{pts:t,sols:t.map(n=>Math.min(...n.map(o=>o.z))),iVrai:e.iVrai,vues:t.map(Vk),zooms:t.map(()=>1),sel:-1,coche:-1,choisi:-1,grand:-1,verdict:-1}}function gI(e,t=!1){if(e.sortie<0)return 0;const n=(e.sortie*j-xe.parait)/xe.paraitEn;return t?n>=1?1:0:Xr(n,0,1)}function yI(e){return e.sortie>=0&&e.sortie*j>=xe.parait+xe.paraitEn}function l5(e,t,n,o){return Jk(o)(e,t,n)}function Jk(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function u5(e,t,n,o){let r=0,s=0,i=0;const a=Vk();for(const u of t){const f=e.pts[u],d=e.sols[u],h=l5(f[0],f[0].z,d,a);for(const p of f)for(const m of[p.z,d]){const g=l5(p,m,d,a),y=g[0]-h[0],v=g[1]-h[1];i=Math.max(i,Math.abs(y)),r=Math.max(r,-v),s=Math.max(s,v)}}const c=Math.min((n/2-6)/Math.max(i,1),(o-12)/Math.max(r+s,1));return{e:c,ax:n/2,ay:6+r*c+(o-12-(r+s)*c)/2}}function bI(e,t){const n=(t.h-xe.haut-6)/2;return{x:t.x+e%3*t.w/3,y:t.y+xe.haut+Math.floor(e/3)*n,w:t.w/3,h:n}}function cx(e,t,n){const o=e.zooms[t];if(e.grand===t){const i=n.h-xe.haut-6,a=u5(e,[t],n.w-40,i-xe.caseH-4);return{cx:n.x+n.w/2,caseY:n.y+xe.haut+2,boite:{x:n.x,y:n.y+xe.haut+xe.caseH,w:n.w,h:i-xe.caseH},ax:n.x+n.w/2,ay:n.y+xe.haut+xe.caseH+a.ay,e:a.e*o}}const r=bI(t,n);let s=c5.get(e);if(!s||s.w!==n.w||s.h!==n.h){const i=e.pts.map((c,u)=>u),a=u5(e,i,r.w-16,r.h-xe.caseH-4);s={w:n.w,h:n.h,e:a.e,dy:a.ay+xe.caseH},c5.set(e,s)}return{cx:r.x+r.w/2,caseY:r.y+2,boite:{x:r.x+2,y:r.y+xe.caseH,w:r.w-4,h:r.h-xe.caseH},ax:r.x+r.w/2,ay:r.y+s.dy,e:s.e*o}}function Wk(e,t,n){const o=e.pts[t],r=e.sols[t],s=Jk(e.vues[t]),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function f5(e,t,n,o){if(o<t.y+xe.haut-4)return-1;if(e.grand>=0)return e.grand;const r=(t.h-xe.haut-6)/2;return Xr(Math.floor((o-t.y-xe.haut)/r),0,1)*3+Xr(Math.floor((n-t.x)/t.w*3),0,2)}function xI(e,t,n,o){if(e.grand>=0)return o<=t.y+xe.haut+26&&Math.abs(n-t.x-t.w/2)<=20;const r=(t.h-xe.haut-6)/2,s=Xr(Math.floor((o-t.y-xe.haut)/r),0,1),i=t.y+xe.haut+s*r+2;return o>=i-8&&o<=i+24}const $l=(e,t)=>e.verdict<0&&t>=0&&t<e.pts.length;function d5(e,t){$l(e,t)&&(e.sel=t)}function lx(e,t){$l(e,t)&&(e.sel=t,e.coche=e.coche===t?-1:t)}function Hk(e){return e.verdict<0&&e.coche>=0}function Yk(e){return Hk(e)?(e.choisi=e.coche,e.grand=-1,e.verdict=0,!0):!1}function Mp(e){return e.choisi>=0&&e.choisi===e.iVrai}function vI(e,t,n,o){if(!$l(e,t))return;const r=e.vues[t];r.beta=Xr(r.beta+n*xe.tourParLargeur,-180,180),r.el=Xr(r.el+o*xe.regardParHauteur,0,89)}function MI(e,t,n){$l(e,t)&&(e.zooms[t]=Xr(e.zooms[t]*n,xe.zoomMin,xe.zoomMax))}function wI(e,t,n){$l(e,t)&&(e.zooms[t]=Xr(n,xe.zoomMin,xe.zoomMax))}function Xk(e,t){$l(e,t)&&(e.sel=t,e.grand=e.grand===t?-1:t)}function AI(e,t){if(e.verdict>=0)return;const n=e.pts.length;e.sel=e.sel<0?t>0?0:n-1:Xr(e.sel+t,0,n-1)}function kI(e){e.verdict>=0||(e.coche>=0?Yk(e):e.sel>=0&&lx(e,e.sel))}function CI(e){e.verdict>=0&&e.verdict++}function LI(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*j/xe.encre)}function EI(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai?1:.25,faux:t===e.choisi&&!Mp(e),tenu:e.sel===t}:{alpha:e.sel<0||e.sel===t?1:.5,faux:!1,tenu:e.sel===t}}const Ao={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function SI(e,t,n){const o=e-t<Ao.memoire,r=e-n<Ao.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const PI=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Tr=[];let Vo=null,h5=!1;function TI(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function DI(){Vo||(Vo=document.createElement("canvas"),Vo.className="etincelles",Vo.setAttribute("aria-hidden","true"),document.body.appendChild(Vo));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Vo.width!==Math.round(t*e)||Vo.height!==Math.round(n*e))&&(Vo.width=Math.round(t*e),Vo.height=Math.round(n*e));const o=Vo.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function BI(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Yt(e,t){return e+Math.random()*(t-e)}function fn(e,t){const[n,o,r]=Kk(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function Kk(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function RI(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Ao.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,fn(o,.85*r)),u.addColorStop(.35,fn(o,.35*r)),u.addColorStop(1,fn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Ao.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,fn(o,.45*r)),h.addColorStop(1,fn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,fn(o,.9*r)),p.addColorStop(1,fn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function FI(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Yt(-.4,.4),n+Yt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function p5(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function $I(e,t,n,o){const r=n?1:-1,s=Math.floor(Ao.debit*o+Math.random());for(let i=0;i<s&&Tr.length<Ao.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Yt(30,48):c==="gerbe"?Yt(16,26):Yt(Ao.vieMin,Ao.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Tr.push({x:e,y:t,vx:d?Yt(-.4,.9)*r:Yt(1.2,3.4)*r*f,vy:d?h*Yt(1.1,2.3)*f:Yt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Tr.length<Ao.max+8){const i=Math.round(Yt(34,56));Tr.push({x:e,y:t-1,vx:Yt(.15,.35)*r,vy:Yt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function qI(e){e.lineCap="round";const t=[];for(let n=Tr.length-1;n>=0;n--){const o=Tr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Yt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Tr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=p5(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Yt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Yt(-.5,.5),vy:o.vy*.5+Yt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=p5(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Tr.length<Ao.max+12&&Tr.push(n);e.globalAlpha=1}function Zk(e){requestAnimationFrame(Zk);const t=DI();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of PI){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&BI(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Ao.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=SI(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;RI(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(FI(t,u,f,o.meche),$I(u,f,o.bout==="droite",o.meche))}qI(t)}function _I(){h5||TI()||typeof requestAnimationFrame!="function"||(h5=!0,requestAnimationFrame(Zk))}function II(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function eC(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function ux(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function OI(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function tC(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function UI(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:eC(r,i).trim(),boite:c,st:i})}return t}function wp(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:eC(n,i),boite:s,st:i}}function nC(e,t){if(typeof requestAnimationFrame!="function")return null;const n=UI(e);if(!n.length)return null;const o=Math.min(...n.map(P=>P.boite.left)),r=Math.max(...n.map(P=>P.boite.right)),s=Math.min(...n.map(P=>P.boite.top)),i=Math.max(...n.map(P=>P.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),v=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!v||!M||typeof M.getImageData!="function")return null;for(const P of[y,M.canvas])P.width=f,P.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:P,boite:R,st:B}of n){M.font=ux(B),"letterSpacing"in M&&(M.letterSpacing=OI(B)),M.fillStyle=B.color;const $=M.measureText(P),_=parseFloat(B.fontSize)||16;M.fillText(P,R.left,tC($,_,R.top,R.height))}const b=M.getImageData(0,0,f,d).data,w=[],A=[];let C=1/0,E=-1/0,L=1/0,T=-1/0;for(let P=0;P<d;P++)for(let R=0;R<f;R++)(b[(P*f+R)*4+3]??0)<=8||(w.push(R),A.push(P),P<C&&(C=P),P>E&&(E=P),R<L&&(L=R),R>T&&(T=R));if(!w.length)return null;const S=II(n.map(({boite:P})=>({haut:(P.top-p)*a,bas:(P.bottom-p)*a})));return{cv:y,c:v,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:b,xs:w,ys:A,haut:C,bas:E,gauche:L,droite:T,lignes:S}}function oC(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const ol=Ie.fil;function QI(e,t,n,o,r,s,i,a,c,u){const f=ol.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function NI(e){const t=ol.effrite;return t.de+e/Math.max(1,ol.points-1)*t.duree}function jI(e,t){const n=(t-1-e.tb)*j;if(n<0)return[];const o=[];for(let r=0;r<ol.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<NI(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function m5(e){return e.manges.every(Boolean)}function rC(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*j/ol.minceEn));return e.larg*(1+(ol.mince-1)*n)}const sC=Math.PI*2;function fx(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function _a(e){return Math.abs(fx(e))}function ql(e){if(fx(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function dx(e){return Math.max(Fe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function hx(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function GI(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),v=a(m,g);if(y>=0&&u.push(d,h),y>=0!=v>=0){const M=y/(y-v);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function iC(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function px(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*sC;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function Uh(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function zI(e){return sR(Fe.pas)*e}function aC(e,t){return{parts:Math.max(Fe.partsMin.rond,Math.round(sC*e/t)),anneaux:Math.max(Fe.anneauxMin,Math.round(e/t))}}function VI(e,t,n,o){const{parts:r}=aC(n,o);return px(e,t,n,Math.max(dx(n),3*r))}function cC(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Fe.bougeX*a:0,m=h%s?(i()-.5)*Fe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function lC(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function JI(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const WI=1e-6;function HI(e,t){const n=t.length/2,o=fx(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<WI)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,v=r[2*y],M=r[2*y+1],b=f(m,g),w=f(v,M);if(b>=0&&h.push(m,g),b>=0!=w>=0){const A=b/(b-w);h.push(m+(v-m)*A,g+(M-g)*A)}}r=h}return r.length>=6?r:[]}const YI=1e-6,XI=64;function cg(e,t,n,o){const[r,s,i,a]=iC(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of cC(r,s,i,a,c,u,o)){const h=HI(d,e);h.length&&_a(h)>YI&&f.push(h)}if(f.length>=n||c*u>=XI)return f;c++,u++}}function KI(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function g5(e,t,n,o){if(JI(e))return cg(e,t,n,o);const[r,s]=hx(e),i=Math.max(n,Math.round(KI(e)/t)),a=Math.max(Fe.anneauxMin,Math.round(Math.sqrt(_a(e)/Math.PI)/t));return lC(r,s,e,i,a,o)}function y5(e,t,n,o,r){const{parts:s,anneaux:i}=aC(n,o);return lC(e,t,VI(e,t,n,o),s,i,r)}function Ap(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function ZI(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||Ap(e)&&!e.ar}function eO(e){return Ap(e)&&!!e.ar||e.t==="heart"}const mx=2;function Qh(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Ef(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Sf(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function tO(e,t,n,o){return nO(e,t,zI(n),o).map(ql)}function nO(e,t,n,o){const r=e.y??0,s=Fe.partsMin;if(e.t==="dot"&&!e.ar)return y5(e.x,r,(e.s??0)*.5,n,o);if(Ap(e)&&!e.ar)return g5(uC(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of os(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...cC(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??me,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...cg(f,n,s.forme,o),...cg(d,n,s.forme,o)]}case"bomb":return y5(e.x,r,Ef(e),n,o);case"bombsq":{const i=Sf(e),a=Uh(e.x-i,r-i,2*i,2*i,3,Fe.pointsCoin);return g5(a,n,s.carre,o)}default:return[]}}function uC(e){return ql(fC(e))}function fC(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return px(e.x,t,n*.5,dx(n*.5));case"square":return Uh(e.x-n/2,t-n/2,n,n,4,Fe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return Uh(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Fe.pointsCoin)}default:return[]}}function oO(e,t){const n=e.y??0;if(Ap(e))return[fC(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of os(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=dC(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??me;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Ef(e);return[px(e.x,n,o,dx(o))]}case"bombsq":{const o=Sf(e);return[Uh(e.x-o,n-o,2*o,2*o,3,Fe.pointsCoin)]}default:return[]}}function dC(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const b5=24,rO=22,lg=[12,21],hC=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${lg.join(" ")}${hC.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function pC(e,t,n,o){const r=o/b5,s=a=>t+(a[0]-b5/2)*r,i=a=>n+(a[1]-rO/2)*r;e.moveTo(s(lg),i(lg));for(const[a,c,u]of hC)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const gx=1.2;function M0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Pf(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(V.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function mC(e,t,n,o,r,s,i=Y1.lavis,a=Gs.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,M0(r,i.centre)),f.addColorStop(.75,M0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),pC(e,t,n,o),e.fill(),e.globalAlpha=u*s*Gs.opacite,e.strokeStyle=Pf(r,Gs.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const sO=(e,t,n)=>e+(t-e)*n,iO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function zo(e,t,n,o,r,s,i){const a=Wo.duree/j*(.7+.6*r()),c=(r()-.5)*2*Wo.ecart,u=Wo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Wo.tourne,d=n*j/Wo.grandit,h=i===void 0?1:Wo.grain*sO(Wo.petit,1,iO(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function gC(e){return!1}function yC(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Wo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function aO(e,t){return 0}function x5(e,t){return 0}function fo(e){return e/ne.ecranRef}const Fs=Fe.obstacles;function Js(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function _l(e,t){if(e.t==="couloir")return os(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??me;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function bC(e,t,n){return _l(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function cO(e,t){let n=1/0;for(const[o,r,s,i]of _l(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function v5(e,t,n){let o=n?1/0:-1/0;for(const r of _l(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function lO(e,t,n){return _l(e,n).every(o=>o[2]<=t)}function Ia(){const e=nl(Ve,!1),t=O.origine,n=O.largeur||l.width,o=O.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:_b(n,o,{x:e.x+t.x,y:e.y+t.y})}}function yx(e,t,n){return Ma(e,t+e.ox,n+e.oy)}function Ma(e,t,n){return LR(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const ug=3;let dd=null;function uO(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(dd&&dd.cle===o)return dd.t;const r=Math.max(1,Math.ceil(n/ug)),s=[];for(let a=0;a<=r;a++)s.push(yx(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Fe.bordNoir*s.length)-1)];return dd={cle:o,t:i},i}function M5(){return l.gcPhase!=="montee"||l.gcT<Ve?!1:l.gcT>=uO(Ia())}function fO(e,t,n){const o=[];for(const[r,s,i,a]of _l(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/ug)),p=Math.max(1,Math.ceil((d-u)/ug));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function dO(e,t){let n=1/0;for(const[r,s,i,a]of _l(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=at.proche*gR(n,t.dmax);return vR(o)}function hO(e,t,n=l.gcT,o=!1,r=0){const s=dO(e,t);if(s>n+r)return s;const i=fO(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=yx(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function bc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:Js(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Js(e):Js(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function xC(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),oe()?bc(e,"palit",o,o,n):ZI(e)?bc(e,"fendu",o,-1,n):eO(e)&&!(e.t==="heart"&&e.rare)?bc(e,"entier",o,-1,n):bc(e,"palit",o,o,n)}function vC(e){if((e.t==="bomb"||e.t==="bombsq")&&Qh(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function pO(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||vC(o),!o.gc)){if(!bC(o,e,t)){o.dead=!0;continue}o.gc=xC(o,n,!1)}}function mO(e,t,n){vC(e),t.x0=e.x,t.y0=Js(e);for(const o of tO(e,l.height,fo(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function MC(){return 1-(1-vi())*si()}function fg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function gO(e){return e.t==="gate"?(e.flash??0)>0?Jc:it:V}function dg(e,t){const n=nl(l.gcT,!1);return n.r>Fs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Fs.margeSphere}function wC(e,t,n,o,r,s,i=0){const a=l.height,c=AC(t,-o,-r),u=i?c:GI(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=hx(u),h=MC();return l.gcPremier.pieces.push({sorte:"eclat",p:zo(f+O.origine.x,d+O.origine.y,n,{sorte:"obstacle"},s,fo(a),_a(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:Ie.elan*o,encre:fg(gO(e),h),terne:fg(it,h),trait:i}),!0}function yO(e,t,n,o,r){const s=MC(),i=fg(Tl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:zo(n+O.origine.x,o+O.origine.y,t,{sorte:"obstacle"},r,fo(l.height)),rang:-1,larg:(e.s??0)*gx,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Gs.large})}function bO(e){const[t,n,o,r]=iC(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function AC(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function xO(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Ia();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=bc(c,"palit",t,t);else if(bC(c,n,o)&&lO(c,n,o))c.gc=xC(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-Js(c);if(u.px=c.x,u.py=Js(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!hr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=hO(c,a,t,!m,m?Fe.fleches/j:0);m?g-t<=Fe.fleches/j&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Fe.fleches/j)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=v5(c,o,u.sorte==="entier"),p=i&&(s&&cO(c,o)<Fs.pres||f>0&&h<Fs.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*j>=Ie.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*j>=Fs.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&mO(c,u,e);const m=c.x-u.x0,g=Js(c)-u.y0;let y=0;const v=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const w=AC(M.poly,m,g),[A,C]=hx(w);if(M.tb===1/0&&t>=u.tb&&(v||yx(a,A,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(dg(A,C))M.avale=t;else{const E=wC(c,w,t,f,d,e);M.cache=E?t+Ie.relais:t}}!(M.avale>=0&&(t-M.avale)*j>=Fs.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!vO(c,u,t,f,d,e)&&f>0&&v5(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||hr(c))&&(c.flash=(c.flash??0)-1)}function vO(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*gx/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(dg(e.x,i)?t.avale=n:(yO(e,n,e.x-o,i-r,s),t.cache=n+Ie.relais),!0)}const a=uC(e);return bO(a)?(dg(e.x,i)?t.avale=n:(wC(e,a,n,o,r,s,e.ar?mx:0),t.cache=n+Ie.relais),!0):!1}function MO(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=bc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function wO(){for(const e of l.obs)e.gc&&(hr(e)?e.dead=!0:delete e.gc)}function AO(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function bx(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*j/Fs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*j/Ie.palit)):1}function kO(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*j/Fs.avale))}function kC(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Fe.fleches/j,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const w0=(e,t,n)=>Math.max(t,Math.min(n,e)),xc=(e,t,n)=>e+(t-e)*n,xx=e=>{const t=w0(e,0,1);return t*t*(3-2*t)},CO=Math.PI*2,Qd=6,Ws=.001,A0=.999,LO=Ve,ea=gt(Fa),vx=gt(ss)+Ze.reforme/j,EO=Math.ceil(ss+Ze.reforme/j);function k0(e,t=!1){if(t)return 0;const n=gt(e);return n<ea?n>=Or()?1:xR(n):(1-w0((n-ea)/(vx-ea),0,1))**2}function w5(e,t=!1){return t?0:e>=Fa?1:k0(e)}function CC(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const Mx=(()=>{const{x0:e,x1:t,y0:n,y1:o}=Ze.boite,r=Ze.pas,{queue:s,bec:i}=Ze.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=w0((d-s)/(i-s),0,1),m=w0(Ze.hasard*jt(Qd,u,f,0)+(1-Ze.hasard)*p,.001,.999),g=CC(LO,Fa,v=>k0(v)>=m),y=ea+(1-Math.sqrt(m))*(vx-ea);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Hr,tr:y,an:CO*jt(Qd,u,f,1),loin:Ze.loin+Ze.plusLoin*jt(Qd,u,f,2)})}return a})(),SO=(()=>{const e=new Map;for(const t of Mx){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function PO(e){return SO.get(e)??[]}const LC=[0,1].map(e=>{const t=Ze.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:Ze.oeilDe+Ze.oeilEn*jt(Qd,100+e,o,r)});return n}),$s=2/Ze.oeil;function TO(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Hr,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let v=1;v<=8;v++){const M=v/8,b=1-M;a.push([b*b*m[0]+2*b*M*g[0]+M*M*y[0],b*b*m[1]+2*b*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function DO(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function BO(e,t=!1){if(t)return[];const n=gt(e),o=Ze.revient/j;if(n<ea-o||n>=vx)return[];const r=[];for(const s of Mx){if(!s.boule)continue;const i=(n-(s.tr-o))/o;i>0&&i<1&&r.push({q:s,k:1-i*i})}return r}function wx(e){const t=xr(e).effondrement;return xx((t-Fe.zephyr.rouleDe-Ze.detacheApres)/Ze.detacheEn)}function RO(e){const t=Ze.rentre/j;return xx((gt(e)-(ea-t))/t)}const hg=CC(rs,Fa,e=>wx(e)>0);function FO(e,t){const n=Fa-hg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=ax(hg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function $O(e,t){const n=w0(t-hg,0,e.long.length-1);return e.long[Math.floor(n)]}function qO(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:xc(e.xs[r],e.xs[s],i),y:xc(e.ys[r],e.ys[s],i)}}const kp=e=>3.5*(1+.75*e);function _O(e,t,n,o){const r=wx(e),s=RO(e);if(r<=.01||s>=A0)return null;const i=$O(o,e),a=Hr*t.echelle,c=kp(t.peur)*t.echelle,u=Ze.chevauche,f=1-xx(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=qO(o,m),[y,v]=n[h];return{x:xc(xc(g.x,y,f),t.x,s),y:xc(xc(g.y,v,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}const IO=Tu.bouchee/j;function OO(e=Math.random){l.gcPremier=wb(),l.gcPremier.heuresEclats=sD(e),l.gcPremier.bandeau=iD(U8(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Cb,e),UO(l.gcPremier)}function UO(e){const t=Ia(),n=cs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ma(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>vh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=mf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(wp(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(pf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Ma(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>vh?1/0:u}}function EC(){l.gcPremier=wb()}function QO(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?NO(t,n,e):l.gcPhase==="effondrement"&&nU(t,n,e),l.gcPhase==="montee"&&sU(t),YO(t,n),rU(t,n),XO(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of jI(s,n))WO(t,s,a,i,n,e)}t.fils.some(m5)&&(t.fils=t.fils.filter(s=>!m5(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+IO>=n&&(o[r++]=i)}o.length=r}function NO(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=VO(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};rl(e,s)||pg(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!rl(e,s)&&mf(s)&&pg(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&A5(e,t,n,"tawFerveur")}else A5(e,t,n,"tawPauseBtn")}jO(e,t,n),GO(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&PC(e,t,o);for(const o of e.heuresEclats)o===t&&HO(e,t,n)}function jO(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=mf(i),f=u?wp(u.n,u.i)?.boite:null,d=cs();c=f&&f.width>0?Ma(Ia(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!rl(e,i)&&pg(e,t,n,i)}}}function GO(e,t,n){if(e.heuresCoeurs.size)for(const o of y6(Math.max(0,l.lives),Ax(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=pf(o)?.getBoundingClientRect(),i=cs();r=s&&s.width>0?Ma(Ia(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&SC(e,t,n,o)}}function A5(e,t,n,o){const r={sorte:"case",id:o};if(!rl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of DC(r,cs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:zo(i,a,t,{sorte:"bandeau"},n,fo(l.height))})}}}function cs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function zO(){return Fl(l.gcT,!1)}function Ax(e){const t=new Set(IF());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function VO(e,t,n){const o=y6(Math.max(0,l.lives),Ax(e));return o.length?(SC(e,t,n,o[0]),!0):!1}function SC(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=pf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=cs();e.pieces.push({sorte:"coeur",p:zo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,fo(l.height)),rang:o,larg:s.width,couleur:BC(getComputedStyle(r).color)??Tl})}function pg(e,t,n,o){const r=mf(o);e.aCacher.push({piece:o,des:t});const s=r?wp(r.n,r.i):null;if(!s)return;const i=cs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:zo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,fo(l.height)),ch:s.ch,police:ux(s.st),couleur:C0(ai(s.st.color)??Nn(V)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function PC(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<Ie.fil.vide)return;const f=cs(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(QI(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,zO(),fo(O.hauteur),n==="bleue"?oi:Pl,O.largeur>0?JO(Ia()):void 0))}const JO=e=>(t,n)=>Math.min(vh,Ma(e,t,n));function WO(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=rC(t,r)*Ie.fil.effrite.grain/2,v=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:zo(a,c,r,{sorte:"cadre"},s,t.s,_a(v)),poly:ql(v),v:0,encre:ai(t.couleur)??Nn(t.couleur),terne:Nn(it)})}function k5(e,t){return hr(e)||!!e.gc&&t>=e.gc.tb}function HO(e,t,n){const o=Ie.eclats,r=me/o.mur,s=o.bout*r,i=fo(l.height),a=[],c=b=>b>o.marge&&b<l.width-o.marge;for(const b of l.obs)if(!(b.t!=="couloir"||b.dead||Vr(b)||k5(b,t)))for(const w of os(b,l.height)){const[A,C,E,L]=w.rect;(c(A)||c(E))&&L-C>=2*s&&a.push({sorte:"pan",o:b,r:w.rect})}for(const b of l.obs)b.t!=="bomb"&&b.t!=="bombsq"||b.dead||Vr(b)||b.bouncy||b.libre||k5(b,t)||!c(b.x)||a.push({sorte:"bombe",o:b});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[b,w,A,C]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(b)&&(E||!c(A))?b:A)-m,h=w+s+n()*Math.max(1,C-w-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Xc(f.x)-(f.vx0??0))*l.slowMul;const b=f.y??0;if(f.t==="bomb"){const w=n()*2*Math.PI,A=Ef(f);d=f.x+Math.cos(w)*A-m,h=b+Math.sin(w)*A}else{const w=Sf(f),A=Math.floor(n()*4),C=(2*n()-1)*w;d=f.x-m+(A===0?-w:A===1?w:C),h=b+(A===2?-w:A===3?w:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=ql([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,v=(g[1]+g[3]+g[5])/3,M=vi();e.pieces.push({sorte:"eclat",p:zo(y+O.origine.x,v+O.origine.y,t,{sorte:"bordDeMur"},n,i,_a(g)),poly:g.map((b,w)=>b-(w%2?v:y)),v:Ie.elan*m,encre:qc(Nn(V),M),terne:qc(Nn(it),M)})}function YO(e,t){const n=PO(t);if(!n.length||oe())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const C=ax(t,{x:l.birdX,y:l.birdY},sx(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const c=Il(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=TO(a,c.queue),g=si(),y=1-(1-vi())*g,v=qc(Nn(V),y),M=qc(Nn(it),y),b=ai(Yc(pr(),g))??Nn(V),w=C0(qc(b,y)),A=fo(l.height);for(const C of n){if(!DO(C.x,C.y,m))continue;const E=C.x*h,L=C.y*p,T=r+E*f-L*d+O.origine.x,S=s+E*d+L*f+O.origine.y,P=C.s*i/2,R=ql([-P,-P,P,-P,P,P,-P,P]);let B=0;const $=()=>jt(6,C.i,50,B++);e.pieces.push({sorte:"miette",p:zo(T,S,t,{sorte:"zephyr"},$,A,_a(R)),poly:R,encre:v,terne:M,lisere:w})}}function XO(e,t,n){const o=TC(t);if(!(!o||oe()))for(const r of o.segs)r.vole&&r.tb===t&&ZO(e,t,n,r,o)}function TC(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Dc-1)return null;const n=l.gcCadre,o=O.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=KO(n,e)}function KO(e,t){const n=O.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:NR),c=e?.encre??(s&&ai(s.borderTopColor))??Nn(V),u=qc(Nn(it),vi()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=cs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=jR(m,Math.max(0,p-a/2),Ie.cadre.pas),y=Ia();d=zR(g,(v,M)=>Ma(y,v,M),Dc,C8),e&&(d=VR(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function ZO(e,t,n,o,r){const s=ql(JR(o,r.largeur));e.pieces.push({sorte:"eclat",p:zo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,fo(l.height),_a(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function eU(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function rl(e,t){return _F(t)||e.aCacher.some(n=>eU(n.piece,t))}function C5(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function L5(e,t,n){const o=wp(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:ux(o.st),couleur:C0(ai(o.st.color)??Nn(V)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function DC(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=mf(e),o=n?L5(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=pf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...C5(o,t),rang:e.rang,larg:o.width,couleur:BC(getComputedStyle(n).color)??Tl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=L5(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...C5(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:C0(ai(r.borderTopColor)??Nn(V)),barres:C0(ai(r.color)??Nn(V))}]}default:return[]}}function tU(e=Math.random){cp();const t=l.gcPremier,n=cs(),o=[],r=d=>{if(rl(t,d))return;const h=DC(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=U8();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Fe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:rs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ne.effondrement/j),fait:!1}))}function nU(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||PC(e,t,r.cote);continue}if(!rl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:zo(i,a,t,{sorte:"bandeau"},n,fo(l.height))})}}}}function oU(){for(const e of l.gcPremier.restes)e.fait=!0}function rU(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ie.relais?!0:(Y2(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function sU(e){const t=Math.max(0,l.lives);for(const n of Ax(e))n>=t&&iU(e,n,!1)}function iU(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):OF(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function ai(e){return Kk(e)}function BC(e){const t=ai(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Nn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function qc(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function C0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const RC=["montee","effondrement","entree","tube","choix","retour"],ta=e=>RC.indexOf(e),aU=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function cU(){if(!bi()){if(l.gcOuverture>=0){++l.gcOuverture>=nI&&uU();return}!l.gcGarde&&Mh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&$a()),l.flightFrames>=l.gcA&&!Ab(l)&&lU()}}function lU(){bi()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&$a())}function uU(){bi()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcMort=-1,l.gcPhase="montee",l.gcT=0,l.gcTube=c6(fh("tube"),!1,dr.duree),l.gcTube.avance=qC(rs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,OO(),$a())}const fU={effondrement:rs,entree:w8,tube:ss};function dU(e){l.gcPhase=e;const t=fU[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{pO(),tU(),l.braise&&l.braise.trem===void 0&&ap(),l.relic&&l.relic.trem===void 0&&$a(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Db(.4));break}case"entree":MO(),oU();for(const n of aU)Y2({sorte:"case",id:n});Y2({sorte:"nom"});break;case"tube":{EC(),AO();const n=l.gcTube??(l.gcTube=c6(fh("tube"),!1,dr.duree));if(h6(n,0),n.peur=Fe.zephyr.peurTube,!oe()){const o={x:l.birdX,y:l.birdY};KT(n,Gk(o,sx(!1)).we)}break}case"choix":l.gcTube&&(l.gcChoix=mI(l.gcTube)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,Z1(),jb(),D("tawStick")?.classList.add("on");break}}function FC(e){D("taw")?.classList.toggle("cadre-casse",e)}function $C(){return D("taw")?.querySelector(".g-cadre")??null}let vc=-1;function hU(e){const t=$C();if(e>=1){vc>=0&&t?.style.removeProperty("border-color"),vc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==vc&&(vc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function mg(){const e=oe();l.gcPhase==="retour"&&hU(D8(is(),e)),FC(yF(l,e))}function pU(){FC(!1),vc>=0&&$C()?.style.removeProperty("border-color"),vc=-1}function qu(e){for(;ta(l.gcPhase)<ta(e);)dU(RC[ta(l.gcPhase)+1])}function mU(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=(Mp(e)?xa:Yr)/1e3;return e.verdict*j>=xe.encre+t}function gU(){Cp();const e=UA*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const yU=rs;function qC(e){return(gt(e)+1-gt(ss))*U.vitesse*j}function bU(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>yU||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function xU(){if(!Fb()){if(l.lives--,l.lives>0){l.coups++;return}l.gcMort=U.chute-1}}function vU(){l.gcMort=-1,l.lives=0,Wr(),xi.onDeath()}function MU(){const e=l.gcChoix;if(!e||!Mp(e))return;const t=xe.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function wU(e){if(!bi())return!1;l.gcT++,bU(),ta(l.gcPhase)<ta("tube")&&(qu(OR(l.gcT).phase),QO(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(h6(l.gcTube,qC(l.gcT)),l.gcTube.peur=p0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")){const n=t.chutes;if(rD(t,e),t.chutes>n&&xU(),l.gcMort>=0)return l.gcMort--===0?(vU(),!0):!1;t.sortie>=0&&qu("choix"),l.gcChoix&&CI(l.gcChoix),mU()&&qu("retour")}if(l.gcPhase==="retour"){const n=V2();if(++l.gcRetour,!n&&V2()&&MU(),l.gcRetour>=ZR)return gU(),!1}return mg(),!1}function joe(e){if(!(!bi()||ta(l.gcPhase)>=ta(e)||l.gcMort>=0)){if(e==="choix"){qu("tube"),mg();const t=l.gcTube;t.avance=Math.max(t.avance,t.fin-U.profondeur-K1(t.allure,t.fin)*j/2);return}qu(e),TC(),mg()}}function Cp(){wO(),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcMort=-1,l.gcDefile=[],l.gcCadre=null,EC(),jb(),N8(null),D("tawStick")?.style.removeProperty("opacity"),pU();for(const e of gg)e()}const gg=[];function Tf(e){gg.includes(e)||gg.push(e)}const yg=Math.PI*2,bg=()=>(O.hauteur||ne.ecranRef)/ne.ecranRef;function _C(e){const t=Fl(0,e);return{x:t.x,y:t.y}}function AU(e,t){const n=O.largeur,o=O.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function kx(e){if(e)return null;const t=oI(l);if(t<0||!O.largeur||!O.hauteur)return null;const n=_C(e),o=AU(n.x,n.y),r=sI(t,o,bg());return r?{o:r,x:n.x,y:n.y,anneaux:iI(r,o)}:null}function Fm(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const E5=new WeakMap;function kU(e){let t=E5.get(e);return t||(t=document.createElement("canvas"),E5.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function IC(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,yg),o>0&&e.arc(t,n,o,0,yg,!0)}function S5(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,v=r+(n-r)*h,M=s+(o-s)*h;e.save(),IC(e,r,s,a,u),e.clip();for(const[b,w,A,C]of c){const E=Math.max(b,g),L=Math.max(w,y),T=Math.min(A,v),S=Math.min(C,M);if(T-E<.5||S-L<.5)continue;const P=r+(E-r)/h,R=s+(L-s)/h;e.drawImage(t,P*p,R*m,(T-E)/h*p,(S-L)/h*m,E,L,T-E,S-L),xp(e.canvas,(T-E)*p,(S-L)*m)}e.restore()}function OC(e,t,n,o,r,s,i){if(!s.length)return;const a=_k(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];S5(e,a,t,n,o,r,g,0,Fm(o,r,g.a,g.b,t,n))}e.restore();return}const c=kU(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=Fm(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,v]of d)c.clearRect(m,g,y-m,v-g);c.globalCompositeOperation="lighter";for(const m of s)S5(c,a,t,n,o,r,m,m.a,Fm(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",IC(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,v]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(v-g)*p,m,g,y-m,v-g),xp(e.canvas,(y-m)*h,(v-g)*p);e.restore()}function CU(e,t,n,o){const r=Io.point,s=cI(l,bg(),o);if(!s)return;const i=s.coeur*.6,a=s.coeur*r.largeur;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force;const c=new Path2D;for(let f=0;f<8;f++){const d=f*Math.PI/4,h=f%2===0,p=h?s.droits:s.diagonaux,m=h?a:a*.7,g=Math.cos(d),y=Math.sin(d);c.moveTo(t+g*i-y*m,n+y*i+g*m),c.lineTo(t+g*p,n+y*p),c.lineTo(t+g*i+y*m,n+y*i-g*m),c.closePath()}const u=new Path2D;u.arc(t,n,s.coeur,0,yg),e.lineJoin="round",e.lineWidth=2*r.contour*bg(),e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(c),e.stroke(u),e.fillStyle="#fff",e.fill(c),e.fill(u),e.restore()}function LU(e,t,n,o=oe()){if(l.gcOuverture<0)return;const r=kx(o);r&&OC(e,t,n,r.x,r.y,r.anneaux,!1)}function EU(e,t,n){if(l.gcOuverture<0)return;const o=kx(oe());if(!o)return;const r=O.origine;OC(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const SU="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",_u=new Map;function P5(){for(const e of _u.keys())e.style.removeProperty("translate");_u.clear()}function PU(){const e=l.gcOuverture>=0?kx(oe()):null,t=e?D("lavisFond"):null;if(!e||!t){_u.size&&P5();return}const n=t.getBoundingClientRect();for(const o of Gn(SU)){let r=_u.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},_u.set(o,r),Tf(P5)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Ud(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function TU(e){if(l.gcOuverture<0)return;const t=oe(),n=_C(t);CU(e,n.x-O.origine.x,n.y-O.origine.y,t)}const DU=60,BU=5e3;let Cx="",xg=null,cc=null,er=null,Ye=null,Lx=null,L0=null,Ex="",sl=-1/0,vg=-1/0,na=null,E0=!1,T5=0,D5=0,B5=!1;const to=[],Mc=[];function Mg(){Ye&&(Ye.width=0),Ye=null,Lx=null,L0=null,Ex="",er=null,cc=null,Cx="",xg=null,sl=-1/0,vg=-1/0,na=null,to.length=0,Mc.length=0}const RU=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function FU(){return RU()&&l.gcT>=Ve-DU?!0:(Cx&&Mg(),!1)}const $U=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function UC(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function R5(e,t,n){Ye||(Ye=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Ye.width=Math.max(1,Math.ceil(e*o)),Ye.height=Math.max(1,Math.ceil(t*o));const r=Ye.getContext("2d");if(!r){Ye=null;return}r.setTransform(o,0,0,o,0,0),Lx=n.peindre(r),L0=n.teinte,Ex=UC(L0(e/2,t/2)),er&&RR(er,n.astres),sl=Ve-1,to.length=0,Mc.length=0}const Jt=new Float32Array(8),qU={};function _U(e,t){const n=er,{i0:o,i1:r}=PR(n,sl,e);if(sl=e,r<=o||!Ye)return;const s=Ye.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=fo(t);for(let a=o;a<r;a++){const c=n.ordre[a];M8(n,c,Jt),s.moveTo(Jt[0],Jt[1]);for(let y=2;y<8;y+=2)s.lineTo(Jt[y],Jt[y+1]);if(s.closePath(),!n.envol[c])continue;SR(n,c,Jt);const u=(Jt[0]+Jt[2]+Jt[4]+Jt[6])/4,f=(Jt[1]+Jt[3]+Jt[5]+Jt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Jt[y]-u,h[y+1]=Jt[y+1]-f;for(let y=0;y<8;y+=2){const v=(y+2)%8;p+=h[y]*h[v+1]-h[v]*h[y+1]}const m=zo(u,f,d,{sorte:"ciel"},Da(TR(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||to.push({p:m,poly:h,couleur:UC(L0?L0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function IU(e){let t=0;for(const r of to)r.fin>e?to[t++]=r:Mc.push(r.p);to.length=t;const n=Tu.bouchee/j;let o=0;for(const r of Mc)r.tb+r.T>e-n&&(Mc[o++]=r);Mc.length=o}function OU(e,t,n,o){B5||(Tf(Mg),B5=!0);const r=l.gcT;if((xg!==l.gcDefile||e!==T5||t!==D5)&&(Mg(),xg=l.gcDefile,T5=e,D5=t,Cx=`${e}x${t}`),!er){if(cc||(cc=ER(e,t,Fl(Ve),qU,a8(at.envol*at.densite),BU)),r>=Ve){for(let i=cc.next();;i=cc.next())if(i.done){er=i.value;break}}else if(r!==vg){vg=r;const i=cc.next();i.done&&(er=i.value)}}return na=r,E0=o,r<Ve||!er?{pouls:0,peint:!1}:r>Or()&&!to.length?(Ye&&(Ye.width=0),Ye=null,{pouls:x5(),peint:!0}):((!Ye&&r<=Or()||Ye&&r<sl)&&R5(e,t,n()),!o&&Ye&&r>sl&&_U(Math.min(r,Or()),t),IU(r),{pouls:x5(),peint:!0})}const UU=[...Gr.echos,[0,Wo.opacite]],QU={x:0,y:0,e:0,rot:0,u:0,vers:0},Ha=new Map;function NU(e,t,n,o,r){const s=o.e*(1+Gr.etire*o.u*o.u)*n,i=o.e*(1-Gr.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,v=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(v,M):e.moveTo(v,M)}e.closePath()}function F5(e,t,n,o){const r=na;let s=0;for(const i of t){if(o&&(r-i.p.tb<Gr.echoDes*i.p.T||!gC(i.p)))continue;const a=yC(i.p,r-o*i.p.T,n.x,n.y,QU);a&&(s||e.beginPath(),NU(e,i.poly,1,a,0),s++)}return s>0}function $5(){return!E0&&Ye?Ye:null}function jU(e,t,n,o){const r=na??l.gcT;if(T_(e,t,n),Ye){const s=e.globalAlpha;E0&&(e.globalAlpha=s*(1-$U((r-Ve)/(Or()-Ve)))),e.drawImage(Ye,0,0,Ye.width,Ye.height,0,0,t,n),e.globalAlpha=s}return o&&!E0&&to.length&&GU(e,o),Lx}function GU(e,t){for(const s of Ha.values())s.length=0;for(const s of to){let i=Ha.get(s.couleur);i||(i=[],Ha.set(s.couleur,i)),i.push(s)}for(const[s,i]of Ha)i.length||Ha.delete(s);const n=Ex||to[to.length>>1].couleur,o=e.globalAlpha,r=iR();for(const[s,i]of UU)if(!(s&&!r)){if(e.globalAlpha=o*i,s){F5(e,to,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Ha)F5(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function zU(){return!er||na===null?null:E0?na>=Or():BR(er,na)}const VU={x:0,y:0,e:0,rot:0,u:0,vers:0},S0=[...Gr.echos,[0,Wo.opacite]],q5=new WeakMap;function JU(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(Tu.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=aO(s.p))}return Math.min(Tu.poulsMax,e+o*Tu.pouls)}function WU(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)nQ(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*j/Ie.palit;i<=0||(e.globalAlpha=i,$m(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){YU();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-zt((r-s.p.tb)*j/Ie.efface);if(i<=0)continue;e.globalAlpha=i,$m(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}gC(s.p);for(let i=0;i<S0.length;i++){const[a,c]=S0[i];if(a)continue;const u=yC(s.p,r-a*s.p.T,t.x,t.y,VU);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){XU(i,a>0,s,u,f);continue}e.globalAlpha=c,$m(e,s,u,f)}}KU(e)}e.restore()}function HU(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Dc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-zt((o-Dc)/(C8-Dc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Sx=S0.map(()=>[new Map,new Map,new Map]),QC=new WeakMap;function YU(){for(const e of Sx)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function XU(e,t,n,o,r){const s=eQ(n),i=tQ(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Sx[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&QC.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+Gr.etire*o.u*o.u),d=o.e*(1-Gr.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let v=0;v<y.length;v+=2){const M=(y[v]*h-y[v+1]*p)*f,b=(y[v]*p+y[v+1]*h)*d;u.pts.push(M*m-b*g+o.x+r,M*g+b*m+o.y)}}function KU(e){for(let t=0;t<S0.length;t++){const n=S0[t][1],o=Sx[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=mx,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?QC.get(s):void 0;u&&(e.globalAlpha=n*Ze.lisereA,e.lineWidth=Ze.lisere,e.strokeStyle=u,e.stroke())}}}}function $m(e,t,n,o){const r=n.e*(1+Gr.etire*n.u*n.u),s=n.e*(1-Gr.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=q5.get(t);i===void 0&&(i=tC(e.measureText(t.ch),t.corps,-t.h/2,t.h),q5.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":mC(e,0,0,t.larg,t.couleur,1,Y1.cueilli,t.bord??Ie.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const qm=8,_5=new WeakMap,hd=new Map,ZU=512;function eQ(e){let t=_5.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},_5.set(e,t)),t}function tQ(e,t,n){const o=Math.max(0,Math.min(qm-1,Math.floor(n*qm)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=hd.get(s),r===void 0){const i=o/(qm-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,hd.size>=ZU&&hd.clear(),hd.set(s,r)}t.crans[o]=r}return r}function nQ(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*j/Ie.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=rC(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const bt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],he=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],wt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Bo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ci(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const _c=1-qt.part,I5=Math.min(qt.passage,qt.part/2),Nh={midi:_c/2,crepuscule:_c,minuit:_c+qt.part/2},pd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:Nh.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:Nh.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:bt(e.haut),bas:bt(e.bas),encre:bt(e.encre),soleil:bt(e.soleil)}));function NC(e){let t=0;for(;t<pd.length-2&&e>pd[t+1].h;)t++;const n=pd[t],o=pd[t+1],r=Bo((e-n.h)/(o.h-n.h));return{haut:he(n.haut,o.haut,r),bas:he(n.bas,o.bas,r),encre:he(n.encre,o.encre,r),soleil:he(n.soleil,o.soleil,r)}}function Df(e){return e<=_c?0:Math.min(Bo((e-_c)/I5),Bo((1-e)/I5))}const jC=bt("#EEF1F5"),GC=bt("#1E2947"),oQ=he(jC,GC,qt.haut),rQ=he(jC,GC,qt.horizon),zC=bt("#141A33");function il(e,t,n,o=0){const r=aQ(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:wg(r.haut,sQ,Lt.fonceHaut*o,Lt.encreCiel),bas:wg(r.bas,iQ,Lt.fonceBas*o,Lt.encreCiel),contraste:r.contraste*(1+.15*o)}}const sQ=bt("#0F1426"),iQ=bt("#232B45"),O5=bt(V);function wg(e,t,n,o){if(U5(O5,he(e,t,n))>=o)return he(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;U5(O5,he(e,t,a))>=o?r=a:s=a}return he(e,t,r)}function VC(e){return wg(e,zC,Lt.nuee,Lt.encreMin)}function JC(e,t){return t<=0||e.nuit<=0?e:{...e,haut:he(e.haut,VC(e.haut),oB(t))}}function aQ(e,t,n){const o=NC(e),{trou:r}=t;let s=he(o.haut,bt("#F2D6CC"),n*Ir.force),i=he(o.bas,bt("#F7E4DC"),n*Ir.force*.8),a=he(o.encre,bt("#5C1A10"),n*Ir.encre);s=he(s,bt("#D9D7CF"),r*.9),i=he(i,bt("#E6E4DD"),r*.7),a=he(a,bt("#0B0B07"),r);const c=Df(e),u=Ct.contraste*(1+.6*r)*(1-Px(t))*(1+(qt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=he(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,oQ),bas:f(o.bas,i,rQ),encre:f(o.encre,a,zC),soleil:o.soleil,contraste:u,hautJour:s}}function jh(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function U5(e,t){const n=jh(e),o=jh(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const cQ=NC(Nh.midi).haut;function Ag(e,t){const n=(jh(e.haut)+.05)/(jh(cQ)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-qt.suit*(1-Q5(o)/Q5(t))}function Q5(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const WC=.28,lQ=.163;function HC(e){return 1-qt.teinte*Math.min(1,Math.max(0,e))}function pr(){const e=df(),t=JC(il(O.heure,{trou:0,defi:O.etats.defi},0,e),e),n=Ag(t,WC)/HC(t.nuit);return bt(_e).map(o=>Math.min(255,Math.round(o*n)))}function uQ(e,t){const n=((e+t)/qt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const io=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function fQ(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Px(e){const{paliDefi:t,paliDedale:n}=Ct;return e.defi*(t+(n-t)*(e.dedale??0))}const Tx=667,Bf=375,YC=16,Gi=Math.ceil(Math.max(YC,de.trait.long)*de.rouge.couchee*1.3)+4,XC=4,dQ=Math.max(YC,de.trait.long*1.5)+4;function hQ(e){return 1+de.profondeur*(e-.5)}const pQ=Math.ceil(de.gouttes*2*(1+de.rideaux.part)),kg=10,Gh=31,Hn=(()=>{const e=ci(Gh),t=ci(Gh+2);return Array.from({length:pQ},()=>{const n=de.trait.court+e()*(de.trait.long-de.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(de.plans-1,Math.floor(s*de.plans)),kz:hQ(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function mQ(){const e=Hn.length,t=ci(Gh+1),n=ci(Gh+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:KC(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function KC(e){return de.coups.tous*60*(.5+e())}const O={defile:0,image:0,heure:Ct.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:ci(Ct.graine+1),allure:Ct.allureCalme,largeur:Tx,hauteur:Bf,pouvoirs:{bleu:0,rouge:0},pluie:mQ(),couloirs:Oq(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Cg(e=Date.now()){const t=e/1e3/Ct.duree;Lg=Eg!==void 0?Eg:gQ()?Nh.minuit:null,O.heure=Lg??t%1,O.jours=Math.floor(t)%qt.lunaison}let Lg=null,Eg;function Goe(e,t=Date.now()){Eg=e,Cg(t)}function gQ(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function ZC(e){const{monte:t,tient:n,retombe:o}=Ir;return e<0?0:e<t?Bo(e/t):e<t+n?1:1-Bo((e-t-n)/o)}function yQ(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:H.active||H.injecting||l.injecting||z3()?1:0,dedale:z3()?1:0}}function bQ(){const e=O.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});O.vols.push({x:O.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function xQ(e,t){const n=O.hauteur,o=io[e],r=Bx(n)[e].pts,s=iL(t+O.defile*o.vit,Rx(e,n))/(n/Bf);return r[Math.min(r.length-1,Math.round(s/2))].y}function vQ(){const e=O,t=ci(Ct.graine+2+l.defisGagnes),n=cn.plan,o=[.7,1,1.4][n],r=e.largeur*cn.depuis,s=Math.ceil((cn.oiseaux-1)/2)*12*o,i=Array.from({length:cn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:xQ(n+1,r-m*cn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Tx*(1-cn.depuis)+40+s),u=Math.round(cn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*cn.cime,duree:u,oiseaux:i}}function MQ(e,t,n){const o=n-t.rang*cn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Bo(r*3),c=cn.serre+(1-cn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(cn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Bo(o/14)*Bo((e.duree-o)/10)}}function wQ(){const e=O;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!oe()&&(e.feteAttente=cn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!ox()?vQ():e.fete&&++e.fete.age>cn.etale+e.fete.duree&&(e.fete=null)}function AQ(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Ct.allureCalme}function kQ(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function eL(e,t){return{lx:e+2*Gi,ly:t+XC+dQ}}function tL(){const e=Math.min(2,O.largeur*O.hauteur/(Tx*Bf));return Math.min(Hn.length,Math.round(de.gouttes*e*(1+ZD())))}function CQ(e){const t=e/de.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return de.penche+de.sautes*n}function Sg(e,t){return Bo((e-t*de.tour)/(1-de.tour))}function LQ(){const e=O.pluie,t=de.coups.largeur*(.7+.6*e.alea());e.coups.push({x:O.largeur+Gi+t*.5,w:t,a:de.coups.force*(.6+.4*e.alea()),v:de.coups.vitesse*(.8+.4*e.alea())})}function nL(e){let t=0;for(const n of O.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function oL(e){const t=de.rideaux.largeur,n=(e+O.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+O.image*7e-4)}function EQ(e,t){let o=0;for(let r=0;r<48;r++)o+=oL(e+(r+.5)/48*t);return o/48}function _m(e){const t=(e+.5)/de.plans,n=de.profondeur;return{encre:Math.min(.95,de.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function rL(){return Math.min(Hn.length,Math.ceil(tL()*(1+de.rideaux.part))+kg)}function SQ(e){const t=O,n=t.pluie,o=1/(de.fondu*60),r=kQ();for(const v of["bleu","rouge"])t.pouvoirs[v]+=Math.max(-o,Math.min(o,r[v]-t.pouvoirs[v]));const s=CQ(t.image),i=.55+.45*B6(),a=(Pb()-Z.penteMin)/(Z.penteMax-Z.penteMin),c=de.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=eL(t.largeur,t.hauteur),d=oe();!d&&--n.prochainCoup<=0&&(LQ(),n.prochainCoup=KC(n.alea));for(const v of n.coups)v.x-=v.v;n.coups.length&&(n.coups=n.coups.filter(v=>v.x+2.5*v.w>-Gi)),d&&(n.coups=[]),n.rideau+=s*1.7+de.emport*e;const h=tL(),p=EQ(-Gi,u),m=d?0:de.flotte.ampleur*.55,g=Math.PI*2/(de.flotte.rythme*60),y=rL();for(let v=0;v<y;v++){const M=Hn[v],b=Sg(t.pouvoirs.bleu,M.tour),w=Sg(t.pouvoirs.rouge,M.tour)*(1-b),A=1-b-w,C=n.x[v]*u-Gi,E=n.coups.length?nL(C):0,L=1.7*(1+2*de.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),T=s+de.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),P=1.2+M.v,R=A*L+w*i*P,B=A*(S-T*L)-w*i*c*P,$=A*(1+de.profondeur*(1.2*M.z-.6))+w,_=B+(b*de.bleu.remonte-$*de.emport)*e,F=n.x[v]+_/u,J=n.y[v]+R/f;n.x[v]=F-Math.floor(F),n.y[v]=J-Math.floor(J),n.bleu[v]=b,n.rouge[v]=w,n.couche[v]=R>.01?B/R:0;const q=de.rideaux.part*(oL(n.x[v]*u-Gi)-p);n.vis[v]=Math.max(0,Math.min(1,(h*(1+q)+kg/2-v)/kg))}}function PQ(){const e=O;e.image++;const t=1/(Ct.passage*60),n=yQ();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Ir.monte+Ir.tient+Ir.retombe&&(e.coupAge=-1)),e.allure+=(AQ()-e.allure)*Ct.lissage;const o=e.allure*(1-Ct.freinDefi*e.etats.defi);e.defile+=o,e.heure=Lg??e.heure+1/(Ct.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%qt.lunaison);const r=ox();KD(Df(e.heure),e.largeur,e.defile,r),!oe()&&e.alea()<Ct.vols/3600&&!r&&bQ();for(const s of e.vols)s.x-=.35+o*io[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),wQ(),SQ(o),Nq(e.couloirs)}let Mr=null;function Dx(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function N5(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let md=null;function Bx(e){if(md&&md.H===e)return md.plans;const t=ci(Ct.graine),n=io.map((o,r)=>{const s=fQ(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return md={H:e,plans:n},n}const TQ=14,DQ=e=>(30+150*(1-Ct.brume))*(e/375),BQ=()=>.06+.3*(1-Ct.brume);function RQ(e){return 1+Ct.flou*e.flouMul*.5}function FQ(e,t,n){const o=RQ(e),r=Dx(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])N5(i,a,h,0,n),i.fill();const c=TQ,u=DQ(n),f=BQ(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])N5(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const v=i.createLinearGradient(p,0,p+m,0);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,`rgba(0,0,0,${g})`),v.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=v,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function $Q(e,t){if(Mr&&Mr.W===e&&Mr.H===t)return Mr;const n=Dx(e,t);if(!n)return null;let o=Mr&&Mr.H===t?Mr.masques:null;if(!o){const r=Bx(t);o=[];for(let s=0;s<io.length;s++){const i=FQ(io[s],r[s],t);if(!i)return null;o.push(i)}}return Mr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Mr}let gd=null;function sL(e){if(gd&&gd.H===e)return gd.m;const t=e/Bf,n=Bx(e),o={vit:io.map(r=>r.vit),periode:io.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return gd={H:e,m:o},o}function Rx(e,t){return io[e].periode*(t/Bf)}const iL=(e,t)=>(e%t+t)%t;function Ic(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Rx(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-iL(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=wt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let Im=null;const Om=new WeakMap;function aL(e){if(!Om.has(e)){if(!Im){const t=Dx(160,160);if(!t)return null;const n=ci(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Im=t[0]}Om.set(e,e.createPattern(Im,"repeat"))}return Om.get(e)??null}const qQ=bt(oi),_Q=bt(Pl);function cL(e,t,n,o){const r=O.pluie,s=rL(),{lx:i,ly:a}=eL(t,n),c=A=>r.x[A]*i-Gi,u=A=>r.y[A]*a-XC,f=(A,C,E=1)=>{const L=c(A),T=u(A);e.moveTo(L,T),e.lineTo(L-r.couche[A]*C*E,T-C)},d=qq(),{x:h,y:p}=O.origine,m=A=>!!d?.dedans(c(A)-h,u(A)-p,Hn[A].l*Hn[A].kz),g=A=>r.bleu[A]===0&&r.rouge[A]===0,y=Dk();if(y>=1)return;const v=y>0?A=>r.vis[A]*(1-Sg(y,Hn[A].tour)):A=>r.vis[A];e.lineCap="round";for(let A=0;A<de.plans;A++){const{encre:C,epaisseur:E}=_m(A);e.lineWidth=E,e.strokeStyle=wt(o,C),e.beginPath();for(let L=0;L<s;L++){const T=Hn[L];T.plan===A&&v(L)===1&&g(L)&&!m(L)&&f(L,T.l*T.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=wt(o,C*(1-d.k)),e.beginPath();for(let L=0;L<s;L++){const T=Hn[L];T.plan===A&&v(L)===1&&g(L)&&m(L)&&f(L,T.l*T.kz,1-d.k)}e.stroke()}}for(let A=0;A<s;A++){const C=v(A);if(C<=0||C>=1||!g(A))continue;const E=Hn[A],{encre:L,epaisseur:T}=_m(E.plan),S=m(A)?1-(d?.k??0):1;S<=0||(e.lineWidth=T,e.strokeStyle=wt(o,L*C*S),e.beginPath(),f(A,E.l*E.kz,S),e.stroke())}if(O.pouvoirs.bleu<=0&&O.pouvoirs.rouge<=0)return;const M=he(o,qQ,de.pigment),b=he(o,_Q,de.pigment),w=de.bleu.point;e.strokeStyle=wt(b,de.rouge.encre),e.lineWidth=.9,e.beginPath();for(let A=0;A<s;A++)r.rouge[A]===1&&v(A)===1&&f(A,Hn[A].l);e.stroke(),e.fillStyle=wt(M,de.bleu.encre),e.beginPath();for(let A=0;A<s;A++){if(r.bleu[A]!==1||v(A)!==1)continue;const C=c(A),E=u(A);e.moveTo(C+w,E),e.arc(C,E,w,0,7)}e.fill();for(let A=0;A<s;A++){const C=r.bleu[A],E=r.rouge[A],L=v(A);if(L<=0||C===0&&E===0||(C===1||E===1)&&L===1)continue;const T=Hn[A],S=_m(T.plan),P=1-C-E,R=he(he(o,M,C),b,C<1?E/(1-C):0),B=L*(P*S.encre+C*de.bleu.encre+E*de.rouge.encre),$=T.l*(P*T.kz+E);$>.3&&(e.strokeStyle=wt(R,B),e.lineWidth=P*S.epaisseur+C*.7+E*.9,e.beginPath(),f(A,$),e.stroke()),C>0&&(e.fillStyle=wt(R,B),e.beginPath(),e.arc(c(A),u(A),Math.max(.35,w*C),0,7),e.fill())}}function IQ(e,t,n,o){const r=t.k;e.strokeStyle=wt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=O.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function OQ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=MQ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=wt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function lL(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/_c));return{sx:e*.72,sy:t*(.42-.22*o+.3*Df(n)),mx:e*.2,my:t*.2}}function UQ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function QQ(){return!!l.dlLab||ox()}function NQ(){const e=oe()?0:ZC(O.coupAge),t=il(O.heure,O.etats,e,df());return[...t.bas,...t.encre,255*Px(O.etats),...C_(l,zU())]}function jQ(e){return e<.7?Bo(e/.7):Bo((1-e)/.3)}function uL(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Oc(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=uL(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,wt(r,.55*Ct.brume*jQ(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function GQ(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),cL(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function zQ(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=uL(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Oc(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function VQ(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=io[n],d=O.defile*f.vit,h=he(r,s,Math.min(1,i*f.prof));if(a){const w=sF(n,o);if(w<=0)return;Ic(e,t,n,d,h,0,w),Oc(e,f,c,u,r,w);return}const p=sL(u),m=u/rg,g=rF(n,o,c,u,d_(p,n)*m);if(!g)return;if(g.sec){Ic(e,t,n,d,h),Oc(e,f,c,u,r);return}const y=ye.monts,v=he(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=he(r,s,Math.min(1,i*f.prof*(1+y.perle))),b={i:n,dec:d,per:Rx(n,u),crete:w=>f_(p,n,w/m)*m,perle:M,grain:null};Ic(e,t,n,d,v,0,1,w=>$_(w,c,u,{...b,grain:aL(w)},g)),Oc(e,f,c,u,r,g.brume)}function fL(e,t,n,o,r,s,i,a){const c=O,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:v,soleil:M,contraste:b}=r,w=e.createLinearGradient(0,0,0,o);w.addColorStop(0,wt(g)),w.addColorStop(1,wt(y)),e.fillStyle=w,e.fillRect(0,0,n,o);const A=Df(c.heure),{sx:C,sy:E,mx:L,my:T}=lL(n,o,c.heure);if(A<.99&&(e.fillStyle=wt(he(y,M,(1-d*.7)*(1-h*.6)),.7*(1-A)),e.beginPath(),e.arc(C,E,46*p,0,Math.PI*2),e.fill()),m>.01&&qt.lueur>0){const P=qt.lueurPortee*p,R=e.createRadialGradient(L,T,6*p,L,T,P);for(let B=0;B<=8;B++)R.addColorStop(B/8,wt(P0,.55*qt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=R,e.fillRect(L-P,T-P,P*2,P*2)}const S=he(y,v,Math.min(1,b*1.7)*(1-d*.7));return e.fillStyle=wt(he(S,P0,m)),UQ(e,L,T,16*p,uQ(c.jours,c.heure)),e.fill(),T2(e,n,o,u,p,1),Ic(e,t,1,c.defile*.04,he(y,v,Math.min(1,b*.35)),o*.7),fB(e,n,o,u,VC(g),a,c.defile,c.image),U6(e,u,p,0,y,c.defile,f),w}const Um=8;function JQ(e,t,n,o,r,s,i){const a=O,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Df(a.heure),{sx:y,sy:v,mx:M,my:b}=lL(t,n,a.heure),w=g<.99?46*m:0,A=c>.01?16*m:0,C=he(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),L=he(he(f,d,Math.min(1,p*1.7)*(1-r*.7)),P0,c),T=qt.lueurPortee*m;return{peindre:S=>fL(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,P)=>{const R=(Math.min(Um-1,Math.floor(Math.max(0,P/n)*Um))+.5)/Um;let B=he(u,f,R);w>0&&Math.hypot(S-y,P-v)<w&&(B=he(B,C,E));const $=Math.hypot(S-M,P-b);return c>.01&&qt.lueur>0&&$<T&&(B=he(B,P0,.55*qt.lueur*c*Math.pow(1-$/T,2))),$<16*m&&(B=L),B},astres:{sx:y,sy:v,rs:w,mx:M,my:b,rl:A}}}function WQ(e,t,n){if(t<1||n<1)return;const o=$Q(t,n);if(!o)return;const r=O,s=oe(),{trou:i}=r.etats,a=Px(r.etats),c=a/Ct.paliDedale,u=s?0:ZC(r.coupAge),f=df(),d=il(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,v=eI(n,r.defile,()=>sL(n),s),M=FU()?OU(t,n,()=>JQ(o,t,n,u?il(r.heure,r.etats,0,f):d,c,i,f),s):null,b=P_(e,t,n,r.origine,JU(M?.pouls??0,s));if(b?.couvre){e.save(),D_(e,b,t,n),e.restore();return}e.save();const w=n/375,A=h*(1-Lt.defi*r.etats.defi),C=tB(A,w),E=M?.peint?jU(e,t,n,b?.sphere??null)??e.createLinearGradient(0,0,0,n):fL(e,o,t,n,d,{lueurs:C,attenue:A},{ef:c,et:i},f),L=l.gcPhase==="retour"?is():null;for(let P=0;P<io.length;P++){const R=io[P];if(L!==null)VQ(e,o,P,L,m,g,y,s);else if(!v)Ic(e,o,P,r.defile*R.vit,he(m,g,Math.min(1,y*R.prof))),Oc(e,R,t,n,m);else if(!v.parti[P]){const $=he(m,g,Math.min(1,y*R.prof)),{dec:_,opacite:F}=v,J=$5();Ic(e,o,P,_[P],$,0,F[P],null,J),J?zQ(e,o,R,m,F[P],J):Oc(e,R,t,n,m,F[P])}const B=he(m,g,Math.min(1,y*(R.prof+.25)));for(const $ of r.vols)$.plan===P&&IQ(e,$,n,B);r.fete&&r.fete.plan===P&&OQ(e,r.fete,he(m,g,Math.min(1,y*(R.prof+.25)*cn.encre))),P===0?(T2(e,t,n,C,w,.35),U6(e,C,w,1,m,r.defile,A)):P===1&&T2(e,t,n,C,w,.12)}const T=y/(1-a)*dn.encre;if(Hq(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:io.map(P=>wt(he(m,g,Math.min(1,T*P.prof)))),image:r.image}),!s){const P=he(he(m,g,Math.min(1,y*1.8)),Lh,.5*nB(C)),R=v?$5():null;R?Dk()<1&&GQ(e,o,P,R):cL(e,t,n,P);const B=he(m,g,Math.min(1,y/(1-a)*1.8));Yq(e,r.couloirs,r.origine.x,r.origine.y,$=>wt(B,$))}const S=aL(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),b){HU(e,s),WU(e,b.sphere,s);const P=ix(l,s);W_(e,t,n,b.sphere,P),B_(e,b,t,n,wt(g)),H_(e,t,n,b.sphere,P)}if(LU(e,t,n,s),i>.01){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}if(u*Ir.bords>.005){const P=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);P.addColorStop(0,"rgba(150,30,20,0)"),P.addColorStop(1,`rgba(150,30,20,${(.18*u*Ir.bords).toFixed(3)})`),e.fillStyle=P,e.fillRect(0,0,t,n)}L!==null?q_(e,t,n,L,p,m,P0,s):b&&$k(e,b,t,n),e.restore()}const P0=bt(_e),Pe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Il(){return xD(l.smokeTimer,l.agite,l.penche)}function HQ(e){const t=Math.abs(e),{min:n}=Pe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function YQ(e){const[t,n]=LD(e);return[t+Pe.recul,n*(1-Pe.recul/4)]}function XQ(e){const t=Il(),[n,o]=e==="queue"?YQ(t.queue):ED[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function j5(e,t,n,o,r){const[s,i]=XQ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function KQ(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),j5("queue",o.queue,Pe.vie,Pe.eventail,n);const r=HQ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Pe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Pe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);j5(r.de,o.filPointe,i,a,n)}function al(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Fx(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function dL(e){const t=Pe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function hL(e){return 1-Fx((al(e)-dL(e))/Pe.bascule.fondu)}function pL(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function ZQ(e){return Fx(pL(e))}function eN(){const e=Pe.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=dL(n);if(al(n)<o)continue;n.defait=!0;const r=n.large??Pe.eventail,s=e.chance*(r/Pe.eventail)*(n.dePointe?Pe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=mL(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Pe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Pe.eventail)*Math.max(e.col,gL(n))-i),a:ep*(n.life/n.maxLife)*e.densite,fondu:Pe.bascule.fondu*n.maxLife,avance:(al(n)-o)/Pe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function tN(e){return Math.min(1,(e.debut??Pe.bascule.debut)+(e.avance??0)*Pe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function nN(e){return O.pluie.coups.length?nL(e+(O.largeur-l.width)/2):0}function oN(){if(oe())return;const e=Pe.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?tN(n):al(n),e.depart),r=nN(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Pe.coup.agite*r)*i*o,n.x-=Pe.coup.etire*r*o,n.bulle){const a=Fx(pL(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function mL(e){const t=e.large??Pe.eventail,n=e.dePointe?Pe.pointe.trait:Pe.trait;return(n+(t-n)*Math.pow(al(e),Pe.courbe))*gL(e)*(1-Pe.bascule.amincit*(1-hL(e)))}function rN(e,t){const n=Pe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function gL(e){const t=Pe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(al(e),t.depart)*(2*r-1)}function sN(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let v=y.x-g.x,M=y.y-g.y;const b=Math.hypot(v,M);b<1e-6?(v=-1,M=0):(v/=b,M/=b);const w=r[m],A=mL(w)/2;s.push([w.x-M*A,w.y+v*A]),i.push([w.x+M*A,w.y-v*A])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Et=At;function yL(e,t){const n=Et;Et=e;const o=t();return Et=n,o}function Ho(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Lb(e),s=Eb(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Et;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Et=h/n;const p=t();return l.birdX=f,l.birdY=d,Et=h,p}function bL(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return wh(l.birdX,l.birdY,Et,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return wh(l.birdX,l.birdY,Et,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Et+n)*(Et+n)}function xL(){const{birdX:e,birdY:t}=l,n=Et*.7;return[[e,t],[e-Et,t],[e+Et,t],[e,t-Et],[e,t+Et],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function $x(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??me,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of xL())if(L2(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||L2(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function iN(e){const t=M6(e);for(const[n,o]of xL())if(L2(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function qx(e){return uf(e,l.height).some(([t,n,o,r])=>wh(l.birdX,l.birdY,Et,t,n,o-t,r-n))}function G5(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Et+t)*(Et+t)}function aN(e,t){return wh(l.birdX,l.birdY,Et,e.x-t,(e.y??0)-t,t*2,t*2)}function vL(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??me;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Be()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Be()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function cN(){pi("ramassable");const e=l.width+22;l.relic={x:e,y:vL(e,13),s:13,bob:0,rot:0}}function lN(){pi("ramassable");const e=l.width+22;l.braise={x:e,y:vL(e,11),s:11,bob:0,rot:0}}const Pg={taille:15,pousse:2.4};function uN(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Pg.taille}function fN(e){if(!Ho(e,()=>bL(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=At+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Jr(e),e.vx0=r*Pg.pousse,e.vy0=s*Pg.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function dN(){if(l.svPhase==="none"){kb(l)||(l.svTimer--,l.svTimer<=0&&hN());return}l.svT++,l.svPhase==="salve"&&l.svT>=ln.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=ln.repit&&(l.svPhase="none",l.svT=0,cf(l,"sv"))}function hN(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,$a(),ap()}function pN(){return l.svPhase==="repit"}function mN(e){return Math.max(ln.intervalleMin,Math.round(e/ln.cadence))}function gN(){return Math.max(ln.mecheMin,e8(Qn(ln.pres,ln.loin)))}function yN(e){const t=e<ln.carrees,n=t?e/ln.carrees:(e-ln.carrees)/(1-ln.carrees),o=n<ln.gigognes?"gigogne":n<ln.gigognes+ln.muettes?"muette":"simple";return{carree:t,variante:o}}function bN(e,t,n,o,r=ln.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function xN(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const z5={meche:gN,hauteur:(e,t)=>bN(e,xN(),t,l.height-t)};function vN(){pi("decor");const{carree:e,variante:t}=yN(Be());e?Rd(t,z5):Bd(t,z5)}function MN(){l.bouOn=!1,l.bouT=0,l.bouPh=0,QD()}function wN(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=Z.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function ML(){Jb()&&wN()}function Tg(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function AN(e){return yL(Z.r,()=>Ho(e,()=>e.t==="gate"?$x(e):qx(e)))}function wL(e){const t=e.w??me,n=Q(l.birdX,e.x,e.x+t),o=e.t==="couloir"?uf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=Q(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function _x(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:gT})}function kN(e){const[t,n]=wL(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Sb(Math.atan2(n-l.birdY,t-l.birdX),.75),u0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function CN(e,t){const n=e.w??me,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(B8(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function AL(e,t){const[n,o]=wL(e),r=t.length;e.t==="couloir"?J2(e,t):CN(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),IM(a.x,a.y??0),IM(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;u0(n,o,s,0,1),Sb(Math.atan2(o-l.birdY,n-l.birdX),1),Tb(n,o,Z.trophMur),_x(Z.ptsMur,n,o)}function LN(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Jr(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*Z.r,s=l.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;Sb(Math.atan2(n,t),i?.6:.25),u0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Tb(r,s,Z.trophObjet),_x(Z.ptsObjet,r,s))}function EN(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||Vr(t)||hr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&AN(t)&&kN(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=Z.r+Tg(t);r>=s||LN(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function SN(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function PN(){const e=ID().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||Vr(o)||hr(o)||!SN(o))continue;if(o.t==="couloir"||o.t==="gate"){yL(t,()=>Ho(o,()=>o.t==="gate"?$x(o):qx(o)))&&AL(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Tg(o))continue;if(i<t*Z.popDetruit){o.dead=!0,u0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Tb(o.x,o.y??0,Z.trophObjet),_x(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Jr(o),o.tnTouche=1;const a=1-i/(t+Tg(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,Z.popRepit),Db(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;u0(l.birdX+Math.cos(r)*Z.r,l.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function TN(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Db(.4)):(l.bouPh+=Z.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/Z.dur),EN(),l.bouT<=0&&(l.bouOn=!1,PN())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&AL(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));UD()}function DN(){l.slowWave=$t.dur,l.slowGraine=Math.random()}function cl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function zh(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=$t,a=l.height,c=cl(e/i)*cl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function kL(e){const{veines:t,veineL:n}=$t,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function CL(){return $t.dur-l.slowWave}const BN=new Set(["mote","dislo","bcercle","betoile","batt"]);function LL(e,t,n,o){return cl((l.width-e)/n)*cl(t/o)}function RN(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||BN.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of os(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??me),a=LL(o.x,i,$t.ecluseAmont,$t.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??me,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=V5(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Xi(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:V5(r,i,c)})}return{ecluses:t,cailloux:n}}function V5(e,t,n){const o=n+$t.caillouPad;return LL(e,t,o*$t.caillouAmont,o*$t.caillouAval)}function Dg(e,t,n,o,r){return e<t?cl(1-(t-e)/o):e>n?cl(1-(e-n)/r):1}function Bg(e,t,n){const o=$t;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*Dg(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*Dg(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Ix(t,r,n)}}function FN(e,t,n){const o=(e+t)/n-t,r=Math.min(o,$t.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Ix(e,t,n){const o=$t;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Dg(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function EL(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=$t,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function $N(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=$t,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function qN(e){const{seedRate:t,moteMax:n,seedSpeed:o}=$t,r=$N(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=CL();let p=f;for(let v=0;v<3;v++)p=f-zh(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+zh(p,u,h),y=Bg(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:EL(kL(p),m,h)*Ix(u,f+y.y-g,e)})}}function _N(e,t){const{caillouPousse:n,caillouPousseR:o}=$t;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function IN(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=$t,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=CL();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=kL(g.ligne),v=Bg(g.ligne+zh(g.ligne,g.hx,m),g.hx,t),M=FN(h*(u+(f-u)*y)*v.vite,p,v.serre),b=M.u;let w=g.hx+b,A=g.x+b;const C=w>l.width;C&&(w-=l.width,A-=l.width);const L=Bg(g.ligne+zh(g.ligne,w,m),w,t).y-g.hy,T=C?L:Math.max(-2,Math.min($t.glisse,L));g.y+=T,g.x=A,g.hx=w,g.hy+=T,g.lum=EL(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,P=g.y-l.birdY,R=S*S+P*P;if(e&&R<d&&R>.01){const B=Math.sqrt(R),$=(1-B/r)*s;g.vx+=S/B*$,g.vy+=P/B*$}e&&_N(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Ix(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function ON(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=RN();e&&(qN(t),l.slowWave--),IN(e,t)}function J5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const SL=2*Ee.aller+Ee.tenue,UN=Math.max(SL,Ee.retard+1);function QN(e){return e<0||e>=SL?0:e<Ee.aller?J5(e/Ee.aller):e<Ee.aller+Ee.tenue?1:1-J5((e-Ee.aller-Ee.tenue)/Ee.aller)}function NN(e){const t=Math.hypot(1,Ee.haut);return[e*Ee.portee/t,-.35*Ee.portee/t]}function Vh(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=QN(s),[a,c]=NN(r);return[e+(a-e)*i,t+(c-t)*i]}function jN(e){return e<0?oi:Pl}const GN=9;function zN(e){l.smoke.push({x:l.birdX+e*GN,y:l.birdY-2,vx:e*Ee.elan,vy:-1.6*Ee.monte,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,pouvoir:e})}function W5(e,t){return e<0?-1:(e===Ee.retard&&zN(t),e+1>=UN?-1:e+1)}function VN(){if(l.apercu)return;const e=Vb()||Dh(l.pretBleu,l.slowGauge,l.slowActive),t=Jb()||Dh(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:W5(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:W5(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}const PL=Math.PI/180;function So(e,t=0,n=1){return e<t?t:e>n?n:e}function H5(e){const t=So(e);return t*t*(3-2*t)}function Lp(e=Ge.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Gt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return So(1-(o-n)/Math.max(1,r-n))*t.fade}function JN(e){return Ge.loin*Math.pow(Ge.pres/Ge.loin,So(e))}function TL(){if(l.apercu)return 0;if(l.tnPhase==="warn")return Ge.pressent*Math.min(1,l.tnWarn/Pd);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(Ge.pressent+(1-Ge.pressent)*Lp())}function DL(e=!1){return e?TL():l.peur.effroi}function WN(e,t,n=!1){const o=DL(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Gt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return BL(e,t,a/u,c/u,o)}function BL(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const Iu=["Non","!"],Jh=.3,RL=5,FL=3.5,$L=mb,tr=3,Y5=56,X5=20;function Rg(e,t,n,o){return e*(t+n+o*Jh)+Math.max(0,e-1)*2*o*Jh}function HN(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*Jh,i:1}),s+=t+n+3*o*Jh;return r}function qL(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function K5(e){if(Math.cos(e)<-.9)return!1;const t=$L+qL(e,Y5,X5)+Ge.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=tr+Y5/2,s=tr+X5/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function YN(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*Ge.eventail*PL;let c=a;if(!K5(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&K5(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function XN(e=Math.random){const{peur:t}=l;t.effroi+=(TL()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=Lp();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/JN(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<Ge.maxi&&YN(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<Ge.duree)}}function KN(e,t,n,o){const r=So(e.age/Ge.duree),s=1+Ge.grossit*e.p,i=Ge.corps*s,a=t*s+2*RL,c=i+2*FL,u=1-Math.pow(1-r,3),f=H5(e.age/5),d=$L+qL(e.a,a,c)*f+Ge.elan*e.loin*u;return{x:So(e.x+Math.cos(e.a)*d,tr+a/2,n-tr-a/2),y:So(e.y+Math.sin(e.a)*d,tr+c/2,o-tr-c/2),l:a,h:c,corps:i,echelle:f*(1+Ge.rebond*Math.sin(Math.PI*So(e.age/11))),rot:e.penche*Ge.penche*PL*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-H5((r-.6)/.4))}}function ZN(e){return e<=0?0:e<.34?1:e<.67?2:3}function _L(e,t,n,o){const r=Ge.corps+2*FL,s=t-18-r<tr,i=e+12+n>o-tr;return{x:So(i?e-12-n/2:e+12+n/2,tr+n/2,o-tr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const ej=RL;function tj(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=So(r-c-5,0,7);if(u<1.5)return null;const f=a?So(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:So(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function T0(e,t=0,n=1){return e<t?t:e>n?n:e}function Qm(e){const t=T0(e);return t*t*(3-2*t)}function nj(){return l.injecting||l.dlLock?0:Lp(Bt.portee)}function oj(e){return Bt.videLoin*Math.pow(Bt.videPres/Bt.videLoin,T0(e))}function rj(e){return Bt.cadLoin*Math.pow(Bt.cadPres/Bt.cadLoin,T0(e))}function sj(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Gt()*1.5,r-mb),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function ij(){return Math.floor(Bt.plafond*l.avale.entree)}function aj(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=nj();o>0&&n.entree===0&&(n.entree=l.souffle);const r=ij(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/oj(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=Bt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/rj(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<Bt.maxi&&(n.charge=Math.max(0,n.charge-1),sj(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Bt.chute)}function cj(e){const t=T0(e.age/Bt.chute),n=Gt()*tn.dessin*.7,o=Bt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Bt.tours*2*Math.PI*Math.pow(r,1.2),a=Qm(e.age/5)*(1+.3*Math.sin(Math.PI*T0(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=mb+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:Bt.corps*(1+Bt.grossit*e.q),echelle:a*(1-.85*Qm((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Qm((t-.82)/.18)}}function IL(e){return`−${e}`}function lj(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-Bt.corps,o),texte:IL(t.perdu)}}function Ox(e,t=0,n=1){return e<t?t:e>n?n:e}function OL(){return Gt()*tn.dessin*1.3}function uj(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=OL()+$n.plein,o=Math.max(n+1,$n.portee*Gt());return Math.pow(Ox(1-(t-n)/(o-n)),$n.monte)*e.fade}function fj(e){const t=l.happe;t.age++;const n=uj(),o=n>t.e,r=o?$n.tension:$n.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-$n.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Ox(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const dj=-3;function hj(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-dj,g=h,y=Math.hypot(m,g)||.001,v=p*Math.pow(Math.max(0,(m*t+g*n)/y),$n.partie)*Math.min(1,y/8);let M=o*$n.longueur*v;if(M>0){const A=Math.max(0,r-s-$n.marge-(d*t+h*n));M=A*(1-Math.exp(-M/Math.max(.1,A)))}let w=-(m*c+g*u)*$n.pince*f*v*(.4+.6*Ox(M/10));return w-=$n.courbe*M*M/28,a||(w+=$n.onde*f*v*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*w,h+n*M+u*w]}}function pj(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return hj({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:OL(),age:o.age,reduit:t})}const mj=9;function gj(){l.serieAge=0,NF()}function yj(){l.smoke.push({x:l.birdX-mj,y:l.birdY,vx:-1.6,vy:0,life:Ee.vie,maxLife:Ee.vie,r0:Ee.taille,a:Ee.encre,derive:Ee.emporte,gonfle:Ee.taille*Ee.gonfle,porte:!0})}function bj(){const e=l.serieAge;e<0||(e%fm.ecart===0&&yj(),l.serieAge=e+1>(fm.bouffees-1)*fm.ecart?-1:e+1)}function xj(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function vj(e){const t=(e%Zt.cadence+Zt.cadence)%Zt.cadence/Zt.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Mj(e){return 1+Zt.ampleur*vj(e)}const Z5=8;function wj(e){const t=[];for(const n of[0,Zt.anneau*Zt.second]){const o=(e-n)/Zt.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Z5+(Zt.rayon-Z5)*r,encre:Zt.encre*(1-xj(o)),trait:Zt.trait*(1-.6*o)})}return t}const Aj=Math.ceil(Zt.anneau*(1+Zt.second));function UL(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const e4=8;function kj(e){const t=e/In.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:e4+(In.rayon-e4)*n,encre:In.encre*(1-UL(t)),trait:In.trait*(1-.6*t)}}function Cj(e){return e<0||e>=In.rentre?null:UL(e/In.rentre)}function Lj(e){return e>=In.yeuxApres&&e<In.yeuxApres+In.yeux}const Ej=Math.max(In.anneau,Aj,In.rentre,In.yeuxApres+In.yeux);function Nm(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function QL(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=mh;if(e<t){const g=Nm(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*Nm(h),a:f*(h<d?1:1-Nm((h-d)/(1-d)))}}function Sj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Pj(){if(Sj())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const lc=[];function Tj(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function NL(){const e=l.coeursPerdus;for(;lc.length>e.length;)lc.shift()?.remove();for(;lc.length<e.length;)lc.push(Tj());e.forEach((t,n)=>{const o=QL(t.age),r=lc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Dj(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>mh.elan&&(t.glisse+=mh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>QL(t.age)!==null)}(lc.length||l.coeursPerdus.length)&&NL()}function Ux(){l.coeursPerdus=[],NL(),DB()}const Bj=8;function jL(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Bj,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,v=[];let M=!1;if(r.forme==="rond"){const b=p/2,w=b*b;for(let A=Math.max(0,Math.floor(g-b));A<=Math.min(n-1,Math.ceil(g+b));A++)for(let C=Math.max(0,Math.floor(m-b));C<=Math.min(t-1,Math.ceil(m+b));C++){const E=A*t+C;(C-m)**2+(A-g)**2>w||!c(E)||(a[E]=y,v.push(E))}}else{M=s()<(r.long??.6);const b=Math.max(1,Math.round(M?p*.45:p*.75)),w=Math.max(1,Math.round(M?p:p*.75)),A=m-Math.floor(b/2),C=g-Math.floor(w/2);for(let E=Math.max(0,C);E<Math.min(n,C+w);E++)for(let L=Math.max(0,A);L<Math.min(t,A+b);L++){const T=E*t+L;c(T)&&(a[T]=y,v.push(T))}}u.push(v),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,v=1/0,M=-1/0,b=-1/0;for(const L of h){const T=L%t,S=Math.floor(L/t);m+=T,g+=S,T<y&&(y=T),S<v&&(v=S),T>M&&(M=T),S>b&&(b=S)}const w=h.length||1,A=m/w+.5,C=g/w+.5;let E=0;for(const L of h){const T=Math.hypot(L%t+.5-A,Math.floor(L/t)+.5-C);T>E&&(E=T)}return{pixels:h,cx:A,cy:C,rayon:E+.5,x0:y,y0:v,x1:M,y1:b,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Rj(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const Fj=2;function GL(e,t=1024){const n=Fj,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function $j(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Fg(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set($j(e,t,n,o,r)),i.putImageData(a,0,0),s}function zL(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Nd=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function qj(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Qe.lancer*(1-Math.exp(-r/Qe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Nd(1-o/Qe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Nd(o/.14),Nd((1-o)/.45))}}function VL(e){return e*Qe.ecart}function _j(e){return VL(Math.max(0,e-1))+Qe.effrite+Qe.vie[1]}const Ij={cote:40,haut:220,bas:20};function jm(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Wh=new Set;function Oj(){for(const e of Wh)e.boucle.stop(),e.cv.remove();Wh.clear()}function Uj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function JL(e,t,n){if(Uj())return!1;const o=nC(e,Ij);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=jL(a,i,o.ch,f,{forme:"rond",petite:Qe.petite*s,grande:Qe.grande*s},Math.random),h=zL(a,i,f,o);if(!h||!d.length)return!1;const p=GL(d),m=Fg(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,P)=>{const R=S.cx/s,B=S.cy/s,$=Rj(S.cy,o.lignes),_=o.lignes[$],F=_?(_.haut+_.bas)/2/s:B,J=(o.gauche+o.droite)/2/s,q=Math.atan2(B-F,R-J)+(Math.random()-.5)*.8,Y=Qe.eclat[0]+Math.random()*(Qe.eclat[1]-Qe.eclat[0]),N=Math.max(1.2,2*S.rayon/s),W=Nd((N-Qe.petite)/Math.max(.5,Qe.grande-Qe.petite));g.push({b:{x:R,y:B,d:N,depart:VL($)+Math.random()*Qe.effrite,vie:Qe.vie[0]+Math.random()*(Qe.vie[1]-Qe.vie[0]),ex:Math.cos(q)*Y,ey:Math.sin(q)*Y,vitesse:Qe.montee*(.7+.6*W)*(.85+.3*Math.random()),balance:Qe.balance*(.5+.5*W)*(.7+.6*Math.random()),rythme:Qe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[P]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,v=fn(jm("--muted"),Qe.cerne.gris),M=fn(jm("--bad"),Qe.cerne.faux),b=jm("--surface"),w=fn(b,Qe.reflet),A=fn(b,0),C=_j(o.lignes.length);let E=0;const L=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:P,place:R,faux:B}of g){const $=qj(S,E);if(!$)continue;const _=S.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const Y=P.x1-P.x0+1,N=P.y1-P.y0+1,W=Y/s*$.s,ie=N/s*$.s;r.drawImage(m,R.x,R.y,Y,N,$.x+(P.x0/s-S.x)*$.s,$.y+(P.y0/s-S.y)*$.s,W,ie)}if(y(P)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const F=$.x-.36*_,J=$.y-.4*_,q=r.createRadialGradient(F,J,0,F,J,_*.6);q.addColorStop(0,w),q.addColorStop(.6,w),q.addColorStop(1,A),r.fillStyle=q,r.beginPath(),r.arc($.x,$.y,_,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:v,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,_-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},T={boucle:null,cv:o.cv};return T.boucle=gi({step(){E+=1e3/uo;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<C?!0:(T.boucle.stop(),T.cv.remove(),Wh.delete(T),!1)},draw:L}),oC(o,n),L(),Wh.add(T),T.boucle.start(),!0}let Me=null,WL=null,Ep=0,Es=0,Sp=!1,Hh=1,$g=[],jd=0;const HL=560,YL=320,Qj=HL+YL,XL=1e3;function D0(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function Nj(e,t){nE(),Ep=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();WL=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Kc(t),s.style.setProperty("--mult-l",`${zj(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),hh.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;D0(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function jj(){return Me}function KL(e,t){Me&&(Me.classList.add("en-paire"),D0(Me,e,t))}function Gj(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&KL(t.left+t.width/2,t.top)}function zj(e){return Math.max(Kc(Math.max(1,e)).length,..._8.map(t=>Kc(t).length))}function Vj(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,D0(Me,n.left+n.width/2,n.top)}function Jj(){return WL}function Wj(){Me?.classList.add("withmult")}function ZL(e){if(Sp){Hh=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Kc(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Pp()&&(n.offsetWidth,n.classList.add("saut"))}const eE=840;function Pp(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Hj(e){Qx(),Me&&(Sp=!0,$g=[setTimeout(()=>Nx(e,!0),hh.descente+hh.lecture)])}function Qx(){for(const e of $g)clearTimeout(e);$g=[],Sp=!1,Hh=1}function Yj(e){tE(e),Qx();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Nx(e),!0)}function Nx(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++jd,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==jd)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),Sp=!1;const f=Hh;Hh=1,f>1&&ZL(f)};if(Pp()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Me!==n||r!==jd)return;const f=Math.min(1,(performance.now()-c)/eE),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function Xj(){Me?.classList.add("acquis")}function tE(e){Ep=Math.max(0,Math.floor(e))}const Kj=620;function Zj(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=FA(Ep,e),r=parseInt(n.textContent??"",10)||0;if(Es&&cancelAnimationFrame(Es),Es=0,Pp()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),t4(n,{nombre:5,retard:80,teinte:"faux"}),t4(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/Kj),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Es=a<1?requestAnimationFrame(i):0};Es=requestAnimationFrame(i)}function eG(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Pn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function t4(e,t={}){if(Pp())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Pn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Pn.min+Math.pow(Math.random(),1.6)*(Pn.max-Pn.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Pn.eclatMin+Math.random()*(Pn.eclatMax-Pn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Pn.monteeMin+Math.random()*(Pn.monteeMax-Pn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Pn.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Pn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+Pn.etalement+50)}}function tG(){if(!Me)return;const e=Me;Me=null,JL(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},XL)}function nE(){Es&&cancelAnimationFrame(Es),Es=0,Qx(),jd++,Ep=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function nG(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,D0(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,D0(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},YL)},HL)}const ot={setMult:ZL,start:Nj,toEl:Vj,origine:Jj,showMult:Wj,porterFerveur:Hj,valider:Yj,fondre:Nx,miser:tE,entamer:Zj,acquire:Xj,setValue:eG,bloc:jj,placer:KL,suivre:Gj,evaporate:tG,kill:nE,home:nG};function oE(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function n4(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const rE=e=>Math.min(5,Math.max(1,e));function sE(e){return sf(Math.round(rE(e.p)))}function iE(e){return e.mode==="ressort"?e.cible:sE(e)}function oG(e,t,n){e.v=t,e.cible=sf(Math.round(rE(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function rG(e,t){e.v=0,e.cible=t,e.mode="ressort"}function Tp(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const o4=4;function sG(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/o4;for(let i=0;i<o4;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(Tp(e,e.cible),!1):!0}function iG(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const aG=1/60;let Oe=oE(),qg=null,Ou=!1,B0=!1,_g=1,Dp=0,Ig=[],aE=()=>{},wc=null,Gm=0,r4=0,Ya=1,hs=[],nr=0;function jx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Gx=()=>Dp*Ke.repere,Uu=()=>Ke.ecart;function cG(e){te(e),Ig=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Ig.push({el:n,u:t})}}function lG(){const e=D("tiLuCorps");e&&!jx()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(Ke.vibre)}catch{}}function cE(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=Fu(e)),n&&(n.textContent=Kc(m0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${Fu(e)}, mise ${Kc(m0(e))}`)}function R0(){const e=Gx();for(const n of Ig){const o=iG(n.u,Oe.p,Ke.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/Ke.fondu),i=e-o.y*Uu();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=sE(Oe);t!==_g&&(_g=t,cE(t),lG(),aE(t))}function Gd(){qg??=gi({step:()=>sG(Oe,aG,Ke.raideur,Ke.amorti),draw:R0}),qg.start()}function Og(e){if(oG(Oe,e,Ke.elan),jx()){Tp(Oe,Oe.cible),R0();return}Gd()}function uG(e,t){const n=e-t.getBoundingClientRect().top,o=Ke.rayon,r=Math.max(-1,Math.min(1,(Gx()-n)/(o*Uu())));return sf(Math.round(Math.min(5,Math.max(1,Oe.p+o*Math.asin(r)))))}function fG(e){e.addEventListener("pointerdown",n=>{if(!(!Ou||B0)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}wc=n.pointerId,Oe.mode="tire",Oe.v=0,Ya=Oe.p,Gm=r4=n.clientY,hs=[{t:n.timeStamp,y:n.clientY}],Gd()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==wc||Oe.mode!=="tire")return;const o=n.clientY-Gm;for(Gm=n.clientY,Ya+=o*Ke.sensibilite/Uu(),Oe.p=n4(Ya,Ke.elastique),hs.push({t:n.timeStamp,y:n.clientY});hs.length>2&&n.timeStamp-(hs[0]?.t??0)>100;)hs.shift()});const t=n=>{if(n.pointerId!==wc||(wc=null,Oe.mode!=="tire"))return;if(Math.abs(n.clientY-r4)<4){rG(Oe,uG(n.clientY,e)),jx()?(Tp(Oe,Oe.cible),R0()):Gd();return}const o=hs[0],r=hs[hs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Og(s*Ke.sensibilite/Uu())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{Ou&&(Dp=e.clientHeight,lE(),R0())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!Ou||B0)return;Oe.mode!=="tire"&&(Ya=Oe.p),Oe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Ya-=o*Ke.molette/Uu(),Oe.p=n4(Ya,Ke.elastique),Gd(),nr&&clearTimeout(nr),nr=setTimeout(()=>{nr=0,Og(0)},130)},{passive:!1})}let s4=!1;function lE(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${Ke.largeur}px`),t("--repere",`${Gx()}px`),t("--lu-echelle",String(Ke.badge)),t("--cran-echelle",String(Ke.cranEchelle)),t("--cran-ms",`${Ke.cranMs}ms`),t("--jouer-d",`${Ke.bouton}px`),t("--jouer-y",`${Dp*Ke.boutonHaut}px`),t("--jouer-bord",`${Ke.boutonBord}px`)}function dG(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(s4||(s4=!0,fG(t)),aE=e,Dp=t.clientHeight,lE(),cG(n),Oe=oE(1),_g=1,B0=!1,Ou=!0,cE(1),R0(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function hG(){nr&&(clearTimeout(nr),nr=0),Oe.mode==="tire"&&Og(0),B0=!0,wc=null;const e=iE(Oe);return D("tiRoulette")?.classList.add("valide"),e}function pG(){return iE(Oe)}function mG(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function uE(){Ou=!1,B0=!1,wc=null,nr&&clearTimeout(nr),nr=0,qg?.stop(),Tp(Oe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const le=Un.vitrail,Re=AT,li=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),bo=(e,[t,n])=>li((e-t)/(n-t)),Ro=e=>{const t=li(e);return t*t*(3-2*t)},Yh=e=>{const t=li(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Ug=e=>1-(1-li(e))**3;function zm(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function gG(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=li(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const zi=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function yG(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const i4=(1+Math.sqrt(5))/2,bG=(()=>{const e=[];for(const t of[-1,1])for(const n of[-i4,i4])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Hs=e=>bG[e],zx=(()=>{const e=(r,s)=>{const i=Hs(r),a=Hs(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function fE(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const uc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],wo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Dr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Xh=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],dE=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Qu=e=>Dr(e,1/(Math.hypot(...e)||1));function a4(e,t,n,o){const r=uc(e,t),s=Math.cos(o),i=Math.sin(o);return wo(t,wo(wo(Dr(r,s),Dr(dE(n,r),i)),Dr(n,Xh(n,r)*(1-s))))}function Qg(e,t){const[n,o,r]=zx[e],s=[Hs(n),Hs(o),Hs(r)].map(c=>fE(c,t.a)),i=Qu(wo(wo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function xG(e,t,n,o,r,s){const i=Re.petale,[a,c,u]=zx[e],[f,d,h]=[Hs(a),Hs(c),Hs(u)].map(q=>fE(q,t.a)),p=(q,Y)=>{const N=Dr(wo(q,Y),.5);return Dr(N,1+(1/Math.hypot(...N)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),v=q=>[t.cx+q[0]*t.r*t.sx,t.cy+q[1]*t.r*t.sy],M=(q,Y,N)=>{const W=Qu(dE(uc(Y,q),uc(N,q)));return Xh(W,wo(wo(q,Y),N))<0?Dr(W,-1):W},b=Math.floor(zi(e+.5)*3)%3,[w,A,C]=b===0?[f,d,h]:b===1?[d,h,f]:[h,f,d],E=Qu(uc(A,w)),L=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*zi(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*zi(e+.8)));let T=i.angle*o+L;Math.hypot(...a4(C,w,E,.1))<Math.hypot(...C)&&(T=-T);const S=q=>{const Y=uc(q,w),N=uc(Y,Dr(E,Xh(Y,E)));return a4(wo(q,Dr(N,i.pointe*s+i.effile*o)),w,E,T)},[P,R,B,$,_,F]=[f,d,h,m,g,y].map(S),J=(q,Y,N)=>({pts:[v(q),v(Y),v(N)],n:M(q,Y,N)});return{faces:[J(P,$,F),J($,R,_),J(F,_,B),J($,_,F)],bord:[P,$,R,_,B,F].map(v),bord0:[f,m,d,g,h,y].map(v),n:Qu(wo(wo(f,d),h))}}function hE(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function c4(e){return 1-(1-Ro(bo(Math.min(e,le.monte[1]),le.monte)))**1.65}function Ol(e,t){const n=c4(t),o=1-n,r=Math.min(t,le.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:le.rayonLache+(e.rayon-le.rayonLache)*Yh(bo(t,le.serre)),sx:1,sy:1,a:.03*r+2.4*c4(r)}}function l4(e,t){if(t<0||t>=le.casse)return null;const n=Ol(e,t);return{x:n.cx,y:n.cy,r:n.r}}function u4(e,t){const n=Ol(e,t);return[n.cx,n.cy]}const Bp=e=>e-le.pose[0];function Ng(e){const t=Bp(e);if(t<=0)return 0;const n=e-(le.casse-2*Re.souffle.periode);return Ro(t/Re.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Re.souffle.periode))}function vG(e,t){const n=Bp(t),o=n<=0?0:Ro(n/Re.murmure.entree);let r=0,s=0,i=0;for(const a of Re.murmure.vagues){const c=a.tour*n+a.ph,u=Qu([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Xh(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Re.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function MG(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function wG(e,t){const n=ph,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function AG(e,t){const n=le.escortes,[o,r]=e.p0,s=wG(n,t),i={...Ol(e,le.pose[1]),cx:o,cy:r,r:le.rayonLache},a=c=>{const u=Qg(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return zx.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:le.pose[0]+(le.pose[1]-le.pose[0])*u/(n-1),col:s[u]}))}function pE(e,t,n,o){const r=Bp(o),s=Ro((o-t.arrivee)/12),i=.42+.58*Yh(bo(o,le.ferme)),a=Ug((o-t.arrivee)/Re.nait),c=(Re.petale.min+(1-Re.petale.min)*Ng(o))*s,u=xG(t.f,n,s,c,r,s),f=u.bord0.reduce((y,v)=>[y[0]+v[0]/6,y[1]+v[1]/6],[0,0]),[d,h,p]=vG(u.n,o),m=1+(Re.souffle.ampl*Ng(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Re.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Re.retrait*i*a+p*s*n.r*n.sy];if(e){const y=Ro(r/Re.chaos.entree)*s;u.faces.forEach((v,M)=>{const b=v.n[2]<0,w=t.f*4+M,A=.6*Math.sin(r*(.05+.04*zi(w))+6.28*zi(w+.3))+.4*Math.sin(r*(.11+.05*zi(w+.7))+6.28*zi(w+.9)),C=Math.max(0,A-Re.chaos.seuil)/(1-Re.chaos.seuil)*y*Re.chaos.ecart,E=[(v.pts[0][0]+v.pts[1][0]+v.pts[2][0])/3,(v.pts[0][1]+v.pts[1][1]+v.pts[2][1])/3];let L=E[0]-f[0],T=E[1]-f[1];(M===3||Math.hypot(L,T)<.5)&&(L=f[0]-n.cx,T=f[1]-n.cy);const S=Math.hypot(L,T)||1,P=L/S*C,R=T/S*C;(b?e.dos:e.devant).push({pts:v.pts.flatMap(B=>{const $=g(B);return[$[0]+P,$[1]+R]}),col:t.col,a:li(2*a),dos:b})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function kG(e,t,n){const o={dos:[],devant:[]};if(n>=le.casse||!e.escortes.length)return o;const r=Ol(t,n);for(const s of e.escortes)n>=s.arrivee&&pE(o,s,r,n);return o}function CG(e,t,n){const o=le.casse-1,r=Ol(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=pE(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function LG(e){const t=Re.feuille;e.t++;const n=Ro(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Re.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function mE(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function EG(e,t){const n=Re.rond;e.touche&&(e.x-=e.vent*Ro(e.t/45));const o=mE(e),r=o.length;for(let w=0;w<r;w++){const A=o[w],C=o[(w+1)%r];o.push([(A[0]+C[0])/2,(A[1]+C[1])/2])}let s=0,i=null;for(const w of o){const A=t.r-Math.hypot(w[0]-t.x,w[1]-t.y);A>s&&(s=A,i=w)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,v=i[1]-e.y,M=d*c+g*h,b=d*u+g*p;e.spin+=n.rotation*n.spin*(y*b-v*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function SG(e,t,n,o){const r=Bp(n);if(n>=le.casse||r<=10)return;const s=Re.miette,i=n-(le.casse-2*Re.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Re.souffle.periode===Re.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=Ol(t,n),u=1+Re.souffle.ampl*Ng(n),f=e.escortes.filter(d=>n>=d.arrivee&&Qg(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Qg(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function PG(e,t,n,o,r){Number.isFinite(o)&&SG(e,n,o,r),o===le.casse&&e.escortes.length&&CG(e,n,r);for(const i of e.feuilles)LG(i),e.rond&&EG(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Re.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function TG(e,t){const n=[];for(const o of e.feuilles){const r=mE(o).flat(),s=gG(o.teinte,o.col,Ro(o.t/20));n.push({pts:r,col:s,a:li((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:yG(o.x,o.y,o.s,o.rot),col:o.col,a:li((t.hauteur-6-o.y)/40)});return n}function DG(e,t,n,o){const r=hE(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<le.casse){if([s.cx,s.cy]=u4(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<le.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<le.monte[0]?[0,0]:[-.3,-.9],s.peur=t<le.monte[0]?.35*bo(t,[0,le.ferme[1]]):0,t>=le.monte[0]&&t<le.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*bo(t,[le.monte[0],le.arret[0]]))),t>=le.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=le.elan[0]){const v=Yh(bo(t,le.elan));s.th=n.th+zm(n.th,r.thTouche)*v,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),b=Math.sin(s.th),w=[s.cx-8*M,s.cy-8*b],A=[w[0]-M*4*v-b*6*v,w[1]-b*4*v+M*6*v];let C=A;if(t>=le.touche[0]){const E=Ug(bo(t+1,le.touche));C=[A[0]+(r.touche[0]-A[0])*E,A[1]+(r.touche[1]-A[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=le.touche[1]&&(s.peur=.6*Ro(bo(t,[le.touche[1],le.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=u4(r,le.casse),f=le.lance[1]-le.casse,d=le.casse+f,h=[u[0],u[1]+Re.pese/2*f*f],p=v=>r.thTouche+zm(r.thTouche,Math.PI/2)*(1-.88**v),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const v=t-le.casse;m.cx=u[0],m.cy=u[1]+Re.pese/2*v*v,m.th=p(v),m.sx=1,m.sy=1}else{const v=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),b=Math.max(1,M-a),w=(M-a)*Math.cos(.45*v)*Math.exp(-v/7),A=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-v/14);let E=c+C*((A-c)*Math.cos(.24*v)+.22*Math.sin(.24*v));const L=Yh(bo(t,le.raccord));E+=(c-E)*L;const T=a+w*(1-L);m.cx=i[0]+T*Math.sin(E),m.cy=i[1]+T*Math.cos(E);const S=Math.PI/2-E;m.th=S+zm(S,p(f))*.65**v;const P=w*(1-L)/b;m.sx=1+.1*Math.max(0,P)-.05*Math.max(0,-P),m.sy=1-.06*Math.max(0,P)+.04*Math.max(0,-P)}const g={...o.q};if(t<le.lance[1]){const v=Ug(bo(t+1,le.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*v,r.touche[1]+(i[1]-r.touche[1])*v],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=Ro(bo(t,le.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-Ro(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const F0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),nt=(e,t,n)=>e+(t-e)*n,ft=e=>{const t=F0(e);return t*t*(3-2*t)},vt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Ac=(e,t,n=10)=>e<=0||e>=t?0:Math.min(ft(e/n),ft((t-e)/n)),f4=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,BG=e=>Math.min(f4((e%197+197)%197),f4((e%431+431)%431-14)),Rp=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function gE(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function yE(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function d4(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const eu=3,tu=20,Kh=3.5,RG=Un.debut,FG=Un.arrivee,Kr=Un.vitrail.debut,$0=Kr+Un.vitrail.duree,$G=128,bE=e=>e>=$0?e-($0-$G):e,Vx=e=>e>=Kr&&e<$0;function Fp(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Mo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Kh,ext:1,extTours:1,ondule:0,ph:0,...t}}function xs(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function q0(e,t){if(Vx(t))return DG(e,t-Kr,q0(e,Kr-1),q0(e,$0));const n=bE(t),o=Fp(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=vt(f,0,10);return xs(o,s,d,nt(24,i,ft(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Mo(s,{tours:2.5,R:2.6-.5*vt(f,0,12)}),o.peur=.3*(1-ft(f/30)),o.reg=Rp(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Ac(f,20,6);return xs(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-ft(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Mo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=ft(f/14);return xs(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Mo(s,{tours:nt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*ft((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=ft((f-9)/5);return o.q={...Mo([nt(h[0],s[0],p),nt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}xs(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Mo(s,{tours:1.5,extTours:ft(f/6),R:2.4}),o.peur=nt(.9,.2,ft(f/22)),o.reg=[0,-1],o.oG=1-.95*vt(f,26,33),o.oD=1-.95*vt(f,29,36),o}if(n<266+eu*tu){const f=n-266,d=Math.floor(f/tu),h=f%tu/tu,p=d%2?1:-1,m=c-4,g=(m-i)/eu,y=(Kh-1.5)/eu,v=ft(h/.6),M=m-g*(d+v);xs(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const b=vt(h,.6,1);return o.sx=1-.06*b,o.sy=1+.04*b,o.q=Mo(s,{tours:1.5+y*(d+v),R:nt(2.4,2.1,(d+v)/eu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+eu*tu);return xs(o,s,0,i),o.sx=1+.04*vt(u,0,6)-.05*vt(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*vt(u,1,14),o.q=Mo(s),o.reg=[0,0],o}function qG(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=d4(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:RG,v:0,pose:Fp(),fumee:[],rnd:o,vitrail:MG(),chemin:null,rndVerre:d4(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=kc(r),r}function _G(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Un.suitGeste?e.geste:e.geo.centre}function IG(e){let t=0;for(const n of e.inclins)t+=n.a*Ac(e.v-n.v0,n.d,10);return t}function xE(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function OG(e){const t=Fp(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=BG(n),t.reg=e.regard,e.reduit)return xs(t,r,0,o.tige),t.q=Mo(r,{tours:Kh}),t.rieur=e.content||e.reactions.some(g=>UG(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=IG(e),c=o.tige,u=2.1,f=Kh,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=vt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const v=ft(y/6);c+=2.5*v,t.sx*=1+.06*v}else if(y<28){const v=(y-6)/22;c+=-12*Math.sin(Math.PI*v)+2.5*(1-ft(v*4)),t.sx*=1+.07*Math.sin(Math.PI*v)}else if(y<38){const v=vt(y,28,38);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const v=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*v,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*F0(y/2)),c+=2*vt(y,0,8),t.peur=Math.max(t.peur,.75*F0(y/2)*(1-ft((y-4)/18))),u-=.3*vt(y,2,22);const v=Ac(y-22,66,14);a-=.26*v,t.oD=Math.min(t.oD,nt(1,.58,v));const M=y-26;M>=0&&M<50&&(t.doute=.55*Ac(M,50,8),t.douteY=2*ft(M/12))}else if(g.type==="penche"&&y<80){const v=Ac(y,76,16);a+=.22*v;const M=vt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const v=vt(y,34,42)+vt(y,68,76);c+=3*v,t.sx*=1+.08*v,t.sy*=1-.05*v,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Ac(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const v=vt(y,0,26);c+=2*v,t.sy*=1-.04*v,t.oG=Math.min(t.oG,1-.35*v),t.oD=Math.min(t.oD,1-.35*v),a+=.12*(vt(y,34,52)+vt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=ft(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=nt(u,1.8,m),f+=.8*m,t.sx=nt(t.sx,.965,m),t.sy=nt(t.sy,1.02,m),t.oG=nt(t.oG,.72,m),t.oD=nt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<xE(g.type))&&(t.rieur=1),xs(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Mo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function UG(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function QG(e){const t=Fp(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=ft(n/8);return t.cx=nt(r.cx,i[0],a),t.cy=nt(r.cy,i[1],a),t.th=nt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Mo(s)),t.reg=Rp(o[0]-t.cx,o[1]-t.cy),t}if(n<Un.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=ft((n-8)/48),f=gE(i,a,c,o,u),d=yE(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=nt(nt(Math.PI/2,h,ft((n-8)/10)),0,ft((u-.75)/.25));const p=vt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-ft((n-10)/16);return s&&m>0&&(t.q=Mo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function kc(e){if(e.mode==="arrivee"){const t=q0(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?QG(e):OG(e)}function Ys(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const jg=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function oa(e,t=.3){return(e.rnd()-.5)*2*t}function zd(e,t,n,o){Ys(e,[t.cx+oa(e,3),t.cy+12],n+oa(e),o+oa(e),{vie:20,r0:2.2,a:.32})}function h4(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ys(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function NG(e,t){if(e.t<Kr&&e.t%3===0){const o=jg(t);Ys(e,[o[0],o[1]+oa(e,1.5)],-.5,0)}if(Vx(e.t))return;const n=bE(e.t);n===150&&Ys(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&zd(e,t,0,1.3),(n===328||n===332||n===336)&&Ys(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function jG(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?zd(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?h4(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?zd(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&zd(e,t,.2,1),o===76&&h4(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ys(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function GG(e,t){const n=e.retourU;if(n>=9&&n<13&&Ys(e,jg(t),-1.3*Math.cos(t.th)+oa(e),-1.3*Math.sin(t.th)+oa(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=jg(t);Ys(e,[o[0],o[1]+oa(e,1.5)],-.6,0)}}function p4(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Kr:1/0;if(t===0&&!e.vitrail.choisi){const n=q0(e.geo,Kr-1),o=q0(e.geo,$0);e.chemin=hE(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=AG(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||PG(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function zG(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<xE(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=_G(e),o=e.pose,r=n==="joueur"?[0,0]:Rp(n[0]-o.cx,n[1]-o.cy);e.regard=[nt(e.regard[0],r[0],.3),nt(e.regard[1],r[1],.3)]}function VG(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Kr;if(t<Un.vitrail.ferme[1])return null;const n=l4(e.chemin,t);if(!n)return null;const o=l4(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function JG(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&p4(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=FG?(e.mode="vie",e.regard=[0,0],e.pose=kc(e)):(e.pose=kc(e),NG(e,e.pose)),p4(e)):e.mode==="vie"?(zG(e),e.pose=kc(e),jG(e,e.pose)):(e.retourU++,e.retourU>=Un.retour&&(e.mode="fini"),e.pose=kc(e),e.mode==="retour"&&GG(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,vE(e)):e.attente--))}function vE(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=kc(e)}function WG(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function ME(e,t){e.geste=t,e.gesteDepuis=e.v}function HG(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Un.retour-1;o<0?vE(e):e.attente=o}function YG(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=_e,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=_e,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=V,e.lineWidth=.4,e.stroke()),e.fillStyle=V,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=_e,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function XG(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=V,tp(e,t.queue),e.fill(),YG(e,t),e.restore()}function KG(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const b=M/h,w=gE(i,u,f,a,b),A=yE(i,u,f,a,Math.min(.999,Math.max(.001,b))),C=Rp(-A[1],A[0]),E=o.ondule*Math.sin(Math.PI*b)*Math.sin(b*7-o.ph);d.push({x:w[0]+C[0]*E,y:w[1]+C[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let b=1;b<=M;b++){const w=b/24;d.push({x:a[0]+o.pas*w,y:a[1]+o.R*Math.sin(2*Math.PI*w),devant:Math.cos(2*Math.PI*w)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=F0(1-(c-13)/60,.55,1),y=M=>d[M].helice?nt(1.3,2.4,F0((m-1-M)/10)):nt(3,2.4,M/h)*nt(1,g,Math.sin(Math.PI*M/h)),v=(M,b,w)=>{const A=d[M-1],C=d[M];e.strokeStyle=w,e.lineWidth=b,e.beginPath(),e.moveTo(A.x,A.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const b=d[M];b.helice&&b.devant||v(M,y(M),V)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const b=`rgb(${pr().join(",")})`;e.strokeStyle=b,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=V,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w)+1,b);for(let w=h+1;w<p;w++)d[w].devant&&v(w,y(w),V)}}function ZG(e,t){e.fillStyle=it;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function ez(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=V,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Vm(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=zb(t.col),e.fill(),e.globalAlpha=1}}function tz(e,t){const n=t.pose;ZG(e,t);const o=t.mode==="arrivee"&&Vx(t.t)&&t.chemin?kG(t.vitrail,t.chemin,t.t-Kr):null;if(o)for(const r of o.dos)Vm(e,r);if(KG(e,n,t.geo.K0[1]),XG(e,n),ez(e,n),o)for(const r of o.devant)Vm(e,r,jA.devant);for(const r of TG(t.vitrail,t.geo))Vm(e,r)}const qs=16,nz=30,wE=e=>Math.max(qs,Math.min(nz,Math.floor(e)));let Vt=null,xt=null,_s=null,Gg=null,zg=[0,0];function oz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Rf(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function AE(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function rz(){const e=Rf();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function kE(e,t){const n=Rf();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function CE(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?kE(t.left+t.width/2,t.top+t.height/2):null}function Zh(e){if(!Vt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=kE(e.clientX,e.clientY);t&&ME(Vt,t)}function LE(){if(!Vt)return;const e=CE(document.activeElement);e&&ME(Vt,e)}function sz(e){Vt&&WG(Vt,e.signal,CE(e.cible))}function iz(e){if(!xt||!_s)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=wE(e.top),o=Math.round(e.width+2*qs),r=Math.round(e.height+qs+n),s=`${e.left-qs}px`,i=`${e.top-n}px`;xt.style.left!==s&&(xt.style.left=s),xt.style.top!==i&&(xt.style.top=i),(xt.width!==Math.round(o*t)||xt.height!==Math.round(r*t))&&(xt.width=Math.round(o*t),xt.height=Math.round(r*t),xt.style.width=`${o}px`,xt.style.height=`${r}px`),_s.setTransform(t,0,0,t,t*qs,t*n)}function az(){const e=Vt;if(!e)return;const t=Rf();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){Ul();return}if(_s&&xt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};iz(n);const o=wE(n.top);_s.clearRect(-qs,-o,n.width+2*qs,n.height+qs+o),tz(_s,e),Gb(_s)}}function cz(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Rf(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const EE=gi({step(){Vt&&(Vt.vitrail.rond=Vt.vitrail.feuilles.length?cz():null,JG(Vt))},draw:az});function lz(){const e=Vt?VG(Vt):null;return e?{...e,x:e.x-zg[0],y:e.y-zg[1]}:null}function uz(e,t){Ul();const[n,o]=AE();zg=[n,o];const{w:r,h:s}=rz(),i=Dl()?Un.coinTel:Un.coin,a=Rf()?.r.top??125;Vt=qG({F:[e+n,t+o],K0:[i,.75],tige:Un.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:oz()}),l.spectateur=!0,xt=document.createElement("canvas"),xt.className="zspectateur",xt.setAttribute("aria-hidden","true"),document.body.appendChild(xt),_s=xt.getContext("2d"),Gg=H.ecouter(sz),document.addEventListener("pointerdown",Zh,{capture:!0,passive:!0}),document.addEventListener("pointermove",Zh,{capture:!0,passive:!0}),document.addEventListener("keydown",LE,{capture:!0}),EE.start()}function fz(e,t,n){if(!Vt)return;if(!(n>0)){Ul();return}const[o,r]=AE();HG(Vt,[e+o,t+r],n/1e3*60)}function Ul(){EE.stop(),Gg?.(),Gg=null,document.removeEventListener("pointerdown",Zh,{capture:!0}),document.removeEventListener("pointermove",Zh,{capture:!0}),document.removeEventListener("keydown",LE,{capture:!0}),xt?.remove(),xt=null,_s=null,Vt=null,l.spectateur=!1}const Kt=wT;function m4(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Jm=e=>Math.abs(e)<.001?0:e;function Wm(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Jm(t.bx*Kt.amorti),t.by=Jm(t.by*Kt.amorti),t.bs=Jm(t.bs*Kt.amorti))}function dz(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=Kt.amorti,n.by*=Kt.amorti,n.bs*=Kt.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function hz(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*Kt.biais*Math.abs(m)*i,f+=h*g*Kt.biais*Math.abs(m)*i,[u,f]}function pz(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<Kt.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+Kt.epaisseur+o.s*.5;if(a>=c+Kt.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=hz(d,h,u,f,a,c),g=m4(o);g.bx+=p*Kt.prise,g.by+=m*Kt.prise,g.bs+=Q((p*-f+m*u)*Kt.prise*Kt.tour*.02,-.08,.08)}if(a<c){const p=Math.min(Kt.sortieMax,c-a);if(r!==null){const m=m4(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const _0=e=>{const t=Q(e,0,1);return t*t*(3-2*t)},Vg=e=>1-(1-Q(e,0,1))**3;function mz(e,t){const n=Q(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const SE=2.5*rn.depassement;function gz(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(rn.etalement*Q(o,0,1))}function yz(e){const t=rn.elan*rn.trajet/(3+SE),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function bz(e,t,n){const o=e.arc;if(!o)return;const r=Q(t/rn.trajet,0,1),s=mz(r,SE),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Vg(r);const u=o.r0+(e.spin??.08)*rn.trajet*.6*Vg(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*_0((r-.6)/.4)}function PE(e){return 1-_0(e/rn.trajet)}function Jg(e){const t=(e+3)/rn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:rn.tache*Vg(t),pigment:rn.pigment*.32*(1-_0(t*.9-.1)),eclat:1-_0(t*1.5)}}const TE=e=>e+rn.diffusion;function xz(e,t){const n=rn.diffusion*.35;return _0((e-(t-n))/n)}function vz(e){const t=e/rn.bondPas;return t<=0||t>=1?1:1+rn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let bn=[],qi=null,Nu=null;function Mz(){const e=new URLSearchParams(location.search).get("defi");return Vc.find(t=>t===e)??null}function zoe(e){Nu=e}function DE(){bn=[],qi=null,Nu=Mz()}function wz(){pi("sac"),bn=Qt(Vc);const e=bn[bn.length-1];if(bn.length>1&&e===qi){const t=Be()*(bn.length-1)|0;bn[bn.length-1]=bn[t],bn[t]=e}}function Az(){return bn.length||wz(),Nu?(qi=Nu,Nu=null,bn=bn.filter(e=>e!==qi),qi):(qi=bn.pop(),qi)}const Wg={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let Jn=null,An=null,Rn=null,Tn=null,ko=null,Ht=null;const BE=1.2,RE=1.4;let e1=2.4,Hg=0,FE=0,Yg=!1,$E={x:0,y:0};function kz(){An=null}function Cz(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Vd(e,t){return`${GA} ${e}px ${t}`}function Xg(e){try{e.letterSpacing=zA}catch{}}function Lz(e,t,n,o){try{const r=Cz(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,pT));Xg(i),i.font=Vd(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*mT);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Vd(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Xg(i),i.font=Vd(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const v=[];for(let b=1;b<d;b+=y)for(let w=1;w<f;w+=y)h[(b*f+w)*4+3]>120&&v.push([w-f/2,b-d/2]);if(!v.length)continue;const M=Math.abs(v.length-o);M<g&&(g=M,p=v,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function qE(){return ph[Math.random()*ph.length|0]}function Ez(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,$E={x:e.x,y:e.y},l.shards=[])}function Sz(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of uf(o,e))t.push([r,a,c,o.w??me]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??me]),t.push([r,s+i/2,s+a,o.w??me])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:qE()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function Pz(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:Q(m,c,n-c),y:Q(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??qE()})}}function Tz(){if(!Jn)return;const e=Q(l.shards.length,170,460),t=Lz(l.injName,Jn.w,Jn.h,e);if(!t||!t.points.length){l.shards=[];return}e1=Math.max(1.6,t.step*.68),An={cx:Jn.cx,cy:Jn.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Rn=document.createElement("canvas"),Rn.width=Math.round(t.pw*BE*n),Rn.height=Math.round(t.ph*RE*n),Tn=Rn.getContext("2d"),ko=document.createElement("canvas"),ko.width=Rn.width,ko.height=Rn.height,Ht=ko.getContext("2d")}catch{Rn=null,Tn=null,ko=null,Ht=null}Pz(l.shards,t.points.length,l.width,l.height,$E);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=Jn.cx+m[0],p.ty=Jn.cy+m[1],p.keep=!0,p.cf=p.col??V,p.depart=gz(m[0],c,Math.random()),p.pose=p.depart+rn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-Jn.cy,d.x-Jn.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Hg=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Yg=QE(),FE=TE(Hg)+(Yg?0:rn.bondPas)}const Hm=new Map;function g4(e,t){const n=`${e}${t?"+":""}`;if(Hm.has(n))return Hm.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return Hm.set(n,o),o}function _E(e,t,n,o){Xg(e),e.font=Vd(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=V,e.fillText(t.txt,n,o)}function Dz(e){if(An){if(l.injPhase==="mot"){Bz(e,An);return}l.injPhase==="tirage"&&(e.save(),_E(e,An,An.cx,An.cy),e.restore())}}function Bz(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Jg(n-h.pose);if(p.pigment<=.005)continue;const m=g4(h.cf??V,!1);if(!m)continue;const g=e1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=g4("#000000",!0);if(!Ht||!ko||!Tn||!Rn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*BE,i=t.ph*RE,a=t.cx-s/2,c=t.cy-i/2,u=TE(Hg);Tn.setTransform(1,0,0,1,0,0),Tn.clearRect(0,0,Rn.width,Rn.height),Tn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=e1*Jg(n-h.pose).rayon;p<=0||Tn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=xz(n,u);f>0&&(Tn.globalAlpha=f,Tn.fillStyle="#000",Tn.fillRect(0,0,s,i),Tn.globalAlpha=1),Ht.setTransform(1,0,0,1,0,0),Ht.globalCompositeOperation="source-over",Ht.clearRect(0,0,ko.width,ko.height),Ht.setTransform(r,0,0,r,0,0);const d=Yg?1:vz(n-u);Ht.translate(s/2,i/2),Ht.scale(d,d),_E(Ht,t,0,0),Ht.globalCompositeOperation="destination-in",Ht.setTransform(1,0,0,1,0,0),Ht.drawImage(Rn,0,0),Ht.globalCompositeOperation="source-over",e.drawImage(ko,a,c,s,i)}function IE(){D("tiScoreSlot")?.classList.remove("on"),uE(),l.tapArm=!1}function Rz(){D("tawInject")?.classList.add("on")}function Fz(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function $z(){IE();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}Jn={cx:r,cy:s,w:n,h:o}}let ra=0,Uc=0,I0=!1;const qz=hh.attente;function OE(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function _z(e,t,n){return Math.floor(OE(e,t)*m0(n))}function UE(){ra&&clearTimeout(ra),Uc&&clearTimeout(Uc),ra=0,Uc=0}function QE(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function NE(){ra&&clearTimeout(ra),ra=0,!(I0||!l.injecting)&&(I0=!0,D("tiScoreSlot")?.classList.add("on"),xi.onStake(Math.floor(l.souffle),Math.max(1,l.mult),m0(pG())))}function Iz(e){I0&&ot.setMult(m0(e))}function Oz(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(dG(Iz),UE(),I0=!1,l.tapArm=!0,ra=setTimeout(NE,qz))}function y4(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function Uz(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=Q((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function b4(e){const t=lz();t&&pz(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?PE(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function Qz(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/dT);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=fT&&(l.relic=null,Sz(),uz(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)y4(n,.994,e,t),Wm(n);if(b4(null),l.injT>=hT){$z();const n=Az();l.chosenKey=n,l.injName=Wg[n].toUpperCase(),Tz(),IE(),Rz(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){Uz(o,n),Wm(o);continue}const r=o.depart??0;if(n<r){y4(o,.95,e,t),Wm(o);continue}o.arc||yz(o),bz(o,n-r,e1),dz(o,PE(n-r)),o.a=Jg(n-(o.pose??0)).eclat}b4(n),n>=FE&&(l.shards=[],Rn=null,Tn=null,ko=null,Ht=null,Jn=null,Oz())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<NA),l.injPhase!=="tirage"}function Nz(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=hG();NE(),l.mise=_z(l.souffle,l.mult,e);const t=ot.valider(l.mise),n=l.chosenKey,o=()=>{if(Uc=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){Uc=setTimeout(o,400);return}xi.onLaunch(n,e)}},r=QE()?0:Ke.lancer+(t?eE:0);return r>0?Uc=setTimeout(o,r):o(),!0}function jE(){UE(),uE(),I0=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,Jn=null,An=null,Rn=null,Tn=null,ko=null,Ht=null}function jz(){const e=D("tawCanvas");if(!An||!e)return null;try{const t=e.getBoundingClientRect();return{txt:An.txt,fs:An.fs,fam:An.fam,weight:GA,track:zA,x:t.left+An.cx,y:t.top+An.cy}}catch{return null}}const Ne={active:!1,dx:0,dy:0,cote:0},O0=Math.PI/180;function GE(e,t){const n=e*O0,o=t*O0;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function zE(e,t){const n=t*O0,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function VE(e){return{pitch:Math.atan2(e.y,e.z)/O0,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/O0}}function Kg(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Zg(e){const t=(Math.abs(e)-Ui.mort)/Ui.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Ui.courbe)}function Gz(e,t){let n=Zg(Kg(e.roll,t.roll)),o=Zg(Kg(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function JE(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function WE(){return(Math.round(JE())%360+360)%360}const ll=new Map;let x4=null,_i=[],v4=0;function HE(){ll.clear(),_i=[],Ne.dx=0,Ne.dy=0,Ne.cote=0}function zz(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Jd(e){D("taw")?.classList.toggle("prise",e)}function Vz(e,t,n=performance.now()){if(e===null||t===null)return;const o=WE(),r=VE(zE(GE(e,t),o));o!==x4&&(x4=o,_i=[],Ne.dx=0,Ne.dy=0,Ne.cote=0,Jd(!1));let s=ll.get(o);if(!s){if(_i.length||(v4=n,Jd(!0)),_i.push(r),n-v4<Ui.prise){M4();return}s=zz(_i),ll.set(o,s),_i=[],Jd(!1)}const i=Gz(r,s);Ne.dx+=(i.dx-Ne.dx)*Ui.lissage,Ne.dy+=(i.dy-Ne.dy)*Ui.lissage,Ne.cote+=(Zg(Kg(r.roll,s.roll))-Ne.cote)*Ui.lissage,Math.abs(Ne.dx)<.02&&(Ne.dx=0),Math.abs(Ne.dy)<.02&&(Ne.dy=0),Math.abs(Ne.cote)<.02&&(Ne.cote=0),M4()}function M4(){Ne.active||(Ne.active=!0,D("taw")?.classList.add("tilt"))}let w4=!1,A4=!1,ki=null;const t1=new Set;function k4(){A4||(A4=!0,window.addEventListener("deviceorientation",Jz))}function Jz(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(t1.size){const n=VE(zE(GE(e.beta,e.gamma),JE()));for(const o of t1)o(n,t)}Vz(e.beta,e.gamma,t)}function n1(){if(ki)return ki;if(typeof matchMedia!="function"||!matchMedia(lf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(k4(),ki=Promise.resolve(!0),ki):(ki=t.call(e).then(n=>(n==="granted"&&k4(),n==="granted")).catch(()=>(ki=null,!1)),ki)}function YE(e){return t1.add(e),()=>t1.delete(e)}function Wz(e){ll.clear(),ll.set(WE(),{...e}),_i=[],Jd(!1)}function XE(){return ll.size>0}function Hz(){if(w4||(w4=!0,!matchMedia(lf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){n1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||n1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const vn={u:!1,d:!1,l:!1,r:!1},Mn={active:!1,dx:0,dy:0};function Yz(){let e=0,t=0,n=0;const o=vn.l||vn.r||vn.u||vn.d;return Mn.active?(e=Mn.dx,t=Mn.dy,n=e):o||!Ne.active?(vn.l&&(e-=1),vn.r&&(e+=1),vn.u&&(t-=1),vn.d&&(t+=1),n=e):(e=Ne.dx,t=Ne.dy,n=Ne.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function $p(){vn.u=!1,vn.d=!1,vn.l=!1,vn.r=!1,Mn.active=!1,Mn.dx=0,Mn.dy=0}function C4(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let L4=!1;function Xz(e){L4||(L4=!0,Go(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return ML(),t.preventDefault(),!0;const n=C4(t);return n?(vn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=C4(t);n&&(vn[n]=!1)}),db($p),Hz(),Zz(),Kz(e),eV(e))}function Kz(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function Zz(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Mn.dx=0,Mn.dy=0):(Mn.dx=u/d,Mn.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Mn.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Mn.active=!1,Mn.dx=0,Mn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function eV(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():ML()})}function Xa(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:Fb()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(Pj(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,gf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:W1})),l.lives<=0?(xi.onDeath(),!0):!1)}function tV(){const e=Math.floor(l.souffle);l.souffle=0,uu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:W1}),l.mult>1&&(l.mult=1,gf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,xi.onDeath()}function nV(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*pD(l0())*b6(l.width)*gF(),l.targetGap=Q(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function oV(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Xc(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function rV(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Xc(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<en+s?(a=2*(en+s)-a,r<0&&(r=-r)):a>t-en-s&&(a=2*(t-en-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||Vr(u)||hr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??me;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=Q(i,d[0],d[2]),p=Q(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let v,M;if(y>1e-4){const w=Math.sqrt(y);v=m/w,M=g/w;const A=s-w;i+=v*A,a+=M*A}else{const w=i-d[0],A=d[2]-i,C=a-d[1],E=d[3]-a,L=Math.min(w,A,C,E);L===w?(v=-1,M=0,i=d[0]-s):L===A?(v=1,M=0,i=d[2]+s):L===C?(v=0,M=-1,a=d[1]-s):(v=0,M=1,a=d[3]+s)}const b=o*v+r*M;b<0&&(o-=2*b*v,r-=2*b*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&n8(e)}const vs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function sV(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*vs.ecart+0,y:l.birdY+t*vs.ecart+o,vx:e*vs.elan,vy:t*vs.elan,life:vs.vie,maxLife:vs.vie,r0:2,a:.26,glycine:n})}function E4(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=Yz();Cq(e,t,n);const r=!l.apercu&&!l.dlLock&&(!Ni()||V2())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const b=e/n,w=t/n,A=js*(l.injecting?.45:1)*Math.min(1,n),C=b<0?dD(l.currentSpeed*l.slowMul):1,E=l.birdX,L=l.birdY;l.birdX=Q(l.birdX+b*A*C,Se,l.width-Se),l.birdY=Q(l.birdY+w*A,en+Se,l.height-en-Se),s=(l.birdX-E)/(js*C),i=(l.birdY-L)/js}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=vD(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=wD();r&&l.smokeTimer%vs.tous===0&&s<-.35&&sV(1,0,c),oN(),eN();for(const b of l.smoke)b.vx===void 0?b.x-=Pe.derive:(b.x+=b.vx-(b.derive??vs.derive),b.y+=b.vy??0,b.vx*=.9,b.vy=(b.vy??0)*.9),b.life--;l.smoke=l.smoke.filter(b=>b.life>0),KQ(r,i,c),ON(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/gb),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!Hc("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/vT)),!l.injecting&&!l.dlLock&&!Hc("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/MT)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?Pu.relique:l.slowActive?Pu.ralenti:1;if(l.frein=yD(l.frein,u),l.slowMul=l.frein*l.bouVit,nV(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting&&(kF(),CF(tV)||(dN(),cU(),wU(o))))return!1;cp(),j8();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const b=Q((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(Z7-1)*b*l.tn.fade}const d=f*l.bouVit*uD(l.width,l.height)*(l.apercu?cT:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),SF();const h=l.progress+fD(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*aT),g=!l.injecting&&!Ab(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!M5());g&&!Mh(l)&&q8.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=uT&&(cN(),l.relicTimer=QA)),y&&l.mult<v2&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(lN(),l.braiseTimer=rT)),l.spawnTimer<=0&&(!l.injecting&&XB()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!pN()&&!Ni()&&!M5()&&(l.svPhase==="salve"?vN():eR()),l.spawnTimer=l.svPhase==="salve"?mN(m):m));for(const b of l.obs)if(b.pvx=b.x,b.pvy=b.t==="couloir"||b.t==="gate"?b.cy??0:b.y??0,b.ar&&!b.tnFree)oV(b);else if(b.bouncy)rV(b);else if(b.libre){const w=(b.plaqT??0)>0?l.tnScroll:Xc(b.x);b.x+=((b.vx0??0)-l.currentSpeed*w)*l.slowMul,b.y=(b.y??0)+(b.vy0??0)*l.slowMul,b.vx0=(b.vx0??0)*.988,b.vy0=(b.vy0??0)*.988,b.tnR=(b.tnR??0)+(b.om??0)*l.slowMul,b.om=(b.om??0)*.995,b.t==="dislo"&&(b.rotA=(b.rotA??0)+(b.omA??0)*l.slowMul,b.rotB=(b.rotB??0)+(b.omB??0)*l.slowMul)}else{let w=-l.currentSpeed*(b.t==="couloir"?l.tnScroll:Xc(b.x)),A=0;b.vx0&&(w+=b.vx0,b.vx0*=.93,Math.abs(b.vx0)<.05&&(b.vx0=0)),b.vy0&&(A=b.vy0,b.vy0*=.93,Math.abs(b.vy0)<.05&&(b.vy0=0)),b.x+=w*l.slowMul,b.y=(b.y??0)+A*l.slowMul}if(jB(),EF(),LF(),TN(),mF()&&xO(),l.obs=l.obs.filter(b=>b.dead?!1:b.ar&&!b.tnFree?b.phase!=="done":b.x>-80&&b.x<l.width+80),!l.injecting&&!Ni()){for(const b of l.obs)if(!(b.dead||b.inerte||Vr(b)||hr(b))){if(b.t==="gate"){if(Ho(b,()=>$x(b))&&Xa())return!1;const w=b.cy??0,A=b.gap??0,C=b.w??me;if((b.flash??0)>0&&(b.flash=(b.flash??0)-1),!b.scored&&b.x+C/2<=l.birdX)if(b.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>w-A/2&&l.birdY<w+A/2){const E=A<=80?40:A<=120?15:5;l.progress+=E,l.souffle+=E,b.flash=16,l.floats.push({x:b.x+C/2,y:w,t:`+${E}`,life:42,col:Jc}),b.series&&(b.series.ok>=0&&b.series.ok++,b.sLast&&b.series.ok===b.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:b.x+C/2,y:w-22,t:"+50",life:60,col:Jc}),gj()))}else b.series&&(b.series.ok=-1)}else if(b.t==="batt"){if(Ho(b,()=>iN(b))&&Xa())return!1}else if(b.t==="couloir"){if(Ho(b,()=>qx(b))&&Xa())return!1;!b.passe&&b.x+(b.w??me)<=l.birdX&&(b.passe=!0,l.couloirsPassed++)}else if(b.t==="bomb"){if(b.life=(b.life??0)+1,Ho(b,()=>G5(b,7))&&Xa())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[4,3,4];S2(b).map((C,E)=>[(w[E]??4)*Math.cos(C),(w[E]??4)*Math.sin(C)]).forEach((C,E)=>{b.nested&&E===1?l.obs.push({t:"bomb",x:b.x,y:b.y??0,life:0,fuse:t3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...kh("bomb")}):l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(b.t==="bombsq"){if(b.life=(b.life??0)+1,Ho(b,()=>aN(b,8))&&Xa())return!1;if(b.life>=(b.fuse??0)){b.dead=!0;const w=[8.5,6,8.5];S2(b).map((C,E)=>[(w[E]??8.5)*Math.cos(C),(w[E]??8.5)*Math.sin(C)]).forEach((C,E)=>{if(b.nested&&E===1){l.obs.push({t:"bombsq",x:b.x,y:b.y??0,life:0,fuse:t3(b.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...kh("bombsq")});return}l.obs.push({t:"dot",x:b.x,y:b.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(b.t==="heart"){if(b.rare&&(b.battu=(b.battu??0)+1),Ho(b,()=>G5(b,(b.s??0)*.5))){b.dead=!0;const w=l.lives<(b.rare?Cb:Zn);w&&l.lives++,l.apercu||(l.cueillette={x:b.x,y:b.y??0,s:b.s??0,age:0,...b.rare?{rare:!0}:{}},w&&QF())}}else if(uN(b))fN(b);else if(Ho(b,()=>bL(b))&&Xa())return!1}}for(const b of l.floats)b.y-=.6,b.life--;l.floats=l.floats.filter(b=>b.life>0),Dj(),TB(),l.cueillette&&++l.cueillette.age>=Ej&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!Ni()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:v}=l;if(v&&!l.injecting)if(v.x-=l.currentSpeed*l.slowMul*l.tnScroll,v.bob+=.11,v.rot+=.03,v.x<-30)l.braise=null;else if(_2(v))v.trem=(v.trem??0)+1,v.rot+=sr.vrille*v.trem/Math.max(1,sr.tremble),v.trem>=sr.tremble&&R8();else{const b=l.birdX-v.x,w=l.birdY-v.y,A=At+v.s*.7;b*b+w*w<A*A&&(l.braise=null,l.mult=Math.min(v2,l.mult+1),gf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:fa}))}else v&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(_2(M))M.trem=(M.trem??0)+1,M.trem>=br.tremble&&F8();else{const b=l.birdX-M.x,w=l.birdY-M.y,A=At+M.s*.7;b*b+w*w<A*A&&l.dlPhase==="none"&&!bi()&&!Mh(l)&&xi.onRelicCaptured()}return oR(),WF(),VN(),bj(),XN(),aj(oe()),fj(oe()),u$(),z$(),Qz()}let S4=null,Ii=null,P4=!1;function T4(e,t){t!==P4&&(P4=t,e?.classList.toggle("plie",t))}function iV(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==S4&&(S4=e,Ii=e.getContext("2d")),!Ii)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return Ii.setTransform(s,0,0,s,0,0),Ii.clearRect(0,0,o.width,o.height),Ii.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function Ms(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Jx(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function D4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function ey(e,t,n,o){if(o<=n||e.length<2)return[];const r=[D4(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(D4(e,t,o)),r}function Yo(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function aV(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Jx(e);return ey(e,r,0,r[r.length-1]*t)}function B4(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function R4(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Yo([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function cV(e,t,n,o,r,s,i){const a=Math.min(o+Ue,t.boite.x1+r),c=Mf(e),u=[];for(let C=s;C<a;C+=3)u.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&u.push(C+r);u.push(a),u.sort((C,E)=>C-E);const f=e.xBouche+r,d=Q(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,v=-1;for(const C of u){const E=C-r;if(C>=f||E>=e.xBouche){y=m.length,v=g.length,m.push(...R4(h,r,d),...B4(h,r,a).slice(1)),g.push(...R4(p,r,d),...B4(p,r,a).slice(1));break}C>f-d||(m.push([C,xf(e,n,E)]),g.push([C,vf(e,n,E)]))}const M=e.xPente-c+r,b=C=>C>=hp?C:0,w=b(Q(M-s,0,i)),A=b(Q(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:w,rD:A,nH:y<0?m.length:y,nB:v<0?g.length:v}}function lV(e,t,n,o,r,s,i){const a=u=>ok(t,u[0]-r,u[1]),c=t.grille?void 0:u=>sq(t,u[0]-r,u[1]);return J$(uV(cV(e,t,n,o,r,s,i)),hp,!0,void 0,a,c)}function uV(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...Yo(i,[0,-1],[1,0],o),...s(t,e.nH),...Yo(a,[1,0],[0,1],r),...Yo(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Yo(c,[-1,0],[0,-1],o),Yo(i,[0,-1],[1,0],o)[0]]}function fV(e,t,n){const o=-Ue,r=e+Ue,s=-Ue,i=t+Ue,a=Math.max(0,n-Ue),c=[[o,t/2],...Yo([o,s],[0,-1],[1,0],a),...Yo([r,s],[1,0],[0,1],a),[r,t/2]],u=Jx(c),f=u[u.length-1];return c.push(...Yo([r,i],[0,1],[-1,0],a),...Yo([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+Ue-a+Math.PI*a/2}}function dV(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=fV(t,n,o),c=Jx(s),u=c[c.length-1],f=(1-r)*a,d=[ey(s,c,f,i-f),ey(s,c,i+f,u-f)];for(const h of d)Ms(e,h)}function hV(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),T4(t,!1);return}e.style.display="block";const r=iV(e,t);if(!r||!Ii)return;T4(t,!0);const s=Ii,{width:i,height:a}=l;s.strokeStyle=V,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=wf(),h=o.ploie,p=Math.max(0,r.rayon-Ue);if(c==="arrivee"){const m=oe(),g=Math.min(l.dlXG,n.xBouche+l.dlS);Ms(s,lV(n,o,a,i,l.dlS,g,p));const y=m?1:Af(n);for(const v of o.murs){const M=lk(y,v.rang);M<=.001||(s.globalAlpha=m?M:1,Ms(s,aV(v.base,m?1:M).map(([b,w])=>[b+l.dlS,w])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of qh(o,d,f))Ms(s,m);for(const m of o.murs)Ms(s,ba(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)Ms(s,ek(g));const m=ee.sortie;F4(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...qh(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[ba(g.base,g.graine,d,f,h,10),g.graine])];if(u-ee.effondre<pV)for(const[g,y]of m)Ms(s,KE(g,y));l.lives>0&&u>=Ko.recadre&&F4(s,i,a,r.rayon,(u-Ko.recadre)/(Ko.recadreFin-Ko.recadre));return}}const pV=120;function F4(e,t,n,o,r){const s=Uo(r/.45),i=Uo((r-.4)/.45),a=Math.max(0,o-Ue);if(i<=0&&s>0){const c=(t/2+Ue-a)*s;for(const u of[-Ue,n+Ue])Ms(e,[[t/2-c,u],[t/2+c,u]])}i>0&&dV(e,t,n,o,i)}function KE(e,t){const n=Math.max(0,l.dlT-ee.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function mV(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){bV(e,t);return}let[o,r]=ya(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=oe()||!m?1:Q(Af(m)*1.5,0,1)}else n==="porte"?i=Uo((l.dlT/ee.porte-.35)/.65):n==="effondre"&&([o,r]=KE([[o,r]],.5)[0]);if(s<=.01)return;const a=Zi(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?V:_e,p=h===V?_e:V;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=_e,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=V,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const gV=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function yV(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=it,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function bV(e,t){const n=l.dlT,o=ee.sortie,r=oe(),s=ak(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Uo(n/30):.7;yV(e,s.x,s.y,s.r,s.tourne,f,V,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...xV(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Zi(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=Q(i.k,0,1),e.fillStyle=V,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Zi(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=Zi(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=V,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=it;for(const d of gV){const h=f+2+d.v*(1-(1-Q(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=it,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function xV(e){const[t,n]=ya(e,e.sortie);return{x:t,y:n}}const vV=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function MV(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=V,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=V,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=it;const i=a=>r[a];for(const[a,c,u]of vV){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const ty=Ko,ny=Bs,gn=(e,t)=>e[t];function wV(e,t){return Gs.large*(1-t*(1-Q((1-e)/.2,.35,1)))}const yd=new Float32Array(yo),bd=new Float32Array(yo);function AV(e,t,n){const o=t.t;if(o>=ny.retraitFin)return;const r=gn(t.qx,0),s=gn(t.qy,0),i=gn(t.qx,yo-1),a=gn(t.qy,yo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<ty.accroche?1:ht((o-ny.lache)/8);for(let p=0;p<yo;p++){const m=p/(yo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);yd[p]=gn(t.qx,p)+u*g,bd[p]=gn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(yo-1,p+1),v=gn(yd,y)-gn(yd,g),M=gn(bd,y)-gn(bd,g),b=Math.hypot(v,M)||1,w=m*wV(p/(yo-1),d)/2;return[gn(yd,p)-M/b*w,gn(bd,p)+v/b*w]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<yo;p++)e.lineTo(...h(p,1));for(let p=yo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function kV(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function ZE(e,t,n,o){if(t.t<ty.accroche||t.t>=ny.mue+ty.efface)return;e.save(),e.globalAlpha*=1-yB(t.t);const r=gn(t.qx,0)-t.vuX,s=gn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])kV(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,Gs.large,o);e.restore()}function CV(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,AV(e,t,n),ZE(e,t,!1,n),e.restore())}function LV(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,ZE(e,t,!0,n),e.restore())}const $4=Math.PI*2;function q4(e,t,n,o,r,s,i,a=1,c=1,u=1){const f=t.pts[n],d=t.sols[n],h=Wk(t,n,i),p=Math.max(2,Math.round(f.length*s)),m=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",s>=1&&c>.002){e.strokeStyle=V,e.beginPath(),f.forEach((w,A)=>{const[C,E]=h(w,d);A?e.lineTo(C,E):e.moveTo(C,E)}),e.globalAlpha=m*.2*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<f.length;w+=4){const A=f[w];if(A.z-d<.4)continue;const[C,E]=h(A,d),[L,T]=h(A,A.z);e.moveTo(C,E),e.lineTo(L,T)}e.globalAlpha=m*.3*c,e.lineWidth=.8,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<p;w++){const[A,C]=h(f[w],f[w].z);w?e.lineTo(A,C):e.moveTo(A,C)}e.globalAlpha=m*.14*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=m*a,e.lineWidth=r*u,e.stroke();const[g,y]=h(f[0],f[0].z);e.globalAlpha=m*c,e.beginPath(),e.arc(g,y,r*1.6,0,$4),e.fillStyle=_e,e.fill(),e.lineWidth=1.3,e.stroke();const v=f[p-1],[M,b]=h(v,v.z);e.globalAlpha=m*a,e.beginPath(),e.arc(M,b,r*1.2,0,$4),e.fillStyle=o,e.fill(),e.globalAlpha=m}function EV(e,t,n){const o=e.pts[t],r=o[o.length-1];return Wk(e,t,n)(r,r.z)}function oy(e,t,n,o,r=!1,s=null){if(o<=0)return;const i=t.grand>=0?[t.grand]:t.pts.map((c,u)=>u),a=e.globalAlpha;for(const c of i){const u=cx(t,c,n),f=EI(t,c),d=s?s(c,u):0;if(d>=1)continue;const h=d>0?Math.pow(1-d,1.6):1,p=d>0?(1-d)*(1-d):1,m=d>0?1+(ye.page.bavure-1)*d:1;e.save(),e.beginPath(),e.rect(u.boite.x,u.boite.y,u.boite.w,u.boite.h),e.clip(),e.globalAlpha=a*o*f.alpha,q4(e,t,c,f.faux?W1:V,f.tenu?2.4:2,1,u,h,p,m),t.verdict>=0&&c===t.iVrai&&(e.globalAlpha=a*o,q4(e,t,c,VA,3,LI(t,r),u,h,p,m)),e.restore()}e.globalAlpha=a}const SV=8,PV=350,TV=.0015,DV=16,_4="Quel tunnel as-tu parcouru ?",I4="Glisse : tourner · pince : zoomer · appuie deux fois : agrandir",BV="Glisse : tourner · pince : zoomer · appuie deux fois : revenir",RV="Juste, c’était celui-là.",FV="Non : c’était celui en vert.";function ps(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function $V(e){const t=ps("div","tc");t.style.visibility="hidden",t.inert=!0;const n=ps("div","tc-tete"),o=ps("button","btn btn-retour tc-retour","Retour");o.type="button";const r=ps("div","tc-textes"),s=ps("p","tc-question",_4),i=ps("p","tc-aide",I4);r.append(s,i);const a=ps("button","btn tc-valider","Valider");a.type="button",n.append(o,r,a),t.append(n);const c=[];for(let p=0;p<6;p++){const m=ps("button","tc-case");m.type="button",m.setAttribute("role","checkbox"),m.setAttribute("aria-checked","false"),m.setAttribute("aria-label",`Tracé ${p+1}`),c.push(m),t.append(m)}e.append(t);let u=null;c.forEach((p,m)=>p.addEventListener("click",()=>{u&&lx(u,m)})),a.addEventListener("click",()=>{u&&Yk(u)}),o.addEventListener("click",()=>{u&&u.grand>=0&&Xk(u,u.grand)});const f=new WeakMap,d=(p,m,g)=>{f.get(p)!==m&&(f.set(p,m),g())},h=(p,m)=>{p.style.visibility=m?"":"hidden"};return{racine:t,poser(p,m,g,y,v=""){u=p,d(t,`${m.x},${m.y},${m.w},${m.h},${g},${y}`,()=>{Object.assign(t.style,{left:`${m.x}px`,top:`${m.y}px`,width:`${m.w}px`,height:`${m.h}px`,opacity:String(g),visibility:g>0?"":"hidden"}),t.inert=!y}),d(n,String(y),()=>h(n,y));const M=p.verdict>=0,b=Mp(p);d(s,M?String(b):"question",()=>{s.textContent=M?b?RV:FV:_4,s.classList.toggle("juste",M&&b),s.classList.toggle("faux",M&&!b)});const w=M?v:p.grand>=0?BV:I4;d(i,w,()=>{i.textContent=w});const A=!M&&p.grand>=0;d(o,String(A),()=>h(o,A));const C=Hk(p);d(a,`${M},${C}`,()=>{h(a,!M),a.disabled=!C}),c.forEach((E,L)=>{const S=L<p.pts.length&&(p.grand<0||p.grand===L)?cx(p,L,m):null,P=S?S.cx-m.x-DV/2:0,R=S?S.caseY-m.y:0,B=p.coche===L,$=M&&L===p.choisi&&!b,_=M&&L!==p.choisi;d(E,`${!!S},${P},${R},${B},${M},${$},${_}`,()=>{h(E,!!S),S&&(E.style.transform=`translate(${P}px, ${R}px)`),E.setAttribute("aria-checked",String(B)),E.disabled=M,E.classList.toggle("faux",$),E.classList.toggle("pale",_)})})},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,te(t),t.remove()}}}function qV(e,t,n){const o=new Map;let r=null,s=null,i=null;const a=p=>{const m=e.getBoundingClientRect();return[p.clientX-m.left,p.clientY-m.top]},c=()=>{const[p,m]=[...o.values()];return Math.hypot(p[0]-m[0],p[1]-m[1])},u=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;if(e.setPointerCapture?.(p.pointerId),o.set(p.pointerId,[p.clientX,p.clientY]),o.size===2&&m.sel>=0){r={d0:c(),z0:m.zooms[m.sel],i:m.sel},s&&(s.glisse=!0);return}const[v,M]=a(p),b=f5(m,g,v,M),w=b>=0&&xI(m,g,v,M);s={x:p.clientX,y:p.clientY,bx:p.clientX,by:p.clientY,glisse:!1,i:b,surCase:w},b>=0&&d5(m,b)},f=p=>{o.has(p.pointerId)&&o.set(p.pointerId,[p.clientX,p.clientY]);const{ch:m,b:g,ouvert:y}=t();if(!(!m||!y)){if(r&&o.size>=2){wI(m,r.i,r.z0*c()/Math.max(r.d0,1));return}!s||m.sel<0||(Math.hypot(p.clientX-s.x,p.clientY-s.y)>SV&&(s.glisse=!0),s.glisse&&(vI(m,m.sel,(p.clientX-s.bx)/g.w,(p.clientY-s.by)/g.h),s.bx=p.clientX,s.by=p.clientY))}},d=p=>{o.delete(p.pointerId),o.size<2&&(r=null);const m=s;if(o.size===0&&(s=null),!m||p.type!=="pointerup"||m.glisse||o.size>0)return;const{ch:g,ouvert:y}=t();if(!g||!y||g.verdict>=0||m.i<0)return;if(m.surCase){lx(g,m.i);return}const v=performance.now();i&&v-i.t<PV&&i.i===m.i?(Xk(g,m.i),i=null):i={t:v,i:m.i}},h=p=>{const{ch:m,b:g,ouvert:y}=t();if(!m||!y)return;p.preventDefault();const[v,M]=a(p),b=f5(m,g,v,M);b<0||(d5(m,b),MI(m,b,Math.exp(-p.deltaY*TV)))};return e.addEventListener("pointerdown",u),e.addEventListener("pointermove",f),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("wheel",h,{passive:!1}),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",d),e.removeEventListener("pointercancel",d),e.removeEventListener("wheel",h)}}const e9=.05;function o1(e,t,n=0,o=0,r=1){e.beginPath();for(const s of Mx){if(s.h<=t)continue;const i=s.s/2+e9;e.rect(n+(s.x-i)*r,o+(s.y-i)*r,2*i*r,2*i*r)}e.clip()}function Wx(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}function t9(e,t,n,o,r=e9){e.beginPath();for(let s=0;s<2;s++){const[i,a]=n[s];for(const c of LC[s])c.h<=t||e.rect(i+(c.u-$s/2)*o-r,a+(c.v-$s/2)*o-r,$s*o+2*r,$s*o+2*r)}e.clip()}function _V(e,t,n,o,r){if(t.echelle<=.01)return;const s=kp(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Ws){e.beginPath();for(const c of LC[n])c.h<=r||e.rect(t.x+(c.u-$s/2)*s-.1,t.y+(c.v-$s/2)*s-.1,$s*s+.2,$s*s+.2);e.clip()}e.fillStyle=_e,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=V,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=V,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function n9(e,t,n,o,r,s,i,a=!1){const c=BO(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=V,e.fill(),e.globalAlpha*=Ze.lisereA,e.lineWidth=Ze.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Wd=null;function IV(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Wd?.cle!==o&&(Wd={cle:o,ch:FO(e,t)}),Wd.ch}Tf(()=>{Wd=null});let Co=null,ry=null,ju=null;const wa=(e,t)=>({x:0,y:0,w:e,h:t});function o9(){const e={rogne:bp(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<EO&&!oe()?{...e,balle:OV}:e}function OV(e,t,n,o,r){const s=l.gcT,i=o/Hr;n9(e,s,t,n,i,l.height,_e);const a=k0(s);if(!(a>=A0)){if(a<=Ws){r();return}e.save(),o1(e,a,t,n,i),r(),e.restore()}}let yn=null;function UV(){const e=D("cassureFond"),t=O.largeur,n=O.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!yn||yn.canvas!==e){const s=e.getContext("2d");if(!s)return null;yn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(yn.l!==t||yn.h!==n||yn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),yn.l=t,yn.h=n,yn.dpr=o);const{ctx:r}=yn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function r9(){yn&&(yn.canvas.width=0,yn.canvas.height=0,yn=null)}function QV(e,t){const n=l.gcTube,o=l.gcPhase,r=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&yp(n)<1;if(!n||!r){r9();return}const s=UV();if(s){if(s.translate(O.origine.x,O.origine.y),o==="effondrement"||o==="entree"){jV(s,e,t);return}ig(s,n,wa(e,t),o9()),NV(s,()=>M_(s,n,bp()))}}Tf(r9);function NV(e,t){const n=e.globalCompositeOperation;e.globalCompositeOperation="source-atop",t(),e.globalCompositeOperation=n}function jV(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=wa(t,n),i=e.globalAlpha;if(oe()){const P=xr(r).entree;if(P<=0)return;e.globalAlpha=i*P,ig(e,o,s,o9()),e.globalAlpha=i;return}const a=k8(r);if(a<GV)return;const c=nl(r,!1),u=nl(Math.max(rs,r-G_),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Rl(s),d=c.r/qk(),h=bp(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const v=(P,R)=>[f.cx+(P-c.x)/d,f.cy+(R-c.y)/d],[M,b]=v(p,m),[w,A]=v(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),ig(e,o,s,{rogne:{x:M,y:b,w:w-M,h:A-b},rayonMax:u.r/d*(1+zV),zephyr:!1,lueur:Nk(r)}),e.restore();const C=h.x-u.x,E=h.x+h.w-u.x,L=h.y-u.y,T=h.y+h.h-u.y;Math.max(Math.hypot(C,L),Math.hypot(E,L),Math.hypot(C,T),Math.hypot(E,T))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const GV=.01,zV=.05;function VV(e){const t=D("lavisFond")?.clientHeight||l.height;return Eh(e,t).y-O.origine.y}function JV(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=is();if(oe()){oy(e,o,wa(t,n),z2(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=O.origine.y;oy(e,o,wa(t,n),1,!1,(c,u)=>iF(r,a+u.caseY,i,o.verdict>=0&&c===o.iVrai))}function WV(e,t){const n=l.gcChoix;if(!n)return null;const o=cx(n,n.iVrai,wa(e,t)),[r,s]=EV(n,n.iVrai,o);return{x:r,y:s}}let Ei={masque:"",stick:"",bandeau:""};function HV(e,t,n){if(l.gcPhase!=="retour")return;const o=is(),r=oe(),s=l.gcChoix,i=D("tawCanvas");if(Co&&s&&i){const u=VV(o),f=ye.page.masque,d=r?z2(o)<=0:u-f>=n;Co.poser(s,{x:i.offsetLeft,y:i.offsetTop,w:t,h:n},d?0:r?Math.round(z2(o)*100)/100:1,!1);const h=r||d||u<=0?"":`linear-gradient(to bottom, transparent ${(u-f).toFixed(1)}px, #000 ${u.toFixed(1)}px)`;h!==Ei.masque&&(Ei.masque=h,Co.racine.style.maskImage=h,Co.racine.style.setProperty("-webkit-mask-image",h))}const a=`${Math.round(o*60)}`;a!==Ei.bandeau&&(Ei.bandeau=a,N8((u,f)=>fF(u,f,o,r)));const c=(r?o>=S8.main?1:0:dF(o)).toFixed(2);if(c!==Ei.stick){Ei.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function YV(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=wa(t,n),s=l.gcChoix;if(!s)return!0;const i=oe(),a=gI(o,i);oy(e,s,r,a,i);const c=D("tawCanvas");return c&&XV(c).poser(s,{x:c.offsetLeft,y:c.offsetTop,w:t,h:n},a,Hd()),!0}function XV(e){return Co||(Co=$V(e.parentElement??document.body),ry=qV(e,()=>({ch:l.gcChoix,b:wa(l.width,l.height),ouvert:Hd()})),ju=t=>{const n=l.gcChoix;if(!(!n||!Hd())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")AI(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||kI(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",ju,!0),Co.racine.addEventListener("click",t=>{Hd()||(t.preventDefault(),t.stopPropagation())},!0),Co)}function Hd(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&yI(l.gcTube)}function KV(){Co?.retirer(),Co=null,ry?.(),ry=null,ju&&window.removeEventListener("keydown",ju,!0),ju=null}function ZV(){KV(),Ei={masque:"",stick:"",bandeau:""}}Tf(ZV);let x,Yd=null;function mo(e){return Yd??e}function eJ(e){x=e}let O4=!1,U4=!1;function tJ(e,t){if(e===O4&&t===U4)return;O4=e,U4=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function r1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function nJ(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;r1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;r1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function s9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function i9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);s9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function a9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);s9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function sy(e,t){x.fillStyle=e;for(let n=0;n<4;n++)i9(t,n);x.fillStyle=Pf(e,.35);for(let n=0;n<4;n++)a9(t,n)}function oJ(e,t,n){x.fillStyle=e,i9(t,n),x.fillStyle=Pf(e,.35),a9(t,n)}function c9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function rJ(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function iy(e,t){if(e.muet)return;const n=S2(e),o=(.3+.7*Q((e.life??0)/Math.max(1,e.fuse??1),0,1))*Qc;x.save(),x.globalAlpha=o,x.strokeStyle=V,x.fillStyle=V,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*rJ(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function xd(e){return e==="mote"?da:fa}function sJ(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-H1/2)}function l9(e,t,n,o,r,s=Y1.lavis){mC(x,e,t,n,o,r,s)}function u9(e){const{couleur:t,alpha:n}=Fd(e*br.terniT,Tl);return{couleur:t,alpha:n,queue:Pf(t,Gs.encre),alphaQueue:n*Gs.opacite}}function iJ(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=u9(e.terni);CV(x,e,t,n)}function aJ(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=u9(e.terni);LV(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,l9(0,0,e.largeur,t,e.a*n),x.restore())}function ay(e){const t=e.y??0;if(e.t==="bomb"){const o=Ef(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Sf(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function cJ(e){const t=e.gc,n=bx(e),o=l.gcT,r=e.x-t.x0,s=Js(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?Jc:mo(it):mo(V),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&Q4(a.poly,r,s);x.fill();for(let a=i?sa:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||f9(kO(u))!==a||(c||x.beginPath(),Q4(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/sa,x.fill())}x.globalAlpha=n,Qc=n*kC(e),(e.t==="bomb"||e.t==="bombsq")&&Qc>0&&iy(e,ay(e)),Qc=1,x.globalAlpha=1}const sa=8;function f9(e){return Math.max(0,Math.min(sa,Math.round(e*sa)))}function Q4(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let Qc=1,pu=1;function cy(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?Jc:mo(it);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??me;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),sy(un(xd("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Fd(e.terni,un(fa),sr),o=n?n.couleur:un(xd("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Fd(e.terni,un(fa),sr),o=n?n.couleur:un(xd("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?oJ(o,s,e.branche):sy(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:un(xd("mote")),alpha:1}:Fd(e.terni,un(da)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=H1,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=mo(it);const n=M6(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=mo(V);for(const{cote:n,rect:o}of os(e,l.height)){const[r,s,i,a]=o,c=dC(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=mo(V),x.strokeStyle=mo(V),x.lineWidth=2;const n=Ef(e);x.beginPath(),x.arc(e.x,t,n,0,7),Qh(e)?x.stroke():x.fill(),iy(e,ay(e));return}if(e.t==="bombsq"){x.fillStyle=mo(V),x.strokeStyle=mo(V),x.lineWidth=2;const n=Sf(e);r1(e.x-n,t-n,n*2,n*2,3),Qh(e)?x.stroke():x.fill(),iy(e,ay(e));return}if(e.t==="heart"){const n=e.rare?da:Tl,o=e.rare&&!oe()?Mj(e.battu??0):1,r=(e.s??0)*gx*o;l9(e.x,t,r,n,1,Y1.cueilli),e.rare&&(x.globalAlpha=.75*pu,x.strokeStyle=Pf(n,.35),x.lineWidth=.8,x.beginPath(),pC(x,e.x,t,r+Zt.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=mo(V),x.strokeStyle=mo(V),x.lineWidth=2,nJ(e)}function lJ(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function N4(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*lJ(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const j4=new WeakMap;function uJ(e){const t=Gt()*tn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*tn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=V;const i=t*nT+Qb()*tn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(j4.get(e)??0)+1;j4.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,N4(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,N4(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function G4(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=_e,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=V,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=V,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function d9(e,t,n=1){G4(2,-5,e,t,n),G4(2,5,e,t,n)}function fJ(){x.strokeStyle=_e,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function z4(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=V,x.lineWidth=1,x.lineJoin="round",x.fillStyle=M0(_e,Ge.papier),r1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=tj(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=_e,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=Hx(r),x.fillStyle=V,x.textAlign="left",x.textBaseline="middle";const v=x.measureText(Iu[0]).width,M=x.measureText(Iu[1]).width,b=-Rg(s,v,M,r)/2;for(const w of HN(s,v,M,r))x.fillText(Iu[w.i],b+w.x,.5);x.restore()}function Hx(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function dJ(){if(l.apercu)return;const{bulles:e}=l.peur,t=oe(),n=t?ZN(Lp()):0;if(t?n===0:e.length===0)return;x.save(),x.font=Hx(Ge.corps);const o=x.measureText(Iu[0]).width,r=x.measureText(Iu[1]).width;if(t){const s=Rg(n,o,r,Ge.corps)+2*ej,i=_L(l.birdX,l.birdY,s,l.width);z4(i.x,i.y,s,i.h,Ge.corps,n,0,1,1,i.tx,i.ty)}else{const s=Rg(1,o,r,Ge.corps);for(const i of e){const a=KN(i,s,l.width,l.height);z4(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function V4(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=Hx(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=_e,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=V,x.fillText(e,0,.5),x.restore()}function hJ(){if(!l.apercu){if(oe()){const e=lj(_L(l.birdX,l.birdY,0,l.width).h);e&&V4(e.texte,e.x,e.y,Bt.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=cj(e);V4(IL(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function pJ(){const e=l.cueillette;if(!e||oe())return;const t=Cj(e.age);t!==null&&cy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?da:Tl,o=kj(e.age);for(const r of e.rare?wj(e.age):o?[o]:[])x.strokeStyle=M0(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const Ka=[2,80,87],Xd=[40,171,186],mJ=[74,145,159],U0=()=>lp(mJ),ly=[1,99,111],J4=[24,102,113],h9=[15,109,122],gJ=[171,211,235],yJ=[3,79,88],hn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,bJ=18;function nn(e,t){const n=1/(vi()||1),o=Math.min(255,(Ka[0]+(Xd[0]-Ka[0])*e)*n),r=Math.min(255,(Ka[1]+(Xd[1]-Ka[1])*e)*n),s=Math.min(255,(Ka[2]+(Xd[2]-Ka[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Yx(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Is(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?FD(u,r,s):[0,0],h=e*(1+t*(.5+.5*Yx(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function s1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function Os(e,t=!0){const n=e.length,o=s1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=s1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function W4(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=Q((.5+.5*Yx(u-n*1.7,t*1.4))*o,0,1),d=s1(e,a===0?i-1:a-1,a),h=s1(e,a,c),p=e[a];x.strokeStyle=nn(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let Ym=null;function xJ(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function vJ(){if(l.bouOn){const e=l.bouPh,t=Z.r,n=Z.dur-l.bouT-(oe()?0:Z.ondeImplo),o=Q(n/bJ,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=Z.endWin){const b=l.bouT/Z.endWin,w=3+Math.round(b*15),A=.92-.62*(1-b)*(1-b);r*=Math.floor(l.bouT/w)%2===0?1:A,i=.18+.82*b*b,a=(1-b)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,hn(U0(),0)),h.addColorStop(.66,hn(U0(),(.06*r).toFixed(3))),h.addColorStop(.88,hn(ly,(.18*r).toFixed(3))),h.addColorStop(1,hn(ly,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=Is(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=nn(.06,.2*r),Os(y),Os(Is(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const v=Is(t*p,.3+a,e*.85+.6,m,g,f),M=Is(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=nn(.22,.42*r),Os(v),Os(M,!1),x.fill("evenodd"),W4(v,e*.85,m,i,r,1.1),W4(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let b=0;b<22;b++){const w=b/22*6.2832+m*.8,A=.5+.5*Yx(w,e*.7+b*.13),C=(.86+.04*Math.sin(e*.9+b))*t,E=C+(.1+.12*A)*t,L=.16*Math.sin(e*.6+b*1.7),T=Q(A*i,0,1);x.strokeStyle=nn(T,(.1+.3*T)*r),x.lineWidth=.4+.5*A,x.beginPath(),x.moveTo(Math.cos(w)*C,Math.sin(w)*C);const S=w+L,P=(C+E)/2;x.quadraticCurveTo(Math.cos(S)*P,Math.sin(S)*P,Math.cos(w+L*.4)*E,Math.sin(w+L*.4)*E),x.stroke()}Ym??=xJ();for(const b of Ym){b.a+=b.v*(1+.4*Math.sin(e*.5+b.ph));const w=b.r+.07*Math.sin(e*1.3+b.ph*2),A=Q((w-.76)/.4,0,1)*i;x.fillStyle=nn(A,(.22+.55*A)*r),x.beginPath(),x.arc(Math.cos(b.a)*w*t,Math.sin(b.a)*w*t,b.s,0,7),x.fill()}x.restore()}else Ym=null;PJ(),DJ(),BJ(),FJ()}function MJ(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!oe()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=hn(U0(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,hn(J4,0)),r.addColorStop(1,hn(J4,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const wJ={bleue:oi,rouge:Pl};function AJ(){if(!oe())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=M0(un(wJ[e.cote]),Number((tt.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function kJ(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,Z.r*.8,l.birdX,l.birdY,Z.chaleurR);return e.addColorStop(0,hn(Xd,.95)),e.addColorStop(.25,hn(U0(),.8)),e.addColorStop(.6,hn(ly,.35)),e.addColorStop(1,hn(h9,0)),e}function CJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function LJ(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??me;return Math.abs(Q(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function EJ(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function SJ(e){const t=e.bouFis;if(!t)return;const n=Q((t.t+1)/Z.fisDur,0,1),o=e.w??me,r=EJ(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of os(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=Q(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=nn(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function PJ(){if(l.bouOnde<0||!l.bouOn||oe())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=Z.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<Z.ondeImplo){const a=l.bouOnde/Z.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(Os(Is(f,.08,s*.9,s*.3)),x.strokeStyle=nn(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,hn(gJ,(.85*d).toFixed(3))),h.addColorStop(.5,hn(U0(),(.45*d).toFixed(3))),h.addColorStop(1,hn(h9,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-Z.ondeImplo)/Z.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;Os(Is(u,.1,s*.9,s*.3)),x.fillStyle=nn(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=nn(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);Os(Is(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=nn(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function TJ(e,t){if(e===0){c9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function DJ(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?Q(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),TJ(e.forme,e.s),x.globalAlpha=t,x.fillStyle=V,x.fill(),x.fillStyle=nn(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function BJ(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=Q(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=nn(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=it):(x.globalAlpha=1,x.fillStyle=nn(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function RJ(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?hn(yJ,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function FJ(){if(l.bouPop<0)return;const e=l.bouPop/T6,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(l.bouPopR*1.05-Z.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=nn(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),Os(Is(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=nn(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function $J(){const{braise:e}=l;if(!e)return;x.save();const t=un(fa);x.fillStyle=t;for(const o of qb(e,sr))x.globalAlpha=o.a,x.beginPath(),x.arc(o.x,o.y,o.d,0,7),x.fill();x.globalAlpha=1;const n=e.trem!==void 0&&!oe()?s8(e.trem,sr):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy),x.rotate(e.rot),sy(t,e.s),x.restore()}function qJ(){const{relic:e}=l;if(!e)return;x.save();const t=un(da);if(!l.injecting){x.fillStyle=t;for(const r of qb(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!oe()?s8(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=sJ(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=H1,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function _J(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=un(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=un(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function IJ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function OJ(){if(l.shards.length){x.save();for(const e of l.shards){let t=Q(e.s/6,.25,1);if(e.a!==void 0&&(t*=Q(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of IJ(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?zb(e.col):V,x.fill(),x.restore()}}x.restore()}}function UJ(){if(l.pulses.length){x.save(),x.strokeStyle=V,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/NA;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function QJ(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=Q(Q(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let Xm=!1;function NJ(){x.globalAlpha=1;for(const e of sN(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>L6(i.glycine??0,i.life/i.maxLife*hL(i)*E6(ep,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function jJ(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=DR(l.gcT);if(t<=.01)return;const n=Yc(pr(),si()),o=at.lisere.largeur;for(let r=sa;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||Vr(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?f9(bx(a)):sa)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&Qh(a))!==s)){for(const u of oO(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=at.lisere.force*t*r/sa,x.lineWidth=s?mx+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function p9(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=V,x.strokeStyle=V,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(GJ()||VJ()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!Xm){Xm=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),p9(e),x.restore(),Xm=!1;return}const n=pq();if(l.dlBoule>0||n>0){eW(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const h=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/h)%2===1}const r=l.rebuildT>0?1-l.rebuildT/OA:1;if(l.rebuildT>0){x.save(),x.fillStyle=V;for(let h=0;h<11;h++){const p=h*.5712+r*.9,m=(1-r)*(30+h*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const g=2.2+h*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(p)*m,l.birdY+Math.sin(p)*m),x.rotate(p+r*3),c9(0,0,g),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=Il();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const h=r-1,m=.55+.45*(1+2.70158*h*h*h+1.70158*h*h);x.scale(m,m),x.globalAlpha*=Math.min(1,r*1.9)}const i=oe(),a=l.gcPhase==="montee"?m9(l.gcT,i):0,c=l.gcPhase==="montee"?Xx(l.gcT,i):0;a>Ws&&(x.save(),o1(x,a));const u=pj(s.rot,i);u?(x.beginPath(),SD(s.queue).forEach((h,p)=>{const[m,g]=u(h);p?x.lineTo(m,g):x.moveTo(m,g)}),x.closePath()):tp(x,s.queue),o?x.stroke():x.fill();const f=l.gcPhase==="montee"?O2(l.gcT):0;if(f>.004&&!o){const h=x.globalAlpha;x.globalAlpha=h*f,x.lineWidth=tx,x.strokeStyle=Yc(pr(),si()),x.stroke(),x.globalAlpha=h,x.strokeStyle=V,x.lineWidth=1.5}a>Ws&&x.restore();const d=c>Ws;if(d){x.save();const h=l.gcPhase==="montee"?p0(l.gcT):0;t9(x,c,Wx(h),kp(h))}if(l.stunTimer>0)x.strokeStyle=V,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const h=l.cueillette!==null&&Lj(l.cueillette.age),p=l.gcPhase==="montee",m=p?p0(l.gcT):DL(i);if(h)fJ();else if(m>.01){const g=p?g9(nl(l.gcT,i),l.birdX,l.birdY,1,m):WN(...Vh(l.lookX,l.lookY),i),y=u?(v,M)=>{const[b,w]=u([v,M],$n.yeux);return[b-v,w-M]}:void 0;ff(x,Math.max(s.ouv,Math.min(1,m*3)),m*(p?1:Ge.yeux),g,y)}else{const[g,y]=Vh(l.lookX,l.lookY);d9(g,y,s.ouv)}}d&&x.restore(),x.restore(),x.globalAlpha=1}function m9(e,t){return e<Fa?k0(Math.max(0,e-Ie.relais),t):k0(e,t)}function Xx(e,t){return e<Fa?w5(Math.max(0,e-Ie.relais),t):w5(e,t)}function GJ(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=oe(),t={x:l.birdX,y:l.birdY},n=sx(e),o=ax(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Km(o,0,o.alpha*(1-o.roule)),o.roule>0&&Km(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=Yc(pr(),si());n9(x,r,o.x,o.y,o.echelle,l.height,s);const i=wx(r)>.01;return Km(o,o.roule,o.alpha,m9(r,!1),i),i&&zJ(o,t,n),!0}function zJ(e,t,n){const o=l.gcT,r=p0(o),s=Il(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Wx(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=IV(t,n,z_()),p=_O(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=Xx(o,!1);m>=A0||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>_V(x,g,y,r,m)),x.restore())}function VJ(){if(l.gcPhase!=="retour")return!1;const e=is(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=oe()?uF(e,t,n):lF(e,WV(l.width,l.height)??t,t,n);return o&&JJ(o),!0}function JJ(e){const t=Il();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),tp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,$b(x,e.roule,Hr,t.queue)}x.fillStyle=V,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*ye.reserve.filLarg)/n,x.strokeStyle=V,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=pr();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=Vh(l.lookX,l.lookY);d9(r,s,t.ouv)}else ff(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function Km(e,t,n,o=0,r=!1){if(o>=A0)return;const s=Il(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>Ws;a&&(x.save(),o1(x,o)),x.fillStyle=V,$b(x,t,Hr,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=tx/e.echelle,x.strokeStyle=Yc(pr(),si()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:xr(l.gcT).entree,u=p0(l.gcT),f=e.croise?0:Xx(l.gcT,!1);c<1&&!r&&f<A0&&(x.globalAlpha=n*(1-c),f>Ws&&(x.save(),t9(x,f,Wx(u),kp(u))),ff(x,Math.max(s.ouv,Math.min(1,u*3)),u,g9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>Ws&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&o1(x,o,e.x,e.y,e.echelle),Sk(x,e.x,e.y,Hr*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Yc(pr(),si()),liseA:e.lisere}),x.restore())}function g9(e,t,n,o,r){const[s,i]=Vh(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return BL(s,i,a/u*o,c/u*o,r)}function vd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const WJ=[-2.05,-1.35,-.7,-.05,.6,1.25],HJ=[-1.75,-.85,.25],YJ=10,XJ=8,KJ=60;function ZJ(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=V,x.lineCap="round",x.lineWidth=1,WJ.forEach((s,i)=>{if((Math.floor(o/XJ)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,HJ.forEach((s,i)=>{const a=KJ,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=_e,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function eW(e,t){const n=ee.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=hB(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(vd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(vd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/YJ),v=vd(y)*Math.PI*2,M=.55+.45*vd(y+71),b=[l.lookX+(Math.cos(v)*M-l.lookX)*h,l.lookY+(Math.sin(v)*M-l.lookY)*h],w=Math.sin(Math.PI*a),A=f*(1+.22*w),C=d*(1-.18*w);if(pB(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(A,C),x.rotate(u),x.fillStyle=V,$b(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),ff(x,1-o,h,b),x.restore()}x.restore(),ZJ(m,g,h),a>0&&MV(x,l.birdX,l.birdY,n*(1+.1*w),l.dlRot,a)}function qp(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),QV(e,t),YV(x,e,t)){L3();return}JV(x,e,t),MJ(e,t),RJ(),AJ(),dJ();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),jJ();const o=kJ();for(const r of l.obs){if(r.dead||Vr(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){cJ(r);continue}r.gc&&(pu=bx(r),Qc=pu*kC(r),x.globalAlpha=pu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Lb(r),c=Eb(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}cy(r);const i=r.bouChaud??0;if(i>0||o&&CJ(r)&&LJ(r)){const a=x.globalAlpha;i>0?(Yd=nn(i,1),x.globalAlpha=a*i):(Yd=o,x.globalAlpha=a*l.bouFond),cy(r),Yd=null,x.globalAlpha=a}r.bouFis&&SJ(r),s&&x.restore(),r.gc&&(pu=1,Qc=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=Q(r.life/We.eclatVie,0,1),x.fillStyle=V,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&uJ(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=un(oi),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),tJ(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),_J(),$J(),qJ(),Dz(x),OJ(),UJ(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=Q(r.life/42,0,1),x.fillStyle=r.col||VA,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",NJ();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?Jc:r.pouvoir===void 0?CD(i):un(jN(r.pouvoir));const a=r.bulle?ZQ(r):1,c=r.life/r.maxLife*a*E6(r.a??ep,i);if(r.bulle){const u=rN(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,L6(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}QJ(l.slowMotes,un(oi)),mV(x),iJ(),pJ(),hJ(),Y_(x,e,t),p9(n),aJ(),vJ(),L3(),EU(x,e,t),PU(),hV(),Gb(x,si()),TU(x),HV(x,e,t)}const H4=24,Y4=8;function tW(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Se+H4,c=n-Se-H4;for(let u=t*.2;u<=t*.4;u+=Y4)for(let f=a;f<=c;f+=Y4){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,nW(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function nW(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of os({...e,x:t},r))a=Math.min(a,oW(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Se,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/js*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Se}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Se}function oW(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Se}let Ci=null,X4=null;function y9(){if(Ci)return Ci;const e=k("tawCanvas");return Ci=fb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=Q(l.birdX,Se,t-Se),l.birdY=Q(l.birdY,en+Se,n-en-Se)}),eJ(Ci.ctx),l.width=Ci.width,l.height=Ci.height,Ci}const b9=X7(()=>x9());function rW(){const e=_A(),t=e?performance.now():0;qp(),e?.("vol",performance.now()-t)}function lo(){return X4??=gi({step:b9.pas,draw:rW}),X4}const K4=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function x9(){if(!l.apercu)return E4();const e=K4.map(n=>l[n]),t=E4();return K4.forEach((n,o)=>{l[n]=e[o]}),t}const sW=40;function iW(e){tv({garderTenue:!0},!0),_p(),l.apercu=!0,e&&aW(e(l.width,l.height)),lo().start()}function aW({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+sW)/t),qp()}function cW(e){if(!l.apercu)return;const t=tW(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function lW({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,L9(),(Ns.actif||Zx!==null)&&(cf(l,null),DE()),(!e||!XE())&&HE(),ev(),cp())}function Kx(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function v9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",lo().stop(),$p(),D("tawPauseOverlay")?.classList.add("on"),Kx(!0))}function M9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Kx(!1),lo().start())}function uy(){l.injecting||l.apercu||(l.phase==="play"?v9():l.phase==="paused"&&M9())}function Voe(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",lo().stop(),$p(),!0)}function Joe(){l.phase==="paused"&&(l.phase="play",lo().start())}function Woe(){return l.phase!=="paused"||(l.phase="play",x9(),qp(),l.phase!=="play")?!1:l.injecting?(lo().start(),!1):(l.phase="paused",!0)}function Hoe(e){b9.regler(e)}let Zx=null;function Yoe(e){Zx=e}function uW(){l.apercu||Vb()&&(l.slowActive=!0,l.slowTimer=gb,DN())}let Kd=0;const fW=["left","top","width","height"];function w9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function A9(e){for(const t of fW)e.style.removeProperty(t)}function i1(){Kd&&window.clearTimeout(Kd),Kd=0;const e=k("tawStage");e.classList.remove("part","revient"),A9(e)}function dW(){i1();const e=k("tawStage"),t=()=>{i1(),e.classList.remove("show"),_p()};if(!w9(e))return t();e.classList.add("part");const n=ub(e);if(!(n>1))return t();Kd=window.setTimeout(t,n)}let Zd=0;function Gu(){Zd&&window.clearTimeout(Zd),Zd=0;const e=k("tawResult");e.classList.remove("part"),A9(e)}function hW(){Gu();const e=k("tawResult"),t=e.classList.contains("show")&&w9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=ub(e);return n>1?(Zd=window.setTimeout(Gu,n),!0):(Gu(),!1)}const k9="distance",C9="duree",Z4={libre:"Vol terminé",jour:"Vol du jour"};function pW(){l.phase="over",l.live=!1,lo().stop(),Ux(),Cp(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,Ns.actif){const n=Ns.finir(e);_o("#tawResult .g-over-title").textContent=Z4.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Ns.resultat().meilleur}`)}else{const n=am("zephyr",e);am(k9,l.progress);const o=Math.floor(l.dureePas/uo);am(C9,o),mt.noterVol({duree:o,score:e,distance:l.progress}),_o("#tawResult .g-over-title").textContent=Z4.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${Su("zephyr")}`)}dW(),Gu(),k("tawResult").classList.add("show")}function _p(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function ev(){D("tawStick")?.classList.add("on")}function mW(){lo().stop(),Ul(),Ux(),Cp(),lb(null),H.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,$p(),i1(),Gu(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),_p()}function L9(){const e=Ns.commencer();lb(e??Zx),H.jour(e!==null),G7()}function gW(){lb(null)}function tv({garderTenue:e=!1}={},t=!1){const n=hW();i1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=y9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Ul(),Ux(),Cp(),t?gW():L9(),hD(),MN(),qF(),jE(),DE(),l.phase="play",l.live=!0,(!e||!XE())&&HE(),ar("tawScore",0),ar("tawSouffle",0),gf(!1),Wr(),j8(),ev(),D("tawPauseOverlay")?.classList.remove("on"),Kx(!1)}function E9(){lo().start()}function S9(e={}){tv(e),E9()}function yW(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function bW(){kz(),qp()}function xW(){lo().stop(),l.phase="suspended"}function vW(e,t=0,n=0,o=e){Fz(),D("tiScoreSlot")?.classList.remove("on"),jE();const r=o?FA(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Wr(),l.relicTimer=QA,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,Z1(),fz(l.birdX,l.birdY,t);const i=Math.round(UA*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),ev(),lo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,lo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,gf(!1)),!o){uu(0),ar("tawScore",Math.floor(l.score)),Wr(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");uu(r),m&&ot.suivre(m);const g=t>0?Math.max(200,t-Qj):1500,y=performance.now(),v=M=>{const b=Math.min(1,Math.max(0,(M-y)/g)),w=1-Math.pow(1-b,3);ar("tawScore",Math.round(s+(p-s)*w));const A=Math.round(r*(1-w));if(ot.setValue(A),uu(A),m&&ot.suivre(m),b<1){requestAnimationFrame(v);return}ar("tawScore",p),ot.setValue(0),uu(0),ot.home(()=>{d=!0,h()})};requestAnimationFrame(v)}let ew=!1;function MW(){if(ew)return;ew=!0,y9(),$8({onDeath:pW,onRelicCaptured:Ez,onStake:(t,n,o)=>{_p(),ot.start(t,n),requestAnimationFrame(()=>ot.toEl("tiScoreSlot")),n>1?ot.porterFerveur(OE(t,n)):ot.setMult(o)}}),Xz({togglePause:uy,activateSlow:uW,fireTirage:Nz}),k("tawAgainBtn").addEventListener("click",()=>S9());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),uy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),M9())}),db(()=>{l.phase==="play"&&v9()}),cp()}function wW(e){l.gaugesHeld=e}const _t={install:MW,start:S9,preparer:tv,envol:E9,placeDeDepart:yW,apercu:iW,choisirDepart:cW,finApercu:lW,stop:mW,suspend:xW,togglePause:uy,resumeFromInjection:vW,arreterSpectateur:Ul,holdGauges:wW,nameInfo:jz,hideName:bW,features:q8};function Cn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function fy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function AW(e,t,n){return n?!!(Cn(e)===n||t.some(o=>Cn(o)===n)||n.length>=4&&(fy(n,Cn(e))<=2||t.some(o=>{const r=Cn(o);return r.length>=4&&fy(n,r)<=2}))):!1}function kW(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function P9(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const CW=5,LW=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function Mi(e){return Math.max(1,Math.min(CW,e|0))}function EW(e,t){e&&(t!=null&&(e.textContent=String(t)),ua(e,"juice-pop"))}function SW(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function nv(e){return e?.querySelector(":scope > .juice-combo")??null}function Ff(e,t,n=!1){if(!e)return;let o=nv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=Mi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ua(o,"bump"),n&&ua(o,"shake")}function T9(e,t){nv(e)?.classList.toggle("warn",t)}function Oa(e){const t=nv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function PW(e){if(H.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Ua(e){const t=e.combo??0,n=Mi(t);if(e.scoreEl&&e.scoreValue!=null&&EW(e.scoreEl,e.scoreValue),e.host&&Ff(e.host,t,e.perfect??!1),H.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&SW(o,r,s);const i=LW.find(a=>a.at===t);i&&PW(i.label)}let Zm=null;function D9(){return Zm??=cb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Zm=null,e}),Zm}const TW=`[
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
]`,DW=`{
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
}`,BW=`{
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
`,Xo=JSON.parse(TW),RW=JSON.parse(DW),FW=JSON.parse(BW);function B9(e){return RW[e]??null}function $W(e){return FW[e]??null}function mu(e){return e!==""&&e!=="—"}function qW(e){return mu(e)?e.split(" et "):[]}const tw={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function _W(e,t){return tw[e.kind]===tw[t.kind]}function nw(e,t){return Cn(e.title)===t||e.accepted.some(n=>Cn(n)===t)}function IW(e,t,n){return AW(e.title,e.accepted,t)?nw(e,t)?!0:!n.some(o=>o!==e&&nw(o,t)):!1}function Qa(e,t){k(e).addEventListener("click",()=>{H.active||t()})}const a1=new Set;function R9(e){return a1.add(e),()=>a1.delete(e)}function Xoe(e){for(const t of a1)e?t.figer():t.rendre()}function Koe(){for(const e of[...a1])e.ecouler()}function $f({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}H.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return R9({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const e2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],OW=["1","2","3","4","5","6","7","8","9","0"],UW=["W","X","C","V","B","N","'","-"],ov="⌫",ow="123",QW="ABC";function NW(e,t){return t===ov?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Za(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===ov&&n.setAttribute("aria-label","Effacer"),n}function Md(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function F9(e,t){const n=Md(e2[0].map(c=>Za(c))),o=Za(ow,"large");e.append(n,Md(e2[1].map(c=>Za(c))),Md([...UW.map(c=>Za(c)),Za(ov,"large")]),Md([o,Za(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?OW:e2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?QW:ow};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=NW(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(lf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const jW="(orientation: landscape) and (max-height: 500px)",lr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},$9=42,GW=24,Nc=e=>Math.min(1,Math.max(0,e)),dy=e=>e*e*(3-2*e),q9=e=>1-(1-e)**3;function Vi(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function _9(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function I9(){return matchMedia(jW).matches}function zW(e,t,n,o=lr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Nc((e-t*s)/r)}function VW(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,$9-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function O9(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function U9(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function rv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function JW(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function Q9(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/lr.duree):Math.max(n,t-c/lr.retour)},i=gi({step(){return s(1e3/uo),t!==n},draw:r}),a=c=>{n=c,_9()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){I9()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*lr.retour):0,pas(c){s(c),r()}}}function WW(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Vi(e,s,1)*t,y:Vi(e,s,2)*n,rayon:n*.5+Vi(e,s,4)*n*.45,retard:Vi(e,s,3)*.32}))}function HW(e,t){const{style:n}=e.el;if(t<=0){N9(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-dy(Nc((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(lr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),rv(n);return}n.filter=`blur(${(dy(Nc(t*1.7))*lr.flou).toFixed(2)}px)`,U9(n,O9(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*q9(Nc((t-o.retard)/.62))}))))}function N9(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),rv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function j9(e,t){let n=[];return Q9({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=VW(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:WW(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>HW(r,zW(o,s,n.length)))},rendre(){for(const o of n)N9(o),o.eau.remove();n=[]}})}function YW(e,t,n=GW){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Vi(f,d,7)*.4)*a,p=r+(f+.3+Vi(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function XW(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function KW(e,t){let n=null,o=[];return Q9({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=YW(r,XW(s)).map(v=>({...v,px:(v.x-a)*d,py:(v.y-c)*d})),m=p.map(v=>Math.hypot(f-v.px,$9-v.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((v,M)=>({x:v.px,y:v.py,rayon:h*(.9+Vi(v.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-lr.ecart);n.style.opacity=(1-dy(Nc((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(lr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),U9(n.style,O9(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*q9(Nc((r-i.d*lr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),rv(n.style),delete n.dataset.eau),n=null,o=[]}})}const c1=new WeakMap;function G9(e){const t=c1.get(e);t!==void 0&&clearTimeout(t),c1.delete(e)}function z9(e){G9(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Ip(e,t=!1){G9(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!I9()||_9()){e.classList.remove("part"),te(e);return}e.classList.add("part"),c1.set(e,setTimeout(()=>{c1.delete(e),e.classList.remove("part"),te(e)},lr.listePart))}const ZW={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function eH(e,t,n,o=Math.random){const r=ZW,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const v=c(g,y,u);v>d&&(d=v,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let v=r.marge;v<=n-u.h-r.marge;v+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,v,u.w,u.h,r.ecartMin)){f={x:M,y:v};break e}const b=a(M,v,u.w,u.h);b<y&&(y=b,f={x:M,y:v})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const wd=2e4,V9=45e3,rw=4e3,sw=.45,tH=2400,nH=2600,oH=3800,rH=2e3,sH=2400,iH=[0,.2,.4,.55,.7];let Op=!1,Si=[],Qo=null,zu=0,_r=0,jn=!1,Vu=0,kr=0,Ju=3,l1=0,Po=!1,or=0,u1=!0,sv=0,je=!1,Us=[],f1=0,ws=0,hy=[],Up=[],Q0=0,As=[];const d1=new Set,Aa=j9(()=>k("stage"),()=>As.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function aH(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function cH(){const e=je?iH[Math.min(4,Math.max(0,H.level-1))]:Math.min(1,sv/8);return{cap:sw-(sw-.2)*e,start:rw+(8e3-rw)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function lH(){if(je){const t=Xo.filter(n=>n.tier===H.level);return dh("pixele",t.length?t:Xo,n=>n.title)}Si.length||(Si=Qt(Xo.map((t,n)=>n)));let e=Si.pop();return Qo&&Xo[e].title===Qo.title&&Si.length&&(Si.unshift(e),e=Si.pop()),Xo[e]}function uH(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=eH(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const fH=/[a-z0-9\u00c0-\u024f]/i;function J9(e){return fH.test(e)}function dH(e){const t=[...e].map(J9),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Qt(n.filter(i=>!o(i)));return r.concat(s)}function hH(e,t){return t>0&&e>=t?1:0}function pH(e){hy=[...e].map(n=>({ch:n,letter:J9(n)})),Up=dH(e),Q0=0;const t=k("amask");t.style.setProperty("--mask-n",String(hy.length)),t.classList.remove("rate")}function py(){const e=new Set(Up.slice(0,Q0)),t=k("amask");te(t),hy.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function mH(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),d1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);d1.add(a)})}function W9(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function iv(){for(const e of d1)clearInterval(e);d1.clear()}function gH(e){const t=document.createElement("span");t.className="flag";const n=$W(e);return n?(t.innerHTML=n,t):(D9().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function yH(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=B9(e.val)??"";else if(e.kind==="pays")t.append(...qW(e.val).map(gH),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?P9(n):n}return t}function Wu(){Qo=lH();const e=Qo;cancelAnimationFrame(_r),jn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",ka(),Aa.oublier(),t.focus(),pH(e.title),py();const n=kW(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(mu),r=[];n.forEach((y,v)=>{const M=n.length>1?tH*Math.pow(v/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:nH}),mu(e.year)&&r.push({kind:"year",val:e.year,at:oH}),mu(e.studio)&&r.push({kind:"studio",val:e.studio,at:rH}),B9(e.title)&&r.push({kind:"motif",val:e.title,at:sH}),mu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=wd-6e3,a=Qt(r);a.forEach((y,v)=>{y.at=Math.round(s+(i-s)*(a.length>1?v/(a.length-1):0))}),iv();const c=k("stage");te(c),As=[{kind:"categorie",val:P9(e.kind),at:0},...a].map(y=>{const v=yH(y);return c.appendChild(v),{...y,shown:!1,gone:!1,hideAt:0,el:v}}),uH(As);const f=cH(),d=je?0:Math.floor(Up.length*f.cap);let h=!1;zu=performance.now();let p=0,m=zu;const g=y=>{if(ws){m=y,_r=requestAnimationFrame(g);return}const v=y-zu,M=Math.min(1,v/wd),b=Aa.enCours();b||(p+=y-m),m=y;let w=0;je?w=H9(y):k("timebar").style.width=`${100-M*100}%`;const A=k("score").parentElement;if(T9(A,jn&&(je?w:M)>.82&&kr>=2),!b)if(v>=wd-f.finalWin){if(!h){h=!0;for(const L of As)L.shown=!0,L.gone=!1,L.el.classList.add("in"),L.kind==="year"&&W9(L.el,L.val)}}else for(const L of As)!L.shown&&p>=L.at&&(L.shown=!0,L.el.classList.add("in"),L.hideAt=p+aH(L.kind)*f.flashMul,L.kind==="year"&&mH(L.el,L.val)),L.shown&&!L.gone&&p>=L.hideAt&&(L.gone=!0,L.el.classList.remove("in"));const C=p-f.start,E=je?hH(As.filter(L=>L.shown).length,As.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(wd-f.start))));if(E>Q0&&(Q0=E,py()),je?w>=1:M>=1){ul(!1);return}jn&&(_r=requestAnimationFrame(g))};_r=requestAnimationFrame(g)}function H9(e){const t=Math.min(1,(e-f1)/V9);return k("timebar").style.width=`${100-t*100}%`,H.showTime(1-t),t}function Y9(e){!ws&&H9(e)>=1||(_r=requestAnimationFrame(Y9))}function iw(){if(or=0,je&&H.ecoule){Po=!0,k("go").disabled=!0,yy();return}Wu()}function ul(e){if(!Qo)return;const t=Qo;jn=!1,cancelAnimationFrame(_r);const n=e&&Aa.enCours();ka(e);const o=e?0:Aa.retourRestant();H.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(mt.reconnaitre("pixele",t.title),mt.mesurer("pixele",Math.round(performance.now()-zu)));const r=k("score").parentElement;T9(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||je,e||(k("go").textContent="Suivant"),iv();for(const a of n?[]:As)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&W9(a.el,a.val);if(Q0=Up.length,py(),k("amask").classList.toggle("rate",!e),je||(k("timebar").style.width="0%"),e){kr++;const c=100*(je?1:Mi(kr));Vu+=c,sv++,kr>l1&&(l1=kr),Ua({scoreEl:k("score"),scoreValue:Vu,gain:c,host:r,combo:kr,perfect:!0}),k("result").className="result bad",te(k("result")),je&&(Us.push(!0),gy(),jr(Us)&&(Po=!0,k("go").disabled=!0,yy())),Po||(or=setTimeout(iw,o+xa))}else kr=0,Oa(r),Ju--,as("aLives",Ju,je?Dt:3),k("result").className="result bad",te(k("result")),je?(Us.push(!1),gy(),s=jr(Us)||H.ecoule,s||(or=setTimeout(iw,o+Yr))):s=Ju<=0;k("score").textContent=String(Vu),k("streak").textContent=String(kr),je&&!Po&&!s&&(_r=requestAnimationFrame(Y9)),s&&(Po=!0,k("go").disabled=!0,or=setTimeout(()=>{or=0,yy()},o+Yr))}function my(e){if(!jn||!Qo)return;const t=Cn(e);if(t){if(IW(Qo,t,Xo)){ul(!0);return}ul(!1)}}let Xs=[],xo=-1;function ka(e=!1){Ip(k("sug")),Xs=[],xo=-1,e||Aa.fermer()}function X9(){const e=k("sug");te(e),Xs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===xo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function bH(){const e=Cn(k("answer").value),t=Qo;if(!jn||!t||e.length<1){ka();return}if(Xs=Xo.filter(n=>_W(n,t)&&Cn(n.title).includes(e)).slice(0,6),!Xs.length){ka();return}xo=-1,X9(),z9(k("sug")),Aa.ouvrir()}function aw(e){const t=Xs[e];t&&(k("answer").value=t.title,ka(!0),my(t.title))}function gy(){const e=D("aRemain");if(!e)return;if(!je){e.style.display="none";return}const t=Ba(Us);e.textContent=Ra(t),e.style.display="",H.showDiamonds(t)}function yy(){Po=!0,jn=!1,cancelAnimationFrame(_r),k("go").disabled=!0,k("answer").disabled=!0;const e=je&&!H.ecoule&&Sl(Us);qa("aOver",e);const t=k("aOverSub");te(t),je?(H.report(e),k("aOverScore").textContent=`${Us.filter(Boolean).length} / ${mi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${Vu}`,t.style.display="",t.append(`Série max ${l1}`)),je||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function K9(){or&&clearTimeout(or),or=0}function Z9(){K9(),je=H.active,Us=[],Vu=0,kr=0,sv=0,Ju=je?Dt:3,l1=0,Po=!1,k("score").textContent="0",k("streak").textContent="0",Ff(k("score").parentElement,0),as("aLives",Ju,je?Dt:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Si=[],jn=!1,k("result").textContent="",k("result").className="result",gy()}function by(){Op=!0,Z9(),u1=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",f1=performance.now(),Wu()}function xH(){Op=!0,u1=!0,Z9(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function vH(){K9(),Op=!1,jn=!1,cancelAnimationFrame(_r),iv(),ka(),Ip(k("sug"),!0),Aa.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let cw=!1;function MH(){if(cw)return;cw=!0;const e=k("answer");e.addEventListener("input",bH),F9(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&aw(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{Po||u1||or||(jn?e.value.trim()?my(e.value):ul(!1):Wu())}),k("aGoBtn").addEventListener("click",by),Qa("aOverAgain",by),Go(t=>{if(!Op)return!1;if(or)return t.key==="Enter";if(Po)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(u1)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),xo+=t.key==="ArrowDown"?1:-1,xo<0&&(xo=Xs.length-1),xo>=Xs.length&&(xo=0),e.value=Xs[xo].title,X9(),!0):t.key==="Escape"?(ka(),!0):t.key!=="Enter"?!1:n&&xo>=0?(t.preventDefault(),aw(xo),!0):jn?(e.value.trim()?my(e.value):Wu(),!0):(Wu(),!0)},{section:"game",allowWhileTyping:!0})}function wH(){Po||!jn||!Qo||ul(!1)}function AH(){Po||!jn||!Qo||ul(!0)}R9({figer(){je&&!ws&&(ws=performance.now())},rendre(){if(!ws)return;const e=performance.now()-ws;ws=0,zu+=e,f1+=e},ecouler(){if(!je)return;ws=0,f1=performance.now()-V9-1}});const kH={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:xH,stop:vH,begin:by,passer:wH,reussir:AH},qf=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],CH=qf.length,av=3,eS=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],xy=eS.length,LH=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],lw={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},EH=4e4;let gu=0,Ji=1,h1=av,Oi=0,rt=!1,Qs=[],Fo=2,Ss=2,ia=[],Zr=[],To=0,st="idle",tS=0;const p1=new Set;function cv(e,t){const n=setTimeout(()=>{p1.delete(n),e()},t);p1.add(n)}function Ql(){for(const e of p1)clearTimeout(e);p1.clear()}const Qp=$f({fillId:"mtimeFill",duration:EH,onExpire:()=>{!rt||st==="over"||wy(!1)}}),nS=e=>eS[Math.min(e,xy)-1];function SH(e){const t=nS(e)[2];return e<=xy?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-xy)))}const uw=e=>25*e;function PH(e){const t=H.level,n=LH[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function TH(e){return X1([...Array(qf.length).keys()]).slice(0,e)}const t2=e=>`var(${qf[e].jeton})`;function vy(){const e=k("mhud");te(e);const t=Ba(Qs);if(rt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ra(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),as("mLives",h1,rt?Dt:av),rt&&H.showDiamonds(t)}function DH(){const e=k("mgrid");te(e),e.style.gridTemplateColumns=`repeat(${Ss},1fr)`,e.style.width=lw[Ss]??lw[4];for(let t=0;t<Fo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{st==="recall"&&(To=t,ui())}),e.appendChild(n)}}function ui(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),st==="observe"){t.style.backgroundColor=t2(ia[n]);return}if(st==="reveal"){t.style.backgroundColor=t2(ia[n]),Zr[n]===ia[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=Zr[n];t.style.backgroundColor=r>=0?t2(r):"transparent",st==="recall"&&n===To&&t.classList.add("m-cur")})}function BH(){const e=k("mswatches");te(e),qf.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>sS(n)),e.appendChild(o)})}function oS(e){for(const t of Gn("#mswatches button"))t.disabled=e}function My(){Ql();const e=rt?PH(Math.min(Qs.length,2)):nS(Ji);Fo=Math.min(e[0],CH),Ss=e[1],ia=TH(Fo),Zr=new Array(Fo).fill(-1),To=0,st="idle",DH(),vy(),ui(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),te(k("mbanner")),cv(rS,950)}function rS(){if(k("mstartBtn").classList.add("hidden"),st="observe",tS=performance.now(),ui(),te(k("mbanner")),rt){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}cv(Np,SH(Ji))}function fw(){st==="observe"&&(k("mstartBtn").classList.add("hidden"),Np())}function Np(){st="recall",Zr=new Array(Fo).fill(-1),To=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,oS(!1),te(k("mbanner")),ui()}function sS(e){st==="recall"&&(Zr[To]=e,To=Math.min(Fo-1,To+1),ui())}function m1(){if(st!=="recall")return;st="reveal",k("mvalidBtn").disabled=!0,oS(!0);let e=0;for(let r=0;r<Fo;r++)Zr[r]===ia[r]&&e++;ui();const t=e===Fo;t&&mt.mesurer("memoire",Math.round(performance.now()-tS));const n=ia.findIndex((r,s)=>Zr[s]!==r);H.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){gu++;const r=uw(Ji)*e*(rt?1:Mi(gu));Oi+=r,k("mtotal").textContent=String(Oi),Ua({scoreEl:k("mtotal"),scoreValue:Oi,gain:r,host:o,combo:gu,perfect:!0})}else gu=0,Oi+=uw(Ji)*e,k("mtotal").textContent=String(Oi),Oa(o),h1--,vy();if(rt&&(Qs.push(t),vy()),!t){const r=k("mbanner");te(r);const s=document.createElement("b");s.textContent=`${e}/${Fo}`,r.append(s," cases")}rt&&jr(Qs)&&Qp.pause(),cv(()=>{if(rt){if(jr(Qs)){wy(Sl(Qs));return}Ji++,My();return}if(h1<=0){wy(!1);return}t&&Ji++,My()},t?xa:Yr)}function wy(e){Ql(),Qp.stop(),st="over",rt||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),te(k("mbanner"))),qa("mresult",e),rt?(H.report(e),k("mgain").textContent=`${Qs.filter(Boolean).length} / ${mi}`):k("mgain").textContent=`Total ${Oi} points`,k("mroundName").textContent="",rt||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function iS(){Ql(),rt=H.active,Qs=[],Ji=rt?5:1,h1=rt?Dt:av,Oi=0,gu=0,Ff(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",rt),k("mresult").classList.remove("show"),BH(),k("mswatches").classList.remove("hidden"),My(),Qp.start(rt)}function RH(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function FH(){Ql(),Qp.stop(),st="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),te(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function aS(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",iS()}let dw=!1;function $H(){dw||(dw=!0,k("mstartBtn").addEventListener("click",()=>{rt?fw():rS()}),k("mvalidBtn").addEventListener("click",m1),Qa("mnextBtn",iS),k("mGoBtn").addEventListener("click",aS),Go(e=>{if(rt&&st==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),fw(),!0;if(st!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Fo/Ss);let o=Math.floor(To/Ss),r=To%Ss;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Ss-1,r+1));const s=o*Ss+r;return s<Fo&&(To=s),ui(),!0}if(t==="Enter")return e.preventDefault(),m1(),!0;if(t==="Backspace")return e.preventDefault(),Zr[To]=-1,ui(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=qf.length&&(e.preventDefault(),sS(n-1)),!0}return!1},{section:"memoire"}))}function qH(){!rt||st==="over"||st==="reveal"||(Ql(),k("mstartBtn").classList.add("hidden"),st!=="recall"&&Np(),m1())}function _H(){!rt||st==="over"||st==="reveal"||(Ql(),k("mstartBtn").classList.add("hidden"),st!=="recall"&&Np(),Zr=[...ia],m1())}const IH={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:RH,stop:FH,begin:aS,passer:qH,reussir:_H};let n2=null;function cS(){return n2??=cb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw n2=null,e}),n2}function OH(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const UH=1.5,QH=1.04;function NH(e){const[t,n,o,r]=e,s=lv(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function lv(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*UH,Math.max(t,n)*QH)}const jH=.1,GH=.1,hw=new WeakMap;function lS(e){let t=hw.get(e);return t||(t=zH(e.d),hw.set(e,t)),t}function zH(e){const t=VH(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*jH),r=pw(o.map(c=>c.boite)),s=HH(r),i=lv(r)*GH,a=t.filter(c=>o.includes(c)||YH(c.boite,s)||XH(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:pw(a.map(c=>c.boite))}}function VH(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:WH(f),aire:JH(f)})}return t}function JH(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function WH(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function pw(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function HH(e){const[t,n,o,r]=e,s=lv(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function YH(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function XH(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const uS=["contour","drapeau","capitale"],fS=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),KH=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function ZH(e){return uS.filter(t=>!(t==="capitale"&&fS.has(e.fr))&&!(t==="drapeau"&&KH.has(e.fr)))}function eY(){const e=new URLSearchParams(location.search).get("forme");return uS.find(t=>t===e)??null}function tY(e,t=Be){const n=ZH(e),o=eY();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function nY(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return fS.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const mw=2,oY=4;function rY(e,t,n){const o=Cn(e);if(!o)return null;const r=t.find(c=>Cn(c.fr)===o);if(r)return r;if(o.length<oY)return null;const s=c=>fy(o,Cn(c.fr));if(n&&s(n)<=mw)return n;let i=null,a=mw+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const uv=[1e3,750,500,300,150],sY=45e3,gw="http://www.w3.org/2000/svg";let yu=0,on=null,Ur=0,sn=!1,fl=0,Hu=0,fv=[],yw=null,dl=3,Wi=0,ao=!1,De=!1,Ca=[],mr=!1,dS=0,no=[],g1=new Map,hS={},Ay=0;const y1=new Set;function b1(e,t){const n=setTimeout(()=>{y1.delete(n),e()},t);y1.add(n)}function pS(){for(const e of y1)clearTimeout(e);y1.clear()}const dv=$f({fillId:"ctimeFill",duration:sY,onExpire:()=>iY()});function iY(){!De||ao||!on||(sn=!0,ao=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,fi(),hv(on.fr,!0,!0),Oa(_o("#carte .g-hud")),b1(()=>{mr||Gp()},Yr))}function ky(){return _o("#carte .g-hud")}function jp(){k("cHudTotal").textContent=String(fl),k("ctotal").textContent=String(fl),as("cLives",dl,De?Dt:3)}function mS(){const e=D("cRemain");if(!e)return;if(!De){e.style.display="none",e.textContent="";return}const t=Ba(Ca);e.textContent=Ra(t),e.style.display="block",H.showDiamonds(t)}function aY(e){return rY(e,no,on)}function hv(e,t,n=!1){const o=k("cmask");te(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Br=[],vo=-1,gS=null;const _f=KW(()=>k("cshape").querySelector("svg"),()=>gS),If=j9(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function fi(e=!1){Ip(k("csug")),Br=[],vo=-1,!e&&(_f.fermer(),If.fermer())}function yS(){const e=k("csug");te(e),Br.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===vo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function cY(){const e=Cn(k("canswer").value);if(!De||sn||e.length<1){fi();return}if(Br=no.filter(t=>Cn(t.fr).includes(e)).slice(0,6),!Br.length){fi();return}vo=-1,yS(),z9(k("csug")),_f.ouvrir(),If.ouvrir()}function nu(e){if(!De||sn)return;const t=aY(e);t&&pv(t===on)}function pv(e){fi(e),sn=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?v1(!0,uv[Ur]):(dl--,jp(),v1(!1,0))}function lY(){const e=g1.get(H.level)??[];return dh("carte",e.length?e:no,t=>t.fr)}function bS(){const e=k("cstages");te(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Ur&&(r.className="on"),e.appendChild(r)}const t=k("chint");te(t);const n=document.createElement("b");n.textContent=String(uv[Ur]),t.append(n," pts en jeu")}function uY(e){const t=fv[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function bw(e){const t=k("cchoices");te(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>gY(n,o)),t.appendChild(o)}}function fY(){if(!on)return;const e=on;if(De){const o=g1.get(e.tier)??[];let r=Qt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Qt(no.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}bw(Qt([e,...r]));return}const t=Wi<=6?4:Wi<=9?5:6;let n;if(Wi<=3)n=Qt((g1.get(e.tier)??[]).filter(o=>o!==e));else{let o=Qt(no.filter(r=>r!==e&&r.cont===e.cont));if(Wi>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Qt(no.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Qt(no.filter(o=>o!==e&&!n.includes(o))))),bw(Qt([e,...n.slice(0,t-1)]))}function dY(e){const t=lS(e),[n,o,r,s]=t.vb;gS=t.vb;let i;if(De)i=NH(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");te(a);const c=document.createElementNS(gw,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(gw,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function hY(e){const t=k("cshape");te(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(hS[e.fr]??"")}`,t.appendChild(n)}function pY(e){const t=k("cshape");te(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function mY(e,t){_f.oublier(),If.oublier(),t==="drapeau"?hY(e):t==="capitale"?pY(e):dY(e)}function xS(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=Hu<fv.length?"":"hidden")}function x1(){if(sn=!1,Ur=0,Hu=0,Wi++,De)on=lY();else do on=CT(no);while(no.length>1&&on.fr===yw);const e=on;yw=e.fr;const t=tY(e);if(fv=nY(e,t),mY(e,t),dS=performance.now(),te(k("cclues")),bS(),De){hv(e.fr,!1),fi(),te(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,b1(()=>{!mr&&De&&!sn&&o.focus()},60)}else fY();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),xS(),k("cnextBtn").textContent="Suivant",jp()}function vS(){if(!(Ur>=4)){for(Ur++,bS();Hu<Ur;)uY(Hu),Hu++;xS()}}function gY(e,t){if(!sn){if(e===on){sn=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;v1(!0,uv[Ur]);return}t.classList.add("wrong"),t.disabled=!0,dl--,jp(),dl<=0||Ur>=4?(sn=!0,v1(!1,0)):vS()}}function v1(e,t){if(!on)return;const n=on,o=e?0:Math.max(_f.retourRestant(),If.retourRestant());if(H.signaler(e?"manche-gagnee":"manche-ratee"),e&&(mt.reconnaitre("carte",n.fr),mt.mesurer("carte",Math.round(performance.now()-dS))),!De&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(De&&hv(n.fr,!0,!e),!e&&!De)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?De||(yu++,r=t*Mi(yu)):yu=0,fl+=r,jp(),e?Ua({scoreEl:k("cHudTotal"),scoreValue:fl,gain:r,host:ky(),combo:De?0:yu,perfect:!0}):Oa(ky()),De){Ca.push(e),mS(),ao=jr(Ca),b1(()=>{mr||(ao?Gp():x1())},o+(e?xa:Yr));return}if(e){b1(()=>{mr||x1()},o+xa);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(tI);const s=k("cgain");te(s),s.className="pts",dl<=0&&(ao=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function Gp(){dv.stop(),pS(),De||k("cresult").classList.remove("show");const e=De&&!H.ecoule&&Sl(Ca);qa("cOver",e),De?(H.report(e),k("cOverScore").textContent=`${Ca.filter(Boolean).length} / ${mi}`,te(k("cOverSub"))):(k("cOverScore").textContent=`Total ${fl} points`,k("cOverSub").textContent=`${Wi} pays affrontés`),k("cOver").classList.add("show")}function Cy(){De=H.active,Ca=[],mr=!1,dl=De?Dt:3,fl=0,Wi=0,ao=!1,yu=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",De),k("cTotalWrap").style.display=De?"none":"",fi();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,te(k("cmask")),mS(),Ff(ky(),0),x1(),dv.start(De)}function MS(){return Promise.all([cS(),D9()]).then(([e,t])=>{no.length||(no=e,g1=OH(e),hS=t)})}function wS(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",no.length){Cy();return}const e=++Ay;De=H.active,Ca=[],on=null,ao=!1,mr=!1,sn=!0,MS().then(()=>{e===Ay&&!mr&&!ao&&Cy()},()=>{})}function yY(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function bY(){sn=!0,mr=!0,Ay++,fi(),Ip(k("csug"),!0),_f.oublier(),If.oublier(),dv.stop(),pS(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let xw=!1;function xY(){if(xw)return;xw=!0;const e=k("canswer");e.addEventListener("input",cY),F9(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),vo+=t.key==="ArrowDown"?1:-1,vo<0&&(vo=Br.length-1),vo>=Br.length&&(vo=0),e.value=Br[vo].fr,yS();return}if(t.key==="Escape"){fi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!De||mr||sn))){if(o&&vo>=0){const r=Br[vo];e.value=r.fr,nu(r.fr);return}nu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Br[Number(n.dataset.i)];o&&(e.value=o.fr,nu(o.fr))}),k("cgo").addEventListener("click",()=>{De&&nu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{sn||vS()}),k("cnextBtn").addEventListener("click",()=>{ao?Gp():x1()}),Qa("cOverAgain",Cy),k("cGoBtn").addEventListener("click",wS),Go(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!De||mr||sn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),nu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function vY(){if(!(!De||ao)){if(!on){ao=!0,Gp();return}sn||pv(!1)}}function MY(){!De||ao||!on||sn||pv(!0)}const wY={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:yY,stop:bY,begin:wS,passer:vY,reussir:MY},Yu=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],AS=e=>`var(${e.jeton})`,kS=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];kS.map(e=>e.tries);const CS=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],AY=75e3;let bu=0,M1=0,w1=0,Pt=3,di=5,aa=6,Ly=!1,A1=[],Do=[],On=[],Sn=!1,hl=0,zp=!1,kn=0,k1=3,es=!1,St=!1,ca=!1;const vw=e=>Be()*e|0,Vp=$f({fillId:"ktimeFill",duration:AY,onExpire:()=>{!St||es||(Sn=!0,ca=!1,es=!0,Oa(_o("#code .g-hud")),mv(),yv())}});function mv(){const e=D("kRemain");if(!e)return;if(!St){e.style.display="none",e.textContent="";return}const t=Ba(es?[ca]:[],1);e.textContent=Ra(t),e.style.display="",H.showDiamonds(t)}function Ey(){k("kHudTotal").textContent=String(hl),k("ktotal").textContent=String(hl);const e=D("kHudTotalWrap"),t=D("kLives");if(St){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),as("kLives",k1,3)}function kY(){if(Ly)return Array.from({length:Pt},()=>vw(di));const e=Array.from({length:di},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=vw(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Pt)}function CY(e){let t=0;const n=new Array(Yu.length).fill(0),o=new Array(Yu.length).fill(0);for(let s=0;s<Pt;s++)e[s]===A1[s]?t++:(n[A1[s]]++,o[e[s]]++);let r=0;for(let s=0;s<Yu.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function N0(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=Yu[e];n.style.backgroundColor=AS(o),n.setAttribute("aria-label",o.name)}return n}function LY(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Pt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function EY(){return Pt<=3?38:Pt===4?36:Pt===5?34:30}function SY(){return Pt<=4?10:9}function Mw(e){for(let t=0;t<Pt;t++){const n=On[t],o=n!=null?N0(n):N0(-1,"slot");t===kn&&o.classList.add("sel"),o.addEventListener("click",()=>{Sn||(kn=t,Of())}),e.appendChild(o)}}function Of(){const e=k("kboard");te(e),St?(e.style.setProperty("--kpeg",`${EY()}px`),e.style.setProperty("--kgap",`${SY()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(aa)),t.style.setProperty("--k-long",String(Pt)),t.style.setProperty("--k-couleurs",String(di));for(let o=0;o<aa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Do.length){const a=Do[o];r.classList.add("done");for(const c of a.g)i.appendChild(N0(c));r.appendChild(i),r.appendChild(LY(a.fb.ex,a.fb.co))}else if(o===Do.length&&!Sn)r.classList.add("active"),Mw(i),r.appendChild(i);else{for(let a=0;a<Pt;a++)i.appendChild(N0(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(te(n),!Sn&&Do.length<aa){const o=document.createElement("div");o.className="k-pegs",Mw(o),n.appendChild(o)}k("kokBtn").disabled=Sn||On.includes(null)||On.length!==Pt}function PY(){const e=k("kpalette");te(e);for(let t=0;t<di;t++){const n=Yu[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=AS(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>LS(t)),e.appendChild(o)}}function ww(){for(let e=0;e<Pt;e++)if(On[e]==null)return e;return-1}function LS(e){if(Sn||e>=di||((kn<0||kn>=Pt)&&(kn=ww()),kn<0))return;On[kn]=e;const t=ww();t>=0&&(kn=t),Of()}function Aw(){if(!Sn){if(On[kn]!=null)On[kn]=null;else for(let e=kn-1;e>=0;e--)if(On[e]!=null){On[e]=null,kn=e;break}Of()}}function kw(){if(Sn||On.includes(null))return;const e=On.map(o=>o),t=CY(e);Do.push({g:e,fb:t});const n=t.ex===Pt;On=new Array(Pt).fill(null),kn=0,(n||Do.length>=aa)&&gv(n),Of()}function ES(){const e=St?kS[Math.min(4,Math.max(0,H.level-1))]:CS[M1];Pt=e.len,di=e.colors,aa=e.tries,Ly=e.repeats,!St&&w1>0&&(aa=Math.max(7,aa-w1)),A1=kY(),Do=[],On=new Array(Pt).fill(null),kn=0,Sn=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(te(t),!St){const n=document.createElement("b");n.textContent=String(Pt);const o=document.createElement("b");o.textContent=String(di),t.append(n," cases · ",o,Ly?" couleurs · répétitions":" couleurs · sans répétition")}PY(),Of(),Vp.start(St)}function gv(e){Vp.stop(),Sn=!0,H.signaler(e?"manche-gagnee":"manche-ratee",null,Dt),e&&mt.mesurer("code",Do.length),St||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(Do.length-1)*120):0;e?(bu++,t*=St?1:Mi(bu)):bu=0,hl+=t,Ey();const n=_o("#code .g-hud");if(e?Ua({scoreEl:k("kHudTotal"),scoreValue:hl,gain:t,host:n,combo:St?0:bu,perfect:!0}):Oa(n),St){ca=e,es=!0,mv(),yv();return}k("kverdict").textContent=e?`résolu en ${Do.length} essai${Do.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");te(o);for(const s of A1)o.appendChild(N0(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(k1--,Ey()),e&&(M1<CS.length-1?M1++:w1++),k1<=0&&(es=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function yv(){Vp.stop(),St||k("kresult").classList.remove("show"),qa("kOver",ca),St?(H.report(ca),k("kOverScore").textContent=`${ca?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${hl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function SS(){St=H.active,ca=!1,M1=0,w1=0,hl=0,k1=3,es=!1,zp=!0,bu=0,k("kPlayArea").classList.toggle("kdefi",St),k("kOver").classList.remove("show"),Ff(_o("#code .g-hud"),0),mv(),Ey(),ES()}function PS(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",SS(),k("kTotalWrap").style.display=St?"none":""}function TY(){zp=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function DY(){zp=!1,Sn=!0,Vp.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let Cw=!1;function BY(){Cw||(Cw=!0,k("keraseBtn").addEventListener("click",Aw),k("kokBtn").addEventListener("click",kw),k("knextBtn").addEventListener("click",()=>{es?yv():ES()}),Qa("kOverAgain",SS),k("kGoBtn").addEventListener("click",PS),Go(e=>!zp||Sn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=di?(LS(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),Aw(),!0):e.key==="Enter"?(kw(),!0):!1,{section:"code"}))}function RY(){!St||Sn||es||gv(!1)}function FY(){!St||Sn||es||gv(!0)}const $Y={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:TY,stop:DY,begin:PS,passer:RY,reussir:FY},qY=["+","−","×","÷"],_Y=3,o2=["calcul","voles","symboles"],bv=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],IY=bv.length;function Jp(e){return bv[TS(e)-1]}function TS(e){return Math.min(IY,Math.max(1,Math.floor(e)||1))}function OY(e,t="calcul"){const n=Jp(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function UY(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const DS=Math.max(...bv.map(e=>String(UY(e)).length));function ms(e,t){return go(Math.min(e,t),Math.max(e,t))}function Sy(e,t){const n=Jp(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=ms(o,n.addMax-o),s=ms(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=ms(Math.min(2*o,n.addMax),n.addMax),s=ms(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=ms(n.tableMin,n.tableMax),s=ms(n.multMin,n.multMax);return go(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=ms(n.tableMin,n.tableMax),s=ms(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function BS(){let e=[];return()=>(e.length===0&&(e=Qt(qY)),e.pop())}function QY(e){return`${e.a} ${e.op} ${e.b}`}const NY=400,jY=200;function RS(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const r2=e=>String(e).split("").map(Number);function GY(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(RS(u,t,f)===d&&++o>1)return o}return o}function Lw(e,t){const n=t.map((o,r)=>[e,r]);return Qt(n).slice(0,Math.max(1,t.length-1))}function Ew(e,t){const n=[r2(e.a),r2(e.b),r2(e.answer)],o=[Lw(0,n[0]),Lw(1,n[1])],r=Qt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),GY(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function zY(e,t){const n=Jp(e).trous;for(let o=0;o<NY;o++){const r=o<jY?n:go(1,n),s=Ew(Sy(e,t),r);if(s)return s}for(;;){const o=Ew(Sy(e,t),1);if(o)return o}}function VY(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const FS=["rond","triangle","carre","etoile"],Sw=["+","−","×"],Pw=999,JY=400;function Tw(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=RS(n,o,t[e.symboles[r+1]])}),n}function WY(e,t,n){const o=Array.from({length:e},()=>go(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][go(0,2)]];for(let v=1;v<e;v++){const M=go(0,v-1),b=Sw[go(0,2)],w=go(0,1)?[v,M]:[M,v],A=Tw({symboles:w,ops:[b]},o);if(!(A>=1)||A>Pw)return null;i.push({symboles:w,ops:[b],resultat:A})}const a=(v,M,b)=>i.some(w=>w.symboles.length===2&&w.symboles.includes(v)&&w.symboles.includes(M)&&(!b||w.ops[0]===b)),c=[];for(let v=0;v<e;v++)for(let M=v+1;M<e;M++)(e===2||!a(v,M))&&c.push([v,M]);const u=c.filter(v=>v.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[go(0,f.length-1)],p=Sw.filter(v=>!a(d,h,v)),m=p[go(0,p.length-1)],g={symboles:go(0,1)?[d,h]:[h,d],ops:[m]},y=Tw(g,o);return!(y>=0)||y>Pw?null:{valeurs:o,formes:Qt(FS).slice(0,e),indices:i,question:g,reponse:y}}function HY(e){const t=Jp(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,FS.length);r>=2;r--)for(let s=0;s<JY;s++){const i=WY(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const YY={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function XY(e){const t=o=>o.symboles.map((r,s)=>YY[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function KY(e,t,n){switch(e){case"calcul":{const o=Sy(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=zY(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=HY(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function ZY(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function xv(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function eX(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function tX(e){switch(e.epreuve){case"calcul":return QY(e.calcul);case"voles":return VY(e.voles);case"symboles":return XY(e.symboles)}}const nX=" ";function ur(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function j0(e,t,n=!1){const o=ur(e||nX,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function $S(e,t,n){const o=n?j0(e.reponse,n,!0):j0(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(qS)),o}const qS=DS,ou="http://www.w3.org/2000/svg";function _S(e){const t=document.createElementNS(ou,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(ou,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(ou,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(ou,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(ou,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function IS(e){const t=ur("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function oX(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=IS(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(j0(String(a),n));else{const f=t[u];r.append(j0(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(ur(` ${e.calcul.op} `,"co-op")),i===1&&r.append(ur(" = ","co-op"))}),r}function Dw(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(_S(e.formes[o]));const s=t.ops[r];s&&n.append(ur(s,"co-op"))}),n}function rX(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(Dw(o,a),ur("=","co-op"),ur(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append($S(e,t,n)),r.append(Dw(o,o.question),ur("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(_S(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function sX(e,t,n,o){switch(te(e),t.epreuve){case"calcul":{const r=t.calcul,s=IS(`${r.a}${r.b}`.length+6+qS);s.append(String(r.a),ur(` ${r.op} `,"co-op"),String(r.b),ur(" = ","co-op"),$S(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(oX(t.voles,n,o));return;case"symboles":e.appendChild(rX(t,n,o))}}function iX(e,t,n){if(te(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(j0(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const aX=120,Bw=700,cX=75e3;let xu=0,It=!1,La=1,Wp=0,G0=3,Rt=!1,Ea=[],Py=0,Xe=null,No=!1,Hp=null,Ty=0,OS=BS(),rr="",Dy=0,vv=0;const C1=new Set;function Yp(e,t){const n=setTimeout(()=>{C1.delete(n),e()},t);return C1.add(n),n}function Uf(){for(const e of C1)clearTimeout(e);C1.clear(),Ks=null,vu=null}const Xp=$f({duration:cX,onExpire:()=>{It&&Qf(!1)}});function z0(){return k("co_frame")}function US(){z0().classList.remove("on")}function Mv(){if(!Xe)return;const e=z0();sX(e,Xe,rr,Hp),e.setAttribute("aria-label",tX(Xe)),e.classList.add("on")}function QS(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function NS(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Ks=null,vu=null,jS=0,GS=0,wv=0;function zS(e,t=e){Rt||(NS(e,!1,t>0?e/t:1),Ks&&clearTimeout(Ks),jS=t,GS=Date.now()+e,Ks=Yp(()=>{It&&Qf(!1)},e))}function lX(){Ks&&(clearTimeout(Ks),wv=Math.max(0,GS-Date.now())),Ks=null}const uX=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function fX(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");te(e);for(const t of uX){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>By(t)),e.appendChild(n)}L1("")}function L1(e){rr=e,iX(k("co_entry"),It?Xe:null,e),Xe&&z0().classList.contains("on")&&Mv()}function By(e){if(!(!It||No||!Xe)){if(vv=performance.now(),e==="⏎"){xv(Xe,rr)&&Av();return}if(e==="⌫")L1(rr.slice(0,-1));else if(rr.length<ZY(Xe,DS))L1(rr+e);else return;dX()}}function dX(){if(vu&&clearTimeout(vu),vu=null,!Xe||!xv(Xe,rr)){!Ks&&!Rt&&It&&!No&&zS(Math.max(wv,1),jS);return}lX(),NS(Bw,!0),vu=Yp(Av,Bw)}function Av(){!It||No||!Xe||Qf(eX(Xe,rr))}function kv(e){k("co_ask").textContent=e}function hX(){const e=D("co_remain");if(!e)return;if(!Rt){e.style.display="none";return}const t=Ba(Ea);e.textContent=Ra(t),e.style.display="",H.showDiamonds(t)}function Cv(){as("co_lives",G0,Rt?Dt:3),hX()}function VS(){if(!It)return;Uf();const e=o2[Rt?Math.min(Ea.length,o2.length-1):Ty%o2.length];Ty++;const t=KY(e??"calcul",La,OS);Xe=null,No=!1,Hp=null,US(),kv(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),Rt||QS(),Yp(()=>pX(t),aX)}function pX(e){It&&(Xe=e,Dy=performance.now(),vv=Dy,wv=0,fX(),Mv(),zS(OY(La,e.epreuve)))}function mX(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&Xe&&(t.textContent=`${rr||"—"} → ${Xe.reponse}`)}function Qf(e){if(!(!It||No)){No=!0,Uf(),QS(),H.signaler(e?"manche-gagnee":"manche-ratee"),e&&mt.mesurer("compte",Math.round(vv-Dy)),Xe&&(Hp=e?"juste":"faux",mX(e),Mv());for(const t of Gn("#co_keys .co-key"))t.style.pointerEvents="none";if(kv(""),e){xu++;const t=La*(Rt?1:Mi(xu));Wp+=t,Rt||Py++,Ua({gain:t,anchor:k("co_stage"),combo:xu,perfect:!0})}else xu=0,G0--;Rt&&Ea.push(e),Cv(),Rt||(La=TS(1+Math.floor(Py/_Y))),Yp(()=>{if(!It)return;(Rt?jr(Ea)||H.ecoule:G0<=0)?gX():VS()},e?xa:Yr)}}function gX(){It=!1,Xp.stop(),Uf(),Rt||k("co_zone").classList.remove("show");const e=Rt&&!H.ecoule&&Sl(Ea);qa("co_result",e),Rt?(H.report(e),k("co_finalScore").textContent=`${Ea.filter(Boolean).length} / ${mi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${Wp}`,k("co_finalLevel").textContent=`Niveau ${La}`),k("co_result").classList.add("show")}function JS(){US(),te(z0()),z0().removeAttribute("aria-label"),kv(""),L1(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),te(k("co_keys"))}function Ry(){Rt=H.active,Ea=[],Py=0,La=Rt?H.level:1,Wp=0,G0=Rt?Dt:3,It=!0,xu=0,Xe=null,No=!1,Hp=null,Ty=0,OS=BS(),JS(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),Cv(),Xp.start(Rt),VS()}function yX(){It=!1,Xp.stop(),Uf(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),JS(),La=1,Wp=0,G0=3,Cv()}function bX(){It=!1,Xp.stop(),Uf(),k("co_result").classList.remove("show")}let Rw=!1;function xX(){Rw||(Rw=!0,k("co_goBtn").addEventListener("click",Ry),Qa("co_againBtn",Ry),Go(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):It&&!No&&Xe&&xv(Xe,rr)?(e.preventDefault(),Av(),!0):!1:!It||No||!Xe?!1:e.key==="Backspace"?(e.preventDefault(),By("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),By(e.key),!0):!1,{section:"compte"}))}function vX(){!It||No||!Xe||Qf(!1)}function MX(){!It||No||!Xe||Qf(!0)}const wX={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:yX,stop:bX,begin:Ry,passer:vX,reussir:MX},AX=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,kX=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,CX=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,LX=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,EX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",SX=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,PX=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,TX=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,DX=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,BX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",RX=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,FX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",$X=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,qX=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,_X=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,IX=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,OX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",UX=""+new URL("ori-rvMasorS.svg",import.meta.url).href,QX=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,NX=""+new URL("per-C3XGuirF.svg",import.meta.url).href,jX=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,GX=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,zX=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,VX=""+new URL("uma-CazFfclM.svg",import.meta.url).href,JX="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",WX=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,HX=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,YX=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,XX=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,KX=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,ZX=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,eK=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,tK=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,nK=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,oK=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,rK=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,sK=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,iK=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,aK=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,cK=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,lK=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,uK=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,fK=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,dK=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,hK=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,pK=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,mK=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,gK=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,yK=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,bK=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,xK=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,vK=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,MK=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,wK=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,AK=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,kK=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,CK=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,LK=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,EK=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,SK=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,PK=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,TK=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,DK=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,BK=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,RK=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,FK=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,$K=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,qK=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,_K=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,IK=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,OK=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,UK=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,QK=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,NK=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,jK=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,GK=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,zK=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,VK=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,JK=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,WK=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,HK=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,YK=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,XK=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,KK=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,ZK=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,eZ=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,tZ=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,nZ=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,oZ=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,rZ=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,sZ=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,iZ=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,aZ=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,cZ=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,lZ=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,uZ=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,fZ=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,dZ=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,hZ=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,pZ=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,mZ=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,gZ=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,yZ=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,bZ=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,xZ=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,vZ=Object.assign({"../assets/constellations/and.svg":AX,"../assets/constellations/aql.svg":kX,"../assets/constellations/aur.svg":CX,"../assets/constellations/boo.svg":LX,"../assets/constellations/cas.svg":EX,"../assets/constellations/cep.svg":SX,"../assets/constellations/cma.svg":PX,"../assets/constellations/crb.svg":TX,"../assets/constellations/cru.svg":DX,"../assets/constellations/crv.svg":BX,"../assets/constellations/cyg.svg":RX,"../assets/constellations/del.svg":FX,"../assets/constellations/dra.svg":$X,"../assets/constellations/gem.svg":qX,"../assets/constellations/her.svg":_X,"../assets/constellations/leo.svg":IX,"../assets/constellations/lyr.svg":OX,"../assets/constellations/ori.svg":UX,"../assets/constellations/peg.svg":QX,"../assets/constellations/per.svg":NX,"../assets/constellations/sco.svg":jX,"../assets/constellations/sgr.svg":GX,"../assets/constellations/tau.svg":zX,"../assets/constellations/uma.svg":VX,"../assets/constellations/umi.svg":JX,"../assets/monuments/aboussimbel.webp":WX,"../assets/monuments/alhambra.webp":HX,"../assets/monuments/angkor.webp":YX,"../assets/monuments/arc.webp":XX,"../assets/monuments/basile.webp":KX,"../assets/monuments/bigben.webp":ZX,"../assets/monuments/borobudur.webp":eK,"../assets/monuments/brandebourg.webp":tK,"../assets/monuments/carcassonne.webp":nK,"../assets/monuments/chambord.webp":oK,"../assets/monuments/chichen.webp":rK,"../assets/monuments/citeinterdite.webp":sK,"../assets/monuments/colisee.webp":iK,"../assets/monuments/djenne.webp":aK,"../assets/monuments/eiffel.webp":cK,"../assets/monuments/gizeh.webp":lK,"../assets/monuments/goldengate.webp":uK,"../assets/monuments/himeji.webp":fK,"../assets/monuments/liberte.webp":dK,"../assets/monuments/machupicchu.webp":hK,"../assets/monuments/moais.webp":pK,"../assets/monuments/msm.webp":mK,"../assets/monuments/muraille.webp":gK,"../assets/monuments/neuschwanstein.webp":yK,"../assets/monuments/notredame.webp":bK,"../assets/monuments/pantheon.webp":xK,"../assets/monuments/parthenon.webp":vK,"../assets/monuments/persepolis.webp":MK,"../assets/monuments/petra.webp":wK,"../assets/monuments/pise.webp":AK,"../assets/monuments/pontcharles.webp":kK,"../assets/monuments/pontdugard.webp":CK,"../assets/monuments/potala.webp":LK,"../assets/monuments/sagrada.webp":EK,"../assets/monuments/saintesophie.webp":SK,"../assets/monuments/shwedagon.webp":PK,"../assets/monuments/stonehenge.webp":TK,"../assets/monuments/tajmahal.webp":DK,"../assets/monuments/templeduciel.webp":BK,"../assets/monuments/towerbridge.webp":RK,"../assets/portraits/bach.webp":FK,"../assets/portraits/balzac.webp":$K,"../assets/portraits/baudelaire.webp":qK,"../assets/portraits/beethoven.webp":_K,"../assets/portraits/berlioz.webp":IK,"../assets/portraits/bernhardt.webp":OK,"../assets/portraits/catherine2.webp":UK,"../assets/portraits/chopin.webp":QK,"../assets/portraits/curie.webp":NK,"../assets/portraits/darwin.webp":jK,"../assets/portraits/dumas.webp":GK,"../assets/portraits/eiffel.webp":zK,"../assets/portraits/einstein.webp":VK,"../assets/portraits/elisabeth1.webp":JK,"../assets/portraits/freud.webp":WK,"../assets/portraits/galilee.webp":HK,"../assets/portraits/hugo.webp":YK,"../assets/portraits/lavoisier.webp":XK,"../assets/portraits/lincoln.webp":KK,"../assets/portraits/liszt.webp":ZK,"../assets/portraits/louis14.webp":eZ,"../assets/portraits/lovelace.webp":tZ,"../assets/portraits/marie-antoinette.webp":nZ,"../assets/portraits/marx.webp":oZ,"../assets/portraits/mendeleiev.webp":rZ,"../assets/portraits/mozart.webp":sZ,"../assets/portraits/napoleon.webp":iZ,"../assets/portraits/newton.webp":aZ,"../assets/portraits/nightingale.webp":cZ,"../assets/portraits/pasteur.webp":lZ,"../assets/portraits/rembrandt.webp":uZ,"../assets/portraits/rousseau.webp":fZ,"../assets/portraits/sand.webp":dZ,"../assets/portraits/shakespeare.webp":hZ,"../assets/portraits/sissi.webp":pZ,"../assets/portraits/tesla.webp":mZ,"../assets/portraits/tolstoi.webp":gZ,"../assets/portraits/van-gogh.webp":yZ,"../assets/portraits/verne.webp":bZ,"../assets/portraits/voltaire.webp":xZ}),MZ={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},wZ=(()=>{const e={};for(const[t,n]of Object.entries(vZ)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function AZ(e){const t=MZ[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function kZ(e){const t=AZ(e);return t?wZ[t]??null:null}function CZ(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const WS=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function LZ(e,t,n=WS){const o=EZ(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return dh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return dh("pansophie",a.length?a:i,c=>c.id)}function EZ(){const e=new URLSearchParams(location.search).get("famille");return WS.find(t=>t.famille===e)?.famille??null}function SZ(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Be()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const PZ=3,TZ=5,DZ=45e3;let ls=!1,Ln=!1,pl=1,Nf=3,Lv=0,Mu=0,ml=[],Fy=0,gl=null,Sa=!1,$y=null,HS=0;const E1=new Set;function BZ(e,t){const n=setTimeout(()=>{E1.delete(n),e()},t);E1.add(n)}function jf(){for(const e of E1)clearTimeout(e);E1.clear()}const Nl=$f({duration:DZ,onExpire:()=>{ls&&!Sa&&Gf(null)}});function RZ(){const e=k("pa_remain");if(!Ln){e.style.display="none";return}const t=Ba(ml);e.textContent=Ra(t),e.style.display="",H.showDiamonds(t)}function Ev(){as("pa_lives",Nf,Ln?Dt:3),RZ()}function Sv(){return Gn("#pa_props .pa-prop")}function YS(e){const t=e?kZ(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=CZ(e.famille)}function XS(){if(!ls)return;jf();const e=LZ(pl,$y);gl=e,$y=e.famille,Sa=!1,k("pa_question").textContent=e.question,YS(e);const t=k("pa_props");te(t),SZ(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Gf(r)),t.append(r)}),HS=performance.now(),Nl.resume()}function Gf(e){if(!ls||Sa||!gl)return;Sa=!0,Nl.pause();const t=gl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of Sv())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(H.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&mt.mesurer("pansophie",Math.round(performance.now()-HS)),n){Mu++;const r=pl*(Ln?1:Mi(Mu));Lv+=r,Ln||Fy++,Ua({gain:r,anchor:k("pa_lecture"),combo:Mu,perfect:!0})}else Mu=0,Nf--;Ln&&ml.push(n),Ev(),Ln||(pl=Math.min(TZ,1+Math.floor(Fy/PZ))),BZ(FZ,n?xa:Yr)}function FZ(){if(!ls||!Sa)return;(Ln?jr(ml)||H.ecoule:Nf<=0)?$Z():XS()}function $Z(){ls=!1,Nl.stop(),jf();const e=Ln&&!H.ecoule&&Sl(ml);qa("pa_result",e),Ln?(H.report(e),k("pa_finalScore").textContent=`${ml.filter(Boolean).length} / ${mi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${Lv}`,k("pa_finalLevel").textContent=`Niveau ${pl}`),k("pa_result").classList.add("show")}function KS(){k("pa_question").textContent="",te(k("pa_props")),YS(null)}function qy(){jf(),Ln=H.active,pl=Ln?H.level:1,Nf=Ln?Dt:3,Lv=0,Mu=0,ml=[],Fy=0,gl=null,Sa=!1,$y=null,ls=!0,KS(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),Ev(),Nl.start(Ln),XS()}function qZ(){ls=!1,Nl.stop(),jf(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),KS(),pl=1,Nf=3,Ln=!1,Ev()}function _Z(){ls=!1,Nl.stop(),jf(),k("pa_result").classList.remove("show")}function IZ(){Gf(null)}function OZ(){if(!gl)return;const e=Sv().find(t=>t.textContent===gl?.bonne)??null;e&&Gf(e)}let Fw=!1;function UZ(){Fw||(Fw=!0,k("pa_goBtn").addEventListener("click",qy),Qa("pa_againBtn",qy),Go(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!ls||Sa||!/^[1-4]$/.test(e.key))return!1;const t=Sv().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Gf(t),!0):!1},{section:"pansophie"}))}const QZ={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:qZ,stop:_Z,begin:qy,passer:IZ,reussir:OZ},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},NZ=-Math.SQRT1_2,jZ=-Math.SQRT1_2,wu=we.vitesse*we.duree+1;function GZ(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<wu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const v=s-e.cx,M=i-e.cy,b=v*a+M*c,w=v*v+M*M-e.R*e.R;if(b<0&&w>-.001){const A=b*b-w;if(A>0){const C=-b-Math.sqrt(A);C>1e-6&&C<g&&(g=C,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=wu){g=wu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(wu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const A=(s-e.cx)/e.R,C=(i-e.cy)/e.R,E=a*A+c*C;a-=2*E*A,c-=2*E*C,u.coups.push({s:f,ang:Math.atan2(C,A),b:d})}else{const A=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:A}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function ZS(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=GZ(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function zZ(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function eP(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function tP(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function nP(e,t){const n=eP(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of tP(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>wu)continue;const u=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(u<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function VZ(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of nP(e,t)){for(let m=0;m<r;m++)c[m]=zZ(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],v=a[g],M=Math.hypot(v.x-y.x,v.y-y.y);if(M>p)continue;let b=f*Math.pow(i,Math.min(y.b,v.b));b*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const w=y.ux*NZ+y.uy*jZ;if(b*=1-we.reflets*.5*w,w>.15){const A=we.filet;n(!0,d*.9,Math.min(1,we.reflets*w*Math.min(1,f*2.6)),y.x-y.ux*A,y.y-y.uy*A,v.x-v.ux*A,v.y-v.uy*A)}n(!1,d,b,y.x,y.y,v.x,v.y)}}}function JZ(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of nP(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,v=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[v]=i[v]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function WZ(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function HZ(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/we.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(A,C,E,L,T)=>{h[A]=C-t/2,p[A]=E-t/2,m[A]=L,g[A]=T},v=(A,C,E,L)=>y(A,C+s*Math.cos(L),E+s*Math.sin(L),-Math.cos(L),-Math.sin(L)),M=[i,c,a,c,i,c,a,c];for(let A=0;A<f;A++){let C=A*d,E=0;for(;E<7&&C>=M[E];)C-=M[E++];E===0?y(A,s+C,0,0,1):E===1?v(A,o-s,s,-Math.PI/2+C/s):E===2?y(A,o,s+C,-1,0):E===3?v(A,o-s,r-s,C/s):E===4?y(A,o-s-C,r,0,-1):E===5?v(A,s,r-s,Math.PI/2+C/s):E===6?y(A,0,r-s-C,1,0):v(A,s,s,Math.PI+C/s)}const b=(A,C,E)=>A<s?-c*(s-A)/s:A>C-s?E+c*(A-(C-s))/s:A-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:A=>{const C=A.x+t/2,E=A.y+t/2,L=A.cote===0?b(C,o,i):A.cote===1?i+c+b(E,r,a):A.cote===2?i+a+2*c+b(o-C,o,i):2*i+a+3*c+b(r-E,r,a);return(Math.round(L/u*f)%f+f)%f}}}const ru=1e3/240;function YZ(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/ru),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let A=-u;A<=u;A++)f.push(Math.exp(-A*A/(2*c*c)));for(const A of tP(e))if(Number.isFinite(A.delai))for(let C=0;C<A.nb;C++){const E=A.amp0*Math.pow(we.decroit,C),L=A.delai+C*A.ecart;for(const T of e.rais)for(const S of T.bords){const P=L+S.s/we.vitesse;if(P>=we.duree)break;const R=Math.round(P/ru)*o,B=t.indice(S),$=E*eP(P)*Math.pow(a,S.b);for(let _=-u;_<=u;_++){const F=R+(B+_+o)%o;i[F]=i[F]+$*f[_+u]}}}const d=ru/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),v=new Float32Array(o);const M=Math.floor(s/2)+1,b=new Float32Array(M*o);let w=1e-9;for(let A=1;A<=s;A++){for(let S=0;S<o;S++){const P=y[S],R=(y[(S+o-1)%o]-2*P+y[(S+1)%o])/(r*r);v[S]=(2*P-g[S]*(1-m)+d*d*(h*R-p*p*P))/(1+m)+i[(A-1)*o+S]*d}const C=Math.min(1,Math.max(0,(we.duree-A*ru)/n.fin)),E=C*C*(3-2*C),L=A%2===0;for(let S=0;S<o;S++){const P=v[S]*E;Math.abs(P)>w&&(w=Math.abs(P)),L&&(b[A/2*o+S]=P)}const T=g;g=y,y=v,v=T}for(let A=0;A<b.length;A++)b[A]=b[A]/w*n.creux;return{n:o,pas:ru*2,lignes:M,table:b}}function XZ(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let Xu=0,eh=!1;function oP(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Pv(){eh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function rP(){Xu&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(Xu),Xu=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),Pv()}function sP(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Ad=null;function iP(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Ad?.cle===i)return Ad;const a=HZ(e,r,s);return Ad={cle:i,contour:a,ondulation:YZ(n??ZS(e),a)},Ad}function KZ(){if(oP())return;const e=sP();e&&iP(e.scene,e.cadre)}function ZZ(){if(rP(),oP())return!1;const e=sP();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=ZS(e.scene),{contour:p,ondulation:m}=iP(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),v=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,b=getComputedStyle(o),w=b.borderTopColor,A=parseFloat(b.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),eh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const L=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],_=p.x[B]+p.nx[B]*$,F=p.y[B]+p.ny[B]*$;B===0?d.moveTo(_,F):d.lineTo(_,F)}d.closePath()},T=new Map,S=(B,$,_,F,J,q,Y)=>{if(_<.004)return;const N=Math.min(1,Math.round(_*48)/48);if(N<=0)return;const W=`${B?1:0}|${$.toFixed(2)}|${N}`;let ie=T.get(W);ie||(ie={papier:B,w:$,a:N,pts:[]},T.set(W,ie)),ie.pts.push(F,J,q,Y)},P=performance.now(),R=()=>{const B=performance.now()-P;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=we.duree){Xu=0,n.classList.remove("sur-echo"),Pv();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),eh&&(XZ(m,B,g),L(),d.clip()),T.clear(),VZ(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const W of T.values()){d.strokeStyle=W.papier?fn(C,W.a):fn(v,W.a),d.lineWidth=W.w,d.beginPath();const ie=W.pts;let Ae=NaN,z=NaN;for(let G=0;G<ie.length;G+=4)(ie[G]!==Ae||ie[G+1]!==z)&&d.moveTo(ie[G],ie[G+1]),Ae=ie[G+2],z=ie[G+3],d.lineTo(Ae,z);d.stroke()}d.restore(),eh&&(L(),d.strokeStyle=fn(w,1),d.lineWidth=A,d.stroke());const $=n.getBoundingClientRect(),_=$.width/s.width||1,F=($.left+$.width/2-r.left)*c-u,J=($.top+$.height/2-r.top)*c-f,q=($.width-M*_)/2*c,Y=JZ(h,B),N=we.contour;d.beginPath();for(let W=0;W<=N;W++){const ie=-Math.PI+2*Math.PI*W/N,Ae=q-WZ(Y,ie)*_;W===0?d.moveTo(F+Ae*Math.cos(ie),J+Ae*Math.sin(ie)):d.lineTo(F+Ae*Math.cos(ie),J+Ae*Math.sin(ie))}d.closePath(),d.strokeStyle=fn(v,1),d.lineWidth=M*_*c,d.stroke(),Xu=requestAnimationFrame(R)};return R(),!0}const eee=[[2e3,3200],[3400,5e3],[5200,6800]],$w=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let S1="A",ts=0,fr="idle";function gr(e){fr=e,k("pstage").dataset.phase=e}let qw=0,yl=3,Qr=0,Ft=!1,Au=1,Pi=0,th=0,Pa=[],_y=[];const P1=new Set;function Tv(e,t){const n=setTimeout(()=>{P1.delete(n),e()},t);P1.add(n)}let nh=null;function aP(e,t){Dv(),nh=setInterval(e,t)}function Dv(){nh!==null&&(clearInterval(nh),nh=null)}function us(){for(const e of P1)clearTimeout(e);P1.clear(),Dv()}function tee(){if(Ft){const e=$w[H.level-1]??$w[0],t=_y[Math.min(_y.length-1,Qr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Qr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Qr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function nee(){const e=D("pRemain");if(!e)return;if(!Ft){e.style.display="none",e.textContent="";return}const t=Ba(Pa);e.textContent=Ra(t),e.style.display="",H.showDiamonds(t)}function Bv(){k("pHudRounds").textContent=String(Qr);const e=D("pHudRoundsWrap");e&&(e.style.display=Ft?"none":""),as("pLives",yl,Ft?Dt:3),nee()}function cP(){ZZ()||ua(k("pwave"),"go")}function oee(){ua(k("psquare"),"pulse")}function jc(e){return(e/1e3).toFixed(2).replace(".",",")}function Rv(){us(),gr("countdown");const e=tee();S1=e.blind?"B":"A",Au=e.mul,Pi=e.tol,ts=e.lo+Math.floor(Be()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=Ft?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),aP(()=>{t--,t>=1?(k("pnum").textContent=String(t),KZ()):(Dv(),ree())},Ft?1e3:760)}function ree(){gr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=S1==="A"?jc(0):"",cP();const e=Date.now();S1==="A"&&aP(()=>{const t=Date.now()-e;t<ts&&(k("pnum").textContent=jc(t))},40),Tv(see,ts)}function see(){us(),gr("wait"),S1==="A"&&(k("pnum").textContent=jc(ts)),oee(),Tv(()=>{k("pnum").textContent="",gr("ready")},600)}function _w(){if(fr==="ready")gr("running"),k("pnum").textContent="",cP(),qw=Date.now();else if(fr==="running")gr("result"),Fv(Date.now()-qw);else return!1;return!0}function iee(e,t){const n=k("prows");te(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function aee(e,t,n,o){const r=k("prows");te(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${jc(ts)} s · toi ${jc(n)} s · écart ${i}${jc(Math.abs(o))} s${a}`,r.append(s,c)}function Fv(e){us();const t=e-ts,n=Math.abs(t)/ts;let o,r="";if(Pi>0){const i=Math.abs(t);i<=Pi*.2?(o="Parfait",r="good"):i<=Pi*.4?(o="Excellent",r="good"):i<=Pi*.7?o="Bien":i<=Pi?o="Presque":o="Loin"}else n<=.04*Au?(o="Parfait",r="good"):n<=.08*Au?(o="Excellent",r="good"):n<=.15*Au?o="Bien":n<=.25*Au?o="Presque":o="Loin";Qr++;const s=o!=="Loin";if(H.signaler(s?"manche-gagnee":"manche-ratee"),s&&mt.mesurer("parfait",Math.abs(t)),s?(th++,Ua({scoreEl:k("pHudRounds"),scoreValue:Qr,host:k("pHud"),combo:Ft?0:th,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(th=0,yl--,Oa(k("pHud"))),Ft&&Pa.push(s),Bv(),Ft){const i=Pi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));iee(s,a)}else aee(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",Ft){Tv(()=>{jr(Pa)?lP():Rv()},Yr);return}k("pnextBtn").textContent=yl<=0?"Voir le score":"Suivant"}function lP(){us(),Pv(),Ft||k("presult").classList.remove("show");const e=Ft&&Sl(Pa);qa("pOver",e),Ft?(H.report(e),k("pOverScore").textContent=`${Pa.filter(Boolean).length} / ${mi}`):k("pOverScore").textContent=`${Qr} instants saisis`,k("pOver").classList.add("show")}function cee(){us(),gr("idle"),yl=3,Qr=0,Pa=[],Bv(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function lee(){us(),rP(),gr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Iy(){Ft=H.active,Pa=[],yl=Ft?Dt:3,Qr=0,th=0,_y=Qt(eee),k("parfait").classList.toggle("pdefi",Ft),Bv(),Rv()}let Iw=!1;function uee(){Iw||(Iw=!0,k("pgoBtn").addEventListener("click",Iy),k("pnextBtn").addEventListener("click",()=>{yl<=0?lP():Rv()}),Qa("pOverAgain",()=>{k("pOver").classList.remove("show"),Iy()}),_o("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||_w()&&e.preventDefault()}),Go(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||fr!=="ready"&&fr!=="running"?!1:(e.preventDefault(),_w(),!0),{section:"parfait",allowWhileTyping:!0}),db(()=>{fr!=="idle"&&us()}))}function fee(){!Ft||fr==="idle"||fr==="result"||(us(),gr("result"),Fv(ts*3))}function dee(){!Ft||fr==="idle"||fr==="result"||(us(),gr("result"),Fv(ts))}const hee={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:cee,stop:lee,begin:Iy,passer:fee,reussir:dee},pee=.995,Oy=e=>parseFloat(e)||0;function T1(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){T1(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&T1(n,t))}return t}function mee(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Oy(t.borderTopWidth),{bas:o}=T1(e,{haut:1/0,bas:n});return o>n?o-n+Oy(t.paddingBottom):0}function gee(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Oy(getComputedStyle(n).paddingBottom):0)}function yee(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=T1(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function bee(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=gee(e),o=mee(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=pee)return;const s=Math.round(yee(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let Ow=!1;function xee(){if(Ow)return;Ow=!0;const e=Gn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=bee(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||JW(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const wn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Li=1/240,Uw=.25,vee=12;class uP{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=wn.longueur*o/wn.segments;this.reprendre(Array.from({length:wn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>Uw&&(this.t=t-Uw);this.t+Li<=t;)this.t+=Li,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=wn.segments,i=wn.longueur*n/s,a=Math.max(0,1-wn.air*Li),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?wn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Li*Li,f.y+=h+wn.poids*n*Li*Li}for(let u=0;u<vee;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const gs=e=>Math.round(e*100)/100;function fP(e){if(e.length<2)return"";const t=e;let n=`M${gs(t[0].x)} ${gs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${gs(t[r].x)} ${gs(t[r].y)} ${gs(s.x)} ${gs(s.y)}`}const o=t[t.length-1];return`${n}L${gs(o.x)} ${gs(o.y)}`}function Mee(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=wn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(fP(t))),e.beginPath(),e.arc(r.x,r.y,wn.epais*wn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Cc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},oh={tenu:0,souplesse:.5,suit:1.4},ku=[12,18.5],wee=12-2.6,Yn={trait:1,tranche:.7,ecrit:.6},D1=new WeakSet,Uy=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return D1.add(n),n},kd=([e,t])=>[24-e,t],$v=e=>{const t=[kd(e[0]),kd(e[1]),kd(e[2]),kd(e[3])];return D1.has(e)&&D1.add(t),t},Aee=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],Qw=[Aee,Uy([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Uy([12,20.8],[12,16.2])],Nw=[Uy([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],B1=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],jw=[$v(B1[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],kee=[[12,20.8],[12,22.4]],Cee=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],dP=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Lee=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},hP=e=>e*e*(3-2*e),Gw=e=>Math.max(0,Math.min(1,e));function s2(e,t){const n=[];for(const o of e){const r=D1.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(dP(o,s/r))}return t&&n.pop(),n}function pP(e){const t=Gw(Math.abs(e-ku[0])/wee);return hP(Gw((t-oh.tenu)/(1-oh.tenu)))**oh.souplesse}function mP([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-ku[0],s=t-ku[1],i=Math.cos(o),a=Math.sin(o);return[ku[0]+r*i-s*a,ku[1]+r*a+s*i]}const i2=(e,t)=>mP(e,t*pP(e[0]));function Eee(){const e=B1[0],t=e[3],n=Lee(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Cc.descente];return[r,[r[0],r[1]+Cc.galbeCol],[t[0]+n[0]/o*Cc.galbeEcrit,t[1]+n[1]/o*Cc.galbeEcrit],t]}const gP=Eee(),See=$v(gP);function zw(e,t){const n=t*pP(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(mP(dP(e,s),n*s**oh.suit))}return o}function yP(e,t){const n=(c,u,f=!1)=>({pts:s2(c,f).map(d=>i2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:s2(c.map($v),f).map(d=>i2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:s2([c],!1).map(f=>i2(f,-t)),k:u,ferme:!1}),s=[n(Qw,Yn.trait,!0),o(Qw,Yn.trait,!0),...Nw.map(c=>n([c],Yn.tranche)),...Nw.map(c=>o([c],Yn.tranche)),...B1.slice(1).map(c=>n([c],Yn.ecrit)),...jw.slice(1).map(c=>r(c,Yn.ecrit))],i=zw(gP,e),a=zw(See,-t);return{pages:s,ecrits:[n([B1[0]],Yn.ecrit),r(jw[0],Yn.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function bP(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*hP(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const Vw=e=>Math.round(e*1e3)/1e3;function Rr(e,t=!1){return"M"+e.map(n=>`${Vw(n[0])} ${Vw(n[1])}`).join("L")+(t?"Z":"")}const Cr={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},Jw=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],Ww=1.5*24/Cr.taille,Hw=[12,22.4],Pee=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Tee=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Yw(e,t=!1){const n={dy:0,aile:0,reflets:Jw.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Cr.soufflePeriode)*Tee(0,.8,e);n.dy=-3*o,n.aile=Cr.pages*o;const r=e-Cr.premierReflet;if(r>=0){const s=r%Cr.periode;Jw.forEach((i,a)=>{const c=(s-a*Cr.refletEcart)/Cr.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Pee(c)*(i.a-i.de),long:Cr.refletLong*i.l})})}return n}let Qy=!1,Xw=0,Cd=!1;const Ld=new uP;let rh=null;function Dee(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Cr.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Bee(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let Kw=0;function Bee(e,t){if(t===Kw)return;Kw=t;const n=yP(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Rr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Rr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Rr(bP(i,Ww,Ww*Yn.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Rr(n.gomme,!0))}function Ree(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:Hw[0]+a.x*o,y:Hw[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",fP(r)),s?.setAttribute("stroke-width",String(wn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(wn.epais*wn.noeud*o))}function Fee(e){rh=e}function $ee(e,t){if(e&&!Qy&&(Xw=t,Cd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,rh&&!Cd?Ld.reprendre(rh,{x:0,y:0},0):Ld.pendre({x:0,y:0},0),rh=null),Qy=e,!e)return;const n=(t-Xw)/1e3;Dee(Yw(n,Cd)),Cd||Ld.avancer(n,o=>({x:0,y:Yw(o).dy})),Ree(Ld.points())}function qee(){Qy=!1}const $o={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},xP="http://www.w3.org/2000/svg",_ee="retour",su="RETOUR",Ta=11,Zw=1.3,Iee=.2*11,Oee=[3.7,13,22.1,32.1,42.5,52.5],Uee=56.2,vP=e=>e*e*(3-2*e),eA=e=>1-(1-e)**3,Lc=e=>Math.max(0,Math.min(1,e)),Ny=e=>e*Math.PI/180;function Qee(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Nee(){return Math.min($o.largeur,$o.largeur*(1-Math.cos(Ny($o.ouverture))))}function tA(e,t){const n=$o,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ta+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Nee(),vy:a+n.fuiteY*n.hauteur}}function jee(e,t){const n=$o,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ta};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ta};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Gee(e,t,n,o){const r=$o;if(o<0)return{x:e.lettres[t],y:Ta,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Lc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-vP(Lc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Cu(e){return{angle:$o.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ta,sx:1,sy:1,opacite:1,dedans:!1}))}}function MP(e){return Math.max(...e.map((t,n)=>n*$o.decalage+t.duree))}function zee(e){const t=$o;return MP(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Vee(e,t,n){const o=$o,r=MP(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Cu(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Gee(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ta,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Lc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Lc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Lc((n-a)/o.reouverture);return{angle:o.ouverture*eA(u),lettres:e.lettres.map(f=>({x:f,y:Ta-o.revient*(1-eA(u)),sx:1,sy:1,opacite:vP(Lc(u*1.4-.25)),dedans:!1}))}}function po(e,t){const n=document.createElementNS(xP,e);return n.setAttribute("class",t),n}function ys(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Jee=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Wee(e){const t=$o;te(e),e.setAttribute("aria-label",_ee);const n=document.createElementNS(xP,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=po("clipPath",""),r="porteRetourCoupe";o.id=r;const s=po("rect","");o.append(s);const i=po("rect","porte-embrasure"),a=po("g","porte-lettres"),c=po("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...su].map(T=>{const S=po("text","porte-lettre");return S.textContent=T,S}),f=po("path","porte-trait"),d=po("path","porte-trait"),h=po("circle","porte-poignee"),p=po("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Oee,g=Uee;function y(){const T=po("text","porte-lettre porte-mesure");n.append(T);const S=R=>(T.textContent=R,T.getComputedTextLength?.()??0),P=S(su);if(P>0){const R=Number.parseFloat(getComputedStyle(T).letterSpacing),B=Number.isFinite(R)?R:Iee;g=P-B,m=[...su].map(($,_)=>S(su.slice(0,_))+(S(su[_])-B)/2)}T.remove()}let v=tA(g,m),M=[],b=0;function w(){v=tA(g,m),M=v.lettres.map((P,R)=>jee(v,R)),b=zee(M);const T=t.perspective*t.largeur*Math.sin(Ny(t.ouverture)),S=v.yB+T+t.trait;ys(n,{viewBox:`0 0 ${v.large} ${S}`,width:v.large*Zw,height:S*Zw})}function A(T){const{x0:S,xR:P,yT:R,yB:B}=v,$=Ny(T.angle),_=P-t.largeur*Math.cos($),F=t.perspective*t.largeur*Math.sin($),J=Math.max(0,Math.min(_,P)-S);ys(i,{x:S,y:R,width:J,height:t.hauteur}),ys(s,{x:S-30,y:R-3,width:J+30,height:t.hauteur+6}),ys(d,{d:`M${P} ${R}L${P} ${B}L${_} ${B+F}L${_} ${R-F}Z`}),ys(f,{d:Qee(S,P,_,R,B)});const q=Math.abs(P-_)/t.largeur,Y=.2,N=_+(P-_)*Y,W=R-F*(1-Y),ie=W+(B+F*(1-Y)-W)*t.poigneeY,Ae=q>=.2;ys(h,{cx:N,cy:ie,r:t.poigneeEpais*.75,opacity:Ae?1:0}),ys(p,{x1:N,y1:ie,x2:N+(Math.sign(P-_)||1)*t.poignee*q,y2:ie,"stroke-width":t.poigneeEpais,opacity:Ae?1:0}),u.forEach((z,G)=>{const X=T.lettres[G],K=X.dedans?c:a;z.parentNode!==K&&K.append(z),ys(z,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,E=!1;const L=gi({step(){C+=1},draw(){const T=C*1e3/uo-t.premier,S=T<0?-1:T%t.periode,P=S<0||S>=b;P&&E||(E=P,A(P?Cu(v):Vee(v,M,S)))}});return w(),A(Cu(v)),{demarrer(){y(),w(),A(Cu(v)),C=0,E=!0,!Jee()&&!L.running&&L.start()},arreter(){L.stop(),A(Cu(v))}}}const R1="http://www.w3.org/2000/svg",V0=" ",Nr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Hee={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Lu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let Zs=!1,J0=null,bl="pixele",ks=null,Hi="",qv=null,wP=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function iu(e,t,n){const o=document.createElementNS(R1,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const En=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),hi=(e,t,n)=>`${En(e)} ${e>1?n:t}`;function F1(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const Yee=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Xee(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const Kee=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Zee(){const e=ce("div","carnet-vol"),t={duree:Su(C9),score:Su("zephyr"),distance:Su(k9)},n=mt.dernierVol;for(const[o,r]of Yee){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Xee(a,s):o==="distance"?a.append(En(s),ce("small","","m")):a.textContent=En(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Kee(c):o==="distance"?`${En(c)} m`:En(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${V0}: ${p}`)),i.append(f)}e.append(i)}return e}function ete(){const{n:e,nuls:t}=mt.vols;if(e===0)return null;const n=`sur${V0}${En(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${En(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function AP(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Hi&&(Hi="",$1()),_v(e),k("carnetFermer").focus({preventScroll:!0})}),o}function kP(){const e=new Map(Xo.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:mt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function tte(e){if(e==="pixele"){const t=kP().titres.length;return["films",t>0?hi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=mt.reconnus("carte").length;return["pays",t>0?hi(t,"pays","pays"):"pays"]}return null}const nte=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function ote(){const e=ce("div","carnet-liste");for(const t of Vc){const n=mt.niveaux(t),o=ce("div",t===bl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Wg[t]);r.type="button",r.setAttribute("aria-pressed",String(t===bl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Wg[t]}, ${hi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=tte(t);a&&i.append(AP(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",nte(u)));o.append(i,c),o.addEventListener("click",()=>ite(t)),e.append(o)}return e}function rte(e,t){const{haut:n,rayon:o,bord:r}=Lu,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Lu.pas],c=document.createElementNS(R1,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,v=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(iu("line",v?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(iu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Lu.grains-.1}`}));else{const m=u.gagnes>0;c.append(iu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(iu("circle","carnet-coeur",{cx:d,cy:h,r:Lu.coeur}))}const p=iu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function CP(){const e=D("carnetMontee");e&&(te(e),e.append(rte(mt.niveaux(bl),e.clientWidth||Lu.largeur)))}const au=e=>`moy. ${En(e/1e3,1)}${V0}s`,ste={pixele:au,memoire:au,carte:au,compte:au,pansophie:au,code:e=>`${En(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${V0}${En(e/1e3,2)}${V0}s`};function LP(){const e=k("carnetDetail");te(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of mt.niveaux(bl)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",hi(o.joues,"joué","joués")),ce("span","",hi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",ste[bl](o.moyenne)))),n.append(r)}e.append(t,n),CP()}function ite(e){bl=e;for(const t of Gn(".carnet-jeu",k(Nr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}LP()}function ate(){const e=k(Nr.stats);te(e);const t=ce("div","carnet-sous-vol"),n=ete();n&&t.append(n),t.append(AP("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(Zee(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(ote(),s),e.append(o,r),LP()}function cte(){const e=k(Nr.films);te(e);const{titres:t,annees:n}=kP();if(t.length===0){F1(e,"Aucun titre",` reconnu sur ${En(Xo.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}F1(e,hi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${En(Xo.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function lte(e){const t=lS(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(R1,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(R1,"path");return c.setAttribute("d",t.d),a.append(c),a}function $1(){const e=k(Nr.pays);te(e);const t=new Set(mt.reconnus("carte")),n=ks?ks.filter(i=>t.has(i.fr)).length:t.size,o=ks?` sur ${En(ks.length)}`:"",r=n>0?F1(e,hi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):F1(e,"Aucun pays",` reconnu${o}`);if(Hi&&t.has(Hi)&&r.append(` · ${Hi}`),!ks)return;const s=ce("div","carnet-pays carnet-corps");for(const i of ks){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(lte(i)),a.addEventListener("click",()=>{Hi=i.fr;const c=e.scrollTop;$1(),e.scrollTop=c}),s.append(a)}e.append(s)}function ute(){const e=k(Nr.jour);te(e);const t=ce("div","carnet-jour"),n=Ns.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${En(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${hi(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{q1(),Ns.armer(),wP()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function _v(e,t=!0){const n=Nr[e??"stats"],o=Nr[J0??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Nr)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,J0=e,k("carnetTitre").textContent=Hee[e??"stats"]}}function nA(){const e=J0;e&&(_v(null),k(Nr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function fte(){return Zs}function Iv(e){$ee(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function dte(){const e=D("carnet");Zs||!e||(Zs=!0,Hi="",ate(),cte(),$1(),ute(),ks||cS().then(t=>{ks=t,Zs&&$1()},()=>{}),_v(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),qv?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function q1(e=!1){if(!Zs)return;Zs=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),qv?.arreter(),qee(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function hte(e){wP=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&dte()}),qv=Wee(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{J0?nA():q1(!0)}),window.addEventListener("resize",()=>{Zs&&CP()}),Go(n=>!Zs||n.key!=="Escape"?!1:(J0?nA():q1(!0),!0),{section:"home",priority:1})}const Ed={fenetre:450,appui:120,lent:400};function oA(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class pte{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Ed.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Ed.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Ed.fenetre&&r.t<=t-Ed.appui);return o.length?oA(o):n.length?oA(n):null}}const sh=3e3,EP=1.2,jy=60,bs=20,Er=.75,W0=42*Er,SP=23*Er;function mte(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const gte=(()=>{const e=mte(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<sh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=W0/Er;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*Er});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*Er});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*Er});else{const c=(25+e()*33)*Er,u=(9+e()*9)*Er;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function yte(e,t){return((e.x-t)%sh+sh)%sh-jy}function PP(e,t){const n=[];for(const o of gte){const r=yte(o,e);r<-jy||r>t+jy||n.push({...o,x:r})}return n}function rA(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function sA(e,t,n,o){for(const r of PP(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+SP;e.fillStyle=it;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+W0,i+c*a),e.lineTo(s+W0/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=V,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")rA(e,s-r.s/2,i-r.s/2,r.s,r.s,4*Er);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&rA(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const ec=.5;class bte{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*bs)*ec),u=Math.ceil((n+2*bs)*ec);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(ec,0,0,ec,bs*ec,bs*ec),a.globalAlpha=1,a.clearRect(-bs,-bs,t+2*bs,n+2*bs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),sA(a,n,t,o)):sA(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const $e=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},xl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,vl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},xte=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function TP(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const oo={descente:56,remontee:38,pose:40},zf=(()=>{let e=0;const t={};for(const n of Object.keys(oo))t[n]=e,e+=oo[n];return t.fin=e,t})(),vte=zf.fin,iA=440,aA=22,Mte=.82;function DP(e,t){const n=zf,o=-t*Mte;if(e<n.remontee){const r=e/oo.descente;return iA+(o-iA)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/oo.remontee;return o+(aA-o)*vl(r)}if(e<n.fin){const r=(e-n.pose)/oo.pose;return aA*(1-vl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function wte(e,t){const n=TP(),o=zf;if(n.saut=DP(e,t),e<o.remontee){const r=e/oo.descente,s=$e((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/oo.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*$e(r),n.sy=.96+.04*$e(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/oo.pose,s=1-$e(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Ate(e,t){const n=zf,o=[],r=DP(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?$e(e/oo.descente*1.6):1-$e((e-n.remontee)/oo.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(oo.remontee+oo.pose);o.push([0,1/(1+Math.max(0,r)/70),$e((s-.4)/.6)])}return o}const tc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function kte(e){const t=(e%400+400)%400;let n=0;for(;n+1<tc.length&&tc[n+1][0]<=t;)n++;const o=tc[(n+tc.length-1)%tc.length][1],[r,s]=tc[n],i=$e((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function cA(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Gy=170,BP=300,ih=34;function Cte(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(cA(e%197),cA(e%431-14)),peur:0,regard:kte(e),rieur:!1};if(t&&e>=Gy){const r=(e-Gy)%BP;if(r<10){const s=$e(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<ih){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<ih+10){const s=Math.sin(Math.PI*(r-ih)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const xn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},Ov=Math.PI/2;function Lte(e){return-Ov*xte((e-xn.rotation)/xn.rotationDuree)}const Ete=!1;function RP(e,t){return 0}function Ste(e){const t=(n,o)=>({k:xl(n/xn.flecheTrace),alpha:1-$e((n-o)/14)});if(e>=xn.fleche&&e<xn.flecheFin+14)return t(e-xn.fleche,xn.flecheFin-xn.fleche);if(e>=xn.rappel){const n=(e-xn.rappel)%xn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function FP(e){return e===270||e===-90?1:-1}const Ti={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function $P(e,t=Math.random){const n=()=>({tours:Math.min(Ti.toursMax,Math.floor(t()*(Ti.toursMax+1)))+.25,duree:Math.round(Ti.dureeMin+t()*(Ti.dureeMax-Ti.dureeMin))});return{oiseau:{...n(),tours:Ti.oiseau},lettres:Array.from({length:e},n)}}function Pte(e){return 1-(1-Math.max(0,Math.min(1,e)))**Ti.freinage}function qP(e,t,n=.25){return t*n*4*Ov*(1-Pte(e))}const _P={ecart:5};function Tte(e){return Math.max(0,...e.lettres.map((t,n)=>n*_P.ecart+t.duree))}function Dte(e,t,n,o){return qP((t-e*_P.ecart)/o.duree,n,o.tours)}const zy=34;function Bte(e,t,n){return(e+t*Ov)*(1-vl(n/zy))}const Rte=34;function Fte(e,t,n){if(!(n||!(t>=0&&t<Rte))){if(t<7){const o=xl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const _1=60;function $te(e){return e===null||e<=0?1:1-2*$e((e-10)/35)}function Uv(e,t){return t.h>0?e.h/t.h:1}function qte(e,t,n,o){const r=Uv(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of PP(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+W0):d.x;f.push({t:"gate",x:i(p),w:W0/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+SP)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function _te(e,t){return EP/Uv(e,t)}function Ite(e,t,n){const o=Uv(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Ote(e){return vl(e/_1)}function Ute(e){return $e((e-_1*.4)/(_1*.6))}const kt={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function IP(){const e=kt.touche-kt.entre,t=kt.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:kt.entre,plane:kt.entre+e*.38,freine:kt.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const OP=(22.4-12)/24,zn=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function a2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function Sd(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function lA(e){const t=kt.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+kt.ecart+n:e.oiseau.gauche-kt.ecart-n,a={x:e.cible.x+8*kt.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Qte(e){return[[e.entre,kt.battements],[e.plane-.06,kt.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Nte(e){return[[e.entre,kt.ailes],[e.plane-.06,kt.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,kt.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function jte(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const nc=1/240;class Gte{constructor(t){this.scene=t}horaire=IP();signature="";phases=[];parcours=[];longueurs=[];ficelle=new uP;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+OP*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Qte(n),r=Math.ceil((n.fin-n.entre)/nc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*nc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let v=0;g<n.plane?v=1+.55*y:g<n.freine?v=1-.25*zn(n.plane,n.freine,g):g<n.touche&&(v=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=v*nc,a+=2*Math.PI*a2(o,g)*nc}const u=i[Math.round((n.touche-n.entre)/nc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=lA(this.scene),d=[0];let h=Sd(f,0);for(let m=1;m<=400;m++){const g=Sd(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/nc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=lA(o),i=kt.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=Sd(r,c);const d=Sd(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=a2(Nte(n),t);t>n.freine+.08&&t<n.touche&&(p=kt.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=a2(jte(n),t)+p*Math.sin(h);const g=i*26*zn(n.touche-.02,n.touche+.06,t)*(1-zn(n.saut-.14,n.saut-.02,t));let y=m+g,v=0,M=1,b=1;if(a<1){const w=.18-.1*zn(n.freine-.05,n.freine+.15,t);f+=w*p*Math.sin(h),v=Math.max(-8,Math.min(8,d*2))*(1-zn(n.freine-.1,n.freine+.1,t)),v+=-13*zn(n.freine-.06,n.freine+.2,t)*(1-zn(n.touche-.1,n.touche,t));const A=zn(n.plane-.05,n.plane+.15,t)*(1-zn(n.freine-.15,n.freine,t))*zn(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;u+=kt.balance*Math.sin(C)*A,v+=7*Math.cos(C)*A,y+=5*Math.cos(C)*A,m-=5*Math.cos(C)*A}else{const w=(L,T)=>t>=L?T*Math.exp(-(t-L)/.08)*Math.cos((t-L)*30):0,A=w(n.touche,.14)+w(n.reTouche,.08);b=1-A,M=1+.6*A;const C=(L,T,S)=>t>=L?T*Math.exp(-(t-L)/.28)*Math.sin((t-L)*S):0;if(v=C(n.touche,-11*i,13)+C(n.reTouche,kt.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const L=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*L*L*(3-2*L),f=o.cible.y-9*i*4*L*(1-L)}else u=o.cible.x,f=o.cible.y;const E=zn(n.repos,n.fin,t);v*=1-E,M=1+(M-1)*(1-E),b=1+(b-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const w=zn(n.repos,n.fin,t);y*=1-w,m*=1-w}return{x:u,y:f,rot:v,ex:M,ey:b,aG:y,aD:m,fini:t>=n.fin}}}let uA=null;function zte(){return typeof Path2D>"u"?null:(uA??=Cee.map(e=>new Path2D(e)),uA)}let oc=null;function Vte(e){return oc??=document.createElement("canvas"),(oc.width!==e.width||oc.height!==e.height)&&(oc.width=e.width,oc.height=e.height),oc.getContext("2d")}function Jte(e,t,n,o,r){const s=zte();if(!s||t.fini)return;const i=Vte(e.canvas);if(!i)return;const a=n/24,c=o/a,u=w=>{w.strokeStyle=r,w.fillStyle=r,w.lineCap="round",w.lineJoin="round",w.translate(t.x,t.y+OP*n),w.rotate(t.rot*Math.PI/180),w.scale(t.ex*a,t.ey*a),w.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,v=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||v<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,v),i.setTransform(f),i.save(),u(i);const M=yP(t.aG,t.aD);for(const w of M.pages)i.lineWidth=c*w.k,i.stroke(new Path2D(Rr(w.pts,w.ferme)));i.lineWidth=c*Yn.tranche,i.stroke(new Path2D(Rr(kee))),i.globalCompositeOperation="destination-out";const b=new Path2D(Rr(M.gomme,!0));i.lineWidth=c+2*Cc.marge,i.fill(b),i.stroke(b),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,v,m,g,y,v),e.restore(),e.save(),u(e),e.lineWidth=c*Yn.ecrit;for(const w of M.ecrits)e.stroke(new Path2D(Rr(w.pts)));for(const w of M.bords)e.fill(new Path2D(Rr(bP(w,c,c*Yn.ecrit),!0)));e.translate(0,Cc.descente),e.lineWidth=c;for(const w of s)e.stroke(w);e.restore()}const Kn={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Wte='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Hte=44,UP=30,QP=34,NP=9;(Kn.texte.length-1)*NP+UP+QP;function Yte(e,t){return`${e.poids} ${t}px ${Wte}`}function jP(e,t,n){e.font=Yte(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function fA(e,t,n,o,r){const s=jP(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function dA(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=jP(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*NP,p=Math.max(0,Math.min(1,h/Hte)),m=Math.max(0,Math.min(1,(h-UP)/QP)),g=m*m*(3-2*m),y=e.measureText(d).width,v=a?.(f)??0,M=u,b=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=V,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=V,e.fillText(d,M,n))};if(e.save(),v!==0){const w=r*.36;e.translate(u+y/2,n-w),e.rotate(v),e.translate(-(u+y/2),-(n-w))}b(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Fr=3,H0=20,hA=H0+zf.remontee,Ml=H0+vte,c2=IP().fin*60,GP=Ml-30,Xte=12,Kte=72,zP=60,Zte=40,ene=90,qe={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let ei=null,yr=null,Vy=null,VP=0,se=0,ve="repos",Te=!1,I1=0;const Tt=1/0;let wl=Tt,Al=Tt,jo=Tt,Ku=-1,O1=0,JP=Math.random,la=$P([...Kn.texte].length,JP),Y0=0,U1=0,l2=null,qo=Tt,Kp=Tt,Vf=Tt,Jf=Tt,Q1=Tt,Zp=!1,N1=null,Fn=null,ti=null,ro=null,Lo={x:0,y:0},X0=!1,K0=!1,qn=null,Zu=!1,so=!1,Qv=Tt,em=0,ah=1,Jy=0,e0=null,Z0=!1,ni=null,ef=!1;function ns(){return typeof matchMedia=="function"&&matchMedia(lf).matches}function tne(){if(!so)return null;if(ni)return ni.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const nne=56;function pn(){const e=yr?.width??0,t=yr?.height??0,n=t>e,o=t/2,r=tne();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+nne:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function WP(e){return e.h/2-11*Fr-(e.port?56:22)}function HP(e){const t=D("accueilCarnet")?.querySelector("svg");if(!yr||!t)return null;const n=yr.ctx,o=Kn.taille*e.titreEch,r=fA(n,e.cx,Kn,o,0),s=fA(n,e.cx,Kn,o,[...Kn.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Fr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function pA(e,t){if(!Te&&e<H0)return null;let n=t.cx,o=t.cy,r=Fr,s;Te?s=TP():e<Ml?s=wte(e-H0,WP(t)):s=Cte(e-Ml,ve==="repos"),n+=s.dx,Te||Fte(s,e-wl,ns());let i=0;if(e>=Al&&e<jo){const h=e-Al;i=RP();const p=(h-xn.rotation)/xn.rotationDuree;!Te&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-jo;if(a>=0&&!Te&&Ete){i=Bte(O1,Ku,a);const h=Math.abs(O1+Ku*(Math.PI/2));if(h>.1&&a<zy){const p=a/zy;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-$e(p*1.4)))}}else if(a>=0&&!Te&&a<la.oiseau.duree){const h=a/la.oiseau.duree;i=qP(h,Ku,la.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*$e((h-.75)/.25))}ve==="calibre"&&e>=qo&&(n+=Lo.x,o+=Lo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(Lo.x,Lo.y)/12)));const c=e-Vf;!Te&&c>=0&&c<zP&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Jf;if(f>=0&&Fn)if(f<qe.elan){const h=$e(f/qe.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-qe.elan)/(qe.pose-qe.elan)),p=vl(h);n=Fn.de.x+(Fn.vers.x-Fn.de.x)*p,o=Fn.de.y+(Fn.vers.y-Fn.de.y)*p,r=Fr+(1-Fr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-$e(h*2)}let d=o+s.dy*(r/Fr)-s.saut*(r/Fr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const v=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-v/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function one(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=V,tp(e,t.o.queue),e.fill(),t.o.rieur?PD(e):ff(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function rne(e,t,n){if(t.ombre<=0)return;const o=se-H0;if(!Te&&o>=0&&se<Ml){for(const[i,a,c]of Ate(o,WP(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=V,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Fr),3.6*s*(t.s/Fr),0,0,7),e.fill(),e.restore()}function sne(){const e=[],t=Math.min(wl,se);for(let n=Ml+Gy+ih;n<t;n+=BP)e.push([n,.45]);return ns()||e.push([wl+24,.35]),e}function ine(e,t){const n=t.base+11*t.s+3;for(const[o,r]of sne()){const s=se-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=it;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*xl(i)*(.6+u*.3)),n-2-6*xl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function ane(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function cne(e,t){if(se<Al)return;const n=(1-Y0)*(1-Math.min(1,Math.max(0,se-jo)/10));if(n<=0)return;const o=se-Al,r=Te?-Math.PI/2:Lte(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=V,e.lineWidth=1,e.lineCap="round";const a=Te?1:Math.min(1,o/xn.trace);if(e.setLineDash([a*640,9999]),ane(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Te?1:$e((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),se>=jo)return;const c=Te?{k:1,alpha:1}:Ste(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=V,e.fillStyle=V,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*$e((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function lne(e,t){if(ve==="calibre"&&se>=qo){const r=se-qo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=V,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*xl(a),0,7),e.stroke(),e.restore()}return}const o=se-Vf;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-$e(r),e.strokeStyle=V,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*xl(r),0,7),e.stroke(),e.restore()}}function une(e,t){const n=Fn?.cadre;if(!n)return;const o=$e(t/.5),r=$e((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=V,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Ec=0,mA=-1;function YP(e){Math.abs(e-mA)<.004||(mA=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function gA(e,t,n){Ec=1-(1-Ec)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function Nv(){if(!yr)return;const e=yr.ctx,t=pn();e.clearRect(0,0,t.w,t.h),Ec=0;const n=se-Jf;let o=n>=0?1-$e((n-qe.voile[0])/(qe.voile[1]-qe.voile[0])):1;if(so){o=Math.min(o,1-$e((se-Kp)/ene));const i=1-$e((se-Qv)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Ec=1-(1-Ec)*(1-i*o),e.fillStyle=_e,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&gA(e,t,o),Vy?.cacher()}else{const i=Te?1:$e(se/50);Z0=t.port&&ns(),Vy?.dessiner(t.w,t.h,em,i*.85,o,Z0?"couche":"droit"),o>0&&gA(e,t,o)}n>=0&&!so&&une(e,(n-qe.cadre[0])/(qe.cadre[1]-qe.cadre[0]));const r=qn&&n<0?qn.etat(se/60):null;if(Te||se>=hA){const i=Kn.taille*t.titreEch;if(n<qe.titre[0]||!Fn?.titre)n<qe.titre[0]&&dA(e,t.cx,t.titreY,Kn,i,Te?1/0:se-hA,Zu?0:1,fne());else{const a=vl((n-qe.titre[0])/(qe.titre[1]-qe.titre[0])),c=Fn.titre,u={...Kn,esp:Kn.esp+(c.esp-Kn.esp)*a};dA(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,Zu?0:1-$e((a-.7)/.3))}}const s=pA(se,t);if(s&&X0===!1){if(rne(e,s,t),n<0&&ine(e,s),cne(e,t),lne(e,t),n>=qe.elan&&n<qe.pose+12){e.save(),e.fillStyle=it;for(let i=1;i<=5;i++){const a=pA(se-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-$e((n-qe.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}one(e,s)}r&&qn&&!r.fini&&!Zu&&(Mee(e,qn.ficelle.points(),qn.scene.taille/48,V),Jte(e,r,qn.scene.taille,1.5,V)),YP(Ec)}function fne(){const e=se-jo;if(!(Te||!(e>=0)||e>Tte(la)))return t=>Dte(t,e,Ku,la.lettres[t])}let Wy="";function XP(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&se>=qo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!Te&&se-qo<Zte);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Wy)return;Wy=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function dne(){if(pn().port&&ns()){KP();return}ZP()}function KP(){ve="tourne",Al=se,Kp=Tt,jo=Tt,Y0=U1=0,l2=null,e0=null,ro?.(),ro=Zp?YE(e=>{if(ve!=="tourne")return;l2??=e.roll,e0=e.roll-l2;const t=Math.abs(e0);U1=Math.max(0,Math.min(1,(t-12)/30))}):null}function ZP(){if(!Zp||ef){Xy(bA());return}ve="calibre",qo=se+bA(),Kp=qo,ti=new pte,Q1=Tt,ro?.(),ro=YE((e,t)=>{ve!=="calibre"||!ti||se<qo||(ti.ajouter(e,t),Q1=se)})}function e7(e){if(!ei||!yr||ve==="depart"||ve==="parti")return;const t=!Te&&ns()&&!e.port;if(t&&!so){const n=Z0;Z0=!1;const o=FP(i7());ei.ouvrirApercu(n?(r,s)=>hne(e,o,r,s):void 0),so=!0,Qv=n?-Tt:se,D("taw")?.classList.add("apercu","entree-titre"),n7()}else!t&&so&&(tm(),D("taw")?.classList.remove("apercu","entree-titre"),ei.fermerApercu(),so=!1)}function yA(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function hne(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=yA("#tawCanvas",s,i),u=yA("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return ni={t:se,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:qte(em,a,f,t),allure:_te(a,f)}}const jv=()=>document.querySelector("#taw .g-cadre"),t7=()=>document.querySelector("#taw .g-bande");function n7(){if(!ni)return;const e=se-ni.t,t=jv(),n=t7();if(e>=_1||!t){tm();return}const{canevas:o,ecran:r,origine:s}=ni,i=Ote(e),a=Ite(i,r,o),c=Ute(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function tm(){ni=null,D("taw")?.classList.remove("liaison");const e=jv();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=t7();t&&(t.style.opacity="")}function pne(e){const t=jv();if(!ni||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function mne(){const e=Math.max(0,se-Jy);if(Jy=se,Te)return;const t=ve==="tourne"&&Zp?$te(e0):1;ah+=(t-ah)*.3,em+=EP*ah*e}let Hy=!1;function o7(e){const t=Hy&&!e.port;Hy=e.port,!(!t||!ns())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&r7()}function r7(){O1=ve==="tourne"?RP():0,jo=se,Ku=FP(i7()),la=$P([...Kn.texte].length,JP)}function bA(){return jo===Tt?0:Math.max(0,jo+la.oiseau.duree+Xte-se)}function s7(e){Zu=ns()&&!e.port&&ve!=="repos"&&ve!=="demande"}function Yy(){mne(),o7(pn()),e7(pn()),n7(),K0&&ve==="repos"&&se>=GP&&j1();const e=pn();if(ve==="demande")N1!==null&&(Te||ns()||se-wl>=24)&&dne();else if(ve==="tourne")Y0+=(U1-Y0)*.3,e.port||(jo===Tt&&r7(),ro?.(),ro=null,ZP());else if(ve==="calibre"&&ti){if(e.port&&ns()){KP();return}const t=ti.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};Lo={x:Lo.x+(n.x-Lo.x)*.3,y:Lo.y+(n.y-Lo.y)*.3},se-qo>Kte&&Q1===Tt&&(ro?.(),ro=null,Xy())}else if(ve==="note")se-Vf>=(Te?20:zP)&&Xy();else if(ve==="depart"){const t=se-Jf,n=D("taw");so&&t>=qe.voile[0]&&n?.classList.remove("apercu"),t>=qe.titreReel&&n?.classList.remove("entree-titre"),t>=qe.bande&&n?.classList.remove("entree-bande"),t>=qe.pose&&!X0&&(X0=!0,so?_t.finApercu({garderTenue:ef}):_t.envol()),t>=qe.cadre[1]&&n?.classList.remove("entree-cadre"),t>=qe.fin&&a7()}}function i7(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function gne(){if(ve!=="calibre"||!ti||se<qo)return;const e=ti.reference(performance.now());e&&Wz(e),ef=!0,ro?.(),ro=null,ve="note",Vf=se,Lo={x:0,y:0}}function Xy(e=0){if(!ei)return;if(ve="depart",Jf=se+e,so){_t.choisirDepart(qe.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Fn=pne(xA);return}if(Te){ei.ouvrirVol(ef),_t.envol(),X0=!0,a7();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),ei.ouvrirVol(ef),Fn=xA()}function xA(){const e=pn(),t=_t.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function a7(){ve="parti",YP(0),tm(),so=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(I1),ro?.(),ro=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),ei?.fermerAccueil()}function c7(e){if(ve==="parti"||(se=Te?se+1:(e-VP)/1e3*60,Yy(),ve==="parti"))return;if(s7(pn()),qn&&se<c2&&(qn.scene=HP(pn())??qn.scene),qn?.avancerFicelle(se/60),qn&&se>=c2){const n=qn.relaisFicelle();n&&Fee(n)}Nv(),XP(pn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),Iv(ve==="repos"&&!K0&&(Te||se>=Math.max(Ml,c2))),I1=requestAnimationFrame(c7)}function j1(){if(!(ve!=="repos"||fte())){if(Iv(!1),!Te&&se<GP){K0=!0,n1();return}K0=!1,wl=se,ve="demande",N1=null,n1().then(e=>{Zp=e,N1=e,Te&&Yy()}),Te&&Yy()}}function yne(){if(!yr)return;yr.measure(),Hy=pn().port,cancelAnimationFrame(I1),Te=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,VP=performance.now(),se=0,ve="repos",wl=Al=jo=qo=Kp=Vf=Jf=Tt,Y0=U1=0,O1=0,Zu=!1,Q1=Tt,N1=null,Fn=null,ti=null,X0=!1,K0=!1,so=!1,Qv=Tt,tm(),em=0,ah=1,Jy=0,e0=null,Z0=!1,D("taw")?.classList.remove("apercu"),Lo={x:0,y:0},Wy="",D("accueilMot")?.classList.remove("on"),Ns.quitter(),q1();const e=Te?null:HP(pn());qn=e?new Gte(e):null,Iv(Te),Nv(),I1=requestAnimationFrame(c7)}function bne(e){ei=e,Vy=new bte(k("accueilFond")),yr=fb(k("accueilCanvas"),()=>{ve!=="parti"&&(e7(pn()),s7(pn()),o7(pn()),Nv(),XP(pn()))}),k("home").addEventListener("click",j1),k("home").addEventListener("pointerdown",gne),Go(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(j1(),!0),{section:"home"})}const xne=new Set(["parfait"]),vne=8e3;let kl=null,t0=0,Vn=null;function l7(){return kl?D(kl.section):null}function u7(){return!!l7()?.querySelector(".g-over.show")}function Mne(){Vn?.classList.remove("on")}function wne(){if(t0=0,!kl||u7())return;const e=l7()?.querySelector(".g-cadre");e&&(Vn||(Vn=document.createElement("button"),Vn.type="button",Vn.className="link g-passe",Vn.textContent="Je passe",Vn.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Ane()})),Vn.parentElement!==e&&e.appendChild(Vn),Vn.offsetWidth,Vn.classList.add("on"))}function Ane(){const e=kl;!e||u7()||e.passer()}function kne(e){Gv(),!xne.has(e.key)&&(kl=e,t0=setTimeout(wne,vne))}function Gv(){t0&&clearTimeout(t0),t0=0,Mne(),Vn?.remove(),kl=null}const G1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Cne(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=lt.vie[0]+(lt.vie[1]-lt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=lt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,v=Math.sin(g)*m-(lt.monte[0]+(lt.monte[1]-lt.monte[0])*a),M=lt.frein,b=lt.gravite/M,w=1-Math.exp(-M*f),A=Math.sin(f*(5+4*c)+o*20)*lt.flotte*G1(f*2),C=t/u;return{x:e.x+y*w/M+A,y:e.y+b*f+(v-b)*w/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Lne=lt.effrite+lt.vie[1],Ene={cote:150,haut:140,bas:260};let ch=null;function Ky(){ch?.boucle.stop(),ch?.cv.remove(),ch=null}function Sne(){return ph.map(e=>zb(e,1))}function Pne(e,t){return lt.effrite*G1(e+(t-.5)*.25)}function Tne(e,t){const n=G1(e/(t*lt.vert));return{vire:n*n*(3-2*n),installe:G1(e/lt.installe)}}const Dne=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Bne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Rne(e){if(Ky(),Bne())return!1;const t=nC(e,Ene);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=jL(s,r,t.ch,m,{forme:"papier",petite:lt.petit*o,grande:lt.grand*o,long:lt.long},Math.random),y=zL(s,r,m,t);if(!y||!g.length)return!1;let v=1;for(const S of g)v=Math.max(v,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=GL(g),b=Sne(),w=g.map((S,P)=>{const R=S.cx/o,B=S.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),_=b[Math.floor(Math.random()*b.length)]??"#16160F";return{p:{x:R,y:B,ox:h,oy:p,h:$},m:S,place:M.places[P]??{x:0,y:0},depart:Pne(Math.hypot(R-h,(B-p)*2)/v,Math.random()),teinte:_,papier:S.pixels.length>=o*o,parti:!1}}),A=Fg(s,r,g,M),C=Fg(s,r,g,M,S=>Dne(w[S]?.teinte??"#16160F"));if(!A||!C)return!1;let E=0;const L=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of w){const P=Cne(S.p,E-S.depart);if(!P)continue;const R=lt.vie[0]+(lt.vie[1]-lt.vie[0])*S.p.h[2],{vire:B,installe:$}=Tne(E-S.depart,R),_=S.m,F=_.x1-_.x0+1,J=_.y1-_.y0+1,q=F/o,Y=J/o,N=_.x0/o-S.p.x,W=_.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(P.x,P.y),n.rotate(P.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(P.bascule)))*$),B<1&&(n.globalAlpha=P.alpha*(1-B),n.drawImage(A,S.place.x,S.place.y,F,J,N,W,q,Y)),!(B<=0))if(S.papier){n.globalAlpha=P.alpha*B*(1-B),n.drawImage(C,S.place.x,S.place.y,F,J,N,W,q,Y),n.globalAlpha=P.alpha*B,n.fillStyle=S.teinte;const ie=_.long?2:3,Ae=_.long?4.5:3,z=q+(ie-q)*B,G=Y+(Ae-Y)*B;n.fillRect(-z/2,-G/2,z,G)}else n.globalAlpha=P.alpha*B,n.drawImage(C,S.place.x,S.place.y,F,J,N,W,q,Y)}n.globalAlpha=1},T=gi({step(){E+=1e3/uo;for(const S of w)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<Lne?!0:(Ky(),!1)},draw:L});return oC(t,"zconfettis"),L(),ch={boucle:T,cv:t.cv},T.start(),!0}const Fne=420,vA=280,$ne=50,nm=380,zv=160,rc=560,f7=180,d7=zv+20+nm,u2=d7+f7,Cs=zv+20+nm,Zy=Fne,qne=380,f2=170,cu=1900,h7="rgba(22,22,15,0.08)",p7="var(--slow)",m7="var(--bouclier)",Na=new Map,eb=new Map;let co=null,g7=null;function _ne(e,t){for(const n of e)Na.set(n.key,n);g7=t}function tb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Vv(){D("defiBanner")?.classList.remove("on")}let Ps=null,Cl=!1,n0=null,Ls=null,Jv="0%",z1="0%",nb=0;function Ine(){Cl&&om();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),n0=e.parentElement,!n0))return;Ls=document.createElement("div"),Ls.dataset.zspacer="1",Ls.style.height=`${o.bottom-n.top}px`,Ls.style.width="100%",Ls.style.pointerEvents="none",n0.insertBefore(Ls,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=h7};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),nb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";Jv=a(s),z1=a(i),s&&(s.style.height="100%",s.style.background=p7),i&&(i.style.height="100%",i.style.background=m7,i.style.marginLeft="auto"),document.body.append(e,t),Ps=e,Cl=!0,_t.holdGauges(!0)}function om(){if(Cl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",Jv],["tawWipeFill",z1]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??n0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Ls?.remove()}D("zTimebar")?.remove(),_t.holdGauges(!1),Ps=null,Cl=!1,n0=null,Ls=null}let dt=null,_n=null,Eu=null,Gc=null;function One(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(rm(),dt=document.createElement("div"),dt.id="zHud",dt.style.left=`${o.left}px`,dt.style.top=`${o.top}px`,dt.style.width=`${o.width}px`,dt.style.height=`${o.height}px`,_n=t.cloneNode(!0),_n.removeAttribute("id"),_n.removeAttribute("aria-live"),_n.style.left=`${r.left+r.width/2-o.left}px`,Eu=n.cloneNode(!0),Eu.removeAttribute("id"),Eu.style.left=`${s.left+s.width/2-o.left}px`,dt.append(_n,Eu),document.body.appendChild(dt),document.body.classList.add("zhud"),Gc=e,e.style.visibility="hidden")}let Wv=!1,o0=null;function Une(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function tf(){if(!Wv||!dt||!_n)return;const e=parseFloat(dt.style.left)||0,t=parseFloat(dt.style.top)||0,n=e+(parseFloat(dt.style.width)||0)/2,o=_n.getBoundingClientRect().width,r=ot.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Une():0,a=s+i+o;_n.style.left=`${n+a/2-o/2-e}px`,r&&ot.placer(n-a/2+s/2,t)}function Qne(){if(Hv(),!(!dt||!_n)){if(Wv=!0,typeof ResizeObserver=="function"){o0=new ResizeObserver(()=>tf()),o0.observe(_n);const e=ot.bloc();e&&o0.observe(e)}tf()}}function Hv(){o0?.disconnect(),o0=null,Wv=!1}function Nne(){const e=Gc,t=dt;Kne(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${f2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${f2}ms ease`,t.style.opacity="0"),Gc=null,window.setTimeout(()=>{rm(),e&&(e.style.transition="",e.style.opacity="")},f2)}function rm(){Hv(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Gc&&(Gc.style.visibility=""),Gc=null,dt=null,_n=null,Eu=null}function Yv(){return co?Na.get(co)??null:null}function Xv(){const e=Yv();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function ob(e){if(!Ps||!co||Xv())return;const t=Yv();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Ps.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ps.offsetWidth):Ps.style.transition="none",Ps.style.top=`${r.top}px`)}function rb(e){if(!dt||!co||Xv())return;const t=Yv();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(dt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",dt.offsetWidth):dt.style.transition="none",dt.style.top=`${o.top}px`,tf())}function MA(){ob(!1),rb(!1)}function wA(e){return e.filter(t=>t==="plein").length}function AA(e,t){te(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function jne(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Gne(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const zne={diamonds(e){if(!_n)return;const t=_n;if(t.classList.contains("dia")){const n=wA(jne(t));AA(t,e),wA(e)>n&&Gne(t),tf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),AA(t,e),t.style.opacity="1",tf()},170)},entame(e){ot.entamer(e)},time(e){const t=Ps?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||H.miseGardee)&&ot.acquire(),loe()}};function Vne(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Jne(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Wne(){const e=_t.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),_t.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${rc}ms ${s}`,`top ${rc}ms ${s}`,`font-size ${rc}ms ${s}`,`letter-spacing ${rc}ms ${s}`,`text-indent ${rc}ms ${s}`,`font-weight ${rc}ms ${s}`].join(", "),r.style.left=`${Jne(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Hne(){const e=D("tawLives");e&&Gn(".heart",e).forEach((t,n)=>{const o=90+n*$ne;t.style.transition=[`transform ${vA}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${vA}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Yne(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=zv+20+nm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Xne(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=nb>0?nb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Cs}ms ease`,f.style.backgroundColor=h7;n.style.transition=`background-color ${Cs}ms ease, width ${Cs}ms ${r}`,n.style.backgroundColor=p7,n.style.width=Jv,o.style.transition=[`background-color ${Cs*.6}ms ease`,`width ${Cs}ms ${r}`,`margin-left ${Cs}ms ${r}`].join(", "),o.style.backgroundColor=m7,o.style.width=z1,o.style.marginLeft=`calc(100% - ${z1})`}function Kne(){const e=D("tawLives");if(e)for(const t of Gn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Zne(){const e=D("tawLives");if(e)for(const t of Gn(".heart",e))t.style.transition=[`transform ${Zy}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Zy*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function eoe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${nm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function toe(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Cs}ms ease`,t.style.opacity="1")}}function Ll(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Gn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Cl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Gn(".zmorph-title"))o.remove()}let sb=null;function y7(e="taw"){nf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),sb=o}function nf(){sb?.remove(),sb=null}let ib=null;function noe(e,t,n){if(Kv(),!e||!t||!(t.width>0))return;const o=ooe(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),ib=o,n?Rne(o):JL(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${qne}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function ooe(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Gn("[id]",t))n.removeAttribute("id");for(const n of Gn("button",t))n.remove();return t.className="zover",$F(t),t}function Kv(){ib?.remove(),ib=null}function roe(){om(),rm(),nf(),Kv(),Ll(),document.body.classList.remove("zdefi")}let Sc=null;const soe="(orientation: landscape) and (max-height: 500px)";function ioe(e){const t=Na.get(e);if(!t)return;if(Zv(),dt){Qne();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Sc=document.createElement("div"),Sc.className="zscore-slot",n.insertAdjacentElement("afterend",Sc);const o=Sc,r=ot.origine();window.matchMedia(soe).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>ot.toEl(o))}function Zv(){Hv(),Sc?.remove(),Sc=null}function aoe(e){if(eb.has(e.key))return;const t=D(e.againButtonId);eb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function b7(e){const t=Na.get(e),n=eb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function coe(e,t=1){const n=Na.get(e),o=g7;if(!n||!o)return;co=n.key,aoe(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),tM()},r.style.display="none"),pi("defi"),H.begin(n.key,t),mt.ramasser(n.key,t),H.setPresenter(zne),document.body.classList.add("zdefi"),Vv();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),H.setInjecting(!0),o(n.key),H.setInjecting(!1),n.begin(),kne(n);const u=D(n.section);u&&!tb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),ioe(n.key),requestAnimationFrame(()=>{ob(!0),rb(!0)}),setTimeout(()=>{ob(!1),rb(!1)},430)};if(tb()){i();return}of(!0),setTimeout(()=>of(!1),u2+480),Ine(),y7(),mG(),Vne();const a=Wne();Hne(),n.key==="parfait"?eoe():Yne();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{One(),s&&(s.style.transition=`opacity ${f7}ms ease`,s.style.opacity="0")},d7),setTimeout(nf,u2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Ll,320)):setTimeout(Ll,120)},u2)}let r0=0;function eM(){r0&&window.clearTimeout(r0),r0=0}function loe(){eM(),r0=window.setTimeout(()=>{r0=0,tM()},BF)}function of(e){document.body.classList.toggle("zbascule",e)}let V1=!1,ab=[];function uoe(){for(const e of ab)clearTimeout(e);ab=[],V1=!1}function tM(){if(eM(),!co||V1)return;const e=co,t=Na.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;Gv(),t?.stop(),b7(e);const r=H.erreurs,s=H.miseGardee,i=H.end();if(mt.clore(i&&r===0),H.setPresenter(null),Vv(),tb()||!Cl){nf(),kA(e,i,0,r,s),om(),rm(),Ll();return}V1=!0,of(!0),y7(t?.section),noe(n,o,i),kA(e,i,cu,r,s),Ll(),Nne(),ab=[window.setTimeout(()=>{e==="parfait"?toe():Xne()},cu-Cs),window.setTimeout(Zne,cu-Zy),window.setTimeout(()=>foe(),cu),window.setTimeout(nf,cu+380)]}function kA(e,t,n,o=0,r=t){const s=Na.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-XL):0;a>0?window.setTimeout(()=>ot.evaporate(),a):ot.evaporate()}Zv(),co=null,_t.resumeFromInjection(t,n,o,r)}function foe(){V1=!1,of(!1),om(),Kv(),Ll()}function doe(){uoe(),Oj(),Ky(),_t.arreterSpectateur(),eM(),of(!1),Gv(),roe(),ot.kill(),Zv(),co&&(b7(co),co=null),H.end(),mt.clore(!1),H.setPresenter(null),Vv()}let CA=!1;function hoe(){CA||(CA=!0,_I(),window.addEventListener("resize",MA),window.addEventListener("scroll",MA,{passive:!0}),Go(e=>e.key!=="Enter"||!co||!Xv()?!1:(e.preventDefault(),e.stopPropagation(),tM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const sm=[kH,IH,wY,$Y,wX,hee,QZ],nM=["home","taw",...sm.map(e=>e.section)],x7={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function poe(){for(const e of nM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function im(){moe();for(const e of sm)e.stop();H.injecting?_t.suspend():(_t.stop(),ot.kill())}function v7(e){poe(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=x7[e]??"Déclic"}function lh(){doe(),im(),v7("home"),yne()}let s0=0;function moe(){s0&&window.clearTimeout(s0),s0=0,_o("main").classList.remove("cede")}function goe(){if(s0)return;const e=_o("main");if(H.injecting||document.body.classList.contains("zbascule"))return lh();e.classList.remove("monte"),e.classList.add("cede");const t=ub(e);if(!(t>1))return lh();s0=window.setTimeout(()=>{lh(),e.classList.add("monte")},t)}function yoe(e){im();for(const t of nM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.preparer({garderTenue:e})}function boe(e){im();for(const t of nM)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),_t.apercu(e)}function xoe(){_t.stop(),k("taw").classList.remove("show")}function voe(){k("home").style.display="none",document.title=x7.taw??"Déclic"}function Moe(e){const t=sm.find(n=>n.key===e);t&&(im(),v7(t.section),t.begin())}function woe(){bne({ouvrirVol:yoe,ouvrirApercu:boe,fermerApercu:xoe,fermerAccueil:voe}),_ne(sm,Moe);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",goe);const e=_o("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Sr=null,d2=null;function Aoe(e){if(!QQ()||X_())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();O.origine.x=n.left+t.clientLeft-o.left,O.origine.y=n.top+t.clientTop-o.top}function koe(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Coe(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const M7=30,Loe=3;let LA=M7,EA="",SA=null;function Eoe(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Loe)}function Soe(e){if(++LA<M7)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...NQ(),n,t.width,t.height];if(!Eoe(SA,o)||eB())return;LA=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Coe(t.height,n,i);r=koe(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(SA=o,r!==EA&&(EA=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function h2(){if(Sr){Aoe(Sr.ctx.canvas);const e=_A(),t=e?performance.now():0;WQ(Sr.ctx,Sr.width,Sr.height),e?.("lavis",performance.now()-t),K_(),Soe(Sr.ctx)}zF()}function Poe(){if(d2)return;const e=k("lavisFond");Sr=fb(e,(t,n)=>{O.largeur=t,O.hauteur=n,h2()}),O.largeur=Sr.width,O.hauteur=Sr.height,Cg(),document.addEventListener("visibilitychange",()=>{document.hidden||Cg()}),d2=gi({step:PQ,draw:h2}),d2.start(),h2()}const Toe=8,Doe=90;function Boe(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Toe&&n<=Doe?n:0}function Roe(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function PA(e=Roe()){document.documentElement.classList.toggle("ampute",Boe(e)>0)}let TA=!1;function Foe(){TA||(TA=!0,PA(),window.addEventListener("resize",()=>PA()))}function $oe(){L7(),_t.install(),MH(),$H(),xY(),BY(),xX(),UZ(),uee(),$8({onLaunch:coe}),_t.features.relics=!0,hoe(),xee(),Poe(),Foe(),woe(),hte(j1),lh(),document.documentElement.classList.add("pret"),MS().catch(()=>{})}$oe();cb(()=>import("./essai-DSAuIjpp.js"),[],import.meta.url).then(e=>e.installEssai());export{cN as A,lN as B,at as C,qoe as D,aR as E,Xa as F,Vc as G,Nh as H,Wr as I,xi as J,kb as K,Ab as L,S9 as M,Wg as N,Woe as O,_oe as P,zoe as Q,Noe as R,uo as S,Zn as V,Uoe as a,Qoe as b,rR as c,Q6 as d,H as e,Voe as f,Xoe as g,Joe as h,Goe as i,te as j,joe as k,Ioe as l,iR as m,l8 as n,sm as o,Ooe as p,ya as q,Hoe as r,Yoe as s,j1 as t,D as u,Koe as v,l as w,tM as x,n3 as y,s3 as z};
