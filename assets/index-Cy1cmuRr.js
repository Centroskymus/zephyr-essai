(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const EB="modulepreload",SB=function(e,t){return new URL(e,t).href},L5={},dv=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=SB(f,o),f in L5)return;L5[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":EB,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},p0=[];function PB(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function TB(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function Sr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&TB(i.target)?!1:e(i),priority:n};return p0.push(s),p0.sort((i,a)=>a.priority-i.priority),()=>{const i=p0.indexOf(s);i>=0&&p0.splice(i,1)}}let E5=!1;function DB(){E5||(E5=!0,document.addEventListener("keydown",e=>{for(const t of p0)if(!(t.section!==null&&!PB(t.section))&&t.handler(e)===!0)return},!0))}function hr(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Lm(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Ql=null,R1=null;const yf=new Map;function hv(e){Ql=e,yf.clear(),R1=e===null?null:hr(Lm(`${e}:depart`))}function S5(){return Ql!==null}function ra(e){if(Ql===null)return;const t=yf.get(e)??0;yf.set(e,t+1),R1=hr(Lm(`${Ql}:${e}:${t}`))}function B1(e){if(Ql===null)return Math.random;const t=yf.get(e)??0;return yf.set(e,t+1),hr(Lm(`${Ql}:${e}:${t}`))}function qe(){return R1?R1():Math.random()}const vC="zephyr:",MC=new Map;function Su(e){try{return localStorage.getItem(vC+e)}catch{return MC.get(e)??null}}function Pu(e,t){try{localStorage.setItem(vC+e,t)}catch{MC.set(e,t)}}function _0(e){const t=Su(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function X2(e,t){const n=Math.max(0,Math.floor(t));return n<=_0(e)?!1:(Pu(`best:${e}`,String(n)),!0)}function wC(e){const t=Su(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function RB(){return wC("reussis")}function BB(e){Pu("reussis",JSON.stringify(e))}function FB(){return Su("reussis")!==null}function $B(){return wC("bandes")}function IB(e){const t=Su(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function _B(e,t){Pu(`vus:${e}`,JSON.stringify(t))}function qB(){const e=Su("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function OB(e){Pu("carnet",JSON.stringify(e))}function UB(){const e=Su("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function P5(e){Pu("jour",JSON.stringify(e))}function NB(e){Pu("modeTube",e)}const jl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function bd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const QB=.2,Gt=3;function AC(e,t){const n=Math.max(0,Gt-Math.max(0,Math.floor(t)));return Math.round(e*n/Gt)}const sa=Gt;function Mc(e,t=sa){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function wc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Es(e){return e.length>=sa}function Tu(e){return Es(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Gu=null;const cy=new Set;function K2(e,t=null){if(de.active)for(const n of cy)n({signal:e,cible:t})}const rl=new Map;function T5(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!jl.includes(n)||o-t<1||rl.set(n,bd(o-t))}FB()?T5(RB(),0):T5($B(),1);function D5(){BB(Object.fromEntries(rl))}let Z2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return rl.get(e)??0},jour(e){Z2=e},get duJour(){return Z2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Gt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Gu?.verdict(e),K2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Gt,de.erreurs+Math.max(1,Math.floor(n))),Gu?.entame(de.erreurs)),K2(e,t)},ecouter(e){return cy.add(e),()=>cy.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!Z2&&de.level>(rl.get(de.game)??0)&&(rl.set(de.game,de.level),D5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){rl.clear(),D5()},setPresenter(e){Gu=e},showDiamonds(e){de.active&&Gu?.diamonds(e)},showTime(e){if(!de.active)return;Gu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=QB;t!==de.chronoBas&&(de.chronoBas=t,K2(t?"chrono-bas":"chrono-repris"))}},CC=["pixele","carte"],jB=5,ly=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),uy=()=>Array.from({length:jB},ly),is=new Map,sl=new Map,va={pixele:[],carte:[]};let xs=null,gi={n:0,nuls:0},fa=null;function to(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function R5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function GB(e){if(!Array.isArray(e))return ly();const t=to(e[0]);if(t===0)return ly();const n=to(e[2]),o=n>0?R5(e[3]):0;return{joues:t,gagnes:Math.min(t,to(e[1])),n,somme:o,meilleur:n>0?Math.min(R5(e[4]),o/n):0}}function zB(){const e=qB(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!jl.includes(i)||!Array.isArray(a))continue;const c=to(a[0]);c!==0&&is.set(i,{ramassees:c,gagnees:Math.min(c,to(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!jl.includes(i)||!Array.isArray(a))continue;const c=uy().map((l,f)=>GB(a[f]));c.some(l=>l.joues>0)&&sl.set(i,c)}const o=e.vol;Array.isArray(o)&&(xs={duree:to(o[0]),score:to(o[1]),distance:to(o[2])});const r=e.vols;if(Array.isArray(r)){const i=to(r[0]);gi={n:i,nuls:Math.min(i,to(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of CC){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");va[i]=[...new Set(c)].slice(-600)}}zB();function Fc(){OB({reliques:Object.fromEntries([...is].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...sl].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...xs?{vol:[xs.duree,xs.score,xs.distance]}:{},...gi.n>0?{vols:[gi.n,gi.nuls]}:{},reconnus:va})}const St={ramasser(e,t=1){const n=is.get(e)??{ramassees:0,gagnees:0};n.ramassees++,is.set(e,n);let o=null;if(!K.duJour){const r=sl.get(e)??uy();sl.set(e,r),o=r[bd(t)-1]??null,o&&o.joues++}fa={jeu:e,cumul:o},Fc()},clore(e){const t=fa;if(fa=null,!t||!e)return;const n=is.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Fc()},mesurer(e,t){const n=fa?.jeu===e?fa.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Fc())},reconnaitre(e,t){fa?.jeu!==e||va[e].includes(t)||(va[e]=[...va[e],t].slice(-600),Fc())},compte(e){return is.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(sl.get(e)??uy()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(is.get(e)?.ramassees??0)>0},noterVol(e){xs={duree:to(e.duree),score:to(e.score),distance:to(e.distance)},gi.n++,xs.score===0&&gi.nuls++,Fc()},get vols(){return{...gi}},get dernierVol(){return xs},get ramassees(){let e=0;for(const t of is.values())e+=t.ramassees;return e},reconnus(e){return va[e]},oublier(){is.clear(),sl.clear(),xs=null,gi={n:0,nuls:0};for(const e of CC)va[e]=[];fa=null,Fc()}};function E(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Mr(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function mo(e,t=document){return Array.from(t.querySelectorAll(e))}function ec(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function pv(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function B5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function VB(e){return Lm(`zephyr:${e}`)}function F5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function eg(e){const t=UB();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:F5(t.meilleur),essais:F5(t.essais)}}let rs=null;const Si={get actif(){return rs!==null},armer(e=new Date){rs=B5(e)},quitter(){rs=null},commencer(){if(rs===null)return null;const e=eg(rs);return P5({...e,essais:e.essais+1}),VB(rs)},finir(e){if(rs===null)return!1;const t=eg(rs),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(P5({...t,meilleur:n}),!0)},resultat(e=new Date){return eg(rs??B5(e))}},JB=.5;function WB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*JB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function HB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function F1(e,t,n,o=qe){const r=IB(e),s=WB(t,n,S5()?$5(e):r,o);return S5()&&$5(e).push(n(s)),_B(e,HB(r,n(s))),s}const fy=new Map;function $5(e){let t=fy.get(e);return t||fy.set(e,t=[]),t}function YB(){fy.clear()}const XB=520,KB=460;function mv(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||XB,d=e.clientHeight||KB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let kC=null;function Hle(e){kC=e}function LC(){return kC}const go=60,il=1e3/go,I5=5,ZB=600,_5=.01,eF=1e-6;function tF(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function nF(e){const t=tF(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=il/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<_5*i)return il/i;const a=r/il,c=Math.round(a);return c>=2&&Math.abs(a-c)<_5*c?il*c:r}function ia(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=ZB;)s-=r.shift();const h=nF(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/il+eF);g>I5?(g=I5,o=0):o=Math.max(0,o-g*il);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function oF(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const dy=new Set;let q5=!1;function O5(){for(const e of dy)e()}function gv(e){return dy.add(e),rF(),()=>dy.delete(e)}function rF(){q5||(q5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&O5()}),window.addEventListener("blur",O5))}const Be=7,It=4,ye=36,xn=0,Pi=3,EC=.7,bf={largeur:655,hauteur:323,min:.85,max:1.5},Pa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},yv={reaction:12,allure:.8},hy={garde:40},rt={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},$1={attente:300,descente:800,lecture:700},dt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},SC=58,bv=460,vn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},U5={pas:30,devant:40},N5=.35,sF=1.6,iF=6,Wh=70,aF=55,cF=1.4,fh={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},PC=6,Sn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},an={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},da={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ne={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},py=5,lF=1500,uF=2400,fF=1e3,dF=1300,hF=1.2,pF=.82,mF=1200,TC=1200,gF=60,yF=60,bF=8,xF=80,An={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},DC=26,Gl=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],RC={devant:.55,teinte:.87},Ke={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},Mt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},BC="500",vF=46,MF=.78,FC="0.022em",H="#16160F",Ye="#FBFBF9",wF="#0F6435",xv="#962F11",AF="#006467",Qi="#9468BF",ji="#12649A",Du="#008A8E",tc="#44A766",Gi="#BB8D0C",Em=1.9,ns={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Gr={...ns,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Ru="#AF484D",Ti={large:.9,encre:.25,opacite:.6},Sm={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},Q5=14.4,CF=240,kF=2700,my={jusqua:25,ecart:.15,voisins:2},LF=25,yn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Ir={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},I1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},ao={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},yi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},De={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},tg={bouffees:3,ecart:6},tt={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},Wt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},vv=22,ro={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},ot="#9A9A90",Mv=360,q0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},EF=1800,SF=2700,Kt={dur:Mv,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},nt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},mt={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},uo={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},PF={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},TF={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},qt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Dn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Zt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Ot={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},En={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},ws={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},se={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},vt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},$C={a:360,garde:40},Lt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},ft={gerbe:{n:40,force:[220,520],eventail:1.9,monte:80},trainee:{n:100,de:[0,.95],force:[30,110],eventail:2.6,monte:50},contact:{n:11,force:[90,220],eventail:2,monte:40},mue:{n:30,part:.3,force:[160,340],eventail:2*Math.PI,monte:70},vie:[1,1.7],taille:[4,7],long:.6,frein:3.2,gravite:260,flotte:5},me={attente:.3,recul:2.5,monde:5,dernierNoir:.15,noirRestant:.02,fermeture:.4,naissances:.3,ricochets:{duree:1.7,hauteurs:[.2,.12,.075,.045,.025,.012],arrivee:.1,longueur:.75,sortie:1.1,petite:1.6,nait:.3,choc:.24,chocDuree:.12},passage:{boule:[[0,.15],[.25,.3],[.4,.52],[.52,.47],[.62,.67],[.74,.88],[.82,.95]],repos:.65,arrive:.15,acoups:[[.25,.25],[.4,.25],[.52,-.1],[.62,.25],[.72,.2]],ressort:{amorti:.07,frequence:9},poc:.82,vibre:{ampleur:.14,amorti:.18,frequence:11},tient:.2,tremble:{de:.35,ampleur:.03,frequence:24}},vague:{fin:.75,portee:140,creux:9,longueur:30,seuil:.3},mue:.8,repit:90,duree:10,piece:.25,lisere:.3,parait:.6},nc={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},Ss={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},DF={irregulier:.45,lent:1.6},ze={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},O0={bouchee:.35,pouls:.012,poulsMax:1.2},Ho={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ne={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ue={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Yr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Hh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ht={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Yr.reforme*Yr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},$={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:11,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.3,filets:7,morsures:{nombre:3,profondeur:.22,points:16},cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},pn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},RF=16,ln={evenements:5,pentes:.4,loopings:1,depart:11+21.6-6,douceur:18,droit:RF,courbe:1.8,relief:{bosse:1,plongee:3.5},glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},_1={avant:2,apres:7.2,rampe:4.8,mouvement:.05,droite:.5},q1={long:20,decale:3,trace:{long:30,decale:9},ecran:1},So={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},zi={pas:.16,fond:.08,brille:.08},yo={de:.2,vient:.3,tenue:1.5,vite:4,disperse:1.6,ecart:.4,souffle:18,courbe:12,pas:.12,fuite:.6,eclat:{r:.95,halo:1.2,force:.1},etoile:{r:.7,force:.7}},Ps={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},O1={fondu:.4,etiquette:{vient:.25,tenue:1.5,part:.6,nuage:{large:1.5,haut:2.6,bas:.4,eteint:.45},roule:{de:.4,duree:.5}}},BF={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},Ce={rassemble:{de:5,en:.7,eparpille:3,portee:.6},fin:8.8,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:96,pale:.5},change:{de:.15,en:2.4,fond:.35},tour:{morceaux:20,departs:4,mele:1.2},question:{morceaux:10,cadre:12,mele:3},brille:.25,valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:5,eclat:{avant:.05,haut:.03,apres:.8}},verre:{en:2},trait:.4,fond:.5},ga=2,Dt={avant:2.2,etoilesAvant:4,apresLeMouvement:1.5,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3+ga,etoiles:{pas:5,arrivee:.9+ga,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4,eparpille:3,portee:.5,rassemble:.7},trait:{de:.95+ga,en:.35},eclat:{de:1.3+ga,haut:1.38+ga,en:2.8+ga,halo:12,rais:14,force:.55}}}},IC={ferveur:1,plafond:6,duree:10,facteur:5},re={parait:1.3+ga,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Re={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function xd(e,t=qe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function sn(e){return xd(e.slice())}function FF(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[qe()*e.length|0]}function Yo(e,t){return e+(qe()*(t-e+1)|0)}function fo(e,t){return e+qe()*(t-e)}const $F=Math.PI*2,_C=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],U1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function qC(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function OC(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return qC();const o=U1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function UC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function IF(e){const t=U1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=U1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=_C(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function Pm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Tm(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=_C(r,s);return[i[0]/$.boule,i[1]/$.boule,i[2]/$.boule]}function gy(e,t,n,o=0){UC(OC(t,n),e,e),o%60===0&&IF(e)}function _F(e,t,n){const o=new Float64Array(9);return UC(OC(t,-n),e,o),o}function j5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const ng=(()=>{const e=pn.couture.forme,t=1-e,n=[];for(let o=0;o<pn.points;o++){const r=o/pn.points*$F;n.push(U1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function qF(e){return e<.25?0:e<.55?1:2}function OF(e,t){const n=[[],[],[]],o=ng.length;let r=j5(e,ng[o-1]);for(let s=0;s<o;s++){const i=j5(e,ng[s]);i[2]>0&&r[2]>0&&n[qF(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function Q(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const Cl=Dt,oc=Cl.depart.etoiles,vd=1/60,NC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function QC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function UF(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function wv(e,t){return Math.max(0,Math.ceil((t-Cl.avant-e.s0)/(e.v0*vd)-1e-9))}function jC(e){return UF(e,e.pas*vd).s-$.profondeur}function Av(e,t=!1){if(e<0)return{verre:1};const n=e*vd,{verre:o,efface:r}=Cl.depart;if(t)return{verre:1-NC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function Cv(e){return Math.round(e.fin*997)+31*e.iVrai}const G5=oc.allume+oc.joints.etale;function U0(e,t){const n=Q(12,e,21,t);let o=0;for(let r=0;r<$.paroi.lignes.n;r++){if(r===e)continue;const s=Q(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(G5,G5+oc.entre*(o+(Q(12,e,22,t)-.5)*.6))}function NF(e,t,n,o,r=!1){return r?Av(t,!0).verre:e<0?1:1-NC((e*vd-U0(n,o))/oc.defait)}const GC=Math.max(Cl.depart.efface.de+Cl.depart.efface.en,Cl.depart.verre);function QF(e,t){const n=Math.max(0,Math.min(1,(t-e)*$.longueur/$.loin));return oc.allume+oc.joints.etale*(1-n)}function zC(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*vd>=QF(n,t)||o<oc.joints.pres?"parti":"la"}function al(e,t,n,o){if(o<=0||o>=1)return 0;const r=$.morsures,s=n?60:61,i=1+Math.floor(_r(e,t,s,0)*r.nombre),a=1/i;let c=0;for(let l=0;l<i;l++){const f=a/2*(.6+.4*_r(e,t,s,3*l+1)),d=a*(l+.5)+(a/2-f)*(2*_r(e,t,s,3*l+2)-1),h=(o-d)/f;if(h<=-1||h>=1)continue;const p=r.profondeur*(.45+.55*_r(e,t,s,3*l+3));c=Math.max(c,p*Math.sqrt(1-h*h))}return c}function jF(e){return e<3?$.morsures.points:e<7?Math.ceil($.morsures.points/2):1}const z5=2;function _r(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const GF=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],VC=(e,t)=>(e%t+t)%t;function zF(e,t,n,o,r){return n===0?[0,-1,al(e,t,!0,o)]:n===1?[0,1,al(e+1,t,!0,1-o)]:n===2?[-1,0,al(e,t,!1,1-o)]:[1,0,al(e,VC(t+1,r),!1,o)]}function VF(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[VC(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&GF.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<z5;b++){const M=(b+_r(e,a,m+30,b))/z5,[x,A,w]=zF(e,a,m,M,r),C=g(M)+x*w,L=y(M)+A*w,k=a+.5-C,P=.5-L,S=Math.hypot(k,P)||1,T=(_r(e,a,m+40,b)-.5)*1.1,I=Math.cos(T),B=Math.sin(T),_=(k*I-P*B)/S,F=(k*B+P*I)/S,R=.06+.12*_r(e,a,m+50,b);s.push(C,L,C+_*R,L+F*R);for(const U of[.4,.7]){const O=C+_*R*U,W=L+F*R*U;for(const G of[-.7,.7]){const Y=Math.cos(G),ee=Math.sin(G);s.push(O,W,O+(_*Y-F*ee)*R*.35,W+(_*ee+F*Y)*R*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const JC=Math.PI/2,JF=Math.PI/4,WC=e=>ln.douceur*Math.abs(e)/JC;function HC(e){return e.k==="g"?WC(e.a):e.k==="l"?q1.long:e.a>0?So.bosseLong:So.plongeLong}function YC(e){return(e.a>0?So.bosse+So.fond:-8)*Math.PI/180}const dh=12;function WF(e){const t=[];let n=e.depart??0;for(let o=0;o<e.v.length;o++){n+=e.d[o];const r=HC(e.v[o]);t.push([n,n+r]),n+=r}return t}function XC(e,t=!1){const n=[];!t&&e.depart&&n.push({len:e.depart,dth:0,dps:0});for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*re.droit/ln.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=WC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else if(s.k==="l"){const i=t?q1.trace:q1;n.push({len:i.long,dth:0,dps:0,dto:2*Math.PI/i.long,dla:Math.sign(s.a)*i.decale/2})}else{const i=re.relief,a=(t?i.long:HC(s))/dh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:YC(s);for(let l=0;l<dh;l++){const f=c*(Math.sin(Math.PI*(l+1)/dh)-Math.sin(Math.PI*l/dh));n.push({len:a,dth:0,dps:f/a})}}}return n}function HF(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h,dto:p=0,dla:m=0}of XC(e,o)){const g=Math.max(1,Math.ceil(f/t)),y=f/g;let b=0;for(let M=0;M<g;M++){a+=d*y/2,c+=h*y/2,l+=p*y/2;const x=Math.cos(c+l)*y,A=m*(Math.cos(b)-Math.cos(b+p*y));b+=p*y,r+=Math.sin(a)*x+Math.cos(a)*A,s-=Math.cos(a)*x-Math.sin(a)*A,i+=Math.sin(c+l)*y,a+=d*y/2,c+=h*y/2,l+=p*y/2,n(r,s,i,a,c+l)}}}function kv(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return HF(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function KC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<-1e-9&&t(s,i,o)*t(s,i,r)<-1e-9;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const YF=()=>[JC];function ZC(e){const t=YF();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}const XF=e=>({k:"l",a:e()<.5?-1:1});function ek(e){const t={k:"p",a:e()<So.bosses?1:-1};return t.a=YC(t),t}const tk=e=>e()<ln.pentes?ek(e):ZC(e);function KF(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function V5(e,t,n){const o=t?.evenements??ln.evenements,r=Math.min(ln.loopings,o-1),s=o-r,i=c=>t&&c>0?t.droit:ln.droit;let a={v:[],d:[]};for(let c=0;c<100;c++){a={v:[],d:[]};for(let f=0;f<s;f++)a.v.push(tk(e));s>=2&&!a.v.some(f=>f.k==="p")&&(a.v[Math.floor(e()*a.v.length)]=ek(e)),s>=2&&!a.v.some(f=>f.k==="g")&&(a.v[Math.floor(e()*a.v.length)]=ZC(e));const l=n?.v[0]?1:0;for(let f=0;f<r;f++)a.v.splice(l+Math.floor(e()*(a.v.length+1-l)),0,XF(e));for(let f=0;f<=o;f++)a.d.push(i(f)*(.6+.8*e()));if(n?.v[0]&&(a.v[0]={...n.v[0]},a.d[0]=n.d[0]),a.depart=ln.depart,!KC(kv(a,.5,!0)))return a}return KF(a),a}const xf=e=>e.k==="g"?`g${Math.round(e.a/JF)}`:e.k==="l"?"o":e.a>0?"m":"d";function J5(e){return e.v.map(xf).join(",")}const hh=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),nk=(e,t)=>e[Math.floor(t()*e.length)];function W5(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function ZF(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const H5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat"];function e$(e,t,n){switch(e){case"miroir":{const o=hh(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>t.v[s].k==="g"&&t.v[s+1].k==="g"&&xf(t.v[s])!==xf(t.v[s+1]));if(!o.length)return null;const r=nk(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(W5(t,Math.floor(n()*t.v.length)),t);case"plus":return ZF(t,Math.floor(n()*(t.v.length+1)),tk(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":return hh(t,"g"),null;case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=hh(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=hh(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())W5(t,r);return t}}}const t$=e=>({v:e.v.map(t=>({...t})),d:e.d.slice(),...e.depart===void 0?{}:{depart:e.depart}});function n$(e,t){const n=e.v.map(xf),o=t.v.map(xf);if(n.length!==o.length)return!1;const r=(s,i)=>[...s.slice(0,i),...s.slice(i+1)].join();return n.some((s,i)=>(s==="o"||s==="m"||s==="d")&&o.some((a,c)=>c!==i&&a===s&&r(n,i)===r(o,c)))}function o$(e,t){const n=new Set([J5(e)]),o=[],r=xd([...H5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:nk(H5,t),a=e$(i,t$(e),t);if(!a)continue;const c=J5(a);n.has(c)||n$(e,a)||KC(kv(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const ph=.05;function r$(e){const t=XC(e),n=t.reduce((h,p)=>h+p.len,0),o=Math.floor(n/ph)+2,r=new Float64Array(o),s=new Float64Array(o),i=new Float64Array(o);let a=0,c=0,l=0,f=0,d=0;for(const{len:h,dth:p,dps:m,dto:g=0}of t){for(;a<o&&a*ph<=c+h;a++){const y=Math.max(0,a*ph-c);r[a]=l+p*y,s[a]=f+m*y,i[a]=d+g*y}c+=h,l+=p*h,f+=m*h,d+=g*h}for(;a<o;a++)r[a]=l,s[a]=f,i[a]=d;return{caps:r,pentes:s,tours:i,ds:ph,longueur:n}}function Lv(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function yy(e,t){return Lv(e.caps,e.ds,t)}function N1(e,t){return Lv(e.pentes,e.ds,t)}function Y5(e,t){return Lv(e.tours,e.ds,t)}const ok=Math.PI/180,og=.05;function s$(e,t){return N1(e,t)-So.fond*ok}function i$(e,t){const n=$.vitesse,o=So.allureFond*n,r=So.gravite*Math.sin(So.fond*ok)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=So.plancher*n,a=So.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function rk(e,t,n){const o=t-$.profondeur,r=Math.max(2,Math.ceil(o/og)+2),s=new Float64Array(r);let i=0,a=$.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+i$(a,s$(e,f+$.profondeur-$.entree))*n);for(;c+1<r&&(c+1)*og<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:og,pas:l}}function Vi(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,Q1=Math.PI*2,As=(e,t)=>(e%t+t)%t,Dm=(e,t,n)=>Math.max(t,Math.min(n,e)),sk=.02,ik=.05;function a$(e,t){const n=t-Dt.avant;for(let o=$.entree;o<n;o+=sk)if(o+Vi(e,o-$.profondeur)*Dt.etoilesAvant>=n)return o-ik;return n}function c$(e,t){const n=$.entree+t.longueur,o=e.d[e.v.length]??0,r=n-o+Dt.apresLeMouvement,s=rk(t,r+$.profondeur+1,q);let i=0;for(let a=$.entree;a<=r;a+=sk)i=Math.max(i,a+Vi(s,a-$.profondeur)*Dt.etoilesAvant);return Math.max(n,i+Dt.avant+ik)}function l$(e=$.vitesse){const t=e/$.longueur;return $.rotation*$.cases/t*$.marge}function X5(e,t=!1,n=0,o=null){const r=o?V5(e,ln.retenir,o):V5(e),s=o$(r,e).map(p=>p.chemin),i=xd([r,...s],e),a=r$(r),c=c$(r,a),l=rk(a,c,q);let f=$.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=Vi(l,f-$.sansTrou)*q;const d=a$(l,c),h={avance:0,vitesse:$.vitesse,tour:0,vitesseTour:0,roulis:0,balle:qC(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,mouvements:WF(r).map(([p,m])=>[$.entree+p-_1.avant,$.entree+m+_1.apres]),finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(ak(h)),Md(h),h}function zr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function $c(e,t,n){const o=zr(e,t);return!!o&&o.trous[As(Math.floor(n),$.cases)]===1}function ak(e){return As(-Math.PI/2+e.roulis-e.tour,Q1)/(Q1/$.cases)}function ck(e){return(e.avance+$.profondeur)/$.longueur}function lk(e){return e.avance+$.profondeur-$.entree}function u$(e,t){const n=$.densite,o=p$(n),r=h$(n),s=y$(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<$.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<$.parts.epars+$.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=K5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max($.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:K5(e,l)*f});const d=d$(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const f$=.7;function d$(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function h$(e){return(.08+.22*e)*$.epars}function p$(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function m$(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||g$(n))return;const o=$.cases,r=Math.floor(o/2),s=1+$.ecart,i=Math.round(e.sure),a=As(i-t+r,o)-r,c=As(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function K5(e,t){const n=e.ouvertes[0],o=$.cases,r=Math.floor(o/2),s=n?As(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function g$(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function y$(e){return Dm(Math.round(1.6-1.2*(e-.5)),0,3)}function b$(e,t){const n=_1;let o=n.droite;for(const[r,s]of e){if(t>=r&&t<=s)return n.mouvement;t>s&&t<s+n.rampe&&(o=Math.min(o,n.mouvement+(n.droite-n.mouvement)*(t-s)/n.rampe))}return o}function x$(e,t){const n=$.cases,o=new Uint8Array(n),r=t*$.longueur;if(e.sansTrous||r<Math.max($.entree,e.sansTrou)||r>e.fin-ln.finSansTrou||r+$.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Vi(e.allure,r-$.profondeur),i=l$(s);e.motifs.length||u$(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<$.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=$.immobile-$.prevenance&&m$(e,l.c);const f=a.motif.type==="epars"?i*f$:i;e.sure+=Dm(e.sureCible-e.sure,-f,f);const d=b$(e.mouvements,r+$.longueur/2),h=d<_1.droite;if(a.motif.type==="epars")for(let x=0;x<n;x++)e.alea()<a.motif.p&&(o[x]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);for(let x=0;x<n;x++)o[x]&&e.alea()>=d&&(o[x]=0);const p=Math.round(e.sure),m=Math.floor(n/2),g=As(p-c+m,n)-m,y=a.motif.type==="calme"?1:a.motif.demi,b=Math.min(0,g)-y,M=Math.max(0,g)+y;if(h)for(const x of e.ouvertes)x.depuis=e.heure;else for(const x of e.ouvertes)e.heure-x.depuis>=$.immobile&&(o[x.c]=1);for(let x=b;x<=M;x++)o[As(c+x,n)]=0;e.ouvertes=e.ouvertes.filter(x=>o[x.c]!==1);for(let x=b;x<=M;x++){const A=As(c+x,n);e.ouvertes.some(w=>w.c===A)||e.ouvertes.push({c:A,depuis:e.heure})}return e.heure+=$.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:p,givre:null}}function uk(e,t){const n=zr(e,t);n&&(n.givre=VF(t,n.trous,zr(e,t-1)?.trous??null,zr(e,t+1)?.trous??null))}function Md(e){const t=$.longueur;for(;e.suivante*t<e.avance+$.loin+t;)e.rangees.push(x$(e,e.suivante)),e.suivante++,uk(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+$.proche;)e.rangees.shift(),e.base++}function v$(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Rm(t,e.avance)}function Ev(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Rm(e,t){t>e.avance&&(e.avance=t,Md(e))}function M$(e,t=$.roulis){return Math.max(-.5,Math.min($.roulisMax,e*t))}const qr=1-$.boule,w$=Math.round(Yr.duree/q),A$=e=>{const t=Dm(e,0,1);return t*t*(3-2*t)};function C$(e,t){const n=-Math.PI/2+t*q;e.elan={x:qr*Math.cos(n),y:qr*Math.sin(n),vx:t*qr*Math.sin(n),vy:-t*qr*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function by(e){const t=Yr,n=A$((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-qr-e.y)*n}}function k$(e,t){const n=Yr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<qr)return;const r=e.x/o,s=e.y/o;e.x=r*qr,e.y=s*qr;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const L$=.03;function E$(e,t){const n=by(t),o=Math.max(1,Math.round(q/Yr.pas));for(let i=0;i<o;i++)k$(t,q/o);t.pas++;const r=by(t),s=Math.hypot(r.x,r.y);if(e.roulis=As(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Q1)-Math.PI,s>qr-L$){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=Tm(e.vitesse,-i,e.roulis)}t.pas>=w$&&(e.elan=null,e.roulis=0)}function S$(e){if(!e.elan)return qr;const t=by(e.elan);return Math.hypot(t.x,t.y)}function Sv(e){return e.elan?e.elan.w:Tm(e.vitesse,e.vitesseTour,e.roulis)}function P$(e,t){t.pas++,e.avance=Math.max(e.avance,jC(t)),Md(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,gy(e.balle,Tm(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-wv(t,e.fin)),e.eclat<0?fk(e):e.eclat++}function fk(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+$.loin)/$.longueur)}function T$(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Dt.avant-$.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=Vi(e.allure,n)*q;Ev(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/$.vitesse/q)),Rm(e,n),e.vitesse=Vi(e.allure,e.avance)}function D$(e){if(e.sortie>=0)return;const t=Math.max(e.fin-Dt.avant,e.avance+$.profondeur);e.arret??=QC(t,Vi(e.allure,t-$.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,jC(e.arret)),Md(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(Dt.etoilesAvant/q))}const Z5=Math.ceil($.grace*$.vitesse*So.plafond*q/$.longueur)+2;function R$(e,t){for(let n=t-1;n<=t+Z5;n++)zr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+Z5+1;n++)uk(e,n)}function e4(e,t){const n=Dm(t,-1,1);if(e.age++,e.arret){P$(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ps.arret:Ps.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Vi(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,Md(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+$.profondeur+e.vitesse*Dt.etoilesAvant>=e.fin-Dt.avant&&fk(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=Dt.envol||e.avance+$.profondeur>=e.fin-Dt.avant)){e.arret=QC(e.avance+$.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*$.rotation*Q1,i=1-Math.exp(-q/$.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(gy(e.balle,r.w,q,e.age),E$(e,r)):(e.roulis+=(M$(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),gy(e.balle,Tm(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=ck(e),c=Math.floor(a),l=a-c,f=ak(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=$.peur;y++)if($c(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=$.chute&&(R$(e,c),e.chute=-1,e.grace=$.grace);return}if(e.grace>0||!$c(e,c,d))return;const m=$.tolerance;h<m&&!$c(e,c,d-1)||h>1-m&&!$c(e,c,d+1)||l<m&&!$c(e,c-1,d)||l>1-m&&!$c(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=$.eclair,e.grace=$.graceImmortel):e.chute=0)}function Pv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:j1(Ne.fils.bleue),rouge:j1(Ne.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function j1(e){return Math.round(e*se.montee/q)}const G1=j1(1)-1;function dk(e){return Math.min(G1,j1(e))}function B$(e){const t=Ne.eclats,n=[];for(let o=0;o<t.n;o++)n.push(dk(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function F$(e,t,n,o,r){const s=Ne.bandeau,i=[],a=c=>{i.push({c,t:dk(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function hk(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const $$=["tn","dl","sv"];function Tv(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function z1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-$C.garde*go}function Dv(e){return Tv(e)||z1(e)}function I$(e,t){const n=$$.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function _$(e,t=!1){const[n,o]=t?[fh.premierMin,fh.premierMax]:[fh.ecartMin,fh.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function wd(e,t,n=qe){ra("evenement");const o=I$(t,n),r=_$(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Ad="(hover: none) and (pointer: coarse)";let rg=null;function Bu(){return rg===null&&(rg=typeof matchMedia=="function"&&matchMedia(Ad).matches),rg}function xy(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(bf.max,Math.max(bf.min,n)):1}function pk(e){return Bu()?EC*xy(e,bf.largeur):1}function q$(e,t){return Bu()?EC*xy(e,bf.largeur)*xy(t,bf.hauteur):1}function O$(){return Bu()?dF:fF}function U$(e){return Bu()?1+2*e/Pi:1}const To=3,Bm=4,u=mk();function mk(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:To,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:mF,motesRejetees:[],ondes:[],braise:null,braiseTimer:lF,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:$C.a*go,gcGarde:!1,gcElan:0,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:Pv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return wd(e,null),e}function Fm(){u.birdX=u.width/3,u.birdY=u.height*.5}function N$(){const{width:e,height:t}=u;Object.assign(u,mk()),u.width=e,u.height=t,Fm(),u.currentSpeed=u.targetSpeed=2.4*pk(e)}function J(e,t,n){return e<t?t:e>n?n:e}function V1(e,t,n,o,r,s,i){const a=J(e,o,o+s),c=J(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function vy(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function Rv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ye)/2:e.x}function Bv(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function gk(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Oa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ye;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Qs(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ye,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,xn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-xn]}),s}function Cd(e,t){return Qs(e,t).map(n=>n.rect)}function yk(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const bk={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function vf(){return u.flightFrames/go}function xk(e){return u.flightFrames>=bk[e]*go}const J1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Yle=Math.max(...Object.values(bk),...J1.paliers.map(e=>e.a+J1.montee))*go;function Q$(e){let t=1;for(const n of J1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/J1.montee);t+=(n.vitesse-t)*o}return t}const Vo=e=>e*Math.PI/180,My=[[Vo(-60),0,Vo(60)],[0,Vo(120),Vo(240)],[Vo(90),Vo(180),Vo(270)],[0,Vo(75),Vo(165)],[0,Vo(100),Vo(195)]],j$=Math.PI*(3-Math.sqrt(5)),G$=7,t4=4;function W1(e){const t=u.fuseTurn++,n=My[t%My.length],o=t%G$*j$,r=xk(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%t4===t4-1}}function wy(e){return e.dirs??My[0]}function z$(e,t){const n=t-e;return Math.abs(n)<q0.seuil?t:e+n*(n<0?q0.entree:q0.sortie)}function n4(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const V$=1.4;function J$(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-V$*Math.max(-1,Math.min(1,n)),ouv:Math.min(n4(e%197),n4(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function W$(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const $m=.4;function o4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function H$(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(py-2));return yi.premier+(yi.plafond-yi.premier)*t}function r4(e,t,n){const o=H$(n),r=o>=e?yi.montee:yi.retour;return(e+(o-e)*(r<=0?1:o4(t/r)))*(1-o4((t-yi.tenue)/yi.effacement))}function Y$(){return u.mult!==u.traineeMult?(u.traineeDe=r4(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,r4(u.traineeDe,u.traineeAge,u.traineeMult)}const vk=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),X$=vk(ot),K$=vk(Qi);function Z$(e){return e<=0?ot:`rgb(${Fv(e).join(",")})`}function Fv(e){const t=Math.max(0,Math.min(1,e));return X$.map((n,o)=>Math.round(n+((K$[o]??n)-n)*t))}function Mk(e,t){return`rgba(${Fv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function wk(e,t){return e*(1+(yi.encre/$m-1)*Math.max(0,Math.min(1,t)))}function eI(e=0){return[-11,.75*e]}const tI={haut:[-3,-10],bas:[-3,10]};function Im(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function nI(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function kd(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function oI(e){e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const Ak=800,rI=1.3,sI=8,iI=46,Ck=54,kk=36;function s4(e){const t=J(e,0,1);return t*t*(3-2*t)}function sg(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function aI(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ne.dur-u.bouT-ne.ondeImplo,t=s4(e/ne.vitIn),n=s4((u.bouT-(ne.endWin-ne.vitOut))/ne.vitOut);return 1+(ne.vit-1)*t*n}function $v(e,t){u.bouChocs.push({an:e,t:0,f:J(t,0,1)}),u.bouChocs.length>sI&&u.bouChocs.shift()}function cI(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=sg(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=sg(e,i+l),h=sg(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function N0(e,t,n,o,r,s,i){u.bouParts.length>=Ak||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function Mf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);N0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;N0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;N0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function i4(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;N0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function lI(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ne.r*(1+Math.random()*.15);N0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function Lk(){return ne.dur-u.bouT}function Ek(){const e=Lk(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return J(.5+.5*t,0,1)}function Iv(){const e=Lk(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ne.penteMin+(ne.penteMax-ne.penteMin)*J(.5+.5*t,0,1)}function uI(){if(u.bouOnde>=0&&u.bouOnde<ne.ondeImplo)return;const e=Ek(),t=J((u.bouVit-1)/(ne.vit-1),0,1),n=ne.pluie*rI*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Iv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=Ak)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function fI(){const e=u.currentSpeed*u.slowMul,t=Iv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function _v(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ne.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ne.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:Ck})}}function dI(){return u.bouTroph.filter(e=>!e.lache)}function qv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=Ck}}function hI(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function pI(){const e=aI();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(lI(),uI()),fI(),hI();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<iI);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ne.ondeImplo+ne.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>kk&&(u.bouPop=-1)}function mI(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const gI=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],zl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Di(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Ov=e=>Math.max(0,Math.min(1,e)),H1=(e,t)=>(e%t+t)%t,Y1=[228,233,246],yI=[174,185,224],bI=[185,166,204],Ts=375,xI=[.05,.15],Ay={retard:30,duree:300},rc={alea:hr(Ot.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function vI(e){return Di((e-.3)/.6)}function Ld(){return rc.presence*Ot.charge}function MI(e,t){return e<0?0:e<t.monte?Di((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Yh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*MI(e.age-o.d,o));return n}function _m(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function a4(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),_m(e)}function wI(e,t){const n=Ts*.27,o=Ts*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function AI(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Ts*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=wI(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Ot.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return _m(s)}function CI(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Ts*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return _m(o)}function kI(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Ot.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return _m({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Ts*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function LI(e,t,n,o=!1){const r=rc;r.presence=vI(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<Ay.retard+Ay.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<Ot.lointains/3600*s){const d=CI(i,t,n);r.eclairs.push(a?a4(d):d)}if(!o&&r.calme>Ot.ecart&&l<Ot.eclairs/3600*s*s*1.6){const d=AI(i,t,f<Ot.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(a4(d));else{r.eclairs.push(d);const h=Math.round(Ot.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(kI(i,d,t))}}}function EI(){let e=0;for(const t of rc.traits){const n=(t-Ay.retard)/60;n>0&&(e+=.6*Di(n/.8)*(1-Di((n-1.5)/3.5)))}return Ot.pluie*(.8*rc.presence+Math.min(1,e))}function SI(){return rc.eclairs.length>0}function PI(e,t){const n=[];if(e<=0)return n;for(const o of rc.eclairs){const r=Yh(o)*Ot.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Di(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function TI(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Uv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function DI(e){return 1-Uv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const cl=3;function RI(e,t,n){const o=hr(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Ts/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Ov(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=H1(h,r),x=H1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function ig(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([RI(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Ov((l/i-.5)*2.4+.5)}}function BI(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Ts*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Di(a)*Math.min(1,.45+.75*r),l=1-Di((i-o)/120),f=Di(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function FI(e){return{corps:ig(e.graine,e.periode,260,5),detail:ig(e.graine+7,e.periode,70,4),bord:ig(e.graine+13,e.periode,340,3)}}let mh=null,c4=!1;function $I(){if(mh||c4)return mh;const e=[];for(const t of Uv){const n=Math.ceil(Ts*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/cl),r=Math.ceil(n/cl),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return c4=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=FI(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=BI(t,f,h*cl,d*cl),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return mh=e,mh}let Ic=null;function Sk(e,t){if(Ic&&Ic.W===e&&Ic.H===t)return Ic;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/cl),a.height=Math.ceil(t/cl);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Ic={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Ic)}function Pk(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function Tk(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let l4=[];function II(e,t,n){const o=zl(n),r=l4[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),Rk(i,t.width,t.height,n),l4[e]={cle:o,toile:s},s):null}let u4=null,zu=null,gh=0;const _I=.5/255;function Cy(e,t,n,o,r,s){if(!o.length)return;const i=Sk(t,n);if(i){if(u4!==o){u4=o,zu=null,gh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?bI:yI;gh=Math.min(1,gh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);zu=Pk(zu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,zl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}zu&&gh*s>=_I&&Tk(e,i.c,t,n,zu,s)}}function qI(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),Dk(e,t,n,o,r,s,i,a)}function Dk(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-H1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function Rk(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=zl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function OI(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=$I(),l=Sk(t,n);if(!c||!l)return;const f=n/Ts,d=-(1-rc.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=Pk(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const L=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)L.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=L,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Uv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=II(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let L=-H1(A,x);L<t;L+=x)e.drawImage(w,L,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,Dk(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),qI(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),Rk(C,l.b.width,l.b.height,Y1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&Tk(e,l.d,t,n,h)}function UI(e){const t=Yh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Yh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Yh(e,n=>!!n.premier)+3*t),avance:e.age<0?Ov((e.age+5)/5):1}}const Bk=[[9,.05],[4,.13],[1.5,.9]];function Fk(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of Bk)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,zl(r,0)),d.addColorStop(1,zl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let f4=new WeakMap;function d4(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=Bk[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),Fk(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function $k(e,t,n,o,r,s,i){const a=Math.min(1,Ot.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=UI(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?gI(Y1,r,.25):Y1;if(e.save(),e.translate(f.x-(s-f.defile0)*xI[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;Fk(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${zl(y)}|${b}|${g}`;let x=f4.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:d4(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:d4(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},f4.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const X1={actif:!1};function Ik(){return X1.actif&&u.lives<=1}const Vu=.17,ag=.43,Ys=.83,Q0=e=>Math.max(0,Math.min(1,e)),kt=e=>{const t=Q0(e);return t*t*(3-2*t)},h4=e=>{const t=Q0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function _k(e){const t=kt(e/Vu),n=Q0((e-Vu)/(Ys-Vu)),o=.8*kt((e-Vu)/(ag-Vu))+.2*kt((e-Ys)/((1-Ys)*.7)),r=1-kt((e-Ys)/((1-Ys)*.6)),s=Q0((e-ag)/(Ys-ag)),i=Q0((e-Ys)/(1-Ys)),c=-.3*t*(1-h4(n*3))+3*Math.PI*h4(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function Nv(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function qk(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*kt(r);e.save(),e.strokeStyle=ot,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const z=Ir,Xo=26,rn=Xo,vs=z.detache+z.elan,ll=z.hisse+z.coups*z.coup,Ji=ll+z.pose,Ok=Ji+z.formation,wr=Ok+z.tient,Uk=wr+z.retrait,kl=Uk,Ma=kl+z.fane,bi={mue:Ji,mueFin:Ok,lache:wr,retraitFin:Uk,vol:wr+z.reprise,feuille:Ma,fin:Ma+z.feuille},NI=(()=>{const e=Array.from({length:z.coups},(o,r)=>r===0?.55:r===z.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function QI(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function Nk(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*z.vaEtVient*n;return{dx:z.balance*Math.sin(r)*o,dy:z.chute*Math.pow(n,1.3),rot:z.incline*Math.cos(r)*o,a:n<.5?1:1-kt((n-.5)/.5),u:n}}const jI=e=>kt((e-Ji)/z.efface);function GI(e){return e<wr||e>=bi.vol?0:-3*Math.sin(Math.PI*(e-wr)/z.reprise)}function p4(e,t,n,o,r,s){return{t:z.detache-1,e:s/z.cadreRef,x0:e,y0:t,large0:n,xBille:J(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(rn),qy:new Float32Array(rn),qxAvant:new Float32Array(rn),qyAvant:new Float32Array(rn),nee:!1,chute:null,glisse:0}}function Qk(e,t){const n=z.queue*e,o=z.masse*z.pesanteur*e,r=o/z.raideur,s=t/2-n-z.pointe-o/z.raideurQueue-r;return{L:n,poids:o,bas0:t-z.tenue*e,haut:s}}function zI(e,t,n,o){const{poids:r,bas0:s,haut:i}=Qk(e.e,o),a=r/z.raideur,c=C=>{const L=NI[C];return{x:e.xBille+(n/3-e.xBille)*L,y:s+a+(i-s)*L}};if(t<z.hisse)return{x:e.xBille,y:s,k:z.raideur,ecrase:0,effort:0};if(t>=ll){const C=t>=kl?i+z.descend*kt((t-kl)/z.fane):i;return{x:n/3,y:C,k:z.raideur,ecrase:0,effort:0}}const l=Math.min(z.coups-1,Math.floor((t-z.hisse)/z.coup)),f=(t-z.hisse-l*z.coup)/z.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<z.coups?z.cede*e.e:0,m=d.y+p(l),g=z.creux*e.e,y=h.y-z.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=kt(f/.2),b=m+g*A,M=d.x,x=z.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-kt(C/.3);const L=kt(C);b=m+g+(y-m-g)*L,M=d.x+(h.x-d.x)*L,x=z.raideur*1.5}else b=y+(h.y+p(l+1)-y)*kt((f-.74)/.26),M=h.x,x=z.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function VI(e,t,n,o){const{L:r,poids:s}=Qk(e.e,n),i=t>=z.accroche&&t<wr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-z.freinCoeur*e.vx,f=o.k*(o.y-e.y)-z.freinCoeur*e.vy;if(i&&t<Ji){const d=e.bx-(e.x-Math.sin(e.rot)*z.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*z.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,z.raideurQueue*(p-r)+z.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/z.masse*.25)*z.freinBalance,e.bvy=(e.bvy+(-(b*g)/z.masse+z.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function JI(e,t){return e<z.arret?t*kt((e-vs)/(z.arret-vs)):e<wr?t-7:Math.max(.01,(t-7)*(1-kt((e-wr)/z.retrait)))}function WI(e,t,n,o,r,s){if(t<z.accroche||t>=wr)return null;if(t<Ji){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*kt((t-Ji)/z.formation)]}function HI(e,t,n,o,r,s){if(t<vs)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=z.queue*e.e,d=JI(t,f)/(rn-1),h=WI(e,t,n,o,r,s);for(let p=1;p<rn;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(l,p))*.985;c[p]=be(i,p),l[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=z.arret-4&&t<z.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=rn-7;g<rn;g++){const y=(g-(rn-8))/7;i[g]=be(i,g)+J((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+J((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[rn-1]=h[0],a[rn-1]=h[1];else for(let p=1;p<rn-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<rn-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===rn-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*x,a[m+1]=be(a,m+1)-y*w*x}if(!(t<wr))for(let p=1;p<rn;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function m4(e,t,n){const o=J((t-vs)/(z.arret-vs),0,1),r=n-z.tenue*e.e;return QI([e.x0,e.y0-6*z.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function jk(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===z.accroche&&(e.bx=be(e.qx,rn-1),e.by=be(e.qy,rn-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<vs){const g=kt((o-z.detache)/z.elan);e.y=e.y0-6*z.gonfle*g,e.largeur=e.large0*(1+z.gonfle*g)}else if(o<z.arret-6){const[g,y]=m4(e,o,n),[b,M]=m4(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=J(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+z.gonfle);e.largeur=x+(z.largeur-x)*kt((o-vs)/(z.arret-vs))}else if(o<Ma){const g=zI(e,o,t,n);r=g.ecrase,s=g.effort,VI(e,o,n,g),e.largeur=z.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=Nk(o-Ma,z.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=z.masse*z.pesanteur*e.e,c=o>=z.accroche&&o<wr,l=c?J((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=kt((o-kl)/z.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=kl&&o<Ma&&(e.largeur=z.largeur*(1-.12*f));const d=J((o-z.hisse)/(ll-z.hisse),0,1)*z.coute;if(o<kl?e.terni=d:o<Ma?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=z.arret-6&&o<Ma){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(J(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+z.penche*f;const h=o>=ll?kt((o-ll)/(Ji-ll)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/z.largeur;HI(e,o,t,n,e.x-Math.sin(e.rot)*z.pointe*e.sy*p,e.y+Math.cos(e.rot)*z.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=vs&&e.y>=z.largeur*.75&&(e.relais=o)}function YI(e,t,n){return e.t<Ji?[e.vuX,e.vuY]:[t/3,n/2+GI(e.t)]}const wt=Ir;function ky(e,t,n){return Math.max(t,Math.min(n,e))}function Ly(e){const t=ky(e,0,1);return t*t*(3-2*t)}function g4(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const XI=wt.dessous-wt.detache-wt.elan;function cg(e,t,n,o){const r=ky((e-wt.elan)/XI,0,1),s=r*r,i=[0,-6*wt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=g4(i,a,c,l,s),[h,p]=g4(i,a,c,l,Math.max(0,s-.03)),m=ky(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+wt.gonfle+(o-1-wt.gonfle)*Ly(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function KI(e,t,n,o){if(e<wt.elan){const m=Ly(e/wt.elan),g=1+wt.gonfle*m;return{dx:0,dy:-6*wt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=wt.flanche-wt.detache;if(e<r)return cg(e,t,n,o);const s=cg(r,t,n,o),i=cg(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=wt.tombeDernier-wt.detache,l=Math.min(e,c)-r,f=Ly(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+wt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=Nk(e-c,wt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function ZI(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/wt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function e_(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=p4(u.width-30,-20,wt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+wt.sous-c,bas:i.bottom,porte:wt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=p4(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Zc=null;function t_(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function Gk(e){return e.dernier?KI(e.age,e.cx,e.cy,e.porte):ZI(e)}function zk(){const e=u.sauveur,t=e?Gk(e):null;if(!e||!t){Zc?.remove(),Zc=null;return}Zc??=t_(),Zc.style.height=`${e.bas}px`;const n=Zc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function n_(){const e=u.sauveur;e&&(e.age++,Gk(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||jk(t,u.width,u.height),t.t>bi.feuille&&(t.glisse+=I1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=bi.fin&&(u.porteur=null)),(Zc||u.sauveur)&&zk()}function o_(){u.sauveur=null,u.porteur=null,zk()}const wf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],y4=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function r_(e){let t=y4[0]?.parts??{};for(const n of y4)e>=n.a&&(t=n.parts);return t}function s_(e,t){const n=wf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of wf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function b4(e,t){const n=wf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of wf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const lg=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",x4=e=>e==="porte"||e==="serie";function qm(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function Vk(e){return Math.max(0,e-It)/2}function i_(e,t){return Math.max(0,e)*Pi*yv.allure+Vk(t)}function a_(e,t){return Math.max(0,e-Vk(t))/(Pi*yv.allure)}function c_(e){return e==="haut"?"bas":"haut"}function Ey(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function l_(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<rt.apres||n)return!1;u.dernierFendu=!0;const o=qe()<.5?"haut":"bas",r=t===1?fo(rt.distMin,rt.distMax):fo(rt.foncerMin,rt.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function u_(e,t){if(e.x-t.dist<=u.birdX+It+rt.gardeFonce)return!1;const n=e.x-t.dist-rt.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ye;if(o.x<e.x&&o.x+r>n)return!1}return!0}function f_(e,t){const n=e.x+(e.w??ye),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-rt.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=a_(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*It-c*qm())}return r}function v4(e,t){return t.sens===-1&&!u_(e,t)&&(t.sens=1,t.dist=fo(rt.distMin,rt.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,f_(e,t)),t.dist>=rt.reculMin)}function d_(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Ey(t.t/rt.recul))*t.dist}function M4(e){return e.x>u.birdX+It+rt.garde}function w4(){return!u.injecting&&u.tnPhase==="none"}function h_(e,t){const n=e.w??ye,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<rt.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:rt.eclatVie})}}function p_(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ye,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=c_(t.cote),t.etat="fini",h_(e,t.cote)}function m_(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ye,r=n.sens===-1?rt.declicFonce:rt.declic;if(t.x+o/2>u.width*r)continue;w4()&&M4(t)&&v4(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<rt.presage)continue;w4()&&M4(t)&&v4(t,n)?p_(t,n,e):n.etat="fini"}else{const o=Ey(n.t/rt.recul);n.t=Math.min(rt.recul,n.t+u.slowMul),t.x+=(Ey(n.t/rt.recul)-o)*n.dist*(n.sens??1),n.t>=rt.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const Sy=["dot","square","diamond","bar"];function Jk(e,t){const n=Sy[qe()*Sy.length|0];if(n==="bar"){const o=fo(22,50),r=fo(8,16);return qe()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function g_(e=!1){const t=8+Math.min(8,u.progress*.015)+qe()*12,n=22,o=Jk(n+qe()*(u.height-2*n),t);x_(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function y_(e,t){const{width:n,height:o}=u,r=qm();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ye)<=u.birdX-It)continue;const y=d_(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+It))/r,c=s?Math.max(0,i+(s.w??ye)-(u.birdX-It))/r:0,l=a-Math.max(yv.reaction,c),f=s?s.cy??o/2:u.birdY,d=i_(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=J(f,t,o-t);return[m,m]}function Py(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function Wk(e){return!e.dead&&!e.bouncy&&Sy.includes(e.t)}function b_(e,t,n){const o=hy.garde;return n>e.x-o&&t<e.x+(e.w??ye)+o}function x_(e,t){const[n,o,r,s]=Oa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!b_(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-It,g+y/2+i+It])}const c=vf()<my.jusqua?v_():[];if(!a.length&&!c.length)return;const l=u.height,f=my.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=Py(d,t,l-t,[...a,...h])??Py(d,t,l-t,a);p!==null&&(e.y=p)}function v_(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<my.voisins;t--){const n=u.obs[t];!n||!Wk(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Ty(e,t){const[n,o]=y_(e,t),r=qe(),s=u.width,i=u.obs.filter(l=>{if(!Wk(l))return!1;const[f,,d]=Oa(l);return d>s-hy.garde&&f<s+ye+hy.garde}),a=i.map(l=>{const[,f,,d]=Oa(l);return[f-e-It,d+e+It]}),c=Py(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Oa(l);if(d<=c-e-It||f>=c+e+It)continue;const h=c-e-It-d,p=c+e+It-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function M_(e=null){const t=J(u.currentGap+(qe()-.5)*20,60,180),o=Ty(t/2,t/2+8),r={t:"couloir",x:u.width,w:ye,cy:o,gap:t},s=l_(r,e);return u.obs.push(r),s}function w_(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=fo(50,100),m=h/2+20,g=f===null?Ty(h/2,m+o):J(f+(qe()<.5?-1:1)*fo(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ye,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=CF,u.serieCD=kF;return}let r=130-Math.min(70,u.progress*.05)-qe()*55;r=J(r,40,130);const i=r/2+20,a=Ty(r/2,i+o);u.obs.push({t:"gate",x:t,w:ye,cy:a,gap:r,half:i,scored:!1,flash:0})}const Hk=2;function Yk(){const e=J(Xk(40),50,110),t=Math.max(40,e-60);return fo(t,e)}function Xk(e){return(u.width-(u.birdX+e))/qm()-Hk}function A4(e,t){return Math.max(1,Math.min(fo(45,90),Kk(e,t)))}function Kk(e,t){const n=qm()+Math.max(0,-t);return(e-(u.birdX+40))/n-Hk}function Zk(e){const t=Math.max(1,Kk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function eL(e,t){const n=e+qe()*(u.height-2*e);return t?t.hauteur(n,e):n}function Xh(e="simple",t){const{dirs:o}=W1("bomb");u.obs.push({t:"bomb",x:u.width,y:eL(22,t),life:0,fuse:t?t.meche():Yk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Kh(e="simple",t){const{dirs:o}=W1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:eL(30,t),life:0,fuse:t?t.meche():Yk(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function C4(e=!1){u.obs.push({t:"heart",x:u.width,y:22+qe()*(u.height-44),s:e?Q5*yn.taille:Q5,...e?{rare:!0,battu:0}:{}})}function A_(){const e=ye+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const ug=.02,C_=.03*yn.part;function k_(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=vf()+LF),vf()<u.coeurApres}function L_(){ra("decor");const e=qe(),t=k_();if(e<ug)return u.lives<To&&!t?C4():u.lives===To&&e<C_&&xk("coeurRare")?C4(!0):E4(L4(e/ug));E4(L4(tL(e,ug,1)))}function tL(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const k4=3;function L4(e){const t=r_(vf()),n=b4(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return lg(n)&&u.mursDus.length<k4&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=x4(n)&&!r(n)?n:null,l}const s=l=>lg(l)&&u.couloirCD>0||x4(l)&&u.porteCD>0||r(l);if(!s(n))return n;lg(n)?u.mursDus.length<k4&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of wf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=s_(n,t);return b4(tL(e,a,c),i)}function E4(e){switch(e){case"flottant":case"retour":return g_(e==="retour");case"porte":case"serie":return w_(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=M_(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Xh("simple");case"gigogne":return Xh("gigogne");case"muette":return Xh("muette");case"carree":return Kh("simple");case"carreeGigogne":return Kh("gigogne");case"carreeMuette":return Kh("muette")}}function E_(e){const{tn:t}=u;if(!t)return;ra("afflux");const n=26,o=n+qe()*(u.height-2*n),r=Jk(o,e*fo(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(qe()<.5?-1:1)*fo(.42,.84),c=Math.atan2(i,s)+a,l=fo(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function Dy(e){return e.trem!==void 0}function Qv(e,t=ns){const n=Dy(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function nL(e,t=ns){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Zh(e,t=Gi,n=ns){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(ot.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function oL(e,t=ns,n=Gi){for(const o of Qv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const S_=Math.max(ns.terniT,Gr.terniT);function P_(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<S_&&t.terni++}const T_=[1,1.5,2];let Om=1;function Xle(){return Om}function Kle(e){T_.includes(e)&&(Om=e)}function rL(e){return e*Om}function D_(e){return e/Math.sqrt(Om)}let sL=ze.echos;function R_(){return sL}function Zle(e){sL=e}let iL=!1;function B_(){return iL}function eue(e){iL=e}const F_={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Ry={...F_};function aL(){return Ry}function tue(e){Ry={...Ry,...e}}const cL=4,Ll=512,Co=96,lL=1.5,S4=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],$_=7,I_=9.4,uL=.9,fL=1.6,P4=Math.PI*2,Um=DF;function __(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function q_(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const O_=1+Um.irregulier*(uL+fL),T4=new Map;function U_(e){let t=T4.get(e);if(t)return t;t=new Float32Array(Ll*Co);const n=S4.map(([s,i],a)=>({m:s,a:i,p:Q(7,e,a,0)*P4,w:(Q(7,e,a,1)-.5)*I_})),o=S4.reduce((s,[,i])=>s+i,0),r=Array.from({length:$_},(s,i)=>({th:Q(7,e,10+i,0)*P4,l:.12+Q(7,e,10+i,1)*.25,u0:Q(7,e,10+i,2),ul:.25+Q(7,e,10+i,3)*.4}));for(let s=0;s<Ll;s++){const i=q_(s/Ll*4);for(let a=0;a<Co;a++){const c=a/(Co-1)*lL;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*Co+a]=1+Um.irregulier*(uL*l/o+fL*f)}}return T4.set(e,t),t}function N_(e,t,n,o){const r=U_(e),s=__(t,n)/4*Ll,i=Math.min(Co-1.001,Math.max(0,o/lL*(Co-1))),a=Math.floor(s)%Ll,c=(a+1)%Ll,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*Co+l]+(r[c*Co+l]-r[a*Co+l])*f,p=r[a*Co+l+1]+(r[c*Co+l+1]-r[a*Co+l+1])*f;return h+(p-h)*d}function Q_(e,t,n,o){return Math.min(1,dL(e,t,n,o))**(1/Um.lent)}function dL(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(N_(o,e,t,r/n)*n)}function j_(e,t){return Math.min(1,Math.max(0,e)/(O_*t))**(1/Um.lent)}const G_=32,Af=4,Se=Math.round(ze.de/q),z_=Math.round(ze.fin/q)-Se,xi=(()=>{const e=ze.accelere,t=Math.max(q,e.fin-Se*q),n=z_*q,o=Math.LN2/e.doublement,r=c=>ze.elan.part*-Math.expm1(-c/ze.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function jv(e){const t=Math.min(1,Math.max(0,e));let n=0,o=xi.length-1;for(;o-n>1;){const i=n+o>>1;xi[i]<=t?n=i:o=i}const r=xi[n],s=xi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function V_(e){const t=e-Se;if(t<=0)return 0;const n=xi.length-1;if(t>=n)return 1;const o=Math.floor(t);return xi[o]+(xi[o+1]-xi[o])*(t-o)}function hL(e){return Se+Math.round(jv(e))}function J_(e){return Se+jv(e)}function W_(e){return Se+Math.floor(jv(e)-1e-6)}function qo(){return hL(1)}const pL=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function mL(e){return ze.pas*e/375}function gL(e,t,n,o,r){const s=e>0&&e<n?(Q(Af,e,t,0)-.5)*ze.bouge*r:0,i=t>0&&t<o?(Q(Af,e,t,1)-.5)*ze.bouge*r:0;return[e*r+s,t*r+i]}function H_(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Ju=new Map;function Gv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Ju.get(o);if(r!==void 0)return r;let s=H_(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,dL(l-n.x,f-n.y,s,cL))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Ju.size>=4&&Ju.delete(Ju.keys().next().value),Ju.set(o,s),s}function D4(e,t,n){const o=Math.min(1,e/ze.elan.part),r=ze.proche*e+(1-ze.proche)*o*Q(Af,t,n,2);return hL(r)}function zv(e){return Lt.point.coeur*e/se.ecranRef}function R4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return Q_(g*M,y*M,i,cL)}function*yL(e,t,n,o,r,s,i=1/0){const a=e.ny,c=ze.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=R4(e,t,l,f,c,n,o,r);if(d>=ze.morceaux){const h=D4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,D4(R4(e,t,h,p,1,n,o,r),h,p),1)}}}function Y_(e){for(;;){const t=e.next();if(t.done)return t.value}}const Wu=new Map,X_=4;function K_(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Wu.get(o);if(r)return r;const s=mL(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Gv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=gL(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);Y_(yL({ny:a,sx:l,sy:f},i,n,c,zv(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Wu.size>=X_&&Wu.delete(Wu.keys().next().value),Wu.set(o,h),h}function Z_(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function bL(e,t,n,o,r,s=!1){const i=K_(n,o,r),a=Z_(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*xL(e,t,n,o,r,s=2e3){const i=mL(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=gL(k,P,a,c,i);f[k*(c+1)+P]=S,d[k*(c+1)+P]=T}}const p=Se,m=qo()-p,g=Gv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*yL({ny:c,sx:f,sy:d},a,n,g,zv(t),(k,P,S,T)=>{y[k*c+P]=S,b[k*c+P]=T},Math.max(1,Math.floor(s/(ze.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),S=k-P*c,T=P*(c+1)+S,I=(P+1)*(c+1)+S,B=(f[T]+f[I]+f[I+1]+f[T+1])/4,_=(d[T]+d[I]+d[I+1]+d[T+1])/4,F=y[k];if(b[k]){const R=o.rs>0&&Math.hypot(B-o.sx,_-o.sy)<o.rs,U=o.rl>0&&Math.hypot(B-o.mx,_-o.my)<o.rl,O=b[k]===1?x*ze.envolFin:x;M[k]=R||U||Q(Af,P,S,3)<O?1:0}S===c-1&&Math.abs(B-e/2)<G_+i&&(A=Math.max(A,F))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),L=new Uint32Array(l);for(let k=0;k<l;k++)L[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:L,debut:w,basFini:A}}function Vv(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function eq(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function vL(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Se+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function tq(e,t){const n=Math.floor(t/e.ny);return Math.floor(Q(Af,n,t-n*e.ny,4)*4294967296)}function nq(e){if(e<Se)return 0;const t=Math.max(ze.lisere.min/q,ze.lisere.part*(qo()-Se));return pL((e-Se)/t)}function ML(e){return e<Se?0:pL((e-Se)/(ze.zephyr/q))}function oq(e,t){return t>=e.basFini}function rq(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;Vv(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const El=(e,t,n)=>Math.max(t,Math.min(n,e)),Hu=(e,t,n)=>e+(t-e)*n,K1=e=>{const t=El(e,0,1);return t*t*(3-2*t)},os=Math.round(se.montee/q),wL=Math.round((se.montee+se.effondrement)/q);function sq(e){const t=1-se.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(se.accel*o)-1)/(Math.exp(se.accel)-1)}const B4=(()=>{const t=1-(1-(1-se.douceur))/2;return se.accel/(Math.expm1(se.accel)*t)})(),iq=Math.round(ze.de/q)*q/se.montee,AL=1.3;function CL(e,t){const o=AL*(1-t)/((1-iq)*se.montee)*sc/Math.max(1e-6,e);return El((o-B4)/(1-B4),0,1)}function kL(e,t){return t*e+(1-t)*sq(e)}function aq(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;kL(s,t)<e?n=s:o=s}return(n+o)/2}const sc=se.effondrement+se.entree;function cq(){const e=se.seuil,t=se.ecranRef,n=Ed({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/se.rMontee),r=Math.log(e.r*n/se.rMontee)/o,s=se.montee+sc,i=CL(o,Lt.point.coeur/se.rMontee),a=Math.min(se.montee+aq(r,i)*sc,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Ft=cq(),Fn=Math.round((se.montee+sc)/q)+Ft.ajout;function Pt(e){const t=e*q;if(t<=Ft.a)return e;const n=t-Ft.a;if(n>=Ft.horloge)return e-Ft.ajout;const o=Ft.duree/Ft.horloge,r=Math.PI*n/Ft.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Ft.a+Ft.duree*i/Math.PI)/q}const _c={milieu:Ft.milieu,b:Ft.a+Ft.duree};function lq(e){const t=Pt(e)*q-Ft.a;return t>0&&t<Ft.duree?Math.sin(Math.PI*t/Ft.duree)**2:0}const Ac=Math.round((Ft.a+Ft.horloge/2)/q);function LL(e){const t=Pt(e)*q;return 1-K1((t-(Ft.milieu-se.seuil.eteint))/se.seuil.eteint)}const By=Math.round(ze.de/q);function Jv(e){return K1((Pt(e)*q-se.montee)/sc)}function uq(e){const t=Pt(e)*q;if(t<se.montee)return{phase:"montee",part:Math.max(0,t/se.montee)};const n=t-se.montee;if(n<se.effondrement)return{phase:"effondrement",part:n/se.effondrement};const o=n-se.effondrement;return o<se.entree?{phase:"entree",part:o/se.entree}:{phase:"tube",part:0}}function jo(e){const t=Pt(e)*q;return{montee:El(t/se.montee,0,1),effondrement:El((t-se.montee)/se.effondrement,0,1),entree:El((t-se.montee-se.effondrement)/se.entree,0,1)}}function Ed(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function fq(e,t,n){const o=jo(e).montee,r=t.h/se.ecranRef,s=se.rMontee*r,i=Ed(t,n),a=jo(By).montee;let c=e>=By?Hu(Lt.point.coeur*r,s,((o-a)/(1-a))**AL):0;const l=El((Pt(e)*q-se.montee)/sc,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*kL(l,CL(g,Lt.point.coeur/se.rMontee)))}const f=K1(V_(e))**2,d=Hu(t.x+t.w*se.x,t.x+t.w/2,f),h=Hu(t.y+t.h*se.y,t.y+t.h/2,f),p=qo()*q,m=K1((Pt(e)*q-p)/Math.max(q,se.montee+sc-p));return{x:Hu(d,n.x,m),y:Hu(h,n.y,m),r:c}}const Fy=Ne.cadre,dq=(e,t,n)=>Math.max(t,Math.min(n,e)),yh=(e,t,n)=>e+(t-e)*n,Sl=Se,EL=Fn-Math.round(Fy.avance/q),SL=Fn-1,hq=1.5;function pq(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=dq(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:yh(d,p,y/g),y0:yh(h,m,y/g),x1:yh(d,p,(y+1)/g),y1:yh(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function mq(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function gq(e,t,n,o){return e.map((r,s)=>{const i=mq(r);return{...r,tb:Math.min(SL,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Q(5,s,0,1)<Math.min(1,Fy.envol*rL(Fy.densite))}})}function yq(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(SL,Math.max(i.tb,n))}})}function bq(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Cc=(e,t,n)=>Math.max(t,Math.min(n,e)),Ds=e=>{const t=Cc(e,0,1);return t*t*(3-2*t)};function xq(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const vq=xq(.2,.7,.3,1),Z1=me.attente,Cf=Z1+me.recul,zn=Cf+me.monde,Ua=zn+me.ricochets.sortie,$y=Ua+me.ricochets.duree,Iy=$y+me.mue,PL=Ua+me.passage.tient+me.fermeture,TL=Math.max(PL,Iy+.25,me.duree),e1=1-me.dernierNoir,Mq=Cf+me.monde*e1*Math.min(1,(1-me.naissances)/(1-me.noirRestant)),Xe={monde:[Cf,zn],naissances:Mq,sortie:[zn,Ua],poc:zn+me.passage.poc*me.ricochets.sortie,fermeture:[Ua,PL],ricochets:[Ua,$y],mue:[$y,Iy],main:Iy,mainReduit:zn,fin:TL},wq=Math.round(TL*60),_y=qo(),fg=[[1,1],[.936,.9],[.851,.8],[.768,.7],[.655,.6],[.458,.5],[.234,.4],[.083,.3],[.014,.2],[.001,.1],[0,0]];function F4(e){const t=Cc(e,0,1);for(let n=1;n<fg.length;n++){const[o,r]=fg[n-1],[s,i]=fg[n];if(t>=s)return i+(r-i)*(t-s)/Math.max(1e-9,o-s)}return 0}function Aq(e){const t=F4(me.noirRestant);return e<e1?F4(1-e/e1*(1-me.noirRestant)):t*(1-Cc((e-e1)/me.dernierNoir,0,1))}const DL=e=>J_(Aq(e/me.monde)),$4=.15,Cq=Cc((_y-DL($4))/$4*(me.recul/Math.max(1e-9,Fn-_y)),0,3);function kq(e){const t=Cc(e,0,1);return t*t*(3-2*t)+Cq*(t*t*t-t*t)}function kc(e){return e<=Z1?Fn:e<Cf?Fn+(_y-Fn)*kq((e-Z1)/me.recul):e<zn?DL(e-Cf):Se}function Lq(e){if(!(e>Se))return zn;if(e>Fn)return 0;let t=0,n=zn;for(let o=0;o<40;o++){const r=(t+n)/2;kc(r)<e?n=r:t=r}return n}const co=me.passage,dg=co.boule;function Eq(e,t){let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;const o=e[n],r=e[n+1];return o[1]+(r[1]-o[1])*Ds((t-o[0])/(r[0]-o[0]))}const Nm=e=>(e-zn)/me.ricochets.sortie;function Wv(e,t,n=0){const o=co.tremble;return t<o.de||t>=co.poc?0:o.ampleur*Math.sin(2*Math.PI*o.frequence*(e-zn)+n)}function Sq(e,t){if(t<0)return 0;const{amorti:n,frequence:o}=co.ressort;return e*(1-Math.exp(-t/n)*Math.cos(2*Math.PI*o*t))}function qy(e){const t=Nm(e);let n=co.repos;for(const[r,s]of co.acoups)n+=Sq(s,(t-r)*me.ricochets.sortie);const o=(t-co.poc)*me.ricochets.sortie;if(o>0){const r=co.vibre;n+=r.ampleur*Math.exp(-o/r.amorti)*Math.sin(2*Math.PI*r.frequence*o)}return n*(1+Wv(e,t,1.7))}function Pq(e){const[t,n]=Xe.sortie;if(e<t||e>=n)return null;const o=Nm(e),r=dg[dg.length-1][1];if(o>=co.poc){const s=(o-co.poc)/(1-co.poc);return{boule:r+(1-r)*s,trou:qy(e),poc:s}}return{boule:Eq(dg,o)*(1+Wv(e,o)),trou:qy(e),poc:-1}}function RL(e,t,n){if(e<zn)return t;const o=qy(e)*n;if(e<Ua){const r=Ds(Nm(e)/co.arrive);return t+(o-t)*r}return Math.max(0,o*(1-Ds((e-Ua-co.tient)/me.fermeture)))}const Hv=e=>e*me.ricochets.petite;function Yv(e){return e>=zn}function Tq(e){return 1-Jv(kc(e))}function Dq(e){const t=jo(kc(e));return t.entree>0?0:1-t.effondrement}function BL(e){return 1-Ds((e-Z1)/1)}function Rq(e){return e>=Xe.naissances}function Bq(e){return e<Xe.naissances?0:1-Ds((e-zn)/me.lisere)}function Fq(e){return Ds((e-zn)/me.parait)}const $q=Lt.onde.queue,fi=(()=>{const e=me.ricochets.hauteurs,t=e.map(a=>Math.sqrt(a)),n=e.map(a=>a**me.ricochets.longueur),o=t.reduce((a,c)=>a+c,0),r=n.reduce((a,c)=>a+c,0);let s=0,i=0;return e.map((a,c)=>{const l={hauteur:a,de:s,en:t[c]/o,chemin:[i,n[c]/r]};return s+=l.en,i+=l.chemin[1],l})})();function FL(e,t,n,o){const r=fi[0],s=n.y-t.y;return{x:t.x+(n.x-t.x)*r.chemin[1]*e,y:t.y+s*e-(r.hauteur*o+Math.max(0,s)/2)*4*e*(1-e)}}function Qm(e,t,n,o,r){const s=FL(.001,e,n,o),i=Math.hypot(s.x-e.x,s.y-e.y)||1,a=(s.x-e.x)/i,c=(s.y-e.y)/i,l=t+r*me.ricochets.petite;return{x:e.x+a*l,y:e.y+c*l,dx:a,dy:c}}function Iq(e,t,n,o,r,s){const i=Pq(e);if(!i)return null;const a=Qm(t,n,o,r,s),c=Hv(s),l=Math.hypot(a.x-t.x,a.y-t.y),f=i.poc<0?0:l*(.6*i.poc+.4*(1-(1-i.poc)**2)),d=Nm(e),h=Wv(e,d,.6)*c;return{x:t.x+a.dx*f+h,y:t.y+a.dy*f,taille:i.boule*c/s,choc:0,tour:0}}function $L(){const[e,t]=Xe.ricochets;return fi.map(n=>({t:e+(n.de+n.en)*(t-e),part:n.chemin[0]+n.chemin[1],force:n.hauteur/fi[0].hauteur}))}function _q(e,t,n){const o=me.vague;if(!(e>=0)||e>=o.fin||t<o.seuil)return null;const r=o.longueur*n,s=e/o.fin,i=Math.min(1,e/.06);return{R:(o.portee*n+$q*r)*s,creux:o.creux*n*t*i*(1-s),longueur:r}}function Oy(e,t,n,o,r){const[s,i]=Xe.ricochets;if(e<s||e>=i)return null;const a=(e-s)/(i-s);let c=fi.length-1;for(;c>0&&a<fi[c].de;)c--;const l=fi[c],f=Cc((a-l.de)/l.en,0,1),d=l.chemin[0]+l.chemin[1]*f,h=t.x+(n.x-t.x)*d,p=c===0?FL(f,t,n,o).y:n.y-l.hauteur*o*4*f*(1-f),m=e-s-l.de*(i-s),y=(c>0?fi[c-1].hauteur/fi[0].hauteur:0)*Math.max(0,1-m/me.ricochets.chocDuree),b=me.ricochets.petite,M=b+(1-b)*Ds((e-s)/me.ricochets.nait),x=Math.hypot(n.x-t.x,n.y-t.y)*d;return{x:h,y:p,taille:M,choc:y,tour:Math.sign(n.x-t.x)*x/r}}function qq(e){return 1-Cc((e-Xe.mue[0])/me.mue,0,1)}function I4(e,t,n=!1){return n?e>=Xe.mainReduit?1:0:vq((e-t)/me.piece)}function Oq(e,t=!1){return t?e>=Xe.mainReduit:Yv(e)}function js(e=u){return e.gcPhase!=="none"}function Ta(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function Uq(e=u){return e.gcPhase==="montee"&&e.gcT>=By||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Xr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Yn(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function ep(e=u,t=Z()){return e.gcPhase==="retour"&&Yn(e)>=(t?Xe.mainReduit:Xe.main)}function Nq(e=u){return e.gcPhase==="retour"&&Rq(Yn(e))}const hg=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function kf(e){const t=jo(e),n=Ue.zephyr,o=Math.max(hg((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,hg(t.effondrement/n.peurEn));return o+(n.peurTube-o)*hg((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function Qq(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return Dq(Yn(e));case"effondrement":return 1-jo(e.gcT).effondrement;default:return 0}}function Rs(e=u){return e.gcPhase==="retour"?Tq(Yn(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-Jv(e.gcT)}function jq(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Sl+Ne.relais;case"retour":return!Oq(Yn(e),t);default:return!0}}function Vl(e,t=u){return Ta(t)||js(t)&&t.gcPremier.coupe[e]}function Gq(e,t=u){const n=t.gcPremier.depart[e];if(!js(t)||n<0)return null;const o=(t.gcT-n)*q/Ne.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function Jl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ye.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function jm(){return Math.min(u.width,u.height)}function cn(){return jm()*vn.coeur/bv}function zq(){return jm()*.174}function Xv(){return jm()*vn.portee/bv}function _4(){return jm()*vn.rupture/bv}function Vq(){return u.currentSpeed*(vn.vit/2.4)}function Wl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=J((e-t.x)/zq(),0,1);return n+(1-n)*o}function Bs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function Jq(e,t,n){gk(e,t,n)}function IL(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Uy(e,t){const n=e.w??ye,o=Cd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(IL(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Fs(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function q4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ye)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Wl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Fs(x)}function Wq(e,t){const n=e.x+(e.w??ye)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(q4(e,n,(i+a)/2,e.w??ye,a-i,1)),l-c>3&&t.push(q4(e,n,(c+l)/2,e.w??ye,l-c,-1))}function Gm(){const{braise:e}=u;e&&(Gr.tremble>0?e.trem=0:_L())}function _L(){const{braise:e}=u;if(!e)return;const t=Gr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Fs({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Fs({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}oL(e,t,Qi),u.braise=null}function Hq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Fs({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Lc(){const{relic:e}=u;e&&(ns.tremble>0?e.trem=0:qL())}function qL(){const{relic:e}=u;if(!e)return;const t=ns,n=e.s*.6-Em/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Fs({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Fs({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}oL(e),u.relic=null}function Yq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Dv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,Lc(),Gm())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/Wh),s=e+cn()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=vn.fond*r*u.slowMul;u.birdX=Math.min(e-Be,u.birdX+a/l*f),u.birdY=J(u.birdY+c/l*f,xn+Be,t-xn-Be);const d=Math.min(1,u.tnWarn/Wh);u.tnScroll=1-(1-N5)*(1-(1-d)*(1-d)),u.tnWarn>=Wh&&(u.tn={x:e+cn()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=Vq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=J(o,-.5,vn.chase)*u.slowMul,n.y=J(n.y,cn(),t-cn()),n.ring+=.05*u.slowMul,n.x<-cn()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/aF)),u.tnScroll=1-(1-N5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",wd(u,"tn"))}function Xq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Xv()),c=Math.max(0,vn.force-vn.fond),l=(vn.fond+c*Math.pow(a,vn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=J(u.birdX,Be,n-Be),u.birdY=J(u.birdY,xn+Be,o-xn-Be),i<cn()?u.invulnTimer>0||X1.actif?(u.birdX=J(u.birdX-r/i*(cn()+6),Be,n-Be),u.birdY=J(u.birdY-s/i*(cn()+6),xn+Be,o-xn-Be),!1):(e(),!0):!1}function O4(e,t,n){gk(e,t,n)}function Kq(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Xr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Oa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Xr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of Cd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(O4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Zk(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(O4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Oa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function Zq(){const{tn:e}=u;if(!e)return;const t=Xv()*1.1,n=cn(),o=[];for(const r of u.obs){if(r.dead||Bs(r))continue;const s=e.x-Rv(r),i=e.y-Bv(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){U4(r)&&(Uy(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*vn.frag*.06*u.slowMul,(a<_4()||r.fat>=1||U4(r))&&(Uy(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){Hq(r,o),r.dead=!0;continue}}}else Jq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<_4()){Wq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function U4(e){const t=e.w??ye;return e.x+t>u.width||e.x<u.birdX+U5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=U5.pas)}function eO(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(E_(cn()),u.tnAffluxT=iF):u.tnAffluxT=0}const bh=()=>{},Ec={onDeath:bh,onLaunch:bh,onRelicCaptured:bh,onStake:bh};function OL(e){Object.assign(Ec,e)}const UL={relics:!1};function j0(e){return`Niveau ${e}`}const NL=[1,1.5,2,2.5,3];function Lf(e){return NL[e-1]??1}function Hl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const tO=120,QL=tO+350,nO=600,oO=1e3,rO=QL+nO+oO,xh=new WeakMap;function sO(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function iO(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&xh.set(e,(xh.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=j0(t),o.append(r),o.setAttribute("aria-label",n?`${j0(t)} réussi`:j0(t)),!(e instanceof HTMLElement))return;const s=e,i=xh.get(s)??0,a=()=>xh.get(s)===i&&s.isConnected;sO(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},QL)})}function aO(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Gs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Sc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&iO(o,K.active?K.level:null,t)}let Ny=-1,tp=-1,Ef=-1,Qy=null,jy=null,ul=To;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let Do=null;const ic=()=>D("taw")?.querySelector(".g-head h2")??null;function Vr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function cO(){Ny=-1,tp=-1,Ef=-1,Qy=null,jy=null,ul=To,Zv()}function zm(){const e=Math.floor(u.score);e!==Ny&&(Ny=e,Vr("tawScore",e));const t=Math.floor(u.souffle);t!==tp&&(tp=t,Vr("tawSouffle",t));const n=u.avale.rougit>0;n!==Qy&&(Qy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=u.gcElan>0&&!u.injecting;o!==jy&&(jy=o,D("tawSouffle")?.classList.toggle("dore",o));const r=Math.max(0,u.lives);r!==Ef&&(Ef=r,Wi())}function Wi(){const e=Math.max(0,u.lives);e>To&&(ul=Bm),Gs("tawLives",e,ul,ul-To),Kv(),ul>To&&e<=To&&dO()}function Kv(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function jL(){const e=ic();if(!e)return[];if(Do===null){Do=e.textContent??"",e.setAttribute("aria-label",Do),ae(e);for(const t of Do){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Gy(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),Kv();return;case"lettre":{Ee.lettres.add(e.rang),jL()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&Vr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,ic()?.classList.add("parti");return}}function GL(){return[...Do??ic()?.textContent??""].length}function lO(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function uO(){return Ee.coeurs}function Sd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Pd(e){if(e.sorte==="lettre"){const t=ic();if(!t||e.rang<0)return null;if(Do!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function fO(e,t=!0){if(!Ee.coeurs.delete(e)||(Ef=Math.max(0,u.lives),Wi(),!t))return;const n=Sd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function N4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function zL(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function Zv(){if(!zL())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&Kv(),Do!==null){const n=ic();n&&(n.textContent=Do,n.removeAttribute("aria-label")),Do=null}for(const n of t){const o=D(n);o&&Vr(n,o.textContent??"")}for(const n of Ee.cases)N4(D(n));Ee.cases.clear(),Ee.nom&&N4(ic()),Ee.nom=!1}const pg=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let mg=!1;function VL(e){if(e===null){if(!mg)return;mg=!1;for(const s of pg)D(s)?.style.removeProperty("opacity");const r=ic();r&&Do!==null&&!zL()&&(r.textContent=Do,r.removeAttribute("aria-label"),Do=null);return}mg=!0;const t=jL(),n=t.length+pg.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n,r)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),pg.forEach((r,s)=>o(D(r),t.length+s))}function dO(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{ul=To,Wi()},{once:!0}))}function JL(){Ef=Math.max(0,u.lives),Wi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>To?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function m0(e){tp=e,Vr("tawSouffle",e)}function hO(){const e=D("tawSouffle");e&&(ec(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Fu(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&ec(t,"bump"))}function WL(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||Ta(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Vl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Vl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const pO=60;function mO(){const e=Ld(),t=O9(su(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:wb(t,U9),gris:wb(t,VV),nuit:t.nuit,teinte:N9(t.nuit)}}let Sf=1;function zs(){return Sf}function eM(e,t=1){const n=e.canvas;Sf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Sf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let Q4=-1;function gO(e=document.documentElement){const t=mO(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*pO),r=t.nuit>0;if(o===Q4&&r===e.classList.contains("nuit"))return;if(Q4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Sf=1;return}const s=su(N.heure,{trou:0,defi:N.etats.defi},0,Ld()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Sf=Number((t.teinte*100).toFixed(1))/100}const np=new Map;function Vm(e,t=zs()){const n=Math.min(1,RC.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=np.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,np.set(o,r)),r}function Jm(e,t=zs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function Pn(e,t=zs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=np.get(n);return o||(o=`#${Jm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,np.set(n,o)),o}function tM(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Vl("bleue")}function nM(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Vl("rouge")}function op(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function vh(e,t){return e+Math.random()*(t-e)}function yO(e){if(e<0||e>=mt.duree)return 0;if(e<mt.montee)return e/mt.montee;const t=(e-mt.montee)/(mt.duree-mt.montee);return 1-t*t*(3-2*t)}function bO(e){const t=Math.round(vh(mt.vieMin,mt.vieMax)),n=vh(mt.elanMin,mt.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:vh(-.15,.15),vie:t,vieMax:t,r:vh(mt.rMin,mt.rMax),cote:e}}function Pl(e){if(e<0)return 0;const t=Math.min(1,e/mt.course);return(1-Math.cos(Math.PI*t))/2}function j4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=mt.course&&(r=-1,o=0)):o>=0&&(o++,n=yO(o),o>=mt.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-mt.tombe)),{presence:n,t:o,pret:t,c:r}}function G4(e,t){if(!(t<0||t>=mt.emission))for(let n=0;n<mt.debit;n++)u.nueeGrains.push(bO(e))}function xO(){const e=Bu(),t=j4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(tM()||op(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=j4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(nM()||op(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,G4("bleue",u.nueeBleueT),G4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=mt.frein,s.vy=Math.max(-.35,Math.min(mt.erranceMax,s.vy+(Math.random()-.5)*mt.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const z4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],vO={bleue:z4(ji),rouge:z4(Du)};function wa(e,t=1){const[n,o,r]=Jm(vO[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const zy=nt.coudeTrait,Yu=zy*.9;function gg(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function V4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(ac(e,t+(n-t)*i/s,o));return r}function MO(e,t,n){const o=oM(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(gg(e,V4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),wa(t.cote),zy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));gg(e,V4(t,t.sBas,i,o),wa(t.cote),zy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=fl(t,i,n),l=fl(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?ac(t,t.sBas,o):[a.x,a.y],h=l?ac(t,t.sHaut,o):[f.x,f.y];let p=wa(t.cote),m=Yu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=wa(t.cote,1-.75*Math.min(1,g)),m=Yu+(.5-Yu)*Math.min(1,g)}else{const g=eE(t,i,n);g>0&&(p=wa(t.cote,1-.5*g),m=Yu+(.6-Yu)*g)}gg(e,[d,h],p,m)}}function wO(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)MO(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=wa(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=wa(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function pt(e,t){return e+Math.random()*(t-e)}const st={w:nt.ref,bord:0,r:nt.coudeR,cote:nt.coudeCote,rb:nt.coinBas,bas:nt.basLong};function AO(e){Object.assign(st,e)}function Td(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function HL(e=st){const t=Td(e);return t.total>0?t.droit/t.total:1}function CO(e=st){const t=Td(e);return t.total>0?(t.droit+t.arc)/t.total:1}function kO(e,t=st){const n=Td(t),o=n.droit+n.arc+n.cote*nt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function Na(e,t,n=st){const o=Td(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function LO(e,t){return Na(e,Pl(t)).x/st.w}function EO(e,t){return Na(e,Pl(t)).y}function Wm(e){u.filetGrains.length<nt.max&&u.filetGrains.push(e)}function SO(e,t){const n=LO(e,t),o=EO(e,t),r=e==="bleue"?1:-1;for(let s=0;s<nt.traineeDebit;s++){const i=Math.round(pt(22,46));Wm({cote:e,u:n,y:o+pt(-1,1),vx:r*pt(0,.35),vy:pt(-.25,.45),vie:i,vieMax:i,r:pt(.6,1.5)})}}function PO(e){const t=Na(e,1),n=t.x/st.w,o=e==="bleue"?1:-1;for(let r=0;r<nt.bris;r++){const s=Math.round(pt(20,40));Wm({cote:e,u:n,y:t.y,vx:o*pt(.2,1.4),vy:pt(-.8,1.4),vie:s,vieMax:s,r:pt(.8,1.8)})}}function TO(e){if(RO(e),Math.random()>nt.fumee)return;const t=Math.round(pt(50,95)),n=pt(.01,.49);Wm({cote:e,u:e==="bleue"?n:1-n,y:pt(-1,1),vx:pt(-.12,.12),vy:pt(-.22,.22),vie:t,vieMax:t,r:pt(.6,1.7)})}function DO(e,t){const n=st.bord+t;return{u:(e==="bleue"?n:st.w-n)/st.w,y:st.r+Math.random()*st.cote}}function RO(e){if(st.cote<=0||Math.random()>nt.fumeeCote)return;const t=Math.random()<.5,n=DO(e,t?-pt(1,3):pt(1,4)),o=Math.round(pt(50,95)),r=e==="bleue"?1:-1;Wm({cote:e,u:n.u,y:n.y,vx:r*(t?-pt(.02,.1):pt(.05,.3)),vy:pt(-.15,.15),vie:o,vieMax:o,r:pt(.6,1.7),pale:t?1:nt.dedans})}function BO(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Pl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-nt.coudeTombe),r.a===0&&(r.e=0))}function FO(e){if(u.injecting)return null;const t=Gq(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function $O(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(BO(n,o,r,FO(n)),e)continue;o>0&&SO(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&PO(n),r&&o<0&&TO(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/nt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const J4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),IO={bleue:J4(ji),rouge:J4(Du)};function Da(e,t){const[n,o,r]=Jm(IO[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let W4=null,YL=0,hs=null,rp=!1;function _O(){if(!hs)return null;const e=hs.y0-hs.oy;return{yF:e,r:st.r,haut:e+st.r,bas:e+st.r+st.cote,xG:st.bord-hs.ox,xD:st.w-st.bord-hs.ox}}let Mh=null;function qO(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;YL=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(hs={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return AO({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(nt.basLong,(t/2-m-f)/2))}),d}function OO(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=qO(e,t,n);if(e!==W4&&(W4=e,Mh=e.getContext("2d"),rp=!1),!Mh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,rp=!1),Mh.setTransform(r,0,0,r,0,0),{c:Mh,w:t,h:n,y0:o}}function H4(e,t,n,o){const r=Na(t,Pl(n)),s=r.x,i=o+r.y,a=Pl(n),c=Pl(Math.max(0,n-nt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=Na(t,c+(a-c)*y/l),M=Na(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=Da(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Is();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,Da(t,1)),h.addColorStop(.45,Da(t,.55)),h.addColorStop(1,Da(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function sp(e){const t=u.coudes[e];return t.a>0&&t.e>HL()}function UO(){return!sp("bleue")&&!sp("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function Y4(e,t,n){const o=u.coudes[t],r=HL();if(!sp(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=CO(),c=Td(st),l=(c.droit+c.arc+c.cote*nt.fonduDepuis)/c.total,f=(A,w,C)=>{const L=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=L;P++){const S=Na(t,A+(w-A)*P/L);k.push({x:S.x,y:n+S.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Is(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=nt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=Da(t,s),e.lineWidth=nt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-kO(w),L=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=nt.coudeGomme,d(L),e.stroke(),e.strokeStyle=Da(t,s*C),e.lineWidth=nt.coudeTrait,d(L),e.stroke()}}function X4(e,t){if(!e)return;const n=sp(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(st.bord+st.r-YL).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function K4(){const e=OO();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");X4(s,"bleue"),X4(i,"rouge");const a=UO()||Ta();if(!(a&&!rp)&&(t.clearRect(0,0,n,o),rp=!a,!a)){Y4(t,"bleue",r),Y4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*nt.grainAlpha*(c.pale??1);t.fillStyle=Da(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&H4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&H4(t,"rouge",u.nueeRougeC,r),hs&&wO(t,hs.ox,hs.oy),eM(t)}}function NO(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Vy(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,L]=Dd(M,x,A,w,s,i),k=Math.hypot(C-s,L-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],L=x[x.length-1];if((C[0]!==L[0]||C[1]!==L[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Hm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Jy(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function Pf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function Dd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function yg(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const QO=[];function XL(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:QO}function G0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function jO(e,t,n){const o=e/2,r=t/2;let s=t*an.hauteur/2,i=s*an.rapport;i>e*an.largeur/2&&(i=e*an.largeur/2,s=i/an.rapport);const a=[];for(let p=2;p<=an.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+an.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function GO(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function zO(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function Z4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const ew=(e,t)=>(e+1048576)*2097152+(t+1048576);function VO(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function JO(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*an.desordre)*t,i+(y+.5+(n()-.5)*an.desordre)*t])}const d=an.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],S)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(S)});const L=[];return f.map((k,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const I=Math.floor(k[0]/d),B=Math.floor(k[1]/d);L.length=0;for(let F=-1;F<=1;F++)for(let R=-1;R<=1;R++){const U=I+F-y,O=B+R-b;if(U<0||O<0||U>=A||O>=w)continue;const W=C[O*A+U];for(const G of W){const Y=f[G];G!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&L.push(G)}}L.sort((F,R)=>F-R);let _=Z4(S,k);for(const F of L){const R=f[F];if(S.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const U=R[0]-k[0],O=R[1]-k[1];U*U+O*O>4*_*(1+1e-9)+1e-6||([S,T]=zO(S,T,k,R,F),_=Z4(S,k))}return{x:k[0],y:k[1],poly:S,nb:T}})};let p=h();for(let y=0;y<an.detente;y++)f=p.map((b,M)=>b.poly.length>=3?VO(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const L=m.get(ew(M+w,x+C));if(L&&Math.hypot(L[0]-y,L[1]-b)<.01)return L}const A=[y,b];return m.set(ew(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function WO(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function KL(e,t){return Math.max(an.passage*e,2*t+1+2*an.ploieMin)}const ZL=e=>e/2-1,wh=3;function tw(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function HO(e,t,n,o,r,s,i,a=an.voronoi){const c=jO(e,t,r),l=o==="voronoi"?JO(c,n*a,r):GO(c,e,t,n),f=l.map(V=>V.poly.length>=3&&c.dedans(V.x,V.y)),d=KL(o==="voronoi"?n*a:n,s),h=(V,j)=>{const X=l[V],te=X.nb[j];return te>=0&&!!f[te]&&WO(X,j)>=d},p=(V,j)=>{const X=l[V].nb[j];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((V,j)=>{if(!f[j]||m[j]>=0)return;const X=g.length;let te=0;m[j]=X;for(const ie=[j];ie.length;te++){const pe=ie.pop();l[pe].nb.forEach((ve,Qe)=>{h(pe,Qe)&&m[ve]<0&&(m[ve]=X,ie.push(ve))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((V,j)=>{if(!f[j]||m[j]!==y)return;const X=V.poly.length,te=ie=>{const[pe,ve]=V.poly[ie],[Qe,Ve]=V.poly[(ie+1)%X];return p(j,ie)&&ve-Ve>=Math.abs(Qe-pe)&&ve>Ve};for(let ie=0;ie<X;ie++){if(!te(ie)||te((ie-1+X)%X))continue;let pe=ie;for(;te((pe+1)%X)&&(pe+1)%X!==ie;)pe=(pe+1)%X;const ve=V.poly[ie],Qe=V.poly[(pe+1)%X],Ve=ve[1]-Qe[1],ke=ZL(n);if(ke<i+2||Ve<2*ke+2||Math.abs(Qe[0]-ve[0])>.6*Ve)continue;const kn=Math.min(Math.max(V.y,Qe[1]+ke+1),ve[1]-ke-1),_e=(ve[0]+Qe[0])/2+Math.abs(kn-t/2)*3;if(_e>=A)continue;const Pe=lt=>[ve[0]+(Qe[0]-ve[0])*(ve[1]-lt)/Ve,lt],nn=Pe(kn-ke),on=Pe(kn+ke),zt=Math.max(nn[0],on[0])+ke+1;T(V.poly,zt,nn[1],on[1])&&S(j,ie,pe,Math.min(nn[0],on[0])-.5,kn-ke-wh,kn+ke+wh)&&(A=_e,b=j,M=ie,x=pe,w=[nn,on],C=zt)}}),b<0)return null;{const V=l[b],j=V.poly.length;if(x!==M){const X=[];for(let pe=0;pe<j;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>V.poly[pe]),ie=X.map(pe=>pe===M?-1:V.nb[pe]);M=X.indexOf(M),V.poly=te,V.nb=ie}}const L=new Uint8Array(l.length);L[b]=1;for(const V=[b];V.length;){const j=V.pop();l[j].nb.forEach((te,ie)=>{h(j,ie)&&!L[te]&&(L[te]=1,V.push(te))})}l.forEach((V,j)=>{L[j]||(f[j]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((V,j)=>{f[j]&&(k[j]=P.length,P.push({x:V.x,y:V.y,poly:V.poly,nb:[]}))});function S(V,j,X,te,ie,pe){for(let ve=0;ve<l.length;ve++){if(!f[ve]||m[ve]!==y)continue;const Qe=l[ve],Ve=Qe.poly.length;for(let ke=0;ke<Ve;ke++)if(!h(ve,ke)&&!(ve===V&&(j<=X?ke>=j&&ke<=X:ke>=j||ke<=X))&&tw(Qe.poly[ke],Qe.poly[(ke+1)%Ve],te,ie,pe))return!1}return!0}function T(V,j,X,te){return[X+s,(X+te)/2,te-s].every(ie=>Pf(V,j,ie)&&XO(V,j,ie)>=s)}const I=[];l.forEach((V,j)=>{if(!f[j])return;const X=k[j];P[X].nb=V.nb.map((te,ie)=>h(j,ie)?k[te]:(te>=0&&f[te]&&te>j&&I.push({base:[V.poly[ie],V.poly[(ie+1)%V.poly.length]],cases:[X,k[te]]}),-1))});const B=[],_=l[b],F=_.poly[M],R=_.poly[(M+1)%_.poly.length];l.forEach((V,j)=>{f[j]&&V.poly.forEach((X,te)=>{!p(j,te)||j===b&&te===M||B.push({a:X,b:V.poly[(te+1)%V.poly.length],i:k[j],pris:!1})})});const U=(V,j)=>Math.abs(V[0]-j[0])<.01&&Math.abs(V[1]-j[1])<.01,O=[F,R];let W=R,G=[R[0]-F[0],R[1]-F[1]];for(let V=0;V<=B.length&&!U(W,F);V++){let j=null,X=1/0;for(const te of B){if(te.pris||!U(te.a,W))continue;const ie=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(G[0]*ie[1]-G[1]*ie[0],G[0]*ie[0]+G[1]*ie[1]);pe<X&&(X=pe,j=te)}if(!j)return null;j.pris=!0,O.push(j.b),W=j.b,G=[j.b[0]-j.a[0],j.b[1]-j.a[1]]}if(!U(W,F))return null;O[O.length-1]=F;for(const V of B)V.pris||I.push({base:[V.a,V.b],cases:[V.i,V.i]});const{haut:Y,bas:ee}=Vy(O,w),le=[Y,ee].map(V=>{const[j,X,te]=V,ie=Math.hypot(X[0]-j[0],X[1]-j[1])<an.recolle,[pe,ve]=ie?[X,te]:[j,X];return ve&&ve[0]-pe[0]<-.5*Math.abs(ve[1]-pe[1])?null:pe});if(!le[0]||!le[1]||(w=[le[0],le[1]],!T(_.poly,C,w[0][1],w[1][1])))return null;{const V=Math.min(w[0][0],w[1][0])-.5,j=w[0][1]-wh,X=w[1][1]+wh;for(let te=1;te<O.length;te++)if(tw(O[te-1],O[te],V,j,X))return null}return{cases:P,cote:n,entree:k[b],contour:KO(O,r),bouche:w,xEntree:C,fixes:I,grille:null,creusage:{suite:an.suite,porte:an.porte}}}function YO(e,t,n,o,r,s){const i=n,a=ZL(n);if(a<r+2)return null;const c=KL(n,o),l=Math.min(t*da.hauteur/2,e*da.largeur/2),f=Math.max(2,Math.floor(l/i-da.coeur)),d=R=>(da.coeur+R-1)*i,h=[1,da.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,W=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>da.dedouble*i&&W>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,C=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},L=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],k=(R,U,O)=>{const W=Math.max(2,Math.ceil((O-U)*x*R/4)),G=w(U),Y=[C(R,U)];for(let ee=1;ee<W;ee++)Y.push(L(R,G+(O-U)*x*ee/W));return Y.push(C(R,O)),Y},P=d(f+1),S=Math.asin(a/P),T=L(P,Math.PI-S),I=L(P,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((x/2-S)*P/4)),U=w(0),O=w(1),W=[C(P,0)];for(let G=1;G<R;G++)W.push(L(P,U+(Math.PI-S-U)*G/R));W.push(T,I);for(let G=1;G<R;G++)W.push(L(P,Math.PI+S+(O-Math.PI-S)*G/R));return W.push(C(P,1)),W},_=[];{const R=d(1),U=y(1),O=Array.from({length:da.premier},(W,G)=>k(R,G*U,(G+1)*U));_.push({x:b,y:M,poly:O.map(W=>W[0]),nb:O.map((W,G)=>g(1,G)),arcs:O,fin:O.flatMap(W=>W.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),W=d(R),G=d(R+1);for(let Y=0;Y<U;Y++){const ee=Y*O,le=ee+O,V=[],j=[],X=[];if(R===f){const Qe=R===f&&Y===0?B():k(G,ee,le);V.push(Qe[0]),j.push(-1),X.push(Qe)}else{const Qe=h[R+1]/U,Ve=y(R+1);for(let ke=0;ke<Qe;ke++){const kn=k(G,ee+ke*Ve,ee+(ke+1)*Ve);V.push(kn[0]),j.push(g(R+1,Y*Qe+ke)),X.push(kn)}}V.push(C(G,le)),j.push(g(R,Y+1)),X.push(null),V.push(C(W,le)),j.push(R===1?0:g(R-1,Math.floor(Y*h[R-1]/U))),X.push(k(W,ee,le).reverse()),V.push(C(W,ee)),j.push(g(R,Y-1)),X.push(null);const te=[];V.forEach((Qe,Ve)=>{const ke=X[Ve];ke?te.push(...ke.slice(0,-1)):te.push(Qe)});const ie=w(ee)+O*x/2,[pe,ve]=L((W+G)/2,ie);_.push({x:pe,y:ve,poly:V,nb:j,arcs:X,fin:te})}}const F=[];for(let R=0;R<m;R++){const U=_[g(f,R)].arcs?.[0];F.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:_,cote:n,entree:g(f,0),contour:F,bouche:[I,T],xEntree:Math.max(I[0],T[0])+a+1,fixes:[],grille:null}}function XO(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=Dd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function KO(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function ZO(){const e=_O();if(e)return e;const t=u.width,n=u.height,o=nt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-He,xD:t+He}}let ip=0;const Wy=(e,t,n)=>e+(t-e)*n,eU=(e,t,n)=>{const o=J((n-e)/(t-e),0,1);return o*o*(3-2*o)},Et=(e,t)=>e+Math.random()*(t-e),ge=(e,t)=>e.pts[t],Yl=e=>e.cote==="bleue"?-1:1;function tU(e){const t=J(e,0,1);return J(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function nU(e){let t=Xl(e);const n=iM(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=aM(t,n),o++;return Math.max(1,o)}function oM(e){if(e.cote==="bleue")return e.bord0+u.dlXG+He;const t=u.dlLab,n=u.width+He;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function ac(e,t,n){if(t<e.arc){const o=-Math.PI/2+Yl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function fl(e,t,n){const o=ge(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function oU(e,t){return eU(e.necrose,e.cede,t)}function eE(e,t,n){return t>=Le.jonction||n>=e.cede?0:oU(e,n)*(1-t/Le.jonction*.6)}function rU(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=u.dlFilD,l=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Le.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=ac(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=J(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(Et(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(ge(f,g-1).coupe=0),p=g-1}}return f}function sU(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=nU(e),u.dlRetrait={bleue:!1,rouge:!1},ip=u.dlS,Z())return;const t=ZO();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(rU(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function iU(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function Ym(e){u.dlGrains.length<Le.grains&&u.dlGrains.push(e)}function nw(e,t,n){Ym({k:"fibre",cote:e.cote,x:t-Yl(e),y:n,vx:-Yl(e)*Et(15,65)/60,vy:Et(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function tE(e,t,n,o,r){const s=Math.round(Et(30,42));Ym({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:Et(.6,1.3)})}function Hy(e,t,n,o){Ym({k:"cendre",cote:e.cote,x:t,y:n,vx:Et(o?-30:-18,o?30:18)/60,vy:(Et(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:Et(.45,1)})}function aU(e,t,n,o){const r=Math.round(Et(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;Ym({k:"cendre",cote:e.cote,x:t,y:n,vx:Et(-6,6)/60,vy:(Et(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:Et(.5,1.1),tient:r,suit:o})}function Yy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)nE(e,r,s,t);e.cote==="rouge"&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=ge(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=ge(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Yl(e):-Yl(e);s.px=s.x-a*Le.fouet*i*n}}function nE(e,t,n,o){if(ge(e,t).chute===1/0){for(let r=t;r<=n;r++)ge(e,r).chute=o;for(let r=t;r<n;r++)ge(e,r).mort=o+Et(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(ge(e,e.iM).coupe=Math.min(ge(e,e.iM).coupe,o))}}function cU(e,t,n){const o=u.height,r=u.dlS,s=oM(e),i=t.xPente-Fd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*J(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=J((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Wy(Rd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Wy(Bd(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,J(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,J(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=ge(e,h).s&&nE(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=ge(e,e.iM).s,Yy(e,n))}function lU(e,t){for(let s=0;s<=e.fin;s++)ge(e,s).chute=Math.min(ge(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(Et(3,e.fin-3));ge(e,i).coupe=Math.min(ge(e,i).coupe,t+Math.round(Et(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;ge(e,s).mort=t+Wy(Le.defaitMin,Le.defaitMax,J(i,0,1))*Et(.85,1)}}function uU(e,t){const n=u.dlS,o=u.dlXG,r=u.width+He,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Fd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Rd,Bd]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function fU(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function dU(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=ip-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+He;for(let f=3;c&&f<=e.fin;f++){const d=ge(e,f);if(d.x<l&&Pf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of uU(t,c))for(let p=3;p<=e.fin;p++){const m=ge(e,p),g=n[p];if(fU([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){ge(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)ge(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=ge(e,f),h=ge(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?aU(e,y+Et(-1.2,1.2),b+Et(-1.2,1.2),a):Hy(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=ge(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=Et(10,50)/60;tE(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function hU(e,t,n){const o=e.pts.length-1,r=Yl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(fl(e,d,t))continue;const h=ge(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Le.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Le.tordY*Math.sin(9.1*l+C)}const b=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=ge(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=ge(e,h);if(p.coupe<=t)continue;const m=ge(e,h+1),g=c*(1+.9*eE(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=ge(e,h);fl(e,h,t)?[p.x,p.y]=ac(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(fl(e,f,t)||ge(e,f-1).coupe<=t||ge(e,f).coupe<=t)continue;const d=ge(e,f-1),h=ge(e,f),p=ge(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=ge(e,f);fl(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=ge(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function pU(e,t,n){const o=oM(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*tU(t/Math.max(1,Le.decolle*u.dlFilD)),e.sHaut>=e.long&&Yy(e,t)):n?cU(e,n,t):Yy(e,t),e.lache<0)){const[s,i]=ac(e,e.sHaut,o);if(e.sHaut>0&&nw(e,s,i),e.sBas<e.long){const[a,c]=ac(e,e.sBas,o);nw(e,a,c)}}t>=e.cede&&ge(e,0).chute===1/0&&lU(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(hU(e,t,o),e.cote==="rouge"&&n&&dU(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=ge(e,Math.floor(Math.random()*Le.jonction));tE(e,s.x,s.y,Et(-18,18)/60,Et(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=ge(e,s);if(t<i.chute||i.coupe<=t)continue;const a=ge(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Hy(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Hy(e,c,l,!0)}}function mU(e,t){for(let n=0;n<e.pts.length-1;n++){const o=ge(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function gU(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)pU(r,e,t);u.dlFils=u.dlFils.filter(r=>!mU(r,e));const n=u.dlS-ip;ip=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Xm=6,oE=Math.PI/6,ow=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function t1(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function rw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function sw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function rE(e,t,n,o,r){const s=rw(e,t,n),i=rw(e,t,o),a=sw(e,t,n),c=sw(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function rM(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const yU=Math.PI/9;function ap(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=rM(e[a-n],e[a],e[a+n]),s>yU))break}return r}function iw(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=rM(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=t1(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(ap(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(ap(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...rE(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function aw(e,t,n=Xm){const o=t1(e),r=t1(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,ap(a,c,-1,l),ap(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=t1(a),h=rE(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const cw=()=>!1;function bU(e,t=Xm,n=!1,o=oE,r=cw,s=cw){const i=[];for(const a of e){const c=i[i.length-1];(!c||!ow(c,a))&&i.push(a)}if(n){for(;i.length>2&&ow(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return iw([d,...h,d],t,o,r,s)}return i.length<3?i:iw(i,t,o,r,s)}const xU=.12,lw=.14;function uw(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function sE(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function vU(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function MU(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=vU(sE(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-lw,Math.min(lw,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*xU}}}const He=.75,Ar=e=>{const t=J(e,0,1);return t*t*(3-2*t)};function cc(){return oe.boule+.75}function wU(e){return Math.max(0,(e-2*cc()-1)/2)}function AU(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+He,xPente:Math.min(l-n,Math.max(n,e*oe.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function fw(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=G0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+He,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const CU=["rectangle","grille","voronoi","rond"];function kU(e,t=qe){const n=CU.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*LU(e,t,n,o,r){if(o==="rond"){const i=YO(e,t,n,cc(),Be,r);if(i)return{plan:fw(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=HO(e,t,n,o,r,cc(),Be);if(a)return{plan:fw(e,t,a),forme:a};yield}const s=AU(e,t,n);return{plan:s,forme:NO(s)}}let iE=null;function nue(e){iE=e}function Rd(e,t,n){return n>=e.xBouche?null:aE(e,n,t/2-e.demi,e.milieu-e.g)}function Bd(e,t,n){return n>=e.xBouche?null:aE(e,n,t/2+e.demi,e.milieu+e.g)}function Fd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function aE(e,t,n,o){const r=Fd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Tl=e=>1<<e;function sM(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function dw(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of sM(e,s))e.ouvert[s]&Tl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function lc(e,t){const n=e.cases[t];return[n.x,n.y]}function EU(e,t){return sM(e,t).filter(([,n])=>e.ouvert[t]&Tl(n)).length}function SU(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],S=sM(e,P).filter(([B])=>!l[B]);if(!S.length){f.splice(k,1);continue}const[T,I]=S[Math.floor(t()*S.length)];c[P]=c[P]|Tl(I),c[T]=c[T]|Tl(s[T].nb.indexOf(P)),l[T]=1,f.push(T)}const d=dw({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&EU({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=dw({cases:s,ouvert:c},p),g=Jy(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=G0(g),A={x0:y,y0:b,x1:M,y1:x},w=Vy(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((S,T)=>{if(!(c[P]&Tl(T)))return;const I=k.poly[(T+1)%k.poly.length];C=Math.min(C,Math.hypot(I[0]-S[0],I[1]-S[1]))})});const L={cases:s,cote:e.cote,ploie:wU(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:yg(s.map(k=>G0(k.fin??k.poly)),A,e.cote,0),seauxMurs:yg([],A,e.cote,0),grille:e.grille,joints:[]};return L.murs=RU(L,e.fixes,t),L.joints=PU(L.murs,g),e.grille||(L.contour=DU(e.contour,L.joints),L.enroule=Vy(Jy(L.contour.map(k=>k.base),L.contour.map(k=>k.rebours)),e.bouche)),L.seauxMurs=yg(L.murs.map(k=>G0(k.base)),A,e.cote,2*cc()+L.ploie),L}function PU(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=Dd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function TU(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function cE(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function DU(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function RU(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=lc(e,e.entree),[d,h]=lc(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],L=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=L[0],[S,T]=L[L.length-1];p.push({base:L,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Tl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function uc(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*x+.2*T)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=A(S);w.push([i+f*S+p*T,a+d*S+m*T])}return w}const C=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[I,B]=e[P];C.push(C[P-1]+Math.hypot(I-S,B-T))}const L=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const S=P/s,T=S*L;for(;k<e.length-1&&C[k]<T;)k++;const[I,B]=e[k-1],[_,F]=e[k],R=Math.hypot(_-I,F-B)||1,U=P===s?1:(T-C[k-1])/R,O=A(S);w.push([I+(_-I)*U-(F-B)/R*O,B+(F-B)*U+(_-I)/R*O])}return w}function $d(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(J((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function lE(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=J(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function hw(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=lE(e,t,s,i,a,c);l&&o(l)}}function uE(e){return Math.ceil(Hm(e)/4)}function BU(e,t,n,o,r){const s=cc(),i=e.ploie,a=XL(e.seauxMurs,t.x,t.y);for(const c of e.contour)hw(t,s,uc(c.base,c.graine,n,o,i,uE(c.base)),r);for(const c of a){const l=e.murs[c];hw(t,s,uc(l.base,l.graine,n,o,i),r)}FU(e,t,s)}function FU(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Dd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=Pf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function $U(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,BU(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*l,i.vy-=(1+oe.rebond)*d*f)});return i}function Qa(e){return e.cote*.42}function IU(e,t,n){const[o,r]=lc(e,e.sortie);return Math.hypot(t-o,n-r)<Qa(e)}function cp(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>uc(l.base,l.graine,t,n,o,uE(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(cE(e,g[0],g[1])||rM(p[p.length-2],g,m[1])<=oE)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=aw(s[f],s[l]);continue}const[y,b]=aw(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function fE(e,t,n){return Jy(cp(e,t,n),e.contour.map(o=>o.rebours))}function dE(e,t,n){const o=oe.sortie,r=Qa(e);if(n<o.effaceFin){const[a,c]=lc(e,e.sortie),l=J((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=J((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Ar((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=J((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=J((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=J((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Km(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return _U(h)}function _U(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function qU(e,t,n){return t+n>=e.xGoulot}function OU(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return Ar(Math.min(1,e/oe.paniqueMonte))}return 0}function UU(e){return e.xEntree-cc()+.5}function hE(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Rd(e,t,f+m),y=Bd(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=J(s,d+i,Math.max(d+i,h-i));return[l,p]}function iM(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function aM(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Id(e){const t=1-u.dlS/Xl(e);return J((t-.45)/.5,0,1)}function pE(e,t){return Ar((e-.1-.6*t)/.3)}function NU(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,Ln=null,Lc(),Gm()}let Ln=null;function QU(){const e=u.width,t=u.height;if(Ln&&(Ln.W!==e||Ln.H!==t)&&(Ln=null),!Ln){const n=B1("formeDedale"),o=iE??kU(u.dlForme,n),r=B1("dedale");Ln={W:e,H:t,forme:o,rng:r,essais:LU(e,t,mE(oe.cases),o,r),trace:null}}if(!Ln.trace){const n=Ln.essais.next();return n.done&&(Ln.trace=n.value),!1}return!0}function mE(e){return e[Math.min(u.dlCompte,e.length-1)]}function jU(){const e=QU(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<oe.blanc||!e||!Ln?.trace)return;const{plan:o,forme:r}=Ln.trace;u.dlForme=Ln.forme,u.dlPlan=o,u.dlLab=SU(r,Ln.rng),Ln=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Xl(o),u.dlXG=-He,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(mE(oe.chrono)*60),u.dlChrono=u.dlChronoMax,sU(o)}function Xl(e){return u.width+He-e.xPente+Fd(e)+10}function _d(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,iU(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,wd(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=SC,u.invulnTimer=90)}function GU(e){(u.dlBoule>0||zU(u.dlS,iM(Xl(e),u.currentSpeed))<=oe.mue+oe.roulade||qU(e,u.birdX-u.dlS,Be))&&gE()}function zU(e,t){let n=0;for(;e>0&&n<1e4;)e=aM(e,t),n++;return n}function gE(){const e=u.dlBoule+1/oe.mue;u.dlBoule=e>1-1e-9?1:e}function VU(){return Be+(cc()-Be)*u.dlBoule}function JU(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Rd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Bd(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function WU(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const l=Math.hypot(c.vx,c.vy);l>oe.vMax&&(c.vx*=oe.vMax/l,c.vy*=oe.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of JU(e,t,n,o,c.x,a)){const w=lE(c,a,b,M,x,A);w&&f(w)}const[h,p]=hE(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function HU(e,t,n,o){const r=u.birdX,s=u.birdY;GU(e);const i=VU();if(u.dlBoule>0){const a=o>1?1/o:1,c=WU(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Km(u.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=Pi*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=hE(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function YU(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Dv(u)&&(u.dlTimer--,u.dlTimer<=0&&NU());return}if(u.dlPeurT++,u.dlPhase==="calme"){jU();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){_d(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=aM(u.dlS,iM(Xl(o),u.currentSpeed));const i=1-u.dlS/Xl(o);u.dlXG=-He+(UU(o)+He)*i,HU(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/oe.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){gE(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=$U(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,$d(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Km(u.dlRot,l.x-a,l.y-c,oe.boule),IU(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*oe.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=lc(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-Ar((s/oe.porte-.05)/.4),s>=oe.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,eN(r));return}if(u.dlPhase==="teleporte"){tN(r,s);return}XU(s)}function XU(e){const t=Ir;if(e===t.detache&&(Ik()||(u.lives--,u.lives>0&&u.coups++),e_(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){cM(e),e>=t.finPartie&&(u.lives=0,Wi(),_d(!1),Ec.onDeath());return}e>=t.detache&&!Z()&&u.porteur?KU(e):ZU(e)}function KU(e){const t=Ir,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)jk(n,o,r);if(e<t.accroche){cM(e);return}const[s,i]=YI(n,o,r);e>t.accroche&&(u.dlRot=Km(u.dlRot,s-u.birdX,i-u.birdY,oe.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+oe.boule*3?0:1,e>=bi.mue&&(u.dlBoule=Math.max(0,1-(e-bi.mue)/t.formation)),e>=bi.mueFin&&(u.lookX=0,u.lookY=-1),e>=bi.vol&&_d(!0)}function ZU(e){const t=Ir.repli;if(e<t.remonte){cM(e);return}u.dlEchelle=1,Fm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&_d(!0)}function cM(e){e<=oe.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+oe.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function eN(e){const t=$d(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...cp(e,t,n).map((r,s)=>uw(r,e.contour[s].chute)),...e.murs.map(r=>uw(uc(r.base,r.graine,t,n,o,10),r.graine))]}function tN(e,t){const n=oe.sortie,o=dE(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+He+.5}:null;for(const a of u.dlDebris)MU(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Qa(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=J((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Km(u.dlRot,c-u.birdX,0,oe.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-J(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&_d(!0)}const Zm=-1,yE=-2,pw=new WeakMap;function Hi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function nN(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Ah=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function oN(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=Dd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function rN(e,t){const n=t[0],o=t[t.length-1],r=nN(t);for(const a of XL(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(Ah(l,n)&&Ah(f,o)||Ah(l,o)&&Ah(f,n))return a}let s=yE,i=.05;return e.contour.forEach((a,c)=>{const l=oN(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function sN(e,t){const n=Hm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function bE(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Hi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function xE(e,t,n,o){const r=bE(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function vE(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function ME(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function mw(e,t,n){const o=Hi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const iN=.7;function gw(e,t,n){const o=Hi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>iN*Math.abs(i-r)}function qd(e){const t=pw.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Hm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Zm:rN(e,Hi(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=G0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=xE(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:sN(Hi(l,h[1].k),1.5),yc:h[1].y})}),pw.set(e,a),a}function Od(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-oe.effondre):0}function yw(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Id(e)>0;case"jeu":case"porte":return!0;case"effondre":return Od()===0;default:return!1}}function e2(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return Ar(Id(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Ar(Od()/(Dn.retombee*60));default:return 0}}function aN(){const e=u.dlLab,t=e2();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=qd(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||Pf(l,f-n,d)||Pf(l,f-n,d-h))}}const Ch=0,Xy=1,g0=2,Dl=3,Dr=Dn.gouttes*2,cN=169,bw=1.2,lN=.035;function wE(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const AE=(()=>{const e=wE(53);return Array.from({length:Dr},()=>({l:4+e()*5,v:e()}))})();function uN(){return{lab:null,alea:wE(4321),x:new Float32Array(Dr),y:new Float32Array(Dr),al:new Float32Array(Dr),mode:new Uint8Array(Dr).fill(Dl),dir:new Int8Array(Dr),cible:new Float32Array(Dr),ici:new Int16Array(Dr),bord:new Int16Array(Dr)}}function CE(e){return Math.min(Dr,Math.round(Dn.gouttes*e.cases.length/cN))}function kE(e,t,n,o){return uc(e.base,e.graine,t,n,o,e.n)}function LE(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=kE(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:vE(h,t)}function EE(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(mw(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Zm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return mw(f,p,d)?{i:l,k:p,passe:!0}:null}function fN(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(gw(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=EE(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(gw(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Zm)return{d:b,ligne:Hi(A,x.k)};if(w===yE)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=dN(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const xw=1.5;function dN(e,t){const[n,o]=ME(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-xw){a=d;continue}a=f===h?l:l+(d-l)*(i-xw-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function vw(e){e.lab=null,e.mode.fill(Dl),e.al.fill(0)}function hN(e){const t=u.dlLab;if(!t){e.lab&&vw(e);return}e.lab!==t&&(vw(e),e.lab=t);const n=e2(),o=Od()>0,r=qd(t),{cases:s}=t,i=CE(t),a=$d(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>LE(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+AE[p].v*.8)*Dn.chute;if(m===Dl){if(n<=0||o||e.alea()>lN)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),L=bE(s[M],C)[0];if(!L)continue;const k=r.bords[M]?.[L.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,L.y):L.y)+2,e.mode[p]=Ch,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Dl:Ch;continue}if(m===Ch){const M=e.x[p];let x=e.y[p]+y;const A=xE(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=g0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-bw;if(x>=C){x=C;const L=fN(t,r,b,A.k,e.alea);L?(e.mode[p]=Xy,e.dir[p]=L.dir,e.cible[p]=L.x,e.bord[p]=A.k):e.mode[p]=g0}}else x>=A.y&&(w===Zm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=g0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Xy){const M=e.dir[p],x=e.x[p]+M*Dn.glisse;let A=b,w=e.bord[p],C=!1;for(let L=0;L<32;L++){const[k,P]=ME(Hi(s[A],w));if(M<0?x>=k:x<P)break;const S=EE(t,r,A,w,M);if(!S){C=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=g0;else{const L=r.bords[A]?.[w];L>=0&&(e.y[p]=h(L,x,vE(Hi(s[A],w),x))-bw);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=Ch)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Dl)}}}function pN(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Id(e):1,s:t?u.dlS:0,tau:Od(),mol:$d(),q:u.dlJeuT,reduit:Z()}}const Mw=14;function mN(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Hm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function gN(e,t){const n=qd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:pE(t.f,a.rang);d>.001&&i.push(mN(a.base,d));continue}const c=kE(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=Mw*(1-Math.exp(-l/Mw));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const SE=5;function yN(e,t,n,o){const r=qd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:LE(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Dn.respire*.35*Math.sin(n*.021+i*1.7),p=Dn.brumeHaut*e.cote*h*(1-o/SE),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function bN(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[fE(e,t.mol,t.q)]}const $n=16,bg=8,xg=4;let as=null;function xN(e,t){if(!as){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;as={c:n,x:o}}return(as.c.width!==e||as.c.height!==t)&&(as.c.width=e,as.c.height=t),as.x}function Xu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function vN(e,t){const n=u.dlLab,o=u.dlPlan,r=e2();if(!n||!o||r<=.001)return;const s=qd(n),i=pN(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?fE(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:bN(n,i))Xu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?Ar(c/(Dn.retombee*60)):0,M=l?1:1+(Dn.resserre-1)*(1-r),x=Dn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Dn.flou,C=Math.ceil((h+2*$n)*w),L=Math.ceil((p+2*$n)*w),k=xN(C,L);if(!k||!as)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,L),k.setTransform(w,0,0,w,($n-f)*w,($n-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),Xu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:S,debout:T}=gN(n,i);for(let B=0;B<bg;B++){const _=(B+1)*x/bg;k.globalAlpha=.04+.42*(1-B/bg),k.lineWidth=_,Xu(k,S,0,_/2),k.stroke()}for(let B=0;B<xg;B++){const _=(B+1)*x*.5/xg;k.globalAlpha=(.06+.5*(1-B/xg))*Dn.debout,k.lineWidth=_,Xu(k,T,-_/2,0),k.stroke()}for(let B=0;B<SE;B++)k.globalAlpha=Dn.brume*.24*(a?r:1),Xu(k,yN(n,i,t.image,B)),k.fill();P&&k.restore();const I=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,_)=>I.addColorStop(_/Math.max(1,t.teintes.length-1),B)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=I,k.fillRect(f-$n,d-$n,h+2*$n,p+2*$n),e.globalAlpha=A,e.drawImage(as.c,0,0,(h+2*$n)*w,(p+2*$n)*w,m+f-$n+i.s,g+d-$n,h+2*$n,p+2*$n),e.globalAlpha=1}function MN(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Od()>0?1:e2();if(a<=0)return;const c=CE(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Dl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=AE[p].l;e.moveTo(g,y),t.mode[p]===Xy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===g0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Dn.encreGouttes*a*d/f),e.stroke())}}const vg=2026,wN=7e3,AN=2200,kh=1500,ww=10,Rl=.4,CN=2,kN=8e6;function LN(e,t,n){return n*Rl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function EN(e,t,n){const o=e*2*t*(1+2*Rl),r=Math.min(CN,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(kN/o)):r}function*SN(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Rl),i=EN(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=hr(vg),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Re.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const L of[-r,0,r]){const k=c.createRadialGradient(b+L,M+C,0,b+L,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+L-x,M+C-x,2*x,2*x)}},h=b=>LN(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Re.nebuleuses[0]:Re.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Re.lueurs[0]:Re.lueurs[1],.07),b%ww===ww-1&&(yield)}for(let b=0;b<wN;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Re.etoiles[0]:Re.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%kh===kh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Re.poussiere,.5)}yield;for(let b=0;b<AN;b++){c.fillStyle=`rgba(${Re.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%kh===kh-1&&(yield)}const p=r*.3,m=n*Rl+n*.22,g=n*.07;PN(c,r,s,{x:p,y:m,r:g},hr(vg+1)),yield,TN(c,p,m,g,i,hr(vg+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Rl,densite:i}:null}function PN(e,t,n,o,r){const s=Re.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Re.etoiles[0]:Re.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function TN(e,t,n,o,r,s){const i=Re.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Re.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Re.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const L=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);L.addColorStop(0,`rgba(${i.mer},0.55)`),L.addColorStop(.6,`rgba(${i.mer},0.4)`),L.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=L,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,L=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(L,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(L,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(L,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const cs=Re.filantes;function PE(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/cs.periode),r=Math.max(0,cs.periode-cs.duree),s=o*cs.periode+Q(8,o,0,0)*r,i=(e-s)/cs.duree;if(i<0||i>1)return null;const a=Q(8,o,1,0)<.5?-1:1,c=.25+Q(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=cs.course*t,h=a>0?t*(.08+Q(8,o,3,0)*.55):t*(.37+Q(8,o,3,0)*.55),p=n*(.06+Q(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=cs.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function DN(e,t,n,o,r,s){const i=PE(t,r,s);if(!i||i.eclat<=.01)return;const a=Re.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=cs.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=cs.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const Aw=375,lp=4;function TE(){return{debut:Se,fin:qo()}}const RN=Array.from({length:lp},TE);function lM(e){return RN[e]??TE()}function BN(e,t){const{debut:n,fin:o}=lM(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function FN(e,t){return t>=lM(e).fin}function DE(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function $N(e,t,n,o,r){return r.vit[e]*(n.d0+DE(o,t))/n.s0}function Xn(e){const t=e.y+e.h*$.horizon,n=e.y+e.h*$.bas,o=$.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-$.boule),zb:o}}function Ri(e,t){const n=(t-e.za)/$.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function Cw(e){return e*(e>0?ln.relief.bosse:ln.relief.plongee)}function t2(e,t){const n=$.longueur,o=Math.floor((e+$.proche)/n-1)+1,r=Math.ceil((e+$.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+$.profondeur,f=lk({avance:e}),d=yy(c,f),h=N1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=x=>x*n+n/2-$.entree,g=x=>ln.courbe*(yy(c,m(x))-d),y=Y5(c,f),b=x=>ln.courbe*(Cw(N1(c,m(x)))-Cw(h))+ln.courbe*q1.ecran*Math.sin(Y5(c,m(x))-y),M=x=>x-o;s[M(p)]=-g(p)*(l-p*n),i[M(p)]=-b(p)*(l-p*n);for(let x=p+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+g(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=p-1;x>=o;x--)s[M(x)]=s[M(x+1)]-g(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max($.proche,l),d=Math.min($.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/$.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Tf(e,t){const n=lk(e),o=-(yy(e.table,n)/(Math.PI/2)*t.w*ln.glisse),r=N1(e.table,n)/(Math.PI/4)*t.h*ln.leve*ln.glisse,s=Rl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function n2(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=S$(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*$.boule/s}}function IN(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Jt=(e,t)=>`rgba(${e.join(",")},${t})`,kw=4,Lw=.03,Ku=3,_N=.012,y0=(e,t)=>(e%t+t)%t,Yi=10.5,uM=.4,RE=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],fM=RE(H),Aa=RE(Ye),qN=fM.map((e,t)=>Math.round(e+(Aa[t]-e)*.42)),ON=fM.map((e,t)=>Math.round(e+(Aa[t]-e)*.21));function o2(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-pn.ecrase,1+pn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Jt(qN,.85*pn.volume)),l.addColorStop(.45,Jt(ON,.5*pn.volume)),l.addColorStop(1,Jt(fM,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?_F(r.balle,r.w,q*pn.flou*y):r.balle,M=pn.couture.force*(y?.4:1)/(f>1?1.25:1);OF(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=pn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Jt(Aa,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Jt($.sombre,0)),l.addColorStop(1,Jt($.sombre,.85*pn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Jt($.lumiere,.55*pn.verre)),l.addColorStop(1,Jt($.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Jt(Aa,.35*pn.reflet)),l.addColorStop(1,Jt(Aa,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Jt(Aa,.9*pn.reflet)),l.addColorStop(1,Jt(Aa,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=uM,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function UN(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=Pm(e.roulis),s=ck(e)%1*$.longueur/e.vitesse,i=Math.max(0,1-9*s),a=pn.cahots*t*Math.sin(Math.PI*i),c=pn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function NN(e,t,n){return new DOMMatrix().translateSelf(t.x+y0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function Ky(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:Av(t.sortie,r).verre,a=Cv(t),c=s?[...s.lignes]:Array.from({length:$.paroi.lignes.n},(F,R)=>NF(t.eclat,t.sortie,R,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map(F=>F/l),h=d.every(F=>F===d[0]),p=t,m=Xn(n),{cx:g,cy:y,f:b}=m,M=$.cases,x=$.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=$.paroi,L=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=(F,R,U,O=1)=>g+b*(O*Math.cos(F)+U)/R,P=(F,R,U,O=1)=>y-b*(O*Math.sin(F)+U)/R,S=[],T=t2(p.avance,p);for(const F of T){const{k:R,z0:U,z1:O,fondu:W}=F;if(o&&b/O>o.rayonMax)continue;const[G,Y]=Ri(F,U),[ee,le]=Ri(F,O),V=zr(p,R),j=zr(p,R-1),X=_e=>!!V&&V.trous[y0(_e,M)]===1,te=_e=>!!j&&j.trous[y0(_e,M)]===1,ie=Math.pow(Math.max(0,1-U/$.loin),L.fuite)*W;for(const _e of h?[-1]:d.map((Pe,nn)=>nn)){const Pe=d[Math.max(0,_e)];if(ie*Pe<=.01)continue;const nn=zt=>{e.beginPath();for(let lt=0;lt<L.n;lt++){if(_e>=0&&lt!==_e)continue;const Vt=p.tour+(lt+.5)*Math.PI*2/L.n+zt;X(Math.floor(y0(Vt-p.tour,Math.PI*2)/A))||(e.moveTo(k(Vt,U,G),P(Vt,U,Y)),e.lineTo(k(Vt,O,ee),P(Vt,O,le)))}},on=Math.max(L.fine,Math.min(L.epaisse,L.largeur/U));nn(0),e.lineWidth=on,e.strokeStyle=Jt($.clair,L.force*ie*Pe),e.stroke(),nn(L.filet.ecart),e.lineWidth=Math.max(L.fine*.7,on*L.filet.largeur),e.strokeStyle=Jt($.clair,L.filet.force*ie*Pe),e.stroke()}const pe=R*x-p.avance,ve=(U+O)/2;if(V?.givre&&pe>$.proche&&ve<$.givre){const _e=Math.min(1,($.givre-ve)/2)*W*f,Pe=1/pe,nn=1/(pe+x),on=(F.xb-F.xa)/x,zt=(F.yb-F.ya)/x,lt=F.xa-on*F.za,Vt=F.ya-zt*F.za,xo=(fn,ju)=>g+b*on+b*(Math.cos(fn*A+p.tour)+lt)*(Pe+(nn-Pe)*ju),Qu=(fn,ju)=>y-b*zt-b*(Math.sin(fn*A+p.tour)+Vt)*(Pe+(nn-Pe)*ju),{cristaux:vo}=V.givre;e.beginPath();for(let fn=0;fn+3<vo.length;fn+=4)e.moveTo(xo(vo[fn],vo[fn+1]),Qu(vo[fn],vo[fn+1])),e.lineTo(xo(vo[fn+2],vo[fn+3]),Qu(vo[fn+2],vo[fn+3]));if(e.lineWidth=.8,e.strokeStyle=Jt($.cristal,$.cristalForce*_e),e.stroke(),ve>.5){const[fn,ju]=Ri(F,ve);for(let uh=0;uh<M;uh++)X(uh)&&S.push([R,uh,ve,fn,ju])}}const Qe=y0(R,C.joint)===0&&(s?s.joint(R):zC(p.eclat,p.jointsAvant,R,F.za,r)==="la"),Ve=jF(U),ke=_e=>{e.beginPath();for(let Pe=0;Pe<M;Pe++){const nn=Pe*A+p.tour;if(!_e&&X(Pe)!==X(Pe-1)){const zt=X(Pe)?-1:1;for(let lt=0;lt<=Ve;lt++){const Vt=U+(O-U)*lt/Ve,xo=nn+zt*al(R,Pe,!1,(Vt-pe)/x)*A,Qu=G+(ee-G)*lt/Ve,vo=Y+(le-Y)*lt/Ve;lt===0?e.moveTo(k(xo,Vt,Qu),P(xo,Vt,vo)):e.lineTo(k(xo,Vt,Qu),P(xo,Vt,vo))}}const on=X(Pe)!==te(Pe);if(!(_e&&s?.jointEn&&!s.jointEn(R,Pe))&&(_e?!(X(Pe)&&te(Pe)):on)){const zt=on?X(Pe)?-1:1:0;for(let lt=0;lt<=Ve;lt++){const Vt=nn+A*lt/Ve,xo=Math.max($.proche,U+zt*al(R,Pe,!0,lt/Ve)*x);lt===0?e.moveTo(k(Vt,xo,G),P(Vt,xo,Y)):e.lineTo(k(Vt,xo,G),P(Vt,xo,Y))}}}},kn=Math.max(.3,Math.min(2.4,1.4/U));for(const _e of Qe?[!1,!0]:[!1]){const Pe=_e?C.jointForce:1;ke(_e),e.lineWidth=(_e?kn*.6:kn)+1.4,e.strokeStyle=Jt($.clair,$.lisere*Pe*W*f),e.stroke(),e.lineWidth=_e?kn*.6:kn,e.strokeStyle=Jt($.sombre,.95*Pe*W*f),e.stroke()}}if(S.length&&!Z()){const F=p.age*q,R=Array.from({length:kw*Ku},()=>[]);let U=0,O=0;const W=(Y,ee,le,V)=>{const j=Math.max($.proche,ee);V.push(k(Y,j,U,le),P(Y,j,O,le))};for(const[Y,ee,le,V,j]of S){U=V,O=j;const X=(ee+.5)*A+p.tour,te=Math.pow(Math.max(0,1-le/$.loin),1.2)*.45*$.brume;for(let ie=0;ie<$.filets;ie++){const pe=_r(Y,ee,20,ie),ve=_r(Y,ee,21,ie),Qe=_r(Y,ee,22,ie),Ve=(F*.42+ie/$.filets+Qe)%1,ke=.42*Math.sin(Math.PI*Ve)*te*Math.min(1,le/3);if(ke<_N)continue;const kn=Math.max(.8,Math.min(3.5,5/le))*(.6+ve),_e=[];for(const on of[Math.max(0,Ve-.05),Ve])if(on<.72){const zt=kt(on/.72);W(X+(pe-.5)*A*5*(1-zt),le+(ve*1.6-.3)*x*5*(1-zt),.97,_e)}else{const zt=(on-.72)/.28;W(X+(Qe-.5)*A*.8*zt,le+(Qe-.5)*x*zt,1+zt*.9,_e)}if(Math.hypot(_e[2]-_e[0],_e[3]-_e[1])<1)continue;const Pe=Math.min(kw-1,Math.floor(ke/Lw)),nn=Math.min(Ku-1,Math.floor(kn/1.4));R[Pe*Ku+nn].push(..._e)}}e.lineCap="round",e.strokeStyle=Jt($.brumeTeinte,1);const G=e.globalAlpha;R.forEach((Y,ee)=>{if(Y.length){e.globalAlpha=G*f*(Math.floor(ee/Ku)+.5)*Lw,e.lineWidth=(ee%Ku+.5)*1.4,e.beginPath();for(let le=0;le+3<Y.length;le+=4)e.moveTo(Y[le],Y[le+1]),e.lineTo(Y[le+2],Y[le+3]);e.stroke()}}),e.globalAlpha=G,e.lineCap="butt"}const I=n2(p,m),B=IN(p,Z()),_=e.globalAlpha;if(e.globalAlpha=_*B*f,B>0&&(o?.zephyr??!0)){const F=Z(),R=UN(p,I.r,F||p.chute>=0),U=I.x+R.x,O=I.y+R.y,W=I.r,G=()=>o2(e,U,O,W,{balle:p.balle,w:Sv(p),contact:Pm(p.roulis),lisere:p.eclair>0?xv:Ye});o?.balle?o.balle(e,U,O,W,G):G()}e.globalAlpha=_,e.restore()}const Df=Math.PI*2,BE=(e,t,n)=>Math.max(t,Math.min(n,e)),up=e=>{const t=BE(e,0,1);return t*t*(3-2*t)};function QN(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function dM(e,t,n,o=!1){const r=Xn(n);return fq(o?Math.min(e,wL):e,t,{x:r.cx,y:r.cy})}function jN(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Xn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Fn)*q;return{...a,couvre:!0,decal:Sw(e,n,o),ciel:c}}case"retour":{const c=Math.max(0,e.gcRetour)*q,l=Sw(e,n,o);if(o)return{...a,fondu:BL(c),decal:l};const f=kc(c),d=dM(f,t,n,!1).r,h=d>0?RL(c,d,Hv(oe.boule))/d:0;return{...Ew(f,t,n,i,a,r,h,!1,!0),decal:l}}default:return Ew(e.gcT,t,n,i,a,r,1,o)}}function Ew(e,t,n,o,r,s,i,a=!1,c=!1){const l=jo(e),f=dM(e,t,n,a),d=i!==1?{...f,r:f.r*i}:f,h=a?l.entree:0,p=Math.hypot(t.w,t.h)/2,m=c&&d.r>0?1:d.r>0?(1-up((d.r-.85*p)/(.25*p)))*LL(e)*(1-l.entree):0;return{...r,sphere:d.r>0?d:null,echelle:d.r/Ed(t,o),couvre:h>=1||d.r>0&&QN(d,t),fondu:h,anneau:Math.min(1,nc.anneau*m*(1+s))*i,largeur:Lt.point.contour*t.h/se.ecranRef*i,fil:nc.fil*(1-up(l.entree/.6))*i}}function Sw(e,t,n){const o=e.gcTube,r=o?Tf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Fn)*q*$.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const Pw={w:1,h:1};function GN(e,t,n){const o=Tf(t,Pw),r=Tf(n,Pw);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function FE(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=nc.pluie;return up((e.gcT*q-t)/(n-t))}case"retour":{const t=kc(Math.max(0,e.gcRetour)*q);if(t>=os)return 1;const[n,o]=nc.pluie;return up((t*q-n)/(o-n))}default:return 1}}function hM(e=u){return e.gcPhase!=="none"}const Zu=3;function zN(e=u,t=null){const n=o=>Math.round(BE(o,0,1)*8)*Zu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Zu]:FN(lp-1,e.gcT)?[3*Zu]:[];case"tube":case"choix":return[Zu];case"retour":{const o=Math.max(0,e.gcRetour)*q;return[2*Zu,n(o/Xe.fermeture[1])]}default:return[]}}const $E=[1024,512,256,128,64];let Oo=null,b0=null,fp="",Kl=[],n1="",el=null,dp=null;function pM(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(NN(e,{x:0,y:0},r)))}function*VN(e,t,n){const o=[];let r=null;for(const s of $E){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);pM(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,Df),a.fill(),r=i,o.unshift(i),yield}IE(Kl),Kl=o}function IE(e){for(const t of e)t.width=0}function JN(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==fp&&(fp=r,n1="",el=null,b0=SN(e,t.w,t.h,o)),b0){const a=b0.next();a.done&&(Oo=a.value,b0=null);return}if(!Oo||!n.sphere)return;const s=Ed(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==n1&&(n1=i,el=VN(Oo,n.fond,s)),el&&el.next().done&&(el=null)}function WN(){Oo=null,b0=null,fp="",IE(Kl),Kl=[],n1="",el=null}function HN(e,t,n,o,r=0){if(u.gcPhase==="none")return fp&&WN(),dp=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=jN(u,s,i,Z(),r);return a&&JN(e,s,a),a?.couvre||(dp=null),a}function _E(e,t,n,o,r,s,i,a){Oo?(pM(Oo,n,o,t.fond,t.decal),e.fillStyle=Oo.motif):e.fillStyle=Re.fond,e.fillRect(r,s,i,a)}function qE(e,t,n){e.fillStyle=Re.fond,e.fillRect(0,0,t,n)}function YN(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(PE(t.ciel,n,o)?.eclat??0)>.01,i=ZN(t,n,o,s);i===dp&&!s||(dp=i,_E(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&DN(e,t.ciel,0,0,n,o))}const Tw=new WeakMap;let XN=0;const KN=e=>{let t=Tw.get(e);return t===void 0&&Tw.set(e,t=++XN),t};function ZN(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,Oo?KN(Oo):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function eQ(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Kl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=$E[0]&&!Kl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,Df),Oo&&!c?(pM(Oo,s,t.echelle,t.fond,t.decal),e.fillStyle=Oo.motif):e.fillStyle=Re.fond,e.fill()}if(t.anneau>.004&&tQ(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+nc.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,Df),e.lineWidth=nc.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,_E(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function tQ(e,t,n,o){const[r,s,i]=nc.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,Df),e.arc(t.x,t.y,t.r,0,Df,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const nQ="nom-juste",$s=1200,Zl=1e3;function oQ(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function rQ(){return{x:N.origine.x,y:N.origine.y,w:u.width,h:u.height}}function aa(e=u.gcT,t=Z()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=e0.get(o);if(r)return r;const s=dM(e,oQ(),rQ(),t);return e0.size>=sQ&&e0.delete(e0.keys().next().value),e0.set(o,s),s}const sQ=8,e0=new Map;function Kr(e=u.gcT,t=Z()){const n=aa(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const iQ=2;function Eo(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function mM(){const e=Xn({x:0,y:0,w:u.width,h:u.height});return Ed(Eo(),{x:e.cx,y:e.cy})}function gM(e=Z()){return{sphere:t=>Kr(t,e),rFin:mM(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function aQ(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const OE=Math.round(ze.de*go),UE=Math.round(Lt.duree*go)-OE,di=[0,1,2].map(e=>Lt.calme+e*(Lt.onde.fin+Lt.entre)-(e===2?Lt.point.monte:0));function NE(e){for(let t=0;t<di.length-1;t++)if(e<di[t]+Lt.onde.fin)return di[t];return di[di.length-1]}function cQ(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-NE(t)}const Dw=Math.atan(Math.PI)/Math.PI,lQ=1/(Math.sin(Math.PI*Dw)*Math.exp(-Dw));function uQ(e,t,n){const o=Lt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function o1(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Lt.onde.queue||t<=0)return 0;const o=e.creux*lQ*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function QE(e,t,n=Lt.onde.couture){const o=[],r=Math.max(0,e.R-Lt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=o1(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=o1(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=o1(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const z0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};di[1]+Lt.onde.fin;function fQ(e,t=Lt.point.coeurAcoup){const n=Lt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*z0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*z0(e/n.monte):t+(1-t)*z0((e-n.monte)/n.retombe)}function dQ(e,t,n=!1){const o=Lt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<OE?UE+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=z0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*z0(s/o.grandit),c=NE(s),l=c===di[di.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*fQ(s-c,l)}}function hp(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16,a=s.textTransform==="uppercase"?n.toLocaleUpperCase("fr"):n,c=parseFloat(s.letterSpacing)||0;return{texte:a,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,couleur:s.color,...c?{espace:c}:{},x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function jE(e,t,n=0){const o=[...e];let r=0;return o.map((s,i)=>{const a=t(o.slice(0,i+1).join("")),c={x0:r+i*n,x1:a+i*n,signe:s};return r=a,c})}function yM(e,t,n=0){return t(e)+Math.max(0,[...e].length-1)*n}function hQ(e,t,n,o=0){const r=t-yM(e,n,o)/2;return jE(e,n,o).filter(s=>s.signe.trim()).map(s=>({x0:r+s.x0,x1:r+s.x1}))}function GE(e){return e.map((t,n)=>({x0:n===0?-1e6:(e[n-1].x1+t.x0)/2,x1:n===e.length-1?1e6:(t.x1+e[n+1].x0)/2}))}function zE(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function pQ(e){return[...e].filter(t=>t.trim()).length}function r2(e){return e*zi.pas}function VE(e,t){return 1-JE((t-e)/zi.fond)}function bM(e){return e+zi.fond+zi.brille}function mQ(e){const t=yo;return bM(r2(Math.max(0,e-1)))+t.disperse*(1-t.ecart)}function Rw(e,t){const n=hp(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const JE=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function gQ(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=yo,s=r2(e),i=1-VE(s,t),a=JE((t-bM(s))/(r.disperse*(1-r.ecart)));return{part:a,eclat:1-a,alpha:i*(o?1-a:1)}}function yQ(e,t){const n=Math.max(0,Math.min(1,t)),o=yo.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function bQ(e,t,n,o){const r=Math.max(e.corps,(n-t)*o.large);return{x:(t+n)/2-r/2,y:e.y-o.haut*e.corps,w:r,h:(o.haut+o.bas)*e.corps}}function xQ(e,t){const n=Math.max(0,Math.min(1,(e-(1-t))/Math.max(1e-6,t)));return 1-n*n*(3-2*n)}function vQ(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const MQ={beta:0,el:re.regard};function WE(e){return{beta:re.tour.cote*e,el:re.regard*(1-e)}}const s2=(e,t,n)=>Math.max(t,Math.min(n,e)),ja=e=>{const t=s2(e,0,1);return t*t*(3-2*t)};function HE(e,t=!1){const n=e.traces.map(o=>kv(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const xM=e=>e.sortie<0?-1/0:e.sortie*q,vM=re.parait+re.couche+re.coucheEn;function wQ(e,t=!1){const n=xM(e);return t?n>=vM?1:0:ja((n-re.parait-re.couche)/re.coucheEn)}const AQ=.12;function CQ(e,t,n=!1){const o=xM(e);if(n)return o>=vM?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-re.parait;return i<0?{part:0,alpha:0,marques:0}:{part:1,alpha:1,marques:ja(i/re.vient)}}const r=o-re.parait-AQ-(t-1)*re.decale,s=ja(r/re.vient);return{part:ja((r-re.vient*.6)/re.ecrit),alpha:s,marques:s}}function kQ(e){return xM(e)>=vM}function Bw(e,t,n,o=MQ){return YE(o)(e,t,n)}function YE(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Ra(e){const t=re.carte,n=e.y+re.haut+t.dessus,o=Math.max(t.hMin,e.h-re.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const Fw=new WeakMap,LQ=24;function EQ(e,t,n,o=0){let r=Fw.get(e);r||Fw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=WE(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=Bw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=Bw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*re.carte.remplit/Math.max(y-g,1),n*re.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=LQ&&r.clear(),r.set(s,f),f}function XE(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*ja(e.bascule*q/re.carte.bascule))-e.glisse}function ca(e,t,n){const o=re.carte,r=Ra(n),s=t-XE(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=EQ(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function SQ(e,t,n,o,r){const s=re.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=i2(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const C of f)h.push(l(C,C.z),l(C,d));const p=h.reduce((C,L)=>C+L[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y=C=>{const L={x:m-o/2,y:g+C,w:o,h:r},k={x:m-C-o,y:g-r/2,w:o,h:r},P={x:m+C,y:g-r/2,w:o,h:r},S={x:m-C-o,y:g+C*.6,w:o,h:r},T={x:m+C,y:g+C*.6,w:o,h:r},I={x:m-o/2,y:g-C-r,w:o,h:r},B={x:m-C-o,y:g-C*.6-r,w:o,h:r},_={x:m+C,y:g-C*.6-r,w:o,h:r},F=p?[k,S,P,T]:[P,T,k,S],R=p?[B,_]:[_,B];return[L,...F,I,...R]},b=n.boite,M=re.carte.numero.marge*i;let x=y(a)[0],A=1/0;const w=[[a,c],[a,0],[a+s.ecart*i,c],[a+s.ecart*i,0]];for(const[C,L]of w)for(const k of y(C)){let S=k.x<b.x+M||k.y<b.y+M||k.x+k.w>b.x+b.w-M||k.y+k.h>b.y+b.h-M?1e3:0;for(const[T,I]of h)T>k.x-L&&T<k.x+k.w+L&&I>k.y-L&&I<k.y+k.h+L&&S++;if(S===0)return k;S<A&&([x,A]=[k,S])}return x}function KE(e){const t=re.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function i2(e,t,n){const o=e.pts[t],r=e.sols[t],s=YE(WE(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function PQ(e,t,n,o){const r=ca(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const MM=e=>e.pts.length;function wM(e,t){const n=s2(Math.round(t),0,MM(e)-1);e.de=XE(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function $w(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===MM(e)-1&&t<0;e.glisse=n?t*re.carte.resiste:t}function TQ(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>re.carte.seuil||Math.abs(t)>re.carte.vite?n<0?1:-1:0;wM(e,e.ici+o)}function pp(e,t,n=e.pan){e.zoom=s2(t,re.zoomMin,re.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function DQ(e,t){const n=s2(e.zoom*t,re.zoomMin,re.zoomMax),o=n/e.zoom;pp(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function RQ(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function BQ(e){pp(e,1)}function ZE(e,t=e.ici){e.verdict>=0||t<0||t>=MM(e)||(e.coche=e.coche===t?-1:t)}function eS(e){return e.verdict<0&&e.coche>=0}function tS(e){return eS(e)?(e.choisi=e.coche,B_()&&(e.iVrai=e.choisi),e.verdict=0,e.ici!==e.choisi&&wM(e,e.choisi),!0):!1}const nS="Quel tunnel as-tu parcouru ?",FQ="Non : c’était celui en vert.";function $Q(e){return e.verdict<0||Pr(e)||e.cache?"":FQ}function Pr(e){return e.choisi>=0&&e.choisi===e.iVrai}function IQ(e,t){wM(e,e.ici+t)}function _Q(e){e.verdict>=0||(e.coche>=0?tS(e):ZE(e))}function qQ(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=re.carte.bascule&&(e.bascule=-1)}function OQ(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/re.encre)}const UQ=re.eclatFaux.monte+re.eclatFaux.tient+re.eclatFaux.descend,Zy=Math.max(2,Math.ceil(UQ/q));function oS(e){const t=re.eclatFaux,n=e.verdict*q;return n<t.monte?ja(n/t.monte):n<t.monte+t.tient?1:1-ja((n-t.monte-t.tient)/t.descend)}function NQ(e,t=!1){return e.verdict<0||Pr(e)?0:t?1:oS(e)}function a2(e,t=!1){return e.cache&&!t&&Pr(e)}function rS(e,t=!1){return Pr(e)?{k:QQ(e,t),juste:!0}:{k:NQ(e,t),juste:!1}}function QQ(e,t=!1){return e.verdict<0||!Pr(e)?0:a2(e,t)?oS(e):1}function sS(e){return e.verdict>=0&&!Pr(e)&&!e.cache}function iS(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&sS(e)?1:.45,faux:t===e.choisi&&!Pr(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const at=Dt.depart.etoiles,Yt=Dt.depart.carte,Uo=Math.PI*2,pr=(e,t)=>(e%t+t)%t,Rf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Te=12;function aS(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=Xn(t),a=$.cases,c=Uo/a,l=$.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of t2(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=zr(e,g),A=C=>!!x&&x.trous[pr(C,a)]===1,w=Math.pow(Math.max(0,1-y/$.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const L=e.tour+(C+.5)*Uo/l.n;if(A(Math.floor(pr(L-e.tour,Uo)/c)))continue;const[k,P]=Ri(m,y),[S,T]=Ri(m,b),I=Math.hypot(h(L,b,S)-h(L,y,k),p(L,b,T)-p(L,y,P)),B=Math.max(1,Math.round(I/at.ligne));for(let _=0;_<B;_++){const F=(_+Q(Te,g,C,_))/B,R=1/(1/y+(1/b-1/y)*F),[U,O]=Ri(m,R),W=h(L,R,U),G=p(L,R,O);d(W,G)&&f.push({x:W,y:G,force:w,ligne:C,z:R})}}}return f}function jQ(e,t,n,o=0,r=at.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>Q(Te,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=U0(c.ligne,o)+at.long*Math.min(1,.85*f+.15*Q(Te,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+Q(Te,l,8,0)*n.w,y1:n.y+Q(Te,l,9,0)*n.h,allume:d,depart:d+at.tenue*(.6+.8*Q(Te,l,14,0)),vol:at.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:Q(Te,l,12,0),phase:Q(Te,l,13,0)*Uo}})}function GQ(e,t,n,o,r,s=Math.ceil(at.max/$.paroi.lignes.n)){const{cx:i,cy:a,f:c}=Xn(t),l=$.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=zr(e,f),m=zr(e,f-1),g=w=>!!p&&p.trous[pr(w,l)]===1&&!!m&&m.trous[pr(w,l)]===1,[y,b]=Ri(o,d),M=Math.max(1,Math.round(Uo*c/d/at.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+Q(Te,f,30,w))/M;if(g(Math.floor(C*l)))continue;const L=e.tour+C*Uo,k=i+c*(Math.cos(L)+y)/d,P=a-c*(Math.sin(L)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+pr(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>Q(Te,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+Q(Te,w.i,8,0)*n.w,y1:n.y+Q(Te,w.i,9,0)*n.h,allume:r-.3,depart:r+at.tenue*(.6+.8*Q(Te,w.i,14,0)),vol:at.vol,cadre:!1,force:A,taille:Q(Te,w.i,12,0),phase:Q(Te,w.i,13,0)*Uo}))}function cS(e,t=null){const n=Ra(e),o={boite:{x:n.x,y:n.y,w:n.w,h:n.h},rayon:re.carte.rayon},r=t?.pts[0];if(!t||!r||r.length<2)return o;const s=i2(t,0,ca(t,0,e));return{...o,trace:r.map(i=>s(i,i.z))}}function eb(e){const t=Ud(e),n=e.trace??[],o=[0];for(let i=1;i<n.length;i++)o.push(o[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));const r=n.length>1?o[o.length-1]:0,s=t.long+r;return{long:s,point:i=>{const a=pr(i,1)*s;if(a<t.long||r<=0)return t.point(a/t.long);const c=a-t.long;let l=1;for(;l<o.length-1&&o[l]<c;)l++;const f=n[l-1],d=n[l],h=o[l]-o[l-1],p=h>0?Math.min(1,Math.max(0,(c-o[l-1])/h)):0;return{x:f[0]+(d[0]-f[0])*p,y:f[1]+(d[1]-f[1])*p}}}}function Ud(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=pr(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function Iw(e){return Math.max(8,Math.round(eb(e).long/Yt.etoiles.pas))}function zQ(e,t){return pr(Q(Te,0,35,t)+e*.6180339887498949,1)}function lS(e){return(e.arret?(e.eclat+wv(e.arret,e.fin)+1-e.arret.pas)*q:Dt.etoilesAvant)+Yt.etoiles.arrivee}function VQ(e,t){return Math.max(Yt.etoiles.volMin,t-e)}let ut=null;function JQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=Cv(e);(!ut||ut.tube!==e||ut.cle!==i)&&(ut={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:eb(r).point,graine:a,auMoins:Iw(r),avecTrace:!!r.trace,pris:0,extra:[],ciel:WQ(e)}:null}),ut.cadre&&r?.trace&&!ut.cadre.avecTrace&&(ut.cadre.point=eb(r).point,ut.cadre.auMoins=Iw(r),ut.cadre.avecTrace=!0);const{cx:c,cy:l}=Xn(t),f=$.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>U0(p,a)-U0(m,a)||p-m);for(const p of d){if(ut.lignes.has(p)||o<U0(p,a))continue;const m=aS(e,t,n,p);let g=jQ(m,{x:c,y:l},n,a,Math.ceil(at.max/f));const y=ut.lignes.size>=f-1;ut.cadre&&(g=Mg(ut.cadre,g,y,e,n,o)),ut.lignes.set(p,g)}for(const p of t2(e.avance,e)){if(pr(p.k,$.paroi.joint)!==0||ut.joints.has(p.k)||zC(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=GQ(e,t,n,p,o);ut.joints.set(p.k,ut.cadre?Mg(ut.cadre,m,!1,e,n,o):m)}const h=[];for(const p of ut.lignes.values())h.push(...p);for(const p of ut.joints.values())h.push(...p);if(ut.cadre){const p=ut.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...Mg(p,[HQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function WQ(e){const t=Math.max(at.allume,lS(e)-Yt.etoiles.vol-Yt.etoiles.attend);return Array.from({length:Yt.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:at.allume+(t-at.allume)*Q(Te,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function HQ(e,t,n){return{x0:n.x+Q(Te,e,8,0)*n.w,y0:n.y+Q(Te,e,9,0)*n.h,x1:0,y1:0,xe:n.x+Q(Te,e,8,0)*n.w,ye:n.y+Q(Te,e,9,0)*n.h,allume:t,depart:t+Yt.etoiles.attend,vol:at.vol,cadre:!0,force:1,taille:Q(Te,e,12,0),phase:Q(Te,e,13,0)*Uo}}function Mg(e,t,n,o,r,s){const i=lS(o),a=l=>{const f=e.pris++,d=e.point(zQ(f,e.graine)),h=l.xe===void 0?Yt.etoiles.portee:0,p=l.x0+(r.x+Q(Te,f,37,e.graine)*r.w-l.x0)*h,m=l.y0+(r.y+Q(Te,f,38,e.graine)*r.h-l.y0)*h;return{...l,x1:d.x,y1:d.y,xe:p,ye:m,cadre:!0,force:1,vol:VQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+Q(Te,f,8,0)*r.w,y0:r.y+Q(Te,f,9,0)*r.h,x1:0,y1:0,xe:r.x+Q(Te,f,8,0)*r.w,ye:r.y+Q(Te,f,9,0)*r.h,allume:s,depart:s+.15,vol:at.vol,cadre:!0,force:1,taille:Q(Te,f,12,0),phase:Q(Te,f,13,0)*Uo}))}return c}function AM(e,t,n){const o=BF,r=Math.max(0,Math.min(1,e)),s=pr(t/Uo*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*pr(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function YQ(e,t){const n=Rf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};if(e.cadre&&e.xe!==void 0&&e.ye!==void 0)return XQ(e,e.xe,e.ye,t,n);const o=Rf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/Uo-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=AM(e.taille,e.phase,t);let f=at.r*(.9+.2*r),d=at.calme+(at.vif-at.calme)*r;return e.cadre&&(f+=(Yt.etoiles.r-f)*o,d+=(Yt.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function XQ(e,t,n,o,r){const s=e.depart+e.vol,i=Math.max(e.depart,s-Yt.etoiles.rassemble),a=Math.max(0,Math.min(1,(Math.min(o,i)-e.depart)/Yt.etoiles.eparpille)),c=1-(1-a)*(1-a),l=e.x0+(t-e.x0)*c,f=e.y0+(n-e.y0)*c,d=Rf((o-i)/Math.max(1e-6,s-i)),h=(1-c)*(1-d),p=AM(e.taille,e.phase,o);let m=at.r*(.9+.2*h),g=at.calme+(at.vif-at.calme)*h;m+=(Yt.etoiles.r-m)*d,g+=(Yt.etoiles.vif-g)*d;const y=Math.sin(d*Math.PI)*(e.phase/Uo-.5)*40,b=e.x1-l,M=e.y1-f,x=Math.hypot(b,M)||1;return{x:l+b*d-M/x*y,y:f+M*d+b/x*y,r:m*p.r,alpha:r*e.force*g*p.a,eclat:h}}function CM(e,t=!1){return e<0||t?-1:e*q}function KQ(e,t=!1){if(!e.arret||t)return-1;const n=(wv(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Yt.pose))}function uS(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function ZQ(e){const t=Yt.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Rf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function tb(e){return Rf((e-Yt.trait.de)/Yt.trait.en)}const ej=re.parait,eu=Math.PI*2,mp=$.paroi.lignes.n,ar=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},je=13,Cr=Ce.change;function kM(e,t){return Cr.de+Cr.en*e/Math.max(1,t)}function nb(e,t){return 1-ar((t-e)/Cr.fond)}const LM=Ce.rassemble.de,Nd=Ce.rassemble.de+Ce.rassemble.en,fS=Ce.fin;function Qd(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<fS?o:-1}const tj=LM;function EM(e,t=!1){return!e||e.verdict<Zy||!a2(e,t)?-1:(e.verdict-Zy)*q}function nj(e){return ar((e-Nd)/Ce.trait)}function oj(e){return ar((e-Nd)/Ce.verre.en)}function rj(e){const t=nj(e),n=e>=Nd;return{verre:oj(e),lignes:Array.from({length:mp},()=>t),joint:()=>n,jointEn:()=>n}}function sj(e){return e>=LM}function ij(e){const t=Ce.cartes;return{carte:1-ar((e-Ce.carte.de)/Ce.carte.en),trace:1-ar((e-Cr.de)/Cr.en),marques:1-ar(e/t.marques),pile:1-ar(e/t.rentrent)}}function aj(e){return e<Ce.balle.de?-1:Math.min(1,(e-Ce.balle.de)/(fS-Ce.balle.de))}function cj(e,t,n,o){const r=uS(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function lj(e){const{de:t}=Ce.balle,{avant:n,haut:o,apres:r}=Ce.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?ar((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function SM(e,t){const n=ca(e,e.ici,t);return{boite:n.boite,rayon:re.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const uj=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function fj(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=i2(e,n,ca(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=Ce.trace.pas*(1-Ce.trace.inegal+2*Ce.trace.inegal*Q(je,M,24,0));c+=x,a.push({x:d+(p-d)*y+(Q(je,M,25,0)-.5)*2*Ce.trace.hors,y:h+(m-h)*y+(Q(je,M,26,0)-.5)*2*Ce.trace.hors,allume:Math.max(0,Cr.de+Cr.en*uj(1-b)-.12),taille:Q(je,M,20,0),phase:Q(je,M,21,0)*eu})}l+=g}return a}function dj(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*Q(je,r,o,n)-(s+t*Q(je,s,o,n)))}function hj(e){const t=$.longueur,n=$.paroi.joint,o=Math.ceil((e+$.proche)/t/n)*n,r=Math.floor((e+$.loin)/t),s=[];for(let i=o;i<=r;i+=n)s.push(i);return s}function pj(e,t,n,o,r){const s=e/Math.max(1,t),i=a=>(a%s+s)%s+n*Q(je,a,r,o);return Array.from({length:e},(a,c)=>c).sort((a,c)=>i(a)-i(c)||a-c)}const dS=pj(Ce.tour.morceaux,Ce.tour.departs,Ce.tour.mele,0,27),ob=Q(je,0,35,0);function mj(){const e=[];return dS.forEach((t,n)=>e[t]=kM(n,Ce.tour.morceaux)),e}function hS(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=gj(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return GE(t)}function gj(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function pS(e){return Math.min(zi.pas,Cr.en/Math.max(1,e-1))}function mS(e){const t=(r,s)=>{const i=[];return dj(r,e.reglage.mele,0,s).forEach((a,c)=>i[a]=kM(c,r)),i},n=e.lettres.length||e.reglage.morceaux,o=pS(n);return{texte:Array.from({length:n},(r,s)=>Cr.de+r2(s)*(o/zi.pas)),cadre:t(e.reglage.cadre,e.slot+1)}}function yj(e){const t=mS(e),n=hS(e),o=(l,f)=>Cr.fond*.6*Q(je,l,f,e.slot),r=pS(e.lettres.length||e.reglage.morceaux)/zi.pas,s=e.points.map((l,f)=>{const d=t.texte[zE(n,l.x)];return{...l,allume:d+zi.fond*.6*r*Q(je,f,36,e.slot),depart:d+(bM(d)-d)*r}}),i=Ud(e.plaque.cadre),a=e.reglage.cadre,c=Ce.trace;for(let l=0,f=0;l<i.long;f++){const d=l/i.long,h=i.point(d),p=t.cadre[Math.min(a-1,Math.floor(d*a))]+o(f,41);s.push({x:h.x+(Q(je,f,37,e.slot)-.5)*2*c.hors,y:h.y+(Q(je,f,38,e.slot)-.5)*2*c.hors,taille:Q(je,f,39,e.slot),phase:Q(je,f,40,e.slot)*eu,allume:p,depart:p+Ce.brille}),l+=c.pas*(1-c.inegal+2*c.inegal*Q(je,f,42,e.slot))}return s}const bj={trace:[],tete:[]};let qc=null;function gS(e,t,n,o,r=bj,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(qc&&qc.tube===e&&qc.cle===a&&qc.sources===r)return qc.etoiles;const c=Cv(e),l=Ud(o).point,f=Dt.depart.carte.etoiles,d=Math.ceil(Dt.depart.etoiles.max/mp),h=[],p=(C,L)=>({i:C,x0:0,y0:0,cible:L,de:"tour",allume:0,depart:0,arrivee:Nd,r0:f.r,a0:f.vif,taille:Q(je,C,3,0),phase:Q(je,C,4,0)*eu});for(let C=0;C<mp;C++){let L=aS(e,t,n,C);if(L.length>d){const k=d/L.length;L=L.filter((P,S)=>Q(je,C*10007+S,5,0)<k).slice(0,d)}L.forEach((k,P)=>h.push(p(C*10007+P,{ligne:C,z:k.z})))}const m=h.slice(),g=Ce.rond.etoiles;for(const C of hj(s))for(let L=0;L<g;L++){const k=1e6+(C&4095)*1009+L;h.push(p(k,{rond:C,u:(L+Q(je,k,8,0))/g}))}const y=Ce.tour,b=h.slice().sort((C,L)=>Q(je,C.i,29,c)-Q(je,L.i,29,c)||C.i-L.i);b.forEach((C,L)=>{const k=Math.min(y.morceaux-1,Math.floor(L*y.morceaux/b.length)),P=dS[k],S=l(ob+(P+Q(je,C.i,28,c))/y.morceaux);C.x0=S.x,C.y0=S.y,C.allume=kM(k,y.morceaux)+Cr.fond*.6*Q(je,C.i,2,c),C.depart=C.allume+Ce.brille});const M=[],x=(C,L)=>m[Math.floor(Q(je,C,L,c)*m.length)%m.length];m.length&&r.trace.forEach((C,L)=>{M.push({...x(L,22),i:2e6+L,x0:C.x,y0:C.y,de:"trace",allume:C.allume,depart:C.allume+Ce.brille,r0:f.r,a0:f.vif,taille:C.taille,phase:C.phase})}),m.length&&r.tete.flatMap(C=>yj(C)).forEach((C,L)=>{M.push({...x(L,23),i:3e6+L,x0:C.x,y0:C.y,de:"tete",allume:C.allume,depart:C.depart,r0:yo.eclat.r,a0:1,taille:C.taille,phase:C.phase})});const A=Ce.rassemble.portee,w=[...h,...M].map(({i:C,...L})=>({...L,xe:L.x0+(n.x+Q(je,C,30,c)*n.w-L.x0)*A,ye:L.y0+(n.y+Q(je,C,31,c)*n.h-L.y0)*A}));return qc={tube:e,cle:a,sources:r,etoiles:w},w}function xj(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=Xn(t),a="ligne"in o?o.z:Math.max($.proche,Math.min($.loin,o.rond*$.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Ri(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*eu/mp:e.tour+o.u*eu;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/$.loin),1.2)}}function yS(e,t,n,o,r=e.arrivee){const s=Dt.depart.etoiles,i=ar((t-e.allume)/Math.max(.05,Math.min(.3,e.depart-e.allume))),a=ar((t-r)/Ce.fond);if(i<=0||a>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,pris:0};const c=Math.max(e.depart,Math.min(LM,r-.001)),l=Math.max(0,Math.min(1,(Math.min(t,c)-e.depart)/Ce.rassemble.eparpille)),f=1-(1-l)*(1-l),d=e.x0+(e.xe-e.x0)*f,h=e.y0+(e.ye-e.y0)*f,p=Number.isFinite(r)?ar((t-c)/Math.max(1e-6,r-c)):0,m=AM(e.taille,e.phase,t);let g=e.r0+(s.r*.9-e.r0)*f,y=e.a0+(s.calme-e.a0)*f;g+=(s.r-g)*p,y+=(s.vif-y)*p;const b=Math.sin(p*Math.PI)*(e.phase/eu-.5)*40,M=n-d,x=o-h,A=Math.hypot(M,x)||1;return{x:d+M*p-x/A*b,y:h+x*p+M/A*b,r:g*m.r,alpha:i*y*m.a*(1-a),eclat:p*(1-a),pris:p}}function bS(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function _w(e,t){return t(hr(e.graine))}function xS(e){return 1+e.chutes+e.refaits}function vS(e,t){const n=xS(t);if(n<=1)return e;const o=xd(e.traces.map((r,s)=>s),hr((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function MS(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function vj(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,MS(e,t)/O1.fondu)}function rb(e){return!e||e.depuis<0}function wS(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1,brise:-1};const o=MS(e,t)-(e.apresUnFaux&&!n?Nd:0),{vient:r,tenue:s,part:i,roule:a}=O1.etiquette,c=xS(e),l=`Essai ${c}`,f=String(c-1);if(o<0)return{texte:l,alpha:0,avant:f,roule:1,brise:-1};if(n){const p=o<s?1:1-(o-s)/i;return{texte:l,alpha:Math.max(0,p),avant:f,roule:1,brise:-1}}if(o>=s)return{texte:l,alpha:0,avant:f,roule:1,brise:o-s};const d=o<r?o/r:1,h=Math.max(0,Math.min(1,(o-a.de)/a.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h),brise:o-s}}const Mj=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],wj=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function PM(e){return e.etape==="meme"?wj:Mj}function qw(e,t){const n=Ps.couleurs;return e==="meme"&&t?n[t]:n[e]}function Aj(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function AS(e){return e!=="retenir"}function c2(e){return e!=="esquiver"}const Cj=1/60,kj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Lj(e,t,n,o=!1){const r=Ps,s=((n-e.debut)*Cj-t*r.entre)/r.allume;return o?s>=0?1:0:kj(s)}const l2=(e,t,n)=>Math.max(t,Math.min(n,e)),Ca=(e,t,n)=>e+(t-e)*n,Bf=e=>{const t=l2(e,0,1);return t*t*(3-2*t)},wg=Math.PI*2,Ej=(e,t)=>(e%t+t)%t,fc=os+Math.round(Ue.zephyr.spirale*se.effondrement/q);function CS(e){return 1-(1-l2((Pt(e)-fc)/(Pt(Fn)-fc),0,1))**2}function Sj(e){const t=jo(e).effondrement,n=Ue.zephyr;return Bf((t-n.rouleDe)/n.rouleEn)}function Ag(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function kS(e){const t=Xn(e);return{...n2({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function Pj(e,t){const n=t.sphere(e),o=kS(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/Yi,s:n}}function Tj(e,t,n){const o=Ue.zephyr,r=kS(n.cadre).r/Yi,s=Bf((Pt(e)-fc)*q/o.retrecit),i=n.sphere(os).r,a=i>0&&n.rFin>i&&t.r>0?l2(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Ca(Ca(1,o.fond,s),r,Bf((a-.25)/.75))}function LS(e,t){const n=Ue.zephyr,o=t.sphere(fc),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=Ej(Math.PI/2-i,wg)+wg*n.tours,l=Dj,f=Math.min(n.prise,l),[d,h]=ES(f,l,l);let p=2*wg*Yr.elan/Yr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const Dj=Math.max(.1,(Pt(Fn)-Pt(fc))*q);function ES(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function Rj(e,t){const n=l2((Pt(t)-Pt(fc))*q,0,e.duree),[o,r]=ES(Math.min(Ue.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Ow(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function TM(e,t,n,o=!1){const r=jo(e);if(e<os||r.entree>=1)return null;const s=Ue.zephyr,i=Sj(e);if(o){const _=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:ML(e),regard:1,alpha:1-r.entree,croise:!0,sx:_.x,sy:_.y}}const a=CS(e),c=n.sphere(e),l=Bf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=LS(t,n),d=Pj(e,n),h=Ca(s.plat,1,a),p=Ca(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+Rj(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=Tj(e,c,n),M=Bf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=_=>Ca(Math.min(Math.max(0,_),x),x,M),C=A.x+w(t.x-A.x),L=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>C&&c.x<L&&c.y>k&&c.y<P){const _=Ow(c,g,y,C,L,k,P),F=n.sphere(fc),R=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),W=Math.min(Math.max(0,A.y+A.h-t.y),x),G=Ow(F,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-W),Y=Ca(Math.max(1,f.d0/G),1,M);S=Math.max(0,Ag(p,-1e9,_*Y,s.borneDouce*M))}const T=Ag(c.x+g*S,C,L,s.borneDouce*M),I=Ag(c.y+y*S,k,P,s.borneDouce*M),B=Ca(1,s.regardTube,r.entree);return{x:T,y:I,echelle:b,roule:i,lisere:l,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const or={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function Bj(e,t,n){const o=e-t<or.memoire,r=e-n<or.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const Fj=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],ps=[];let Tr=null,Uw=!1;function $j(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ij(){Tr||(Tr=document.createElement("canvas"),Tr.className="etincelles",Tr.setAttribute("aria-hidden","true"),document.body.appendChild(Tr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Tr.width!==Math.round(t*e)||Tr.height!==Math.round(n*e))&&(Tr.width=Math.round(t*e),Tr.height=Math.round(n*e));const o=Tr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function _j(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function mn(e,t){return e+Math.random()*(t-e)}function Tn(e,t){const[n,o,r]=SS(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function SS(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function qj(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=or.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,Tn(o,.85*r)),l.addColorStop(.35,Tn(o,.35*r)),l.addColorStop(1,Tn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=or.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,Tn(o,.45*r)),h.addColorStop(1,Tn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,Tn(o,.9*r)),p.addColorStop(1,Tn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function Oj(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+mn(-.4,.4),n+mn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function Nw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function Uj(e,t,n,o){const r=n?1:-1,s=Math.floor(or.debit*o+Math.random());for(let i=0;i<s&&ps.length<or.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?mn(30,48):c==="gerbe"?mn(16,26):mn(or.vieMin,or.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;ps.push({x:e,y:t,vx:d?mn(-.4,.9)*r:mn(1.2,3.4)*r*f,vy:d?h*mn(1.1,2.3)*f:mn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&ps.length<or.max+8){const i=Math.round(mn(34,56));ps.push({x:e,y:t-1,vx:mn(.15,.35)*r,vy:mn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function Nj(e){e.lineCap="round";const t=[];for(let n=ps.length-1;n>=0;n--){const o=ps[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=mn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){ps.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=Nw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(mn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+mn(-.5,.5),vy:o.vy*.5+mn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=Nw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)ps.length<or.max+12&&ps.push(n);e.globalAlpha=1}function PS(e){requestAnimationFrame(PS);const t=Ij();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of Fj){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&_j(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>or.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=Bj(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;qj(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(Oj(t,l,f,o.meche),Uj(l,f,o.bout==="droite",o.meche))}Nj(t)}function Qj(){Uw||$j()||typeof requestAnimationFrame!="function"||(Uw=!0,requestAnimationFrame(PS))}function jj(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function TS(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function DM(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function Gj(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function DS(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function zj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:TS(r,i).trim(),boite:c,st:i})}return t}function u2(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:TS(n,i),boite:s,st:i}}function RS(e,t){if(typeof requestAnimationFrame!="function")return null;const n=zj(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:I,st:B}of n){M.font=DM(B),"letterSpacing"in M&&(M.letterSpacing=Gj(B)),M.fillStyle=B.color;const _=M.measureText(T),F=parseFloat(B.fontSize)||16;M.fillText(T,I.left,DS(_,F,I.top,I.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,L=-1/0,k=1/0,P=-1/0;for(let T=0;T<d;T++)for(let I=0;I<f;I++)(x[(T*f+I)*4+3]??0)<=8||(A.push(I),w.push(T),T<C&&(C=T),T>L&&(L=T),I<k&&(k=I),I>P&&(P=I));if(!A.length)return null;const S=jj(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:L,gauche:k,droite:P,lignes:S}}function BS(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const tu=Ne.fil;function Vj(e,t,n,o,r,s,i,a,c,l){const f=tu.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function Jj(e){const t=tu.effrite;return t.de+e/Math.max(1,tu.points-1)*t.duree}function Wj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<tu.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<Jj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function Qw(e){return e.manges.every(Boolean)}function FS(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/tu.minceEn));return e.larg*(1+(tu.mince-1)*n)}const $S=Math.PI*2;function RM(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function la(e){return Math.abs(RM(e))}function Pc(e){if(RM(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function BM(e){return Math.max(Ue.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function FM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function Hj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function IS(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function $M(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*$S;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function gp(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function Yj(e){return D_(Ue.pas)*e}function _S(e,t){return{parts:Math.max(Ue.partsMin.rond,Math.round($S*e/t)),anneaux:Math.max(Ue.anneauxMin,Math.round(e/t))}}function Xj(e,t,n,o){const{parts:r}=_S(n,o);return $M(e,t,n,Math.max(BM(n),3*r))}function qS(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ue.bougeX*a:0,m=h%s?(i()-.5)*Ue.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function OS(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function Kj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const Zj=1e-6;function eG(e,t){const n=t.length/2,o=RM(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<Zj)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const tG=1e-6,nG=64;function sb(e,t,n,o){const[r,s,i,a]=IS(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of qS(r,s,i,a,c,l,o)){const h=eG(d,e);h.length&&la(h)>tG&&f.push(h)}if(f.length>=n||c*l>=nG)return f;c++,l++}}function oG(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function jw(e,t,n,o){if(Kj(e))return sb(e,t,n,o);const[r,s]=FM(e),i=Math.max(n,Math.round(oG(e)/t)),a=Math.max(Ue.anneauxMin,Math.round(Math.sqrt(la(e)/Math.PI)/t));return OS(r,s,e,i,a,o)}function Gw(e,t,n,o,r){const{parts:s,anneaux:i}=_S(n,o);return OS(e,t,Xj(e,t,n,o),s,i,r)}function f2(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function rG(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||f2(e)&&!e.ar}function sG(e){return f2(e)&&!!e.ar||e.t==="heart"}const IM=2;function yp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function jd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Gd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function iG(e,t,n,o){return aG(e,t,Yj(n),o).map(Pc)}function aG(e,t,n,o){const r=e.y??0,s=Ue.partsMin;if(e.t==="dot"&&!e.ar)return Gw(e.x,r,(e.s??0)*.5,n,o);if(f2(e)&&!e.ar)return jw(US(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Qs(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...qS(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ye,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...sb(f,n,s.forme,o),...sb(d,n,s.forme,o)]}case"bomb":return Gw(e.x,r,jd(e),n,o);case"bombsq":{const i=Gd(e),a=gp(e.x-i,r-i,2*i,2*i,3,Ue.pointsCoin);return jw(a,n,s.carre,o)}default:return[]}}function US(e){return Pc(NS(e))}function NS(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return $M(e.x,t,n*.5,BM(n*.5));case"square":return gp(e.x-n/2,t-n/2,n,n,4,Ue.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return gp(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ue.pointsCoin)}default:return[]}}function cG(e,t){const n=e.y??0;if(f2(e))return[NS(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Qs(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=QS(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ye;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=jd(e);return[$M(e.x,n,o,BM(o))]}case"bombsq":{const o=Gd(e);return[gp(e.x-o,n-o,2*o,2*o,3,Ue.pointsCoin)]}default:return[]}}function QS(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const zw=24,lG=22,ib=[12,21],jS=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ib.join(" ")}${jS.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function GS(e,t,n,o){const r=o/zw,s=a=>t+(a[0]-zw/2)*r,i=a=>n+(a[1]-lG/2)*r;e.moveTo(s(ib),i(ib));for(const[a,c,l]of jS)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const _M=1.2;function Ff(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function zd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function zS(e,t,n,o,r,s,i=Sm.lavis,a=Ti.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Ff(r,i.centre)),f.addColorStop(.75,Ff(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),GS(e,t,n,o),e.fill(),e.globalAlpha=l*s*Ti.opacite,e.strokeStyle=zd(r,Ti.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const uG=(e,t,n)=>e+(t-e)*n,fG=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function zo(e,t,n,o,r,s,i){const a=Ho.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?Ho.obstacle:1),c=(r()-.5)*2*Ho.ecart,l=Ho.loin*s*(.4+.6*r()),f=(r()-.5)*2*Ho.tourne,d=n*q/Ho.grandit,h=i===void 0?1:Ho.grain*uG(Ho.petit,1,fG(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function VS(e){return!1}function JS(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Ho.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function dG(e,t){return 0}function Vw(e,t){return 0}function bo(e){return e/se.ecranRef}const vi=Ue.obstacles;function Bi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function $u(e,t){if(e.t==="couloir")return Qs(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ye;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function WS(e,t,n){return $u(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function hG(e,t){let n=1/0;for(const[o,r,s,i]of $u(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function Jw(e,t,n){let o=n?1/0:-1/0;for(const r of $u(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function pG(e,t,n){return $u(e,n).every(o=>o[2]<=t)}function Vs(){const e=Kr(Se,!1),t=N.origine,n=N.largeur||u.width,o=N.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Gv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function Vd(e,t,n){return dc(e,t+e.ox,n+e.oy)}function dc(e,t,n){return bL(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const ab=3;let Lh=null;function mG(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Lh&&Lh.cle===o)return Lh.t;const r=Math.max(1,Math.ceil(n/ab)),s=[];for(let a=0;a<=r;a++)s.push(Vd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ue.bordNoir*s.length)-1)];return Lh={cle:o,t:i},i}function Ww(){return u.gcPhase!=="montee"||u.gcT<Se?!1:u.gcT>=mG(Vs())}function gG(e,t,n){const o=[];for(const[r,s,i,a]of $u(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/ab)),p=Math.max(1,Math.ceil((d-l)/ab));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function yG(e,t){let n=1/0;for(const[r,s,i,a]of $u(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=ze.proche*j_(n-zv(t.H),t.dmax);return W_(o)}function bG(e,t,n=u.gcT,o=!1,r=0){const s=yG(e,t);if(s>n+r)return s;const i=gG(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=Vd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function dl(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Bi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Bi(e):Bi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function HS(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?dl(e,"palit",o,o,n):rG(e)?dl(e,"fendu",o,-1,n):sG(e)&&!(e.t==="heart"&&e.rare)?dl(e,"entier",o,-1,n):dl(e,"palit",o,o,n)}function YS(e){if((e.t==="bomb"||e.t==="bombsq")&&yp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function xG(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||YS(o),!o.gc)){if(!WS(o,e,t)){o.dead=!0;continue}o.gc=HS(o,n,!1)}}function vG(e,t,n){YS(e),t.x0=e.x,t.y0=Bi(e);for(const o of iG(e,u.height,bo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function XS(){return 1-(1-zs())*Rs()}function cb(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function MG(e){return e.t==="gate"?(e.flash??0)>0?tc:ot:H}function lb(e,t){const n=Kr(u.gcT,!1);return n.r>vi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-vi.margeSphere}function KS(e,t,n,o,r,s,i=0){const a=u.height,c=ZS(t,-o,-r),l=i?c:Hj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=FM(l),h=XS();return u.gcPremier.pieces.push({sorte:"eclat",p:zo(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,bo(a),la(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ne.elan*o,encre:cb(MG(e),h),terne:cb(ot,h),trait:i}),!0}function wG(e,t,n,o,r){const s=XS(),i=cb(Ru,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:zo(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,bo(u.height)),rang:-1,larg:(e.s??0)*_M,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Ti.large})}function AG(e){const[t,n,o,r]=IS(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function ZS(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function CG(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=Vs();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=dl(c,"palit",t,t);else if(WS(c,n,o)&&pG(c,n,o))c.gc=HS(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Bi(c);if(l.px=c.x,l.py=Bi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Xr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=bG(c,a,t,!m,m?Ue.fleches/q:0);m?g-t<=Ue.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ue.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=Jw(c,o,l.sorte==="entier"),p=s&&(hG(c,o)<vi.pres||f>0&&h<vi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Ne.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=vi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&vG(c,l,e);const m=c.x-l.x0,g=Bi(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=ZS(M.poly,m,g),[w,C]=FM(A);if(M.tb===1/0&&t>=l.tb&&(b||Vd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(lb(w,C))M.avale=t;else{const L=KS(c,A,t,f,d,e);M.cache=L?t+Ne.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=vi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!kG(c,l,t,f,d,e)&&f>0&&Jw(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Xr(c))&&(c.flash=(c.flash??0)-1)}function kG(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*_M/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(lb(e.x,i)?t.avale=n:(wG(e,n,e.x-o,i-r,s),t.cache=n+Ne.relais),!0)}const a=US(e);return AG(a)?(lb(e.x,i)?t.avale=n:(KS(e,a,n,o,r,s,e.ar?IM:0),t.cache=n+Ne.relais),!0):!1}function LG(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=dl(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function EG(){for(const e of u.obs)e.gc&&(Xr(e)?e.dead=!0:delete e.gc)}function SG(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function qM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/vi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Ne.palit)):1}function PG(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/vi.avale))}function e9(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ue.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const $f=(e,t,n)=>Math.max(t,Math.min(n,e)),hl=(e,t,n)=>e+(t-e)*n,OM=e=>{const t=$f(e,0,1);return t*t*(3-2*t)},TG=Math.PI*2,r1=6,Ga=.001,If=.999,DG=Se,Bl=Pt(Ac),t9=Pt(Fn)+ht.reforme/q,RG=Math.ceil(Fn+ht.reforme/q);function ub(e,t=!1){return 0}function BG(e){const t=Pt(e);return t<Bl?t>=qo()?1:0:(1-$f((t-Bl)/(t9-Bl),0,1))**2}function Hw(e,t=!1){return t?0:e>=Ac?1:0}function n9(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const o9=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ht.boite,r=ht.pas,{queue:s,bec:i}=ht.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=$f((d-s)/(i-s),0,1),m=$f(ht.hasard*Q(r1,l,f,0)+(1-ht.hasard)*p,.001,.999),g=n9(DG,Ac,b=>BG(b)>=m),y=Bl+(1-Math.sqrt(m))*(t9-Bl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=Yi,tr:y,an:TG*Q(r1,l,f,1),loin:ht.loin+ht.plusLoin*Q(r1,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of o9){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function FG(e){return[]}const r9=[0,1].map(e=>{const t=ht.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ht.oeilDe+ht.oeilEn*Q(r1,100+e,o,r)});return n});function UM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Mi=2/ht.oeil;function $G(e,t=0){const n=(m,g)=>m+(g-m)*e,o=Yi,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function IG(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function _G(e,t=!1){return[]}function NM(e){const t=jo(e).effondrement;return OM((t-Ue.zephyr.rouleDe-ht.detacheApres)/ht.detacheEn)}function qG(e){const t=ht.rentre/q;return OM((Pt(e)-(Bl-t))/t)}const fb=n9(os,Ac,e=>NM(e)>0);function OG(e,t){const n=Ac-fb+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=TM(fb+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function UG(e,t){const n=$f(t-fb,0,e.long.length-1);return e.long[Math.floor(n)]}function NG(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:hl(e.xs[r],e.xs[s],i),y:hl(e.ys[r],e.ys[s],i)}}const d2=e=>3.5*(1+.75*e);function QG(e,t,n,o){const r=NM(e),s=qG(e);if(r<=.01||s>=If)return null;const i=UG(o,e),a=Yi*t.echelle,c=d2(t.peur)*t.echelle,l=ht.chevauche,f=1-OM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=NG(o,m),[y,b]=n[h];return{x:hl(hl(g.x,y,f),t.x,s),y:hl(hl(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Yw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const s9=2*De.aller+De.tenue,jG=Math.max(s9,De.retard+1);function GG(e){return e<0||e>=s9?0:e<De.aller?Yw(e/De.aller):e<De.aller+De.tenue?1:1-Yw((e-De.aller-De.tenue)/De.aller)}function zG(e){const t=Math.hypot(1,De.haut);return[e*De.portee/t,-.35*De.portee/t]}function bp(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=GG(s),[a,c]=zG(r);return[e+(a-e)*i,t+(c-t)*i]}function i9(e){return e<0?ji:Du}const VG=9;function JG(e){u.smoke.push({x:u.birdX+e*VG,y:u.birdY-2,vx:e*De.elan,vy:-1.6*De.monte,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,pouvoir:e})}function Xw(e,t){return e<0?-1:(e===De.retard&&JG(t),e+1>=jG?-1:e+1)}function WG(){if(u.apercu)return;const e=tM()||op(u.pretBleu,u.slowGauge,u.slowActive),t=nM()||op(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:Xw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:Xw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function QM(){return u.gcPhase==="montee"&&u.gcT>=Se}const _f=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),db=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function a9(){return 1-(1-zs())*Rs()}function c9(e,t,n,o,r,s,i,a){const c=o/2,l=Pc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:zo(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,bo(u.height),la(l)),poly:l,v:0,encre:s,terne:i})}function Kw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const Zw=new Map;function l9(e){const t=Zw.get(e);if(t)return t;const n=Hh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Kw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Kw(c,l,e)})}const s={pas:n,c:r};return Zw.set(e,s),s}function HG(e,t,n=u.gcT,o=Vs(),r=Math.random){const{pas:s,c:i}=l9(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=_f(Qi),d=db(_f(ot),a9());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;Vd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&c9(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function u9(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ne.relais}function YG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!u9(e,n,t))return!1;return!0}function XG(e){return e.porte?_f(tc):e.pouvoir!==void 0?_f(i9(e.pouvoir)):Fv(e.glycine??0)}function KG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Hh.fil!==0)return;const s=t.fil!==void 0?n3(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=XG(t),a=t.pouvoir!==void 0||!!t.porte;c9(e,t.x,t.y,Math.max(Hh.grainMin,Math.min(Hh.grainMax,s)),n,a?i:db(i,o),db(_f(ot),o),r)}let t0=new Uint8Array(64);function ZG(e,t=u.gcT,n=Vs(),o=Math.random){const r=u.smoke;if(!r.length)return;t0.length<r.length&&(t0=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=Vd(n,d.x,d.y)<=t?1:0;t0[f]=h,s+=h}if(!s)return;const i=Z(),a=a9(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=t0[f]===1;if(h&&!i&&KG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>t0[d]!==1)}const ez=O0.bouchee/q;function tz(e=Math.random){u.gcPremier=Pv(),u.gcPremier.heuresEclats=B$(e),u.gcPremier.bandeau=F$(GL(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,Bm,e),nz(u.gcPremier)}function nz(e){const t=Vs(),n=Js(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=dc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>G1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Pd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(u2(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Sd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,dc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>G1?1/0:l}}function f9(){u.gcPremier=Pv()}function oz(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?rz(t,n,e):u.gcPhase==="effondrement"&&bz(t,n,e),u.gcPhase==="montee"&&Mz(t),dz(t,n),QM()&&ZG(t,n),vz(t,n),hz(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of Wj(s,n))uz(t,s,a,i,n,e)}t.fils.some(Qw)&&(t.fils=t.fils.filter(s=>!Qw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+ez>=n&&(o[r++]=i)}o.length=r}function rz(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=cz(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};nu(e,s)||hb(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!nu(e,s)&&Pd(s)&&hb(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&eA(e,t,n,"tawFerveur")}else eA(e,t,n,"tawPauseBtn")}sz(e,t,n),iz(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&h9(e,t,o);for(const o of e.heuresEclats)o===t&&fz(e,t,n)}function sz(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=Pd(i),f=l?u2(l.n,l.i)?.boite:null,d=Js();c=f&&f.width>0?dc(Vs(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!nu(e,i)&&hb(e,t,n,i)}}}function iz(e,t,n){if(e.heuresCoeurs.size)for(const o of hk(Math.max(0,u.lives),jM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Sd(o)?.getBoundingClientRect(),i=Js();r=s&&s.width>0?dc(Vs(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&d9(e,t,n,o)}}function eA(e,t,n,o){const r={sorte:"case",id:o};if(!nu(e,r)){e.aCacher.push({piece:r,des:t});for(const s of g9(r,Js())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:zo(i,a,t,{sorte:"bandeau"},n,bo(u.height))})}}}function Js(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function az(){return aa(u.gcT,!1)}function jM(e){const t=new Set(uO());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function cz(e,t,n){const o=hk(Math.max(0,u.lives),jM(e));return o.length?(d9(e,t,n,o[0]),!0):!1}function d9(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Sd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Js();e.pieces.push({sorte:"coeur",p:zo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,bo(u.height)),rang:o,larg:s.width,couleur:y9(getComputedStyle(r).color)??Ru})}function hb(e,t,n,o){const r=Pd(o);e.aCacher.push({piece:o,des:t});const s=r?u2(r.n,r.i):null;if(!s)return;const i=Js(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:zo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,bo(u.height)),ch:s.ch,police:DM(s.st),couleur:qf(Xi(s.st.color)??ho(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function h9(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ne.fil.vide)return;const f=Js(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(Vj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,az(),bo(N.hauteur),n==="bleue"?ji:Du,N.largeur>0?lz(Vs()):void 0))}const lz=e=>(t,n)=>Math.min(G1,dc(e,t,n));function uz(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=FS(t,r)*Ne.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:zo(a,c,r,{sorte:"cadre"},s,t.s,la(b)),poly:Pc(b),v:0,encre:Xi(t.couleur)??ho(t.couleur),terne:ho(ot)})}function tA(e,t){return Xr(e)||!!e.gc&&t>=e.gc.tb}function fz(e,t,n){const o=Ne.eclats,r=ye/o.mur,s=o.bout*r,i=bo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Bs(x)||tA(x,t)))for(const A of Qs(x,u.height)){const[w,C,L,k]=A.rect;(c(w)||c(L))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Bs(x)||x.bouncy||x.libre||tA(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const L=n()<.5;d=(c(x)&&(L||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Wl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=jd(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Gd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Pc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=zs();e.pieces.push({sorte:"eclat",p:zo(y+N.origine.x,b+N.origine.y,t,{sorte:"bordDeMur"},n,i,la(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ne.elan*m,encre:Fl(ho(H),M),terne:Fl(ho(ot),M)})}function dz(e,t){const n=FG();if(QM()&&ht.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=TM(t,{x:u.birdX,y:u.birdY},gM(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=_u(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=$G(a,c.queue),g=Rs(),y=1-(1-zs())*g,b=Fl(ho(H),y),M=Fl(ho(ot),y),x=Xi(Jl(Is(),g))??ho(H),A=qf(Fl(x,y)),w=bo(u.height),C=(k,P)=>{const S=k*h,T=P*p;return[r+S*f-T*d,s+S*d+T*f]},L=k=>{if(!IG(k.x,k.y,m))return;const[P,S]=C(k.x,k.y),T=P+N.origine.x,I=S+N.origine.y,B=k.s*i/2,_=Pc([-B,-B,B,-B,B,B,-B,B]);let F=0;const R=()=>Q(6,k.i,50,F++);e.pieces.push({sorte:"miette",p:zo(T,I,t,{sorte:"zephyr"},R,w,la(_)),poly:_,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||L(k)}function hz(e,t,n){const o=p9(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&mz(e,t,n,r,o)}function p9(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Sl-1)return null;const n=u.gcCadre,o=N.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=m9(n,e)}function pz(){if(u.gcPhase!=="retour"||Z())return null;const e=u.gcCadre,t=N.origine;if(e&&e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y)return e;const n=D("taw"),o=n?.querySelector(".g-cadre")??null,r=!e&&!!n?.classList.contains("cadre-casse");r&&(o?.style.setProperty("transition","none"),n.classList.remove("cadre-casse"));try{return u.gcCadre=m9(e,u.gcT)}finally{r&&(n.classList.add("cadre-casse"),o?.style.removeProperty("transition"))}}function m9(e,t){const n=N.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:hq),c=e?.encre??(s&&Xi(s.borderTopColor))??ho(H),l=Fl(ho(ot),zs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Js(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=pq(m,Math.max(0,p-a/2),Ne.cadre.pas),y=Vs();d=gq(g,(b,M)=>dc(y,b,M),Sl,EL),e&&(d=yq(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function mz(e,t,n,o,r){const s=Pc(bq(o,r.largeur));e.pieces.push({sorte:"eclat",p:zo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,bo(u.height),la(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function gz(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function nu(e,t){return lO(t)||e.aCacher.some(n=>gz(n.piece,t))}function nA(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function oA(e,t,n){const o=u2(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:DM(o.st),couleur:qf(Xi(o.st.color)??ho(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function g9(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Pd(e),o=n?oA(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Sd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...nA(o,t),rang:e.rang,larg:o.width,couleur:y9(getComputedStyle(n).color)??Ru}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=oA(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...nA(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:qf(Xi(r.borderTopColor)??ho(H)),barres:qf(Xi(r.color)??ho(H))}]}default:return[]}}function yz(e=Math.random){zm();const t=u.gcPremier,n=Js(),o=[],r=d=>{if(nu(t,d))return;const h=g9(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=GL();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ue.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:os+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*se.effondrement/q),fait:!1}))}function bz(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||h9(e,t,r.cote);continue}if(!nu(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:zo(i,a,t,{sorte:"bandeau"},n,bo(u.height))})}}}}function xz(){for(const e of u.gcPremier.restes)e.fait=!0}function vz(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ne.relais?!0:(Gy(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function Mz(e){const t=Math.max(0,u.lives);for(const n of jM(e))n>=t&&wz(e,n,!1)}function wz(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):fO(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Xi(e){return SS(e)}function y9(e){const t=Xi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function ho(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Fl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function qf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const b9=["montee","effondrement","entree","tube","choix","retour"],cr=e=>b9.indexOf(e),Az=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function Cz(){if(!js()){if(u.gcOuverture>=0){++u.gcOuverture>=UE&&Lz();return}!u.gcGarde&&z1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&Lc()),u.flightFrames>=u.gcA&&!Tv(u)&&kz()}}function kz(){js()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&Lc())}function Lz(){js()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=bS(Math.floor(B1("tube")()*2**32)),u.gcTube=h2(),u.gcTube.avance=v9(os),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,tz(),Lc())}function h2(){const e=u.gcEssais??(u.gcEssais=bS(Math.floor(B1("tube")()*4294967296)));let n=_w(e,o=>X5(o,X1.actif,Yr.duree));if(ou()==="retenir"){const o=n.chemin;n=_w({graine:(e.graine^1540483477)>>>0},r=>X5(r,X1.actif,Yr.duree,o))}return AS(ou())||Ev(n),n}function GM(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!c2(ou())?null:(Cg?.tube!==e&&(Cg={tube:e,ch:HE(vS(e,u.gcEssais),!0)}),Cg.ch)}let Cg=null;function ou(){return u.gcQuestion?.mode??null}function zM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=Aj(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&NB(r.mode),n.attend=!1,r.mode==="retenir"){const s=h2();v$(n,s),s.attend=!1,u.gcTube=s}else AS(r.mode)||Ev(n)}const Ez={effondrement:os,entree:wL,tube:Fn};function Sz(e){u.gcPhase=e;const t=Ez[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{xG(),yz(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&Gm(),u.relic&&u.relic.trem===void 0&&Lc(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,qv(.4));break}case"entree":LG(),xz();for(const n of Az)Gy({sorte:"case",id:n});Gy({sorte:"nom"});break;case"tube":{f9(),SG();const n=u.gcTube??(u.gcTube=h2());if(Rm(n,0),n.peur=Ue.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};C$(n,LS(o,gM(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&c2(ou())&&(u.gcChoix=HE(vS(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Fm(),u.birdX=u.width*me.ricochets.arrivee,Zv(),D("tawStick")?.classList.add("on");break}}function x9(e){const t=D("taw");if(!t||t.classList.contains("cadre-casse")===e)return;if(e){t.classList.add("cadre-casse");return}const n=t.querySelector(".g-cadre");n?.style.setProperty("transition","none"),t.classList.remove("cadre-casse"),n&&(getComputedStyle(n).borderTopColor,n.style.removeProperty("transition"))}function pb(){u.gcPhase==="retour"&&pz(),x9(jq(u,Z()))}function Pz(){x9(!1)}function pl(e){for(;cr(u.gcPhase)<cr(e);)Sz(b9[cr(u.gcPhase)+1])}function Tz(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Pr(e)?a2(e,Z())?EM(e)>=tj:t>=Math.max(re.encre+$s/1e3,Dz):Z()?t>=yo.disperse:e.verdict>=Rz}const Dz=mQ(pQ(nS)),Rz=Zy;function rA(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=h2(),n&&(t.ciel=GN(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Qd(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function Bz(){p2();const e=PC*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const Fz=os;function v9(e){return(Pt(e)+1-Pt(Fn))*$.vitesse*q}function $z(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>Fz||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function Iz(){const e=u.gcChoix;if(c2(ou())&&(!e||!Pr(e)))return;const t=IC;u.mult=Math.max(u.mult,Math.min(t.plafond,u.mult+t.ferveur)),Fu(!0),u.floats.push({x:u.birdX,y:u.birdY-16,t:`✦ ×${u.mult}`,life:66,col:Gi}),u.gcElan=Math.round(t.duree*60),u.lives<Bm&&(u.lives++,JL()),u.slowGauge=1,u.wipeGauge=1}function _z(e){if(!js())return;u.gcT++,$z(),cr(u.gcPhase)<cr("tube")&&(pl(uq(u.gcT).phase),oz(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Rm(u.gcTube,v9(u.gcT)),u.gcTube.peur=kf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=$.chute?rA(!1):(o=Qd(n,u.gcT,Z()))>=0?sj(o)&&e4(t,0):(n?.cartes&&(n.cartes=null),e4(t,e),t.sortie>=0&&pl("choix"),!c2(ou())&&t.sortie*q>=GC&&pl("retour"),u.gcChoix&&qQ(u.gcChoix),Tz()&&(Pr(u.gcChoix)?pl("retour"):rA(!0)))}if(u.gcPhase==="retour"){const n=ep();if(++u.gcRetour,!n&&ep()&&(Iz(),u.invulnTimer=Math.max(u.invulnTimer,me.repit)),u.gcRetour>=wq){Bz();return}}pb()}function qz(e){if(!(!js()||cr(u.gcPhase)>=cr(e))){if(e==="choix"){pl("tube"),pb(),zM("deux",!1),D$(u.gcTube);return}pl(e),p9(),pb()}}const Oz=6;function oue(){!js()||cr(u.gcPhase)>cr("tube")||(cr(u.gcPhase)<cr("tube")&&qz("tube"),zM("deux",!1),T$(u.gcTube,Oz))}function p2(){EG(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,f9(),Zv(),VL(null),D("tawStick")?.style.removeProperty("opacity"),Pz();for(const e of mb)e()}const mb=[];function Iu(e){mb.includes(e)||mb.push(e)}const Uz=5e3,Nz={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};let s1="",i1=null,$l=null,Ro=null,Of=1/0,sA=!1;const n0=new Float32Array(8),Qz=qo();function kg(){Ro&&(Ro.width=0),Ro=null,$l=null,i1=null,s1="",Of=1/0}function jz(e,t){const n=document.createElement("canvas"),o=Math.min(window.devicePixelRatio||1,2);n.width=Math.max(1,Math.ceil(e*o)),n.height=Math.max(1,Math.ceil(t*o));const r=n.getContext("2d");return r?(r.setTransform(o,0,0,o,0,0),qE(r,e,t),n):null}function Gz(e){const t=$l,{i0:n,i1:o}=vL(t,e,Of);if(Of=e,o<=n||!Ro)return;const r=Ro.getContext("2d");if(r){r.save(),r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000",r.strokeStyle="#000",r.beginPath();for(let s=n;s<o;s++){Vv(t,t.ordre[s],n0),r.moveTo(n0[0],n0[1]);for(let i=2;i<8;i+=2)r.lineTo(n0[i],n0[i+1]);r.closePath()}r.fill(),r.lineWidth=1,r.stroke(),r.restore()}}function zz(e,t,n){sA||(Iu(kg),sA=!0);const o=Yn();if(u.gcPhase!=="retour"||n||Yv(o))return s1&&kg(),!1;const r=`${e}x${t}`;if(r!==s1&&(kg(),s1=r),Ro??=jz(e,t),!Ro)return!1;if(!$l){i1??=xL(e,t,aa(Se),Nz,0,Uz);const s=o>=Xe.monde[0];for(let i=i1.next();;i=i1.next()){if(i.done){$l=i.value;break}if(!s)break}}if($l){const s=kc(o);s<Of&&Gz(s)}return!0}function Vz(){return!!Ro&&(!$l||Of>=Qz)}function iA(e,t,n){Ro&&e.drawImage(Ro,0,0,Ro.width,Ro.height,0,0,t,n)}const aA=Math.PI*2,Jz=(e,t,n)=>Math.max(t,Math.min(n,e)),Oc=e=>{const t=Jz(e,0,1);return t*t*(3-2*t)},Eh=se.montee+se.effondrement+se.entree;function Wz(e,t=!1){const n=Pt(e)*q,o=se.montee,r=jo(e).montee,s=lq(e),i=n>=0&&n<Eh,a=1-Oc((n-_c.b)/Math.max(.05,Eh-_c.b)),c=Oc((n-o)/Math.max(.1,_c.milieu-o)),l=(.25*Oc((r-.3)/.7)+.75*c)*a,f=i?vt.noircit*(1-LL(e)):0,d=i?vt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,vt.ondule/3),p=Eh-vt.tourDuree,m=(n-p)/vt.tourDuree,g=m>0&&m<1&&vt.tours>0,y=se.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:vt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:vt.allonge*Oc((n-(_c.milieu-y))/y)*(1-Oc((n-_c.milieu)/Math.max(.1,Eh-_c.milieu))),angle:g?vt.tours*aA*Oc(m):0,vit:g?vt.tours*aA*6*m*(1-m)/vt.tourDuree:0}}function Hz(e,t,n,o,r=vt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function Yz(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}const Xz=Math.PI*2,Uc=Re.fondRgb.join(","),Kz=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function VM(e=u,t=Z()){if(!Kz(e))return null;const n=Wz(e.gcT,t),o=aL(),r=Math.max(0,Math.min(1,(n.t-se.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const xp={copie:0,pose:0,appels:0};function m2(e,t,n){xp.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),xp.appels++}const cA=new WeakMap;function M9(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=cA.get(t);n||(n=document.createElement("canvas"),cA.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),xp.copie+=n.width*n.height,n):null}function w9(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const A9=()=>(N.hauteur||375)/se.ecranRef;function C9(e,t,n,o,r,s,i){const a=A9();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=M9(e);if(!c)return;const l=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=Hz(f,o.y+r,d,s.t,d<vt.onduleFine?vt.bandes/2:vt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),w9(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),m2(e.canvas,c.width,M))}e.restore()}const lA=new WeakMap;function k9(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=lA.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},lA.set(s,i));const a=Math.max(1,Math.round(s.width*vt.traineReduite)),c=Math.max(1,Math.round(s.height*vt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),w9(l,o.x,o.y,-r.vit*.025,1+r.allonge/vt.echos),l.globalAlpha=.24*(1-1/(vt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=vt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),xp.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),m2(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function uA(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function Zz(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=A9();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${Uc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${Uc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${Uc},0)`),e.fillStyle=a,uA(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${Uc},${i})`),c.addColorStop(.6,`rgba(${Uc},${.6*i})`),c.addColorStop(1,`rgba(${Uc},0)`),e.fillStyle=c,uA(e,t,n,o,a)}}function eV(e,t,n,o,r){!o||!r||o.r<=0||(C9(e,t,n,o,0,r,!1),k9(e,t,n,o,r))}function tV(e,t,n){const o=VM();if(!o||!aL().surLeVol)return;const r=aa();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,C9(e,t,n,i,s.y,o,!0),k9(e,t,n,i,o),e.restore()}let x0=!1;function nV(){return x0}function oV(e=document.body){const t=VM(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-Xz*vt.tours)<1e-4){x0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),x0=!1);return}const o=aa(),r=N.largeur,s=N.hauteur,i=Yz(n,o.x,o.y,r,s);x0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,x0=!0}let gb=null,a1=null;function fA(){gb=null,a1=null}const rV=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function sV(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return a1&&fA(),null;const s=u.gcDefile;a1!==s&&(fA(),a1=s);const i=u.gcT,a=n();gb??={d0:t-DE(s,i),s0:e/Aw};const c=gb,l=e/Aw,f=Array.from({length:lp},(h,p)=>$N(p,i,c,s,a)*l),d=i>=lM(lp-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-rV(BN(p,i)):1)}}const yb=Math.PI*2,V0=()=>(N.hauteur||se.ecranRef)/se.ecranRef;function L9(e){const t=aa(0,e);return{x:t.x,y:t.y}}function E9(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function S9(e){if(e)return null;const t=cQ(u);if(t<0||!N.largeur||!N.hauteur)return null;const n=L9(e),o=E9(n.x,n.y),r=uQ(t,o,V0());return r?{o:r,x:n.x,y:n.y,anneaux:QE(r,o)}:null}function dA(e){if(e||u.gcPhase!=="retour"||!N.largeur||!N.hauteur)return[];const t=Yn(),[n,o]=Xe.ricochets;if(t<n||t>o+me.vague.fin)return[];const r={x:u.birdX,y:u.birdY},s=Kr(Se,!1),i=Qm(s,s.r,r,u.height,oe.boule),a=N.origine,c=V0(),l=[];for(const f of $L()){const d=_q(t-f.t,f.force,c);if(!d)continue;const h=i.x+(r.x-i.x)*f.part+a.x,p=r.y+a.y;l.push({o:d,x:h,y:p,anneaux:QE(d,E9(h,p))})}return l}function P9(e){const t=u.gcOuverture>=0?S9(e):null;return t?[t,...dA(e)]:dA(e)}function Lg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const hA=new WeakMap;function iV(e){let t=hA.get(e);return t||(t=document.createElement("canvas"),hA.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function T9(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,yb),o>0&&e.arc(t,n,o,0,yb,!0)}function pA(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),T9(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const L=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),S=Math.min(C,M);if(P-L<.5||S-k<.5)continue;const T=r+(L-r)/h,I=s+(k-s)/h;e.drawImage(t,T*p,I*m,(P-L)/h*p,(S-k)/h*m,L,k,P-L,S-k),m2(e.canvas,(P-L)*p,(S-k)*m)}e.restore()}function D9(e,t,n,o,r,s,i){if(!s.length)return;const a=M9(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];pA(e,a,t,n,o,r,g,0,Lg(o,r,g.a,g.b,t,n))}e.restore();return}const c=iV(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=Lg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)pA(c,a,t,n,o,r,m,m.a,Lg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",T9(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),m2(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function aV(e,t,n,o){const r=Lt.point,s=dQ(u,V0(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,yb);const i=Math.min(1,s.coeur/(r.coeur*V0()));e.lineWidth=2*r.contour*V0()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function cV(e,t,n,o=Z()){for(const r of P9(o))D9(e,t,n,r.x,r.y,r.anneaux,!1)}function lV(e,t,n){const o=N.origine;for(const r of P9(Z()))D9(e,t,n,r.x-o.x,r.y-o.y,r.anneaux,!0)}const uV="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",J0=new Map;function mA(){for(const e of J0.keys())e.style.removeProperty("translate");J0.clear()}function fV(){const e=u.gcOuverture>=0?S9(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){J0.size&&mA();return}const n=t.getBoundingClientRect();for(const o of mo(uV)){let r=J0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},J0.set(o,r),Iu(mA)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?o1(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function dV(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=L9(t);aV(e,n.x-N.origine.x,n.y-N.origine.y,t)}const hV=60,pV=5e3;let JM="",bb=null,tl=null,Or=null,it=null,WM=null,Uf=null,HM="",ru=-1/0,xb=-1/0,za=null,Nf=!1,gA=0,yA=0,bA=!1;const Bo=[],ml=[];function vb(){it&&(it.width=0),it=null,WM=null,Uf=null,HM="",Or=null,tl=null,JM="",bb=null,ru=-1/0,xb=-1/0,za=null,Bo.length=0,ml.length=0}const mV=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function gV(){return mV()&&u.gcT>=Se-hV?!0:(JM&&vb(),!1)}const yV=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function R9(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function xA(e,t,n){it||(it=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);it.width=Math.max(1,Math.ceil(e*o)),it.height=Math.max(1,Math.ceil(t*o));const r=it.getContext("2d");if(!r){it=null;return}r.setTransform(o,0,0,o,0,0),WM=n.peindre(r),Uf=n.teinte,HM=R9(Uf(e/2,t/2)),Or&&rq(Or,n.astres),ru=Se-1,Bo.length=0,ml.length=0}const dn=new Float32Array(8),bV={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};function xV(e,t){const n=Or,{i0:o,i1:r}=vL(n,ru,e);if(ru=e,r<=o||!it)return;const s=it.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=bo(t);for(let a=o;a<r;a++){const c=n.ordre[a];Vv(n,c,dn),s.moveTo(dn[0],dn[1]);for(let y=2;y<8;y+=2)s.lineTo(dn[y],dn[y+1]);if(s.closePath(),!n.envol[c])continue;eq(n,c,dn);const l=(dn[0]+dn[2]+dn[4]+dn[6])/4,f=(dn[1]+dn[3]+dn[5]+dn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=dn[y]-l,h[y+1]=dn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=zo(l,f,d,{sorte:"ciel"},hr(tq(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||Bo.push({p:m,poly:h,couleur:R9(Uf?Uf(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function vV(e){let t=0;for(const r of Bo)r.fin>e?Bo[t++]=r:ml.push(r.p);Bo.length=t;const n=O0.bouchee/q;let o=0;for(const r of ml)r.tb+r.T>e-n&&(ml[o++]=r);ml.length=o}function MV(e,t,n,o){bA||(Iu(vb),bA=!0);const r=u.gcT;if((bb!==u.gcDefile||e!==gA||t!==yA)&&(vb(),bb=u.gcDefile,gA=e,yA=t,JM=`${e}x${t}`),!Or){if(tl||(tl=xL(e,t,aa(Se),bV,rL(ze.envol*ze.densite),pV)),r>=Se){for(let i=tl.next();;i=tl.next())if(i.done){Or=i.value;break}}else if(r!==xb){xb=r;const i=tl.next();i.done&&(Or=i.value)}}return za=r,Nf=o,r<Se||!Or?{pouls:0,peint:!1}:r>qo()&&!Bo.length?(it&&(it.width=0),it=null,{pouls:Vw(),peint:!0}):((!it&&r<=qo()||it&&r<ru)&&xA(e,t,n()),!o&&it&&r>ru&&xV(Math.min(r,qo()),t),vV(r),{pouls:Vw(),peint:!0})}const wV=[...Ss.echos,[0,Ho.opacite]],AV={x:0,y:0,e:0,rot:0,u:0,vers:0},Nc=new Map;function CV(e,t,n,o,r){const s=o.e*(1+Ss.etire*o.u*o.u)*n,i=o.e*(1-Ss.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function vA(e,t,n,o){const r=za;let s=0;for(const i of t){if(o&&(r-i.p.tb<Ss.echoDes*i.p.T||!VS(i.p)))continue;const a=JS(i.p,r-o*i.p.T,n.x,n.y,AV);a&&(s||e.beginPath(),CV(e,i.poly,1,a,0),s++)}return s>0}function MA(){return!Nf&&it?it:null}function kV(e,t,n,o){const r=za??u.gcT;if(qE(e,t,n),it){const s=e.globalAlpha;Nf&&(e.globalAlpha=s*(1-yV((r-Se)/(qo()-Se)))),e.drawImage(it,0,0,it.width,it.height,0,0,t,n),e.globalAlpha=s}return o&&!Nf&&Bo.length&&LV(e,o),WM}function LV(e,t){for(const s of Nc.values())s.length=0;for(const s of Bo){let i=Nc.get(s.couleur);i||(i=[],Nc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Nc)i.length||Nc.delete(s);const n=HM||Bo[Bo.length>>1].couleur,o=e.globalAlpha,r=R_();for(const[s,i]of wV)if(!(s&&!r)){if(e.globalAlpha=o*i,s){vA(e,Bo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Nc)vA(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function EV(){return!Or||za===null?null:Nf?za>=qo():oq(Or,za)}const SV={x:0,y:0,e:0,rot:0,u:0,vers:0},Qf=[...Ss.echos,[0,Ho.opacite]],wA=new WeakMap;function PV(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(O0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=dG(s.p))}return Math.min(O0.poulsMax,e+o*O0.pouls)}function TV(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)OV(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Ne.palit;i<=0||(e.globalAlpha=i,Eg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){BV();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Ds((r-s.p.tb)*q/Ne.efface);if(i<=0)continue;e.globalAlpha=i,Eg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}VS(s.p);for(let i=0;i<Qf.length;i++){const[a,c]=Qf[i];if(a)continue;const l=JS(s.p,r-a*s.p.T,t.x,t.y,SV);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){FV(i,a>0,s,l,f);continue}e.globalAlpha=c,Eg(e,s,l,f)}}$V(e)}e.restore()}function DV(e,t){const n=u.gcCadre,o=u.gcPhase;if(o==="retour"){if(!n||t||Yv(Yn())||!RV(n))return;AA(e,n,-1/0,!1,1);return}const r=u.gcT;if(!n||!n.segs.length||r<Sl||o!=="montee"&&o!=="effondrement"&&o!=="entree")return;const s=t?1-Ds((r-Sl)/(EL-Sl)):1;AA(e,n,r,t,s)}function RV(e){const t=N.origine;return e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y}function AA(e,t,n,o,r){if(r<=0)return;let s=0,i=!1;for(const a of t.segs){if(!o&&a.tb<=n){i=!1;continue}s||e.beginPath(),i||e.moveTo(a.x0,a.y0),a.arc?e.arc(a.arc.cx,a.arc.cy,a.arc.r,a.arc.a0,a.arc.a1):e.lineTo(a.x1,a.y1),i=!0,s++}s&&(e.save(),e.globalAlpha=r,e.lineCap="butt",e.lineJoin="round",e.lineWidth=t.largeur,e.strokeStyle=`rgb(${t.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const YM=Qf.map(()=>[new Map,new Map,new Map]),B9=new WeakMap;function BV(){for(const e of YM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function FV(e,t,n,o,r){const s=_V(n),i=qV(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=YM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&B9.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+Ss.etire*o.u*o.u),d=o.e*(1-Ss.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function $V(e){for(let t=0;t<Qf.length;t++){const n=Qf[t][1],o=YM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=IM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?B9.get(s):void 0;l&&(e.globalAlpha=n*ht.lisereA,e.lineWidth=ht.lisere,e.strokeStyle=l,e.stroke())}}}}function Eg(e,t,n,o){const r=n.e*(1+Ss.etire*n.u*n.u),s=n.e*(1-Ss.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=wA.get(t);i===void 0&&(i=DS(e.measureText(t.ch),t.corps,-t.h/2,t.h),wA.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":zS(e,0,0,t.larg,t.couleur,1,Sm.cueilli,t.bord??Ne.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const Sg=8,CA=new WeakMap,Sh=new Map,IV=512;function _V(e){let t=CA.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},CA.set(e,t)),t}function qV(e,t,n){const o=Math.max(0,Math.min(Sg-1,Math.floor(n*Sg)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Sh.get(s),r===void 0){const i=o/(Sg-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Sh.size>=IV&&Sh.clear(),Sh.set(s,r)}t.crans[o]=r}return r}function OV(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Ne.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=FS(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Tt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],xe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],$t=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function mr(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ki(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Il=1-Zt.part,kA=Math.min(Zt.passage,Zt.part/2),vp={midi:Il/2,crepuscule:Il,minuit:Il+Zt.part/2},Ph=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:vp.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:vp.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Tt(e.haut),bas:Tt(e.bas),encre:Tt(e.encre),soleil:Tt(e.soleil)}));function F9(e){let t=0;for(;t<Ph.length-2&&e>Ph[t+1].h;)t++;const n=Ph[t],o=Ph[t+1],r=mr((e-n.h)/(o.h-n.h));return{haut:xe(n.haut,o.haut,r),bas:xe(n.bas,o.bas,r),encre:xe(n.encre,o.encre,r),soleil:xe(n.soleil,o.soleil,r)}}function Jd(e){return e<=Il?0:Math.min(mr((e-Il)/kA),mr((1-e)/kA))}const $9=Tt("#EEF1F5"),I9=Tt("#1E2947"),UV=xe($9,I9,Zt.haut),NV=xe($9,I9,Zt.horizon),_9=Tt("#141A33");function su(e,t,n,o=0){const r=GV(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:Mb(r.haut,QV,Ot.fonceHaut*o,Ot.encreCiel),bas:Mb(r.bas,jV,Ot.fonceBas*o,Ot.encreCiel),contraste:r.contraste*(1+.15*o)}}const QV=Tt("#0F1426"),jV=Tt("#232B45"),LA=Tt(H);function Mb(e,t,n,o){if(EA(LA,xe(e,t,n))>=o)return xe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;EA(LA,xe(e,t,a))>=o?r=a:s=a}return xe(e,t,r)}function q9(e){return Mb(e,_9,Ot.nuee,Ot.encreMin)}function O9(e,t){return t<=0||e.nuit<=0?e:{...e,haut:xe(e.haut,q9(e.haut),DI(t))}}function GV(e,t,n){const o=F9(e),{trou:r}=t;let s=xe(o.haut,Tt("#F2D6CC"),n*ws.force),i=xe(o.bas,Tt("#F7E4DC"),n*ws.force*.8),a=xe(o.encre,Tt("#5C1A10"),n*ws.encre);s=xe(s,Tt("#D9D7CF"),r*.9),i=xe(i,Tt("#E6E4DD"),r*.7),a=xe(a,Tt("#0B0B07"),r);const c=Jd(e),l=qt.contraste*(1+.6*r)*(1-XM(t))*(1+(Zt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=xe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,UV),bas:f(o.bas,i,NV),encre:f(o.encre,a,_9),soleil:o.soleil,contraste:l,hautJour:s}}function Mp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function EA(e,t){const n=Mp(e),o=Mp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const zV=F9(vp.midi).haut;function wb(e,t){const n=(Mp(e.haut)+.05)/(Mp(zV)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Zt.suit*(1-SA(o)/SA(t))}function SA(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const U9=.28,VV=.163;function N9(e){return 1-Zt.teinte*Math.min(1,Math.max(0,e))}function Is(){const e=Ld(),t=O9(su(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=wb(t,U9)/N9(t.nuit);return Tt(Ye).map(o=>Math.min(255,Math.round(o*n)))}function JV(e,t){const n=((e+t)/Zt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const gr=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function WV(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function XM(e){const{paliDefi:t,paliDedale:n}=qt;return e.defi*(t+(n-t)*(e.dedale??0))}const KM=667,Wd=375,Q9=16,Ba=Math.ceil(Math.max(Q9,he.trait.long)*he.rouge.couchee*1.3)+4,j9=4,HV=Math.max(Q9,he.trait.long*1.5)+4;function YV(e){return 1+he.profondeur*(e-.5)}const XV=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),Ab=10,wp=31,ko=(()=>{const e=Ki(wp),t=Ki(wp+2);return Array.from({length:XV},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:YV(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function KV(){const e=ko.length,t=Ki(wp+1),n=Ki(wp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:G9(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function G9(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:qt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ki(qt.graine+1),allure:qt.allureCalme,largeur:KM,hauteur:Wd,pouvoirs:{bleu:0,rouge:0},pluie:KV(),couloirs:uN(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function Cb(e=Date.now()){const t=e/1e3/qt.duree;kb=Lb!==void 0?Lb:ZV()?vp.minuit:null,N.heure=kb??t%1,N.jours=Math.floor(t)%Zt.lunaison}let kb=null,Lb;function rue(e,t=Date.now()){Lb=e,Cb(t)}function ZV(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function z9(e){const{monte:t,tient:n,retombe:o}=ws;return e<0?0:e<t?mr(e/t):e<t+n?1:1-mr((e-t-n)/o)}function eJ(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||yw()?1:0,dedale:yw()?1:0}}function tJ(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function nJ(e,t){const n=N.hauteur,o=gr[e],r=e3(n)[e].pts,s=K9(t+N.defile*o.vit,X9(e,n))/(n/Wd);return r[Math.min(r.length-1,Math.round(s/2))].y}function oJ(){const e=N,t=Ki(qt.graine+2+u.defisGagnes),n=En.plan,o=[.7,1,1.4][n],r=e.largeur*En.depuis,s=Math.ceil((En.oiseaux-1)/2)*12*o,i=Array.from({length:En.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:nJ(n+1,r-m*En.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(KM*(1-En.depuis)+40+s),l=Math.round(En.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*En.cime,duree:l,oiseaux:i}}function rJ(e,t,n){const o=n-t.rang*En.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=mr(r*3),c=En.serre+(1-En.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(En.battement-1)*l*(1-Math.exp(-o/l))/6,encre:mr(o/14)*mr((e.duree-o)/10)}}function sJ(){const e=N;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=En.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!hM()?oJ():e.fete&&++e.fete.age>En.etale+e.fete.duree&&(e.fete=null)}function iJ(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:qt.allureCalme}function aJ(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function V9(e,t){return{lx:e+2*Ba,ly:t+j9+HV}}function J9(){const e=Math.min(2,N.largeur*N.hauteur/(KM*Wd));return Math.min(ko.length,Math.round(he.gouttes*e*(1+EI())))}function cJ(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function Eb(e,t){return mr((e-t*he.tour)/(1-he.tour))}function lJ(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+Ba+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function W9(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function H9(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function uJ(e,t){let o=0;for(let r=0;r<48;r++)o+=H9(e+(r+.5)/48*t);return o/48}function Pg(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function Y9(){return Math.min(ko.length,Math.ceil(J9()*(1+he.rideaux.part))+Ab)}function fJ(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=aJ();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=cJ(t.image),i=.55+.45*Ek(),a=(Iv()-ne.penteMin)/(ne.penteMax-ne.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=V9(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(lJ(),n.prochainCoup=G9(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Ba)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=J9(),p=uJ(-Ba,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=Y9();for(let b=0;b<y;b++){const M=ko[b],x=Eb(t.pouvoirs.bleu,M.tour),A=Eb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Ba,L=n.coups.length?W9(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*L),P=s+he.ecartPente*.3*M.dp+.9*L,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,I=w*k+A*i*T,B=w*(S-P*k)-A*i*c*T,_=w*(1+he.profondeur*(1.2*M.z-.6))+A,F=B+(x*he.bleu.remonte-_*he.emport)*e,R=n.x[b]+F/l,U=n.y[b]+I/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=I>.01?B/I:0;const O=he.rideaux.part*(H9(n.x[b]*l-Ba)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+Ab/2-b)/Ab))}}function dJ(){const e=N;e.image++;const t=1/(qt.passage*60),n=eJ();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=ws.monte+ws.tient+ws.retombe&&(e.coupAge=-1)),e.allure+=(iJ()-e.allure)*qt.lissage;const o=e.allure*(1-qt.freinDefi*e.etats.defi);e.defile+=o,e.heure=kb??e.heure+1/(qt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Zt.lunaison);const r=hM();LI(Jd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<qt.vols/3600&&!r&&tJ();for(const s of e.vols)s.x-=.35+o*gr[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),sJ(),fJ(o),hN(e.couloirs)}let ss=null;function ZM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function PA(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Th=null;function e3(e){if(Th&&Th.H===e)return Th.plans;const t=Ki(qt.graine),n=gr.map((o,r)=>{const s=WV(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Th={H:e,plans:n},n}const hJ=14,pJ=e=>(30+150*(1-qt.brume))*(e/375),mJ=()=>.06+.3*(1-qt.brume);function gJ(e){return 1+qt.flou*e.flouMul*.5}function yJ(e,t,n){const o=gJ(e),r=ZM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])PA(i,a,h,0,n),i.fill();const c=hJ,l=pJ(n),f=mJ(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])PA(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function bJ(e,t){if(ss&&ss.W===e&&ss.H===t)return ss;const n=ZM(e,t);if(!n)return null;let o=ss&&ss.H===t?ss.masques:null;if(!o){const r=e3(t);o=[];for(let s=0;s<gr.length;s++){const i=yJ(gr[s],r[s],t);if(!i)return null;o.push(i)}}return ss={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},ss}let Dh=null;function xJ(e){if(Dh&&Dh.H===e)return Dh.m;const t=e/Wd,n=e3(e),o={vit:gr.map(r=>r.vit),periode:gr.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Dh={H:e,m:o},o}function X9(e,t){return gr[e].periode*(t/Wd)}const K9=(e,t)=>(e%t+t)%t;function Sb(e,t,n,o,r,s=0,i=1,a=null){const{W:c,H:l,bx:f}=t,d=X9(n,l),h=t.masques[n];f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over",f.clearRect(0,0,c,l),s&&f.setTransform(1,0,0,-1,0,s);for(let p=-K9(o,d);p<c;p+=d)f.drawImage(h,p,0,d,l);if(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-in",f.fillStyle=$t(r),f.fillRect(0,0,c,l),a&&(f.globalCompositeOperation="destination-in",f.drawImage(a,0,0,a.width,a.height,0,0,c,l)),f.globalCompositeOperation="source-over",i<1){const p=e.globalAlpha;e.globalAlpha=p*i,e.drawImage(t.brouillon,0,0,c,l),e.globalAlpha=p}else e.drawImage(t.brouillon,0,0,c,l)}let Tg=null;const Dg=new WeakMap;function vJ(e){if(!Dg.has(e)){if(!Tg){const t=ZM(160,160);if(!t)return null;const n=Ki(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);Tg=t[0]}Dg.set(e,e.createPattern(Tg,"repeat"))}return Dg.get(e)??null}const MJ=Tt(ji),wJ=Tt(Du);function Z9(e,t,n,o){const r=N.pluie,s=Y9(),{lx:i,ly:a}=V9(t,n),c=w=>r.x[w]*i-Ba,l=w=>r.y[w]*a-j9,f=(w,C,L=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*L,P-C)},d=aN(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,ko[w].l*ko[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=FE();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-Eb(y,ko[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:L}=Pg(w);e.lineWidth=L,e.strokeStyle=$t(o,C),e.beginPath();for(let k=0;k<s;k++){const P=ko[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=$t(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=ko[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const L=ko[w],{encre:k,epaisseur:P}=Pg(L.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=$t(o,k*C*S),e.beginPath(),f(w,L.l*L.kz,S),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=xe(o,MJ,he.pigment),x=xe(o,wJ,he.pigment),A=he.bleu.point;e.strokeStyle=$t(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,ko[w].l);e.stroke(),e.fillStyle=$t(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),L=l(w);e.moveTo(C+A,L),e.arc(C,L,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],L=r.rouge[w],k=b(w);if(k<=0||C===0&&L===0||(C===1||L===1)&&k===1)continue;const P=ko[w],S=Pg(P.plan),T=1-C-L,I=xe(xe(o,M,C),x,C<1?L/(1-C):0),B=k*(T*S.encre+C*he.bleu.encre+L*he.rouge.encre),_=P.l*(T*P.kz+L);_>.3&&(e.strokeStyle=$t(I,B),e.lineWidth=T*S.epaisseur+C*.7+L*.9,e.beginPath(),f(w,_),e.stroke()),C>0&&(e.fillStyle=$t(I,B),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function AJ(e,t,n,o){const r=t.k;e.strokeStyle=$t(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function CJ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=rJ(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=$t(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function eP(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/Il));return{sx:e*.72,sy:t*(.42-.22*o+.3*Jd(n)),mx:e*.2,my:t*.2}}function kJ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function LJ(){return!!u.dlLab||hM()||u.gcOuverture>=0}function EJ(){const e=Z()?0:z9(N.coupAge),t=su(N.heure,N.etats,e,Ld());return[...t.bas,...t.encre,255*XM(N.etats),...zN(u,EV())]}function SJ(e){return e<.7?mr(e/.7):mr((1-e)/.3)}function tP(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function Pb(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=tP(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,$t(r,.55*qt.brume*SJ(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function PJ(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),Z9(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function TJ(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=tP(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),Pb(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function nP(e,t,n,o,r,s,i,a){const c=N,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,$t(g)),A.addColorStop(1,$t(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Jd(c.heure),{sx:C,sy:L,mx:k,my:P}=eP(n,o,c.heure);if(w<.99&&(e.fillStyle=$t(xe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,L,46*p,0,Math.PI*2),e.fill()),m>.01&&Zt.lueur>0){const T=Zt.lueurPortee*p,I=e.createRadialGradient(k,P,6*p,k,P,T);for(let B=0;B<=8;B++)I.addColorStop(B/8,$t(Ap,.55*Zt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=I,e.fillRect(k-T,P-T,T*2,T*2)}const S=xe(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=$t(xe(S,Ap,m)),kJ(e,k,P,16*p,JV(c.jours,c.heure)),e.fill(),Cy(e,n,o,l,p,1),Sb(e,t,1,c.defile*.04,xe(y,b,Math.min(1,x*.35)),o*.7),OI(e,n,o,l,q9(g),a,c.defile,c.image),$k(e,l,p,0,y,c.defile,f),A}const Rg=8;function DJ(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Jd(a.heure),{sx:y,sy:b,mx:M,my:x}=eP(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=xe(f,h,(1-r*.7)*(1-s*.6)),L=.7*(1-g),k=xe(xe(f,d,Math.min(1,p*1.7)*(1-r*.7)),Ap,c),P=Zt.lueurPortee*m;return{peindre:S=>nP(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const I=(Math.min(Rg-1,Math.floor(Math.max(0,T/n)*Rg))+.5)/Rg;let B=xe(l,f,I);A>0&&Math.hypot(S-y,T-b)<A&&(B=xe(B,C,L));const _=Math.hypot(S-M,T-x);return c>.01&&Zt.lueur>0&&_<P&&(B=xe(B,Ap,.55*Zt.lueur*c*Math.pow(1-_/P,2))),_<16*m&&(B=k),B},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function RJ(e,t,n){if(t<1||n<1)return;const o=bJ(t,n);if(!o)return;const r=N,s=Z(),{trou:i}=r.etats,a=XM(r.etats),c=a/qt.paliDedale,l=s?0:z9(r.coupAge),f=Ld(),d=su(r.heure,r.etats,l,f),{nuit:h,bas:p,encre:m,contraste:g}=d,y=sV(n,r.defile,()=>xJ(n),s),b=gV()?MV(t,n,()=>DJ(o,t,n,l?su(r.heure,r.etats,0,f):d,c,i,f),s):null,M=HN(e,t,n,r.origine,PV(b?.pouls??0,s));if(M?.couvre){e.save(),YN(e,M,t,n),e.restore();return}e.save();const x=n/375,A=h*(1-Ot.defi*r.etats.defi),w=PI(A,x),C=zz(t,n,s);if(C&&Vz())iA(e,t,n);else{const L=b?.peint?kV(e,t,n,M?.sphere??null)??e.createLinearGradient(0,0,0,n):nP(e,o,t,n,d,{lueurs:w,attenue:A},{ef:c,et:i},f);for(let S=0;S<gr.length;S++){const T=gr[S];if(!y)Sb(e,o,S,r.defile*T.vit,xe(p,m,Math.min(1,g*T.prof))),Pb(e,T,t,n,p);else if(!y.parti[S]){const B=xe(p,m,Math.min(1,g*T.prof)),{dec:_,opacite:F}=y,R=MA();Sb(e,o,S,_[S],B,0,F[S],R),R?TJ(e,o,T,p,F[S],R):Pb(e,T,t,n,p,F[S])}const I=xe(p,m,Math.min(1,g*(T.prof+.25)));for(const B of r.vols)B.plan===S&&AJ(e,B,n,I);r.fete&&r.fete.plan===S&&CJ(e,r.fete,xe(p,m,Math.min(1,g*(T.prof+.25)*En.encre))),S===0?(Cy(e,t,n,w,x,.35),$k(e,w,x,1,p,r.defile,A)):S===1&&Cy(e,t,n,w,x,.12)}const k=g/(1-a)*Dn.encre;if(vN(e,{ox:r.origine.x,oy:r.origine.y,ciel:L,teintes:gr.map(S=>$t(xe(p,m,Math.min(1,k*S.prof)))),image:r.image}),!s){const S=xe(xe(p,m,Math.min(1,g*1.8)),Y1,.5*TI(w)),T=y?MA():null;T?FE()<1&&PJ(e,o,S,T):Z9(e,t,n,S);const I=xe(p,m,Math.min(1,g/(1-a)*1.8));MN(e,r.couloirs,r.origine.x,r.origine.y,B=>$t(I,B))}const P=vJ(e);P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),M&&DV(e,s),C&&iA(e,t,n)}if(M){TV(e,M.sphere,s);const L=VM(u,s);Zz(e,t,n,M.sphere,L),eQ(e,M,t,n,$t(m)),eV(e,t,n,M.sphere,L)}if(cV(e,t,n,s),i>.01){const L=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);L.addColorStop(0,"rgba(0,0,0,0)"),L.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=L,e.fillRect(0,0,t,n)}if(l*ws.bords>.005){const L=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);L.addColorStop(0,"rgba(150,30,20,0)"),L.addColorStop(1,`rgba(150,30,20,${(.18*l*ws.bords).toFixed(3)})`),e.fillStyle=L,e.fillRect(0,0,t,n)}e.restore()}const Ap=Tt(Ye),Fe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function _u(){return J$(u.smokeTimer,u.agite,u.penche)}function BJ(e){const t=Math.abs(e),{min:n}=Fe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function FJ(e){const[t,n]=eI(e);return[t+Fe.recul,n*(1-Fe.recul/4)]}function $J(e){const t=_u(),[n,o]=e==="queue"?FJ(t.queue):tI[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function TA(e,t,n,o,r){const[s,i]=$J(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function IJ(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),TA("queue",o.queue,Fe.vie,Fe.eventail,n);const r=BJ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Fe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Fe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);TA(r.de,o.filPointe,i,a,n)}function iu(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function t3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function oP(e){const t=Fe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function rP(e){return 1-t3((iu(e)-oP(e))/Fe.bascule.fondu)}function sP(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function _J(e){return t3(sP(e))}function qJ(){const e=Fe.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=oP(n);if(iu(n)<o)continue;n.defait=!0;const r=n.large??Fe.eventail,s=e.chance*(r/Fe.eventail)*(n.dePointe?Fe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=n3(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Fe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Fe.eventail)*Math.max(e.col,iP(n))-i),a:$m*(n.life/n.maxLife)*e.densite,fondu:Fe.bascule.fondu*n.maxLife,avance:(iu(n)-o)/Fe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function OJ(e){return Math.min(1,(e.debut??Fe.bascule.debut)+(e.avance??0)*Fe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function UJ(e){return N.pluie.coups.length?W9(e+(N.largeur-u.width)/2):0}function NJ(){if(Z())return;const e=Fe.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?OJ(n):iu(n),e.depart),r=UJ(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Fe.coup.agite*r)*i*o,n.x-=Fe.coup.etire*r*o,n.bulle){const a=t3(sP(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function n3(e){const t=e.large??Fe.eventail,n=e.dePointe?Fe.pointe.trait:Fe.trait;return(n+(t-n)*Math.pow(iu(e),Fe.courbe))*iP(e)*(1-Fe.bascule.amincit*(1-rP(e)))}function QJ(e,t){const n=Fe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function iP(e){const t=Fe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(iu(e),t.depart)*(2*r-1)}function jJ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=n3(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Ut=It;function aP(e,t){const n=Ut;Ut=e;const o=t();return Ut=n,o}function Rr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Rv(e),s=Bv(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=Ut;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,Ut=h/n;const p=t();return u.birdX=f,u.birdY=d,Ut=h,p}function cP(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return V1(u.birdX,u.birdY,Ut,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return V1(u.birdX,u.birdY,Ut,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(Ut+n)*(Ut+n)}function lP(){const{birdX:e,birdY:t}=u,n=Ut*.7;return[[e,t],[e-Ut,t],[e+Ut,t],[e,t-Ut],[e,t+Ut],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function o3(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ye,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of lP())if(vy(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||vy(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function GJ(e){const t=yk(e);for(const[n,o]of lP())if(vy(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function r3(e){return Cd(e,u.height).some(([t,n,o,r])=>V1(u.birdX,u.birdY,Ut,t,n,o-t,r-n))}function DA(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(Ut+t)*(Ut+t)}function zJ(e,t){return V1(u.birdX,u.birdY,Ut,e.x-t,(e.y??0)-t,t*2,t*2)}function uP(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ye;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+qe()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+qe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function VJ(){ra("ramassable");const e=u.width+22;u.relic={x:e,y:uP(e,13),s:13,bob:0,rot:0}}function JJ(){ra("ramassable");const e=u.width+22;u.braise={x:e,y:uP(e,11),s:11,bob:0,rot:0}}const Tb={taille:15,pousse:2.4};function WJ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Tb.taille}function HJ(e){if(!Rr(e,()=>cP(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=It+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Fs(e),e.vx0=r*Tb.pousse,e.vy0=s*Tb.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function YJ(){if(u.svPhase==="none"){Dv(u)||(u.svTimer--,u.svTimer<=0&&XJ());return}u.svT++,u.svPhase==="salve"&&u.svT>=Sn.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=Sn.repit&&(u.svPhase="none",u.svT=0,wd(u,"sv"))}function XJ(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,Lc(),Gm()}function KJ(){return u.svPhase==="repit"}function ZJ(e){return Math.max(Sn.intervalleMin,Math.round(e/Sn.cadence))}function eW(){return Math.max(Sn.mecheMin,Xk(fo(Sn.pres,Sn.loin)))}function tW(e){const t=e<Sn.carrees,n=t?e/Sn.carrees:(e-Sn.carrees)/(1-Sn.carrees),o=n<Sn.gigognes?"gigogne":n<Sn.gigognes+Sn.muettes?"muette":"simple";return{carree:t,variante:o}}function nW(e,t,n,o,r=Sn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function oW(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const RA={meche:eW,hauteur:(e,t)=>nW(e,oW(),t,u.height-t)};function rW(){ra("decor");const{carree:e,variante:t}=tW(qe());e?Kh(t,RA):Xh(t,RA)}function sW(){u.bouOn=!1,u.bouT=0,u.bouPh=0,mI()}function iW(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ne.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function fP(){nM()&&iW()}function Db(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function aW(e){return aP(ne.r,()=>Rr(e,()=>e.t==="gate"?o3(e):r3(e)))}function dP(e){const t=e.w??ye,n=J(u.birdX,e.x,e.x+t),o=e.t==="couloir"?Cd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=J(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function s3(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:AF})}function cW(e){const[t,n]=dP(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},$v(Math.atan2(n-u.birdY,t-u.birdX),.75),Mf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function lW(e,t){const n=e.w??ye,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(IL(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function hP(e,t){const[n,o]=dP(e),r=t.length;e.t==="couloir"?Uy(e,t):lW(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ne.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),i4(a.x,a.y??0),i4(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;Mf(n,o,s,0,1),$v(Math.atan2(o-u.birdY,n-u.birdX),1),_v(n,o,ne.trophMur),s3(ne.ptsMur,n,o)}function uW(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Fs(e),e.tnTouche=1,e.vx0=t*ne.push,e.vy0=n*ne.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ne.r,s=u.birdY+n*ne.r,i=!e.bouCompte&&e.bouLife===void 0;$v(Math.atan2(n,t),i?.6:.25),Mf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,_v(r,s,ne.trophObjet),s3(ne.ptsObjet,r,s))}function fW(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Bs(t)||Xr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&aW(t)&&cW(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ne.r+Db(t);r>=s||uW(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function dW(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function hW(){const e=dI().length,t=Math.min(ne.popRMax,ne.popR0+ne.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Bs(o)||Xr(o)||!dW(o))continue;if(o.t==="couloir"||o.t==="gate"){aP(t,()=>Rr(o,()=>o.t==="gate"?o3(o):r3(o)))&&hP(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Db(o))continue;if(i<t*ne.popDetruit){o.dead=!0,Mf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(_v(o.x,o.y??0,ne.trophObjet),s3(ne.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Fs(o),o.tnTouche=1;const a=1-i/(t+Db(o));o.vx0=r/i*ne.push*(.8+.9*a),o.vy0=s/i*ne.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ne.popRepit),qv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;Mf(u.birdX+Math.cos(r)*ne.r,u.birdY+Math.sin(r)*ne.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ne.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function pW(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,qv(.4)):(u.bouPh+=ne.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ne.dur),fW(),u.bouT<=0&&(u.bouOn=!1,hW())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ne.fisDur&&hP(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));pI()}function mW(){u.slowWave=Kt.dur,u.slowGraine=Math.random()}function au(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Cp(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Kt,a=u.height,c=au(e/i)*au((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function pP(e){const{veines:t,veineL:n}=Kt,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function mP(){return Kt.dur-u.slowWave}const gW=new Set(["mote","dislo","bcercle","betoile","batt"]);function gP(e,t,n,o){return au((u.width-e)/n)*au(t/o)}function yW(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||gW.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Qs(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ye),a=gP(o.x,i,Kt.ecluseAmont,Kt.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ye,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=BA(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Oa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:BA(r,i,c)})}return{ecluses:t,cailloux:n}}function BA(e,t,n){const o=n+Kt.caillouPad;return gP(e,t,o*Kt.caillouAmont,o*Kt.caillouAval)}function Rb(e,t,n,o,r){return e<t?au(1-(t-e)/o):e>n?au(1-(e-n)/r):1}function Bb(e,t,n){const o=Kt;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*Rb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*Rb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:i3(t,r,n)}}function bW(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Kt.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function i3(e,t,n){const o=Kt;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-Rb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function yP(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Kt,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function xW(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Kt,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function vW(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Kt,r=xW(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=mP();let p=f;for(let b=0;b<3;b++)p=f-Cp(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+Cp(p,l,h),y=Bb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:yP(pP(p),m,h)*i3(l,f+y.y-g,e)})}}function MW(e,t){const{caillouPousse:n,caillouPousseR:o}=Kt;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function wW(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Kt,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=mP();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=pP(g.ligne),b=Bb(g.ligne+Cp(g.ligne,g.hx,m),g.hx,t),M=bW(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=Bb(g.ligne+Cp(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(Kt.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=yP(y,g.ph,m)/M.tasse;const S=g.x-u.birdX,T=g.y-u.birdY,I=S*S+T*T;if(e&&I<d&&I>.01){const B=Math.sqrt(I),_=(1-B/r)*s;g.vx+=S/B*_,g.vy+=T/B*_}e&&MW(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=i3(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function AW(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=yW();e&&(vW(t),u.slowWave--),wW(e,t)}const bP=Math.PI/180;function lr(e,t=0,n=1){return e<t?t:e>n?n:e}function FA(e){const t=lr(e);return t*t*(3-2*t)}function g2(e=tt.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=cn(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return lr(1-(o-n)/Math.max(1,r-n))*t.fade}function CW(e){return tt.loin*Math.pow(tt.pres/tt.loin,lr(e))}function xP(){if(u.apercu)return 0;if(u.tnPhase==="warn")return tt.pressent*Math.min(1,u.tnWarn/Wh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(tt.pressent+(1-tt.pressent)*g2())}function vP(e=!1){return e?xP():u.peur.effroi}function kW(e,t,n=!1){const o=vP(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+cn()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return MP(e,t,a/l,c/l,o)}function MP(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const W0=["Non","!"],kp=.3,wP=5,AP=3.5,CP=vv,Ur=3,$A=56,IA=20;function Fb(e,t,n,o){return e*(t+n+o*kp)+Math.max(0,e-1)*2*o*kp}function LW(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*kp,i:1}),s+=t+n+3*o*kp;return r}function kP(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function _A(e){if(Math.cos(e)<-.9)return!1;const t=CP+kP(e,$A,IA)+tt.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=Ur+$A/2,s=Ur+IA/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function EW(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*tt.eventail*bP;let c=a;if(!_A(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&_A(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function SW(e=Math.random){const{peur:t}=u;t.effroi+=(xP()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=g2();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/CW(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<tt.maxi&&EW(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<tt.duree)}}function PW(e,t,n,o){const r=lr(e.age/tt.duree),s=1+tt.grossit*e.p,i=tt.corps*s,a=t*s+2*wP,c=i+2*AP,l=1-Math.pow(1-r,3),f=FA(e.age/5),d=CP+kP(e.a,a,c)*f+tt.elan*e.loin*l;return{x:lr(e.x+Math.cos(e.a)*d,Ur+a/2,n-Ur-a/2),y:lr(e.y+Math.sin(e.a)*d,Ur+c/2,o-Ur-c/2),l:a,h:c,corps:i,echelle:f*(1+tt.rebond*Math.sin(Math.PI*lr(e.age/11))),rot:e.penche*tt.penche*bP*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-FA((r-.6)/.4))}}function TW(e){return e<=0?0:e<.34?1:e<.67?2:3}function LP(e,t,n,o){const r=tt.corps+2*AP,s=t-18-r<Ur,i=e+12+n>o-Ur;return{x:lr(i?e-12-n/2:e+12+n/2,Ur+n/2,o-Ur-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const DW=wP;function RW(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=lr(r-c-5,0,7);if(l<1.5)return null;const f=a?lr(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:lr(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function jf(e,t=0,n=1){return e<t?t:e>n?n:e}function Bg(e){const t=jf(e);return t*t*(3-2*t)}function BW(){return u.injecting||u.dlLock?0:g2(Wt.portee)}function FW(e){return Wt.videLoin*Math.pow(Wt.videPres/Wt.videLoin,jf(e))}function $W(e){return Wt.cadLoin*Math.pow(Wt.cadPres/Wt.cadLoin,jf(e))}function IW(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(cn()*1.5,r-vv),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function _W(){return Math.floor(Wt.plafond*u.avale.entree)}function qW(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=BW();o>0&&n.entree===0&&(n.entree=u.souffle);const r=_W(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/FW(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=Wt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/$W(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<Wt.maxi&&(n.charge=Math.max(0,n.charge-1),IW(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<Wt.chute)}function OW(e){const t=jf(e.age/Wt.chute),n=cn()*vn.dessin*.7,o=Wt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+Wt.tours*2*Math.PI*Math.pow(r,1.2),a=Bg(e.age/5)*(1+.3*Math.sin(Math.PI*jf(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=vv+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:Wt.corps*(1+Wt.grossit*e.q),echelle:a*(1-.85*Bg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Bg((t-.82)/.18)}}function EP(e){return`−${e}`}function UW(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-Wt.corps,o),texte:EP(t.perdu)}}function a3(e,t=0,n=1){return e<t?t:e>n?n:e}function SP(){return cn()*vn.dessin*1.3}function NW(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=SP()+ro.plein,o=Math.max(n+1,ro.portee*cn());return Math.pow(a3(1-(t-n)/(o-n)),ro.monte)*e.fade}function QW(e){const t=u.happe;t.age++;const n=NW(),o=n>t.e,r=o?ro.tension:ro.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-ro.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=a3(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const jW=-3;function GW(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-jW,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),ro.partie)*Math.min(1,y/8);let M=o*ro.longueur*b;if(M>0){const w=Math.max(0,r-s-ro.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*ro.pince*f*b*(.4+.6*a3(M/10));return A-=ro.courbe*M*M/28,a||(A+=ro.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function zW(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return GW({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:SP(),age:o.age,reduit:t})}const VW=9;function JW(){u.serieAge=0,hO()}function WW(){u.smoke.push({x:u.birdX-VW,y:u.birdY,vx:-1.6,vy:0,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,porte:!0})}function HW(){const e=u.serieAge;e<0||(e%tg.ecart===0&&WW(),u.serieAge=e+1>(tg.bouffees-1)*tg.ecart?-1:e+1)}function YW(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function XW(e){const t=(e%yn.cadence+yn.cadence)%yn.cadence/yn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function KW(e){return 1+yn.ampleur*XW(e)}const qA=8;function ZW(e){const t=[];for(const n of[0,yn.anneau*yn.second]){const o=(e-n)/yn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:qA+(yn.rayon-qA)*r,encre:yn.encre*(1-YW(o)),trait:yn.trait*(1-.6*o)})}return t}const eH=Math.ceil(yn.anneau*(1+yn.second));function PP(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const OA=8;function tH(e){const t=e/ao.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:OA+(ao.rayon-OA)*n,encre:ao.encre*(1-PP(t)),trait:ao.trait*(1-.6*t)}}function nH(e){return e<0||e>=ao.rentre?null:PP(e/ao.rentre)}function oH(e){return e>=ao.yeuxApres&&e<ao.yeuxApres+ao.yeux}const rH=Math.max(ao.anneau,eH,ao.rentre,ao.yeuxApres+ao.yeux);function Fg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function TP(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=I1;if(e<t){const g=Fg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*Fg(h),a:f*(h<d?1:1-Fg((h-d)/(1-d)))}}function sH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function iH(){if(sH())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const nl=[];function aH(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function DP(){const e=u.coeursPerdus;for(;nl.length>e.length;)nl.shift()?.remove();for(;nl.length<e.length;)nl.push(aH());e.forEach((t,n)=>{const o=TP(t.age),r=nl[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function cH(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>I1.elan&&(t.glisse+=I1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>TP(t.age)!==null)}(nl.length||u.coeursPerdus.length)&&DP()}function c3(){u.coeursPerdus=[],DP(),o_()}const lH=8;function RP(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>lH,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const L=w*t+C;(C-m)**2+(w-g)**2>A||!c(L)||(a[L]=y,b.push(L))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let L=Math.max(0,C);L<Math.min(n,C+A);L++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=L*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,S=Math.floor(k/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>x&&(x=S)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let L=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>L&&(L=P)}return{pixels:h,cx:w,cy:C,rayon:L+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function uH(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const fH=2;function BP(e,t=1024){const n=fH,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function dH(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function $b(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(dH(e,t,n,o,r)),i.putImageData(a,0,0),s}function FP(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const c1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function hH(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Ke.lancer*(1-Math.exp(-r/Ke.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=c1(1-o/Ke.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(c1(o/.14),c1((1-o)/.45))}}function $P(e){return e*Ke.ecart}function pH(e){return $P(Math.max(0,e-1))+Ke.effrite+Ke.vie[1]}const mH={cote:40,haut:220,bas:20};function $g(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const Lp=new Set;function gH(){for(const e of Lp)e.boucle.stop(),e.cv.remove();Lp.clear()}function yH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function IP(e,t,n){if(yH())return!1;const o=RS(e,mH);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let S=0;S<c.length;S++)f.push(l[S]*i+c[S]);const{morceaux:d}=RP(a,i,o.ch,f,{forme:"rond",petite:Ke.petite*s,grande:Ke.grande*s},Math.random),h=FP(a,i,f,o);if(!h||!d.length)return!1;const p=BP(d),m=$b(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const I=S.cx/s,B=S.cy/s,_=uH(S.cy,o.lignes),F=o.lignes[_],R=F?(F.haut+F.bas)/2/s:B,U=(o.gauche+o.droite)/2/s,O=Math.atan2(B-R,I-U)+(Math.random()-.5)*.8,W=Ke.eclat[0]+Math.random()*(Ke.eclat[1]-Ke.eclat[0]),G=Math.max(1.2,2*S.rayon/s),Y=c1((G-Ke.petite)/Math.max(.5,Ke.grande-Ke.petite));g.push({b:{x:I,y:B,d:G,depart:$P(_)+Math.random()*Ke.effrite,vie:Ke.vie[0]+Math.random()*(Ke.vie[1]-Ke.vie[0]),ex:Math.cos(O)*W,ey:Math.sin(O)*W,vitesse:Ke.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Ke.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Ke.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=Tn($g("--muted"),Ke.cerne.gris),M=Tn($g("--bad"),Ke.cerne.faux),x=$g("--surface"),A=Tn(x,Ke.reflet),w=Tn(x,0),C=pH(o.lignes.length);let L=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:I,faux:B}of g){const _=hH(S,L);if(!_)continue;const F=S.d*_.s/2;if(_.encre>0){r.globalAlpha=_.encre;const W=T.x1-T.x0+1,G=T.y1-T.y0+1,Y=W/s*_.s,ee=G/s*_.s;r.drawImage(m,I.x,I.y,W,G,_.x+(T.x0/s-S.x)*_.s,_.y+(T.y0/s-S.y)*_.s,Y,ee)}if(y(T)||_.cerne<=0)continue;r.globalAlpha=.9*_.cerne;const R=_.x-.36*F,U=_.y-.4*F,O=r.createRadialGradient(R,U,0,R,U,F*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(_.x,_.y,F,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc(_.x,_.y,Math.max(.1,F-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=ia({step(){L+=1e3/go;for(const S of g)S.parti||L<S.b.depart||(S.parti=!0,h.retirer(S.m));return L<C?!0:(P.boucle.stop(),P.cv.remove(),Lp.delete(P),!1)},draw:k}),BS(o,n),k(),Lp.add(P),P.boucle.start(),!0}let we=null,_P=null,y2=0,hi=0,b2=!1,Ep=1,Ib=[],l1=0;const qP=560,OP=320,bH=qP+OP,UP=1e3;function Gf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function xH(e,t){zP(),y2=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();_P=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Hl(t),s.style.setProperty("--mult-l",`${wH(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),$1.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;Gf(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function vH(){return we}function NP(e,t){we&&(we.classList.add("en-paire"),Gf(we,e,t))}function MH(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&NP(t.left+t.width/2,t.top)}function wH(e){return Math.max(Hl(Math.max(1,e)).length,...NL.map(t=>Hl(t).length))}function AH(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,Gf(we,n.left+n.width/2,n.top)}function CH(){return _P}function kH(){we?.classList.add("withmult")}function QP(e){if(b2){Ep=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Hl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!x2()&&(n.offsetWidth,n.classList.add("saut"))}const jP=840;function x2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function LH(e){l3(),we&&(b2=!0,Ib=[setTimeout(()=>u3(e,!0),$1.descente+$1.lecture)])}function l3(){for(const e of Ib)clearTimeout(e);Ib=[],b2=!1,Ep=1}function EH(e){GP(e),l3();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(u3(e),!0)}function u3(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++l1,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==l1)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),b2=!1;const f=Ep;Ep=1,f>1&&QP(f)};if(x2()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(we!==n||r!==l1)return;const f=Math.min(1,(performance.now()-c)/jP),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function SH(){we?.classList.add("acquis")}function GP(e){y2=Math.max(0,Math.floor(e))}const PH=620;function TH(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=AC(y2,e),r=parseInt(n.textContent??"",10)||0;if(hi&&cancelAnimationFrame(hi),hi=0,x2()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),UA(n,{nombre:5,retard:80,teinte:"faux"}),UA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/PH),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),hi=a<1?requestAnimationFrame(i):0};hi=requestAnimationFrame(i)}function DH(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const Kn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function UA(e,t={}){if(x2())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Kn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Kn.min+Math.pow(Math.random(),1.6)*(Kn.max-Kn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Kn.eclatMin+Math.random()*(Kn.eclatMax-Kn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Kn.monteeMin+Math.random()*(Kn.monteeMax-Kn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Kn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Kn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Kn.etalement+50)}}function RH(){if(!we)return;const e=we;we=null,IP(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},UP)}function zP(){hi&&cancelAnimationFrame(hi),hi=0,l3(),l1++,y2=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function BH(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Gf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Gf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},OP)},qP)}const yt={setMult:QP,start:xH,toEl:AH,origine:CH,showMult:kH,porterFerveur:LH,valider:EH,fondre:u3,miser:GP,entamer:TH,acquire:SH,setValue:DH,bloc:vH,placer:NP,suivre:MH,evaporate:RH,kill:zP,home:BH};function VP(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function NA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const JP=e=>Math.min(5,Math.max(1,e));function WP(e){return bd(Math.round(JP(e.p)))}function HP(e){return e.mode==="ressort"?e.cible:WP(e)}function FH(e,t,n){e.v=t,e.cible=bd(Math.round(JP(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function $H(e,t){e.v=0,e.cible=t,e.mode="ressort"}function v2(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const QA=4;function IH(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/QA;for(let i=0;i<QA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(v2(e,e.cible),!1):!0}function _H(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const qH=1/60;let We=VP(),_b=null,H0=!1,zf=!1,qb=1,M2=0,Ob=[],YP=()=>{},gl=null,Ig=0,jA=0,Qc=1,Xs=[],Nr=0;function f3(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const d3=()=>M2*dt.repere,Y0=()=>dt.ecart;function OH(e){ae(e),Ob=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Ob.push({el:n,u:t})}}function UH(){const e=D("tiLuCorps");e&&!f3()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(dt.vibre)}catch{}}function XP(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=j0(e)),n&&(n.textContent=Hl(Lf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${j0(e)}, mise ${Hl(Lf(e))}`)}function Vf(){const e=d3();for(const n of Ob){const o=_H(n.u,We.p,dt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/dt.fondu),i=e-o.y*Y0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=WP(We);t!==qb&&(qb=t,XP(t),UH(),YP(t))}function u1(){_b??=ia({step:()=>IH(We,qH,dt.raideur,dt.amorti),draw:Vf}),_b.start()}function Ub(e){if(FH(We,e,dt.elan),f3()){v2(We,We.cible),Vf();return}u1()}function NH(e,t){const n=e-t.getBoundingClientRect().top,o=dt.rayon,r=Math.max(-1,Math.min(1,(d3()-n)/(o*Y0())));return bd(Math.round(Math.min(5,Math.max(1,We.p+o*Math.asin(r)))))}function QH(e){e.addEventListener("pointerdown",n=>{if(!(!H0||zf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}gl=n.pointerId,We.mode="tire",We.v=0,Qc=We.p,Ig=jA=n.clientY,Xs=[{t:n.timeStamp,y:n.clientY}],u1()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==gl||We.mode!=="tire")return;const o=n.clientY-Ig;for(Ig=n.clientY,Qc+=o*dt.sensibilite/Y0(),We.p=NA(Qc,dt.elastique),Xs.push({t:n.timeStamp,y:n.clientY});Xs.length>2&&n.timeStamp-(Xs[0]?.t??0)>100;)Xs.shift()});const t=n=>{if(n.pointerId!==gl||(gl=null,We.mode!=="tire"))return;if(Math.abs(n.clientY-jA)<4){$H(We,NH(n.clientY,e)),f3()?(v2(We,We.cible),Vf()):u1();return}const o=Xs[0],r=Xs[Xs.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Ub(s*dt.sensibilite/Y0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{H0&&(M2=e.clientHeight,KP(),Vf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!H0||zf)return;We.mode!=="tire"&&(Qc=We.p),We.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Qc-=o*dt.molette/Y0(),We.p=NA(Qc,dt.elastique),u1(),Nr&&clearTimeout(Nr),Nr=setTimeout(()=>{Nr=0,Ub(0)},130)},{passive:!1})}let GA=!1;function KP(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${dt.largeur}px`),t("--repere",`${d3()}px`),t("--lu-echelle",String(dt.badge)),t("--cran-echelle",String(dt.cranEchelle)),t("--cran-ms",`${dt.cranMs}ms`),t("--jouer-d",`${dt.bouton}px`),t("--jouer-y",`${M2*dt.boutonHaut}px`),t("--jouer-bord",`${dt.boutonBord}px`)}function jH(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(GA||(GA=!0,QH(t)),YP=e,M2=t.clientHeight,KP(),OH(n),We=VP(1),qb=1,zf=!1,H0=!0,XP(1),Vf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function GH(){Nr&&(clearTimeout(Nr),Nr=0),We.mode==="tire"&&Ub(0),zf=!0,gl=null;const e=HP(We);return D("tiRoulette")?.classList.add("valide"),e}function zH(){return HP(We)}function VH(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function ZP(){H0=!1,zf=!1,gl=null,Nr&&clearTimeout(Nr),Nr=0,_b?.stop(),v2(We,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=uo.vitrail,Oe=TF,Zi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ko=(e,[t,n])=>Zi((e-t)/(n-t)),yr=e=>{const t=Zi(e);return t*t*(3-2*t)},Sp=e=>{const t=Zi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Nb=e=>1-(1-Zi(e))**3;function _g(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function JH(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Zi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Fa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function WH(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const zA=(1+Math.sqrt(5))/2,HH=(()=>{const e=[];for(const t of[-1,1])for(const n of[-zA,zA])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Fi=e=>HH[e],h3=(()=>{const e=(r,s)=>{const i=Fi(r),a=Fi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function e7(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const ol=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],nr=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ms=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Pp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],t7=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],X0=e=>ms(e,1/(Math.hypot(...e)||1));function VA(e,t,n,o){const r=ol(e,t),s=Math.cos(o),i=Math.sin(o);return nr(t,nr(nr(ms(r,s),ms(t7(n,r),i)),ms(n,Pp(n,r)*(1-s))))}function Qb(e,t){const[n,o,r]=h3[e],s=[Fi(n),Fi(o),Fi(r)].map(c=>e7(c,t.a)),i=X0(nr(nr(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function YH(e,t,n,o,r,s){const i=Oe.petale,[a,c,l]=h3[e],[f,d,h]=[Fi(a),Fi(c),Fi(l)].map(O=>e7(O,t.a)),p=(O,W)=>{const G=ms(nr(O,W),.5);return ms(G,1+(1/Math.hypot(...G)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,W,G)=>{const Y=X0(t7(ol(W,O),ol(G,O)));return Pp(Y,nr(nr(O,W),G))<0?ms(Y,-1):Y},x=Math.floor(Fa(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],L=X0(ol(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Fa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Fa(e+.8)));let P=i.angle*o+k;Math.hypot(...VA(C,A,L,.1))<Math.hypot(...C)&&(P=-P);const S=O=>{const W=ol(O,A),G=ol(W,ms(L,Pp(W,L)));return VA(nr(O,ms(G,i.pointe*s+i.effile*o)),A,L,P)},[T,I,B,_,F,R]=[f,d,h,m,g,y].map(S),U=(O,W,G)=>({pts:[b(O),b(W),b(G)],n:M(O,W,G)});return{faces:[U(T,_,R),U(_,I,F),U(R,F,B),U(_,F,R)],bord:[T,_,I,F,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:X0(nr(nr(f,d),h))}}function n7(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function JA(e){return 1-(1-yr(Ko(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function qu(e,t){const n=JA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Sp(Ko(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*JA(r)}}function WA(e,t){if(t<0||t>=fe.casse)return null;const n=qu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function HA(e,t){const n=qu(e,t);return[n.cx,n.cy]}const w2=e=>e-fe.pose[0];function jb(e){const t=w2(e);if(t<=0)return 0;const n=e-(fe.casse-2*Oe.souffle.periode);return yr(t/Oe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Oe.souffle.periode))}function XH(e,t){const n=w2(t),o=n<=0?0:yr(n/Oe.murmure.entree);let r=0,s=0,i=0;for(const a of Oe.murmure.vagues){const c=a.tour*n+a.ph,l=X0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Pp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Oe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function KH(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function ZH(e,t){const n=Gl,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function eY(e,t){const n=fe.escortes,[o,r]=e.p0,s=ZH(n,t),i={...qu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=Qb(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return h3.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function o7(e,t,n,o){const r=w2(o),s=yr((o-t.arrivee)/12),i=.42+.58*Sp(Ko(o,fe.ferme)),a=Nb((o-t.arrivee)/Oe.nait),c=(Oe.petale.min+(1-Oe.petale.min)*jb(o))*s,l=YH(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=XH(l.n,o),m=1+(Oe.souffle.ampl*jb(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Oe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Oe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=yr(r/Oe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Fa(A))+6.28*Fa(A+.3))+.4*Math.sin(r*(.11+.05*Fa(A+.7))+6.28*Fa(A+.9)),C=Math.max(0,w-Oe.chaos.seuil)/(1-Oe.chaos.seuil)*y*Oe.chaos.ecart,L=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=L[0]-f[0],P=L[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(k,P)||1,T=k/S*C,I=P/S*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const _=g(B);return[_[0]+T,_[1]+I]}),col:t.col,a:Zi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function tY(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=qu(t,n);for(const s of e.escortes)n>=s.arrivee&&o7(o,s,r,n);return o}function nY(e,t,n){const o=fe.casse-1,r=qu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=o7(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function oY(e){const t=Oe.feuille;e.t++;const n=yr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Oe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function r7(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function rY(e,t){const n=Oe.rond;e.touche&&(e.x-=e.vent*yr(e.t/45));const o=r7(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function sY(e,t,n,o){const r=w2(n);if(n>=fe.casse||r<=10)return;const s=Oe.miette,i=n-(fe.casse-2*Oe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Oe.souffle.periode===Oe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=qu(t,n),l=1+Oe.souffle.ampl*jb(n),f=e.escortes.filter(d=>n>=d.arrivee&&Qb(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Qb(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function iY(e,t,n,o,r){Number.isFinite(o)&&sY(e,n,o,r),o===fe.casse&&e.escortes.length&&nY(e,n,r);for(const i of e.feuilles)oY(i),e.rond&&rY(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Oe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function aY(e,t){const n=[];for(const o of e.feuilles){const r=r7(o).flat(),s=JH(o.teinte,o.col,yr(o.t/20));n.push({pts:r,col:s,a:Zi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:WH(o.x,o.y,o.s,o.rot),col:o.col,a:Zi((t.hauteur-6-o.y)/40)});return n}function cY(e,t,n,o){const r=n7(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=HA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Ko(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Ko(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Sp(Ko(t,fe.elan));s.th=n.th+_g(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const L=Nb(Ko(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*L,w[1]+(r.touche[1]-w[1])*L],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*yr(Ko(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=HA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+Oe.pese/2*f*f],p=b=>r.thTouche+_g(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+Oe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let L=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=Sp(Ko(t,fe.raccord));L+=(c-L)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(L),m.cy=i[1]+P*Math.cos(L);const S=Math.PI/2-L;m.th=S+_g(S,p(f))*.65**b;const T=A*(1-k)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<fe.lance[1]){const b=Nb(Ko(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=yr(Ko(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-yr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const Jf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),gt=(e,t,n)=>e+(t-e)*n,At=e=>{const t=Jf(e);return t*t*(3-2*t)},Bt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),yl=(e,t,n=10)=>e<=0||e>=t?0:Math.min(At(e/n),At((t-e)/n)),YA=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,lY=e=>Math.min(YA((e%197+197)%197),YA((e%431+431)%431-14)),A2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function s7(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function i7(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function XA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const o0=3,r0=20,Tp=3.5,uY=uo.debut,fY=uo.arrivee,_s=uo.vitrail.debut,Wf=_s+uo.vitrail.duree,dY=128,a7=e=>e>=Wf?e-(Wf-dY):e,p3=e=>e>=_s&&e<Wf;function C2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function tr(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Tp,ext:1,extTours:1,ondule:0,ph:0,...t}}function oi(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function Hf(e,t){if(p3(t))return cY(e,t-_s,Hf(e,_s-1),Hf(e,Wf));const n=a7(t),o=C2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Bt(f,0,10);return oi(o,s,d,gt(24,i,At(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=tr(s,{tours:2.5,R:2.6-.5*Bt(f,0,12)}),o.peur=.3*(1-At(f/30)),o.reg=A2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=yl(f,20,6);return oi(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-At(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=tr(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=At(f/14);return oi(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=tr(s,{tours:gt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*At((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=At((f-9)/5);return o.q={...tr([gt(h[0],s[0],p),gt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}oi(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=tr(s,{tours:1.5,extTours:At(f/6),R:2.4}),o.peur=gt(.9,.2,At(f/22)),o.reg=[0,-1],o.oG=1-.95*Bt(f,26,33),o.oD=1-.95*Bt(f,29,36),o}if(n<266+o0*r0){const f=n-266,d=Math.floor(f/r0),h=f%r0/r0,p=d%2?1:-1,m=c-4,g=(m-i)/o0,y=(Tp-1.5)/o0,b=At(h/.6),M=m-g*(d+b);oi(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Bt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=tr(s,{tours:1.5+y*(d+b),R:gt(2.4,2.1,(d+b)/o0)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+o0*r0);return oi(o,s,0,i),o.sx=1+.04*Bt(l,0,6)-.05*Bt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Bt(l,1,14),o.q=tr(s),o.reg=[0,0],o}function hY(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=XA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:uY,v:0,pose:C2(),fumee:[],rnd:o,vitrail:KH(),chemin:null,rndVerre:XA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=bl(r),r}function pY(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<uo.suitGeste?e.geste:e.geo.centre}function mY(e){let t=0;for(const n of e.inclins)t+=n.a*yl(e.v-n.v0,n.d,10);return t}function c7(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function gY(e){const t=C2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=lY(n),t.reg=e.regard,e.reduit)return oi(t,r,0,o.tige),t.q=tr(r,{tours:Tp}),t.rieur=e.content||e.reactions.some(g=>yY(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=mY(e),c=o.tige,l=2.1,f=Tp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Bt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=At(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-At(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Bt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*Jf(y/2)),c+=2*Bt(y,0,8),t.peur=Math.max(t.peur,.75*Jf(y/2)*(1-At((y-4)/18))),l-=.3*Bt(y,2,22);const b=yl(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,gt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*yl(M,50,8),t.douteY=2*At(M/12))}else if(g.type==="penche"&&y<80){const b=yl(y,76,16);a+=.22*b;const M=Bt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Bt(y,34,42)+Bt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*yl(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Bt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Bt(y,34,52)+Bt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=At(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=gt(l,1.8,m),f+=.8*m,t.sx=gt(t.sx,.965,m),t.sy=gt(t.sy,1.02,m),t.oG=gt(t.oG,.72,m),t.oD=gt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<c7(g.type))&&(t.rieur=1),oi(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=tr(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function yY(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function bY(e){const t=C2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=At(n/8);return t.cx=gt(r.cx,i[0],a),t.cy=gt(r.cy,i[1],a),t.th=gt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=tr(s)),t.reg=A2(o[0]-t.cx,o[1]-t.cy),t}if(n<uo.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=At((n-8)/48),f=s7(i,a,c,o,l),d=i7(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=gt(gt(Math.PI/2,h,At((n-8)/10)),0,At((l-.75)/.25));const p=Bt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-At((n-10)/16);return s&&m>0&&(t.q=tr(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function bl(e){if(e.mode==="arrivee"){const t=Hf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?bY(e):gY(e)}function $i(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Gb=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Va(e,t=.3){return(e.rnd()-.5)*2*t}function f1(e,t,n,o){$i(e,[t.cx+Va(e,3),t.cy+12],n+Va(e),o+Va(e),{vie:20,r0:2.2,a:.32})}function KA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();$i(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function xY(e,t){if(e.t<_s&&e.t%3===0){const o=Gb(t);$i(e,[o[0],o[1]+Va(e,1.5)],-.5,0)}if(p3(e.t))return;const n=a7(e.t);n===150&&$i(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&f1(e,t,0,1.3),(n===328||n===332||n===336)&&$i(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function vY(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?f1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?KA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?f1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&f1(e,t,.2,1),o===76&&KA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&$i(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function MY(e,t){const n=e.retourU;if(n>=9&&n<13&&$i(e,Gb(t),-1.3*Math.cos(t.th)+Va(e),-1.3*Math.sin(t.th)+Va(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Gb(t);$i(e,[o[0],o[1]+Va(e,1.5)],-.6,0)}}function ZA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-_s:1/0;if(t===0&&!e.vitrail.choisi){const n=Hf(e.geo,_s-1),o=Hf(e.geo,Wf);e.chemin=n7(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=eY(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||iY(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function wY(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<c7(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=pY(e),o=e.pose,r=n==="joueur"?[0,0]:A2(n[0]-o.cx,n[1]-o.cy);e.regard=[gt(e.regard[0],r[0],.3),gt(e.regard[1],r[1],.3)]}function AY(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-_s;if(t<uo.vitrail.ferme[1])return null;const n=WA(e.chemin,t);if(!n)return null;const o=WA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function CY(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&ZA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=fY?(e.mode="vie",e.regard=[0,0],e.pose=bl(e)):(e.pose=bl(e),xY(e,e.pose)),ZA(e)):e.mode==="vie"?(wY(e),e.pose=bl(e),vY(e,e.pose)):(e.retourU++,e.retourU>=uo.retour&&(e.mode="fini"),e.pose=bl(e),e.mode==="retour"&&MY(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,l7(e)):e.attente--))}function l7(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=bl(e)}function kY(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function u7(e,t){e.geste=t,e.gesteDepuis=e.v}function LY(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-uo.retour-1;o<0?l7(e):e.attente=o}function EY(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function SY(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Im(e,t.queue),e.fill(),EY(e,t),e.restore()}function PY(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=s7(i,l,f,a,x),w=i7(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=A2(-w[1],w[0]),L=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*L,y:A[1]+C[1]*L,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=Jf(1-(c-13)/60,.55,1),y=M=>d[M].helice?gt(1.3,2.4,Jf((m-1-M)/10)):gt(3,2.4,M/h)*gt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Is().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function TY(e,t){e.fillStyle=ot;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function DY(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function qg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Vm(t.col),e.fill(),e.globalAlpha=1}}function RY(e,t){const n=t.pose;TY(e,t);const o=t.mode==="arrivee"&&p3(t.t)&&t.chemin?tY(t.vitrail,t.chemin,t.t-_s):null;if(o)for(const r of o.dos)qg(e,r);if(PY(e,n,t.geo.K0[1]),SY(e,n),DY(e,n),o)for(const r of o.devant)qg(e,r,RC.devant);for(const r of aY(t.vitrail,t.geo))qg(e,r)}const wi=16,BY=30,f7=e=>Math.max(wi,Math.min(BY,Math.floor(e)));let un=null,Rt=null,Ai=null,zb=null,Vb=[0,0];function FY(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Hd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function d7(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function $Y(){const e=Hd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function h7(e,t){const n=Hd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function p7(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?h7(t.left+t.width/2,t.top+t.height/2):null}function Dp(e){if(!un||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=h7(e.clientX,e.clientY);t&&u7(un,t)}function m7(){if(!un)return;const e=p7(document.activeElement);e&&u7(un,e)}function IY(e){un&&kY(un,e.signal,p7(e.cible))}function _Y(e){if(!Rt||!Ai)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=f7(e.top),o=Math.round(e.width+2*wi),r=Math.round(e.height+wi+n),s=`${e.left-wi}px`,i=`${e.top-n}px`;Rt.style.left!==s&&(Rt.style.left=s),Rt.style.top!==i&&(Rt.style.top=i),(Rt.width!==Math.round(o*t)||Rt.height!==Math.round(r*t))&&(Rt.width=Math.round(o*t),Rt.height=Math.round(r*t),Rt.style.width=`${o}px`,Rt.style.height=`${r}px`),Ai.setTransform(t,0,0,t,t*wi,t*n)}function qY(){const e=un;if(!e)return;const t=Hd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Ou();return}if(Ai&&Rt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};_Y(n);const o=f7(n.top);Ai.clearRect(-wi,-o,n.width+2*wi,n.height+wi+o),RY(Ai,e),eM(Ai)}}function OY(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Hd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const g7=ia({step(){un&&(un.vitrail.rond=un.vitrail.feuilles.length?OY():null,CY(un))},draw:qY});function UY(){const e=un?AY(un):null;return e?{...e,x:e.x-Vb[0],y:e.y-Vb[1]}:null}function NY(e,t){Ou();const[n,o]=d7();Vb=[n,o];const{w:r,h:s}=$Y(),i=Bu()?uo.coinTel:uo.coin,a=Hd()?.r.top??125;un=hY({F:[e+n,t+o],K0:[i,.75],tige:uo.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:FY()}),u.spectateur=!0,Rt=document.createElement("canvas"),Rt.className="zspectateur",Rt.setAttribute("aria-hidden","true"),document.body.appendChild(Rt),Ai=Rt.getContext("2d"),zb=K.ecouter(IY),document.addEventListener("pointerdown",Dp,{capture:!0,passive:!0}),document.addEventListener("pointermove",Dp,{capture:!0,passive:!0}),document.addEventListener("keydown",m7,{capture:!0}),g7.start()}function QY(e,t,n){if(!un)return;if(!(n>0)){Ou();return}const[o,r]=d7();LY(un,[e+o,t+r],n/1e3*60)}function Ou(){g7.stop(),zb?.(),zb=null,document.removeEventListener("pointerdown",Dp,{capture:!0}),document.removeEventListener("pointermove",Dp,{capture:!0}),document.removeEventListener("keydown",m7,{capture:!0}),Rt?.remove(),Rt=null,Ai=null,un=null,u.spectateur=!1}const gn=PF;function e6(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Og=e=>Math.abs(e)<.001?0:e;function Ug(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Og(t.bx*gn.amorti),t.by=Og(t.by*gn.amorti),t.bs=Og(t.bs*gn.amorti))}function jY(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=gn.amorti,n.by*=gn.amorti,n.bs*=gn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function GY(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*gn.biais*Math.abs(m)*i,f+=h*g*gn.biais*Math.abs(m)*i,[l,f]}function zY(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<gn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+gn.epaisseur+o.s*.5;if(a>=c+gn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=GY(d,h,l,f,a,c),g=e6(o);g.bx+=p*gn.prise,g.by+=m*gn.prise,g.bs+=J((p*-f+m*l)*gn.prise*gn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(gn.sortieMax,c-a);if(r!==null){const m=e6(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Yf=e=>{const t=J(e,0,1);return t*t*(3-2*t)},Jb=e=>1-(1-J(e,0,1))**3;function VY(e,t){const n=J(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const y7=2.5*An.depassement;function JY(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(An.etalement*J(o,0,1))}function WY(e){const t=An.elan*An.trajet/(3+y7),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function HY(e,t,n){const o=e.arc;if(!o)return;const r=J(t/An.trajet,0,1),s=VY(r,y7),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Jb(r);const l=o.r0+(e.spin??.08)*An.trajet*.6*Jb(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Yf((r-.6)/.4)}function b7(e){return 1-Yf(e/An.trajet)}function Wb(e){const t=(e+3)/An.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:An.tache*Jb(t),pigment:An.pigment*.32*(1-Yf(t*.9-.1)),eclat:1-Yf(t*1.5)}}const x7=e=>e+An.diffusion;function YY(e,t){const n=An.diffusion*.35;return Yf((e-(t-n))/n)}function XY(e){const t=e/An.bondPas;return t<=0||t>=1?1:1+An.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let qn=[],ka=null,K0=null;function KY(){const e=new URLSearchParams(location.search).get("defi");return jl.find(t=>t===e)??null}function sue(e){K0=e}function v7(){qn=[],ka=null,K0=KY()}function ZY(){ra("sac"),qn=sn(jl);const e=qn[qn.length-1];if(qn.length>1&&e===ka){const t=qe()*(qn.length-1)|0;qn[qn.length-1]=qn[t],qn[t]=e}}function eX(){return qn.length||ZY(),K0?(ka=K0,K0=null,qn=qn.filter(e=>e!==ka),ka):(ka=qn.pop(),ka)}const Hb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let Ao=null,jn=null,no=null,eo=null,rr=null,hn=null;const M7=1.2,w7=1.4;let Rp=2.4,Yb=0,A7=0,Xb=!1,C7={x:0,y:0};function tX(){jn=null}function nX(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function d1(e,t){return`${BC} ${e}px ${t}`}function Kb(e){try{e.letterSpacing=FC}catch{}}function oX(e,t,n,o){try{const r=nX(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,vF));Kb(i),i.font=d1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*MF);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=d1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Kb(i),i.font=d1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function k7(){return Gl[Math.random()*Gl.length|0]}function rX(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,C7={x:e.x,y:e.y},u.shards=[])}function sX(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Cd(o,e))t.push([r,a,c,o.w??ye]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ye]),t.push([r,s+i/2,s+a,o.w??ye])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:k7()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function iX(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:J(m,c,n-c),y:J(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??k7()})}}function aX(){if(!Ao)return;const e=J(u.shards.length,170,460),t=oX(u.injName,Ao.w,Ao.h,e);if(!t||!t.points.length){u.shards=[];return}Rp=Math.max(1.6,t.step*.68),jn={cx:Ao.cx,cy:Ao.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{no=document.createElement("canvas"),no.width=Math.round(t.pw*M7*n),no.height=Math.round(t.ph*w7*n),eo=no.getContext("2d"),rr=document.createElement("canvas"),rr.width=no.width,rr.height=no.height,hn=rr.getContext("2d")}catch{no=null,eo=null,rr=null,hn=null}iX(u.shards,t.points.length,u.width,u.height,C7);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=Ao.cx+m[0],p.ty=Ao.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=JY(m[0],c,Math.random()),p.pose=p.depart+An.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-Ao.cy,d.x-Ao.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Yb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Xb=T7(),A7=x7(Yb)+(Xb?0:An.bondPas)}const Ng=new Map;function t6(e,t){const n=`${e}${t?"+":""}`;if(Ng.has(n))return Ng.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Ng.set(n,o),o}function L7(e,t,n,o){Kb(e),e.font=d1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function cX(e){if(jn){if(u.injPhase==="mot"){lX(e,jn);return}u.injPhase==="tirage"&&(e.save(),L7(e,jn,jn.cx,jn.cy),e.restore())}}function lX(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Wb(n-h.pose);if(p.pigment<=.005)continue;const m=t6(h.cf??H,!1);if(!m)continue;const g=Rp*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=t6("#000000",!0);if(!hn||!rr||!eo||!no||!o)return;const r=window.devicePixelRatio||1,s=t.pw*M7,i=t.ph*w7,a=t.cx-s/2,c=t.cy-i/2,l=x7(Yb);eo.setTransform(1,0,0,1,0,0),eo.clearRect(0,0,no.width,no.height),eo.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Rp*Wb(n-h.pose).rayon;p<=0||eo.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=YY(n,l);f>0&&(eo.globalAlpha=f,eo.fillStyle="#000",eo.fillRect(0,0,s,i),eo.globalAlpha=1),hn.setTransform(1,0,0,1,0,0),hn.globalCompositeOperation="source-over",hn.clearRect(0,0,rr.width,rr.height),hn.setTransform(r,0,0,r,0,0);const d=Xb?1:XY(n-l);hn.translate(s/2,i/2),hn.scale(d,d),L7(hn,t,0,0),hn.globalCompositeOperation="destination-in",hn.setTransform(1,0,0,1,0,0),hn.drawImage(no,0,0),hn.globalCompositeOperation="source-over",e.drawImage(rr,a,c,s,i)}function E7(){D("tiScoreSlot")?.classList.remove("on"),ZP(),u.tapArm=!1}function uX(){D("tawInject")?.classList.add("on")}function fX(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function dX(){E7();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}Ao={cx:r,cy:s,w:n,h:o}}let Ja=0,_l=0,Xf=!1;const hX=$1.attente;function S7(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function pX(e,t,n){return Math.floor(S7(e,t)*Lf(n))}function P7(){Ja&&clearTimeout(Ja),_l&&clearTimeout(_l),Ja=0,_l=0}function T7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function D7(){Ja&&clearTimeout(Ja),Ja=0,!(Xf||!u.injecting)&&(Xf=!0,D("tiScoreSlot")?.classList.add("on"),Ec.onStake(Math.floor(u.souffle),Math.max(1,u.mult),Lf(zH())))}function mX(e){Xf&&yt.setMult(Lf(e))}function gX(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(jH(mX),P7(),Xf=!1,u.tapArm=!0,Ja=setTimeout(D7,hX))}function n6(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function yX(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=J((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function o6(e){const t=UY();t&&zY(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?b7(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function bX(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/bF);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=yF&&(u.relic=null,sX(),NY(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)n6(n,.994,e,t),Ug(n);if(o6(null),u.injT>=xF){dX();const n=eX();u.chosenKey=n,u.injName=Hb[n].toUpperCase(),aX(),E7(),uX(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){yX(o,n),Ug(o);continue}const r=o.depart??0;if(n<r){n6(o,.95,e,t),Ug(o);continue}o.arc||WY(o),HY(o,n-r,Rp),jY(o,b7(n-r)),o.a=Wb(n-(o.pose??0)).eclat}o6(n),n>=A7&&(u.shards=[],no=null,eo=null,rr=null,hn=null,Ao=null,gX())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<DC),u.injPhase!=="tirage"}function xX(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=GH();D7(),u.mise=pX(u.souffle,u.mult,e);const t=yt.valider(u.mise),n=u.chosenKey,o=()=>{if(_l=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){_l=setTimeout(o,400);return}Ec.onLaunch(n,e)}},r=T7()?0:dt.lancer+(t?jP:0);return r>0?_l=setTimeout(o,r):o(),!0}function R7(){P7(),ZP(),Xf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,Ao=null,jn=null,no=null,eo=null,rr=null,hn=null}function vX(){const e=D("tawCanvas");if(!jn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:jn.txt,fs:jn.fs,fam:jn.fam,weight:BC,track:FC,x:t.left+jn.cx,y:t.top+jn.cy}}catch{return null}}const Ze={active:!1,dx:0,dy:0,cote:0},Kf=Math.PI/180;function B7(e,t){const n=e*Kf,o=t*Kf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function F7(e,t){const n=t*Kf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function $7(e){return{pitch:Math.atan2(e.y,e.z)/Kf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Kf}}function Zb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function ex(e){const t=(Math.abs(e)-Pa.mort)/Pa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Pa.courbe)}function MX(e,t){let n=ex(Zb(e.roll,t.roll)),o=ex(Zb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function I7(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function _7(){return(Math.round(I7())%360+360)%360}const cu=new Map;let r6=null,La=[],s6=0;function q7(){cu.clear(),La=[],Ze.dx=0,Ze.dy=0,Ze.cote=0}function wX(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function h1(e){D("taw")?.classList.toggle("prise",e)}function AX(e,t,n=performance.now()){if(e===null||t===null)return;const o=_7(),r=$7(F7(B7(e,t),o));o!==r6&&(r6=o,La=[],Ze.dx=0,Ze.dy=0,Ze.cote=0,h1(!1));let s=cu.get(o);if(!s){if(La.length||(s6=n,h1(!0)),La.push(r),n-s6<Pa.prise){i6();return}s=wX(La),cu.set(o,s),La=[],h1(!1)}const i=MX(r,s);Ze.dx+=(i.dx-Ze.dx)*Pa.lissage,Ze.dy+=(i.dy-Ze.dy)*Pa.lissage,Ze.cote+=(ex(Zb(r.roll,s.roll))-Ze.cote)*Pa.lissage,Math.abs(Ze.dx)<.02&&(Ze.dx=0),Math.abs(Ze.dy)<.02&&(Ze.dy=0),Math.abs(Ze.cote)<.02&&(Ze.cote=0),i6()}function i6(){Ze.active||(Ze.active=!0,D("taw")?.classList.add("tilt"))}let a6=!1,c6=!1,ha=null;const Bp=new Set;function l6(){c6||(c6=!0,window.addEventListener("deviceorientation",CX))}function CX(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Bp.size){const n=$7(F7(B7(e.beta,e.gamma),I7()));for(const o of Bp)o(n,t)}AX(e.beta,e.gamma,t)}function Fp(){if(ha)return ha;if(typeof matchMedia!="function"||!matchMedia(Ad).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(l6(),ha=Promise.resolve(!0),ha):(ha=t.call(e).then(n=>(n==="granted"&&l6(),n==="granted")).catch(()=>(ha=null,!1)),ha)}function O7(e){return Bp.add(e),()=>Bp.delete(e)}function kX(e){cu.clear(),cu.set(_7(),{...e}),La=[],h1(!1)}function U7(){return cu.size>0}function LX(){if(a6||(a6=!0,!matchMedia(Ad).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Fp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Fp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Un={u:!1,d:!1,l:!1,r:!1},Nn={active:!1,dx:0,dy:0};function EX(){let e=0,t=0,n=0;const o=Un.l||Un.r||Un.u||Un.d;return Nn.active?(e=Nn.dx,t=Nn.dy,n=e):o||!Ze.active?(Un.l&&(e-=1),Un.r&&(e+=1),Un.u&&(t-=1),Un.d&&(t+=1),n=e):(e=Ze.dx,t=Ze.dy,n=Ze.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function k2(){Un.u=!1,Un.d=!1,Un.l=!1,Un.r=!1,Nn.active=!1,Nn.dx=0,Nn.dy=0}function u6(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let f6=!1;function SX(e){f6||(f6=!0,Sr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return fP(),t.preventDefault(),!0;const n=u6(t);return n?(Un[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=u6(t);n&&(Un[n]=!1)}),gv(k2),LX(),TX(),PX(e),DX(e))}function PX(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function TX(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Nn.dx=0,Nn.dy=0):(Nn.dx=l/d,Nn.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Nn.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Nn.active=!1,Nn.dx=0,Nn.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function DX(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():fP()})}function jc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:Ik()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(iH(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,Fu(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:xv})),u.gcElan=0,u.lives<=0?(Ec.onDeath(),!0):!1)}function RX(){const e=Math.floor(u.souffle);u.souffle=0,m0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:xv}),u.mult>1&&(u.mult=1,Fu(!1)),u.gcElan=0,u.lives=0,u.invulnTimer=0,u.stunTimer=0,Ec.onDeath()}function BX(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*Q$(vf())*pk(u.width)*Qq(),u.targetGap=J(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function FX(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Wl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function $X(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Wl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<xn+s?(a=2*(xn+s)-a,r<0&&(r=-r)):a>t-xn-s&&(a=2*(t-xn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Bs(l)||Xr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ye;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=J(i,d[0],d[2]),p=J(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],L=d[3]-a,k=Math.min(A,w,C,L);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Zk(e)}const ri={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function IX(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ri.ecart+0,y:u.birdY+t*ri.ecart+o,vx:e*ri.elan,vy:t*ri.elan,life:ri.vie,maxLife:ri.vie,r0:2,a:.26,glycine:n})}function d6(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=EX();YU(e,t,n);const r=!u.apercu&&!u.dlLock&&(!Ta()||ep())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=Pi*(u.injecting?.45:1)*Math.min(1,n),C=x<0?U$(u.currentSpeed*u.slowMul):1,L=u.birdX,k=u.birdY;u.birdX=J(u.birdX+x*w*C,Be,u.width-Be),u.birdY=J(u.birdY+A*w,xn+Be,u.height-xn-Be),s=(u.birdX-L)/(Pi*C),i=(u.birdY-k)/Pi}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=W$(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=Y$();r&&u.smokeTimer%ri.tous===0&&s<-.35&&IX(1,0,c),NJ(),qJ();for(const x of u.smoke)x.vx===void 0?x.x-=Fe.derive:(x.x+=x.vx-(x.derive??ri.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),IJ(r,i,c),AW(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/Mv),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Vl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/EF)),!u.injecting&&!u.dlLock&&!Vl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/SF)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?q0.relique:u.slowActive?q0.ralenti:1;if(u.frein=z$(u.frein,l),u.slowMul=u.frein*u.bouVit,BX(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(Yq(),Xq(RX))return!1;YJ(),Cz(),_z(o)}zm(),WL();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=J((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(sF-1)*x*u.tn.fade}const d=f*u.bouVit*q$(u.width,u.height)*(u.apercu?pF:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),eO();const h=u.progress+O$(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*hF),g=!u.injecting&&!Tv(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!Ww());g&&!z1(u)&&UL.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=gF&&(VJ(),u.relicTimer=TC)),y&&u.mult<py&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(JJ(),u.braiseTimer=uF)),u.spawnTimer<=0&&(!u.injecting&&A_()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!KJ()&&(!Ta()||Nq())&&!Ww()&&(u.svPhase==="salve"?rW():L_()),u.spawnTimer=u.svPhase==="salve"?ZJ(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)FX(x);else if(x.bouncy)$X(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Wl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Wl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(m_(),Zq(),Kq(),pW(),Uq()&&CG(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&(!Ta()||ep())){for(const x of u.obs)if(!(x.dead||x.inerte||Bs(x)||Xr(x))){if(x.t==="gate"){if(Rr(x,()=>o3(x))&&jc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ye;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const L=w<=80?40:w<=120?15:5;u.progress+=L,u.souffle+=L,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${L}`,life:42,col:tc}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:tc}),JW()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Rr(x,()=>GJ(x))&&jc())return!1}else if(x.t==="couloir"){if(Rr(x,()=>r3(x))&&jc())return!1;!x.passe&&x.x+(x.w??ye)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Rr(x,()=>DA(x,7))&&jc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];wy(x).map((C,L)=>[(A[L]??4)*Math.cos(C),(A[L]??4)*Math.sin(C)]).forEach((C,L)=>{x.nested&&L===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:A4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...W1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Rr(x,()=>zJ(x,8))&&jc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];wy(x).map((C,L)=>[(A[L]??8.5)*Math.cos(C),(A[L]??8.5)*Math.sin(C)]).forEach((C,L)=>{if(x.nested&&L===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:A4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...W1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Rr(x,()=>DA(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?Bm:To);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&JL())}}else if(WJ(x))HJ(x);else if(Rr(x,()=>cP(x))&&jc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;if(u.floats=u.floats.filter(x=>x.life>0),cH(),n_(),u.cueillette&&++u.cueillette.age>=rH&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!Ta()){if(u.progress+=.5*u.bouVit,!u.avale.aspire){const x=u.gcElan>0?IC.facteur:1;u.souffle+=.5*u.bouVit*x,u.gcElan>0&&u.gcElan--}u.flightFrames++}!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if(QM()&&HG(b,x)||b.noir)YG(b)&&(u.braise=null);else if(Dy(b))b.trem=(b.trem??0)+1,b.rot+=Gr.vrille*b.trem/Math.max(1,Gr.tremble),b.trem>=Gr.tremble&&_L();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=It+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.max(u.mult,Math.min(py,u.mult+1)),Fu(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Qi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(Dy(M))M.trem=(M.trem??0)+1,M.trem>=ns.tremble&&qL();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=It+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!js()&&!z1(u)&&Ec.onRelicCaptured()}return P_(),xO(),WG(),HW(),SW(),qW(Z()),QW(Z()),$O(),gU(),bX()}let h6=null,Ea=null,p6=!1;function m6(e,t){t!==p6&&(p6=t,e?.classList.toggle("plie",t))}function _X(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==h6&&(h6=e,Ea=e.getContext("2d")),!Ea)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return Ea.setTransform(s,0,0,s,0,0),Ea.clearRect(0,0,o.width,o.height),Ea.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function si(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function m3(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function g6(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function tx(e,t,n,o){if(o<=n||e.length<2)return[];const r=[g6(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(g6(e,t,o)),r}function Fr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function qX(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=m3(e);return tx(e,r,0,r[r.length-1]*t)}function y6(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function b6(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Fr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function OX(e,t,n,o,r,s,i){const a=Math.min(o+He,t.boite.x1+r),c=Fd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,L)=>C-L);const f=e.xBouche+r,d=J(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const L=C-r;if(C>=f||L>=e.xBouche){y=m.length,b=g.length,m.push(...b6(h,r,d),...y6(h,r,a).slice(1)),g.push(...b6(p,r,d),...y6(p,r,a).slice(1));break}C>f-d||(m.push([C,Rd(e,n,L)]),g.push([C,Bd(e,n,L)]))}const M=e.xPente-c+r,x=C=>C>=Xm?C:0,A=x(J(M-s,0,i)),w=x(J(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function UX(e,t,n,o,r,s,i){const a=l=>cE(t,l[0]-r,l[1]),c=t.grille?void 0:l=>TU(t,l[0]-r,l[1]);return bU(NX(OX(e,t,n,o,r,s,i)),Xm,!0,void 0,a,c)}function NX(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...Fr(i,[0,-1],[1,0],o),...s(t,e.nH),...Fr(a,[1,0],[0,1],r),...Fr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Fr(c,[-1,0],[0,-1],o),Fr(i,[0,-1],[1,0],o)[0]]}function QX(e,t,n){const o=-He,r=e+He,s=-He,i=t+He,a=Math.max(0,n-He),c=[[o,t/2],...Fr([o,s],[0,-1],[1,0],a),...Fr([r,s],[1,0],[0,1],a),[r,t/2]],l=m3(c),f=l[l.length-1];return c.push(...Fr([r,i],[0,1],[-1,0],a),...Fr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+He-a+Math.PI*a/2}}function jX(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=QX(t,n,o),c=m3(s),l=c[c.length-1],f=(1-r)*a,d=[tx(s,c,f,i-f),tx(s,c,i+f,l-f)];for(const h of d)si(e,h)}function GX(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),m6(t,!1);return}e.style.display="block";const r=_X(e,t);if(!r||!Ea)return;m6(t,!0);const s=Ea,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=$d(),h=o.ploie,p=Math.max(0,r.rayon-He);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);si(s,UX(n,o,a,i,u.dlS,g,p));const y=m?1:Id(n);for(const b of o.murs){const M=pE(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,si(s,qX(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of cp(o,d,f))si(s,m);for(const m of o.murs)si(s,uc(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)si(s,sE(g));const m=oe.sortie;x6(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...cp(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[uc(g.base,g.graine,d,f,h,10),g.graine])];if(l-oe.effondre<zX)for(const[g,y]of m)si(s,N7(g,y));u.lives>0&&l>=Ir.recadre&&x6(s,i,a,r.rayon,(l-Ir.recadre)/(Ir.recadreFin-Ir.recadre));return}}const zX=120;function x6(e,t,n,o,r){const s=Ar(r/.45),i=Ar((r-.4)/.45),a=Math.max(0,o-He);if(i<=0&&s>0){const c=(t/2+He-a)*s;for(const l of[-He,n+He])si(e,[[t/2-c,l],[t/2+c,l]])}i>0&&jX(e,t,n,o,i)}function N7(e,t){const n=Math.max(0,u.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function VX(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){HX(e,t);return}let[o,r]=lc(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:J(Id(m)*1.5,0,1)}else n==="porte"?i=Ar((u.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=N7([[o,r]],.5)[0]);if(s<=.01)return;const a=Qa(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:Ye,p=h===H?Ye:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ye,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const JX=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function WX(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=ot,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function HX(e,t){const n=u.dlT,o=oe.sortie,r=Z(),s=dE(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Ar(n/30):.7;WX(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...YX(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Qa(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=J(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Qa(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Qa(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=ot;for(const d of JX){const h=f+2+d.v*(1-(1-J(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=ot,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function YX(e){const[t,n]=lc(e,e.sortie);return{x:t,y:n}}const XX=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function Q7(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=ot;const i=a=>r[a];for(const[a,c,l]of XX){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const nx=Ir,ox=bi,In=(e,t)=>e[t];function KX(e,t){return Ti.large*(1-t*(1-J((1-e)/.2,.35,1)))}const Rh=new Float32Array(Xo),Bh=new Float32Array(Xo);function ZX(e,t,n){const o=t.t;if(o>=ox.retraitFin)return;const r=In(t.qx,0),s=In(t.qy,0),i=In(t.qx,Xo-1),a=In(t.qy,Xo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<nx.accroche?1:kt((o-ox.lache)/8);for(let p=0;p<Xo;p++){const m=p/(Xo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Rh[p]=In(t.qx,p)+l*g,Bh[p]=In(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Xo-1,p+1),b=In(Rh,y)-In(Rh,g),M=In(Bh,y)-In(Bh,g),x=Math.hypot(b,M)||1,A=m*KX(p/(Xo-1),d)/2;return[In(Rh,p)-M/x*A,In(Bh,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Xo;p++)e.lineTo(...h(p,1));for(let p=Xo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function eK(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function j7(e,t,n,o){if(t.t<nx.accroche||t.t>=ox.mue+nx.efface)return;e.save(),e.globalAlpha*=1-jI(t.t);const r=In(t.qx,0)-t.vuX,s=In(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])eK(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Ti.large,o);e.restore()}function tK(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,ZX(e,t,n),j7(e,t,!1,n),e.restore())}function nK(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,j7(e,t,!0,n),e.restore())}const oK=(()=>{const e=[],[t,n]=Xe.ricochets;for(let l=0;l<ft.gerbe.n;l++)e.push({sorte:"gerbe",t:Xe.poc,contact:-1});const[o,r]=ft.trainee.de;for(let l=0;l<ft.trainee.n;l++){const f=(l+Q(13,l,0,1))/ft.trainee.n;e.push({sorte:"trainee",t:t+(n-t)*(o+(r-o)*f),contact:-1})}$L().slice(0,-1).forEach((l,f)=>{for(let d=0;d<ft.contact.n;d++)e.push({sorte:"contact",t:l.t,contact:f})});const[i,a]=Xe.mue,c=i+(a-i)*ft.mue.part;for(let l=0;l<ft.mue.n;l++)e.push({sorte:"mue",t:c,contact:-1});return e})();function rK(e,t){const n=Qm(t.rond,t.rond.r,t.a,t.H,t.r),o=Oy(e,n,t.a,t.H,t.r);if(o){const r=Oy(Math.max(Xe.ricochets[0],e-.02),n,t.a,t.H,t.r)??n,s=Math.hypot(o.x-r.x,o.y-r.y)||1;return{x:o.x,y:o.y,dx:(o.x-r.x)/s,dy:(o.y-r.y)/s}}return e<Xe.ricochets[0]?{x:t.rond.x,y:t.rond.y,dx:n.dx,dy:n.dy}:{x:t.a.x,y:t.a.y,dx:0,dy:0}}const v6=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function sK(e,t,n,o){const r=Q(13,t,1,0),s=Q(13,t,2,0),i=ft[e.sorte],a=(i.force[0]+(i.force[1]-i.force[0])*r)*o;let c;return e.sorte==="gerbe"?c=Math.atan2(n.dy,n.dx)+(s-.5)*ft.gerbe.eventail:e.sorte==="trainee"?c=Math.atan2(-n.dy,-n.dx)+(s-.5)*ft.trainee.eventail:e.sorte==="contact"?c=-Math.PI/2+(s-.5)*ft.contact.eventail:c=-Math.PI/2+(s-.5)*ft.mue.eventail,{vx:Math.cos(c)*a,vy:Math.sin(c)*a-i.monte*o}}function iK(e,t,n){const o=[];return!(e>=Xe.poc)||e>=Xe.fin||oK.forEach((r,s)=>{const i=e-r.t;if(i<0)return;const a=Q(13,s,3,0),c=Math.min(ft.vie[0]+(ft.vie[1]-ft.vie[0])*a,Xe.fin-r.t-.02);if(i>=c)return;const l=rK(r.t,t),{vx:f,vy:d}=sK(r,s,l,n),h=ft.frein,p=ft.gravite*n/h,m=1-Math.exp(-h*i),g=Q(13,s,4,0),y=Q(13,s,5,0),b=Q(13,s,6,0),M=Math.sin(i*(5+4*b)+g*20)*ft.flotte*n*v6(i*2),x=i/c,A=(ft.taille[0]+(ft.taille[1]-ft.taille[0])*y)*n;o.push({x:l.x+f*m/h+M,y:l.y+p*i+(d-p)*m/h,rot:g*6+i*(6+10*y)*(b<.5?-1:1),bascule:Math.cos(i*(9+8*a)+b*10),alpha:(x<.7?1:1-(x-.7)/.3)*v6(i/.05),l:A,h:A*ft.long,couleur:Gl[Math.floor(Q(13,s,7,0)*Gl.length)]})}),o}const aK="Esquive et retiens le chemin.";function G7(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:Q(11,o,1,0),v:Q(11,o,2,0),allume:Q(11,o,3,0),depart:Q(11,o,4,0),phase:Q(11,o,5,0)*Math.PI*2,taille:Q(11,o,6,0),angle:Q(11,o,7,0)*Math.PI*2,elan:Q(11,o,8,0)}))}function z7(){const e=yo,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse/e.vite}}function cK(e,t=!1){const n=yo,o=e*q,r=z7();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)*n.vite/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function Qg(e,t,n,o,r,s,i=yo.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function lK(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,aK,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return hp(n,d)},mesurerEtiquette(d){return hp(o,d)},retirer(){t.remove()}}}function V7(e,t,n,o,r=0){if(!r){e.textAlign="center",e.fillText(t,n,o);return}const s=a=>e.measureText(a).width,i=n-yM(t,s,r)/2;e.textAlign="left";for(const a of jE(t,s,r))a.signe.trim()&&e.fillText(a.signe,i+a.x0,o)}function uK(e,t,n,o,r=0){const s=document.createElement("canvas"),i=s.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.font=t;const a=Math.ceil(yM(e,f=>i.measureText(f).width,r));s.width=a+4,s.height=Math.ceil(n*1.4+4),i.font=t,i.textBaseline="middle",i.fillStyle="#000",V7(i,e,s.width/2,s.height/2,r);const c=i.getImageData(0,0,s.width,s.height).data,l=[];for(let f=o/2;f<s.height;f+=o)for(let d=o/2;d<s.width;d+=o)c[(Math.floor(f)*s.width+Math.floor(d))*4+3]>60&&l.push([d-s.width/2,f-s.height/2]);return l}const Fh=new Map;function g3(e){const t=`${e.police}|${e.texte}|${e.espace??0}`;let n=Fh.get(t);return n||(n=G7(uK(e.texte,e.police,e.corps,Math.max(2,e.corps*yo.pas),e.espace)),Fh.size>8&&Fh.clear(),Fh.set(t,n)),n}function J7(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=hQ(t.texte,t.x,o=>e.measureText(o).width,t.espace);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}const $h=new Map;function fK(e,t){const n=`${t.police}|${t.texte}|${t.x}|${t.espace??0}`;let o=$h.get(n);return o||(o=GE(J7(e,t)),$h.size>8&&$h.clear(),$h.set(n,o)),o}function dK(e,t,n,o){const r=e.globalAlpha;e.save(),e.font=t.police,e.textBaseline="middle",e.fillStyle=t.couleur??`rgb(${Re.etoiles[0]})`,n.forEach((s,i)=>{const a=VE(r2(i),o);a<=.01||(e.save(),e.beginPath(),e.rect(Math.max(s.x0,t.x-1e4),t.y-2*t.corps,Math.min(s.x1,t.x+1e4)-Math.max(s.x0,t.x-1e4),4*t.corps),e.clip(),e.globalAlpha=r*a,V7(e,t.texte,t.x,t.y,t.espace),e.restore())}),e.restore(),e.globalAlpha=r}const M6=(e,t)=>(e%t+t)%t,Gc=8;function W7(e,t,n,o,r={dx:0,dy:0},s=!1,i=0){if(n<0)return;const a=yo,c=g3(t);if(!c.length)return;const l=fK(e,t);l.length&&dK(e,t,l,n);const f=Array.from({length:Gc},()=>new Path2D),d=Array.from({length:Gc},()=>new Path2D);for(const p of c){const m=t.x+p.tx,g=l.length?zE(l,m):0,y=gQ(g,n,!1,s),{part:b,eclat:M}=y,x=y.alpha*(i>0?xQ(b,i):1);if(x<=.01)continue;const A=t.y+p.ty,w=o.x+p.u*o.w,C=o.y+p.v*o.h,L=yQ(p,b),k=m+(w-m)*b+Math.sin(b*Math.PI)*(p.v-.5)*a.courbe+L.dx,P=A+(C-A)*b+L.dy,S=b>0&&!i?o.x+M6(k+r.dx*b-o.x,o.w):k,T=b>0&&!i?o.y+M6(P+r.dy*b-o.y,o.h):P,I=.85+.15*Math.sin(n*5+p.phase),B=a.etoile.r*(.6+.8*p.taille)*b+a.eclat.r*M,_=(a.etoile.force*b+I*M)*x,F=Math.min(Gc-1,Math.floor(_*Gc));if(!(F<=0)&&(d[F].moveTo(S+B,T),d[F].arc(S,T,B,0,Math.PI*2),M>.05)){const R=a.eclat.halo*M;f[F].moveTo(S+R,T),f[F].arc(S,T,R,0,Math.PI*2)}}const h=Re.etoiles[0];for(let p=1;p<Gc;p++){const m=(p+.5)/Gc;e.fillStyle=`rgba(${h},${(m*a.eclat.force).toFixed(3)})`,e.fill(f[p]),e.fillStyle=`rgba(${h},${m.toFixed(3)})`,e.fill(d[p])}}let v0=null,M0=null;function hK(e,t,n){const o=Tf(e,t);return{x:(Z()?0:-n*q*$.derive)+o.x,y:o.y}}function pK(e,t,n,o,r){if(Z())return;const s=z7(),i=t.age*q,a=Math.round(s.lu/q),c=hK(t,n,t.age);(t.age<a||M0?.tube!==t)&&(M0={tube:t,...c}),!(i<s.lu)&&(v0?.tube!==t&&(v0={tube:t,texte:r()}),v0.texte&&W7(e,v0.texte,(i-s.lu)*yo.vite,o,{dx:c.x-M0.x,dy:c.y-M0.y}))}let p1=null;function mK(e,t,n,o,r){if(Z()||t<0)return;if(p1?.cle!==n){const a=r(),c=a?g3(a).map(l=>a.x+l.tx):[];p1={cle:n,texte:a,nuage:a&&c.length?bQ(a,Math.min(...c),Math.max(...c),O1.etiquette.nuage):null}}const{texte:s,nuage:i}=p1;s&&W7(e,s,t,i??o,void 0,!1,O1.etiquette.nuage.eteint)}function gK(){v0=null,M0=null,p1=null}let m1=null;function yK(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=PM({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ps.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ps.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:G7(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function bK(e,t){const n=Math.round(t.h*Ps.corps),o=`${e}|${n}`;return m1?.cle!==o&&(m1={cle:o,texte:yK(e,n)}),m1.texte}let $p=[],Zn=null;function xK(){return $p}const w6=(e,t)=>(e%t+t)%t,s0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},zc=8;function vK(e,t,n,o,r,s){if($p=[],!n){Zn=null;return}const i=yo,a=Ps,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Tf(t,r),h={x:(c?0:-t.age*q*$.derive)+d.x,y:d.y};l<f||!Zn?Zn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Zn.tube!==t?Object.assign(Zn,{tube:t,x:h.x,y:h.y}):(Zn.dx+=h.x-Zn.x,Zn.dy+=h.y-Zn.y,Zn.x=h.x,Zn.y=h.y);const{dx:p,dy:m}=Zn,g=bK(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=PM(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Xn(r),C=M.map((T,I)=>Lj(n,I,o,c)),L=Array.from({length:zc},()=>new Path2D),k=Array.from({length:zc},()=>new Path2D);g.etoiles.forEach((T,I)=>{const B=C[g.ligne[I]];if(B<=0)return;const _=c?B:s0((B-T.allume*.75)/.25);let F=0;if(l>=f){const ie=i.disperse*(1-i.ecart);F=c?1:s0((l-f-T.depart*i.disperse*i.ecart)/ie)}if(_<=.01)return;const R=1-F,U=Qg(x+T.tx,A+T.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,W=s.y+T.v*s.h,G=U.x+(O-U.x)*F+Math.sin(F*Math.PI)*(T.v-.5)*40,Y=U.y+(W-U.y)*F,ee=F>0?s.x+w6(G+p*F-s.x,s.w):G,le=F>0?s.y+w6(Y+m*F-s.y,s.h):Y,V=.85+.15*Math.sin(l*5+T.phase),j=i.etoile.r*(.6+.8*T.taille)*F+i.eclat.r*U.s*R,X=(i.etoile.force*F+V*R)*_,te=Math.min(zc-1,Math.floor(X*zc));if(!(te<=0)&&(k[te].moveTo(ee+j,le),k[te].arc(ee,le,j,0,Math.PI*2),R>.05)){const ie=i.eclat.halo*U.s*R;L[te].moveTo(ee+ie,le),L[te].arc(ee,le,ie,0,Math.PI*2)}});const P=wK(n),S=P&&l>=f?AK(Re.etoiles[0],qw(P,n.precedent),s0((l-f)/a.teinte)):Re.etoiles[0];for(let T=1;T<zc;T++){const I=(T+.5)/zc;e.fillStyle=`rgba(${S},${(I*i.eclat.force).toFixed(3)})`,e.fill(L[T]),e.fillStyle=`rgba(${S},${I.toFixed(3)})`,e.fill(k[T])}l>=f+i.disperse||M.forEach((T,I)=>{if(!T.reponse)return;const B=C[I];if(B<=0)return;const _=g.lignes[I],F=Qg(x+_.g-a.ecart*b,A+_.y,x,y,w.cx,w.cy,a.fuite),R=Qg(x+_.d,A+_.y,x,y,w.cx,w.cy,a.fuite),U=T.reponse===P;let O=B,W=1;if(l>=f){const ie=(l-f)/i.disperse;U?(W=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),O*=1-s0((ie-.4)/.6)):O*=1-s0(ie*3)}const G=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+I),Y=Math.max(2.5,a.etoile.r*b*F.s)*G*W,ee=Math.max(8,a.etoile.halo*b*F.s)*G*W,le=qw(T.reponse,n.precedent);O>.01&&MK(e,F.x,F.y,Y,ee,le,O);const V=b*a.interligne*Math.min(F.s,R.s),j=a.cible,X=Math.min(F.x-ee,R.x)-j,te=Math.max(R.x,F.x+ee)+j;$p.push({reponse:T.reponse,texte:T.texte,x:F.x,y:F.y,r:Y,boite:{x:X,y:(F.y+R.y)/2-V/2,w:te-X,h:V},ouverte:B>=1&&!n.mode})})}function MK(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ps.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Re.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function wK(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function AK(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function CK(){m1=null,$p=[],Zn=null}const kK=2,H7=Math.PI*2,{trait:lu,juste:A6,faux:LK}=re.couleurs;function rx(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=i2(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,L]=p(d[w],h);w>0?e.lineTo(C,L):e.moveTo(C,L)}e.globalAlpha=g*re.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=re.filsPas){const C=d[w];if(C.z-h<.4)continue;const[L,k]=p(C,h),[P,S]=p(C,C.z);e.moveTo(L,k),e.lineTo(P,S)}e.globalAlpha=g*re.fils*c,e.lineWidth=re.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,L]=p(d[w],d[w].z);w>0?e.lineTo(C,L):e.moveTo(C,L)}e.globalAlpha=g*re.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,Y7(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,H7),e.fillStyle=o,e.fill(),e.globalAlpha=g}function EK(e,t,n,o,r){if(r<=0||o.trace<=0)return;const s=e.globalAlpha;e.save(),uu(e,o.boite,re.carte.rayon*o.s),e.clip(),e.globalAlpha=s*r*iS(t,n).alpha*o.trace,rx(e,t,n,lu,2.2,1,o),e.restore(),e.globalAlpha=s}function Y7(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,H7),e.fillStyle=Re.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function uu(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function sx(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const Ih=1e5;function SK(e,t){sx(e,t),uu(e,t.pl.boite,re.carte.rayon*t.pl.s),e.rect(-Ih,-Ih,2*Ih,2*Ih),sx(e,t,!0),e.clip("evenodd")}function X7(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=re.carte,c=e.globalAlpha,l=t.pts.map((h,p)=>{const m=ca(t,p,n);if(m.alpha<=0||m.boite.x+m.boite.w<n.x-m.boite.h)return null;const g=i?i(p):{part:1,alpha:1,marques:1};if(g.alpha<=0)return null;const y=s?s(p,m):0;if(y>=1)return null;let b=0;if(!r&&g.alpha<1){const M=Ra(n);b=-(1-g.alpha)*(m.cy-(M.y+M.h/2))}return{pl:m,e:g,l:y,dy:b}}),f=rS(t,r),d=PK(f.k,f.juste?A6:LK);for(let h=t.pts.length-1;h>=0;h--){const p=l[h];if(!p)continue;const{pl:m,e:g,l:y}=p,b=iS(t,h),M=y>0?Math.pow(1-y,1.6):1,x=y>0?(1-y)*(1-y):1,A=y>0?1+(kK-1)*y:1,w=c*o*g.alpha*m.alpha;e.save();for(let k=0;k<h;k++){const P=l[k];P&&SK(e,P)}sx(e,p),uu(e,m.boite,a.rayon*m.s);const C=b.tenu;e.strokeStyle=d,e.globalAlpha=w*x*(C?a.bordPris:a.bord)*(g.bord??1),e.lineWidth=C?1.6:1,g.bord!==0&&e.stroke(),m.trace>0&&(e.save(),e.clip(),e.globalAlpha=w*b.alpha*m.trace,rx(e,t,h,d,2.2,g.part,m,M,x,A,!0),h===t.iVrai&&sS(t)&&(e.globalAlpha=w*m.trace,rx(e,t,h,A6,3,OQ(t,r),m,M,x,A,!1)),e.restore());const L=w*x*m.trace*(g.marques??1);L>0&&(RK(e,KE(m),C,d,L),TK(e,h+1,m,d,L),m.trace>0&&(e.save(),uu(e,m.boite,a.rayon*m.s),e.clip(),DK(e,t,h,m,d,L*m.trace),e.restore())),e.restore()}e.globalAlpha=c}function PK(e,t){if(e<=0)return lu;if(e>=1)return t;const n=parseInt(lu.slice(1),16),o=parseInt(t.slice(1),16);let r="#";for(const s of[16,8,0]){const i=Math.round((n>>s&255)+((o>>s&255)-(n>>s&255))*e);r+=i.toString(16).padStart(2,"0")}return r.toUpperCase()}function TK(e,t,n,o,r){const s=re.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function DK(e,t,n,o,r,s){const i=re.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(C6).width,l=SQ(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(C6,l.x,l.y)}const C6="Départ";function RK(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:re.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,uu(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const i0=8;function ix(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=JQ(t,n,o,i,r);if(!a.length)return;const c=CM(t.sortie),l=c<0?1:1-tb(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=YQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}y3(e,f)}function y3(e,t){const n=Array.from({length:i0},()=>[]);for(const r of t){const s=Math.min(i0-1,Math.floor(r.alpha*i0));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=Re.etoiles[0];for(let r=1;r<i0;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/i0).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const ax=2.2*1.6;function BK(e,t,n,o,r,s=!1){const i=KQ(t,s),a=CM(t.sortie,s);if(i<0||a>=ej)return;const c=re.carte,l=ca(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),uu(e,l.boite,f);const h=tb(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=lu,e.lineWidth=1,e.stroke(),e.globalAlpha=d,EK(e,n,0,l,tb(a)));const p=n2(t,Xn(o)),m=uS(i,p,{x:l.ax,y:l.ay},ax);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=lu,Y7(e,l.ax,l.ay,ax)),m.balle>0&&(e.globalAlpha=d*m.balle,o2(e,m.x,m.y,m.r,{balle:t.balle,w:Sv(t),contact:Pm(t.roulis),lisere:Ye,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function FK(e,t,n,o,r=!1){const s=ZQ(CM(t.sortie,r));if(s<=0)return;const i=ca(n,0,o);K7(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Re.etoiles[0])}function K7(e,t,n,o,r,s){const i=Dt.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let Zf=null;function $K(e,t,n,o=!1,r=()=>[]){o||t.verdict<0||Zf?.ch!==t&&(Zf={ch:t,texte:n(),tete:IK(e,r())})}function IK(e,t){return t.map((n,o)=>({plaque:n,points:vQ(n.texte,g3(n.texte)),lettres:J7(e,n.texte),reglage:o===0?Ce.question:Ce.valider,slot:31+2*o}))}function _K(e){return Zf?.ch===e?Zf.tete:[]}function qK(){Zf=null}let _h=null;function Z7(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(_h?.ch!==e||_h.cle!==n)&&(_h={ch:e,cle:n,s:{trace:fj(e,t),tete:_K(e)}}),_h.s}function eT(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function k6(e,t,n,o){const r=ij(o);X7(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=Ud(SM(t,n)).point,i=mj(),a=i.length,c=e.globalAlpha;e.strokeStyle=lu,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=nb(l,o);d<=.01||(e.globalAlpha=c*re.carte.bordPris*d,eT(e,s,ob+f/a,ob+(f+1)/a),e.stroke())}),e.globalAlpha=c}function tT(e,t,n){const o=e.globalAlpha;for(const r of t){const s=mS(r),i=r.plaque,a=i.texte,c=hS(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=nb(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=Ud(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=nb(d,n);p<=.01||(e.globalAlpha=o*p,eT(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function OK(e,t,n,o,r,s,i,a){const c=SM(n,s),l=t2(t.avance,t),f=Z7(n,s);tT(e,f.tete,o);const d=gS(t,r,i,c,f,a),h=[];for(const x of d){const A=xj(t,r,l,x.cible);if(!A)continue;const w=yS(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=1-w.pris+w.pris*Math.pow(A.force,Ce.rond.pale)),h.push(w)}y3(e,h);const{x:p,y:m}=c.depart,g=lj(o);g>0&&K7(e,p,m,g,e.globalAlpha,Re.etoiles[0]);const y=aj(o);if(y<=0||y>=1)return;const b=n2(t,Xn(r)),M=cj(y,b,c.depart,ax);o2(e,M.x,M.y,M.r,{balle:t.balle,w:Sv(t),contact:Pm(t.roulis),lisere:Ye,liseA:Math.min(1,M.r/b.r)})}function UK(e,t,n,o,r,s,i){const a=Z7(n,s);tT(e,a.tete,o);const c=gS(t,r,i,SM(n,s),a);y3(e,c.map(l=>yS(l,o,l.xe,l.ye,1/0)))}const NK=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},QK=8,jK=350,GK=.0015;function Ks(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function zK(e){const t=Ks("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ks("div","tc-tete"),o=Ks("div","tc-textes"),r=Ks("p","tc-question",nS),s=Ks("p","tc-verdict");s.setAttribute("role","status");const i=Ks("p","tc-aide");o.append(r,s,i);const a=Ks("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Ks("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&ZE(l)}),a.addEventListener("click",()=>{l&&tS(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Pr(g),C=A?g.verdict*q:-1,L=Z(),k=rS(g,L),P=Math.round(k.k*100);d(n,`${P},${k.juste}`,()=>{n.style.setProperty("--tc-eclat",`${P}%`),n.style.setProperty("--tc-eclat-couleur",`var(--espace-${k.juste?"juste":"faux"})`)});const S=!w||a2(g,L),T=A?L?Math.max(0,1-C/yo.disperse):S?1:0:1;m(r,T);const I=re.question,B=A?L?C>=I.verdictDe?1:0:NK((C-I.verdictDe)/I.verdictEn):0,_=$Q(g);d(s,_,()=>{s.textContent=_}),m(s,B);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,B);const R=eS(g),U=A&&S&&!L;d(a,`${A},${R},${M},${U}`,()=>{h(a,M&&!A||U),a.disabled=!R});const O=A?g.choisi===g.ici:g.coche===g.ici,W=g.bascule<0&&g.glisse===0,G=KE(ca(g,g.ici,y)),Y=W?`${G.x-y.x},${G.y-y.y},${G.w}`:"part";d(c,`${O},${A},${w},${Y}`,()=>{c.setAttribute("aria-checked",String(O)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,W),W&&Object.assign(c.style,{left:`${G.x-y.x}px`,top:`${G.y-y.y}px`,width:`${G.w}px`,height:`${G.h}px`})})},mesurerQuestion(g){return hp(r,g)},mesurerPlaques(g){return[Rw(r,g),Rw(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function VK(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Ra(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),$w(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),L=r.z0*A.d/Math.max(r.d0,1);pp(g,L,{x:A.x-w-(r.cx-r.px)*L/r.z0,y:A.y-C-(r.cy-r.py)*L/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>QK&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){pp(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){$w(g,M/Ra(y).ecart);return}RQ(g,(s.dernierY-m.clientY)/(Ra(y).h*re.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;TQ(y,(m.clientX-g.x)/Ra(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!PQ(y,b,x,A))return;const w=performance.now();w-i<jK?(BQ(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),DQ(g,Math.exp(-m.deltaY*GK)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const nT=.05;function Ip(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of o9){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+nT;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function oT(e,t,n,o,r=nT,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=r9[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Mi/2)*o-r,c+(d.v-Mi/2)*o-r,Mi*o+2*r,Mi*o+2*r)}}e.clip()}function JK(e,t,n,o,r){if(t.echelle<=.01)return;const s=d2(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>Ga){e.beginPath();for(const c of r9[n])c.h<=r||e.rect(t.x+(c.u-Mi/2)*s-.1,t.y+(c.v-Mi/2)*s-.1,Mi*s+.2,Mi*s+.2);e.clip()}e.fillStyle=Ye,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function rT(e,t,n,o,r,s,i,a=!1){const c=_G(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ht.lisereA,e.lineWidth=ht.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let g1=null;function WK(e,t,n){const o=`${e.x}|${e.y}|${n}`;return g1?.cle!==o&&(g1={cle:o,ch:OG(e,t)}),g1.ch}Iu(()=>{g1=null});let bn=null,sr=null,xl=null,cx=null,Z0=null;const Br=(e,t)=>({x:0,y:0,w:e,h:t});function sT(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const HK=()=>sT().y;function iT(e,t){const{x:n,y:o}=sT();return{x:n,y:0,w:e,h:t+o}}const Wa=(e,t)=>{const n=HK();return{x:0,y:-n,w:e,h:t+n}};function aT(){const e=u.gcTube,t=!!e&&!!e.arret&&!!GM()&&!Z(),n=Qd(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:Eo(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:rj(n)};const o={rogne:Eo(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<RG&&!Z()?{...o,balle:YK}:o}function YK(e,t,n,o,r){const s=u.gcT,i=o/Yi;rT(e,s,t,n,i,u.height,Ye);const a=ub(s);if(!(a>=If)){if(a<=Ga){r();return}e.save(),Ip(e,a,t,n,i),r(),e.restore()}}let _n=null;function XK(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!_n||_n.canvas!==e){const s=e.getContext("2d");if(!s)return null;_n={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(_n.l!==t||_n.h!==n||_n.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),_n.l=t,_n.h=n,_n.dpr=o);const{ctx:r}=_n;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function cT(){_n&&(_n.canvas.width=0,_n.canvas.height=0,_n=null)}function KK(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(Av(n.sortie,r).verre>0||s||n.sortie*q<GC)||o==="retour"&&s&&Yn()<Xe.fermeture[1];if(!n||!i){cT();return}const a=XK();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){eZ(a,e,t);return}if(o==="retour"){ZK(a,n,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*vj(u.gcEssais,u.gcT,r),u.gcQuestion&&vK(a,n,u.gcQuestion,u.gcT,Br(e,t),Eo()),Ky(a,n,Br(e,t),aT());const l=Qd(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&OK(a,n,f,l,Br(e,t),Wa(e,t),Eo(),u.gcEssais?.avance??0);const d=GM(),h=cS(Wa(e,t),d);if(r||ix(a,n,Br(e,t),Eo(),h,"ciel"),lT(a,n,e,t,r),d&&BK(a,n,d,Br(e,t),Wa(e,t),r),r||ix(a,n,Br(e,t),Eo(),h,"cadre"),!u.gcQuestion&&rb(u.gcEssais)&&pK(a,n,Br(e,t),Eo(),()=>{const p=D("tawCanvas");return sr&&p?sr.mesurerAnnonce(p):null}),!u.gcQuestion&&!rb(u.gcEssais)&&u.gcEssais){const p=wS(u.gcEssais,u.gcT,r);mK(a,p.brise,`${u.gcEssais.depuis}|${p.texte}`,Eo(),()=>{const m=D("tawCanvas");return sr&&m?sr.mesurerEtiquette(m):null})}a.globalAlpha=c}Iu(cT);function lT(e,t,n,o,r){const s=u.gcChoix,i=EM(s,r);i<0||!s||UK(e,t,s,i,Br(n,o),Wa(n,o),Eo())}function ZK(e,t,n,o){const r=Yn(),s=Kr(kc(r),!1),i=RL(r,s.r,Hv(oe.boule));if(!(i>.5))return;const a=Br(n,o),c=Xn(a),l=i/mM(),f=Eo(),d={x:c.cx+(f.x-s.x)/l,y:c.cy+(f.y-s.y)/l,w:f.w/l,h:f.h/l};e.save(),e.beginPath(),e.arc(s.x,s.y,i,0,Math.PI*2),e.clip(),e.translate(s.x,s.y),e.scale(l,l),e.translate(-c.cx,-c.cy),ix(e,t,a,d,cS(Wa(n,o),GM())),lT(e,t,n,o,!1),e.restore()}function eZ(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Br(t,n),i=e.globalAlpha;if(Z()){const T=jo(r).entree;if(T<=0)return;e.globalAlpha=i*T,Ky(e,o,s,aT()),e.globalAlpha=i;return}const a=Jv(r);if(a<tZ)return;const c=Kr(r,!1),l=Kr(Math.max(os,r-iQ),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Xn(s),d=c.r/mM(),h=Eo(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(T,I)=>[f.cx+(T-c.x)/d,f.cy+(I-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Ky(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+nZ),zephyr:!1,lueur:CS(r)}),e.restore();const C=h.x-l.x,L=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(L,k),Math.hypot(C,P),Math.hypot(L,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const tZ=.01,nZ=.05;let w0={stick:"",bandeau:""};const L6=new WeakMap;function E6(e){const t=N.largeur,n=N.hauteur,o=`${t}|${n}|${N.origine.x}|${N.origine.y}`,r=L6.get(e);if(r&&r.cle===o)return r.t;const s=e.getBoundingClientRect(),i=D("lavisFond")?.getBoundingClientRect();let a=Xe.main;if(t>0&&n>0&&s.width>0&&s.height>0){const c=s.left+s.width/2-(i?.left??0),l=s.top+s.height/2-(i?.top??0);a=Lq(bL(c,l,t,n,aa(Se)))}return L6.set(e,{cle:o,t:a}),a}function oZ(e,t,n){if(u.gcPhase!=="retour")return;const o=Yn(),r=Z(),s=u.gcChoix;if(bn){const l=r&&s?Math.round(BL(o)*100)/100:0;l>0&&s?bn.poser(s,iT(t,n),l,!1):bn.cacher()}const i=`${Math.round(o*60)}`;i!==w0.bandeau&&(w0.bandeau=i,VL((l,f,d)=>I4(o,E6(d),r)));const a=D("tawStick"),c=a?I4(o,E6(a),r).toFixed(2):"";a&&c!==w0.stick&&(w0.stick=c,a.style.opacity=c==="1.00"?"":c)}function rZ(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Wa(t,n),s=u.gcChoix,i=Z();if(cZ(),aZ(rb(u.gcEssais)?!u.gcQuestion&&!s?cK(o.age,i):0:null,wS(u.gcEssais,u.gcT,i)),!s){bn?.cacher();const f=Qd(u.gcEssais,u.gcT,i),d=u.gcEssais?.cartes;return f>=0&&d&&k6(e,d,r,f),!0}const a=EM(s,i);if(a>=0)return bn?.cacher(),k6(e,s,r,a),!0;const c=wQ(o,i);$K(e,s,sZ,i,iZ),X7(e,s,r,1,i,null,f=>CQ(o,f,i)),FK(e,o,s,r,i);const l=D("tawCanvas");return l&&lZ(l).poser(s,iT(t,n),c,y1()),!0}function sZ(){const e=D("tawCanvas");return bn&&e?bn.mesurerQuestion(e):null}function iZ(){const e=D("tawCanvas");return bn&&e?bn.mesurerPlaques(e):[]}function aZ(e,t){if(!(!sr&&(e??0)<=0&&t.alpha<=0)){if(!sr){const n=D("tawStage");if(!n)return;sr=lK(n)}sr.annonce(e),sr.etiquette(t.texte,t.alpha,t)}}function cZ(){const e=u.gcQuestion,t=xK(),n=D("tawCanvas");if(!e||!n||!t.length&&!xl)return;if(!xl){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),xl={racine:l,boutons:new Map,ecrit:""}}const o=xl,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",PM(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),zM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function lZ(e){return bn||(bn=zK(D("tawStage")??e.parentElement??document.body),cx=VK(e,()=>({ch:u.gcChoix,b:Wa(u.width,u.height),ouvert:y1()})),Z0=t=>{const n=u.gcChoix;if(!(!n||!y1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")IQ(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||_Q(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",Z0,!0),bn.racine.addEventListener("click",t=>{y1()||(t.preventDefault(),t.stopPropagation())},!0),bn)}function y1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&kQ(u.gcTube)}function uZ(){bn?.retirer(),bn=null,xl?.racine.remove(),xl=null,sr?.retirer(),sr=null,gK(),qK(),CK(),cx?.(),cx=null,Z0&&window.removeEventListener("keydown",Z0,!0),Z0=null}function fZ(){uZ(),w0={stick:"",bandeau:""}}Iu(fZ);let v,b1=null;function Wo(e){return b1??e}function dZ(e){v=e}let S6=!1,P6=!1;function hZ(e,t){if(e===S6&&t===P6)return;S6=e,P6=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function _p(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function pZ(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;_p(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;_p(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function uT(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function fT(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);uT(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function dT(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);uT(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function lx(e,t){v.fillStyle=e;for(let n=0;n<4;n++)fT(t,n);v.fillStyle=zd(e,.35);for(let n=0;n<4;n++)dT(t,n)}function mZ(e,t,n){v.fillStyle=e,fT(t,n),v.fillStyle=zd(e,.35),dT(t,n)}function hT(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function gZ(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function ux(e,t){if(e.muet)return;const n=wy(e),o=(.3+.7*J((e.life??0)/Math.max(1,e.fuse??1),0,1))*ql;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*gZ(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function qh(e){return e==="mote"?Gi:Qi}function yZ(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Em/2)}function pT(e,t,n,o,r,s=Sm.lavis){zS(v,e,t,n,o,r,s)}function mT(e){const{couleur:t,alpha:n}=Zh(e*ns.terniT,Ru);return{couleur:t,alpha:n,queue:zd(t,Ti.encre),alphaQueue:n*Ti.opacite}}function bZ(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=mT(e.terni);tK(v,e,t,n)}function xZ(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=mT(e.terni);nK(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,pT(0,0,e.largeur,t,e.a*n),v.restore())}function fx(e){const t=e.y??0;if(e.t==="bomb"){const o=jd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Gd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function vZ(e){const t=e.gc,n=qM(e),o=u.gcT,r=e.x-t.x0,s=Bi(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?tc:Wo(ot):Wo(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&T6(a.poly,r,s);v.fill();for(let a=i?Ha:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||gT(PG(l))!==a||(c||v.beginPath(),T6(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/Ha,v.fill())}v.globalAlpha=n,ql=n*e9(e),(e.t==="bomb"||e.t==="bombsq")&&ql>0&&ux(e,fx(e)),ql=1,v.globalAlpha=1}const Ha=8;function gT(e){return Math.max(0,Math.min(Ha,Math.round(e*Ha)))}function T6(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let ql=1,A0=1;function dx(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?tc:Wo(ot);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ye;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),lx(Pn(qh("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Zh(e.terni,Pn(Qi),Gr),o=n?n.couleur:Pn(qh("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Zh(e.terni,Pn(Qi),Gr),o=n?n.couleur:Pn(qh("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?mZ(o,s,e.branche):lx(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:Pn(qh("mote")),alpha:1}:Zh(e.terni,Pn(Gi)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Em,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=Wo(ot);const n=yk(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=Wo(H);for(const{cote:n,rect:o}of Qs(e,u.height)){const[r,s,i,a]=o,c=QS(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=Wo(H),v.strokeStyle=Wo(H),v.lineWidth=2;const n=jd(e);v.beginPath(),v.arc(e.x,t,n,0,7),yp(e)?v.stroke():v.fill(),ux(e,fx(e));return}if(e.t==="bombsq"){v.fillStyle=Wo(H),v.strokeStyle=Wo(H),v.lineWidth=2;const n=Gd(e);_p(e.x-n,t-n,n*2,n*2,3),yp(e)?v.stroke():v.fill(),ux(e,fx(e));return}if(e.t==="heart"){const n=e.rare?Gi:Ru,o=e.rare&&!Z()?KW(e.battu??0):1,r=(e.s??0)*_M*o;pT(e.x,t,r,n,1,Sm.cueilli),e.rare&&(v.globalAlpha=.75*A0,v.strokeStyle=zd(n,.35),v.lineWidth=.8,v.beginPath(),GS(v,e.x,t,r+yn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=Wo(H),v.strokeStyle=Wo(H),v.lineWidth=2,pZ(e)}function MZ(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function D6(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*MZ(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const R6=new WeakMap;function wZ(e){const t=cn()*vn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*vn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*cF+Xv()*vn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(R6.get(e)??0)+1;R6.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,D6(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,D6(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function B6(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ye,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function yT(e,t,n=1){B6(2,-5,e,t,n),B6(2,5,e,t,n)}function AZ(){v.strokeStyle=Ye,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function F6(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Ff(Ye,tt.papier),_p(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=RW(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ye,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=b3(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(W0[0]).width,M=v.measureText(W0[1]).width,x=-Fb(s,b,M,r)/2;for(const A of LW(s,b,M,r))v.fillText(W0[A.i],x+A.x,.5);v.restore()}function b3(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function CZ(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?TW(g2()):0;if(t?n===0:e.length===0)return;v.save(),v.font=b3(tt.corps);const o=v.measureText(W0[0]).width,r=v.measureText(W0[1]).width;if(t){const s=Fb(n,o,r,tt.corps)+2*DW,i=LP(u.birdX,u.birdY,s,u.width);F6(i.x,i.y,s,i.h,tt.corps,n,0,1,1,i.tx,i.ty)}else{const s=Fb(1,o,r,tt.corps);for(const i of e){const a=PW(i,s,u.width,u.height);F6(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function $6(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=b3(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ye,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function kZ(){if(!u.apercu){if(Z()){const e=UW(LP(u.birdX,u.birdY,0,u.width).h);e&&$6(e.texte,e.x,e.y,Wt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=OW(e);$6(EP(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function LZ(){const e=u.cueillette;if(!e||Z())return;const t=nH(e.age);t!==null&&dx({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Gi:Ru,o=tH(e.age);for(const r of e.rare?ZW(e.age):o?[o]:[])v.strokeStyle=Ff(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Vc=[2,80,87],x1=[40,171,186],EZ=[74,145,159],ed=()=>Jm(EZ),hx=[1,99,111],I6=[24,102,113],bT=[15,109,122],SZ=[171,211,235],PZ=[3,79,88],Rn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,TZ=18;function Mn(e,t){const n=1/(zs()||1),o=Math.min(255,(Vc[0]+(x1[0]-Vc[0])*e)*n),r=Math.min(255,(Vc[1]+(x1[1]-Vc[1])*e)*n),s=Math.min(255,(Vc[2]+(x1[2]-Vc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function x3(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Ci(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?cI(l,r,s):[0,0],h=e*(1+t*(.5+.5*x3(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function qp(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ki(e,t=!0){const n=e.length,o=qp(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=qp(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function _6(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=J((.5+.5*x3(l-n*1.7,t*1.4))*o,0,1),d=qp(e,a===0?i-1:a-1,a),h=qp(e,a,c),p=e[a];v.strokeStyle=Mn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let jg=null;function DZ(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function RZ(){if(u.bouOn){const e=u.bouPh,t=ne.r,n=ne.dur-u.bouT-(Z()?0:ne.ondeImplo),o=J(n/TZ,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ne.endWin){const x=u.bouT/ne.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Rn(ed(),0)),h.addColorStop(.66,Rn(ed(),(.06*r).toFixed(3))),h.addColorStop(.88,Rn(hx,(.18*r).toFixed(3))),h.addColorStop(1,Rn(hx,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=Ci(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=Mn(.06,.2*r),ki(y),ki(Ci(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=Ci(t*p,.3+a,e*.85+.6,m,g,f),M=Ci(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=Mn(.22,.42*r),ki(b),ki(M,!1),v.fill("evenodd"),_6(b,e*.85,m,i,r,1.1),_6(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*x3(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,L=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=J(w*i,0,1);v.strokeStyle=Mn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const S=A+k,T=(C+L)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(A+k*.4)*L,Math.sin(A+k*.4)*L),v.stroke()}jg??=DZ();for(const x of jg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=J((A-.76)/.4,0,1)*i;v.fillStyle=Mn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else jg=null;NZ(),jZ(),GZ(),VZ()}function BZ(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Rn(ed(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Rn(I6,0)),r.addColorStop(1,Rn(I6,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const FZ={bleue:ji,rouge:Du};function $Z(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Ff(Pn(FZ[e.cote]),Number((mt.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function IZ(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ne.r*.8,u.birdX,u.birdY,ne.chaleurR);return e.addColorStop(0,Rn(x1,.95)),e.addColorStop(.25,Rn(ed(),.8)),e.addColorStop(.6,Rn(hx,.35)),e.addColorStop(1,Rn(bT,0)),e}function _Z(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function qZ(e){const t=ne.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ye;return Math.abs(J(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function OZ(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function UZ(e){const t=e.bouFis;if(!t)return;const n=J((t.t+1)/ne.fisDur,0,1),o=e.w??ye,r=OZ(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Qs(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=J(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=Mn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function NZ(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ne.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ne.ondeImplo){const a=u.bouOnde/ne.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ki(Ci(f,.08,s*.9,s*.3)),v.strokeStyle=Mn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Rn(SZ,(.85*d).toFixed(3))),h.addColorStop(.5,Rn(ed(),(.45*d).toFixed(3))),h.addColorStop(1,Rn(bT,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ne.ondeImplo)/ne.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;ki(Ci(l,.1,s*.9,s*.3)),v.fillStyle=Mn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=Mn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);ki(Ci(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=Mn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function QZ(e,t){if(e===0){hT(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function jZ(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?J(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),QZ(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=Mn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function GZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=J(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=Mn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=ot):(v.globalAlpha=1,v.fillStyle=Mn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function zZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Rn(PZ,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function VZ(){if(u.bouPop<0)return;const e=u.bouPop/kk,t=1-(1-e)*(1-e)*(1-e),n=ne.r+(u.bouPopR*1.05-ne.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=Mn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),ki(Ci(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=Mn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function JZ(){const{braise:e}=u;if(!e)return;v.save();const t=Pn(Qi);v.fillStyle=t;const n=e.noir?[]:Qv(e,Gr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?nL(e.trem,Gr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=l9(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{u9(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}lx(t,e.s),v.restore()}function WZ(){const{relic:e}=u;if(!e)return;v.save();const t=Pn(Gi);if(!u.injecting){v.fillStyle=t;for(const r of Qv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?nL(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=yZ(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Em,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function HZ(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=Pn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=Pn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function YZ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function XZ(){if(u.shards.length){v.save();for(const e of u.shards){let t=J(e.s/6,.25,1);if(e.a!==void 0&&(t*=J(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of YZ(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Vm(e.col):H,v.fill(),v.restore()}}v.restore()}}function KZ(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/DC;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function ZZ(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=J(J(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let Gg=!1;function eee(){v.globalAlpha=1;for(const e of jJ(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>Mk(i.glycine??0,i.life/i.maxLife*rP(i)*wk($m,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function tee(){const e=u.gcPhase,t=e==="retour"?Bq(Yn()):e==="montee"||e==="effondrement"||e==="entree"?nq(u.gcT):0;if(t<=.01)return;const n=Jl(Is(),Rs()),o=ze.lisere.largeur;for(let r=Ha;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Bs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?gT(qM(a)):Ha)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&yp(a))!==s)){for(const l of cG(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=ze.lisere.force*t*r/Ha,v.lineWidth=s?IM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function xT(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(ree(),nee()||see()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!Gg){Gg=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),xT(e),v.restore(),Gg=!1;return}const n=OU();if(u.dlBoule>0||n>0){hee(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/SC:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),hT(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=_u();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?vT(u.gcT,i):0,c=u.gcPhase==="montee"?v3(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ne.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>Ga||d;g&&(v.save(),Ip(v,a,0,0,1,h));const y=zW(s.rot,i);y?(v.beginPath(),nI(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):Im(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?ML(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=uM,v.strokeStyle=Jl(Is(),Rs()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>Ga||p;if(M){v.save();const x=u.gcPhase==="montee"?kf(u.gcT):0;oT(v,c,UM(x),d2(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&oH(u.cueillette.age),A=u.gcPhase==="montee",w=A?kf(u.gcT):vP(i);if(x)AZ();else if(w>.01){const C=A?MT(Kr(u.gcT,i),u.birdX,u.birdY,1,w):kW(...bp(u.lookX,u.lookY),i),L=y?(k,P)=>{const[S,T]=y([k,P],ro.yeux);return[S-k,T-P]}:void 0;kd(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:tt.yeux),C,L)}else{const[C,L]=bp(u.lookX,u.lookY);yT(C,L,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function vT(e,t){return e<Ac?ub(Math.max(0,e-Ne.relais),t):ub(e,t)}function v3(e,t){return e<Ac?Hw(Math.max(0,e-Ne.relais),t):Hw(e,t)}function nee(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=gM(e),o=TM(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Vg(o,0,o.alpha*(1-o.roule)),o.roule>0&&Vg(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=Jl(Is(),Rs());rT(v,r,o.x,o.y,o.echelle,u.height,s);const i=NM(r)>.01;return Vg(o,o.roule,o.alpha,vT(r,!1),i),i&&oee(o,t,n),!0}function oee(e,t,n){const o=u.gcT,r=kf(o),s=_u(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=UM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=WK(t,n,aQ()),p=QG(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=v3(o,!1);m>=If||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>JK(v,g,y,r,m)),v.restore())}function ree(){if(u.gcPhase!=="retour"||Z())return;const t={rond:Kr(Se,!1),a:{x:u.birdX,y:u.birdY},H:u.height,r:oe.boule},n=iK(Yn(),t,u.height/375);if(n.length===0)return;const o=v.globalAlpha;for(const r of n)v.save(),v.globalAlpha=o*r.alpha,v.translate(r.x,r.y),v.rotate(r.rot),v.scale(1,Math.max(.12,Math.abs(r.bascule))),v.fillStyle=Vm(r.couleur),v.fillRect(-r.l/2,-r.h/2,r.l,r.h),v.restore();v.globalAlpha=o}function see(){if(u.gcPhase!=="retour")return!1;const e=Yn();if(Z()){const a=Fq(e);return a>=1?!1:(a>0&&iee(u.birdX,u.birdY,a),!0)}if(e>=Xe.main)return!1;const t=oe.boule,n={x:u.birdX,y:u.birdY},o=Kr(Se,!1),r=Qm(o,o.r,n,u.height,t);if(e>=Xe.mue[0]){const a=Math.hypot(n.x-r.x,n.y-r.y);return zg(n.x,n.y,t,qq(e),0,Math.sign(n.x-r.x)*a/t),!0}const s=Iq(e,o,o.r,n,u.height,t);if(s)return zg(s.x,s.y,t*s.taille,1,0,0),!0;const i=Oy(e,r,n,u.height,t);return i&&zg(i.x,i.y,t*i.taille,1,i.choc,i.tour),!0}function zg(e,t,n,o,r,s){const{tasse:i,tour:a,repli:c,yeux:l,rond:f,bond:d,rot:h,sx:p,sy:m}=_k(o),g=Math.max(r,Math.sin(Math.PI*f)),y=p*(1+me.ricochets.choc*g),b=m*(1-me.ricochets.choc*.8*g),M=t-d;if(qk(v,e,M,h,a,-1),v.save(),v.translate(e,M),v.scale(y,b),v.rotate(h),v.fillStyle=H,Nv(v,c,n),v.fill(),l>.01){v.save(),v.globalAlpha=l;const x=1-.45*c;v.scale(x,x),kd(v,1-i,0,[u.lookX,u.lookY]),v.restore()}if(v.restore(),f>0){const x=Math.cos(s),A=Math.sin(s);v.save(),v.translate(e,M),v.scale(y/p,b/m),Q7(v,0,0,n,[x,-A,0,A,x,0,0,0,1],f),v.restore()}}function iee(e,t,n){const o=_u();v.save(),v.globalAlpha=n,v.translate(e,t),v.rotate(o.rot),v.scale(o.sx,o.sy),Im(v,o.queue),v.fillStyle=H,v.fill();const[r,s]=bp(u.lookX,u.lookY);yT(r,s,o.ouv),v.restore()}function Vg(e,t,n,o=0,r=!1){if(o>=If)return;const s=_u(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>Ga;a&&(v.save(),Ip(v,o)),v.fillStyle=H,Nv(v,t,Yi,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=uM/e.echelle,v.strokeStyle=Jl(Is(),Rs()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:jo(u.gcT).entree,l=kf(u.gcT),f=e.croise?0:v3(u.gcT,!1);c<1&&!r&&f<If&&(v.globalAlpha=n*(1-c),f>Ga&&(v.save(),oT(v,f,UM(l),d2(l))),kd(v,Math.max(s.ouv,Math.min(1,l*3)),l,MT({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>Ga&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&Ip(v,o,e.x,e.y,e.echelle),o2(v,e.x,e.y,Yi*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:Jl(Is(),Rs()),liseA:e.lisere}),v.restore())}function MT(e,t,n,o,r){const[s,i]=bp(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return MP(s,i,a/l*o,c/l*o,r)}function Oh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const aee=[-2.05,-1.35,-.7,-.05,.6,1.25],cee=[-1.75,-.85,.25],lee=10,uee=8,fee=60;function dee(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,aee.forEach((s,i)=>{if((Math.floor(o/uee)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,cee.forEach((s,i)=>{const a=fee,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ye,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function hee(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=_k(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Oh(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Oh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/lee),b=Oh(y)*Math.PI*2,M=.55+.45*Oh(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(qk(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=H,Nv(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const L=1-.45*s;v.scale(L,L),kd(v,1-o,h,x),v.restore()}v.restore(),dee(m,g,h),a>0&&Q7(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function L2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),KK(e,t),rZ(v,e,t)){K4();return}BZ(e,t),zZ(),$Z(),CZ();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),tee();const o=IZ();for(const r of u.obs){if(r.dead||Bs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){vZ(r);continue}r.gc&&(A0=qM(r),ql=A0*e9(r),v.globalAlpha=A0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Rv(r),c=Bv(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}dx(r);const i=r.bouChaud??0;if(i>0||o&&_Z(r)&&qZ(r)){const a=v.globalAlpha;i>0?(b1=Mn(i,1),v.globalAlpha=a*i):(b1=o,v.globalAlpha=a*u.bouFond),dx(r),b1=null,v.globalAlpha=a}r.bouFis&&UZ(r),s&&v.restore(),r.gc&&(A0=1,ql=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=J(r.life/rt.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&wZ(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=Pn(ji),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),hZ(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),HZ(),JZ(),WZ(),cX(v),XZ(),KZ(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=J(r.life/42,0,1),v.fillStyle=r.col||wF,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",eee();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?tc:r.pouvoir===void 0?Z$(i):Pn(i9(r.pouvoir));const a=r.bulle?_J(r):1,c=r.life/r.maxLife*a*wk(r.a??$m,i);if(r.bulle){const l=QJ(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,Mk(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}ZZ(u.slowMotes,Pn(ji)),VX(v),bZ(),LZ(),kZ(),tV(v,e,t),xT(n),xZ(),RZ(),K4(),lV(v,e,t),fV(),GX(),eM(v,Rs()),dV(v),oZ(v,e,t)}const q6=24,O6=8;function pee(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Be+q6,c=n-Be-q6;for(let l=t*.2;l<=t*.4;l+=O6)for(let f=a;f<=c;f+=O6){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,mee(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function mee(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Qs({...e,x:t},r))a=Math.min(a,gee(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Be,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/Pi*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Be}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Be}function gee(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Be}let pa=null,U6=null;function wT(){if(pa)return pa;const e=E("tawCanvas");return pa=mv(e,(t,n)=>{u.width=t,u.height=n,u.birdX=J(u.birdX,Be,t-Be),u.birdY=J(u.birdY,xn+Be,n-xn-Be)}),dZ(pa.ctx),u.width=pa.width,u.height=pa.height,pa}const AT=oF(()=>CT());function yee(){const e=LC(),t=e?performance.now():0;L2(),e?.("vol",performance.now()-t)}function Go(){return U6??=ia({step:AT.pas,draw:yee}),U6}const N6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function CT(){if(!u.apercu)return d6();const e=N6.map(n=>u[n]),t=d6();return N6.forEach((n,o)=>{u[n]=e[o]}),t}const bee=40;function xee(e){C3({garderTenue:!0},!0),E2(),u.apercu=!0,e&&vee(e(u.width,u.height)),Go().start()}function vee({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+bee)/t),L2()}function Mee(e){if(!u.apercu)return;const t=pee(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function wee({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,DT(),(Si.actif||w3!==null)&&(wd(u,null),v7()),(!e||!U7())&&q7(),A3(),zm())}function M3(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function kT(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",Go().stop(),k2(),D("tawPauseOverlay")?.classList.add("on"),M3(!0))}function LT(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),M3(!1),Go().start())}function px(){u.injecting||u.apercu||(u.phase==="play"?kT():u.phase==="paused"&&LT())}function iue(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",Go().stop(),k2(),!0)}function aue(){u.phase==="paused"&&(u.phase="play",Go().start())}function cue(){return u.phase!=="paused"||(u.phase="play",CT(),L2(),u.phase!=="play")?!1:u.injecting?(Go().start(),!1):(u.phase="paused",!0)}function lue(e){AT.regler(e)}let w3=null;function uue(e){w3=e}function Aee(){u.apercu||tM()&&(u.slowActive=!0,u.slowTimer=Mv,mW())}let v1=0;const Cee=["left","top","width","height"];function ET(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function ST(e){for(const t of Cee)e.style.removeProperty(t)}function Op(){v1&&window.clearTimeout(v1),v1=0;const e=E("tawStage");e.classList.remove("part","revient"),ST(e)}function kee(){Op();const e=E("tawStage"),t=()=>{Op(),e.classList.remove("show"),E2()};if(!ET(e))return t();e.classList.add("part");const n=pv(e);if(!(n>1))return t();v1=window.setTimeout(t,n)}let M1=0;function ef(){M1&&window.clearTimeout(M1),M1=0;const e=E("tawResult");e.classList.remove("part"),ST(e)}function Lee(){ef();const e=E("tawResult"),t=e.classList.contains("show")&&ET(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=pv(e);return n>1?(M1=window.setTimeout(ef,n),!0):(ef(),!1)}const PT="distance",TT="duree",Q6={libre:"Vol terminé",jour:"Vol du jour"};function Eee(){u.phase="over",u.live=!1,Go().stop(),c3(),p2(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(E("tawScoreFinal").textContent=`Score ${e}`,Si.actif){const n=Si.finir(e);Mr("#tawResult .g-over-title").textContent=Q6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${Si.resultat().meilleur}`)}else{const n=X2("zephyr",e);X2(PT,u.progress);const o=Math.floor(u.dureePas/go);X2(TT,o),St.noterVol({duree:o,score:e,distance:u.progress}),Mr("#tawResult .g-over-title").textContent=Q6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${_0("zephyr")}`)}kee(),ef(),E("tawResult").classList.add("show")}function E2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function A3(){D("tawStick")?.classList.add("on")}function See(){Go().stop(),Ou(),c3(),p2(),hv(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,k2(),Op(),ef(),E("tawStage").classList.remove("show"),E("tawResult").classList.remove("show"),E2()}function DT(){const e=Si.commencer();hv(e??w3),K.jour(e!==null),YB()}function Pee(){hv(null)}function C3({garderTenue:e=!1}={},t=!1){const n=Lee();Op();const o=E("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=wT();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Ou(),c3(),p2(),t?Pee():DT(),N$(),sW(),cO(),R7(),v7(),u.phase="play",u.live=!0,(!e||!U7())&&q7(),Vr("tawScore",0),Vr("tawSouffle",0),Fu(!1),Wi(),WL(),A3(),D("tawPauseOverlay")?.classList.remove("on"),M3(!1)}function RT(){Go().start()}function BT(e={}){C3(e),RT()}function Tee(){const e=E("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function Dee(){tX(),L2()}function Ree(){Go().stop(),u.phase="suspended"}function Bee(e,t=0,n=0,o=e){fX(),D("tiScoreSlot")?.classList.remove("on"),R7();const r=o?AC(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,Wi(),u.relicTimer=TC,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Fm(),QY(u.birdX,u.birdY,t);const i=Math.round(PC*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),E("tawStage").classList.add("show"),E("tawResult").classList.remove("show"),A3(),Go().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,Go().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,Fu(!1)),!o){m0(0),Vr("tawScore",Math.floor(u.score)),Wi(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");m0(r),m&&yt.suivre(m);const g=t>0?Math.max(200,t-bH):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Vr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(yt.setValue(w),m0(w),m&&yt.suivre(m),x<1){requestAnimationFrame(b);return}Vr("tawScore",p),yt.setValue(0),m0(0),yt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let j6=!1;function Fee(){if(j6)return;j6=!0,wT(),OL({onDeath:Eee,onRelicCaptured:rX,onStake:(t,n,o)=>{E2(),yt.start(t,n),requestAnimationFrame(()=>yt.toEl("tiScoreSlot")),n>1?yt.porterFerveur(S7(t,n)):yt.setMult(o)}}),SX({togglePause:px,activateSlow:Aee,fireTirage:xX}),E("tawAgainBtn").addEventListener("click",()=>BT());const e=E("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),px()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),LT())}),gv(()=>{u.phase==="play"&&kT()}),zm()}function $ee(e){u.gaugesHeld=e}const en={install:Fee,start:BT,preparer:C3,envol:RT,placeDeDepart:Tee,apercu:xee,choisirDepart:Mee,finApercu:wee,stop:See,suspend:Ree,togglePause:px,resumeFromInjection:Bee,arreterSpectateur:Ou,holdGauges:$ee,nameInfo:vX,hideName:Dee,features:UL};function Vn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function mx(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function Iee(e,t,n){return n?!!(Vn(e)===n||t.some(o=>Vn(o)===n)||n.length>=4&&(mx(n,Vn(e))<=2||t.some(o=>{const r=Vn(o);return r.length>=4&&mx(n,r)<=2}))):!1}function _ee(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function FT(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const qee=5,Oee=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ua(e){return Math.max(1,Math.min(qee,e|0))}function Uee(e,t){e&&(t!=null&&(e.textContent=String(t)),ec(e,"juice-pop"))}function Nee(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function k3(e){return e?.querySelector(":scope > .juice-combo")??null}function Yd(e,t,n=!1){if(!e)return;let o=k3(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ua(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ec(o,"bump"),n&&ec(o,"shake")}function $T(e,t){k3(e)?.classList.toggle("warn",t)}function Tc(e){const t=k3(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function Qee(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Dc(e){const t=e.combo??0,n=ua(t);if(e.scoreEl&&e.scoreValue!=null&&Uee(e.scoreEl,e.scoreValue),e.host&&Yd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&Nee(o,r,s);const i=Oee.find(a=>a.at===t);i&&Qee(i.label)}let Jg=null;function IT(){return Jg??=dv(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Jg=null,e}),Jg}const jee=`[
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
]`,Gee=`{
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
}`,zee=`{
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
`,$r=JSON.parse(jee),Vee=JSON.parse(Gee),Jee=JSON.parse(zee);function _T(e){return Vee[e]??null}function Wee(e){return Jee[e]??null}function C0(e){return e!==""&&e!=="—"}function Hee(e){return C0(e)?e.split(" et "):[]}const G6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function Yee(e,t){return G6[e.kind]===G6[t.kind]}function z6(e,t){return Vn(e.title)===t||e.accepted.some(n=>Vn(n)===t)}function Xee(e,t,n){return Iee(e.title,e.accepted,t)?z6(e,t)?!0:!n.some(o=>o!==e&&z6(o,t)):!1}function Rc(e,t){E(e).addEventListener("click",()=>{K.active||t()})}const Up=new Set;function qT(e){return Up.add(e),()=>Up.delete(e)}function fue(e){for(const t of Up)e?t.figer():t.rendre()}function due(){for(const e of[...Up])e.ecouler()}function Xd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return qT({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const Wg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],Kee=["1","2","3","4","5","6","7","8","9","0"],Zee=["W","X","C","V","B","N","'","-"],L3="⌫",V6="123",ete="ABC";function tte(e,t){return t===L3?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function Jc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===L3&&n.setAttribute("aria-label","Effacer"),n}function Uh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function OT(e,t){const n=Uh(Wg[0].map(c=>Jc(c))),o=Jc(V6,"large");e.append(n,Uh(Wg[1].map(c=>Jc(c))),Uh([...Zee.map(c=>Jc(c)),Jc(L3,"large")]),Uh([o,Jc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?Kee:Wg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?ete:V6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=tte(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Ad),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const nte="(orientation: landscape) and (max-height: 500px)",Jr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},UT=42,ote=24,Ol=e=>Math.min(1,Math.max(0,e)),gx=e=>e*e*(3-2*e),NT=e=>1-(1-e)**3;function $a(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function QT(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function jT(){return matchMedia(nte).matches}function rte(e,t,n,o=Jr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return Ol((e-t*s)/r)}function ste(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,UT-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function GT(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function zT(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function E3(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function ite(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function VT(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Jr.duree):Math.max(n,t-c/Jr.retour)},i=ia({step(){return s(1e3/go),t!==n},draw:r}),a=c=>{n=c,QT()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){jT()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Jr.retour):0,pas(c){s(c),r()}}}function ate(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:$a(e,s,1)*t,y:$a(e,s,2)*n,rayon:n*.5+$a(e,s,4)*n*.45,retard:$a(e,s,3)*.32}))}function cte(e,t){const{style:n}=e.el;if(t<=0){JT(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-gx(Ol((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Jr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),E3(n);return}n.filter=`blur(${(gx(Ol(t*1.7))*Jr.flou).toFixed(2)}px)`,zT(n,GT(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*NT(Ol((t-o.retard)/.62))}))))}function JT(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),E3(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function WT(e,t){let n=[];return VT({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=ste(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:ate(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>cte(r,rte(o,s,n.length)))},rendre(){for(const o of n)JT(o),o.eau.remove();n=[]}})}function lte(e,t,n=ote){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+$a(f,d,7)*.4)*a,p=r+(f+.3+$a(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function ute(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function fte(e,t){let n=null,o=[];return VT({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=lte(r,ute(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,UT-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+$a(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Jr.ecart);n.style.opacity=(1-gx(Ol((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Jr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),zT(n.style,GT(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*NT(Ol((r-i.d*Jr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),E3(n.style),delete n.dataset.eau),n=null,o=[]}})}const Np=new WeakMap;function HT(e){const t=Np.get(e);t!==void 0&&clearTimeout(t),Np.delete(e)}function YT(e){HT(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function S2(e,t=!1){HT(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!jT()||QT()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Np.set(e,setTimeout(()=>{Np.delete(e),e.classList.remove("part"),ae(e)},Jr.listePart))}const dte={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function hte(e,t,n,o=Math.random){const r=dte,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const Nh=2e4,XT=45e3,J6=4e3,W6=.45,pte=2400,mte=2600,gte=3800,yte=2e3,bte=2400,xte=[0,.2,.4,.55,.7];let P2=!1,ya=[],kr=null,tf=0,Ms=0,po=!1,nf=0,ls=0,of=3,Qp=0,ur=!1,Qr=0,jp=!0,S3=0,et=!1,Li=[],Gp=0,ii=0,yx=[],T2=[],td=0,ai=[];const zp=new Set,hc=WT(()=>E("stage"),()=>ai.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function vte(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function Mte(){const e=et?xte[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,S3/8);return{cap:W6-(W6-.2)*e,start:J6+(8e3-J6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function wte(){if(et){const t=$r.filter(n=>n.tier===K.level);return F1("pixele",t.length?t:$r,n=>n.title)}ya.length||(ya=sn($r.map((t,n)=>n)));let e=ya.pop();return kr&&$r[e].title===kr.title&&ya.length&&(ya.unshift(e),e=ya.pop()),$r[e]}function Ate(e){const t=E("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=hte(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const Cte=/[a-z0-9\u00c0-\u024f]/i;function KT(e){return Cte.test(e)}function kte(e){const t=[...e].map(KT),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=sn(n.filter(i=>!o(i)));return r.concat(s)}function Lte(e,t){return t>0&&e>=t?1:0}function Ete(e){yx=[...e].map(n=>({ch:n,letter:KT(n)})),T2=kte(e),td=0;const t=E("amask");t.style.setProperty("--mask-n",String(yx.length)),t.classList.remove("rate")}function bx(){const e=new Set(T2.slice(0,td)),t=E("amask");ae(t),yx.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function Ste(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),zp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);zp.add(a)})}function ZT(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function P3(){for(const e of zp)clearInterval(e);zp.clear()}function Pte(e){const t=document.createElement("span");t.className="flag";const n=Wee(e);return n?(t.innerHTML=n,t):(IT().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function Tte(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=_T(e.val)??"";else if(e.kind==="pays")t.append(...Hee(e.val).map(Pte),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?FT(n):n}return t}function rf(){kr=wte();const e=kr;cancelAnimationFrame(Ms),po=!0,E("result").textContent="",E("result").className="result";const t=E("answer");t.value="",t.disabled=!1,E("go").disabled=!1,E("go").textContent="Valider",pc(),hc.oublier(),t.focus(),Ete(e.title),bx();const n=_ee(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(C0),r=[];n.forEach((y,b)=>{const M=n.length>1?pte*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:mte}),C0(e.year)&&r.push({kind:"year",val:e.year,at:gte}),C0(e.studio)&&r.push({kind:"studio",val:e.studio,at:yte}),_T(e.title)&&r.push({kind:"motif",val:e.title,at:bte}),C0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Nh-6e3,a=sn(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),P3();const c=E("stage");ae(c),ai=[{kind:"categorie",val:FT(e.kind),at:0},...a].map(y=>{const b=Tte(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),Ate(ai);const f=Mte(),d=et?0:Math.floor(T2.length*f.cap);let h=!1;tf=performance.now();let p=0,m=tf;const g=y=>{if(ii){m=y,Ms=requestAnimationFrame(g);return}const b=y-tf,M=Math.min(1,b/Nh),x=hc.enCours();x||(p+=y-m),m=y;let A=0;et?A=eD(y):E("timebar").style.width=`${100-M*100}%`;const w=E("score").parentElement;if($T(w,po&&(et?A:M)>.82&&ls>=2),!x)if(b>=Nh-f.finalWin){if(!h){h=!0;for(const k of ai)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&ZT(k.el,k.val)}}else for(const k of ai)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+vte(k.kind)*f.flashMul,k.kind==="year"&&Ste(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,L=et?Lte(ai.filter(k=>k.shown).length,ai.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(Nh-f.start))));if(L>td&&(td=L,bx()),et?A>=1:M>=1){fu(!1);return}po&&(Ms=requestAnimationFrame(g))};Ms=requestAnimationFrame(g)}function eD(e){const t=Math.min(1,(e-Gp)/XT);return E("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function tD(e){!ii&&eD(e)>=1||(Ms=requestAnimationFrame(tD))}function H6(){if(Qr=0,et&&K.ecoule){ur=!0,E("go").disabled=!0,Mx();return}rf()}function fu(e){if(!kr)return;const t=kr;po=!1,cancelAnimationFrame(Ms);const n=e&&hc.enCours();pc(e);const o=e?0:hc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:E("answer")),e&&(St.reconnaitre("pixele",t.title),St.mesurer("pixele",Math.round(performance.now()-tf)));const r=E("score").parentElement;$T(r,!1);let s=!1;const i=E("answer");i.disabled=!0,e&&(i.value=""),E("go").disabled=e||et,e||(E("go").textContent="Suivant"),P3();for(const a of n?[]:ai)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&ZT(a.el,a.val);if(td=T2.length,bx(),E("amask").classList.toggle("rate",!e),et||(E("timebar").style.width="0%"),e){ls++;const c=100*(et?1:ua(ls));nf+=c,S3++,ls>Qp&&(Qp=ls),Dc({scoreEl:E("score"),scoreValue:nf,gain:c,host:r,combo:ls,perfect:!0}),E("result").className="result bad",ae(E("result")),et&&(Li.push(!0),vx(),Es(Li)&&(ur=!0,E("go").disabled=!0,Mx())),ur||(Qr=setTimeout(H6,o+Zl))}else ls=0,Tc(r),of--,Gs("aLives",of,et?Gt:3),E("result").className="result bad",ae(E("result")),et?(Li.push(!1),vx(),s=Es(Li)||K.ecoule,s||(Qr=setTimeout(H6,o+$s))):s=of<=0;E("score").textContent=String(nf),E("streak").textContent=String(ls),et&&!ur&&!s&&(Ms=requestAnimationFrame(tD)),s&&(ur=!0,E("go").disabled=!0,Qr=setTimeout(()=>{Qr=0,Mx()},o+$s))}function xx(e){if(!po||!kr)return;const t=Vn(e);if(t){if(Xee(kr,t,$r)){fu(!0);return}fu(!1)}}let Ii=[],Zo=-1;function pc(e=!1){S2(E("sug")),Ii=[],Zo=-1,e||hc.fermer()}function nD(){const e=E("sug");ae(e),Ii.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Zo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function Dte(){const e=Vn(E("answer").value),t=kr;if(!po||!t||e.length<1){pc();return}if(Ii=$r.filter(n=>Yee(n,t)&&Vn(n.title).includes(e)).slice(0,6),!Ii.length){pc();return}Zo=-1,nD(),YT(E("sug")),hc.ouvrir()}function Y6(e){const t=Ii[e];t&&(E("answer").value=t.title,pc(!0),xx(t.title))}function vx(){const e=D("aRemain");if(!e)return;if(!et){e.style.display="none";return}const t=Mc(Li);e.textContent=wc(t),e.style.display="",K.showDiamonds(t)}function Mx(){ur=!0,po=!1,cancelAnimationFrame(Ms),E("go").disabled=!0,E("answer").disabled=!0;const e=et&&!K.ecoule&&Tu(Li);Sc("aOver",e);const t=E("aOverSub");ae(t),et?(K.report(e),E("aOverScore").textContent=`${Li.filter(Boolean).length} / ${sa}`,t.style.display="none"):(E("aOverScore").textContent=`Score ${nf}`,t.style.display="",t.append(`Série max ${Qp}`)),et||E("aPlay").classList.add("aend"),E("aOver").classList.add("show")}function oD(){Qr&&clearTimeout(Qr),Qr=0}function rD(){oD(),et=K.active,Li=[],nf=0,ls=0,S3=0,of=et?Gt:3,Qp=0,ur=!1,E("score").textContent="0",E("streak").textContent="0",Yd(E("score").parentElement,0),Gs("aLives",of,et?Gt:3),E("aOver").classList.remove("show"),E("aPlay").classList.remove("aend"),E("go").disabled=!1,E("answer").disabled=!1,ya=[],po=!1,E("result").textContent="",E("result").className="result",vx()}function wx(){P2=!0,rD(),jp=!1,E("aIntro").classList.remove("show"),E("aPlay").style.display="",Gp=performance.now(),rf()}function Rte(){P2=!0,jp=!0,rD(),E("aPlay").style.display="none",E("aIntro").classList.add("show")}function Bte(){oD(),P2=!1,po=!1,cancelAnimationFrame(Ms),P3(),pc(),S2(E("sug"),!0),hc.oublier(),E("aOver").classList.remove("show"),E("aPlay").classList.remove("aend")}let X6=!1;function Fte(){if(X6)return;X6=!0;const e=E("answer");e.addEventListener("input",Dte),OT(E("aClavier"),e),E("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&Y6(Number(n.dataset.i))}),E("go").addEventListener("click",()=>{ur||jp||Qr||(po?e.value.trim()?xx(e.value):fu(!1):rf())}),E("aGoBtn").addEventListener("click",wx),Rc("aOverAgain",wx),Sr(t=>{if(!P2)return!1;if(Qr)return t.key==="Enter";if(ur)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(jp)return!1;const n=E("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Zo+=t.key==="ArrowDown"?1:-1,Zo<0&&(Zo=Ii.length-1),Zo>=Ii.length&&(Zo=0),e.value=Ii[Zo].title,nD(),!0):t.key==="Escape"?(pc(),!0):t.key!=="Enter"?!1:n&&Zo>=0?(t.preventDefault(),Y6(Zo),!0):po?(e.value.trim()?xx(e.value):rf(),!0):(rf(),!0)},{section:"game",allowWhileTyping:!0})}function $te(){ur||!po||!kr||fu(!1)}function Ite(){ur||!po||!kr||fu(!0)}qT({figer(){et&&!ii&&(ii=performance.now())},rendre(){if(!ii)return;const e=performance.now()-ii;ii=0,tf+=e,Gp+=e},ecouler(){if(!et)return;ii=0,Gp=performance.now()-XT-1}});const _te={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:Rte,stop:Bte,begin:wx,passer:$te,reussir:Ite},Kd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],qte=Kd.length,T3=3,sD=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],Ax=sD.length,Ote=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],K6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},Ute=4e4;let k0=0,Ia=1,Vp=T3,Sa=0,bt=!1,Ei=[],br=2,pi=2,Ya=[],qs=[],fr=0,xt="idle",iD=0;const Jp=new Set;function D3(e,t){const n=setTimeout(()=>{Jp.delete(n),e()},t);Jp.add(n)}function Uu(){for(const e of Jp)clearTimeout(e);Jp.clear()}const D2=Xd({fillId:"mtimeFill",duration:Ute,onExpire:()=>{!bt||xt==="over"||Lx(!1)}}),aD=e=>sD[Math.min(e,Ax)-1];function Nte(e){const t=aD(e)[2];return e<=Ax?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-Ax)))}const Z6=e=>25*e;function Qte(e){const t=K.level,n=Ote[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function jte(e){return xd([...Array(Kd.length).keys()]).slice(0,e)}const Hg=e=>`var(${Kd[e].jeton})`;function Cx(){const e=E("mhud");ae(e);const t=Mc(Ei);if(bt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=wc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Gs("mLives",Vp,bt?Gt:T3),bt&&K.showDiamonds(t)}function Gte(){const e=E("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${pi},1fr)`,e.style.width=K6[pi]??K6[4];for(let t=0;t<br;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{xt==="recall"&&(fr=t,ea())}),e.appendChild(n)}}function ea(){Array.from(E("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),xt==="observe"){t.style.backgroundColor=Hg(Ya[n]);return}if(xt==="reveal"){t.style.backgroundColor=Hg(Ya[n]),qs[n]===Ya[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=qs[n];t.style.backgroundColor=r>=0?Hg(r):"transparent",xt==="recall"&&n===fr&&t.classList.add("m-cur")})}function zte(){const e=E("mswatches");ae(e),Kd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>uD(n)),e.appendChild(o)})}function cD(e){for(const t of mo("#mswatches button"))t.disabled=e}function kx(){Uu();const e=bt?Qte(Math.min(Ei.length,2)):aD(Ia);br=Math.min(e[0],qte),pi=e[1],Ya=jte(br),qs=new Array(br).fill(-1),fr=0,xt="idle",Gte(),Cx(),ea(),E("mrecall").classList.add("hidden"),E("mresult").classList.remove("show"),E("mstartBtn").classList.add("hidden"),ae(E("mbanner")),D3(lD,950)}function lD(){if(E("mstartBtn").classList.add("hidden"),xt="observe",iD=performance.now(),ea(),ae(E("mbanner")),bt){const e=E("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}D3(R2,Nte(Ia))}function e8(){xt==="observe"&&(E("mstartBtn").classList.add("hidden"),R2())}function R2(){xt="recall",qs=new Array(br).fill(-1),fr=0,E("mrecall").classList.remove("hidden"),E("mvalidBtn").disabled=!1,cD(!1),ae(E("mbanner")),ea()}function uD(e){xt==="recall"&&(qs[fr]=e,fr=Math.min(br-1,fr+1),ea())}function Wp(){if(xt!=="recall")return;xt="reveal",E("mvalidBtn").disabled=!0,cD(!0);let e=0;for(let r=0;r<br;r++)qs[r]===Ya[r]&&e++;ea();const t=e===br;t&&St.mesurer("memoire",Math.round(performance.now()-iD));const n=Ya.findIndex((r,s)=>qs[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:E("mgrid").children[n]??null);const o=E("mhud");if(t){k0++;const r=Z6(Ia)*e*(bt?1:ua(k0));Sa+=r,E("mtotal").textContent=String(Sa),Dc({scoreEl:E("mtotal"),scoreValue:Sa,gain:r,host:o,combo:k0,perfect:!0})}else k0=0,Sa+=Z6(Ia)*e,E("mtotal").textContent=String(Sa),Tc(o),Vp--,Cx();if(bt&&(Ei.push(t),Cx()),!t){const r=E("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${br}`,r.append(s," cases")}bt&&Es(Ei)&&D2.pause(),D3(()=>{if(bt){if(Es(Ei)){Lx(Tu(Ei));return}Ia++,kx();return}if(Vp<=0){Lx(!1);return}t&&Ia++,kx()},t?Zl:$s)}function Lx(e){Uu(),D2.stop(),xt="over",bt||(E("mrecall").classList.add("hidden"),E("mstartBtn").classList.add("hidden"),ae(E("mbanner"))),Sc("mresult",e),bt?(K.report(e),E("mgain").textContent=`${Ei.filter(Boolean).length} / ${sa}`):E("mgain").textContent=`Total ${Sa} points`,E("mroundName").textContent="",bt||E("mPlay").classList.add("mend"),E("mresult").classList.add("show")}function fD(){Uu(),bt=K.active,Ei=[],Ia=bt?5:1,Vp=bt?Gt:T3,Sa=0,k0=0,Yd(E("mhud"),0),E("mtotal").textContent="0",E("mPlay").classList.remove("mend"),E("mPlay").classList.toggle("mdefi",bt),E("mresult").classList.remove("show"),zte(),E("mswatches").classList.remove("hidden"),kx(),D2.start(bt)}function Vte(){E("mPlay").style.display="none",E("mTotalWrap").style.display="none",E("mIntro").classList.add("show")}function Jte(){Uu(),D2.stop(),xt="idle",E("mrecall").classList.add("hidden");const e=E("mswatches");e.classList.add("hidden"),ae(e),E("mresult").classList.remove("show"),E("mPlay").classList.remove("mend")}function dD(){E("mIntro").classList.remove("show"),E("mPlay").style.display="",fD()}let t8=!1;function Wte(){t8||(t8=!0,E("mstartBtn").addEventListener("click",()=>{bt?e8():lD()}),E("mvalidBtn").addEventListener("click",Wp),Rc("mnextBtn",fD),E("mGoBtn").addEventListener("click",dD),Sr(e=>{if(bt&&xt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),e8(),!0;if(xt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(br/pi);let o=Math.floor(fr/pi),r=fr%pi;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(pi-1,r+1));const s=o*pi+r;return s<br&&(fr=s),ea(),!0}if(t==="Enter")return e.preventDefault(),Wp(),!0;if(t==="Backspace")return e.preventDefault(),qs[fr]=-1,ea(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Kd.length&&(e.preventDefault(),uD(n-1)),!0}return!1},{section:"memoire"}))}function Hte(){!bt||xt==="over"||xt==="reveal"||(Uu(),E("mstartBtn").classList.add("hidden"),xt!=="recall"&&R2(),Wp())}function Yte(){!bt||xt==="over"||xt==="reveal"||(Uu(),E("mstartBtn").classList.add("hidden"),xt!=="recall"&&R2(),qs=[...Ya],Wp())}const Xte={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:Vte,stop:Jte,begin:dD,passer:Hte,reussir:Yte};let Yg=null;function hD(){return Yg??=dv(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Yg=null,e}),Yg}function Kte(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const Zte=1.5,ene=1.04;function tne(e){const[t,n,o,r]=e,s=R3(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function R3(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*Zte,Math.max(t,n)*ene)}const nne=.1,one=.1,n8=new WeakMap;function pD(e){let t=n8.get(e);return t||(t=rne(e.d),n8.set(e,t)),t}function rne(e){const t=sne(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*nne),r=o8(o.map(c=>c.boite)),s=cne(r),i=R3(r)*one,a=t.filter(c=>o.includes(c)||lne(c.boite,s)||une(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:o8(a.map(c=>c.boite))}}function sne(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:ane(f),aire:ine(f)})}return t}function ine(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function ane(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function o8(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function cne(e){const[t,n,o,r]=e,s=R3(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function lne(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function une(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const mD=["contour","drapeau","capitale"],gD=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),fne=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function dne(e){return mD.filter(t=>!(t==="capitale"&&gD.has(e.fr))&&!(t==="drapeau"&&fne.has(e.fr)))}function hne(){const e=new URLSearchParams(location.search).get("forme");return mD.find(t=>t===e)??null}function pne(e,t=qe){const n=dne(e),o=hne();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function mne(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return gD.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const r8=2,gne=4;function yne(e,t,n){const o=Vn(e);if(!o)return null;const r=t.find(c=>Vn(c.fr)===o);if(r)return r;if(o.length<gne)return null;const s=c=>mx(o,Vn(c.fr));if(n&&s(n)<=r8)return n;let i=null,a=r8+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const B3=[1e3,750,500,300,150],bne=45e3,s8="http://www.w3.org/2000/svg";let L0=0,wn=null,Cs=0,Cn=!1,du=0,sf=0,F3=[],i8=null,hu=3,_a=0,No=!1,Ie=!1,mc=[],Zr=!1,yD=0,Fo=[],Hp=new Map,bD={},Ex=0;const Yp=new Set;function Xp(e,t){const n=setTimeout(()=>{Yp.delete(n),e()},t);Yp.add(n)}function xD(){for(const e of Yp)clearTimeout(e);Yp.clear()}const $3=Xd({fillId:"ctimeFill",duration:bne,onExpire:()=>xne()});function xne(){!Ie||No||!wn||(Cn=!0,No=!0,E("canswer").disabled=!0,E("cgo").disabled=!0,ta(),I3(wn.fr,!0,!0),Tc(Mr("#carte .g-hud")),Xp(()=>{Zr||F2()},$s))}function Sx(){return Mr("#carte .g-hud")}function B2(){E("cHudTotal").textContent=String(du),E("ctotal").textContent=String(du),Gs("cLives",hu,Ie?Gt:3)}function vD(){const e=D("cRemain");if(!e)return;if(!Ie){e.style.display="none",e.textContent="";return}const t=Mc(mc);e.textContent=wc(t),e.style.display="block",K.showDiamonds(t)}function vne(e){return yne(e,Fo,wn)}function I3(e,t,n=!1){const o=E("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let gs=[],er=-1,MD=null;const Zd=fte(()=>E("cshape").querySelector("svg"),()=>MD),eh=WT(()=>E("cshape"),()=>Array.from(E("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function ta(e=!1){S2(E("csug")),gs=[],er=-1,!e&&(Zd.fermer(),eh.fermer())}function wD(){const e=E("csug");ae(e),gs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===er&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function Mne(){const e=Vn(E("canswer").value);if(!Ie||Cn||e.length<1){ta();return}if(gs=Fo.filter(t=>Vn(t.fr).includes(e)).slice(0,6),!gs.length){ta();return}er=-1,wD(),YT(E("csug")),Zd.ouvrir(),eh.ouvrir()}function a0(e){if(!Ie||Cn)return;const t=vne(e);t&&_3(t===wn)}function _3(e){ta(e),Cn=!0;const t=E("canswer");t.disabled=!0,e&&(t.value=""),E("cgo").disabled=!0,e?Zp(!0,B3[Cs]):(hu--,B2(),Zp(!1,0))}function wne(){const e=Hp.get(K.level)??[];return F1("carte",e.length?e:Fo,t=>t.fr)}function AD(){const e=E("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Cs&&(r.className="on"),e.appendChild(r)}const t=E("chint");ae(t);const n=document.createElement("b");n.textContent=String(B3[Cs]),t.append(n," pts en jeu")}function Ane(e){const t=F3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),E("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function a8(e){const t=E("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>Pne(n,o)),t.appendChild(o)}}function Cne(){if(!wn)return;const e=wn;if(Ie){const o=Hp.get(e.tier)??[];let r=sn(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=sn(Fo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}a8(sn([e,...r]));return}const t=_a<=6?4:_a<=9?5:6;let n;if(_a<=3)n=sn((Hp.get(e.tier)??[]).filter(o=>o!==e));else{let o=sn(Fo.filter(r=>r!==e&&r.cont===e.cont));if(_a>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(sn(Fo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(sn(Fo.filter(o=>o!==e&&!n.includes(o))))),a8(sn([e,...n.slice(0,t-1)]))}function kne(e){const t=pD(e),[n,o,r,s]=t.vb;MD=t.vb;let i;if(Ie)i=tne(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=E("cshape");ae(a);const c=document.createElementNS(s8,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(s8,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function Lne(e){const t=E("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(bD[e.fr]??"")}`,t.appendChild(n)}function Ene(e){const t=E("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function Sne(e,t){Zd.oublier(),eh.oublier(),t==="drapeau"?Lne(e):t==="capitale"?Ene(e):kne(e)}function CD(){const e=E("cmoreBtn").parentElement;e&&(e.style.visibility=sf<F3.length?"":"hidden")}function Kp(){if(Cn=!1,Cs=0,sf=0,_a++,Ie)wn=wne();else do wn=FF(Fo);while(Fo.length>1&&wn.fr===i8);const e=wn;i8=e.fr;const t=pne(e);if(F3=mne(e,t),Sne(e,t),yD=performance.now(),ae(E("cclues")),AD(),Ie){I3(e.fr,!1),ta(),ae(E("cchoices"));const o=E("canswer");o.value="",o.disabled=!1,E("cgo").disabled=!1,Xp(()=>{!Zr&&Ie&&!Cn&&o.focus()},60)}else Cne();E("cresult").classList.remove("show");const n=E("cmoreBtn").parentElement;n&&(n.style.display=""),CD(),E("cnextBtn").textContent="Suivant",B2()}function kD(){if(!(Cs>=4)){for(Cs++,AD();sf<Cs;)Ane(sf),sf++;CD()}}function Pne(e,t){if(!Cn){if(e===wn){Cn=!0,t.classList.add("right");for(const n of Array.from(E("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Zp(!0,B3[Cs]);return}t.classList.add("wrong"),t.disabled=!0,hu--,B2(),hu<=0||Cs>=4?(Cn=!0,Zp(!1,0)):kD()}}function Zp(e,t){if(!wn)return;const n=wn,o=e?0:Math.max(Zd.retourRestant(),eh.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(St.reconnaitre("carte",n.fr),St.mesurer("carte",Math.round(performance.now()-yD))),!Ie&&!e){const i=E("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Ie&&I3(n.fr,!0,!e),!e&&!Ie)for(const i of Array.from(E("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Ie||(L0++,r=t*ua(L0)):L0=0,du+=r,B2(),e?Dc({scoreEl:E("cHudTotal"),scoreValue:du,gain:r,host:Sx(),combo:Ie?0:L0,perfect:!0}):Tc(Sx()),Ie){mc.push(e),vD(),No=Es(mc),Xp(()=>{Zr||(No?F2():Kp())},o+(e?Zl:$s));return}if(e){Xp(()=>{Zr||Kp()},o+Zl);return}E("cverdict").textContent="raté",E("canswerName").textContent=n.fr,E("canswerName").classList.add(nQ);const s=E("cgain");ae(s),s.className="pts",hu<=0&&(No=!0,E("cnextBtn").textContent="Voir le score"),E("cresult").classList.add("show")}function F2(){$3.stop(),xD(),Ie||E("cresult").classList.remove("show");const e=Ie&&!K.ecoule&&Tu(mc);Sc("cOver",e),Ie?(K.report(e),E("cOverScore").textContent=`${mc.filter(Boolean).length} / ${sa}`,ae(E("cOverSub"))):(E("cOverScore").textContent=`Total ${du} points`,E("cOverSub").textContent=`${_a} pays affrontés`),E("cOver").classList.add("show")}function Px(){Ie=K.active,mc=[],Zr=!1,hu=Ie?Gt:3,du=0,_a=0,No=!1,L0=0,E("cOver").classList.remove("show"),E("cPlay").classList.toggle("cdefi",Ie),E("cTotalWrap").style.display=Ie?"none":"",ta();const e=E("canswer");e.value="",e.disabled=!1,E("cgo").disabled=!1,ae(E("cmask")),vD(),Yd(Sx(),0),Kp(),$3.start(Ie)}function LD(){return Promise.all([hD(),IT()]).then(([e,t])=>{Fo.length||(Fo=e,Hp=Kte(e),bD=t)})}function ED(){if(E("cIntro").classList.remove("show"),E("cPlay").style.display="",E("cTotalWrap").style.display="",Fo.length){Px();return}const e=++Ex;Ie=K.active,mc=[],wn=null,No=!1,Zr=!1,Cn=!0,LD().then(()=>{e===Ex&&!Zr&&!No&&Px()},()=>{})}function Tne(){E("cPlay").style.display="none",E("cTotalWrap").style.display="none",E("cIntro").classList.add("show")}function Dne(){Cn=!0,Zr=!0,Ex++,ta(),S2(E("csug"),!0),Zd.oublier(),eh.oublier(),$3.stop(),xD(),E("cOver").classList.remove("show"),E("cresult").classList.remove("show")}let c8=!1;function Rne(){if(c8)return;c8=!0;const e=E("canswer");e.addEventListener("input",Mne),OT(E("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=E("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),er+=t.key==="ArrowDown"?1:-1,er<0&&(er=gs.length-1),er>=gs.length&&(er=0),e.value=gs[er].fr,wD();return}if(t.key==="Escape"){ta(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Ie||Zr||Cn))){if(o&&er>=0){const r=gs[er];e.value=r.fr,a0(r.fr);return}a0(e.value)}},!0),E("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=gs[Number(n.dataset.i)];o&&(e.value=o.fr,a0(o.fr))}),E("cgo").addEventListener("click",()=>{Ie&&a0(e.value)}),E("cmoreBtn").addEventListener("click",()=>{Cn||kD()}),E("cnextBtn").addEventListener("click",()=>{No?F2():Kp()}),Rc("cOverAgain",Px),E("cGoBtn").addEventListener("click",ED),Sr(t=>t.key!=="Enter"?!1:E("cOver").classList.contains("show")?(t.preventDefault(),E("cOverAgain").click(),!0):!Ie||Zr||Cn||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),a0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function Bne(){if(!(!Ie||No)){if(!wn){No=!0,F2();return}Cn||_3(!1)}}function Fne(){!Ie||No||!wn||Cn||_3(!0)}const $ne={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:Tne,stop:Dne,begin:ED,passer:Bne,reussir:Fne},af=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],SD=e=>`var(${e.jeton})`,PD=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];PD.map(e=>e.tries);const TD=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],Ine=75e3;let E0=0,em=0,tm=0,Qt=3,na=5,Xa=6,Tx=!1,nm=[],dr=[],lo=[],Hn=!1,pu=0,$2=!1,Gn=0,om=3,Os=!1,Nt=!1,Ka=!1;const l8=e=>qe()*e|0,I2=Xd({fillId:"ktimeFill",duration:Ine,onExpire:()=>{!Nt||Os||(Hn=!0,Ka=!1,Os=!0,Tc(Mr("#code .g-hud")),q3(),U3())}});function q3(){const e=D("kRemain");if(!e)return;if(!Nt){e.style.display="none",e.textContent="";return}const t=Mc(Os?[Ka]:[],1);e.textContent=wc(t),e.style.display="",K.showDiamonds(t)}function Dx(){E("kHudTotal").textContent=String(pu),E("ktotal").textContent=String(pu);const e=D("kHudTotalWrap"),t=D("kLives");if(Nt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Gs("kLives",om,3)}function _ne(){if(Tx)return Array.from({length:Qt},()=>l8(na));const e=Array.from({length:na},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=l8(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Qt)}function qne(e){let t=0;const n=new Array(af.length).fill(0),o=new Array(af.length).fill(0);for(let s=0;s<Qt;s++)e[s]===nm[s]?t++:(n[nm[s]]++,o[e[s]]++);let r=0;for(let s=0;s<af.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function nd(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=af[e];n.style.backgroundColor=SD(o),n.setAttribute("aria-label",o.name)}return n}function One(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Qt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function Une(){return Qt<=3?38:Qt===4?36:Qt===5?34:30}function Nne(){return Qt<=4?10:9}function u8(e){for(let t=0;t<Qt;t++){const n=lo[t],o=n!=null?nd(n):nd(-1,"slot");t===Gn&&o.classList.add("sel"),o.addEventListener("click",()=>{Hn||(Gn=t,th())}),e.appendChild(o)}}function th(){const e=E("kboard");ae(e),Nt?(e.style.setProperty("--kpeg",`${Une()}px`),e.style.setProperty("--kgap",`${Nne()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=E("kPlayArea");t.style.setProperty("--k-rangs",String(Xa)),t.style.setProperty("--k-long",String(Qt)),t.style.setProperty("--k-couleurs",String(na));for(let o=0;o<Xa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<dr.length){const a=dr[o];r.classList.add("done");for(const c of a.g)i.appendChild(nd(c));r.appendChild(i),r.appendChild(One(a.fb.ex,a.fb.co))}else if(o===dr.length&&!Hn)r.classList.add("active"),u8(i),r.appendChild(i);else{for(let a=0;a<Qt;a++)i.appendChild(nd(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=E("kcur");if(ae(n),!Hn&&dr.length<Xa){const o=document.createElement("div");o.className="k-pegs",u8(o),n.appendChild(o)}E("kokBtn").disabled=Hn||lo.includes(null)||lo.length!==Qt}function Qne(){const e=E("kpalette");ae(e);for(let t=0;t<na;t++){const n=af[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=SD(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>DD(t)),e.appendChild(o)}}function f8(){for(let e=0;e<Qt;e++)if(lo[e]==null)return e;return-1}function DD(e){if(Hn||e>=na||((Gn<0||Gn>=Qt)&&(Gn=f8()),Gn<0))return;lo[Gn]=e;const t=f8();t>=0&&(Gn=t),th()}function d8(){if(!Hn){if(lo[Gn]!=null)lo[Gn]=null;else for(let e=Gn-1;e>=0;e--)if(lo[e]!=null){lo[e]=null,Gn=e;break}th()}}function h8(){if(Hn||lo.includes(null))return;const e=lo.map(o=>o),t=qne(e);dr.push({g:e,fb:t});const n=t.ex===Qt;lo=new Array(Qt).fill(null),Gn=0,(n||dr.length>=Xa)&&O3(n),th()}function RD(){const e=Nt?PD[Math.min(4,Math.max(0,K.level-1))]:TD[em];Qt=e.len,na=e.colors,Xa=e.tries,Tx=e.repeats,!Nt&&tm>0&&(Xa=Math.max(7,Xa-tm)),nm=_ne(),dr=[],lo=new Array(Qt).fill(null),Gn=0,Hn=!1,E("kresult").classList.remove("show"),E("kplay").style.display="",E("knextBtn").textContent="Suivant";const t=E("kbanner");if(ae(t),!Nt){const n=document.createElement("b");n.textContent=String(Qt);const o=document.createElement("b");o.textContent=String(na),t.append(n," cases · ",o,Tx?" couleurs · répétitions":" couleurs · sans répétition")}Qne(),th(),I2.start(Nt)}function O3(e){I2.stop(),Hn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Gt),e&&St.mesurer("code",dr.length),Nt||(E("kplay").style.display="none");let t=e?Math.max(100,1e3-(dr.length-1)*120):0;e?(E0++,t*=Nt?1:ua(E0)):E0=0,pu+=t,Dx();const n=Mr("#code .g-hud");if(e?Dc({scoreEl:E("kHudTotal"),scoreValue:pu,gain:t,host:n,combo:Nt?0:E0,perfect:!0}):Tc(n),Nt){Ka=e,Os=!0,q3(),U3();return}E("kverdict").textContent=e?`résolu en ${dr.length} essai${dr.length>1?"s":""}`:"perdu";const o=E("kcodeReveal");ae(o);for(const s of nm)o.appendChild(nd(s));const r=E("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(om--,Dx()),e&&(em<TD.length-1?em++:tm++),om<=0&&(Os=!0,E("knextBtn").textContent="Voir le score"),E("kresult").classList.add("show")}function U3(){I2.stop(),Nt||E("kresult").classList.remove("show"),Sc("kOver",Ka),Nt?(K.report(Ka),E("kOverScore").textContent=`${Ka?1:0} / 1`,E("kOverSub").textContent=""):(E("kOverScore").textContent=`Total ${pu} points`,E("kOverSub").textContent=""),E("kOver").classList.add("show")}function BD(){Nt=K.active,Ka=!1,em=0,tm=0,pu=0,om=3,Os=!1,$2=!0,E0=0,E("kPlayArea").classList.toggle("kdefi",Nt),E("kOver").classList.remove("show"),Yd(Mr("#code .g-hud"),0),q3(),Dx(),RD()}function FD(){E("kIntro").classList.remove("show"),E("kPlayArea").style.display="",BD(),E("kTotalWrap").style.display=Nt?"none":""}function jne(){$2=!1;const e=E("kPlayArea");e.style.display="none",E("kTotalWrap").style.display="none",E("kIntro").classList.add("show")}function Gne(){$2=!1,Hn=!0,I2.stop(),E("kOver").classList.remove("show"),E("kresult").classList.remove("show")}let p8=!1;function zne(){p8||(p8=!0,E("keraseBtn").addEventListener("click",d8),E("kokBtn").addEventListener("click",h8),E("knextBtn").addEventListener("click",()=>{Os?U3():RD()}),Rc("kOverAgain",BD),E("kGoBtn").addEventListener("click",FD),Sr(e=>!$2||Hn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=na?(DD(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),d8(),!0):e.key==="Enter"?(h8(),!0):!1,{section:"code"}))}function Vne(){!Nt||Hn||Os||O3(!1)}function Jne(){!Nt||Hn||Os||O3(!0)}const Wne={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:jne,stop:Gne,begin:FD,passer:Vne,reussir:Jne},Hne=["+","−","×","÷"],Yne=3,Xg=["calcul","voles","symboles"],N3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],Xne=N3.length;function _2(e){return N3[$D(e)-1]}function $D(e){return Math.min(Xne,Math.max(1,Math.floor(e)||1))}function Kne(e,t="calcul"){const n=_2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function Zne(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const ID=Math.max(...N3.map(e=>String(Zne(e)).length));function Zs(e,t){return Yo(Math.min(e,t),Math.max(e,t))}function Rx(e,t){const n=_2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Zs(o,n.addMax-o),s=Zs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Zs(Math.min(2*o,n.addMax),n.addMax),s=Zs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Zs(n.tableMin,n.tableMax),s=Zs(n.multMin,n.multMax);return Yo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Zs(n.tableMin,n.tableMax),s=Zs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function _D(){let e=[];return()=>(e.length===0&&(e=sn(Hne)),e.pop())}function eoe(e){return`${e.a} ${e.op} ${e.b}`}const toe=400,noe=200;function qD(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Kg=e=>String(e).split("").map(Number);function ooe(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(qD(l,t,f)===d&&++o>1)return o}return o}function m8(e,t){const n=t.map((o,r)=>[e,r]);return sn(n).slice(0,Math.max(1,t.length-1))}function g8(e,t){const n=[Kg(e.a),Kg(e.b),Kg(e.answer)],o=[m8(0,n[0]),m8(1,n[1])],r=sn([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),ooe(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function roe(e,t){const n=_2(e).trous;for(let o=0;o<toe;o++){const r=o<noe?n:Yo(1,n),s=g8(Rx(e,t),r);if(s)return s}for(;;){const o=g8(Rx(e,t),1);if(o)return o}}function soe(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const OD=["rond","triangle","carre","etoile"],y8=["+","−","×"],b8=999,ioe=400;function x8(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=qD(n,o,t[e.symboles[r+1]])}),n}function aoe(e,t,n){const o=Array.from({length:e},()=>Yo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Yo(0,2)]];for(let b=1;b<e;b++){const M=Yo(0,b-1),x=y8[Yo(0,2)],A=Yo(0,1)?[b,M]:[M,b],w=x8({symboles:A,ops:[x]},o);if(!(w>=1)||w>b8)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Yo(0,f.length-1)],p=y8.filter(b=>!a(d,h,b)),m=p[Yo(0,p.length-1)],g={symboles:Yo(0,1)?[d,h]:[h,d],ops:[m]},y=x8(g,o);return!(y>=0)||y>b8?null:{valeurs:o,formes:sn(OD).slice(0,e),indices:i,question:g,reponse:y}}function coe(e){const t=_2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,OD.length);r>=2;r--)for(let s=0;s<ioe;s++){const i=aoe(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const loe={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function uoe(e){const t=o=>o.symboles.map((r,s)=>loe[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function foe(e,t,n){switch(e){case"calcul":{const o=Rx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=roe(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=coe(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function doe(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function Q3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function hoe(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function poe(e){switch(e.epreuve){case"calcul":return eoe(e.calcul);case"voles":return soe(e.voles);case"symboles":return uoe(e.symboles)}}const moe=" ";function Wr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function od(e,t,n=!1){const o=Wr(e||moe,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function UD(e,t,n){const o=n?od(e.reponse,n,!0):od(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(ND)),o}const ND=ID,c0="http://www.w3.org/2000/svg";function QD(e){const t=document.createElementNS(c0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(c0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(c0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(c0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(c0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function jD(e){const t=Wr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function goe(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=jD(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(od(String(a),n));else{const f=t[l];r.append(od(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Wr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Wr(" = ","co-op"))}),r}function v8(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(QD(e.formes[o]));const s=t.ops[r];s&&n.append(Wr(s,"co-op"))}),n}function yoe(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(v8(o,a),Wr("=","co-op"),Wr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(UD(e,t,n)),r.append(v8(o,o.question),Wr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(QD(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function boe(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=jD(`${r.a}${r.b}`.length+6+ND);s.append(String(r.a),Wr(` ${r.op} `,"co-op"),String(r.b),Wr(" = ","co-op"),UD(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(goe(t.voles,n,o));return;case"symboles":e.appendChild(yoe(t,n,o))}}function xoe(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(od(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const voe=120,M8=700,Moe=75e3;let S0=0,tn=!1,gc=1,q2=0,rd=3,Ht=!1,yc=[],Bx=0,ct=null,Lr=!1,O2=null,Fx=0,GD=_D(),jr="",$x=0,j3=0;const rm=new Set;function U2(e,t){const n=setTimeout(()=>{rm.delete(n),e()},t);return rm.add(n),n}function nh(){for(const e of rm)clearTimeout(e);rm.clear(),_i=null,P0=null}const N2=Xd({duration:Moe,onExpire:()=>{tn&&oh(!1)}});function sd(){return E("co_frame")}function zD(){sd().classList.remove("on")}function G3(){if(!ct)return;const e=sd();boe(e,ct,jr,O2),e.setAttribute("aria-label",poe(ct)),e.classList.add("on")}function VD(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function JD(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let _i=null,P0=null,WD=0,HD=0,z3=0;function YD(e,t=e){Ht||(JD(e,!1,t>0?e/t:1),_i&&clearTimeout(_i),WD=t,HD=Date.now()+e,_i=U2(()=>{tn&&oh(!1)},e))}function woe(){_i&&(clearTimeout(_i),z3=Math.max(0,HD-Date.now())),_i=null}const Aoe=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function Coe(){E("co_pad").classList.remove("hidden"),E("co_entry").classList.remove("hidden");const e=E("co_keys");ae(e);for(const t of Aoe){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Ix(t)),e.appendChild(n)}sm("")}function sm(e){jr=e,xoe(E("co_entry"),tn?ct:null,e),ct&&sd().classList.contains("on")&&G3()}function Ix(e){if(!(!tn||Lr||!ct)){if(j3=performance.now(),e==="⏎"){Q3(ct,jr)&&V3();return}if(e==="⌫")sm(jr.slice(0,-1));else if(jr.length<doe(ct,ID))sm(jr+e);else return;koe()}}function koe(){if(P0&&clearTimeout(P0),P0=null,!ct||!Q3(ct,jr)){!_i&&!Ht&&tn&&!Lr&&YD(Math.max(z3,1),WD);return}woe(),JD(M8,!0),P0=U2(V3,M8)}function V3(){!tn||Lr||!ct||oh(hoe(ct,jr))}function J3(e){E("co_ask").textContent=e}function Loe(){const e=D("co_remain");if(!e)return;if(!Ht){e.style.display="none";return}const t=Mc(yc);e.textContent=wc(t),e.style.display="",K.showDiamonds(t)}function W3(){Gs("co_lives",rd,Ht?Gt:3),Loe()}function XD(){if(!tn)return;nh();const e=Xg[Ht?Math.min(yc.length,Xg.length-1):Fx%Xg.length];Fx++;const t=foe(e??"calcul",gc,GD);ct=null,Lr=!1,O2=null,zD(),J3(""),E("co_entry").classList.remove("right","wrong"),E("co_entry").classList.add("hidden"),E("co_pad").classList.add("hidden"),Ht||VD(),U2(()=>Eoe(t),voe)}function Eoe(e){tn&&(ct=e,$x=performance.now(),j3=$x,z3=0,Coe(),G3(),YD(Kne(gc,e.epreuve)))}function Soe(e){const t=E("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&ct&&(t.textContent=`${jr||"—"} → ${ct.reponse}`)}function oh(e){if(!(!tn||Lr)){Lr=!0,nh(),VD(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&St.mesurer("compte",Math.round(j3-$x)),ct&&(O2=e?"juste":"faux",Soe(e),G3());for(const t of mo("#co_keys .co-key"))t.style.pointerEvents="none";if(J3(""),e){S0++;const t=gc*(Ht?1:ua(S0));q2+=t,Ht||Bx++,Dc({gain:t,anchor:E("co_stage"),combo:S0,perfect:!0})}else S0=0,rd--;Ht&&yc.push(e),W3(),Ht||(gc=$D(1+Math.floor(Bx/Yne))),U2(()=>{if(!tn)return;(Ht?Es(yc)||K.ecoule:rd<=0)?Poe():XD()},e?Zl:$s)}}function Poe(){tn=!1,N2.stop(),nh(),Ht||E("co_zone").classList.remove("show");const e=Ht&&!K.ecoule&&Tu(yc);Sc("co_result",e),Ht?(K.report(e),E("co_finalScore").textContent=`${yc.filter(Boolean).length} / ${sa}`,E("co_finalLevel").textContent=""):(E("co_finalScore").textContent=`Score ${q2}`,E("co_finalLevel").textContent=`Niveau ${gc}`),E("co_result").classList.add("show")}function KD(){zD(),ae(sd()),sd().removeAttribute("aria-label"),J3(""),sm(""),E("co_pad").classList.add("hidden"),E("co_entry").classList.add("hidden"),E("co_entry").classList.remove("right","wrong"),ae(E("co_keys"))}function _x(){Ht=K.active,yc=[],Bx=0,gc=Ht?K.level:1,q2=0,rd=Ht?Gt:3,tn=!0,S0=0,ct=null,Lr=!1,O2=null,Fx=0,GD=_D(),KD(),E("co_intro").classList.remove("show"),E("co_play").style.display="",E("co_result").classList.remove("show"),E("co_zone").classList.add("show"),W3(),N2.start(Ht),XD()}function Toe(){tn=!1,N2.stop(),nh(),E("co_play").style.display="none",E("co_intro").classList.add("show"),E("co_zone").classList.remove("show"),E("co_result").classList.remove("show"),KD(),gc=1,q2=0,rd=3,W3()}function Doe(){tn=!1,N2.stop(),nh(),E("co_result").classList.remove("show")}let w8=!1;function Roe(){w8||(w8=!0,E("co_goBtn").addEventListener("click",_x),Rc("co_againBtn",_x),Sr(e=>e.key==="Enter"||e.code==="NumpadEnter"?E("co_result").classList.contains("show")?(e.preventDefault(),E("co_againBtn").click(),!0):E("co_intro").classList.contains("show")?(e.preventDefault(),E("co_goBtn").click(),!0):tn&&!Lr&&ct&&Q3(ct,jr)?(e.preventDefault(),V3(),!0):!1:!tn||Lr||!ct?!1:e.key==="Backspace"?(e.preventDefault(),Ix("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Ix(e.key),!0):!1,{section:"compte"}))}function Boe(){!tn||Lr||!ct||oh(!1)}function Foe(){!tn||Lr||!ct||oh(!0)}const $oe={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:Toe,stop:Doe,begin:_x,passer:Boe,reussir:Foe},Ioe=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,_oe=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,qoe=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Ooe=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,Uoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Noe=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Qoe=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,joe=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Goe=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,zoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Voe=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Joe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Woe=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,Hoe=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Yoe=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Xoe=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Koe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Zoe=""+new URL("ori-rvMasorS.svg",import.meta.url).href,ere=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,tre=""+new URL("per-C3XGuirF.svg",import.meta.url).href,nre=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,ore=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,rre=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,sre=""+new URL("uma-CazFfclM.svg",import.meta.url).href,ire="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",are=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,cre=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,lre=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,ure=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,fre=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,dre=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,hre=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,pre=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,mre=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,gre=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,yre=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,bre=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,xre=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,vre=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,Mre=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,wre=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Are=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Cre=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,kre=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Lre=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Ere=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Sre=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Pre=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,Tre=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,Dre=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,Rre=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Bre=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,Fre=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,$re=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Ire=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,_re=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,qre=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Ore=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Ure=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Nre=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Qre=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,jre=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Gre=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,zre=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Vre=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Jre=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Wre=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,Hre=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Yre=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Xre=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Kre=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Zre=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,ese=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,tse=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,nse=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,ose=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,rse=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,sse=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,ise=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,ase=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,cse=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,lse=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,use=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,fse=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,dse=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,hse=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,pse=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,mse=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,gse=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,yse=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,bse=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,xse=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,vse=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,Mse=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,wse=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Ase=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Cse=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,kse=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Lse=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Ese=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Sse=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Pse=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,Tse=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,Dse=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,Rse=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Bse=Object.assign({"../assets/constellations/and.svg":Ioe,"../assets/constellations/aql.svg":_oe,"../assets/constellations/aur.svg":qoe,"../assets/constellations/boo.svg":Ooe,"../assets/constellations/cas.svg":Uoe,"../assets/constellations/cep.svg":Noe,"../assets/constellations/cma.svg":Qoe,"../assets/constellations/crb.svg":joe,"../assets/constellations/cru.svg":Goe,"../assets/constellations/crv.svg":zoe,"../assets/constellations/cyg.svg":Voe,"../assets/constellations/del.svg":Joe,"../assets/constellations/dra.svg":Woe,"../assets/constellations/gem.svg":Hoe,"../assets/constellations/her.svg":Yoe,"../assets/constellations/leo.svg":Xoe,"../assets/constellations/lyr.svg":Koe,"../assets/constellations/ori.svg":Zoe,"../assets/constellations/peg.svg":ere,"../assets/constellations/per.svg":tre,"../assets/constellations/sco.svg":nre,"../assets/constellations/sgr.svg":ore,"../assets/constellations/tau.svg":rre,"../assets/constellations/uma.svg":sre,"../assets/constellations/umi.svg":ire,"../assets/monuments/aboussimbel.webp":are,"../assets/monuments/alhambra.webp":cre,"../assets/monuments/angkor.webp":lre,"../assets/monuments/arc.webp":ure,"../assets/monuments/basile.webp":fre,"../assets/monuments/bigben.webp":dre,"../assets/monuments/borobudur.webp":hre,"../assets/monuments/brandebourg.webp":pre,"../assets/monuments/carcassonne.webp":mre,"../assets/monuments/chambord.webp":gre,"../assets/monuments/chichen.webp":yre,"../assets/monuments/citeinterdite.webp":bre,"../assets/monuments/colisee.webp":xre,"../assets/monuments/djenne.webp":vre,"../assets/monuments/eiffel.webp":Mre,"../assets/monuments/gizeh.webp":wre,"../assets/monuments/goldengate.webp":Are,"../assets/monuments/himeji.webp":Cre,"../assets/monuments/liberte.webp":kre,"../assets/monuments/machupicchu.webp":Lre,"../assets/monuments/moais.webp":Ere,"../assets/monuments/msm.webp":Sre,"../assets/monuments/muraille.webp":Pre,"../assets/monuments/neuschwanstein.webp":Tre,"../assets/monuments/notredame.webp":Dre,"../assets/monuments/pantheon.webp":Rre,"../assets/monuments/parthenon.webp":Bre,"../assets/monuments/persepolis.webp":Fre,"../assets/monuments/petra.webp":$re,"../assets/monuments/pise.webp":Ire,"../assets/monuments/pontcharles.webp":_re,"../assets/monuments/pontdugard.webp":qre,"../assets/monuments/potala.webp":Ore,"../assets/monuments/sagrada.webp":Ure,"../assets/monuments/saintesophie.webp":Nre,"../assets/monuments/shwedagon.webp":Qre,"../assets/monuments/stonehenge.webp":jre,"../assets/monuments/tajmahal.webp":Gre,"../assets/monuments/templeduciel.webp":zre,"../assets/monuments/towerbridge.webp":Vre,"../assets/portraits/bach.webp":Jre,"../assets/portraits/balzac.webp":Wre,"../assets/portraits/baudelaire.webp":Hre,"../assets/portraits/beethoven.webp":Yre,"../assets/portraits/berlioz.webp":Xre,"../assets/portraits/bernhardt.webp":Kre,"../assets/portraits/catherine2.webp":Zre,"../assets/portraits/chopin.webp":ese,"../assets/portraits/curie.webp":tse,"../assets/portraits/darwin.webp":nse,"../assets/portraits/dumas.webp":ose,"../assets/portraits/eiffel.webp":rse,"../assets/portraits/einstein.webp":sse,"../assets/portraits/elisabeth1.webp":ise,"../assets/portraits/freud.webp":ase,"../assets/portraits/galilee.webp":cse,"../assets/portraits/hugo.webp":lse,"../assets/portraits/lavoisier.webp":use,"../assets/portraits/lincoln.webp":fse,"../assets/portraits/liszt.webp":dse,"../assets/portraits/louis14.webp":hse,"../assets/portraits/lovelace.webp":pse,"../assets/portraits/marie-antoinette.webp":mse,"../assets/portraits/marx.webp":gse,"../assets/portraits/mendeleiev.webp":yse,"../assets/portraits/mozart.webp":bse,"../assets/portraits/napoleon.webp":xse,"../assets/portraits/newton.webp":vse,"../assets/portraits/nightingale.webp":Mse,"../assets/portraits/pasteur.webp":wse,"../assets/portraits/rembrandt.webp":Ase,"../assets/portraits/rousseau.webp":Cse,"../assets/portraits/sand.webp":kse,"../assets/portraits/shakespeare.webp":Lse,"../assets/portraits/sissi.webp":Ese,"../assets/portraits/tesla.webp":Sse,"../assets/portraits/tolstoi.webp":Pse,"../assets/portraits/van-gogh.webp":Tse,"../assets/portraits/verne.webp":Dse,"../assets/portraits/voltaire.webp":Rse}),Fse={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},$se=(()=>{const e={};for(const[t,n]of Object.entries(Bse)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Ise(e){const t=Fse[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function _se(e){const t=Ise(e);return t?$se[t]??null:null}function qse(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const ZD=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Ose(e,t,n=ZD){const o=Use(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return F1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return F1("pansophie",a.length?a:i,c=>c.id)}function Use(){const e=new URLSearchParams(location.search).get("famille");return ZD.find(t=>t.famille===e)?.famille??null}function Nse(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(qe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Qse=3,jse=5,Gse=45e3;let Ws=!1,Jn=!1,mu=1,rh=3,H3=0,T0=0,gu=[],qx=0,yu=null,bc=!1,Ox=null,eR=0;const im=new Set;function zse(e,t){const n=setTimeout(()=>{im.delete(n),e()},t);im.add(n)}function sh(){for(const e of im)clearTimeout(e);im.clear()}const Nu=Xd({duration:Gse,onExpire:()=>{Ws&&!bc&&ih(null)}});function Vse(){const e=E("pa_remain");if(!Jn){e.style.display="none";return}const t=Mc(gu);e.textContent=wc(t),e.style.display="",K.showDiamonds(t)}function Y3(){Gs("pa_lives",rh,Jn?Gt:3),Vse()}function X3(){return mo("#pa_props .pa-prop")}function tR(e){const t=e?_se(e):null,n=t?.cadre===!0;E("pa_play").classList.toggle("avec-portrait",t!==null),E("pa_portrait").classList.toggle("encadre",n),E("pa_question").classList.toggle("sr-only",n);const o=E("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=qse(e.famille)}function nR(){if(!Ws)return;sh();const e=Ose(mu,Ox);yu=e,Ox=e.famille,bc=!1,E("pa_question").textContent=e.question,tR(e);const t=E("pa_props");ae(t),Nse(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>ih(r)),t.append(r)}),eR=performance.now(),Nu.resume()}function ih(e){if(!Ws||bc||!yu)return;bc=!0,Nu.pause();const t=yu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of X3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&St.mesurer("pansophie",Math.round(performance.now()-eR)),n){T0++;const r=mu*(Jn?1:ua(T0));H3+=r,Jn||qx++,Dc({gain:r,anchor:E("pa_lecture"),combo:T0,perfect:!0})}else T0=0,rh--;Jn&&gu.push(n),Y3(),Jn||(mu=Math.min(jse,1+Math.floor(qx/Qse))),zse(Jse,n?Zl:$s)}function Jse(){if(!Ws||!bc)return;(Jn?Es(gu)||K.ecoule:rh<=0)?Wse():nR()}function Wse(){Ws=!1,Nu.stop(),sh();const e=Jn&&!K.ecoule&&Tu(gu);Sc("pa_result",e),Jn?(K.report(e),E("pa_finalScore").textContent=`${gu.filter(Boolean).length} / ${sa}`,E("pa_finalLevel").textContent=""):(E("pa_finalScore").textContent=`Score ${H3}`,E("pa_finalLevel").textContent=`Niveau ${mu}`),E("pa_result").classList.add("show")}function oR(){E("pa_question").textContent="",ae(E("pa_props")),tR(null)}function Ux(){sh(),Jn=K.active,mu=Jn?K.level:1,rh=Jn?Gt:3,H3=0,T0=0,gu=[],qx=0,yu=null,bc=!1,Ox=null,Ws=!0,oR(),E("pa_intro").classList.remove("show"),E("pa_play").style.display="",E("pa_result").classList.remove("show"),Y3(),Nu.start(Jn),nR()}function Hse(){Ws=!1,Nu.stop(),sh(),E("pa_play").style.display="none",E("pa_intro").classList.add("show"),E("pa_result").classList.remove("show"),oR(),mu=1,rh=3,Jn=!1,Y3()}function Yse(){Ws=!1,Nu.stop(),sh(),E("pa_result").classList.remove("show")}function Xse(){ih(null)}function Kse(){if(!yu)return;const e=X3().find(t=>t.textContent===yu?.bonne)??null;e&&ih(e)}let A8=!1;function Zse(){A8||(A8=!0,E("pa_goBtn").addEventListener("click",Ux),Rc("pa_againBtn",Ux),Sr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return E("pa_result").classList.contains("show")?(e.preventDefault(),E("pa_againBtn").click(),!0):E("pa_intro").classList.contains("show")?(e.preventDefault(),E("pa_goBtn").click(),!0):!1;if(!Ws||bc||!/^[1-4]$/.test(e.key))return!1;const t=X3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),ih(t),!0):!1},{section:"pansophie"}))}const eie={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:Hse,stop:Yse,begin:Ux,passer:Xse,reussir:Kse},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},tie=-Math.SQRT1_2,nie=-Math.SQRT1_2,D0=Ae.vitesse*Ae.duree+1;function oie(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<D0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=D0){g=D0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(D0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,L=a*w+c*C;a-=2*L*w,c-=2*L*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function rR(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=oie(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function rie(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function sR(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function iR(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function aR(e,t){const n=sR(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of iR(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>D0)continue;const l=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(l<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function sie(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of aR(e,t)){for(let m=0;m<r;m++)c[m]=rie(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*tie+y.uy*nie;if(x*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function iie(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of aR(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function aie(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function cie(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/Ae.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,L,k,P)=>{h[w]=C-t/2,p[w]=L-t/2,m[w]=k,g[w]=P},b=(w,C,L,k)=>y(w,C+s*Math.cos(k),L+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,L=0;for(;L<7&&C>=M[L];)C-=M[L++];L===0?y(w,s+C,0,0,1):L===1?b(w,o-s,s,-Math.PI/2+C/s):L===2?y(w,o,s+C,-1,0):L===3?b(w,o-s,r-s,C/s):L===4?y(w,o-s-C,r,0,-1):L===5?b(w,s,r-s,Math.PI/2+C/s):L===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,L)=>w<s?-c*(s-w)/s:w>C-s?L+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,L=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(L,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-L,r,a);return(Math.round(k/l*f)%f+f)%f}}}const l0=1e3/240;function lie(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/l0),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of iR(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const L=w.amp0*Math.pow(Ae.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const S of P.bords){const T=k+S.s/Ae.vitesse;if(T>=Ae.duree)break;const I=Math.round(T/l0)*o,B=t.indice(S),_=L*sR(T)*Math.pow(a,S.b);for(let F=-l;F<=l;F++){const R=I+(B+F+o)%o;i[R]=i[R]+_*f[F+l]}}}const d=l0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const T=y[S],I=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*I-p*p*T))/(1+m)+i[(w-1)*o+S]*d}const C=Math.min(1,Math.max(0,(Ae.duree-w*l0)/n.fin)),L=C*C*(3-2*C),k=w%2===0;for(let S=0;S<o;S++){const T=b[S]*L;Math.abs(T)>A&&(A=Math.abs(T)),k&&(x[w/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:l0*2,lignes:M,table:x}}function uie(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let cf=0,w1=!1;function cR(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function K3(){w1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function lR(){cf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(cf),cf=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),K3()}function uR(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Qh=null;function fR(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Qh?.cle===i)return Qh;const a=cie(e,r,s);return Qh={cle:i,contour:a,ondulation:lie(n??rR(e),a)},Qh}function fie(){if(cR())return;const e=uR();e&&fR(e.scene,e.cadre)}function die(){if(lR(),cR())return!1;const e=uR();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=rR(e.scene),{contour:p,ondulation:m}=fR(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),w1=!0;const L=window.devicePixelRatio||1;t.width=Math.round(i*L),t.height=Math.round(a*L);const k=()=>{d.beginPath();for(let B=0;B<p.n;B++){const _=g[B],F=p.x[B]+p.nx[B]*_,R=p.y[B]+p.ny[B]*_;B===0?d.moveTo(F,R):d.lineTo(F,R)}d.closePath()},P=new Map,S=(B,_,F,R,U,O,W)=>{if(F<.004)return;const G=Math.min(1,Math.round(F*48)/48);if(G<=0)return;const Y=`${B?1:0}|${_.toFixed(2)}|${G}`;let ee=P.get(Y);ee||(ee={papier:B,w:_,a:G,pts:[]},P.set(Y,ee)),ee.pts.push(R,U,O,W)},T=performance.now(),I=()=>{const B=performance.now()-T;if(d.setTransform(L,0,0,L,0,0),d.clearRect(0,0,i,a),B>=Ae.duree){cf=0,n.classList.remove("sur-echo"),K3();return}d.setTransform(L,0,0,L,l*L,f*L),d.save(),w1&&(uie(m,B,g),k(),d.clip()),P.clear(),sie(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?Tn(C,Y.a):Tn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ee=Y.pts;let le=NaN,V=NaN;for(let j=0;j<ee.length;j+=4)(ee[j]!==le||ee[j+1]!==V)&&d.moveTo(ee[j],ee[j+1]),le=ee[j+2],V=ee[j+3],d.lineTo(le,V);d.stroke()}d.restore(),w1&&(k(),d.strokeStyle=Tn(A,1),d.lineWidth=w,d.stroke());const _=n.getBoundingClientRect(),F=_.width/s.width||1,R=(_.left+_.width/2-r.left)*c-l,U=(_.top+_.height/2-r.top)*c-f,O=(_.width-M*F)/2*c,W=iie(h,B),G=Ae.contour;d.beginPath();for(let Y=0;Y<=G;Y++){const ee=-Math.PI+2*Math.PI*Y/G,le=O-aie(W,ee)*F;Y===0?d.moveTo(R+le*Math.cos(ee),U+le*Math.sin(ee)):d.lineTo(R+le*Math.cos(ee),U+le*Math.sin(ee))}d.closePath(),d.strokeStyle=Tn(b,1),d.lineWidth=M*F*c,d.stroke(),cf=requestAnimationFrame(I)};return I(),!0}const hie=[[2e3,3200],[3400,5e3],[5200,6800]],C8=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let am="A",Us=0,Hr="idle";function es(e){Hr=e,E("pstage").dataset.phase=e}let k8=0,bu=3,ks=0,Xt=!1,R0=1,ba=0,A1=0,xc=[],Nx=[];const cm=new Set;function Z3(e,t){const n=setTimeout(()=>{cm.delete(n),e()},t);cm.add(n)}let C1=null;function dR(e,t){e5(),C1=setInterval(e,t)}function e5(){C1!==null&&(clearInterval(C1),C1=null)}function Hs(){for(const e of cm)clearTimeout(e);cm.clear(),e5()}function pie(){if(Xt){const e=C8[K.level-1]??C8[0],t=Nx[Math.min(Nx.length-1,ks)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ks<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ks<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function mie(){const e=D("pRemain");if(!e)return;if(!Xt){e.style.display="none",e.textContent="";return}const t=Mc(xc);e.textContent=wc(t),e.style.display="",K.showDiamonds(t)}function t5(){E("pHudRounds").textContent=String(ks);const e=D("pHudRoundsWrap");e&&(e.style.display=Xt?"none":""),Gs("pLives",bu,Xt?Gt:3),mie()}function hR(){die()||ec(E("pwave"),"go")}function gie(){ec(E("psquare"),"pulse")}function Ul(e){return(e/1e3).toFixed(2).replace(".",",")}function n5(){Hs(),es("countdown");const e=pie();am=e.blind?"B":"A",R0=e.mul,ba=e.tol,Us=e.lo+Math.floor(qe()*(e.hi-e.lo+1)),E("pstart").style.display="none",E("pHud").style.display="",E("presult").classList.remove("show"),E("pstage").classList.add("show"),E("psquare").classList.remove("pulse"),E("pinstr").textContent=Xt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;E("pnum").textContent=String(t),dR(()=>{t--,t>=1?(E("pnum").textContent=String(t),fie()):(e5(),yie())},Xt?1e3:760)}function yie(){es("target"),E("pinstr").textContent="",E("psquare").classList.remove("pulse"),E("pnum").textContent=am==="A"?Ul(0):"",hR();const e=Date.now();am==="A"&&dR(()=>{const t=Date.now()-e;t<Us&&(E("pnum").textContent=Ul(t))},40),Z3(bie,Us)}function bie(){Hs(),es("wait"),am==="A"&&(E("pnum").textContent=Ul(Us)),gie(),Z3(()=>{E("pnum").textContent="",es("ready")},600)}function L8(){if(Hr==="ready")es("running"),E("pnum").textContent="",hR(),k8=Date.now();else if(Hr==="running")es("result"),o5(Date.now()-k8);else return!1;return!0}function xie(e,t){const n=E("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function vie(e,t,n,o){const r=E("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Ul(Us)} s · toi ${Ul(n)} s · écart ${i}${Ul(Math.abs(o))} s${a}`,r.append(s,c)}function o5(e){Hs();const t=e-Us,n=Math.abs(t)/Us;let o,r="";if(ba>0){const i=Math.abs(t);i<=ba*.2?(o="Parfait",r="good"):i<=ba*.4?(o="Excellent",r="good"):i<=ba*.7?o="Bien":i<=ba?o="Presque":o="Loin"}else n<=.04*R0?(o="Parfait",r="good"):n<=.08*R0?(o="Excellent",r="good"):n<=.15*R0?o="Bien":n<=.25*R0?o="Presque":o="Loin";ks++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&St.mesurer("parfait",Math.abs(t)),s?(A1++,Dc({scoreEl:E("pHudRounds"),scoreValue:ks,host:E("pHud"),combo:Xt?0:A1,anchor:E("psquare"),perfect:o==="Parfait",tone:"good"})):(A1=0,bu--,Tc(E("pHud"))),Xt&&xc.push(s),t5(),Xt){const i=ba*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));xie(s,a)}else vie(o,r,e,t);if(E("pstage").classList.remove("show"),E("presult").classList.add("show"),E("pinstr").textContent="",Xt){Z3(()=>{Es(xc)?pR():n5()},$s);return}E("pnextBtn").textContent=bu<=0?"Voir le score":"Suivant"}function pR(){Hs(),K3(),Xt||E("presult").classList.remove("show");const e=Xt&&Tu(xc);Sc("pOver",e),Xt?(K.report(e),E("pOverScore").textContent=`${xc.filter(Boolean).length} / ${sa}`):E("pOverScore").textContent=`${ks} instants saisis`,E("pOver").classList.add("show")}function Mie(){Hs(),es("idle"),bu=3,ks=0,xc=[],t5(),E("pHud").style.display="none",E("pOver").classList.remove("show"),E("pstart").style.display="",E("pstage").classList.remove("show"),E("presult").classList.remove("show"),E("pnum").textContent="",E("pinstr").textContent="",E("psquare").classList.remove("pulse")}function wie(){Hs(),lR(),es("idle"),E("pstage").classList.remove("show"),E("presult").classList.remove("show"),E("pOver").classList.remove("show"),E("pHud").style.display="none",E("pstart").style.display="",E("pnum").textContent="",E("pinstr").textContent="",E("parfait").classList.remove("pdefi")}function Qx(){Xt=K.active,xc=[],bu=Xt?Gt:3,ks=0,A1=0,Nx=sn(hie),E("parfait").classList.toggle("pdefi",Xt),t5(),n5()}let E8=!1;function Aie(){E8||(E8=!0,E("pgoBtn").addEventListener("click",Qx),E("pnextBtn").addEventListener("click",()=>{bu<=0?pR():n5()}),Rc("pOverAgain",()=>{E("pOver").classList.remove("show"),Qx()}),Mr("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||L8()&&e.preventDefault()}),Sr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Hr!=="ready"&&Hr!=="running"?!1:(e.preventDefault(),L8(),!0),{section:"parfait",allowWhileTyping:!0}),gv(()=>{Hr!=="idle"&&Hs()}))}function Cie(){!Xt||Hr==="idle"||Hr==="result"||(Hs(),es("result"),o5(Us*3))}function kie(){!Xt||Hr==="idle"||Hr==="result"||(Hs(),es("result"),o5(Us))}const Lie={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:Mie,stop:wie,begin:Qx,passer:Cie,reussir:kie},Eie=.995,jx=e=>parseFloat(e)||0;function lm(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){lm(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&lm(n,t))}return t}function Sie(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+jx(t.borderTopWidth),{bas:o}=lm(e,{haut:1/0,bas:n});return o>n?o-n+jx(t.paddingBottom):0}function Pie(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?jx(getComputedStyle(n).paddingBottom):0)}function Tie(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=lm(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function Die(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Pie(e),o=Sie(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Eie)return;const s=Math.round(Tie(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let S8=!1;function Rie(){if(S8)return;S8=!0;const e=mo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=Die(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||ite(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Qn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ma=1/240,P8=.25,Bie=12;class mR{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Qn.longueur*o/Qn.segments;this.reprendre(Array.from({length:Qn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>P8&&(this.t=t-P8);this.t+ma<=t;)this.t+=ma,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Qn.segments,i=Qn.longueur*n/s,a=Math.max(0,1-Qn.air*ma),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Qn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*ma*ma,f.y+=h+Qn.poids*n*ma*ma}for(let l=0;l<Bie;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const ei=e=>Math.round(e*100)/100;function gR(e){if(e.length<2)return"";const t=e;let n=`M${ei(t[0].x)} ${ei(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${ei(t[r].x)} ${ei(t[r].y)} ${ei(s.x)} ${ei(s.y)}`}const o=t[t.length-1];return`${n}L${ei(o.x)} ${ei(o.y)}`}function Fie(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Qn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(gR(t))),e.beginPath(),e.arc(r.x,r.y,Qn.epais*Qn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const vl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},k1={tenu:0,souplesse:.5,suit:1.4},B0=[12,18.5],$ie=12-2.6,Lo={trait:1,tranche:.7,ecrit:.6},um=new WeakSet,Gx=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return um.add(n),n},jh=([e,t])=>[24-e,t],r5=e=>{const t=[jh(e[0]),jh(e[1]),jh(e[2]),jh(e[3])];return um.has(e)&&um.add(t),t},Iie=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],T8=[Iie,Gx([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Gx([12,20.8],[12,16.2])],D8=[Gx([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],fm=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],R8=[r5(fm[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],_ie=[[12,20.8],[12,22.4]],qie=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],yR=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Oie=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},bR=e=>e*e*(3-2*e),B8=e=>Math.max(0,Math.min(1,e));function Zg(e,t){const n=[];for(const o of e){const r=um.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(yR(o,s/r))}return t&&n.pop(),n}function xR(e){const t=B8(Math.abs(e-B0[0])/$ie);return bR(B8((t-k1.tenu)/(1-k1.tenu)))**k1.souplesse}function vR([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-B0[0],s=t-B0[1],i=Math.cos(o),a=Math.sin(o);return[B0[0]+r*i-s*a,B0[1]+r*a+s*i]}const ey=(e,t)=>vR(e,t*xR(e[0]));function Uie(){const e=fm[0],t=e[3],n=Oie(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+vl.descente];return[r,[r[0],r[1]+vl.galbeCol],[t[0]+n[0]/o*vl.galbeEcrit,t[1]+n[1]/o*vl.galbeEcrit],t]}const MR=Uie(),Nie=r5(MR);function F8(e,t){const n=t*xR(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(vR(yR(e,s),n*s**k1.suit))}return o}function wR(e,t){const n=(c,l,f=!1)=>({pts:Zg(c,f).map(d=>ey(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Zg(c.map(r5),f).map(d=>ey(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Zg([c],!1).map(f=>ey(f,-t)),k:l,ferme:!1}),s=[n(T8,Lo.trait,!0),o(T8,Lo.trait,!0),...D8.map(c=>n([c],Lo.tranche)),...D8.map(c=>o([c],Lo.tranche)),...fm.slice(1).map(c=>n([c],Lo.ecrit)),...R8.slice(1).map(c=>r(c,Lo.ecrit))],i=F8(MR,e),a=F8(Nie,-t);return{pages:s,ecrits:[n([fm[0]],Lo.ecrit),r(R8[0],Lo.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function AR(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*bR(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const $8=e=>Math.round(e*1e3)/1e3;function ys(e,t=!1){return"M"+e.map(n=>`${$8(n[0])} ${$8(n[1])}`).join("L")+(t?"Z":"")}const us={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},I8=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],_8=1.5*24/us.taille,q8=[12,22.4],Qie=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,jie=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function O8(e,t=!1){const n={dy:0,aile:0,reflets:I8.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/us.soufflePeriode)*jie(0,.8,e);n.dy=-3*o,n.aile=us.pages*o;const r=e-us.premierReflet;if(r>=0){const s=r%us.periode;I8.forEach((i,a)=>{const c=(s-a*us.refletEcart)/us.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Qie(c)*(i.a-i.de),long:us.refletLong*i.l})})}return n}let zx=!1,U8=0,Gh=!1;const zh=new mR;let L1=null;function Gie(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/us.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),zie(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let N8=0;function zie(e,t){if(t===N8)return;N8=t;const n=wR(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ys(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ys(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ys(AR(i,_8,_8*Lo.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ys(n.gomme,!0))}function Vie(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:q8[0]+a.x*o,y:q8[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",gR(r)),s?.setAttribute("stroke-width",String(Qn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Qn.epais*Qn.noeud*o))}function Jie(e){L1=e}function Wie(e,t){if(e&&!zx&&(U8=t,Gh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,L1&&!Gh?zh.reprendre(L1,{x:0,y:0},0):zh.pendre({x:0,y:0},0),L1=null),zx=e,!e)return;const n=(t-U8)/1e3;Gie(O8(n,Gh)),Gh||zh.avancer(n,o=>({x:0,y:O8(o).dy})),Vie(zh.points())}function Hie(){zx=!1}const xr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},CR="http://www.w3.org/2000/svg",Yie="retour",u0="RETOUR",vc=11,Q8=1.3,Xie=.2*11,Kie=[3.7,13,22.1,32.1,42.5,52.5],Zie=56.2,kR=e=>e*e*(3-2*e),j8=e=>1-(1-e)**3,Ml=e=>Math.max(0,Math.min(1,e)),Vx=e=>e*Math.PI/180;function eae(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function tae(){return Math.min(xr.largeur,xr.largeur*(1-Math.cos(Vx(xr.ouverture))))}function G8(e,t){const n=xr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=vc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*tae(),vy:a+n.fuiteY*n.hauteur}}function nae(e,t){const n=xr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:vc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:vc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function oae(e,t,n,o){const r=xr;if(o<0)return{x:e.lettres[t],y:vc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Ml((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-kR(Ml((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function F0(e){return{angle:xr.ouverture,lettres:e.lettres.map(t=>({x:t,y:vc,sx:1,sy:1,opacite:1,dedans:!1}))}}function LR(e){return Math.max(...e.map((t,n)=>n*xr.decalage+t.duree))}function rae(e){const t=xr;return LR(e)+t.fermeture*1.9+t.tenue+t.reouverture}function sae(e,t,n){const o=xr,r=LR(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return F0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>oae(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:vc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Ml((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Ml((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=Ml((n-a)/o.reouverture);return{angle:o.ouverture*j8(l),lettres:e.lettres.map(f=>({x:f,y:vc-o.revient*(1-j8(l)),sx:1,sy:1,opacite:kR(Ml(l*1.4-.25)),dedans:!1}))}}function Jo(e,t){const n=document.createElementNS(CR,e);return n.setAttribute("class",t),n}function ti(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const iae=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function aae(e){const t=xr;ae(e),e.setAttribute("aria-label",Yie);const n=document.createElementNS(CR,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Jo("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Jo("rect","");o.append(s);const i=Jo("rect","porte-embrasure"),a=Jo("g","porte-lettres"),c=Jo("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...u0].map(P=>{const S=Jo("text","porte-lettre");return S.textContent=P,S}),f=Jo("path","porte-trait"),d=Jo("path","porte-trait"),h=Jo("circle","porte-poignee"),p=Jo("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Kie,g=Zie;function y(){const P=Jo("text","porte-lettre porte-mesure");n.append(P);const S=I=>(P.textContent=I,P.getComputedTextLength?.()??0),T=S(u0);if(T>0){const I=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(I)?I:Xie;g=T-B,m=[...u0].map((_,F)=>S(u0.slice(0,F))+(S(u0[F])-B)/2)}P.remove()}let b=G8(g,m),M=[],x=0;function A(){b=G8(g,m),M=b.lettres.map((T,I)=>nae(b,I)),x=rae(M);const P=t.perspective*t.largeur*Math.sin(Vx(t.ouverture)),S=b.yB+P+t.trait;ti(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*Q8,height:S*Q8})}function w(P){const{x0:S,xR:T,yT:I,yB:B}=b,_=Vx(P.angle),F=T-t.largeur*Math.cos(_),R=t.perspective*t.largeur*Math.sin(_),U=Math.max(0,Math.min(F,T)-S);ti(i,{x:S,y:I,width:U,height:t.hauteur}),ti(s,{x:S-30,y:I-3,width:U+30,height:t.hauteur+6}),ti(d,{d:`M${T} ${I}L${T} ${B}L${F} ${B+R}L${F} ${I-R}Z`}),ti(f,{d:eae(S,T,F,I,B)});const O=Math.abs(T-F)/t.largeur,W=.2,G=F+(T-F)*W,Y=I-R*(1-W),ee=Y+(B+R*(1-W)-Y)*t.poigneeY,le=O>=.2;ti(h,{cx:G,cy:ee,r:t.poigneeEpais*.75,opacity:le?1:0}),ti(p,{x1:G,y1:ee,x2:G+(Math.sign(T-F)||1)*t.poignee*O,y2:ee,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((V,j)=>{const X=P.lettres[j],te=X.dedans?c:a;V.parentNode!==te&&te.append(V),ti(V,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,L=!1;const k=ia({step(){C+=1},draw(){const P=C*1e3/go-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=x;T&&L||(L=T,w(T?F0(b):sae(b,M,S)))}});return A(),w(F0(b)),{demarrer(){y(),A(),w(F0(b)),C=0,L=!0,!iae()&&!k.running&&k.start()},arreter(){k.stop(),w(F0(b))}}}const dm="http://www.w3.org/2000/svg",id=" ",Ls={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},cae={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},$0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let qi=!1,ad=null,xu="pixele",ci=null,qa="",s5=null,ER=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function f0(e,t,n){const o=document.createElementNS(dm,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Wn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),oa=(e,t,n)=>`${Wn(e)} ${e>1?n:t}`;function hm(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const lae=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function uae(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const fae=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function dae(){const e=ue("div","carnet-vol"),t={duree:_0(TT),score:_0("zephyr"),distance:_0(PT)},n=St.dernierVol;for(const[o,r]of lae){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?uae(a,s):o==="distance"?a.append(Wn(s),ue("small","","m")):a.textContent=Wn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?fae(c):o==="distance"?`${Wn(c)} m`:Wn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${id}: ${p}`)),i.append(f)}e.append(i)}return e}function hae(){const{n:e,nuls:t}=St.vols;if(e===0)return null;const n=`sur${id}${Wn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Wn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function SR(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&qa&&(qa="",pm()),i5(e),E("carnetFermer").focus({preventScroll:!0})}),o}function PR(){const e=new Map($r.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:St.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function pae(e){if(e==="pixele"){const t=PR().titres.length;return["films",t>0?oa(t,"titre","titres"):"titres"]}if(e==="carte"){const t=St.reconnus("carte").length;return["pays",t>0?oa(t,"pays","pays"):"pays"]}return null}const mae=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function gae(){const e=ue("div","carnet-liste");for(const t of jl){const n=St.niveaux(t),o=ue("div",t===xu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Hb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===xu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Hb[t]}, ${oa(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=pae(t);a&&i.append(SR(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",mae(l)));o.append(i,c),o.addEventListener("click",()=>xae(t)),e.append(o)}return e}function yae(e,t){const{haut:n,rayon:o,bord:r}=$0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*$0.pas],c=document.createElementNS(dm,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(f0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(f0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/$0.grains-.1}`}));else{const m=l.gagnes>0;c.append(f0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(f0("circle","carnet-coeur",{cx:d,cy:h,r:$0.coeur}))}const p=f0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function TR(){const e=D("carnetMontee");e&&(ae(e),e.append(yae(St.niveaux(xu),e.clientWidth||$0.largeur)))}const d0=e=>`moy. ${Wn(e/1e3,1)}${id}s`,bae={pixele:d0,memoire:d0,carte:d0,compte:d0,pansophie:d0,code:e=>`${Wn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${id}${Wn(e/1e3,2)}${id}s`};function DR(){const e=E("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of St.niveaux(xu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",oa(o.joues,"joué","joués")),ue("span","",oa(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",bae[xu](o.moyenne)))),n.append(r)}e.append(t,n),TR()}function xae(e){xu=e;for(const t of mo(".carnet-jeu",E(Ls.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}DR()}function vae(){const e=E(Ls.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=hae();n&&t.append(n),t.append(SR("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(dae(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(gae(),s),e.append(o,r),DR()}function Mae(){const e=E(Ls.films);ae(e);const{titres:t,annees:n}=PR();if(t.length===0){hm(e,"Aucun titre",` reconnu sur ${Wn($r.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}hm(e,oa(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Wn($r.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function wae(e){const t=pD(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(dm,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(dm,"path");return c.setAttribute("d",t.d),a.append(c),a}function pm(){const e=E(Ls.pays);ae(e);const t=new Set(St.reconnus("carte")),n=ci?ci.filter(i=>t.has(i.fr)).length:t.size,o=ci?` sur ${Wn(ci.length)}`:"",r=n>0?hm(e,oa(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):hm(e,"Aucun pays",` reconnu${o}`);if(qa&&t.has(qa)&&r.append(` · ${qa}`),!ci)return;const s=ue("div","carnet-pays carnet-corps");for(const i of ci){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(wae(i)),a.addEventListener("click",()=>{qa=i.fr;const c=e.scrollTop;pm(),e.scrollTop=c}),s.append(a)}e.append(s)}function Aae(){const e=E(Ls.jour);ae(e);const t=ue("div","carnet-jour"),n=Si.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Wn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${oa(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{mm(),Si.armer(),ER()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function i5(e,t=!0){const n=Ls[e??"stats"],o=Ls[ad??"stats"],r=E(n);if(!(n===o&&r.classList.contains("ouverte"))){E("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Ls)){const i=E(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,ad=e,E("carnetTitre").textContent=cae[e??"stats"]}}function z8(){const e=ad;e&&(i5(null),E(Ls.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Cae(){return qi}function a5(e){Wie(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function kae(){const e=D("carnet");qi||!e||(qi=!0,qa="",vae(),Mae(),pm(),Aae(),ci||hD().then(t=>{ci=t,qi&&pm()},()=>{}),i5(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),s5?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function mm(e=!1){if(!qi)return;qi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),s5?.arreter(),Hie(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Lae(e){ER=e;const t=E("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&kae()}),s5=aae(E("carnetFermer")),E("carnetFermer").addEventListener("click",()=>{ad?z8():mm(!0)}),window.addEventListener("resize",()=>{qi&&TR()}),Sr(n=>!qi||n.key!=="Escape"?!1:(ad?z8():mm(!0),!0),{section:"home",priority:1})}const Vh={fenetre:450,appui:120,lent:400};function V8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Eae{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>Vh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/Vh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-Vh.fenetre&&r.t<=t-Vh.appui);return o.length?V8(o):n.length?V8(n):null}}const E1=3e3,RR=1.2,Jx=60,ni=20,fs=.75,cd=42*fs,BR=23*fs;function Sae(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Pae=(()=>{const e=Sae(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<E1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=cd/fs;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*fs});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*fs});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*fs});else{const c=(25+e()*33)*fs,l=(9+e()*9)*fs;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function Tae(e,t){return((e.x-t)%E1+E1)%E1-Jx}function FR(e,t){const n=[];for(const o of Pae){const r=Tae(o,e);r<-Jx||r>t+Jx||n.push({...o,x:r})}return n}function J8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function W8(e,t,n,o){for(const r of FR(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+BR;e.fillStyle=ot;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+cd,i+c*a),e.lineTo(s+cd/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")J8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*fs);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&J8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Wc=.5;class Dae{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*ni)*Wc),l=Math.ceil((n+2*ni)*Wc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Wc,0,0,Wc,ni*Wc,ni*Wc),a.globalAlpha=1,a.clearRect(-ni,-ni,t+2*ni,n+2*ni),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),W8(a,n,t,o)):W8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ge=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},vu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Mu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Rae=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function $R(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const $o={descente:56,remontee:38,pose:40},ah=(()=>{let e=0;const t={};for(const n of Object.keys($o))t[n]=e,e+=$o[n];return t.fin=e,t})(),Bae=ah.fin,H8=440,Y8=22,Fae=.82;function IR(e,t){const n=ah,o=-t*Fae;if(e<n.remontee){const r=e/$o.descente;return H8+(o-H8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/$o.remontee;return o+(Y8-o)*Mu(r)}if(e<n.fin){const r=(e-n.pose)/$o.pose;return Y8*(1-Mu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function $ae(e,t){const n=$R(),o=ah;if(n.saut=IR(e,t),e<o.remontee){const r=e/$o.descente,s=Ge((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/$o.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ge(r),n.sy=.96+.04*Ge(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/$o.pose,s=1-Ge(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Iae(e,t){const n=ah,o=[],r=IR(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ge(e/$o.descente*1.6):1-Ge((e-n.remontee)/$o.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/($o.remontee+$o.pose);o.push([0,1/(1+Math.max(0,r)/70),Ge((s-.4)/.6)])}return o}const Hc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function _ae(e){const t=(e%400+400)%400;let n=0;for(;n+1<Hc.length&&Hc[n+1][0]<=t;)n++;const o=Hc[(n+Hc.length-1)%Hc.length][1],[r,s]=Hc[n],i=Ge((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function X8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Wx=170,_R=300,S1=34;function qae(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(X8(e%197),X8(e%431-14)),peur:0,regard:_ae(e),rieur:!1};if(t&&e>=Wx){const r=(e-Wx)%_R;if(r<10){const s=Ge(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<S1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<S1+10){const s=Math.sin(Math.PI*(r-S1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const On={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},c5=Math.PI/2;function Oae(e){return-c5*Rae((e-On.rotation)/On.rotationDuree)}const Uae=!1;function qR(e,t){return 0}function Nae(e){const t=(n,o)=>({k:vu(n/On.flecheTrace),alpha:1-Ge((n-o)/14)});if(e>=On.fleche&&e<On.flecheFin+14)return t(e-On.fleche,On.flecheFin-On.fleche);if(e>=On.rappel){const n=(e-On.rappel)%On.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function OR(e){return e===270||e===-90?1:-1}const xa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function UR(e,t=Math.random){const n=()=>({tours:Math.min(xa.toursMax,Math.floor(t()*(xa.toursMax+1)))+.25,duree:Math.round(xa.dureeMin+t()*(xa.dureeMax-xa.dureeMin))});return{oiseau:{...n(),tours:xa.oiseau},lettres:Array.from({length:e},n)}}function Qae(e){return 1-(1-Math.max(0,Math.min(1,e)))**xa.freinage}function NR(e,t,n=.25){return t*n*4*c5*(1-Qae(e))}const QR={ecart:5};function jae(e){return Math.max(0,...e.lettres.map((t,n)=>n*QR.ecart+t.duree))}function Gae(e,t,n,o){return NR((t-e*QR.ecart)/o.duree,n,o.tours)}const Hx=34;function zae(e,t,n){return(e+t*c5)*(1-Mu(n/Hx))}const Vae=34;function Jae(e,t,n){if(!(n||!(t>=0&&t<Vae))){if(t<7){const o=vu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const gm=60;function Wae(e){return e===null||e<=0?1:1-2*Ge((e-10)/35)}function l5(e,t){return t.h>0?e.h/t.h:1}function Hae(e,t,n,o){const r=l5(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of FR(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+cd):d.x;f.push({t:"gate",x:i(p),w:cd/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+BR)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function Yae(e,t){return RR/l5(e,t)}function Xae(e,t,n){const o=l5(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Kae(e){return Mu(e/gm)}function Zae(e){return Ge((e-gm*.4)/(gm*.6))}const _t={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function jR(){const e=_t.touche-_t.entre,t=_t.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:_t.entre,plane:_t.entre+e*.38,freine:_t.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const GR=(22.4-12)/24,Mo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function ty(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Jh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function K8(e){const t=_t.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+_t.ecart+n:e.oiseau.gauche-_t.ecart-n,a={x:e.cible.x+8*_t.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function ece(e){return[[e.entre,_t.battements],[e.plane-.06,_t.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function tce(e){return[[e.entre,_t.ailes],[e.plane-.06,_t.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,_t.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function nce(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Yc=1/240;class oce{constructor(t){this.scene=t}horaire=jR();signature="";phases=[];parcours=[];longueurs=[];ficelle=new mR;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+GR*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=ece(n),r=Math.ceil((n.fin-n.entre)/Yc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Yc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*Mo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Yc,a+=2*Math.PI*ty(o,g)*Yc}const l=i[Math.round((n.touche-n.entre)/Yc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=K8(this.scene),d=[0];let h=Jh(f,0);for(let m=1;m<=400;m++){const g=Jh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Yc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=K8(o),i=_t.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Jh(r,c);const d=Jh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=ty(tce(n),t);t>n.freine+.08&&t<n.touche&&(p=_t.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=ty(nce(n),t)+p*Math.sin(h);const g=i*26*Mo(n.touche-.02,n.touche+.06,t)*(1-Mo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*Mo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-Mo(n.freine-.1,n.freine+.1,t)),b+=-13*Mo(n.freine-.06,n.freine+.2,t)*(1-Mo(n.touche-.1,n.touche,t));const w=Mo(n.plane-.05,n.plane+.15,t)*(1-Mo(n.freine-.15,n.freine,t))*Mo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=_t.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,S)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*S):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,_t.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const L=Mo(n.repos,n.fin,t);b*=1-L,M=1+(M-1)*(1-L),x=1+(x-1)*(1-L)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=Mo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let Z8=null;function rce(){return typeof Path2D>"u"?null:(Z8??=qie.map(e=>new Path2D(e)),Z8)}let Xc=null;function sce(e){return Xc??=document.createElement("canvas"),(Xc.width!==e.width||Xc.height!==e.height)&&(Xc.width=e.width,Xc.height=e.height),Xc.getContext("2d")}function ice(e,t,n,o,r){const s=rce();if(!s||t.fini)return;const i=sce(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+GR*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=wR(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ys(A.pts,A.ferme)));i.lineWidth=c*Lo.tranche,i.stroke(new Path2D(ys(_ie))),i.globalCompositeOperation="destination-out";const x=new Path2D(ys(M.gomme,!0));i.lineWidth=c+2*vl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*Lo.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ys(A.pts)));for(const A of M.bords)e.fill(new Path2D(ys(AR(A,c,c*Lo.ecrit),!0)));e.translate(0,vl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const Po={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},ace='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',cce=44,zR=30,VR=34,JR=9;(Po.texte.length-1)*JR+zR+VR;function lce(e,t){return`${e.poids} ${t}px ${ace}`}function WR(e,t,n){e.font=lce(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function eC(e,t,n,o,r){const s=WR(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function tC(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=WR(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*JR,p=Math.max(0,Math.min(1,h/cce)),m=Math.max(0,Math.min(1,(h-zR)/VR)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const bs=3,ld=20,nC=ld+ah.remontee,wu=ld+Bae,ny=jR().fin*60,HR=wu-30,uce=12,fce=72,YR=60,dce=40,hce=90,Je={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Oi=null,ts=null,Yx=null,XR=0,ce=0,Me="repos",$e=!1,ym=0;const jt=1/0;let Au=jt,Cu=jt,Er=jt,lf=-1,bm=0,KR=Math.random,Za=UR([...Po.texte].length,KR),ud=0,xm=0,oy=null,vr=jt,Q2=jt,ch=jt,lh=jt,vm=jt,j2=!1,Mm=null,oo=null,Ui=null,Io=null,ir={x:0,y:0},fd=!1,dd=!1,so=null,uf=!1,_o=!1,u5=jt,G2=0,P1=1,Xx=0,ff=null,hd=!1,Ni=null,pd=!1;function Ns(){return typeof matchMedia=="function"&&matchMedia(Ad).matches}function pce(){if(!_o)return null;if(Ni)return Ni.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const mce=56;function Bn(){const e=ts?.width??0,t=ts?.height??0,n=t>e,o=t/2,r=pce();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+mce:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function ZR(e){return e.h/2-11*bs-(e.port?56:22)}function eB(e){const t=D("accueilCarnet")?.querySelector("svg");if(!ts||!t)return null;const n=ts.ctx,o=Po.taille*e.titreEch,r=eC(n,e.cx,Po,o,0),s=eC(n,e.cx,Po,o,[...Po.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*bs;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function oC(e,t){if(!$e&&e<ld)return null;let n=t.cx,o=t.cy,r=bs,s;$e?s=$R():e<wu?s=$ae(e-ld,ZR(t)):s=qae(e-wu,Me==="repos"),n+=s.dx,$e||Jae(s,e-Au,Ns());let i=0;if(e>=Cu&&e<Er){const h=e-Cu;i=qR();const p=(h-On.rotation)/On.rotationDuree;!$e&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Er;if(a>=0&&!$e&&Uae){i=zae(bm,lf,a);const h=Math.abs(bm+lf*(Math.PI/2));if(h>.1&&a<Hx){const p=a/Hx;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ge(p*1.4)))}}else if(a>=0&&!$e&&a<Za.oiseau.duree){const h=a/Za.oiseau.duree;i=NR(h,lf,Za.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ge((h-.75)/.25))}Me==="calibre"&&e>=vr&&(n+=ir.x,o+=ir.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(ir.x,ir.y)/12)));const c=e-ch;!$e&&c>=0&&c<YR&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-lh;if(f>=0&&oo)if(f<Je.elan){const h=Ge(f/Je.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Je.elan)/(Je.pose-Je.elan)),p=Mu(h);n=oo.de.x+(oo.vers.x-oo.de.x)*p,o=oo.de.y+(oo.vers.y-oo.de.y)*p,r=bs+(1-bs)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ge(h*2)}let d=o+s.dy*(r/bs)-s.saut*(r/bs)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function gce(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Im(e,t.o.queue),e.fill(),t.o.rieur?oI(e):kd(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function yce(e,t,n){if(t.ombre<=0)return;const o=ce-ld;if(!$e&&o>=0&&ce<wu){for(const[i,a,c]of Iae(o,ZR(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/bs),3.6*s*(t.s/bs),0,0,7),e.fill(),e.restore()}function bce(){const e=[],t=Math.min(Au,ce);for(let n=wu+Wx+S1;n<t;n+=_R)e.push([n,.45]);return Ns()||e.push([Au+24,.35]),e}function xce(e,t){const n=t.base+11*t.s+3;for(const[o,r]of bce()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=ot;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*vu(i)*(.6+l*.3)),n-2-6*vu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function vce(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function Mce(e,t){if(ce<Cu)return;const n=(1-ud)*(1-Math.min(1,Math.max(0,ce-Er)/10));if(n<=0)return;const o=ce-Cu,r=$e?-Math.PI/2:Oae(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=$e?1:Math.min(1,o/On.trace);if(e.setLineDash([a*640,9999]),vce(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*($e?1:Ge((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=Er)return;const c=$e?{k:1,alpha:1}:Nae(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ge((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function wce(e,t){if(Me==="calibre"&&ce>=vr){const r=ce-vr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*vu(a),0,7),e.stroke(),e.restore()}return}const o=ce-ch;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ge(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*vu(r),0,7),e.stroke(),e.restore()}}function Ace(e,t){const n=oo?.cadre;if(!n)return;const o=Ge(t/.5),r=Ge((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let wl=0,rC=-1;function tB(e){Math.abs(e-rC)<.004||(rC=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function sC(e,t,n){wl=1-(1-wl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function f5(){if(!ts)return;const e=ts.ctx,t=Bn();e.clearRect(0,0,t.w,t.h),wl=0;const n=ce-lh;let o=n>=0?1-Ge((n-Je.voile[0])/(Je.voile[1]-Je.voile[0])):1;if(_o){o=Math.min(o,1-Ge((ce-Q2)/hce));const i=1-Ge((ce-u5)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,wl=1-(1-wl)*(1-i*o),e.fillStyle=Ye,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&sC(e,t,o),Yx?.cacher()}else{const i=$e?1:Ge(ce/50);hd=t.port&&Ns(),Yx?.dessiner(t.w,t.h,G2,i*.85,o,hd?"couche":"droit"),o>0&&sC(e,t,o)}n>=0&&!_o&&Ace(e,(n-Je.cadre[0])/(Je.cadre[1]-Je.cadre[0]));const r=so&&n<0?so.etat(ce/60):null;if($e||ce>=nC){const i=Po.taille*t.titreEch;if(n<Je.titre[0]||!oo?.titre)n<Je.titre[0]&&tC(e,t.cx,t.titreY,Po,i,$e?1/0:ce-nC,uf?0:1,Cce());else{const a=Mu((n-Je.titre[0])/(Je.titre[1]-Je.titre[0])),c=oo.titre,l={...Po,esp:Po.esp+(c.esp-Po.esp)*a};tC(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,uf?0:1-Ge((a-.7)/.3))}}const s=oC(ce,t);if(s&&fd===!1){if(yce(e,s,t),n<0&&xce(e,s),Mce(e,t),wce(e,t),n>=Je.elan&&n<Je.pose+12){e.save(),e.fillStyle=ot;for(let i=1;i<=5;i++){const a=oC(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ge((n-Je.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}gce(e,s)}r&&so&&!r.fini&&!uf&&(Fie(e,so.ficelle.points(),so.scene.taille/48,H),ice(e,r,so.scene.taille,1.5,H)),tB(wl)}function Cce(){const e=ce-Er;if(!($e||!(e>=0)||e>jae(Za)))return t=>Gae(t,e,lf,Za.lettres[t])}let Kx="";function nB(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&ce>=vr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!$e&&ce-vr<dce);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Kx)return;Kx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function kce(){if(Bn().port&&Ns()){oB();return}rB()}function oB(){Me="tourne",Cu=ce,Q2=jt,Er=jt,ud=xm=0,oy=null,ff=null,Io?.(),Io=j2?O7(e=>{if(Me!=="tourne")return;oy??=e.roll,ff=e.roll-oy;const t=Math.abs(ff);xm=Math.max(0,Math.min(1,(t-12)/30))}):null}function rB(){if(!j2||pd){tv(aC());return}Me="calibre",vr=ce+aC(),Q2=vr,Ui=new Eae,vm=jt,Io?.(),Io=O7((e,t)=>{Me!=="calibre"||!Ui||ce<vr||(Ui.ajouter(e,t),vm=ce)})}function sB(e){if(!Oi||!ts||Me==="depart"||Me==="parti")return;const t=!$e&&Ns()&&!e.port;if(t&&!_o){const n=hd;hd=!1;const o=OR(fB());Oi.ouvrirApercu(n?(r,s)=>Lce(e,o,r,s):void 0),_o=!0,u5=n?-jt:ce,D("taw")?.classList.add("apercu","entree-titre"),aB()}else!t&&_o&&(z2(),D("taw")?.classList.remove("apercu","entree-titre"),Oi.fermerApercu(),_o=!1)}function iC(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Lce(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=iC("#tawCanvas",s,i),l=iC("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return Ni={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:Hae(G2,a,f,t),allure:Yae(a,f)}}const d5=()=>document.querySelector("#taw .g-cadre"),iB=()=>document.querySelector("#taw .g-bande");function aB(){if(!Ni)return;const e=ce-Ni.t,t=d5(),n=iB();if(e>=gm||!t){z2();return}const{canevas:o,ecran:r,origine:s}=Ni,i=Kae(e),a=Xae(i,r,o),c=Zae(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function z2(){Ni=null,D("taw")?.classList.remove("liaison");const e=d5();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=iB();t&&(t.style.opacity="")}function Ece(e){const t=d5();if(!Ni||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Sce(){const e=Math.max(0,ce-Xx);if(Xx=ce,$e)return;const t=Me==="tourne"&&j2?Wae(ff):1;P1+=(t-P1)*.3,G2+=RR*P1*e}let Zx=!1;function cB(e){const t=Zx&&!e.port;Zx=e.port,!(!t||!Ns())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&lB()}function lB(){bm=Me==="tourne"?qR():0,Er=ce,lf=OR(fB()),Za=UR([...Po.texte].length,KR)}function aC(){return Er===jt?0:Math.max(0,Er+Za.oiseau.duree+uce-ce)}function uB(e){uf=Ns()&&!e.port&&Me!=="repos"&&Me!=="demande"}function ev(){Sce(),cB(Bn()),sB(Bn()),aB(),dd&&Me==="repos"&&ce>=HR&&wm();const e=Bn();if(Me==="demande")Mm!==null&&($e||Ns()||ce-Au>=24)&&kce();else if(Me==="tourne")ud+=(xm-ud)*.3,e.port||(Er===jt&&lB(),Io?.(),Io=null,rB());else if(Me==="calibre"&&Ui){if(e.port&&Ns()){oB();return}const t=Ui.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};ir={x:ir.x+(n.x-ir.x)*.3,y:ir.y+(n.y-ir.y)*.3},ce-vr>fce&&vm===jt&&(Io?.(),Io=null,tv())}else if(Me==="note")ce-ch>=($e?20:YR)&&tv();else if(Me==="depart"){const t=ce-lh,n=D("taw");_o&&t>=Je.voile[0]&&n?.classList.remove("apercu"),t>=Je.titreReel&&n?.classList.remove("entree-titre"),t>=Je.bande&&n?.classList.remove("entree-bande"),t>=Je.pose&&!fd&&(fd=!0,_o?en.finApercu({garderTenue:pd}):en.envol()),t>=Je.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Je.fin&&dB()}}function fB(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Pce(){if(Me!=="calibre"||!Ui||ce<vr)return;const e=Ui.reference(performance.now());e&&kX(e),pd=!0,Io?.(),Io=null,Me="note",ch=ce,ir={x:0,y:0}}function tv(e=0){if(!Oi)return;if(Me="depart",lh=ce+e,_o){en.choisirDepart(Je.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),oo=Ece(cC);return}if($e){Oi.ouvrirVol(pd),en.envol(),fd=!0,dB();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Oi.ouvrirVol(pd),oo=cC()}function cC(){const e=Bn(),t=en.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function dB(){Me="parti",tB(0),z2(),_o=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(ym),Io?.(),Io=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Oi?.fermerAccueil()}function hB(e){if(Me==="parti"||(ce=$e?ce+1:(e-XR)/1e3*60,ev(),Me==="parti"))return;if(uB(Bn()),so&&ce<ny&&(so.scene=eB(Bn())??so.scene),so?.avancerFicelle(ce/60),so&&ce>=ny){const n=so.relaisFicelle();n&&Jie(n)}f5(),nB(Bn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),a5(Me==="repos"&&!dd&&($e||ce>=Math.max(wu,ny))),ym=requestAnimationFrame(hB)}function wm(){if(!(Me!=="repos"||Cae())){if(a5(!1),!$e&&ce<HR){dd=!0,Fp();return}dd=!1,Au=ce,Me="demande",Mm=null,Fp().then(e=>{j2=e,Mm=e,$e&&ev()}),$e&&ev()}}function Tce(){if(!ts)return;ts.measure(),Zx=Bn().port,cancelAnimationFrame(ym),$e=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,XR=performance.now(),ce=0,Me="repos",Au=Cu=Er=vr=Q2=ch=lh=jt,ud=xm=0,bm=0,uf=!1,vm=jt,Mm=null,oo=null,Ui=null,fd=!1,dd=!1,_o=!1,u5=jt,z2(),G2=0,P1=1,Xx=0,ff=null,hd=!1,D("taw")?.classList.remove("apercu"),ir={x:0,y:0},Kx="",D("accueilMot")?.classList.remove("on"),Si.quitter(),mm();const e=$e?null:eB(Bn());so=e?new oce(e):null,a5($e),f5(),ym=requestAnimationFrame(hB)}function Dce(e){Oi=e,Yx=new Dae(E("accueilFond")),ts=mv(E("accueilCanvas"),()=>{Me!=="parti"&&(sB(Bn()),uB(Bn()),cB(Bn()),f5(),nB(Bn()))}),E("home").addEventListener("click",wm),E("home").addEventListener("pointerdown",Pce),Sr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(wm(),!0),{section:"home"})}const Rce=new Set(["parfait"]),Bce=8e3;let ku=null,df=0,wo=null;function pB(){return ku?D(ku.section):null}function mB(){return!!pB()?.querySelector(".g-over.show")}function Fce(){wo?.classList.remove("on")}function $ce(){if(df=0,!ku||mB())return;const e=pB()?.querySelector(".g-cadre");e&&(wo||(wo=document.createElement("button"),wo.type="button",wo.className="link g-passe",wo.textContent="Je passe",wo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Ice()})),wo.parentElement!==e&&e.appendChild(wo),wo.offsetWidth,wo.classList.add("on"))}function Ice(){const e=ku;!e||mB()||e.passer()}function _ce(e){h5(),!Rce.has(e.key)&&(ku=e,df=setTimeout($ce,Bce))}function h5(){df&&clearTimeout(df),df=0,Fce(),wo?.remove(),ku=null}const Am=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function qce(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=Mt.vie[0]+(Mt.vie[1]-Mt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=Mt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(Mt.monte[0]+(Mt.monte[1]-Mt.monte[0])*a),M=Mt.frein,x=Mt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*Mt.flotte*Am(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const Oce=Mt.effrite+Mt.vie[1],Uce={cote:150,haut:140,bas:260};let T1=null;function nv(){T1?.boucle.stop(),T1?.cv.remove(),T1=null}function Nce(){return Gl.map(e=>Vm(e,1))}function Qce(e,t){return Mt.effrite*Am(e+(t-.5)*.25)}function jce(e,t){const n=Am(e/(t*Mt.vert));return{vire:n*n*(3-2*n),installe:Am(e/Mt.installe)}}const Gce=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function zce(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Vce(e){if(nv(),zce())return!1;const t=RS(e,Uce);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=RP(s,r,t.ch,m,{forme:"papier",petite:Mt.petit*o,grande:Mt.grand*o,long:Mt.long},Math.random),y=FP(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=BP(g),x=Nce(),A=g.map((S,T)=>{const I=S.cx/o,B=S.cy/o,_=[0,0,0,0,0,0,0].map(()=>Math.random()),F=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:I,y:B,ox:h,oy:p,h:_},m:S,place:M.places[T]??{x:0,y:0},depart:Qce(Math.hypot(I-h,(B-p)*2)/b,Math.random()),teinte:F,papier:S.pixels.length>=o*o,parti:!1}}),w=$b(s,r,g,M),C=$b(s,r,g,M,S=>Gce(A[S]?.teinte??"#16160F"));if(!w||!C)return!1;let L=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const T=qce(S.p,L-S.depart);if(!T)continue;const I=Mt.vie[0]+(Mt.vie[1]-Mt.vie[0])*S.p.h[2],{vire:B,installe:_}=jce(L-S.depart,I),F=S.m,R=F.x1-F.x0+1,U=F.y1-F.y0+1,O=R/o,W=U/o,G=F.x0/o-S.p.x,Y=F.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*_),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*_),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,S.place.x,S.place.y,R,U,G,Y,O,W)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(C,S.place.x,S.place.y,R,U,G,Y,O,W),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const ee=F.long?2:3,le=F.long?4.5:3,V=O+(ee-O)*B,j=W+(le-W)*B;n.fillRect(-V/2,-j/2,V,j)}else n.globalAlpha=T.alpha*B,n.drawImage(C,S.place.x,S.place.y,R,U,G,Y,O,W)}n.globalAlpha=1},P=ia({step(){L+=1e3/go;for(const S of A)S.parti||L<S.depart||(S.parti=!0,y.retirer(S.m));return L<Oce?!0:(nv(),!1)},draw:k});return BS(t,"zconfettis"),k(),T1={boucle:P,cv:t.cv},P.start(),!0}const Jce=420,lC=280,Wce=50,V2=380,p5=160,Kc=560,gB=180,yB=p5+20+V2,ry=yB+gB,li=p5+20+V2,ov=Jce,Hce=380,sy=170,h0=1900,bB="rgba(22,22,15,0.08)",xB="var(--slow)",vB="var(--bouclier)",Bc=new Map,rv=new Map;let Qo=null,MB=null;function Yce(e,t){for(const n of e)Bc.set(n.key,n);MB=t}function sv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function m5(){D("defiBanner")?.classList.remove("on")}let mi=null,Lu=!1,hf=null,ui=null,g5="0%",Cm="0%",iv=0;function Xce(){Lu&&J2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),hf=e.parentElement,!hf))return;ui=document.createElement("div"),ui.dataset.zspacer="1",ui.style.height=`${o.bottom-n.top}px`,ui.style.width="100%",ui.style.pointerEvents="none",hf.insertBefore(ui,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=bB};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),iv=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";g5=a(s),Cm=a(i),s&&(s.style.height="100%",s.style.background=xB),i&&(i.style.height="100%",i.style.background=vB,i.style.marginLeft="auto"),document.body.append(e,t),mi=e,Lu=!0,en.holdGauges(!0)}function J2(){if(Lu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",g5],["tawWipeFill",Cm]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??hf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ui?.remove()}D("zTimebar")?.remove(),en.holdGauges(!1),mi=null,Lu=!1,hf=null,ui=null}let Ct=null,io=null,I0=null,Nl=null;function Kce(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(W2(),Ct=document.createElement("div"),Ct.id="zHud",Ct.style.left=`${o.left}px`,Ct.style.top=`${o.top}px`,Ct.style.width=`${o.width}px`,Ct.style.height=`${o.height}px`,io=t.cloneNode(!0),io.removeAttribute("id"),io.removeAttribute("aria-live"),io.style.left=`${r.left+r.width/2-o.left}px`,I0=n.cloneNode(!0),I0.removeAttribute("id"),I0.style.left=`${s.left+s.width/2-o.left}px`,Ct.append(io,I0),document.body.appendChild(Ct),document.body.classList.add("zhud"),Nl=e,e.style.visibility="hidden")}let y5=!1,pf=null;function Zce(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function md(){if(!y5||!Ct||!io)return;const e=parseFloat(Ct.style.left)||0,t=parseFloat(Ct.style.top)||0,n=e+(parseFloat(Ct.style.width)||0)/2,o=io.getBoundingClientRect().width,r=yt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Zce():0,a=s+i+o;io.style.left=`${n+a/2-o/2-e}px`,r&&yt.placer(n-a/2+s/2,t)}function ele(){if(b5(),!(!Ct||!io)){if(y5=!0,typeof ResizeObserver=="function"){pf=new ResizeObserver(()=>md()),pf.observe(io);const e=yt.bloc();e&&pf.observe(e)}md()}}function b5(){pf?.disconnect(),pf=null,y5=!1}function tle(){const e=Nl,t=Ct;fle(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${sy}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${sy}ms ease`,t.style.opacity="0"),Nl=null,window.setTimeout(()=>{W2(),e&&(e.style.transition="",e.style.opacity="")},sy)}function W2(){b5(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Nl&&(Nl.style.visibility=""),Nl=null,Ct=null,io=null,I0=null}function x5(){return Qo?Bc.get(Qo)??null:null}function v5(){const e=x5();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function av(e){if(!mi||!Qo||v5())return;const t=x5();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(mi.style.transition="top .30s cubic-bezier(.42,0,.18,1)",mi.offsetWidth):mi.style.transition="none",mi.style.top=`${r.top}px`)}function cv(e){if(!Ct||!Qo||v5())return;const t=x5();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(Ct.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ct.offsetWidth):Ct.style.transition="none",Ct.style.top=`${o.top}px`,md())}function uC(){av(!1),cv(!1)}function fC(e){return e.filter(t=>t==="plein").length}function dC(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function nle(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function ole(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const rle={diamonds(e){if(!io)return;const t=io;if(t.classList.contains("dia")){const n=fC(nle(t));dC(t,e),fC(e)>n&&ole(t),md();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),dC(t,e),t.style.opacity="1",md()},170)},entame(e){yt.entamer(e)},time(e){const t=mi?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&yt.acquire(),wle()}};function sle(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function ile(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function ale(){const e=en.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),en.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Kc}ms ${s}`,`top ${Kc}ms ${s}`,`font-size ${Kc}ms ${s}`,`letter-spacing ${Kc}ms ${s}`,`text-indent ${Kc}ms ${s}`,`font-weight ${Kc}ms ${s}`].join(", "),r.style.left=`${ile(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function cle(){const e=D("tawLives");e&&mo(".heart",e).forEach((t,n)=>{const o=90+n*Wce;t.style.transition=[`transform ${lC}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${lC}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function lle(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=p5+20+V2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function ule(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=iv>0?iv:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${li}ms ease`,f.style.backgroundColor=bB;n.style.transition=`background-color ${li}ms ease, width ${li}ms ${r}`,n.style.backgroundColor=xB,n.style.width=g5,o.style.transition=[`background-color ${li*.6}ms ease`,`width ${li}ms ${r}`,`margin-left ${li}ms ${r}`].join(", "),o.style.backgroundColor=vB,o.style.width=Cm,o.style.marginLeft=`calc(100% - ${Cm})`}function fle(){const e=D("tawLives");if(e)for(const t of mo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function dle(){const e=D("tawLives");if(e)for(const t of mo(".heart",e))t.style.transition=[`transform ${ov}ms cubic-bezier(.42,0,.2,1)`,`opacity ${ov*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function hle(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${V2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function ple(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${li}ms ease`,t.style.opacity="1")}}function Eu(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of mo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Lu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of mo(".zmorph-title"))o.remove()}let lv=null;function wB(e="taw"){gd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),lv=o}function gd(){lv?.remove(),lv=null}let uv=null;function mle(e,t,n){if(M5(),!e||!t||!(t.width>0))return;const o=gle(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),uv=o,n?Vce(o):IP(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Hce}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function gle(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of mo("[id]",t))n.removeAttribute("id");for(const n of mo("button",t))n.remove();return t.className="zover",aO(t),t}function M5(){uv?.remove(),uv=null}function yle(){J2(),W2(),gd(),M5(),Eu(),document.body.classList.remove("zdefi")}let Al=null;const ble="(orientation: landscape) and (max-height: 500px)";function xle(e){const t=Bc.get(e);if(!t)return;if(w5(),Ct){ele();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Al=document.createElement("div"),Al.className="zscore-slot",n.insertAdjacentElement("afterend",Al);const o=Al,r=yt.origine();window.matchMedia(ble).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>yt.toEl(o))}function w5(){b5(),Al?.remove(),Al=null}function vle(e){if(rv.has(e.key))return;const t=D(e.againButtonId);rv.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function AB(e){const t=Bc.get(e),n=rv.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function Mle(e,t=1){const n=Bc.get(e),o=MB;if(!n||!o)return;Qo=n.key,vle(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),C5()},r.style.display="none"),ra("defi"),K.begin(n.key,t),St.ramasser(n.key,t),K.setPresenter(rle),document.body.classList.add("zdefi"),m5();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),_ce(n);const l=D(n.section);l&&!sv()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),xle(n.key),requestAnimationFrame(()=>{av(!0),cv(!0)}),setTimeout(()=>{av(!1),cv(!1)},430)};if(sv()){i();return}yd(!0),setTimeout(()=>yd(!1),ry+480),Xce(),wB(),VH(),sle();const a=ale();cle(),n.key==="parfait"?hle():lle();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Kce(),s&&(s.style.transition=`opacity ${gB}ms ease`,s.style.opacity="0")},yB),setTimeout(gd,ry+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Eu,320)):setTimeout(Eu,120)},ry)}let mf=0;function A5(){mf&&window.clearTimeout(mf),mf=0}function wle(){A5(),mf=window.setTimeout(()=>{mf=0,C5()},rO)}function yd(e){document.body.classList.toggle("zbascule",e)}let km=!1,fv=[];function Ale(){for(const e of fv)clearTimeout(e);fv=[],km=!1}function C5(){if(A5(),!Qo||km)return;const e=Qo,t=Bc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;h5(),t?.stop(),AB(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(St.clore(i&&r===0),K.setPresenter(null),m5(),sv()||!Lu){gd(),hC(e,i,0,r,s),J2(),W2(),Eu();return}km=!0,yd(!0),wB(t?.section),mle(n,o,i),hC(e,i,h0,r,s),Eu(),tle(),fv=[window.setTimeout(()=>{e==="parfait"?ple():ule()},h0-li),window.setTimeout(dle,h0-ov),window.setTimeout(()=>Cle(),h0),window.setTimeout(gd,h0+380)]}function hC(e,t,n,o=0,r=t){const s=Bc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(E("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-UP):0;a>0?window.setTimeout(()=>yt.evaporate(),a):yt.evaporate()}w5(),Qo=null,en.resumeFromInjection(t,n,o,r)}function Cle(){km=!1,yd(!1),J2(),M5(),Eu()}function kle(){Ale(),gH(),nv(),en.arreterSpectateur(),A5(),yd(!1),h5(),yle(),yt.kill(),w5(),Qo&&(AB(Qo),Qo=null),K.end(),St.clore(!1),K.setPresenter(null),m5()}let pC=!1;function Lle(){pC||(pC=!0,Qj(),window.addEventListener("resize",uC),window.addEventListener("scroll",uC,{passive:!0}),Sr(e=>e.key!=="Enter"||!Qo||!v5()?!1:(e.preventDefault(),e.stopPropagation(),C5(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const H2=[_te,Xte,$ne,Wne,$oe,Lie,eie],k5=["home","taw",...H2.map(e=>e.section)],CB={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Ele(){for(const e of k5){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Y2(){Sle();for(const e of H2)e.stop();K.injecting?en.suspend():(en.stop(),yt.kill())}function kB(e){Ele(),e==="home"?E("home").style.display="":E(e).classList.add("show"),document.title=CB[e]??"Déclic"}function D1(){kle(),Y2(),kB("home"),Tce()}let gf=0;function Sle(){gf&&window.clearTimeout(gf),gf=0,Mr("main").classList.remove("cede")}function Ple(){if(gf)return;const e=Mr("main");if(K.injecting||document.body.classList.contains("zbascule"))return D1();e.classList.remove("monte"),e.classList.add("cede");const t=pv(e);if(!(t>1))return D1();gf=window.setTimeout(()=>{D1(),e.classList.add("monte")},t)}function Tle(e){Y2();for(const t of k5)t!=="home"&&D(t)?.classList.remove("show");E("taw").classList.add("show"),en.preparer({garderTenue:e})}function Dle(e){Y2();for(const t of k5)t!=="home"&&D(t)?.classList.remove("show");E("taw").classList.add("show"),en.apercu(e)}function Rle(){en.stop(),E("taw").classList.remove("show")}function Ble(){E("home").style.display="none",document.title=CB.taw??"Déclic"}function Fle(e){const t=H2.find(n=>n.key===e);t&&(Y2(),kB(t.section),t.begin())}function $le(){Dce({ouvrirVol:Tle,ouvrirApercu:Dle,fermerApercu:Rle,fermerAccueil:Ble}),Yce(H2,Fle);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Ple);const e=Mr("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let ds=null,iy=null;function Ile(e){if(!LJ()||nV())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function _le(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function qle(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const LB=30,Ole=3;let mC=LB,gC="",yC=null;function Ule(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Ole)}function Nle(e){if(++mC<LB)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...EJ(),n,t.width,t.height];if(!Ule(yC,o)||SI())return;mC=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=qle(t.height,n,i);r=_le(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(yC=o,r!==gC&&(gC=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function ay(){if(ds){Ile(ds.ctx.canvas);const e=LC(),t=e?performance.now():0;RJ(ds.ctx,ds.width,ds.height),e?.("lavis",performance.now()-t),oV(),Nle(ds.ctx)}gO()}function Qle(){if(iy)return;const e=E("lavisFond");ds=mv(e,(t,n)=>{N.largeur=t,N.hauteur=n,ay()}),N.largeur=ds.width,N.hauteur=ds.height,Cb(),document.addEventListener("visibilitychange",()=>{document.hidden||Cb()}),iy=ia({step:dJ,draw:ay}),iy.start(),ay()}const jle=8,Gle=90;function zle(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=jle&&n<=Gle?n:0}function Vle(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function bC(e=Vle()){document.documentElement.classList.toggle("ampute",zle(e)>0)}let xC=!1;function Jle(){xC||(xC=!0,bC(),window.addEventListener("resize",()=>bC()))}function Wle(){DB(),en.install(),Fte(),Wte(),Rne(),zne(),Roe(),Zse(),Aie(),OL({onLaunch:Mle}),en.features.relics=!0,Lle(),Rie(),Qle(),Jle(),$le(),Lae(wm),D1(),document.documentElement.classList.add("pret"),LD().catch(()=>{})}Wle();dv(()=>import("./essai-it2LB8OE.js"),[],import.meta.url).then(e=>e.installEssai());export{due as A,C5 as B,ze as C,C4 as D,F_ as E,E4 as F,jl as G,vp as H,VJ as I,JJ as J,Hle as K,Tv as L,jc as M,Hb as N,Wi as O,Ec as P,Dv as Q,BT as R,go as S,Yle as T,cue as U,To as V,sue as W,nue as X,Zle as a,eue as b,tue as c,T_ as d,X1 as e,K as f,iue as g,fue as h,rue as i,aue as j,ae as k,qz as l,oue as m,Xle as n,R_ as o,Kle as p,aL as q,lue as r,uue as s,B_ as t,H2 as u,lc as v,u as w,wm as x,D as y,Lz as z};
