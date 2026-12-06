(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const fB="modulepreload",dB=function(e,t){return new URL(e,t).href},x5={},sv=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=dB(f,o),f in x5)return;x5[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":fB,d||(m.as="script"),m.crossOrigin="",m.href=f,l&&m.setAttribute("nonce",l),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},f0=[];function hB(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function pB(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function kr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&pB(i.target)?!1:e(i),priority:n};return f0.push(s),f0.sort((i,a)=>a.priority-i.priority),()=>{const i=f0.indexOf(s);i>=0&&f0.splice(i,1)}}let v5=!1;function mB(){v5||(v5=!0,document.addEventListener("keydown",e=>{for(const t of f0)if(!(t.section!==null&&!hB(t.section))&&t.handler(e)===!0)return},!0))}function ur(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function km(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let Nl=null,T1=null;const pf=new Map;function iv(e){Nl=e,pf.clear(),T1=e===null?null:ur(km(`${e}:depart`))}function M5(){return Nl!==null}function Zi(e){if(Nl===null)return;const t=pf.get(e)??0;pf.set(e,t+1),T1=ur(km(`${Nl}:${e}:${t}`))}function D1(e){if(Nl===null)return Math.random;const t=pf.get(e)??0;return pf.set(e,t+1),ur(km(`${Nl}:${e}:${t}`))}function qe(){return T1?T1():Math.random()}const fC="zephyr:",dC=new Map;function Lu(e){try{return localStorage.getItem(fC+e)}catch{return dC.get(e)??null}}function Eu(e,t){try{localStorage.setItem(fC+e,t)}catch{dC.set(e,t)}}function F0(e){const t=Lu(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function V2(e,t){const n=Math.max(0,Math.floor(t));return n<=F0(e)?!1:(Eu(`best:${e}`,String(n)),!0)}function hC(e){const t=Lu(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function gB(){return hC("reussis")}function yB(e){Eu("reussis",JSON.stringify(e))}function bB(){return Lu("reussis")!==null}function xB(){return hC("bandes")}function vB(e){const t=Lu(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function MB(e,t){Eu(`vus:${e}`,JSON.stringify(t))}function wB(){const e=Lu("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function AB(e){Eu("carnet",JSON.stringify(e))}function CB(){const e=Lu("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function w5(e){Eu("jour",JSON.stringify(e))}function kB(e){Eu("modeTube",e)}const Ql=["pixele","memoire","carte","code","compte","parfait","pansophie"];function pd(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const LB=.2,Nt=3;function pC(e,t){const n=Math.max(0,Nt-Math.max(0,Math.floor(t)));return Math.round(e*n/Nt)}const ea=Nt;function yc(e,t=ea){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function bc(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function Cs(e){return e.length>=ea}function Su(e){return Cs(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let Nu=null;const oy=new Set;function J2(e,t=null){if(de.active)for(const n of oy)n({signal:e,cible:t})}const nl=new Map;function A5(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!Ql.includes(n)||o-t<1||nl.set(n,pd(o-t))}bB()?A5(gB(),0):A5(xB(),1);function C5(){yB(Object.fromEntries(nl))}let W2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return nl.get(e)??0},jour(e){W2=e},get duJour(){return W2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<Nt},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&Nu?.verdict(e),J2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min(Nt,de.erreurs+Math.max(1,Math.floor(n))),Nu?.entame(de.erreurs)),J2(e,t)},ecouter(e){return oy.add(e),()=>oy.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!W2&&de.level>(nl.get(de.game)??0)&&(nl.set(de.game,de.level),C5()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){nl.clear(),C5()},setPresenter(e){Nu=e},showDiamonds(e){de.active&&Nu?.diamonds(e)},showTime(e){if(!de.active)return;Nu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=LB;t!==de.chronoBas&&(de.chronoBas=t,J2(t?"chrono-bas":"chrono-repris"))}},mC=["pixele","carte"],EB=5,ry=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),sy=()=>Array.from({length:EB},ry),os=new Map,ol=new Map,ma={pixele:[],carte:[]};let gs=null,hi={n:0,nuls:0},ia=null;function Kn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function k5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function SB(e){if(!Array.isArray(e))return ry();const t=Kn(e[0]);if(t===0)return ry();const n=Kn(e[2]),o=n>0?k5(e[3]):0;return{joues:t,gagnes:Math.min(t,Kn(e[1])),n,somme:o,meilleur:n>0?Math.min(k5(e[4]),o/n):0}}function PB(){const e=wB(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!Ql.includes(i)||!Array.isArray(a))continue;const c=Kn(a[0]);c!==0&&os.set(i,{ramassees:c,gagnees:Math.min(c,Kn(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!Ql.includes(i)||!Array.isArray(a))continue;const c=sy().map((l,f)=>SB(a[f]));c.some(l=>l.joues>0)&&ol.set(i,c)}const o=e.vol;Array.isArray(o)&&(gs={duree:Kn(o[0]),score:Kn(o[1]),distance:Kn(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Kn(r[0]);hi={n:i,nuls:Math.min(i,Kn(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of mC){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(l=>typeof l=="string");ma[i]=[...new Set(c)].slice(-600)}}PB();function Dc(){AB({reliques:Object.fromEntries([...os].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...ol].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...gs?{vol:[gs.duree,gs.score,gs.distance]}:{},...hi.n>0?{vols:[hi.n,hi.nuls]}:{},reconnus:ma})}const Lt={ramasser(e,t=1){const n=os.get(e)??{ramassees:0,gagnees:0};n.ramassees++,os.set(e,n);let o=null;if(!K.duJour){const r=ol.get(e)??sy();ol.set(e,r),o=r[pd(t)-1]??null,o&&o.joues++}ia={jeu:e,cumul:o},Dc()},clore(e){const t=ia;if(ia=null,!t||!e)return;const n=os.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),Dc()},mesurer(e,t){const n=ia?.jeu===e?ia.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,Dc())},reconnaitre(e,t){ia?.jeu!==e||ma[e].includes(t)||(ma[e]=[...ma[e],t].slice(-600),Dc())},compte(e){return os.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(ol.get(e)??sy()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(os.get(e)?.ramassees??0)>0},noterVol(e){gs={duree:Kn(e.duree),score:Kn(e.score),distance:Kn(e.distance)},hi.n++,gs.score===0&&hi.nuls++,Dc()},get vols(){return{...hi}},get dernierVol(){return gs},get ramassees(){let e=0;for(const t of os.values())e+=t.ramassees;return e},reconnus(e){return ma[e]},oublier(){os.clear(),ol.clear(),gs=null,hi={n:0,nuls:0};for(const e of mC)ma[e]=[];ia=null,Dc()}};function E(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function br(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function uo(e,t=document){return Array.from(t.querySelectorAll(e))}function Wa(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function av(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ae(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function L5(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function TB(e){return km(`zephyr:${e}`)}function E5(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function H2(e){const t=CB();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:E5(t.meilleur),essais:E5(t.essais)}}let ts=null;const ki={get actif(){return ts!==null},armer(e=new Date){ts=L5(e)},quitter(){ts=null},commencer(){if(ts===null)return null;const e=H2(ts);return w5({...e,essais:e.essais+1}),TB(ts)},finir(e){if(ts===null)return!1;const t=H2(ts),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(w5({...t,meilleur:n}),!0)},resultat(e=new Date){return H2(ts??L5(e))}},DB=.5;function RB(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*DB));s=e.slice().sort((c,l)=>(r.get(t(c))??0)-(r.get(t(l))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function BB(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function R1(e,t,n,o=qe){const r=vB(e),s=RB(t,n,M5()?S5(e):r,o);return M5()&&S5(e).push(n(s)),MB(e,BB(r,n(s))),s}const iy=new Map;function S5(e){let t=iy.get(e);return t||iy.set(e,t=[]),t}function FB(){iy.clear()}const $B=520,IB=460;function cv(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||$B,d=e.clientHeight||IB,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),l=()=>i();return c.addEventListener("change",l),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",l)}}}let gC=null;function Sle(e){gC=e}function yC(){return gC}const fo=60,rl=1e3/fo,P5=5,_B=600,T5=.01,qB=1e-6;function OB(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function UB(e){const t=OB(e);let n=0,o=0;for(const l of e){const f=Math.max(1,Math.round(l/t));f>4||(n+=l,o+=f)}const r=o?n/o:t,s=rl/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<T5*i)return rl/i;const a=r/rl,c=Math.round(a);return c>=2&&Math.abs(a-c)<T5*c?rl*c:r}function ta(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=_B;)s-=r.shift();const h=UB(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/rl+qB);g>P5?(g=P5,o=0):o=Math.max(0,o-g*rl);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),l();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function l(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:l,get running(){return t!==0}}}function NB(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const ay=new Set;let D5=!1;function R5(){for(const e of ay)e()}function lv(e){return ay.add(e),QB(),()=>ay.delete(e)}function QB(){D5||(D5=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&R5()}),window.addEventListener("blur",R5))}const Be=7,Bt=4,ge=36,bn=0,Li=3,bC=.7,mf={largeur:655,hauteur:323,min:.85,max:1.5},Ca={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},uv={reaction:12,allure:.8},cy={garde:40},ot={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},B1={attente:300,descente:800,lecture:700},ut={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},xC=58,fv=460,xn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},B5={pas:30,devant:40},F5=.35,jB=1.6,GB=6,zh=70,zB=55,VB=1.4,ch={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},vC=6,En={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},on={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},aa={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ne={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},ly=5,JB=1500,WB=2400,HB=1e3,YB=1300,XB=1.2,KB=.82,ZB=1200,MC=1200,eF=60,tF=60,nF=8,oF=80,wn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},wC=26,F1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],AC={devant:.55,teinte:.87},Xe={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},xt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},CC="500",rF=46,sF=.78,kC="0.022em",H="#16160F",Ye="#FBFBF9",iF="#0F6435",dv="#962F11",aF="#006467",Oi="#9468BF",Ui="#12649A",Pu="#008A8E",Ha="#44A766",Ya="#BB8D0C",Lm=1.9,Zr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},Nr={...Zr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Tu="#AF484D",Ei={large:.9,encre:.25,opacite:.6},Em={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},$5=14.4,cF=240,lF=2700,uy={jusqua:25,ecart:.15,voisins:2},uF=25,gn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},Br={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},$1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},ro={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},pi={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},De={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},Y2={bouffees:3,ecart:6},et={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},zt={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},hv=22,to={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},nt="#9A9A90",pv=360,$0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},fF=1800,dF=2700,Ht={dur:pv,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},tt={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},ht={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},io={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},hF={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},pF={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},$t={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},Tn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Yt={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},It={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},Ln={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},xs={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},se={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},bt={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},LC={a:360,garde:40},Ct={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},Ae={attente:.3,recul:2.5,monde:5,dernierNoir:.15,noirRestant:.02,fermeture:.4,naissances:.3,ricochets:{duree:1.7,hauteurs:[.2,.12,.075,.045,.025,.012],arrivee:.1,longueur:.75,sortie:.45,petite:.45,nait:.3,choc:.24,chocDuree:.12},vague:{fin:1.1,portee:230,creux:9,longueur:34},mue:.8,repit:90,duree:10,piece:.25,lisere:.3,parait:.6},Xa={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ks={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},mF={irregulier:.45,lent:1.6},ze={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},I0={bouchee:.35,pouls:.012,poulsMax:1.2},Vo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},Ne={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ue={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Wr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},Vh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ft={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Wr.reforme*Wr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},$={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,lisere:.22,paroi:{joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:0,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:30.6,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.3,filets:7,morsures:{nombre:3,profondeur:.22,points:16},cristal:[240,248,255],cristalForce:.6,brumeTeinte:[232,238,244]},hn={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},gF=16,sn={evenements:5,pentes:.4,loopings:1,depart:30.6-6,douceur:18,droit:gF,courbe:1.8,relief:{bosse:1,plongee:3.5},glisse:0,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},I1={avant:2,apres:4,mouvement:.05,droite:.5},_1={long:20,decale:3,trace:{long:30,decale:9},ecran:1},ko={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},Ni={pas:.16,fond:.08,brille:.08},ho={de:.2,vient:.3,tenue:1.5,vite:4,disperse:1.6,ecart:.4,souffle:18,courbe:12,pas:.12,fuite:.6,eclat:{r:.95,halo:1.2,force:.1},etoile:{r:.7,force:.7}},Ls={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},q1={fondu:.4,etiquette:{vient:.25,tenue:1.5,part:.6,nuage:{large:1.5,haut:2.6,bas:.4,eteint:.45},roule:{de:.4,duree:.5}}},yF={r:{min:.85,max:1.25,courbe:1.5},a:{min:.72,max:1,courbe:1},scint:{lent:1.5,vite:5,min:.08,max:.22}},Ce={rassemble:{de:5,en:.7,eparpille:3,portee:.6},fin:8.8,trace:{pas:6,inegal:.45,hors:1.6},rond:{etoiles:96,pale:.5},change:{de:.15,en:2.4,fond:.35},tour:{morceaux:20,departs:4,mele:1.2},question:{morceaux:10,cadre:12,mele:3},brille:.25,valider:{morceaux:3,cadre:6,mele:2},cartes:{rentrent:1,marques:.67},carte:{de:1.7,en:1.1},balle:{de:5,eclat:{avant:.05,haut:.03,apres:.8}},verre:{en:2},trait:.4,fond:.5},fa=2,an={avant:2.2,etoilesAvant:4,envol:.6,depart:{verre:1.4,efface:{de:.25,en:1.1},etoiles:{ligne:6,max:480,allume:.2,entre:.4,long:.7,defait:.9,tenue:.35,vol:1.9,r:.6,vif:.55,calme:.4,joints:{etale:1.2,pres:3}},carte:{pose:1.3+fa,etoiles:{pas:5,arrivee:.9+fa,vol:1.2,volMin:.45,vif:.85,r:.9,ciel:80,attend:.4,eparpille:3,portee:.5,rassemble:.7},trait:{de:.95+fa,en:.35},eclat:{de:1.3+fa,haut:1.38+fa,en:2.8+fa,halo:12,rais:14,force:.55}}}},oe={prime:240,parait:1.3+fa,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},depart:{corps:11,ecart:6,garde:5,force:.8},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,bord:.9,bordPris:.95},couleurs:{trait:"#F5F2E8",juste:"#5FC98C",faux:"#E8795A"},eclatFaux:{monte:.12,tient:.12,descend:.4},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Re={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function md(e,t=qe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function nn(e){return md(e.slice())}function bF(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[qe()*e.length|0]}function Jo(e,t){return e+(qe()*(t-e+1)|0)}function ao(e,t){return e+qe()*(t-e)}const xF=Math.PI*2,EC=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],O1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function SC(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function PC(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return SC();const o=O1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function TC(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function vF(e){const t=O1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=O1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=EC(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function Sm(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Pm(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=EC(r,s);return[i[0]/$.boule,i[1]/$.boule,i[2]/$.boule]}function fy(e,t,n,o=0){TC(PC(t,n),e,e),o%60===0&&vF(e)}function MF(e,t,n){const o=new Float64Array(9);return TC(PC(t,-n),e,o),o}function I5(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const X2=(()=>{const e=hn.couture.forme,t=1-e,n=[];for(let o=0;o<hn.points;o++){const r=o/hn.points*xF;n.push(O1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function wF(e){return e<.25?0:e<.55?1:2}function AF(e,t){const n=[[],[],[]],o=X2.length;let r=I5(e,X2[o-1]);for(let s=0;s<o;s++){const i=I5(e,X2[s]);i[2]>0&&r[2]>0&&n[wF(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}function V(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const wl=an,Ka=wl.depart.etoiles,gd=1/60,DC=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function RC(e,t){return{pas:0,s0:e,v0:Math.max(.1,t)}}function CF(e,t){return{s:e.s0+e.v0*Math.max(0,t),v:e.v0}}function mv(e,t){return Math.max(0,Math.ceil((t-wl.avant-e.s0)/(e.v0*gd)-1e-9))}function BC(e){return CF(e,e.pas*gd).s-$.profondeur}function gv(e,t=!1){if(e<0)return{verre:1};const n=e*gd,{verre:o,efface:r}=wl.depart;if(t)return{verre:1-DC((n-r.de)/r.en)};const s=1-n/o;return{verre:s<=0?0:s*s*(3-2*s)}}function yv(e){return Math.round(e.fin*997)+31*e.iVrai}const _5=Ka.allume+Ka.joints.etale;function _0(e,t){const n=V(12,e,21,t);let o=0;for(let r=0;r<$.paroi.lignes.n;r++){if(r===e)continue;const s=V(12,r,21,t);(s<n||s===n&&r<e)&&o++}return Math.max(_5,_5+Ka.entre*(o+(V(12,e,22,t)-.5)*.6))}function kF(e,t,n,o,r=!1){return r?gv(t,!0).verre:e<0?1:1-DC((e*gd-_0(n,o))/Ka.defait)}const FC=Math.max(wl.depart.efface.de+wl.depart.efface.en,wl.depart.verre);function LF(e,t){const n=Math.max(0,Math.min(1,(t-e)*$.longueur/$.loin));return Ka.allume+Ka.joints.etale*(1-n)}function $C(e,t,n,o,r=!1){return r||e<0?"la":n>t?"jamais":e*gd>=LF(n,t)||o<Ka.joints.pres?"parti":"la"}function sl(e,t,n,o){if(o<=0||o>=1)return 0;const r=$.morsures,s=n?60:61,i=1+Math.floor(Fr(e,t,s,0)*r.nombre),a=1/i;let c=0;for(let l=0;l<i;l++){const f=a/2*(.6+.4*Fr(e,t,s,3*l+1)),d=a*(l+.5)+(a/2-f)*(2*Fr(e,t,s,3*l+2)-1),h=(o-d)/f;if(h<=-1||h>=1)continue;const p=r.profondeur*(.45+.55*Fr(e,t,s,3*l+3));c=Math.max(c,p*Math.sqrt(1-h*h))}return c}function EF(e){return e<3?$.morsures.points:e<7?Math.ceil($.morsures.points/2):1}const q5=2;function Fr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const SF=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],IC=(e,t)=>(e%t+t)%t;function PF(e,t,n,o,r){return n===0?[0,-1,sl(e,t,!0,o)]:n===1?[0,1,sl(e+1,t,!0,1-o)]:n===2?[-1,0,sl(e,t,!1,1-o)]:[1,0,sl(e,IC(t+1,r),!1,o)]}function TF(e,t,n,o){const r=t.length,s=[],i=(a,c)=>{const l=a<0?n:a>0?o:t;return!!l&&l[IC(c,r)]===1};for(let a=0;a<r;a++)t[a]===1&&SF.forEach(([c,l,f,d,h,p],m)=>{if(i(h,a+p))return;const g=b=>a+c+(f-c)*b,y=b=>l+(d-l)*b;for(let b=0;b<q5;b++){const M=(b+Fr(e,a,m+30,b))/q5,[x,A,w]=PF(e,a,m,M,r),C=g(M)+x*w,L=y(M)+A*w,k=a+.5-C,P=.5-L,S=Math.hypot(k,P)||1,T=(Fr(e,a,m+40,b)-.5)*1.1,I=Math.cos(T),B=Math.sin(T),_=(k*I-P*B)/S,F=(k*B+P*I)/S,R=.06+.12*Fr(e,a,m+50,b);s.push(C,L,C+_*R,L+F*R);for(const U of[.4,.7]){const O=C+_*R*U,W=L+F*R*U;for(const j of[-.7,.7]){const Y=Math.cos(j),ee=Math.sin(j);s.push(O,W,O+(_*Y-F*ee)*R*.35,W+(_*ee+F*Y)*R*.35)}}}});return s.length?{cristaux:Float32Array.from(s)}:null}const _C=Math.PI/2,DF=Math.PI/4,qC=e=>sn.douceur*Math.abs(e)/_C;function OC(e){return e.k==="g"?qC(e.a):e.k==="l"?_1.long:e.a>0?ko.bosseLong:ko.plongeLong}function UC(e){return(e.a>0?ko.bosse+ko.fond:-8)*Math.PI/180}const lh=12;function RF(e){const t=[];let n=e.depart??0;for(let o=0;o<e.v.length;o++){n+=e.d[o];const r=OC(e.v[o]);t.push([n,n+r]),n+=r}return t}function NC(e,t=!1){const n=[];!t&&e.depart&&n.push({len:e.depart,dth:0,dps:0});for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*oe.droit/sn.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=qC(s.a);n.push({len:i,dth:s.a/i,dps:0})}else if(s.k==="l"){const i=t?_1.trace:_1;n.push({len:i.long,dth:0,dps:0,dto:2*Math.PI/i.long,dla:Math.sign(s.a)*i.decale/2})}else{const i=oe.relief,a=(t?i.long:OC(s))/lh,c=t?Math.sign(s.a)*i.angle*Math.PI/180:UC(s);for(let l=0;l<lh;l++){const f=c*(Math.sin(Math.PI*(l+1)/lh)-Math.sin(Math.PI*l/lh));n.push({len:a,dth:0,dps:f/a})}}}return n}function BF(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0,l=0;for(const{len:f,dth:d,dps:h,dto:p=0,dla:m=0}of NC(e,o)){const g=Math.max(1,Math.ceil(f/t)),y=f/g;let b=0;for(let M=0;M<g;M++){a+=d*y/2,c+=h*y/2,l+=p*y/2;const x=Math.cos(c+l)*y,A=m*(Math.cos(b)-Math.cos(b+p*y));b+=p*y,r+=Math.sin(a)*x+Math.cos(a)*A,s-=Math.cos(a)*x-Math.sin(a)*A,i+=Math.sin(c+l)*y,a+=d*y/2,c+=h*y/2,l+=p*y/2,n(r,s,i,a,c+l)}}}function bv(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return BF(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function QC(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<-1e-9&&t(s,i,o)*t(s,i,r)<-1e-9;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const FF=()=>[_C];function jC(e){const t=FF();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}const $F=e=>({k:"l",a:e()<.5?-1:1});function GC(e){const t={k:"p",a:e()<ko.bosses?1:-1};return t.a=UC(t),t}const zC=e=>e()<sn.pentes?GC(e):jC(e);function IF(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function O5(e,t,n){const o=t?.evenements??sn.evenements,r=Math.min(sn.loopings,o-1),s=o-r,i=c=>t&&c>0?t.droit:sn.droit;let a={v:[],d:[]};for(let c=0;c<100;c++){a={v:[],d:[]};for(let f=0;f<s;f++)a.v.push(zC(e));s>=2&&!a.v.some(f=>f.k==="p")&&(a.v[Math.floor(e()*a.v.length)]=GC(e)),s>=2&&!a.v.some(f=>f.k==="g")&&(a.v[Math.floor(e()*a.v.length)]=jC(e));const l=n?.v[0]?1:0;for(let f=0;f<r;f++)a.v.splice(l+Math.floor(e()*(a.v.length+1-l)),0,$F(e));for(let f=0;f<=o;f++)a.d.push(i(f)*(.6+.8*e()));if(n?.v[0]&&(a.v[0]={...n.v[0]},a.d[0]=n.d[0]),a.depart=sn.depart,!QC(bv(a,.5,!0)))return a}return IF(a),a}const dy=e=>e.k==="g"?`g${Math.round(e.a/DF)}`:e.k==="l"?"o":e.a>0?"m":"d";function U5(e){return e.v.map(dy).join(",")}const Rc=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),Jh=(e,t)=>e[Math.floor(t()*e.length)];function uh(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function K2(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const N5=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee","looping"];function _F(e,t,n){switch(e){case"miroir":{const o=Rc(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>dy(t.v[s])!==dy(t.v[s+1]));if(!o.length)return null;const r=Jh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(uh(t,Math.floor(n()*t.v.length)),t);case"plus":return K2(t,Math.floor(n()*(t.v.length+1)),zC(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":return Rc(t,"g"),null;case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=Rc(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=Rc(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())uh(t,r);return t}case"deplacee":{const o=Rc(t,"p");if(!o.length||t.v.length<2)return null;const r=Jh(o,n),s=t.v[r];uh(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return K2(t,i,s),t}case"looping":{const o=Rc(t,"l");if(!o.length||t.v.length<2)return null;const r=Jh(o,n),s=t.v[r];uh(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return K2(t,i,s),t}}}const qF=e=>({v:e.v.map(t=>({...t})),d:e.d.slice(),...e.depart===void 0?{}:{depart:e.depart}});function OF(e,t){const n=new Set([U5(e)]),o=[],r=md([...N5],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:Jh(N5,t),a=_F(i,qF(e),t);if(!a)continue;const c=U5(a);n.has(c)||QC(bv(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const fh=.05;function UF(e){const t=NC(e),n=t.reduce((h,p)=>h+p.len,0),o=Math.floor(n/fh)+2,r=new Float64Array(o),s=new Float64Array(o),i=new Float64Array(o);let a=0,c=0,l=0,f=0,d=0;for(const{len:h,dth:p,dps:m,dto:g=0}of t){for(;a<o&&a*fh<=c+h;a++){const y=Math.max(0,a*fh-c);r[a]=l+p*y,s[a]=f+m*y,i[a]=d+g*y}c+=h,l+=p*h,f+=m*h,d+=g*h}for(;a<o;a++)r[a]=l,s[a]=f,i[a]=d;return{caps:r,pentes:s,tours:i,ds:fh,longueur:n}}function xv(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function hy(e,t){return xv(e.caps,e.ds,t)}function U1(e,t){return xv(e.pentes,e.ds,t)}function Q5(e,t){return xv(e.tours,e.ds,t)}const VC=Math.PI/180,Z2=.05;function NF(e,t){return U1(e,t)-ko.fond*VC}function QF(e,t){const n=$.vitesse,o=ko.allureFond*n,r=ko.gravite*Math.sin(ko.fond*VC)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ko.plancher*n,a=ko.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function jF(e,t,n){const o=t-$.profondeur,r=Math.max(2,Math.ceil(o/Z2)+2),s=new Float64Array(r);let i=0,a=$.vitesse,c=0,l=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+QF(a,NF(e,f+$.profondeur-$.entree))*n);for(;c+1<r&&(c+1)*Z2<=f;)s[++c]=d;i<o&&l++,i=f,a=d}return{v:s,ds:Z2,pas:l}}function Za(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,N1=Math.PI*2,vs=(e,t)=>(e%t+t)%t,Tm=(e,t,n)=>Math.max(t,Math.min(n,e)),GF=.02,zF=.05;function VF(e,t){const n=t-an.avant;for(let o=$.entree;o<n;o+=GF)if(o+Za(e,o-$.profondeur)*an.etoilesAvant>=n)return o-zF;return n}function JF(e=$.vitesse){const t=e/$.longueur;return $.rotation*$.cases/t*$.marge}function j5(e,t=!1,n=0,o=null){const r=o?O5(e,sn.retenir,o):O5(e),s=OF(r,e).map(p=>p.chemin),i=md([r,...s],e),a=UF(r),c=$.entree+a.longueur,l=jF(a,c,q);let f=$.sansTrou;for(let p=Math.round(n/q);p>0;p--)f+=Za(l,f-$.sansTrou)*q;const d=VF(l,c),h={avance:0,vitesse:$.vitesse,tour:0,vitesseTour:0,roulis:0,balle:SC(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:l,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,eclat:-1,jointsAvant:1/0,sansTrou:f,mouvements:RF(r).map(([p,m])=>[$.entree+p-I1.avant,$.entree+m+I1.apres]),finDesTrous:d,elan:null,attend:!1,retenue:1,sansTrous:!1};return h.sure=h.sureCible=Math.floor(JC(h)),yd(h),h}function Qr(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function Bc(e,t,n){const o=Qr(e,t);return!!o&&o.trous[vs(Math.floor(n),$.cases)]===1}function JC(e){return vs(-Math.PI/2+e.roulis-e.tour,N1)/(N1/$.cases)}function WC(e){return(e.avance+$.profondeur)/$.longueur}function HC(e){return e.avance+$.profondeur-$.entree}function WF(e,t){const n=$.densite,o=KF(n),r=XF(n),s=t$(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<$.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<$.parts.epars+$.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=G5(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),l=e.alea()*2-1,f=Math.max($.ecart,Math.round(Math.abs(l)*c));a({type:"calme",n:o,cible:G5(e,l)*f});const d=YF(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const HF=.7;function YF(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function XF(e){return(.08+.22*e)*$.epars}function KF(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function ZF(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||e$(n))return;const o=$.cases,r=Math.floor(o/2),s=1+$.ecart,i=Math.round(e.sure),a=vs(i-t+r,o)-r,c=vs(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const l=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+l*(s-Math.abs(a))}function G5(e,t){const n=e.ouvertes[0],o=$.cases,r=Math.floor(o/2),s=n?vs(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function e$(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function t$(e){return Tm(Math.round(1.6-1.2*(e-.5)),0,3)}function n$(e,t){const n=$.cases,o=new Uint8Array(n),r=t*$.longueur;if(e.sansTrous||r<Math.max($.entree,e.sansTrou)||r>e.fin-sn.finSansTrou||r+$.longueur>e.finDesTrous)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=Za(e.allure,r-$.profondeur),i=JF(s);e.motifs.length||WF(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<$.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const l=e.ouvertes[0];l&&e.heure-l.depuis>=$.immobile-$.prevenance&&ZF(e,l.c);const f=a.motif.type==="epars"?i*HF:i;e.sure+=Tm(e.sureCible-e.sure,-f,f);const d=r+$.longueur/2,h=e.mouvements.some(([A,w])=>d>=A&&d<=w);if(a.motif.type==="epars")for(let A=0;A<n;A++)e.alea()<a.motif.p&&(o[A]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const p=h?I1.mouvement:I1.droite;for(let A=0;A<n;A++)o[A]&&e.alea()>=p&&(o[A]=0);const m=Math.round(e.sure),g=Math.floor(n/2),y=vs(m-c+g,n)-g,b=a.motif.type==="calme"?1:a.motif.demi,M=Math.min(0,y)-b,x=Math.max(0,y)+b;if(!h)for(const A of e.ouvertes)e.heure-A.depuis>=$.immobile&&(o[A.c]=1);for(let A=M;A<=x;A++)o[vs(c+A,n)]=0;e.ouvertes=e.ouvertes.filter(A=>o[A.c]!==1);for(let A=M;A<=x;A++){const w=vs(c+A,n);e.ouvertes.some(C=>C.c===w)||e.ouvertes.push({c:w,depuis:e.heure})}return e.heure+=$.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:m,givre:null}}function YC(e,t){const n=Qr(e,t);n&&(n.givre=TF(t,n.trous,Qr(e,t-1)?.trous??null,Qr(e,t+1)?.trous??null))}function yd(e){const t=$.longueur;for(;e.suivante*t<e.avance+$.loin+t;)e.rangees.push(n$(e,e.suivante)),e.suivante++,YC(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+$.proche;)e.rangees.shift(),e.base++}function o$(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Dm(t,e.avance)}function vv(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Dm(e,t){t>e.avance&&(e.avance=t,yd(e))}function r$(e,t=$.roulis){return Math.max(-.5,Math.min($.roulisMax,e*t))}const $r=1-$.boule,s$=Math.round(Wr.duree/q),i$=e=>{const t=Tm(e,0,1);return t*t*(3-2*t)};function a$(e,t){const n=-Math.PI/2+t*q;e.elan={x:$r*Math.cos(n),y:$r*Math.sin(n),vx:t*$r*Math.sin(n),vy:-t*$r*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function py(e){const t=Wr,n=i$((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-$r-e.y)*n}}function c$(e,t){const n=Wr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<$r)return;const r=e.x/o,s=e.y/o;e.x=r*$r,e.y=s*$r;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const l=Math.hypot(a,c),f=l>0?Math.max(0,l-n.frottement*t-n.amorti*l*t)/l:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const l$=.03;function u$(e,t){const n=py(t),o=Math.max(1,Math.round(q/Wr.pas));for(let i=0;i<o;i++)c$(t,q/o);t.pas++;const r=py(t),s=Math.hypot(r.x,r.y);if(e.roulis=vs(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,N1)-Math.PI,s>$r-l$){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=Pm(e.vitesse,-i,e.roulis)}t.pas>=s$&&(e.elan=null,e.roulis=0)}function f$(e){if(!e.elan)return $r;const t=py(e.elan);return Math.hypot(t.x,t.y)}function Mv(e){return e.elan?e.elan.w:Pm(e.vitesse,e.vitesseTour,e.roulis)}function d$(e,t){t.pas++,e.avance=Math.max(e.avance,BC(t)),yd(e),e.vitesse=t.v0;const n=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*n,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*n,e.peur-=e.peur*n,e.eclair>0&&e.eclair--,fy(e.balle,Pm(t.v0,e.vitesseTour,e.roulis),q,e.age),e.sortie=Math.max(-1,t.pas-1-mv(t,e.fin)),e.eclat<0?XC(e):e.eclat++}function XC(e){e.eclat=0,e.jointsAvant=Math.ceil((e.avance+$.loin)/$.longueur)}function h$(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-an.avant-$.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=Za(e.allure,n)*q;vv(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.eclat=-1,e.jointsAvant=1/0,e.age=Math.max(e.age,Math.round(n/$.vitesse/q)),Dm(e,n),e.vitesse=Za(e.allure,e.avance)}function p$(e){if(e.sortie>=0)return;const t=Math.max(e.fin-an.avant,e.avance+$.profondeur);e.arret??=RC(t,Za(e.allure,t-$.profondeur)),e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,BC(e.arret)),yd(e),e.eclat<0&&(e.jointsAvant=-1/0),e.eclat=Math.max(e.eclat,Math.round(an.etoilesAvant/q))}const z5=Math.ceil($.grace*$.vitesse*ko.plafond*q/$.longueur)+2;function m$(e,t){for(let n=t-1;n<=t+z5;n++)Qr(e,n)?.trous.fill(0);for(let n=t-2;n<=t+z5+1;n++)YC(e,n)}function V5(e,t){const n=Tm(t,-1,1);if(e.age++,e.arret){d$(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?Ls.arret:Ls.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=Za(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,yd(e),e.eclat>=0?e.eclat++:!e.elan&&e.avance+$.profondeur+e.vitesse*an.etoilesAvant>=e.fin-an.avant&&XC(e),!e.elan&&(e.eclat>=0&&e.eclat*q>=an.envol||e.avance+$.profondeur>=e.fin-an.avant)){e.arret=RC(e.avance+$.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*$.rotation*N1,i=1-Math.exp(-q/$.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(fy(e.balle,r.w,q,e.age),u$(e,r)):(e.roulis+=(r$(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),fy(e.balle,Pm(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=WC(e),c=Math.floor(a),l=a-c,f=JC(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=$.peur;y++)if(Bc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=$.chute&&(m$(e,c),e.chute=-1,e.grace=$.grace);return}if(e.grace>0||!Bc(e,c,d))return;const m=$.tolerance;h<m&&!Bc(e,c,d-1)||h>1-m&&!Bc(e,c,d+1)||l<m&&!Bc(e,c-1,d)||l>1-m&&!Bc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=$.eclair,e.grace=$.graceImmortel):e.chute=0)}function wv(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Q1(Ne.fils.bleue),rouge:Q1(Ne.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Q1(e){return Math.round(e*se.montee/q)}const j1=Q1(1)-1;function KC(e){return Math.min(j1,Q1(e))}function g$(e){const t=Ne.eclats,n=[];for(let o=0;o<t.n;o++)n.push(KC(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function y$(e,t,n,o,r){const s=Ne.bandeau,i=[],a=c=>{i.push({c,t:KC(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function ZC(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const b$=["tn","dl","sv"];function Av(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function G1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-LC.garde*fo}function Cv(e){return Av(e)||G1(e)}function x$(e,t){const n=b$.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function v$(e,t=!1){const[n,o]=t?[ch.premierMin,ch.premierMax]:[ch.ecartMin,ch.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function bd(e,t,n=qe){Zi("evenement");const o=x$(t,n),r=v$(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const xd="(hover: none) and (pointer: coarse)";let eg=null;function Du(){return eg===null&&(eg=typeof matchMedia=="function"&&matchMedia(xd).matches),eg}function my(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(mf.max,Math.max(mf.min,n)):1}function ek(e){return Du()?bC*my(e,mf.largeur):1}function M$(e,t){return Du()?bC*my(e,mf.largeur)*my(t,mf.hauteur):1}function w$(){return Du()?YB:HB}function A$(e){return Du()?1+2*e/Li:1}const Eo=3,kv=4,u=tk();function tk(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:Eo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:ZB,motesRejetees:[],ondes:[],braise:null,braiseTimer:JB,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:LC.a*fo,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:wv(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return bd(e,null),e}function Rm(){u.birdX=u.width/3,u.birdY=u.height*.5}function C$(){const{width:e,height:t}=u;Object.assign(u,tk()),u.width=e,u.height=t,Rm(),u.currentSpeed=u.targetSpeed=2.4*ek(e)}function J(e,t,n){return e<t?t:e>n?n:e}function z1(e,t,n,o,r,s,i){const a=J(e,o,o+s),c=J(t,r,r+i),l=e-a,f=t-c;return l*l+f*f<n*n}function gy(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),l=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||l<0||f<0,h=c>0||l>0||f>0;return!(d&&h)}function Lv(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function Ev(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function nk(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function Fa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const l=a*o+c*r,f=a*r+c*o;return[s-l,i-f,s+l,i+f]}function Os(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,bn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-bn]}),s}function vd(e,t){return Os(e,t).map(n=>n.rect)}function ok(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const rk={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function gf(){return u.flightFrames/fo}function sk(e){return u.flightFrames>=rk[e]*fo}const V1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},Ple=Math.max(...Object.values(rk),...V1.paliers.map(e=>e.a+V1.montee))*fo;function k$(e){let t=1;for(const n of V1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/V1.montee);t+=(n.vitesse-t)*o}return t}const jo=e=>e*Math.PI/180,yy=[[jo(-60),0,jo(60)],[0,jo(120),jo(240)],[jo(90),jo(180),jo(270)],[0,jo(75),jo(165)],[0,jo(100),jo(195)]],L$=Math.PI*(3-Math.sqrt(5)),E$=7,J5=4;function J1(e){const t=u.fuseTurn++,n=yy[t%yy.length],o=t%E$*L$,r=sk(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%J5===J5-1}}function by(e){return e.dirs??yy[0]}function S$(e,t){const n=t-e;return Math.abs(n)<$0.seuil?t:e+n*(n<0?$0.entree:$0.sortie)}function W5(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const P$=1.4;function T$(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-P$*Math.max(-1,Math.min(1,n)),ouv:Math.min(W5(e%197),W5(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function D$(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Bm=.4;function H5(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function R$(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(ly-2));return pi.premier+(pi.plafond-pi.premier)*t}function Y5(e,t,n){const o=R$(n),r=o>=e?pi.montee:pi.retour;return(e+(o-e)*(r<=0?1:H5(t/r)))*(1-H5((t-pi.tenue)/pi.effacement))}function B$(){return u.mult!==u.traineeMult?(u.traineeDe=Y5(u.traineeDe,u.traineeAge,u.traineeMult),u.traineeMult=u.mult,u.traineeAge=0):u.traineeAge++,Y5(u.traineeDe,u.traineeAge,u.traineeMult)}const ik=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),F$=ik(nt),$$=ik(Oi);function I$(e){return e<=0?nt:`rgb(${Sv(e).join(",")})`}function Sv(e){const t=Math.max(0,Math.min(1,e));return F$.map((n,o)=>Math.round(n+(($$[o]??n)-n)*t))}function ak(e,t){return`rgba(${Sv(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function ck(e,t){return e*(1+(pi.encre/Bm-1)*Math.max(0,Math.min(1,t)))}function _$(e=0){return[-11,.75*e]}const q$={haut:[-3,-10],bas:[-3,10]};function Fm(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function O$(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let l=1;l<=14;l++){const f=l/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Md(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const l of[-1,1]){const f=2+.8*i,d=l*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function U$(e){e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const lk=800,N$=1.3,Q$=8,j$=46,uk=54,fk=36;function X5(e){const t=J(e,0,1);return t*t*(3-2*t)}function tg(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function Z(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function G$(){if(!u.bouOn||u.tnPhase!=="none")return 1;const e=ne.dur-u.bouT-ne.ondeImplo,t=X5(e/ne.vitIn),n=X5((u.bouT-(ne.endWin-ne.vitOut))/ne.vitOut);return 1+(ne.vit-1)*t*n}function Pv(e,t){u.bouChocs.push({an:e,t:0,f:J(t,0,1)}),u.bouChocs.length>Q$&&u.bouChocs.shift()}function z$(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=tg(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const l=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=tg(e,i+l),h=tg(e,i-l);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function q0(e,t,n,o,r,s,i){u.bouParts.length>=lk||u.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function yf(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let l=0;l<i;l++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);q0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let l=0;l<a;l++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;q0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let l=0;l<c;l++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;q0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function K5(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;q0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function V$(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ne.r*(1+Math.random()*.15);q0("braise",u.birdX+Math.cos(n)*o,u.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function dk(){return ne.dur-u.bouT}function hk(){const e=dk(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return J(.5+.5*t,0,1)}function Tv(){const e=dk(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ne.penteMin+(ne.penteMax-ne.penteMin)*J(.5+.5*t,0,1)}function J$(){if(u.bouOnde>=0&&u.bouOnde<ne.ondeImplo)return;const e=hk(),t=J((u.bouVit-1)/(ne.vit-1),0,1),n=ne.pluie*N$*u.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,u.currentSpeed*u.slowMul),s=Tv(),{width:i,height:a}=u;for(let c=0;c<o;c++){if(u.bouParts.length>=lk)return;const l=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=l*f;u.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-l,vy:l*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function W$(){const e=u.currentSpeed*u.slowMul,t=Tv();for(const n of u.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>u.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}u.bouParts=u.bouParts.filter(n=>n.life>0)}function Dv(e,t,n){for(let o=0;o<n;o++){if(u.bouTroph.filter(r=>!r.lache).length>=ne.trophMax)return;u.bouTroph.push({x:e,y:t,a:Math.atan2(t-u.birdY,e-u.birdX)+(Math.random()-.5)*.8,r:ne.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:uk})}}function H$(){return u.bouTroph.filter(e=>!e.lache)}function Rv(e){for(const t of u.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-u.birdY,t.x-u.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=uk}}function Y$(){const e=u.currentSpeed*u.slowMul;for(const t of u.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=u.birdX+Math.cos(t.a)*t.r,o=u.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}u.bouTroph=u.bouTroph.filter(t=>!t.lache||t.life>0)}function X$(){const e=G$();u.bouVit+=(e-u.bouVit)*.15,Math.abs(e-u.bouVit)<.002&&(u.bouVit=e),u.bouOn&&(V$(),J$()),W$(),Y$();for(const n of u.bouChocs)n.t++;u.bouChocs=u.bouChocs.filter(n=>n.t<j$);const t=u.bouOn?1:0;u.bouFond+=(t-u.bouFond)*(u.bouOn?.08:.05),u.bouFond<.002&&(u.bouFond=0),u.bouOnde>=0&&++u.bouOnde>ne.ondeImplo+ne.ondeExplo&&(u.bouOnde=-1),u.bouPop>=0&&++u.bouPop>fk&&(u.bouPop=-1)}function K$(){u.bouParts=[],u.bouTroph=[],u.bouChocs=[],u.bouVit=1,u.bouFond=0,u.bouOnde=-1,u.bouPop=-1}const Z$=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],jl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function Si(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Bv=e=>Math.max(0,Math.min(1,e)),W1=(e,t)=>(e%t+t)%t,H1=[228,233,246],eI=[174,185,224],tI=[185,166,204],Es=375,nI=[.05,.15],xy={retard:30,duree:300},ec={alea:ur(It.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function oI(e){return Si((e-.3)/.6)}function wd(){return ec.presence*It.charge}function rI(e,t){return e<0?0:e<t.monte?Si((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function Wh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*rI(e.age-o.d,o));return n}function $m(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function Z5(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),$m(e)}function sI(e,t){const n=Es*.27,o=Es*(t?.82:.68),r=[],s=(i,a,c,l,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),l===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),l<2&&p<o-25&&e()<(l?.035:.075)){const x=e()<.5?-1:1,A=(l?25:45)+e()*(l?40:110);s(h,p,m+x*(.45+e()*.6),l+1,A,d*.5)}}r.push({pts:y,niveau:l,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function iI(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:Es*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=sI(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*It.eclats);let a=0;for(let c=0;c<i;c++){let l=c===0?1:.4+e()*.5;r||(l*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:l,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return $m(s)}function aI(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:Es*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return $m(o)}function cI(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*It.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return $m({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:Es*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function lI(e,t,n,o=!1){const r=ec;r.presence=oI(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<xy.retard+xy.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=Z(),c=i(),l=i(),f=i();if(!o&&c<It.lointains/3600*s){const d=aI(i,t,n);r.eclairs.push(a?Z5(d):d)}if(!o&&r.calme>It.ecart&&l<It.eclairs/3600*s*s*1.6){const d=iI(i,t,f<It.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(Z5(d));else{r.eclairs.push(d);const h=Math.round(It.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(cI(i,d,t))}}}function uI(){let e=0;for(const t of ec.traits){const n=(t-xy.retard)/60;n>0&&(e+=.6*Si(n/.8)*(1-Si((n-1.5)/3.5)))}return It.pluie*(.8*ec.presence+Math.min(1,e))}function fI(){return ec.eclairs.length>0}function dI(e,t){const n=[];if(e<=0)return n;for(const o of ec.eclairs){const r=Wh(o)*It.force*e;if(r<.002)continue;const s=o.x+o.dx*t*Si(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function hI(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Fv=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function pI(e){return 1-Fv.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const il=3;function mI(e,t,n){const o=ur(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(Es/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,l)=>{const f=c/s,d=l/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Bv(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=W1(h,r),x=W1(h+1,r),A=a[p*r+M]+(a[p*r+x]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+x]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function ng(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([mI(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let l=0;for(const[f,d]of r)l+=f(a,c)*d;return Bv((l/i-.5)*2.4+.5)}}function gI(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=Es*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=Si(a)*Math.min(1,.45+.75*r),l=1-Si((i-o)/120),f=Si(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*l);return{d:c,l:Math.min(1,f)}}function yI(e){return{corps:ng(e.graine,e.periode,260,5),detail:ng(e.graine+7,e.periode,70,4),bord:ng(e.graine+13,e.periode,340,3)}}let dh=null,e4=!1;function bI(){if(dh||e4)return dh;const e=[];for(const t of Fv){const n=Math.ceil(Es*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/il),r=Math.ceil(n/il),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return e4=!0,null;const c=i[1].createImageData(o,r),l=a[1].createImageData(o,r),f=yI(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=gI(t,f,h*il,d*il),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),l.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(l,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return dh=e,dh}let Fc=null;function pk(e,t){if(Fc&&Fc.W===e&&Fc.H===t)return Fc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/il),a.height=Math.ceil(t/il);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(Fc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},Fc)}function mk(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function gk(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),l=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=l||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,l,f-c,d-l,c/i,l/a,(f-c)/i,(d-l)/a),e.restore())}let t4=[];function xI(e,t,n){const o=jl(n),r=t4[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),bk(i,t.width,t.height,n),t4[e]={cle:o,toile:s},s):null}let n4=null,Qu=null,hh=0;const vI=.5/255;function vy(e,t,n,o,r,s){if(!o.length)return;const i=pk(t,n);if(i){if(n4!==o){n4=o,Qu=null,hh=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:l,x:f,y:d}of o){const h=c.sorte==="loin",p=l*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?tI:eI;hh=Math.min(1,hh+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);Qu=mk(Qu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let x=0;x<=6;x++)M.addColorStop(x/6,jl(m,p*Math.pow(1-x/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}Qu&&hh*s>=vI&&gk(e,i.c,t,n,Qu,s)}}function MI(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),yk(e,t,n,o,r,s,i,a)}function yk(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-W1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function bk(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=jl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function wI(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=bI(),l=pk(t,n);if(!c||!l)return;const f=n/Es,d=-(1-ec.presence)*n*.4;let h=null;const p=l.ax;for(const{e:y,lum:b,x:M,y:x}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,l.a.width,l.a.height),p.setTransform(l.a.width/t,0,0,l.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=x+d*.6,C=y.r*f;h=mk(h,{x0:M-C,y0:w-C,x1:M+C,y1:w+C});const L=p.createRadialGradient(M,w,0,M,w,C);for(let k=0;k<=6;k++)L.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=L,p.fillRect(M-C,w-C,2*C,2*C)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=l.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,l.d.width,l.d.height)),Fv.forEach((y,b)=>{const M=c[b],x=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=xI(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let L=-W1(A,x);L<t;L+=x)e.drawImage(w,L,d,x,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,yk(g,t,n,M.sombre,x,M.haut*f,A,d),g.globalAlpha=1),MI(l.bx,t,n,M.clair,x,M.haut*f,A,d);const C=l.bx;C.globalCompositeOperation="source-in",C.drawImage(l.a,0,0),bk(C,l.b.width,l.b.height,H1),g.globalCompositeOperation="screen",g.drawImage(l.b,0,0),g.globalCompositeOperation="source-over"}),h&&gk(e,l.d,t,n,h)}function AI(e){const t=Wh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*Wh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*Wh(e,n=>!!n.premier)+3*t),avance:e.age<0?Bv((e.age+5)/5):1}}const xk=[[9,.05],[4,.13],[1.5,.9]];function vk(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of xk)for(const l of n){const f=o(l);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,jl(r,0)),d.addColorStop(1,jl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*l.epais*s);const h=l.pts,p=l.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,x]=h[b];if(x>i)break;y?e.lineTo(M,x):(e.moveTo(M,x),y=!0)}e.stroke()}}}let o4=new WeakMap;function r4(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,l=0;for(const p of t){l=Math.max(l,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=xk[0][0]*l*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),vk(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function Mk(e,t,n,o,r,s,i){const a=Math.min(1,It.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,l=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=AI(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?Z$(H1,r,.25):H1;if(e.save(),e.translate(f.x-(s-f.defile0)*nI[o],0),e.scale(n,n),d.avance<1||!(l>0)){const b=m.y0+(m.y1-m.y0)*d.avance;vk(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=l*n,M=`${jl(y)}|${b}|${g}`;let x=o4.get(f);(!x||x.cle!==M)&&(x={cle:M,tronc:r4(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:r4(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},o4.set(f,x));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,C]of[[x.branches,p],[x.tronc,h]])!w||C<.01||(e.globalAlpha=C,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const Y1={actif:!1};function wk(){return Y1.actif&&u.lives<=1}const ju=.17,og=.43,Js=.83,O0=e=>Math.max(0,Math.min(1,e)),At=e=>{const t=O0(e);return t*t*(3-2*t)},s4=e=>{const t=O0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function Ak(e){const t=At(e/ju),n=O0((e-ju)/(Js-ju)),o=.8*At((e-ju)/(og-ju))+.2*At((e-Js)/((1-Js)*.7)),r=1-At((e-Js)/((1-Js)*.6)),s=O0((e-og)/(Js-og)),i=O0((e-Js)/(1-Js)),c=-.3*t*(1-s4(n*3))+3*Math.PI*s4(n),l=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*l)*f,sy:(1-.24*l)*f}}function $v(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],l=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(l[0],l[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function Ck(e,t,n,o,r,s){if(r<=0||r>=1||Z())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*At(r);e.save(),e.strokeStyle=nt,e.lineCap="round",e.lineWidth=.8;for(let l=0;l<3;l++){const f=o+l*2*Math.PI/3,d=(.25+.5*i)*(1-.18*l),h=c+l*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const G=Br,Wo=26,tn=Wo,ys=G.detache+G.elan,al=G.hisse+G.coups*G.coup,Qi=al+G.pose,kk=Qi+G.formation,xr=kk+G.tient,Lk=xr+G.retrait,Al=Lk,ga=Al+G.fane,mi={mue:Qi,mueFin:kk,lache:xr,retraitFin:Lk,vol:xr+G.reprise,feuille:ga,fin:ga+G.feuille},CI=(()=>{const e=Array.from({length:G.coups},(o,r)=>r===0?.55:r===G.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),ye=(e,t)=>e[t];function kI(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}function Ek(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*G.vaEtVient*n;return{dx:G.balance*Math.sin(r)*o,dy:G.chute*Math.pow(n,1.3),rot:G.incline*Math.cos(r)*o,a:n<.5?1:1-At((n-.5)/.5),u:n}}const LI=e=>At((e-Qi)/G.efface);function EI(e){return e<xr||e>=mi.vol?0:-3*Math.sin(Math.PI*(e-xr)/G.reprise)}function i4(e,t,n,o,r,s){return{t:G.detache-1,e:s/G.cadreRef,x0:e,y0:t,large0:n,xBille:J(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(tn),qy:new Float32Array(tn),qxAvant:new Float32Array(tn),qyAvant:new Float32Array(tn),nee:!1,chute:null,glisse:0}}function Sk(e,t){const n=G.queue*e,o=G.masse*G.pesanteur*e,r=o/G.raideur,s=t/2-n-G.pointe-o/G.raideurQueue-r;return{L:n,poids:o,bas0:t-G.tenue*e,haut:s}}function SI(e,t,n,o){const{poids:r,bas0:s,haut:i}=Sk(e.e,o),a=r/G.raideur,c=C=>{const L=CI[C];return{x:e.xBille+(n/3-e.xBille)*L,y:s+a+(i-s)*L}};if(t<G.hisse)return{x:e.xBille,y:s,k:G.raideur,ecrase:0,effort:0};if(t>=al){const C=t>=Al?i+G.descend*At((t-Al)/G.fane):i;return{x:n/3,y:C,k:G.raideur,ecrase:0,effort:0}}const l=Math.min(G.coups-1,Math.floor((t-G.hisse)/G.coup)),f=(t-G.hisse-l*G.coup)/G.coup,d=c(l),h=c(l+1),p=C=>C>0&&C<G.coups?G.cede*e.e:0,m=d.y+p(l),g=G.creux*e.e,y=h.y-G.depasse*e.e;let b,M,x,A=0,w=0;if(f<.2)A=At(f/.2),b=m+g*A,M=d.x,x=G.raideur*.85;else if(f<.74){const C=(f-.2)/.54;w=Math.sin(Math.PI*C),A=1-At(C/.3);const L=At(C);b=m+g+(y-m-g)*L,M=d.x+(h.x-d.x)*L,x=G.raideur*1.5}else b=y+(h.y+p(l+1)-y)*At((f-.74)/.26),M=h.x,x=G.raideur*.8;return{x:M,y:b-r/x,k:x,ecrase:A,effort:w}}function PI(e,t,n,o){const{L:r,poids:s}=Sk(e.e,n),i=t>=G.accroche&&t<xr;e.tension=0;for(let a=0;a<4;a++){let l=o.k*(o.x-e.x)-G.freinCoeur*e.vx,f=o.k*(o.y-e.y)-G.freinCoeur*e.vy;if(i&&t<Qi){const d=e.bx-(e.x-Math.sin(e.rot)*G.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*G.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,G.raideurQueue*(p-r)+G.freinQueue*y):0;l+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/G.masse*.25)*G.freinBalance,e.bvy=(e.bvy+(-(b*g)/G.masse+G.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=l*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function TI(e,t){return e<G.arret?t*At((e-ys)/(G.arret-ys)):e<xr?t-7:Math.max(.01,(t-7)*(1-At((e-xr)/G.retrait)))}function DI(e,t,n,o,r,s){if(t<G.accroche||t>=xr)return null;if(t<Qi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*At((t-Qi)/G.formation)]}function RI(e,t,n,o,r,s){if(t<ys)return;const{qx:i,qy:a,qxAvant:c,qyAvant:l}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),l.fill(s),e.nee=!0);const f=G.queue*e.e,d=TI(t,f)/(tn-1),h=DI(e,t,n,o,r,s);for(let p=1;p<tn;p++){const m=(ye(i,p)-ye(c,p))*.985,g=(ye(a,p)-ye(l,p))*.985;c[p]=ye(i,p),l[p]=ye(a,p),i[p]=ye(i,p)+m,a[p]=ye(a,p)+g+.12}if(t>=G.arret-4&&t<G.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=tn-7;g<tn;g++){const y=(g-(tn-8))/7;i[g]=ye(i,g)+J((p-ye(i,g))*.05,-3,3)*y,a[g]=ye(a,g)+J((m-ye(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[tn-1]=h[0],a[tn-1]=h[1];else for(let p=1;p<tn-1;p++)i[p]=ye(i,p)+(ye(i,p-1)+ye(i,p+1)-2*ye(i,p))*.3,a[p]=ye(a,p)+(ye(a,p-1)+ye(a,p+1)-2*ye(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<tn-1;m++){const g=ye(i,m+1)-ye(i,m),y=ye(a,m+1)-ye(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,x=m+1===tn-1&&h?0:1,A=M+x;if(!A)continue;const w=(b-d)/b/A;i[m]=ye(i,m)+g*w*M,a[m]=ye(a,m)+y*w*M,i[m+1]=ye(i,m+1)-g*w*x,a[m+1]=ye(a,m+1)-y*w*x}if(!(t<xr))for(let p=1;p<tn;p++){const m=ye(i,p)-ye(i,p-1),g=ye(a,p)-ye(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=ye(i,p-1)+m/y*d,a[p]=ye(a,p-1)+g/y*d)}}function a4(e,t,n){const o=J((t-ys)/(G.arret-ys),0,1),r=n-G.tenue*e.e;return kI([e.x0,e.y0-6*G.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function Pk(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===G.accroche&&(e.bx=ye(e.qx,tn-1),e.by=ye(e.qy,tn-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<ys){const g=At((o-G.detache)/G.elan);e.y=e.y0-6*G.gonfle*g,e.largeur=e.large0*(1+G.gonfle*g)}else if(o<G.arret-6){const[g,y]=a4(e,o,n),[b,M]=a4(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=J(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const x=e.large0*(1+G.gonfle);e.largeur=x+(G.largeur-x)*At((o-ys)/(G.arret-ys))}else if(o<ga){const g=SI(e,o,t,n);r=g.ecrase,s=g.effort,PI(e,o,n,g),e.largeur=G.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=Ek(o-ga,G.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=G.masse*G.pesanteur*e.e,c=o>=G.accroche&&o<xr,l=c?J((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(l-e.tire)*.35;const f=At((o-Al)/G.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Al&&o<ga&&(e.largeur=G.largeur*(1-.12*f));const d=J((o-G.hisse)/(al-G.hisse),0,1)*G.coute;if(o<Al?e.terni=d:o<ga?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=G.arret-6&&o<ga){const g=-Math.atan2(ye(e.qx,4)-ye(e.qx,0),Math.max(1,ye(e.qy,4)-ye(e.qy,0)))*.7;e.vise+=(J(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+G.penche*f;const h=o>=al?At((o-al)/(Qi-al)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/G.largeur;RI(e,o,t,n,e.x-Math.sin(e.rot)*G.pointe*e.sy*p,e.y+Math.cos(e.rot)*G.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=ys&&e.y>=G.largeur*.75&&(e.relais=o)}function BI(e,t,n){return e.t<Qi?[e.vuX,e.vuY]:[t/3,n/2+EI(e.t)]}const vt=Br;function My(e,t,n){return Math.max(t,Math.min(n,e))}function wy(e){const t=My(e,0,1);return t*t*(3-2*t)}function c4(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,l=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+l*o[0],i*e[1]+a*t[1]+c*n[1]+l*o[1]]}const FI=vt.dessous-vt.detache-vt.elan;function rg(e,t,n,o){const r=My((e-vt.elan)/FI,0,1),s=r*r,i=[0,-6*vt.gonfle],a=[-20,110],c=[t+40,n-180],l=[t,n],[f,d]=c4(i,a,c,l,s),[h,p]=c4(i,a,c,l,Math.max(0,s-.03)),m=My(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+vt.gonfle+(o-1-vt.gonfle)*wy(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function $I(e,t,n,o){if(e<vt.elan){const m=wy(e/vt.elan),g=1+vt.gonfle*m;return{dx:0,dy:-6*vt.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=vt.flanche-vt.detache;if(e<r)return rg(e,t,n,o);const s=rg(r,t,n,o),i=rg(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=vt.tombeDernier-vt.detache,l=Math.min(e,c)-r,f=wy(l/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(l),dy:s.dy+(s.dy-i.dy)*a(l),rot:s.rot+vt.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=Ek(e-c,vt.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function II(e){const t=u.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/vt.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function _I(e,t){if(Z())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-u.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(u.porteur=i4(u.width-30,-20,vt.largeur,t,u.width,u.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,l=r.classList.contains("rare");u.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+vt.sous-c,bas:i.bottom,porte:vt.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...l?{rare:l}:{}},e||(u.porteur=i4(a-i.left,c-i.top,s.width,t,u.width,u.height))}let Xc=null;function qI(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function Tk(e){return e.dernier?$I(e.age,e.cx,e.cy,e.porte):II(e)}function Dk(){const e=u.sauveur,t=e?Tk(e):null;if(!e||!t){Xc?.remove(),Xc=null;return}Xc??=qI(),Xc.style.height=`${e.bas}px`;const n=Xc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function OI(){const e=u.sauveur;e&&(e.age++,Tk(e)||(u.sauveur=null));const t=u.porteur;t&&(u.dlLock||Pk(t,u.width,u.height),t.t>mi.feuille&&(t.glisse+=$1.derive*u.currentSpeed*u.slowMul*u.tnScroll),t.t>=mi.fin&&(u.porteur=null)),(Xc||u.sauveur)&&Dk()}function UI(){u.sauveur=null,u.porteur=null,Dk()}const bf=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],l4=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function NI(e){let t=l4[0]?.parts??{};for(const n of l4)e>=n.a&&(t=n.parts);return t}function QI(e,t){const n=bf.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of bf){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function u4(e,t){const n=bf.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of bf){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const sg=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",f4=e=>e==="porte"||e==="serie";function Im(){return Math.max(u.currentSpeed,u.targetSpeed,.5)*u.bouVit}function Rk(e){return Math.max(0,e-Bt)/2}function jI(e,t){return Math.max(0,e)*Li*uv.allure+Rk(t)}function GI(e,t){return Math.max(0,e-Rk(t))/(Li*uv.allure)}function zI(e){return e==="haut"?"bas":"haut"}function Ay(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function VI(e,t){const n=u.dernierFendu;if(u.dernierFendu=!1,t===null||u.couloirsPassed<ot.apres||n)return!1;u.dernierFendu=!0;const o=qe()<.5?"haut":"bas",r=t===1?ao(ot.distMin,ot.distMax):ao(ot.foncerMin,ot.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function JI(e,t){if(e.x-t.dist<=u.birdX+Bt+ot.gardeFonce)return!1;const n=e.x-t.dist-ot.libre;for(const o of u.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function WI(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of u.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-ot.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=GI(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Bt-c*Im())}return r}function d4(e,t){return t.sens===-1&&!JI(e,t)&&(t.sens=1,t.dist=ao(ot.distMin,ot.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,WI(e,t)),t.dist>=ot.reculMin)}function HI(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Ay(t.t/ot.recul))*t.dist}function h4(e){return e.x>u.birdX+Bt+ot.garde}function p4(){return!u.injecting&&u.tnPhase==="none"}function YI(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<ot.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;u.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:ot.eclatVie})}}function XI(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=zI(t.cote),t.etat="fini",YI(e,t.cote)}function KI(){const e=[];for(const t of u.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?ot.declicFonce:ot.declic;if(t.x+o/2>u.width*r)continue;p4()&&h4(t)&&d4(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=u.slowMul,n.t<ot.presage)continue;p4()&&h4(t)&&d4(t,n)?XI(t,n,e):n.etat="fini"}else{const o=Ay(n.t/ot.recul);n.t=Math.min(ot.recul,n.t+u.slowMul),t.x+=(Ay(n.t/ot.recul)-o)*n.dist*(n.sens??1),n.t>=ot.recul&&(n.etat="fini")}}for(const t of e)u.obs.push(t);for(const t of u.eclatsFente)t.x+=t.vx*u.slowMul-u.currentSpeed*u.slowMul,t.y+=t.vy*u.slowMul,t.vx*=.94,t.vy*=.94,t.life-=u.slowMul;u.eclatsFente=u.eclatsFente.filter(t=>t.life>0)}const Cy=["dot","square","diamond","bar"];function Bk(e,t){const n=Cy[qe()*Cy.length|0];if(n==="bar"){const o=ao(22,50),r=ao(8,16);return qe()<.5?{t:n,x:u.width,y:e,w:o,h:r}:{t:n,x:u.width,y:e,w:r,h:o}}return{t:n,x:u.width,y:e,s:t}}function ZI(e=!1){const t=8+Math.min(8,u.progress*.015)+qe()*12,n=22,o=Bk(n+qe()*(u.height-2*n),t);n_(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=u.width,o.pauseLeft=0),u.obs.push(o)}function e_(e,t){const{width:n,height:o}=u,r=Im();let s=null,i=0;for(const g of u.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=u.birdX-Bt)continue;const y=HI(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(u.birdX+Bt))/r,c=s?Math.max(0,i+(s.w??ge)-(u.birdX-Bt))/r:0,l=a-Math.max(uv.reaction,c),f=s?s.cy??o/2:u.birdY,d=jI(l,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=J(f,t,o-t);return[m,m]}function ky(e,t,n,o){let r=[[t,n]];for(const[c,l]of o){const f=[];for(const[d,h]of r){if(l<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),l<=h&&f.push([l,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[l,f])=>c+(f-l),0);let i=e*s;for(const[c,l]of r){if(i<=l-c)return c+i;i-=l-c}const a=r[r.length-1];return a?a[1]:null}function Fk(e){return!e.dead&&!e.bouncy&&Cy.includes(e.t)}function t_(e,t,n){const o=cy.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function n_(e,t){const[n,o,r,s]=Fa(e),i=(s-o)/2,a=[];for(const m of u.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!t_(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Bt,g+y/2+i+Bt])}const c=gf()<uy.jusqua?o_():[];if(!a.length&&!c.length)return;const l=u.height,f=uy.ecart*l,d=((e.y??0)-t)/(l-2*t),h=c.map(m=>[m-f,m+f]),p=ky(d,t,l-t,[...a,...h])??ky(d,t,l-t,a);p!==null&&(e.y=p)}function o_(){const e=[];for(let t=u.obs.length-1;t>=0&&e.length<uy.voisins;t--){const n=u.obs[t];!n||!Fk(n)||n.x<=u.birdX||e.push(n.y??0)}return e}function Ly(e,t){const[n,o]=e_(e,t),r=qe(),s=u.width,i=u.obs.filter(l=>{if(!Fk(l))return!1;const[f,,d]=Fa(l);return d>s-cy.garde&&f<s+ge+cy.garde}),a=i.map(l=>{const[,f,,d]=Fa(l);return[f-e-Bt,d+e+Bt]}),c=ky(r,n,o,a)??n+r*(o-n);for(const l of i){const[,f,,d]=Fa(l);if(d<=c-e-Bt||f>=c+e+Bt)continue;const h=c-e-Bt-d,p=c+e+Bt-f,m=f+h>=0,g=d+p<=u.height;l.y=(l.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function r_(e=null){const t=J(u.currentGap+(qe()-.5)*20,60,180),o=Ly(t/2,t/2+8),r={t:"couloir",x:u.width,w:ge,cy:o,gap:t},s=VI(r,e);return u.obs.push(r),s}function s_(e=!1){const{width:t,height:n}=u,o=8;if(e){const c={ok:0,total:3},l=110;let f=null;for(let d=0;d<3;d++){const h=ao(50,100),m=h/2+20,g=f===null?Ly(h/2,m+o):J(f+(qe()<.5?-1:1)*ao(30,60),m+o,n-m-o);f=g,u.obs.push({t:"gate",x:t+d*l,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}u.porteCD=cF,u.serieCD=lF;return}let r=130-Math.min(70,u.progress*.05)-qe()*55;r=J(r,40,130);const i=r/2+20,a=Ly(r/2,i+o);u.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const $k=2;function Ik(){const e=J(_k(40),50,110),t=Math.max(40,e-60);return ao(t,e)}function _k(e){return(u.width-(u.birdX+e))/Im()-$k}function m4(e,t){return Math.max(1,Math.min(ao(45,90),qk(e,t)))}function qk(e,t){const n=Im()+Math.max(0,-t);return(e-(u.birdX+40))/n-$k}function Ok(e){const t=Math.max(1,qk(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function Uk(e,t){const n=e+qe()*(u.height-2*e);return t?t.hauteur(n,e):n}function Hh(e="simple",t){const{dirs:o}=J1("bomb");u.obs.push({t:"bomb",x:u.width,y:Uk(22,t),life:0,fuse:t?t.meche():Ik(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function Yh(e="simple",t){const{dirs:o}=J1("bombsq");u.obs.push({t:"bombsq",x:u.width,y:Uk(30,t),life:0,fuse:t?t.meche():Ik(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function g4(e=!1){u.obs.push({t:"heart",x:u.width,y:22+qe()*(u.height-44),s:e?$5*gn.taille:$5,...e?{rare:!0,battu:0}:{}})}function i_(){const e=ge+10,{relic:t,braise:n,width:o}=u;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of u.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const ig=.02,a_=.03*gn.part;function c_(){return u.coups!==u.coupsVus&&(u.coupsVus=u.coups,u.coeurApres=gf()+uF),gf()<u.coeurApres}function l_(){Zi("decor");const e=qe(),t=c_();if(e<ig)return u.lives<Eo&&!t?g4():u.lives===Eo&&e<a_&&sk("coeurRare")?g4(!0):x4(b4(e/ig));x4(b4(Nk(e,ig,1)))}function Nk(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const y4=3;function b4(e){const t=NI(gf()),n=u4(e,t),o=u.couloirCD<=0?u.mursDus.shift():void 0;if(o)return sg(n)&&u.mursDus.length<y4&&u.mursDus.push(n),o;const r=l=>l==="serie"&&u.serieCD>0;if(u.porteDue&&u.porteCD<=0){const l=u.porteDue;return u.porteDue=f4(n)&&!r(n)?n:null,l}const s=l=>sg(l)&&u.couloirCD>0||f4(l)&&u.porteCD>0||r(l);if(!s(n))return n;sg(n)?u.mursDus.length<y4&&u.mursDus.push(n):r(n)||(u.porteDue??=n);const i={};for(const l of bf)!s(l)&&t[l]&&(i[l]=t[l]);const[a,c]=QI(n,t);return u4(Nk(e,a,c),i)}function x4(e){switch(e){case"flottant":case"retour":return ZI(e==="retour");case"porte":case"serie":return s_(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=u.fenteDue);const n=r_(t);t!==null&&(u.fenteDue=n?null:t),u.couloirCD=70;return}case"bombe":return Hh("simple");case"gigogne":return Hh("gigogne");case"muette":return Hh("muette");case"carree":return Yh("simple");case"carreeGigogne":return Yh("gigogne");case"carreeMuette":return Yh("muette")}}function u_(e){const{tn:t}=u;if(!t)return;Zi("afflux");const n=26,o=n+qe()*(u.height-2*n),r=Bk(o,e*ao(.31,.69));r.x=u.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(qe()<.5?-1:1)*ao(.42,.84),c=Math.atan2(i,s)+a,l=ao(1.9,3.6);r.vx0=Math.cos(c)*l,r.vy0=Math.sin(c)*l,u.obs.push(r)}function Ey(e){return e.trem!==void 0}function Iv(e,t=Zr){const n=Ey(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const l=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-l)*r,d=e.bob*.35*o+l*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(l*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-l))})}return a}function Qk(e,t=Zr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function Xh(e,t=Ya,n=Zr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(nt.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function jk(e,t=Zr,n=Ya){for(const o of Iv(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);u.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&u.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const f_=Math.max(Zr.terniT,Nr.terniT);function d_(){const e=u.currentSpeed*u.slowMul*u.tnScroll;if(u.motesRejetees.length){for(const t of u.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;u.motesRejetees=u.motesRejetees.filter(t=>t.age<t.vie)}if(u.ondes.length){for(const t of u.ondes)t.x-=e,t.age++;u.ondes=u.ondes.filter(t=>t.age<t.vie)}for(const t of u.obs)t.terni!==void 0&&t.terni<f_&&t.terni++}const h_=[1,1.5,2];let _m=1;function Tle(){return _m}function Dle(e){h_.includes(e)&&(_m=e)}function Gk(e){return e*_m}function p_(e){return e/Math.sqrt(_m)}let zk=ze.echos;function m_(){return zk}function Rle(e){zk=e}let Vk=!1;function g_(){return Vk}function Ble(e){Vk=e}const y_={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Sy={...y_};function Jk(){return Sy}function Fle(e){Sy={...Sy,...e}}const Wk=4,Cl=512,Mo=96,Hk=1.5,v4=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],b_=7,x_=9.4,Yk=.9,Xk=1.6,M4=Math.PI*2,qm=mF;function v_(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function M_(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const w_=1+qm.irregulier*(Yk+Xk),w4=new Map;function A_(e){let t=w4.get(e);if(t)return t;t=new Float32Array(Cl*Mo);const n=v4.map(([s,i],a)=>({m:s,a:i,p:V(7,e,a,0)*M4,w:(V(7,e,a,1)-.5)*x_})),o=v4.reduce((s,[,i])=>s+i,0),r=Array.from({length:b_},(s,i)=>({th:V(7,e,10+i,0)*M4,l:.12+V(7,e,10+i,1)*.25,u0:V(7,e,10+i,2),ul:.25+V(7,e,10+i,3)*.4}));for(let s=0;s<Cl;s++){const i=M_(s/Cl*4);for(let a=0;a<Mo;a++){const c=a/(Mo-1)*Hk;let l=0;for(const d of n)l+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*Mo+a]=1+qm.irregulier*(Yk*l/o+Xk*f)}}return w4.set(e,t),t}function C_(e,t,n,o){const r=A_(e),s=v_(t,n)/4*Cl,i=Math.min(Mo-1.001,Math.max(0,o/Hk*(Mo-1))),a=Math.floor(s)%Cl,c=(a+1)%Cl,l=Math.floor(i),f=s-Math.floor(s),d=i-l,h=r[a*Mo+l]+(r[c*Mo+l]-r[a*Mo+l])*f,p=r[a*Mo+l+1]+(r[c*Mo+l+1]-r[a*Mo+l+1])*f;return h+(p-h)*d}function k_(e,t,n,o){return Math.min(1,Kk(e,t,n,o))**(1/qm.lent)}function Kk(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(C_(o,e,t,r/n)*n)}function L_(e,t){return Math.min(1,Math.max(0,e)/(w_*t))**(1/qm.lent)}const E_=32,xf=4,Pe=Math.round(ze.de/q),S_=Math.round(ze.fin/q)-Pe,gi=(()=>{const e=ze.accelere,t=Math.max(q,e.fin-Pe*q),n=S_*q,o=Math.LN2/e.doublement,r=c=>ze.elan.part*-Math.expm1(-c/ze.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const l=i(c*q);if(a.push(Math.min(1,l)),l>=1)break}return Float64Array.from(a)})();function _v(e){const t=Math.min(1,Math.max(0,e));let n=0,o=gi.length-1;for(;o-n>1;){const i=n+o>>1;gi[i]<=t?n=i:o=i}const r=gi[n],s=gi[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function P_(e){const t=e-Pe;if(t<=0)return 0;const n=gi.length-1;if(t>=n)return 1;const o=Math.floor(t);return gi[o]+(gi[o+1]-gi[o])*(t-o)}function Zk(e){return Pe+Math.round(_v(e))}function T_(e){return Pe+_v(e)}function D_(e){return Pe+Math.floor(_v(e)-1e-6)}function $o(){return Zk(1)}const eL=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function tL(e){return ze.pas*e/375}function nL(e,t,n,o,r){const s=e>0&&e<n?(V(xf,e,t,0)-.5)*ze.bouge*r:0,i=t>0&&t<o?(V(xf,e,t,1)-.5)*ze.bouge*r:0;return[e*r+s,t*r+i]}function R_(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const Gu=new Map;function qv(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Gu.get(o);if(r!==void 0)return r;let s=R_(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(l,f)=>{a=Math.max(a,Kk(l-n.x,f-n.y,s,Wk))};for(let l=0;l<=120;l++){const f=l/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let l=1;l<40;l++)for(let f=1;f<24;f++)c(l/40*e,f/24*t);a>0&&(s*=a)}return Gu.size>=4&&Gu.delete(Gu.keys().next().value),Gu.set(o,s),s}function A4(e,t,n){const o=Math.min(1,e/ze.elan.part),r=ze.proche*e+(1-ze.proche)*o*V(xf,t,n,2);return Zk(r)}function Ov(e){return Ct.point.coeur*e/se.ecranRef}function C4(e,t,n,o,r,s,i,a){const c=e.ny,l=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=l*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return k_(g*M,y*M,i,Wk)}function*oL(e,t,n,o,r,s,i=1/0){const a=e.ny,c=ze.bloc;for(let l=0;l<t;l+=c){l&&l/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=C4(e,t,l,f,c,n,o,r);if(d>=ze.morceaux){const h=A4(d,l,f);for(let p=l;p<Math.min(t,l+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===l&&m===f?c:0);continue}for(let h=l;h<Math.min(t,l+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,A4(C4(e,t,h,p,1,n,o,r),h,p),1)}}}function B_(e){for(;;){const t=e.next();if(t.done)return t.value}}const zu=new Map,F_=4;function $_(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=zu.get(o);if(r)return r;const s=tL(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=qv(e,t,n),l=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=nL(p,m,i,a,s);l[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);B_(oL({ny:a,sx:l,sy:f},i,n,c,Ov(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return zu.size>=F_&&zu.delete(zu.keys().next().value),zu.set(o,h),h}function I_(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function rL(e,t,n,o,r,s=!1){const i=$_(n,o,r),a=I_(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,l=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,l-1);h<=Math.min(i.ny-1,l+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*sL(e,t,n,o,r,s=2e3){const i=tL(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),l=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=nL(k,P,a,c,i);f[k*(c+1)+P]=S,d[k*(c+1)+P]=T}}const p=Pe,m=$o()-p,g=qv(e,t,n),y=new Int32Array(l),b=new Uint8Array(l);yield*oL({ny:c,sx:f,sy:d},a,n,g,Ov(t),(k,P,S,T)=>{y[k*c+P]=S,b[k*c+P]=T},Math.max(1,Math.floor(s/(ze.bloc*c))));const M=new Uint8Array(l),x=Math.min(1,r);let A=p;for(let k=0;k<l;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),S=k-P*c,T=P*(c+1)+S,I=(P+1)*(c+1)+S,B=(f[T]+f[I]+f[I+1]+f[T+1])/4,_=(d[T]+d[I]+d[I+1]+d[T+1])/4,F=y[k];if(b[k]){const R=o.rs>0&&Math.hypot(B-o.sx,_-o.sy)<o.rs,U=o.rl>0&&Math.hypot(B-o.mx,_-o.my)<o.rl,O=b[k]===1?x*ze.envolFin:x;M[k]=R||U||V(xf,P,S,3)<O?1:0}S===c-1&&Math.abs(B-e/2)<E_+i&&(A=Math.max(A,F))}const w=new Int32Array(m+2);for(let k=0;k<l;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const C=w.slice(0,m+1),L=new Uint32Array(l);for(let k=0;k<l;k++)L[C[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:L,debut:w,basFini:A}}function Uv(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function __(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,l=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[l],n[3]=e.sy[l],n[4]=e.sx[l+f],n[5]=e.sy[l+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function iL(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Pe+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function q_(e,t){const n=Math.floor(t/e.ny);return Math.floor(V(xf,n,t-n*e.ny,4)*4294967296)}function O_(e){if(e<Pe)return 0;const t=Math.max(ze.lisere.min/q,ze.lisere.part*($o()-Pe));return eL((e-Pe)/t)}function aL(e){return e<Pe?0:eL((e-Pe)/(ze.zephyr/q))}function U_(e,t){return t>=e.basFini}function N_(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;Uv(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const kl=(e,t,n)=>Math.max(t,Math.min(n,e)),Vu=(e,t,n)=>e+(t-e)*n,X1=e=>{const t=kl(e,0,1);return t*t*(3-2*t)},es=Math.round(se.montee/q),cL=Math.round((se.montee+se.effondrement)/q);function Q_(e){const t=1-se.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(se.accel*o)-1)/(Math.exp(se.accel)-1)}const k4=(()=>{const t=1-(1-(1-se.douceur))/2;return se.accel/(Math.expm1(se.accel)*t)})(),j_=Math.round(ze.de/q)*q/se.montee,lL=1.3;function uL(e,t){const o=lL*(1-t)/((1-j_)*se.montee)*tc/Math.max(1e-6,e);return kl((o-k4)/(1-k4),0,1)}function fL(e,t){return t*e+(1-t)*Q_(e)}function G_(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;fL(s,t)<e?n=s:o=s}return(n+o)/2}const tc=se.effondrement+se.entree;function z_(){const e=se.seuil,t=se.ecranRef,n=Ad({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/se.rMontee),r=Math.log(e.r*n/se.rMontee)/o,s=se.montee+tc,i=uL(o,Ct.point.coeur/se.rMontee),a=Math.min(se.montee+G_(r,i)*tc,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Dt=z_(),Bn=Math.round((se.montee+tc)/q)+Dt.ajout;function Et(e){const t=e*q;if(t<=Dt.a)return e;const n=t-Dt.a;if(n>=Dt.horloge)return e-Dt.ajout;const o=Dt.duree/Dt.horloge,r=Math.PI*n/Dt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Dt.a+Dt.duree*i/Math.PI)/q}const $c={milieu:Dt.milieu,b:Dt.a+Dt.duree};function V_(e){const t=Et(e)*q-Dt.a;return t>0&&t<Dt.duree?Math.sin(Math.PI*t/Dt.duree)**2:0}const xc=Math.round((Dt.a+Dt.horloge/2)/q);function dL(e){const t=Et(e)*q;return 1-X1((t-(Dt.milieu-se.seuil.eteint))/se.seuil.eteint)}const Py=Math.round(ze.de/q);function Nv(e){return X1((Et(e)*q-se.montee)/tc)}function J_(e){const t=Et(e)*q;if(t<se.montee)return{phase:"montee",part:Math.max(0,t/se.montee)};const n=t-se.montee;if(n<se.effondrement)return{phase:"effondrement",part:n/se.effondrement};const o=n-se.effondrement;return o<se.entree?{phase:"entree",part:o/se.entree}:{phase:"tube",part:0}}function Uo(e){const t=Et(e)*q;return{montee:kl(t/se.montee,0,1),effondrement:kl((t-se.montee)/se.effondrement,0,1),entree:kl((t-se.montee-se.effondrement)/se.entree,0,1)}}function Ad(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function W_(e,t,n){const o=Uo(e).montee,r=t.h/se.ecranRef,s=se.rMontee*r,i=Ad(t,n),a=Uo(Py).montee;let c=e>=Py?Vu(Ct.point.coeur*r,s,((o-a)/(1-a))**lL):0;const l=kl((Et(e)*q-se.montee)/tc,0,1);if(l>0){const g=Math.log(i/s);c=s*Math.exp(g*fL(l,uL(g,Ct.point.coeur/se.rMontee)))}const f=X1(P_(e))**2,d=Vu(t.x+t.w*se.x,t.x+t.w/2,f),h=Vu(t.y+t.h*se.y,t.y+t.h/2,f),p=$o()*q,m=X1((Et(e)*q-p)/Math.max(q,se.montee+tc-p));return{x:Vu(d,n.x,m),y:Vu(h,n.y,m),r:c}}const Ty=Ne.cadre,H_=(e,t,n)=>Math.max(t,Math.min(n,e)),ph=(e,t,n)=>e+(t-e)*n,Ll=Pe,hL=Bn-Math.round(Ty.avance/q),pL=Bn-1,Y_=1.5;function X_(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=H_(t,0,Math.min(s,i)/2),c=[],l=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:ph(d,p,y/g),y0:ph(h,m,y/g),x1:ph(d,p,(y+1)/g),y1:ph(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return l(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),l(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),l(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),l(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function K_(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function Z_(e,t,n,o){return e.map((r,s)=>{const i=K_(r);return{...r,tb:Math.min(pL,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:V(5,s,0,1)<Math.min(1,Ty.envol*Gk(Ty.densite))}})}function eq(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,l=[];let f=0;for(const d of a)l.push((f+=d)/c);return l},r=o(e),s=o(t);return t.map((i,a)=>{const l=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<l?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(pL,Math.max(i.tb,n))}})}function tq(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const vc=(e,t,n)=>Math.max(t,Math.min(n,e)),Mc=e=>{const t=vc(e,0,1);return t*t*(3-2*t)};function nq(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const l=(i+a)/2;r(e,n,l)<s?i=l:a=l}return r(t,o,(i+a)/2)}}const oq=nq(.2,.7,.3,1),K1=Ae.attente,vf=K1+Ae.recul,jr=vf+Ae.monde,El=jr+Ae.ricochets.sortie,Dy=El+Ae.ricochets.duree,Ry=Dy+Ae.mue,mL=El+Ae.fermeture,rq=Math.max(mL,Ry+.25,Ae.duree),Kh=1-Ae.dernierNoir,sq=vf+Ae.monde*Kh*Math.min(1,(1-Ae.naissances)/(1-Ae.noirRestant)),ln={monde:[vf,jr],naissances:sq,sortie:[jr,El],fermeture:[El,mL],ricochets:[El,Dy],mue:[Dy,Ry],main:Ry,mainReduit:jr},iq=Math.round(rq*60),By=$o(),ag=[[1,1],[.936,.9],[.851,.8],[.768,.7],[.655,.6],[.458,.5],[.234,.4],[.083,.3],[.014,.2],[.001,.1],[0,0]];function L4(e){const t=vc(e,0,1);for(let n=1;n<ag.length;n++){const[o,r]=ag[n-1],[s,i]=ag[n];if(t>=s)return i+(r-i)*(t-s)/Math.max(1e-9,o-s)}return 0}function aq(e){const t=L4(Ae.noirRestant);return e<Kh?L4(1-e/Kh*(1-Ae.noirRestant)):t*(1-vc((e-Kh)/Ae.dernierNoir,0,1))}const gL=e=>T_(aq(e/Ae.monde)),E4=.15,cq=vc((By-gL(E4))/E4*(Ae.recul/Math.max(1e-9,Bn-By)),0,3);function lq(e){const t=vc(e,0,1);return t*t*(3-2*t)+cq*(t*t*t-t*t)}function wc(e){return e<=K1?Bn:e<vf?Bn+(By-Bn)*lq((e-K1)/Ae.recul):e<jr?gL(e-vf):Pe}function uq(e){if(!(e>Pe))return jr;if(e>Bn)return 0;let t=0,n=jr;for(let o=0;o<40;o++){const r=(t+n)/2;wc(r)<e?n=r:t=r}return n}function yL(e){return 1-Mc((e-El)/Ae.fermeture)}function Qv(e){return e>=jr}function fq(e){return 1-Nv(wc(e))}function dq(e){const t=Uo(wc(e));return t.entree>0?0:1-t.effondrement}function bL(e){return 1-Mc((e-K1)/1)}function hq(e){return e>=ln.naissances}function pq(e){return e<ln.naissances?0:1-Mc((e-jr)/Ae.lisere)}function mq(e){return Mc((e-jr)/Ae.parait)}const gq=Ct.onde.queue,ci=(()=>{const e=Ae.ricochets.hauteurs,t=e.map(a=>Math.sqrt(a)),n=e.map(a=>a**Ae.ricochets.longueur),o=t.reduce((a,c)=>a+c,0),r=n.reduce((a,c)=>a+c,0);let s=0,i=0;return e.map((a,c)=>{const l={hauteur:a,de:s,en:t[c]/o,chemin:[i,n[c]/r]};return s+=l.en,i+=l.chemin[1],l})})();function xL(e,t,n,o){const r=ci[0],s=n.y-t.y;return{x:t.x+(n.x-t.x)*r.chemin[1]*e,y:t.y+s*e-(r.hauteur*o+Math.max(0,s)/2)*4*e*(1-e)}}function jv(e,t,n,o,r){const s=xL(.001,e,n,o),i=Math.hypot(s.x-e.x,s.y-e.y)||1,a=(s.x-e.x)/i,c=(s.y-e.y)/i,l=t+r*Ae.ricochets.petite;return{x:e.x+a*l,y:e.y+c*l,dx:a,dy:c}}function yq(e,t,n,o,r,s){const[i,a]=ln.sortie;if(e<i||e>=a)return null;const c=(e-i)/(a-i),l=jv(t,n,o,r,s),f=s*Ae.ricochets.petite,d=Math.max(0,n-f)+2*f*(.35*c+.65*c*c);return{x:t.x+l.dx*d,y:t.y+l.dy*d,taille:Ae.ricochets.petite,choc:0,tour:0}}function bq(){const[e,t]=ln.ricochets;return ci.map(n=>({t:e+(n.de+n.en)*(t-e),part:n.chemin[0]+n.chemin[1],force:n.hauteur/ci[0].hauteur}))}function xq(e,t,n){const o=Ae.vague;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=Math.min(1,e/.06);return{R:(o.portee*n+gq*r)*s,creux:o.creux*n*t*i*(1-s),longueur:r}}function vq(e,t,n,o,r){const[s,i]=ln.ricochets;if(e<s||e>=i)return null;const a=(e-s)/(i-s);let c=ci.length-1;for(;c>0&&a<ci[c].de;)c--;const l=ci[c],f=vc((a-l.de)/l.en,0,1),d=l.chemin[0]+l.chemin[1]*f,h=t.x+(n.x-t.x)*d,p=c===0?xL(f,t,n,o).y:n.y-l.hauteur*o*4*f*(1-f),m=e-s-l.de*(i-s),y=(c>0?ci[c-1].hauteur/ci[0].hauteur:0)*Math.max(0,1-m/Ae.ricochets.chocDuree),b=Ae.ricochets.petite,M=b+(1-b)*Mc((e-s)/Ae.ricochets.nait),x=Math.hypot(n.x-t.x,n.y-t.y)*d;return{x:h,y:p,taille:M,choc:y,tour:Math.sign(n.x-t.x)*x/r}}function Mq(e){return 1-vc((e-ln.mue[0])/Ae.mue,0,1)}function S4(e,t,n=!1){return n?e>=ln.mainReduit?1:0:oq((e-t)/Ae.piece)}function wq(e,t=!1){return t?e>=ln.mainReduit:Qv(e)}function Us(e=u){return e.gcPhase!=="none"}function ka(e=u){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function Aq(e=u){return e.gcPhase==="montee"&&e.gcT>=Py||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Hr(e,t=u){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function po(e=u){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function Z1(e=u,t=Z()){return e.gcPhase==="retour"&&po(e)>=(t?ln.mainReduit:ln.main)}function Cq(e=u){return e.gcPhase==="retour"&&hq(po(e))}const cg=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Mf(e){const t=Uo(e),n=Ue.zephyr,o=Math.max(cg((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,cg(t.effondrement/n.peurEn));return o+(n.peurTube-o)*cg((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function kq(e=u){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return dq(po(e));case"effondrement":return 1-Uo(e.gcT).effondrement;default:return 0}}function Ss(e=u){return e.gcPhase==="retour"?fq(po(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-Nv(e.gcT)}function Lq(e=u,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Ll+Ne.relais;case"retour":return!wq(po(e),t);default:return!0}}function Gl(e,t=u){return ka(t)||Us(t)&&t.gcPremier.coupe[e]}function Eq(e,t=u){const n=t.gcPremier.depart[e];if(!Us(t)||n<0)return null;const o=(t.gcT-n)*q/Ne.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function zl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ye.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Om(){return Math.min(u.width,u.height)}function rn(){return Om()*xn.coeur/fv}function Sq(){return Om()*.174}function Gv(){return Om()*xn.portee/fv}function P4(){return Om()*xn.rupture/fv}function Pq(){return u.currentSpeed*(xn.vit/2.4)}function Vl(e){const{tn:t,tnScroll:n}=u;if(!t)return n;const o=J((e-t.x)/Sq(),0,1);return n+(1-n)*o}function Ps(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function Tq(e,t,n){nk(e,t,n)}function vL(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Fy(e,t){const n=e.w??ge,o=vd(e,u.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let l=0;l<c;l++)t.push(vL(e.x+n*(.28+Math.random()*.44),i.y0+(l+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function Ts(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function T4(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,l=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-l)*a,m=Math.max(.05,u.slowMul);let g=(e.x-(e.pvx??e.x))/m+u.currentSpeed*Vl(e.x),y=(l-(e.pvy??l))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,x={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:l+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(x.tnS=e.tnS),Ts(x)}function Dq(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,l=o+r;a-i>3&&t.push(T4(e,n,(i+a)/2,e.w??ge,a-i,1)),l-c>3&&t.push(T4(e,n,(c+l)/2,e.w??ge,l-c,-1))}function Um(){const{braise:e}=u;e&&(Nr.tremble>0?e.trem=0:ML())}function ML(){const{braise:e}=u;if(!e)return;const t=Nr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}jk(e,t,Oi),u.braise=null}function Rq(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(Ts({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Ac(){const{relic:e}=u;e&&(Zr.tremble>0?e.trem=0:wL())}function wL(){const{relic:e}=u;if(!e)return;const t=Zr,n=e.s*.6-Lm/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);u.obs.push(Ts({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let l=0;l<t.eclats;l++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);u.obs.push(Ts({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}jk(e),u.relic=null}function Bq(){const{width:e,height:t}=u;if(u.tnPhase==="none"){!u.injecting&&!Cv(u)&&(u.tnTimer--,u.tnTimer<=0&&(u.tnPhase="warn",u.tnWarn=0,Ac(),Um())),u.tnScroll+=(1-u.tnScroll)*.03;return}if(u.tnPhase==="warn"){u.tnWarn+=u.slowMul;const r=Math.min(1,u.tnWarn/zh),s=e+rn()+40,i=t*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||.001,f=xn.fond*r*u.slowMul;u.birdX=Math.min(e-Be,u.birdX+a/l*f),u.birdY=J(u.birdY+c/l*f,bn+Be,t-bn-Be);const d=Math.min(1,u.tnWarn/zh);u.tnScroll=1-(1-F5)*(1-(1-d)*(1-d)),u.tnWarn>=zh&&(u.tn={x:e+rn()+40,y:t*.5,ring:0,fade:1},u.tnPhase="active");return}const n=u.tn;if(!n)return;n.x-=Pq()*u.slowMul;const o=(u.birdY-n.y)*.04;n.y+=J(o,-.5,xn.chase)*u.slowMul,n.y=J(n.y,rn(),t-rn()),n.ring+=.05*u.slowMul,n.x<-rn()*.5&&(n.fade=Math.max(0,n.fade-u.slowMul/zB)),u.tnScroll=1-(1-F5)*n.fade,n.fade<=0&&(u.tn=null,u.tnPhase="none",bd(u,"tn"))}function Fq(e){const{tn:t,width:n,height:o}=u;if(!t)return!1;const r=t.x-u.birdX,s=t.y-u.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Gv()),c=Math.max(0,xn.force-xn.fond),l=(xn.fond+c*Math.pow(a,xn.courbe))*t.fade*u.slowMul;return u.birdX+=r/i*l,u.birdY+=s/i*l,u.birdX=J(u.birdX,Be,n-Be),u.birdY=J(u.birdY,bn+Be,o-bn-Be),i<rn()?u.invulnTimer>0||Y1.actif?(u.birdX=J(u.birdX-r/i*(rn()+6),Be,n-Be),u.birdY=J(u.birdY-s/i*(rn()+6),bn+Be,o-bn-Be),!1):(e(),!0):!1}function D4(e,t,n){nk(e,t,n)}function $q(){const{obs:e,height:t}=u;for(const n of e){if(n.dead||n.t==="couloir"||Hr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=Fa(n);for(let c=0;c<2;c++)for(const l of e){if(l.dead||l.t!=="couloir"||Hr(l))continue;const f=s-(l.x-(l.pvx??l.x)),d=l.cy??0,h=i-(d-(l.pvy??d));for(const p of vd(l,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,x,A,w;f>.001?(M=m,x=-1):f<-.001?(M=g,x=1):m<g?(M=m,x=-1):(M=g,x=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(D4(n,x*M,0),o?((n.vx0??0)*x<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&Ok(n)):(n.vx0=0,n.plaqX=x,n.plaqY=0,n.plaqT=3)):(D4(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=Fa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function Iq(){const{tn:e}=u;if(!e)return;const t=Gv()*1.1,n=rn(),o=[];for(const r of u.obs){if(r.dead||Ps(r))continue;const s=e.x-Lv(r),i=e.y-Ev(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){R4(r)&&(Fy(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*xn.frag*.06*u.slowMul,(a<P4()||r.fat>=1||R4(r))&&(Fy(r,o),r.dead=!0);continue}const c=1-a/t,l=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*u.slowMul);if(r.vx0=(r.vx0??0)+(f*l-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*l-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*u.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*u.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){Rq(r,o),r.dead=!0;continue}}}else Tq(r,f*l*u.slowMul,d*l*u.slowMul);if(r.t==="gate"&&a<P4()){Dq(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*u.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,u.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)u.obs.push(r)}function R4(e){const t=e.w??ge;return e.x+t>u.width||e.x<u.birdX+B5.devant?!1:(e.lez=(e.lez??0)+u.slowMul,e.lez>=B5.pas)}function _q(){const{tn:e}=u;u.tnPhase==="active"&&e&&e.fade>=1&&e.x>u.width*.42&&!u.injecting?--u.tnAffluxT<=0&&(u_(rn()),u.tnAffluxT=GB):u.tnAffluxT=0}const mh=()=>{},Cc={onDeath:mh,onLaunch:mh,onRelicCaptured:mh,onStake:mh};function AL(e){Object.assign(Cc,e)}const CL={relics:!1};function U0(e){return`Niveau ${e}`}const kL=[1,1.5,2,2.5,3];function wf(e){return kL[e-1]??1}function Jl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const qq=120,LL=qq+350,Oq=600,Uq=1e3,Nq=LL+Oq+Uq,gh=new WeakMap;function Qq(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function jq(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&gh.set(e,(gh.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=U0(t),o.append(r),o.setAttribute("aria-label",n?`${U0(t)} réussi`:U0(t)),!(e instanceof HTMLElement))return;const s=e,i=gh.get(s)??0,a=()=>gh.get(s)===i&&s.isConnected;Qq(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},LL)})}function Gq(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function Ns(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function kc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&jq(o,K.active?K.level:null,t)}let $y=-1,ep=-1,Af=-1,Iy=null,cl=Eo;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let So=null;const nc=()=>D("taw")?.querySelector(".g-head h2")??null;function Gr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ae(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function zq(){$y=-1,ep=-1,Af=-1,Iy=null,cl=Eo,Vv()}function Nm(){const e=Math.floor(u.score);e!==$y&&($y=e,Gr("tawScore",e));const t=Math.floor(u.souffle);t!==ep&&(ep=t,Gr("tawSouffle",t));const n=u.avale.rougit>0;n!==Iy&&(Iy=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,u.lives);o!==Af&&(Af=o,ji())}function ji(){const e=Math.max(0,u.lives);e>Eo&&(cl=kv),Ns("tawLives",e,cl,cl-Eo),zv(),cl>Eo&&e<=Eo&&Hq()}function zv(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function EL(){const e=nc();if(!e)return[];if(So===null){So=e.textContent??"",e.setAttribute("aria-label",So),ae(e);for(const t of So){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function _y(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),zv();return;case"lettre":{Ee.lettres.add(e.rang),EL()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&Gr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,nc()?.classList.add("parti");return}}function SL(){return[...So??nc()?.textContent??""].length}function Vq(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function Jq(){return Ee.coeurs}function Cd(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function kd(e){if(e.sorte==="lettre"){const t=nc();if(!t||e.rang<0)return null;if(So!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function Wq(e,t=!0){if(!Ee.coeurs.delete(e)||(Af=Math.max(0,u.lives),ji(),!t))return;const n=Cd(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function B4(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function PL(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function Vv(){if(!PL())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&zv(),So!==null){const n=nc();n&&(n.textContent=So,n.removeAttribute("aria-label")),So=null}for(const n of t){const o=D(n);o&&Gr(n,o.textContent??"")}for(const n of Ee.cases)B4(D(n));Ee.cases.clear(),Ee.nom&&B4(nc()),Ee.nom=!1}const lg=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let ug=!1;function TL(e){if(e===null){if(!ug)return;ug=!1;for(const s of lg)D(s)?.style.removeProperty("opacity");const r=nc();r&&So!==null&&!PL()&&(r.textContent=So,r.removeAttribute("aria-label"),So=null);return}ug=!0;const t=EL(),n=t.length+lg.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n,r)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),lg.forEach((r,s)=>o(D(r),t.length+s))}function Hq(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{cl=Eo,ji()},{once:!0}))}function Yq(){Af=Math.max(0,u.lives),ji();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-u.lives];if(!t)return;const n=u.lives>Eo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function d0(e){ep=e,Gr("tawSouffle",e)}function Xq(){const e=D("tawSouffle");e&&(Wa(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Ld(e){const t=D("tawFerveur");t&&(t.textContent=`×${u.mult}`,t.classList.toggle("on",u.mult>1),e&&Wa(t,"bump"))}function DL(){if(u.gaugesHeld)return;const e=u.dlPhase!=="none"||ka(),t=D("tawSlowFill");t&&(t.style.width=`${u.slowGauge*100}%`);const n=u.slowGauge>=1&&!u.slowActive&&!e&&!Gl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${u.wipeGauge*100}%`);const s=u.wipeGauge>=1&&!u.bouOn&&!e&&!Gl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const Kq=60;function Zq(){const e=wd(),t=A9(ou(N.heure,{trou:0,defi:N.etats.defi},0,e),e);return{jour:mb(t,C9),gris:mb(t,TV),nuit:t.nuit,teinte:k9(t.nuit)}}let Cf=1;function Qs(){return Cf}function Jv(e,t=1){const n=e.canvas;Cf>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Cf)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let F4=-1;function eO(e=document.documentElement){const t=Zq(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*Kq),r=t.nuit>0;if(o===F4&&r===e.classList.contains("nuit"))return;if(F4=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Cf=1;return}const s=ou(N.heure,{trou:0,defi:N.etats.defi},0,wd()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Cf=Number((t.teinte*100).toFixed(1))/100}const tp=new Map;function Wv(e,t=Qs()){const n=Math.min(1,AC.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=tp.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,tp.set(o,r)),r}function Qm(e,t=Qs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function Sn(e,t=Qs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=tp.get(n);return o||(o=`#${Qm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,tp.set(n,o)),o}function Hv(){return u.live&&!u.injecting&&u.slowGauge>=1&&!u.slowActive&&u.dlPhase==="none"&&!Gl("bleue")}function Yv(){return u.live&&!u.injecting&&u.wipeGauge>=1&&!u.bouOn&&u.tnPhase==="none"&&u.dlPhase==="none"&&!Gl("rouge")}function np(e,t,n){return e&&u.live&&!u.injecting&&!u.dlLock&&t>=1&&!n}function yh(e,t){return e+Math.random()*(t-e)}function tO(e){if(e<0||e>=ht.duree)return 0;if(e<ht.montee)return e/ht.montee;const t=(e-ht.montee)/(ht.duree-ht.montee);return 1-t*t*(3-2*t)}function nO(e){const t=Math.round(yh(ht.vieMin,ht.vieMax)),n=yh(ht.elanMin,ht.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:u.width-o,y:Math.random()*u.height,vx:e==="bleue"?n:-n,vy:yh(-.15,.15),vie:t,vieMax:t,r:yh(ht.rMin,ht.rMax),cote:e}}function Sl(e){if(e<0)return 0;const t=Math.min(1,e/ht.course);return(1-Math.cos(Math.PI*t))/2}function $4(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=ht.course&&(r=-1,o=0)):o>=0&&(o++,n=tO(o),o>=ht.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-ht.tombe)),{presence:n,t:o,pret:t,c:r}}function I4(e,t){if(!(t<0||t>=ht.emission))for(let n=0;n<ht.debit;n++)u.nueeGrains.push(nO(e))}function oO(){const e=Du(),t=$4({presence:u.nueeBleue,t:u.nueeBleueT,pret:u.nueeBleuePret,c:u.nueeBleueC},e&&(Hv()||np(u.nueeBleuePret,u.slowGauge,u.slowActive))),n=$4({presence:u.nueeRouge,t:u.nueeRougeT,pret:u.nueeRougePret,c:u.nueeRougeC},e&&(Yv()||np(u.nueeRougePret,u.wipeGauge,u.bouOn)));u.nueeBleue=t.presence,u.nueeBleueT=t.t,u.nueeBleuePret=t.pret,u.nueeRouge=n.presence,u.nueeRougeT=n.t,u.nueeRougePret=n.pret,u.nueeBleueC=t.c,u.nueeRougeC=n.c,I4("bleue",u.nueeBleueT),I4("rouge",u.nueeRougeT);const o=u.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=ht.frein,s.vy=Math.max(-.35,Math.min(ht.erranceMax,s.vy+(Math.random()-.5)*ht.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const _4=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],rO={bleue:_4(Ui),rouge:_4(Pu)};function ya(e,t=1){const[n,o,r]=Qm(rO[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const qy=tt.coudeTrait,Ju=qy*.9;function fg(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function q4(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(oc(e,t+(n-t)*i/s,o));return r}function sO(e,t,n){const o=Xv(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(fg(e,q4(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),ya(t.cote),qy),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));fg(e,q4(t,t.sBas,i,o),ya(t.cote),qy)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=ll(t,i,n),l=ll(t,i+1,n);if(c&&l)continue;const f=r(i+1),d=c?oc(t,t.sBas,o):[a.x,a.y],h=l?oc(t,t.sHaut,o):[f.x,f.y];let p=ya(t.cote),m=Ju;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=ya(t.cote,1-.75*Math.min(1,g)),m=Ju+(.5-Ju)*Math.min(1,g)}else{const g=_L(t,i,n);g>0&&(p=ya(t.cote,1-.5*g),m=Ju+(.6-Ju)*g)}fg(e,[d,h],p,m)}}function iO(e,t,n){if(u.dlFils.length===0&&u.dlGrains.length===0)return;const o=u.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of u.dlFils)sO(e,r,o);for(const r of u.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=ya(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=ya(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function dt(e,t){return e+Math.random()*(t-e)}const rt={w:tt.ref,bord:0,r:tt.coudeR,cote:tt.coudeCote,rb:tt.coinBas,bas:tt.basLong};function aO(e){Object.assign(rt,e)}function Ed(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function RL(e=rt){const t=Ed(e);return t.total>0?t.droit/t.total:1}function cO(e=rt){const t=Ed(e);return t.total>0?(t.droit+t.arc)/t.total:1}function lO(e,t=rt){const n=Ed(t),o=n.droit+n.arc+n.cote*tt.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function $a(e,t,n=rt){const o=Ed(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function uO(e,t){return $a(e,Sl(t)).x/rt.w}function fO(e,t){return $a(e,Sl(t)).y}function jm(e){u.filetGrains.length<tt.max&&u.filetGrains.push(e)}function dO(e,t){const n=uO(e,t),o=fO(e,t),r=e==="bleue"?1:-1;for(let s=0;s<tt.traineeDebit;s++){const i=Math.round(dt(22,46));jm({cote:e,u:n,y:o+dt(-1,1),vx:r*dt(0,.35),vy:dt(-.25,.45),vie:i,vieMax:i,r:dt(.6,1.5)})}}function hO(e){const t=$a(e,1),n=t.x/rt.w,o=e==="bleue"?1:-1;for(let r=0;r<tt.bris;r++){const s=Math.round(dt(20,40));jm({cote:e,u:n,y:t.y,vx:o*dt(.2,1.4),vy:dt(-.8,1.4),vie:s,vieMax:s,r:dt(.8,1.8)})}}function pO(e){if(gO(e),Math.random()>tt.fumee)return;const t=Math.round(dt(50,95)),n=dt(.01,.49);jm({cote:e,u:e==="bleue"?n:1-n,y:dt(-1,1),vx:dt(-.12,.12),vy:dt(-.22,.22),vie:t,vieMax:t,r:dt(.6,1.7)})}function mO(e,t){const n=rt.bord+t;return{u:(e==="bleue"?n:rt.w-n)/rt.w,y:rt.r+Math.random()*rt.cote}}function gO(e){if(rt.cote<=0||Math.random()>tt.fumeeCote)return;const t=Math.random()<.5,n=mO(e,t?-dt(1,3):dt(1,4)),o=Math.round(dt(50,95)),r=e==="bleue"?1:-1;jm({cote:e,u:n.u,y:n.y,vx:r*(t?-dt(.02,.1):dt(.05,.3)),vy:dt(-.15,.15),vie:o,vieMax:o,r:dt(.6,1.7),pale:t?1:tt.dedans})}function yO(e,t,n,o){const r=u.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Sl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-tt.coudeTombe),r.a===0&&(r.e=0))}function bO(e){if(u.injecting)return null;const t=Eq(e);return t!==null?t:e==="bleue"?u.slowActive?u.slowGauge:null:u.bouOn?u.wipeGauge:null}function xO(){const e=Z();for(const n of["bleue","rouge"]){const o=n==="bleue"?u.nueeBleueC:u.nueeRougeC,r=n==="bleue"?u.nueeBleuePret:u.nueeRougePret;if(yO(n,o,r,bO(n)),e)continue;o>0&&dO(n,o);const s=n==="bleue"?u.nueeBleueT:u.nueeRougeT;o<0&&s===0&&hO(n),r&&o<0&&pO(n)}const t=u.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/tt.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const O4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),vO={bleue:O4(Ui),rouge:O4(Pu)};function La(e,t){const[n,o,r]=Qm(vO[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let U4=null,BL=0,us=null,op=!1;function MO(){if(!us)return null;const e=us.y0-us.oy;return{yF:e,r:rt.r,haut:e+rt.r,bas:e+rt.r+rt.cote,xG:rt.bord-us.ox,xD:rt.w-rt.bord-us.ox}}let bh=null;function wO(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;BL=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(us={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+l/2;return aO({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(tt.basLong,(t/2-m-f)/2))}),d}function AO(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=wO(e,t,n);if(e!==U4&&(U4=e,bh=e.getContext("2d"),op=!1),!bh)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,op=!1),bh.setTransform(r,0,0,r,0,0),{c:bh,w:t,h:n,y0:o}}function N4(e,t,n,o){const r=$a(t,Sl(n)),s=r.x,i=o+r.y,a=Sl(n),c=Sl(Math.max(0,n-tt.traineePas)),l=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<l;y++){const b=$a(t,c+(a-c)*y/l),M=$a(t,c+(a-c)*(y+1)/l),x=(y+1)/l;e.strokeStyle=La(t,x<.6?.45*x/.6:.45+(x-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Bs();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,La(t,1)),h.addColorStop(.45,La(t,.55)),h.addColorStop(1,La(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function rp(e){const t=u.coudes[e];return t.a>0&&t.e>RL()}function CO(){return!rp("bleue")&&!rp("rouge")&&u.filetGrains.length===0&&u.nueeBleueC<0&&u.nueeRougeC<0&&u.dlFils.length===0&&u.dlGrains.length===0}function Q4(e,t,n){const o=u.coudes[t],r=RL();if(!rp(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=cO(),c=Ed(rt),l=(c.droit+c.arc+c.cote*tt.fonduDepuis)/c.total,f=(A,w,C)=>{const L=Math.max(2,Math.ceil((w-A)*c.total/C)),k=[];for(let P=0;P<=L;P++){const S=$a(t,A+(w-A)*P/L);k.push({x:S.x,y:n+S.y})}return k},d=A=>{e.beginPath(),A.forEach((w,C)=>C===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Bs(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,l),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=tt.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=La(t,s),e.lineWidth=tt.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=l)return;const x=f(l,i,3);e.lineCap="butt";for(let A=0;A+1<x.length;A++){const w=l+(i-l)*(A+.5)/(x.length-1),C=1-lO(w),L=[x[A],x[A+1]];e.strokeStyle=g(o.a*C),e.lineWidth=tt.coudeGomme,d(L),e.stroke(),e.strokeStyle=La(t,s*C),e.lineWidth=tt.coudeTrait,d(L),e.stroke()}}function j4(e,t){if(!e)return;const n=rp(t)||u.dlRetrait[t];n&&e.style.setProperty("--coude",`${(rt.bord+rt.r-BL).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function G4(){const e=AO();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");j4(s,"bleue"),j4(i,"rouge");const a=CO()||ka();if(!(a&&!op)&&(t.clearRect(0,0,n,o),op=!a,!a)){Q4(t,"bleue",r),Q4(t,"rouge",r);for(const c of u.filetGrains){const l=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*tt.grainAlpha*(c.pale??1);t.fillStyle=La(c.cote,h),t.beginPath(),t.arc(l,f,c.r,0,6.2832),t.fill()}u.nueeBleueC>=0&&N4(t,"bleue",u.nueeBleueC,r),u.nueeRougeC>=0&&N4(t,"rouge",u.nueeRougeC,r),us&&iO(t,us.ox,us.oy),Jv(t)}}function kO(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let l=0;l<n;l++)for(let f=0;f<t;f++){const d=l*t+f,h=r+f*o,p=s+l*o;i.push({x:r+(f+.5)*o,y:s+(l+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[l>0?d-t:-1,f<t-1?d+1:-1,l<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Oy(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,x]=e[b],[A,w]=e[b+1],[C,L]=Sd(M,x,A,w,s,i),k=Math.hypot(C-s,L-i);k<c&&(c=k,a=b)}const[l,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-l)*(d-l)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,x]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(x-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const x=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const C=e[A],L=x[x.length-1];if((C[0]!==L[0]||C[1]!==L[1])&&x.push(C),A===g)break;A=(A+M+n)%n}return x};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Gm(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Uy(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function kf(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,l]=e[s];a>n!=l>n&&t<(c-i)*(n-a)/(l-a)+i&&(o=!o)}return o}function Sd(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function dg(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),l=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=l(Math.floor((f-o-r)/n),i),y=l(Math.floor((h+o-r)/n),i),b=l(Math.floor((d-o-s)/n),a),M=l(Math.floor((p+o-s)/n),a);for(let x=b;x<=M;x++)for(let A=g;A<=y;A++)c[x*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const LO=[];function FL(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:LO}function N0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function EO(e,t,n){const o=e/2,r=t/2;let s=t*on.hauteur/2,i=s*on.rapport;i>e*on.largeur/2&&(i=e*on.largeur/2,s=i/on.rapport);const a=[];for(let p=2;p<=on.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,l=p=>1+on.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,l(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<l(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function SO(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let l=0;l<s;l++)for(let f=0;f<r;f++){const d=i+f*o,h=a+l*o,p=l*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[l>0?p-r:-1,f<r-1?p+1:-1,l<s-1?p+r:-1,f>0?p-1:-1]})}return c}function PO(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],l=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)l.push(h),f.push(M);else if(p<=0){const x=p/(p-b);l.push(h,[h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M,r)}else if(b<=0){const x=p/(p-b);l.push([h[0]+(y[0]-h[0])*x,h[1]+(y[1]-h[1])*x]),f.push(M)}h=y,p=b}return[l,f]}function z4(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const V4=(e,t)=>(e+1048576)*2097152+(t+1048576);function TO(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],l=s*c-a*i;t+=l,n+=(s+a)*l,o+=(i+c)*l}return t?[n/(3*t),o/(3*t)]:e[0]}function DO(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),l=Math.ceil((a-i)/t);let f=[];for(let y=0;y<l;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*on.desordre)*t,i+(y+.5+(n()-.5)*on.desordre)*t])}const d=on.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,x=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),x=Math.max(x,Math.floor(P/d));const A=M-y+1,w=x-b+1,C=Array.from({length:A*w},()=>[]);f.forEach(([k,P],S)=>{C[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(S)});const L=[];return f.map((k,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const I=Math.floor(k[0]/d),B=Math.floor(k[1]/d);L.length=0;for(let F=-1;F<=1;F++)for(let R=-1;R<=1;R++){const U=I+F-y,O=B+R-b;if(U<0||O<0||U>=A||O>=w)continue;const W=C[O*A+U];for(const j of W){const Y=f[j];j!==P&&Math.abs(Y[0]-k[0])<=d&&Math.abs(Y[1]-k[1])<=d&&L.push(j)}}L.sort((F,R)=>F-R);let _=z4(S,k);for(const F of L){const R=f[F];if(S.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const U=R[0]-k[0],O=R[1]-k[1];U*U+O*O>4*_*(1+1e-9)+1e-6||([S,T]=PO(S,T,k,R,F),_=z4(S,k))}return{x:k[0],y:k[1],poly:S,nb:T}})};let p=h();for(let y=0;y<on.detente;y++)f=p.map((b,M)=>b.poly.length>=3?TO(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),x=Math.round(b*100);for(let w=-1;w<=1;w++)for(let C=-1;C<=1;C++){const L=m.get(V4(M+w,x+C));if(L&&Math.hypot(L[0]-y,L[1]-b)<.01)return L}const A=[y,b];return m.set(V4(M,x),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((x,A)=>{const w=g(x);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function RO(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function $L(e,t){return Math.max(on.passage*e,2*t+1+2*on.ploieMin)}const IL=e=>e/2-1,xh=3;function J4(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],l=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return l(a,n-e[0])&&l(-c,e[1]-o)&&l(c,r-e[1])}function BO(e,t,n,o,r,s,i,a=on.voronoi){const c=EO(e,t,r),l=o==="voronoi"?DO(c,n*a,r):SO(c,e,t,n),f=l.map(z=>z.poly.length>=3&&c.dedans(z.x,z.y)),d=$L(o==="voronoi"?n*a:n,s),h=(z,Q)=>{const X=l[z],te=X.nb[Q];return te>=0&&!!f[te]&&RO(X,Q)>=d},p=(z,Q)=>{const X=l[z].nb[Q];return X<0||!f[X]},m=new Int32Array(l.length).fill(-1),g=[];l.forEach((z,Q)=>{if(!f[Q]||m[Q]>=0)return;const X=g.length;let te=0;m[Q]=X;for(const ie=[Q];ie.length;te++){const pe=ie.pop();l[pe].nb.forEach((xe,Qe)=>{h(pe,Qe)&&m[xe]<0&&(m[xe]=X,ie.push(xe))})}g.push(te)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,x=-1,A=1/0,w=[[0,0],[0,0]],C=0;if(l.forEach((z,Q)=>{if(!f[Q]||m[Q]!==y)return;const X=z.poly.length,te=ie=>{const[pe,xe]=z.poly[ie],[Qe,Ve]=z.poly[(ie+1)%X];return p(Q,ie)&&xe-Ve>=Math.abs(Qe-pe)&&xe>Ve};for(let ie=0;ie<X;ie++){if(!te(ie)||te((ie-1+X)%X))continue;let pe=ie;for(;te((pe+1)%X)&&(pe+1)%X!==ie;)pe=(pe+1)%X;const xe=z.poly[ie],Qe=z.poly[(pe+1)%X],Ve=xe[1]-Qe[1],ke=IL(n);if(ke<i+2||Ve<2*ke+2||Math.abs(Qe[0]-xe[0])>.6*Ve)continue;const Cn=Math.min(Math.max(z.y,Qe[1]+ke+1),xe[1]-ke-1),_e=(xe[0]+Qe[0])/2+Math.abs(Cn-t/2)*3;if(_e>=A)continue;const Se=ct=>[xe[0]+(Qe[0]-xe[0])*(xe[1]-ct)/Ve,ct],Zt=Se(Cn-ke),en=Se(Cn+ke),Qt=Math.max(Zt[0],en[0])+ke+1;T(z.poly,Qt,Zt[1],en[1])&&S(Q,ie,pe,Math.min(Zt[0],en[0])-.5,Cn-ke-xh,Cn+ke+xh)&&(A=_e,b=Q,M=ie,x=pe,w=[Zt,en],C=Qt)}}),b<0)return null;{const z=l[b],Q=z.poly.length;if(x!==M){const X=[];for(let pe=0;pe<Q;pe++)(M<=x?pe>M&&pe<=x:pe>M||pe<=x)||X.push(pe);const te=X.map(pe=>z.poly[pe]),ie=X.map(pe=>pe===M?-1:z.nb[pe]);M=X.indexOf(M),z.poly=te,z.nb=ie}}const L=new Uint8Array(l.length);L[b]=1;for(const z=[b];z.length;){const Q=z.pop();l[Q].nb.forEach((te,ie)=>{h(Q,ie)&&!L[te]&&(L[te]=1,z.push(te))})}l.forEach((z,Q)=>{L[Q]||(f[Q]=!1)});const k=new Int32Array(l.length).fill(-1),P=[];l.forEach((z,Q)=>{f[Q]&&(k[Q]=P.length,P.push({x:z.x,y:z.y,poly:z.poly,nb:[]}))});function S(z,Q,X,te,ie,pe){for(let xe=0;xe<l.length;xe++){if(!f[xe]||m[xe]!==y)continue;const Qe=l[xe],Ve=Qe.poly.length;for(let ke=0;ke<Ve;ke++)if(!h(xe,ke)&&!(xe===z&&(Q<=X?ke>=Q&&ke<=X:ke>=Q||ke<=X))&&J4(Qe.poly[ke],Qe.poly[(ke+1)%Ve],te,ie,pe))return!1}return!0}function T(z,Q,X,te){return[X+s,(X+te)/2,te-s].every(ie=>kf(z,Q,ie)&&$O(z,Q,ie)>=s)}const I=[];l.forEach((z,Q)=>{if(!f[Q])return;const X=k[Q];P[X].nb=z.nb.map((te,ie)=>h(Q,ie)?k[te]:(te>=0&&f[te]&&te>Q&&I.push({base:[z.poly[ie],z.poly[(ie+1)%z.poly.length]],cases:[X,k[te]]}),-1))});const B=[],_=l[b],F=_.poly[M],R=_.poly[(M+1)%_.poly.length];l.forEach((z,Q)=>{f[Q]&&z.poly.forEach((X,te)=>{!p(Q,te)||Q===b&&te===M||B.push({a:X,b:z.poly[(te+1)%z.poly.length],i:k[Q],pris:!1})})});const U=(z,Q)=>Math.abs(z[0]-Q[0])<.01&&Math.abs(z[1]-Q[1])<.01,O=[F,R];let W=R,j=[R[0]-F[0],R[1]-F[1]];for(let z=0;z<=B.length&&!U(W,F);z++){let Q=null,X=1/0;for(const te of B){if(te.pris||!U(te.a,W))continue;const ie=[te.b[0]-te.a[0],te.b[1]-te.a[1]],pe=Math.atan2(j[0]*ie[1]-j[1]*ie[0],j[0]*ie[0]+j[1]*ie[1]);pe<X&&(X=pe,Q=te)}if(!Q)return null;Q.pris=!0,O.push(Q.b),W=Q.b,j=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]]}if(!U(W,F))return null;O[O.length-1]=F;for(const z of B)z.pris||I.push({base:[z.a,z.b],cases:[z.i,z.i]});const{haut:Y,bas:ee}=Oy(O,w),le=[Y,ee].map(z=>{const[Q,X,te]=z,ie=Math.hypot(X[0]-Q[0],X[1]-Q[1])<on.recolle,[pe,xe]=ie?[X,te]:[Q,X];return xe&&xe[0]-pe[0]<-.5*Math.abs(xe[1]-pe[1])?null:pe});if(!le[0]||!le[1]||(w=[le[0],le[1]],!T(_.poly,C,w[0][1],w[1][1])))return null;{const z=Math.min(w[0][0],w[1][0])-.5,Q=w[0][1]-xh,X=w[1][1]+xh;for(let te=1;te<O.length;te++)if(J4(O[te-1],O[te],z,Q,X))return null}return{cases:P,cote:n,entree:k[b],contour:IO(O,r),bouche:w,xEntree:C,fixes:I,grille:null,creusage:{suite:on.suite,porte:on.porte}}}function FO(e,t,n,o,r,s){const i=n,a=IL(n);if(a<r+2)return null;const c=$L(n,o),l=Math.min(t*aa.hauteur/2,e*aa.largeur/2),f=Math.max(2,Math.floor(l/i-aa.coeur)),d=R=>(aa.coeur+R-1)*i,h=[1,aa.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,W=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>aa.dedouble*i&&W>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,x=2*Math.PI/m,A=Math.PI-x/2,w=R=>A+(R%m+m)%m*x,C=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},L=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],k=(R,U,O)=>{const W=Math.max(2,Math.ceil((O-U)*x*R/4)),j=w(U),Y=[C(R,U)];for(let ee=1;ee<W;ee++)Y.push(L(R,j+(O-U)*x*ee/W));return Y.push(C(R,O)),Y},P=d(f+1),S=Math.asin(a/P),T=L(P,Math.PI-S),I=L(P,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((x/2-S)*P/4)),U=w(0),O=w(1),W=[C(P,0)];for(let j=1;j<R;j++)W.push(L(P,U+(Math.PI-S-U)*j/R));W.push(T,I);for(let j=1;j<R;j++)W.push(L(P,Math.PI+S+(O-Math.PI-S)*j/R));return W.push(C(P,1)),W},_=[];{const R=d(1),U=y(1),O=Array.from({length:aa.premier},(W,j)=>k(R,j*U,(j+1)*U));_.push({x:b,y:M,poly:O.map(W=>W[0]),nb:O.map((W,j)=>g(1,j)),arcs:O,fin:O.flatMap(W=>W.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),W=d(R),j=d(R+1);for(let Y=0;Y<U;Y++){const ee=Y*O,le=ee+O,z=[],Q=[],X=[];if(R===f){const Qe=R===f&&Y===0?B():k(j,ee,le);z.push(Qe[0]),Q.push(-1),X.push(Qe)}else{const Qe=h[R+1]/U,Ve=y(R+1);for(let ke=0;ke<Qe;ke++){const Cn=k(j,ee+ke*Ve,ee+(ke+1)*Ve);z.push(Cn[0]),Q.push(g(R+1,Y*Qe+ke)),X.push(Cn)}}z.push(C(j,le)),Q.push(g(R,Y+1)),X.push(null),z.push(C(W,le)),Q.push(R===1?0:g(R-1,Math.floor(Y*h[R-1]/U))),X.push(k(W,ee,le).reverse()),z.push(C(W,ee)),Q.push(g(R,Y-1)),X.push(null);const te=[];z.forEach((Qe,Ve)=>{const ke=X[Ve];ke?te.push(...ke.slice(0,-1)):te.push(Qe)});const ie=w(ee)+O*x/2,[pe,xe]=L((W+j)/2,ie);_.push({x:pe,y:xe,poly:z,nb:Q,arcs:X,fin:te})}}const F=[];for(let R=0;R<m;R++){const U=_[g(f,R)].arcs?.[0];F.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:_,cote:n,entree:g(f,0),contour:F,bouche:[I,T],xEntree:Math.max(I[0],T[0])+a+1,fixes:[],grille:null}}function $O(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[l,f]=Sd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function IO(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],l=e[a],f=e[(a+1)%n],d=(l[0]-c[0])*(f[1]-l[1])-(l[1]-c[1])*(f[0]-l[0]),h=(l[0]-c[0])*(f[0]-l[0])+(l[1]-c[1])*(f[1]-l[1]);return Math.abs(d)<1e-6*Math.hypot(l[0]-c[0],l[1]-c[1])*Math.hypot(f[0]-l[0],f[1]-l[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function _O(){const e=MO();if(e)return e;const t=u.width,n=u.height,o=tt.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-He,xD:t+He}}let sp=0;const Ny=(e,t,n)=>e+(t-e)*n,qO=(e,t,n)=>{const o=J((n-e)/(t-e),0,1);return o*o*(3-2*o)},kt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Wl=e=>e.cote==="bleue"?-1:1;function OO(e){const t=J(e,0,1);return J(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function UO(e){let t=Hl(e);const n=eM(t,u.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=tM(t,n),o++;return Math.max(1,o)}function Xv(e){if(e.cote==="bleue")return e.bord0+u.dlXG+He;const t=u.dlLab,n=u.width+He;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+u.dlS)):e.bord0}function oc(e,t,n){if(t<e.arc){const o=-Math.PI/2+Wl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function ll(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function NO(e,t){return qO(e.necrose,e.cede,t)}function _L(e,t,n){return t>=Le.jonction||n>=e.cede?0:NO(e,n)*(1-t/Le.jonction*.6)}function QO(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=u.dlFilD,l=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:l-Le.necrose,cede:l,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=oc(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=J(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(kt(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function jO(e){if(u.dlFils=[],u.dlGrains=[],u.dlFilT=0,u.dlFilD=UO(e),u.dlRetrait={bleue:!1,rouge:!1},sp=u.dlS,Z())return;const t=_O();for(const n of["bleue","rouge"]){const o=u.coudes[n];o.a<1||o.e<1||(u.dlFils.push(QO(n,t,e)),u.dlRetrait[n]=!0,u.coudes[n]={a:0,e:0,v:1})}}function GO(){u.dlFils=[],u.dlGrains=[],u.dlRetrait={bleue:!1,rouge:!1}}function zm(e){u.dlGrains.length<Le.grains&&u.dlGrains.push(e)}function W4(e,t,n){zm({k:"fibre",cote:e.cote,x:t-Wl(e),y:n,vx:-Wl(e)*kt(15,65)/60,vy:kt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function qL(e,t,n,o,r){const s=Math.round(kt(30,42));zm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:kt(.6,1.3)})}function Qy(e,t,n,o){zm({k:"cendre",cote:e.cote,x:t,y:n,vx:kt(o?-30:-18,o?30:18)/60,vy:(kt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:kt(.45,1)})}function zO(e,t,n,o){const r=Math.round(kt(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;zm({k:"cendre",cote:e.cote,x:t,y:n,vx:kt(-6,6)/60,vy:(kt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:kt(.5,1.1),tient:r,suit:o})}function jy(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)OL(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Wl(e):-Wl(e);s.px=s.x-a*Le.fouet*i*n}}function OL(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+kt(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function VO(e,t,n){const o=u.height,r=u.dlS,s=Xv(e),i=t.xPente-Dd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*J(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=J((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),l=a>=t.xBouche?t.milieu:Ny(Pd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Ny(Td(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,J(e.arc+l-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,J(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&OL(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,jy(e,n))}function JO(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(kt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(kt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Ny(Le.defaitMin,Le.defaitMax,J(i,0,1))*kt(.85,1)}}function WO(e,t){const n=u.dlS,o=u.dlXG,r=u.width+He,s=[],i=[];if(t){const{haut:l,bas:f}=t.enroule;for(const p of[l,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=l[l.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=u.height,c=e.xPente-Dd(e)-4;for(let l=c;l<e.xBouche;l+=4){const f=Math.min(l+4,e.xBouche);for(const d of[Pd,Td]){const h=d(e,a,l),p=d(e,a,f);h!==null&&p!==null&&i.push([[l,h],[f,p]])}}for(const[l,f]of i){let[d,h]=[l[0]+n,l[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function HO(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const l=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return l>=0&&l<=1&&f>=0&&f<=1?l:-1}function YO(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=sp-u.dlS;let s=-1,i=[0,0],a=!0;const c=u.dlLab,l=u.width+He;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<l&&kf(c.tour,d.x-u.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of WO(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(HO([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?zO(e,y+kt(-1.2,1.2),b+kt(-1.2,1.2),a):Qy(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=kt(10,50)/60;qL(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function XO(e,t,n){const o=e.pts.length-1,r=Wl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,l=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(ll(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,C]=h.ph;g+=Le.tord*(Math.sin(7.3*l+A)+.7*Math.sin(12.9*l+w)),y+=Le.tordY*Math.sin(9.1*l+C)}const b=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*b,x=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=x+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*_L(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,x=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*x,m.y-=b*x):(p.x+=y*x/2,p.y+=b*x/2,m.x-=y*x/2,m.y-=b*x/2)}for(let h=1;h<=o;h++){const p=me(e,h);ll(e,h,t)?[p.x,p.y]=oc(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(ll(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);ll(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function KO(e,t,n){const o=Xv(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*OO(t/Math.max(1,Le.decolle*u.dlFilD)),e.sHaut>=e.long&&jy(e,t)):n?VO(e,n,t):jy(e,t),e.lache<0)){const[s,i]=oc(e,e.sHaut,o);if(e.sHaut>0&&W4(e,s,i),e.sBas<e.long){const[a,c]=oc(e,e.sBas,o);W4(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&JO(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(XO(e,t,o),e.cote==="rouge"&&n&&YO(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*Le.jonction));qL(e,s.x,s.y,kt(-18,18)/60,kt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,l=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Qy(e,c,l,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Qy(e,c,l,!0)}}function ZO(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function eU(){if(u.dlFils.length===0&&u.dlGrains.length===0)return;u.dlFilT++;const e=u.dlFilT,t=u.dlPlan;for(const r of u.dlFils)KO(r,e,t);u.dlFils=u.dlFils.filter(r=>!ZO(r,e));const n=u.dlS-sp;sp=u.dlS;const o=u.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Vm=6,UL=Math.PI/6,H4=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function Zh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Y4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function X4(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function NL(e,t,n,o,r){const s=Y4(e,t,n),i=Y4(e,t,o),a=X4(e,t,n),c=X4(e,t,o),l=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/l,p=(f*a[1]-d*a[0])/l,m=3*(o-n),g=Math.abs(l)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(l,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let x=0;x<=b;x++){const A=x/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Kv(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const tU=Math.PI/9;function ip(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,l]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-l),a===0||a===e.length-1||o.has(a)||(s+=Kv(e[a-n],e[a],e[a+n]),s>tU))break}return r}function K4(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Kv(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=Zh(e),c=a[a.length-1],l=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(ip(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(ip(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)l.push(e[f++]);for(l.push(...NL(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)l.push(e[f++]);return l}function Z4(e,t,n=Vm){const o=Zh(e),r=Zh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,l=new Set([c]),f=Math.min(n,s/2,i/2,ip(a,c,-1,l),ip(a,c,1,l));if(!(f>0))return[[...e],[...t]];const d=Zh(a),h=NL(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const ew=()=>!1;function nU(e,t=Vm,n=!1,o=UL,r=ew,s=ew){const i=[];for(const a of e){const c=i[i.length-1];(!c||!H4(c,a))&&i.push(a)}if(n){for(;i.length>2&&H4(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const l=i[a],f=i[(a+1)%i.length],d=[(l[0]+f[0])/2,(l[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return K4([d,...h,d],t,o,r,s)}return i.length<3?i:K4(i,t,o,r,s)}const oU=.12,tw=.14;function nw(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function QL(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function rU(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,l]=e[s+1],f=c-i,d=l-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function sU(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=rU(QL(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const l=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*l,p=d*i+h*a;if(p<0){const m=l*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-tw,Math.min(tw,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*oU}}}const He=.75,vr=e=>{const t=J(e,0,1);return t*t*(3-2*t)};function rc(){return re.boule+.75}function iU(e){return Math.max(0,(e-2*rc()-1)/2)}function aU(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),l=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+He,xPente:Math.min(l-n,Math.max(n,e*re.pente)),xGoulot:l,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function ow(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=N0(n.contour.flatMap(d=>d.base)),l=Math.min(o[0],r[0]),f=Math.min(l,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+He,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:l,xEntree:n.xEntree}}const cU=["rectangle","grille","voronoi","rond"];function lU(e,t=qe){const n=cU.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*uU(e,t,n,o,r){if(o==="rond"){const i=FO(e,t,n,rc(),Be,r);if(i)return{plan:ow(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=BO(e,t,n,o,r,rc(),Be);if(a)return{plan:ow(e,t,a),forme:a};yield}const s=aU(e,t,n);return{plan:s,forme:kO(s)}}let jL=null;function $le(e){jL=e}function Pd(e,t,n){return n>=e.xBouche?null:GL(e,n,t/2-e.demi,e.milieu-e.g)}function Td(e,t,n){return n>=e.xBouche?null:GL(e,n,t/2+e.demi,e.milieu+e.g)}function Dd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function GL(e,t,n,o){const r=Dd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,l,f)=>c+l*(t-a)+(f-l)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Pl=e=>1<<e;function Zv(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function rw(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Zv(e,s))e.ouvert[s]&Pl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function sc(e,t){const n=e.cases[t];return[n.x,n.y]}function fU(e,t){return Zv(e,t).filter(([,n])=>e.ouvert[t]&Pl(n)).length}function dU(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),l=new Uint8Array(a),f=[i];for(l[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],S=Zv(e,P).filter(([B])=>!l[B]);if(!S.length){f.splice(k,1);continue}const[T,I]=S[Math.floor(t()*S.length)];c[P]=c[P]|Pl(I),c[T]=c[T]|Pl(s[T].nb.indexOf(P)),l[T]=1,f.push(T)}const d=rw({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&fU({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=rw({cases:s,ouvert:c},p),g=Uy(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,x]=N0(g),A={x0:y,y0:b,x1:M,y1:x},w=Oy(g,e.bouche);let C=e.cote;s.forEach((k,P)=>{k.poly.forEach((S,T)=>{if(!(c[P]&Pl(T)))return;const I=k.poly[(T+1)%k.poly.length];C=Math.min(C,Math.hypot(I[0]-S[0],I[1]-S[1]))})});const L={cases:s,cote:e.cote,ploie:iU(C),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:dg(s.map(k=>N0(k.fin??k.poly)),A,e.cote,0),seauxMurs:dg([],A,e.cote,0),grille:e.grille,joints:[]};return L.murs=gU(L,e.fixes,t),L.joints=hU(L.murs,g),e.grille||(L.contour=mU(e.contour,L.joints),L.enroule=Oy(Uy(L.contour.map(k=>k.base),L.contour.map(k=>k.rebours)),e.bouche)),L.seauxMurs=dg(L.murs.map(k=>N0(k.base)),A,e.cote,2*rc()+L.ploie),L}function hU(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,l]=t[s],[f,d]=Sd(i,a,c,l,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function pU(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function zL(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function mU(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,l=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&l.push([p,h])}if(!l.length){n.push(o);continue}l.sort((h,p)=>h[0]-p[0]);const f=[r,...l.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function gU(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[l,f]=sc(e,e.entree),[d,h]=sc(e,e.sortie),p=[],m=(g,y,b)=>{const[M,x]=b[0],[A,w]=b[b.length-1],L=Math.hypot(M-l,x-f)<=Math.hypot(A-l,w-f)?b:[...b].reverse(),[k,P]=L[0],[S,T]=L[L.length-1];p.push({base:L,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Pl(M))return;const x=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[x,A];m(y,b,x[0]<A[0]||x[0]===A[0]&&x[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function ic(e,t,n,o,r,s=8){const[i,a]=e[0],[c,l]=e[e.length-1],f=c-i,d=l-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+l)/2,M=Math.sin(.018*y+.011*b+o*.006),x=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*x+.2*T)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=A(S);w.push([i+f*S+p*T,a+d*S+m*T])}return w}const C=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[I,B]=e[P];C.push(C[P-1]+Math.hypot(I-S,B-T))}const L=C[C.length-1];let k=1;for(let P=0;P<=s;P++){const S=P/s,T=S*L;for(;k<e.length-1&&C[k]<T;)k++;const[I,B]=e[k-1],[_,F]=e[k],R=Math.hypot(_-I,F-B)||1,U=P===s?1:(T-C[k-1])/R,O=A(S);w.push([I+(_-I)*U-(F-B)/R*O,B+(F-B)*U+(_-I)/R*O])}return w}function Rd(){if(u.dlChronoMax<=0)return 0;const e=1-u.dlChrono/u.dlChronoMax;return Math.pow(J((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function VL(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,l=J(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+l*i,d=o+l*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function sw(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],l=VL(e,t,s,i,a,c);l&&o(l)}}function JL(e){return Math.ceil(Gm(e)/4)}function yU(e,t,n,o,r){const s=rc(),i=e.ploie,a=FL(e.seauxMurs,t.x,t.y);for(const c of e.contour)sw(t,s,ic(c.base,c.graine,n,o,i,JL(c.base)),r);for(const c of a){const l=e.murs[c];sw(t,s,ic(l.base,l.graine,n,o,i),r)}bU(e,t,s)}function bU(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=Sd(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=kf(o,t.x,t.y);if(c&&i>=n)return;const[l,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+l*n,t.y=s[1]+f*n}}function xU(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,yU(e,i,r,s,([l,f])=>{const d=i.vx*l+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*l,i.vy-=(1+re.rebond)*d*f)});return i}function Ia(e){return e.cote*.42}function vU(e,t,n){const[o,r]=sc(e,e.sortie);return Math.hypot(t-o,n-r)<Ia(e)}function ap(e,t,n){const o=e.ploie,r=e.contour,s=r.map(l=>ic(l.base,l.graine,t,n,o,JL(l.base))),i=s.length,a=(l,f)=>f?[...l].reverse():l,c=l=>l.rebours?[...l.base].reverse():l.base;for(let l=0;i>1&&l<i;l++){const f=(l+1)%i,d=r[l],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(zL(e,g[0],g[1])||Kv(p[p.length-2],g,m[1])<=UL)continue;if(d.rebours&&h.rebours){[s[f],s[l]]=Z4(s[f],s[l]);continue}const[y,b]=Z4(a(s[l],d.rebours),a([...s[f]],h.rebours));s[l]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function WL(e,t,n){return Uy(ap(e,t,n),e.contour.map(o=>o.rebours))}function HL(e,t,n){const o=re.sortie,r=Ia(e);if(n<o.effaceFin){const[a,c]=sc(e,e.sortie),l=J((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-l*l*l),tourne:n*.06+l*l*l*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=J((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*vr((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=J((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=J((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=J((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Jm(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),l=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,l*a,f*i*a,f*a*a+c,-l*i,-l*a,l*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return MU(h)}function MU(e){const t=l=>e[l],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function wU(e,t,n){return t+n>=e.xGoulot}function AU(){if(u.dlPhase==="calme"||u.dlPhase==="arrivee"){const e=u.dlCalmT+(u.dlPhase==="arrivee"?u.dlT:0);return vr(Math.min(1,e/re.paniqueMonte))}return 0}function CU(e){return e.xEntree-rc()+.5}function YL(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,l=Math.max(Math.min(r,c),o+i),f=l-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Pd(e,t,f+m),y=Td(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=J(s,d+i,Math.max(d+i,h-i));return[l,p]}function eM(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function tM(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Bd(e){const t=1-u.dlS/Hl(e);return J((t-.45)/.5,0,1)}function XL(e,t){return vr((e-.1-.6*t)/.3)}function kU(){u.dlPhase="calme",u.dlT=0,u.dlCalmT=0,kn=null,Ac(),Um()}let kn=null;function LU(){const e=u.width,t=u.height;if(kn&&(kn.W!==e||kn.H!==t)&&(kn=null),!kn){const n=D1("formeDedale"),o=jL??lU(u.dlForme,n),r=D1("dedale");kn={W:e,H:t,forme:o,rng:r,essais:uU(e,t,KL(re.cases),o,r),trace:null}}if(!kn.trace){const n=kn.essais.next();return n.done&&(kn.trace=n.value),!1}return!0}function KL(e){return e[Math.min(u.dlCompte,e.length-1)]}function EU(){const e=LU(),t=u.width;let n=!!u.relic||!!u.braise||u.slowActive||u.bouOn||u.bouPop>=0||u.rebuildT>0;for(const s of u.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){u.dlCalmT=0;return}if(u.dlCalmT++,u.dlCalmT<re.blanc||!e||!kn?.trace)return;const{plan:o,forme:r}=kn.trace;u.dlForme=kn.forme,u.dlPlan=o,u.dlLab=dU(r,kn.rng),kn=null,u.dlPhase="arrivee",u.dlT=0,u.dlLock=!0,u.dlS=Hl(o),u.dlXG=-He,u.dlBoule=0,u.dlEchelle=1,u.dlVx=0,u.dlVy=0,u.dlJeuT=0,u.dlChronoMax=Math.round(KL(re.chrono)*60),u.dlChrono=u.dlChronoMax,jO(o)}function Hl(e){return u.width+He-e.xPente+Dd(e)+10}function Fd(e){const t=u.dlLab;u.dlPhase="none",u.dlLock=!1,u.dlLab=null,GO(),u.dlPlan=null,u.dlBoule=0,u.dlEchelle=1,u.dlDebris=[],u.dlVx=0,u.dlVy=0,u.dlChrono=0,u.dlChronoMax=0,u.dlCompte++,bd(u,"dl"),u.spawnTimer=Math.max(u.spawnTimer,60),u.lookX=1,u.lookY=0,(!e||!t)&&(u.birdX=u.width/3,u.birdY=u.height/2,u.rebuildT=xC,u.invulnTimer=90)}function SU(e){(u.dlBoule>0||PU(u.dlS,eM(Hl(e),u.currentSpeed))<=re.mue+re.roulade||wU(e,u.birdX-u.dlS,Be))&&ZL()}function PU(e,t){let n=0;for(;e>0&&n<1e4;)e=tM(e,t),n++;return n}function ZL(){const e=u.dlBoule+1/re.mue;u.dlBoule=e>1-1e-9?1:e}function TU(){return Be+(rc()-Be)*u.dlBoule}function DU(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),l=d=>d>=e.xBouche?e.milieu-e.g:Pd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Td(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,l(d),h+n,l(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function RU(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const l=Math.hypot(c.vx,c.vy);l>re.vMax&&(c.vx*=re.vMax/l,c.vy*=re.vMax/l);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,x,A]of DU(e,t,n,o,c.x,a)){const w=VL(c,a,b,M,x,A);w&&f(w)}const[h,p]=YL(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function BU(e,t,n,o){const r=u.birdX,s=u.birdY;SU(e);const i=TU();if(u.dlBoule>0){const a=o>1?1/o:1,c=RU(e,u.height,u.dlS,u.dlXG,{x:r,y:s,vx:u.dlVx,vy:u.dlVy},t*a,n*a,i);u.birdX=c.x,u.birdY=c.y,u.dlVx=c.vx,u.dlVy=c.vy,u.dlRot=Jm(u.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=Li*Math.min(1,o);u.birdX+=t/o*a,u.birdY+=n/o*a}[u.birdX,u.birdY]=YL(e,u.height,u.dlS,u.dlXG,u.birdX,u.birdY,i),u.dlVx=u.birdX-r,u.dlVy=u.birdY-s}function FU(e,t,n){if(u.dlPhase==="none"){!u.injecting&&!Cv(u)&&(u.dlTimer--,u.dlTimer<=0&&kU());return}if(u.dlPeurT++,u.dlPhase==="calme"){EU();return}const o=u.dlPlan,r=u.dlLab;if(!o||!r){Fd(!1);return}u.dlT++;const s=u.dlT;if(u.dlPhase==="arrivee"){u.dlS=tM(u.dlS,eM(Hl(o),u.currentSpeed));const i=1-u.dlS/Hl(o);u.dlXG=-He+(CU(o)+He)*i,BU(o,e,t,n),u.dlS<=0&&(u.birdX=Math.max(u.birdX,o.xEntree),u.dlPhase="jeu",u.dlT=0,u.dlJeuT=0,u.dlBoule=Math.max(u.dlBoule,1/re.mue));return}if(u.dlJeuT++,u.dlPhase==="jeu"){ZL(),u.dlChrono=Math.max(0,u.dlChrono-1);const i=n>1?1/n:1,a=u.birdX,c=u.birdY,l=xU(r,{x:a,y:c,vx:u.dlVx,vy:u.dlVy},e*i,t*i,Rd(),u.dlJeuT);if(u.birdX=l.x,u.birdY=l.y,u.dlVx=l.vx,u.dlVy=l.vy,u.dlRot=Jm(u.dlRot,l.x-a,l.y-c,re.boule),vU(r,u.birdX,u.birdY)){const d=Math.ceil(u.dlChrono/60)*re.prime;u.souffle+=d,d>0&&u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${d}`,life:60,col:""}),u.dlPhase="porte",u.dlT=0,u.dlVx=0,u.dlVy=0}else u.dlChrono<=0&&(u.dlPhase="effondre",u.dlT=0,u.dlVx=0,u.dlVy=0);return}if(u.dlPhase==="porte"){const[i,a]=sc(r,r.sortie);u.birdX+=(i-u.birdX)*.25,u.birdY+=(a-u.birdY)*.25,u.dlEchelle=1-vr((s/re.porte-.05)/.4),s>=re.porte&&(u.dlPhase="teleporte",u.dlT=0,u.dlBoule=1,u.dlEchelle=0,u.birdX=i,u.birdY=a,qU(r));return}if(u.dlPhase==="teleporte"){OU(r,s);return}$U(s)}function $U(e){const t=Br;if(e===t.detache&&(wk()||(u.lives--,u.lives>0&&u.coups++),_I(u.lives<=0,u.birdX)),!(e<t.detache||u.lives>0)){nM(e),e>=t.finPartie&&(u.lives=0,ji(),Fd(!1),Cc.onDeath());return}e>=t.detache&&!Z()&&u.porteur?IU(e):_U(e)}function IU(e){const t=Br,n=u.porteur;if(!n)return;const{width:o,height:r}=u;for(;n.t<e;)Pk(n,o,r);if(e<t.accroche){nM(e);return}const[s,i]=BI(n,o,r);e>t.accroche&&(u.dlRot=Jm(u.dlRot,s-u.birdX,i-u.birdY,re.boule)),u.birdX=s,u.birdY=i,u.dlVy=0,u.dlEchelle=i>r+re.boule*3?0:1,e>=mi.mue&&(u.dlBoule=Math.max(0,1-(e-mi.mue)/t.formation)),e>=mi.mueFin&&(u.lookX=0,u.lookY=-1),e>=mi.vol&&Fd(!0)}function _U(e){const t=Br.repli;if(e<t.remonte){nM(e);return}u.dlEchelle=1,Rm(),e>=t.mue&&(u.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Fd(!0)}function nM(e){e<=re.effondre||u.dlEchelle===0||(u.dlVy+=.28,u.birdY+=u.dlVy,u.birdY>u.height+re.boule*3&&(u.dlEchelle=0,u.dlVy=0))}function qU(e){const t=Rd(),n=u.dlJeuT,o=e.ploie;u.dlDebris=[...ap(e,t,n).map((r,s)=>nw(r,e.contour[s].chute)),...e.murs.map(r=>nw(ic(r.base,r.graine,t,n,o,10),r.graine))]}function OU(e,t){const n=re.sortie,o=HL(e,u.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+He+.5}:null;for(const a of u.dlDebris)sU(a,r);u.dlDebris=u.dlDebris.filter(a=>a.y<u.height+400);const s=Ia(e)+6,i=u.height/2;if(t<n.crache)u.dlEchelle=0,t>=n.revient&&(u.birdX=s,u.birdY=i);else if(t<n.mue){const a=J((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let l=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(l-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),u.dlRot=Jm(u.dlRot,c-u.birdX,0,re.boule),u.birdX=c,u.birdY=l,u.dlEchelle=.35+.65*(1-(1-J(a/.35,0,1))**3)}else u.birdX=s+n.portee,u.birdY=i,u.dlEchelle=1,u.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Fd(!0)}const Wm=-1,eE=-2,iw=new WeakMap;function Gi(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function UU(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const vh=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function NU(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[l,f]=Sd(s,i,a,c,t,n);o=Math.min(o,Math.hypot(l-t,f-n))}return o}function QU(e,t){const n=t[0],o=t[t.length-1],r=UU(t);for(const a of FL(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,l=c[0],f=c[c.length-1];if(vh(l,n)&&vh(f,o)||vh(l,o)&&vh(f,n))return a}let s=eE,i=.05;return e.contour.forEach((a,c)=>{const l=NU(a.base,r);l<i&&(i=l,s=e.murs.length+c)}),s}function jU(e,t){const n=Gm(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let l=1;l<e.length;l++){const[f,d]=e[l-1],[h,p]=e[l],m=Math.hypot(h-f,p-d);if(c<=m||l===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,l]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-l),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function tE(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Gi(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,l]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(l-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function nE(e,t,n,o){const r=tE(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function oE(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function rE(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function aw(e,t,n){const o=Gi(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const GU=.7;function cw(e,t,n){const o=Gi(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>GU*Math.abs(i-r)}function $d(e){const t=iw.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(l=>({base:l.base,graine:l.graine,rang:l.rang,bord:!1,n:10}));for(const l of e.contour)s.push({base:l.base,graine:l.graine,rang:0,bord:!0,n:Math.ceil(Gm(l.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([l,f])=>(l===i.x0||l===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((l,f)=>{const d=l.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Wm:QU(e,Gi(l,b));a.bords.push(h);const p=l.fin??l.poly;let m=0;p.forEach(([b,M],x)=>{const[A,w]=p[(x+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=N0(p);a.gauche[f]=g,a.droite[f]=y});const c=l=>{const[f,d]=l[0],[h,p]=l[l.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((l,f)=>(c(l.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((l,f)=>{const d=s[e.murs.length+f],[h,p]=l.base[0],[m,g]=l.base[l.base.length-1],y=l.rebours?h-m:m-h,b=l.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((l,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=nE(l,l.x,l.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:jU(Gi(l,h[1].k),1.5),yc:h[1].y})}),iw.set(e,a),a}function Id(){return u.dlPhase==="teleporte"?u.dlT:u.dlPhase==="effondre"?Math.max(0,u.dlT-re.effondre):0}function lw(){const e=u.dlPlan;if(!e||!u.dlLab)return!1;switch(u.dlPhase){case"arrivee":return Bd(e)>0;case"jeu":case"porte":return!0;case"effondre":return Id()===0;default:return!1}}function Hm(){const e=u.dlPlan;if(!e||!u.dlLab)return 0;switch(u.dlPhase){case"arrivee":return vr(Bd(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-vr(Id()/(Tn.retombee*60));default:return 0}}function zU(){const e=u.dlLab,t=Hm();if(!e||t<=0)return null;const n=u.dlPhase==="arrivee"?u.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=$d(e),l=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||kf(l,f-n,d)||kf(l,f-n,d-h))}}const Mh=0,Gy=1,h0=2,Tl=3,Sr=Tn.gouttes*2,VU=169,uw=1.2,JU=.035;function sE(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const iE=(()=>{const e=sE(53);return Array.from({length:Sr},()=>({l:4+e()*5,v:e()}))})();function WU(){return{lab:null,alea:sE(4321),x:new Float32Array(Sr),y:new Float32Array(Sr),al:new Float32Array(Sr),mode:new Uint8Array(Sr).fill(Tl),dir:new Int8Array(Sr),cible:new Float32Array(Sr),ici:new Int16Array(Sr),bord:new Int16Array(Sr)}}function aE(e){return Math.min(Sr,Math.round(Tn.gouttes*e.cases.length/VU))}function cE(e,t,n,o){return ic(e.base,e.graine,t,n,o,e.n)}function lE(e,t,n,o,r,s,i){const[a,c]=e.base[0],[l,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=cE(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(l-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],x=h[b+1][1];return M+(x-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,x]=h[g];if(y<=t==M<=t)continue;const A=b+(x-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:oE(h,t)}function uE(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(aw(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Wm)return null;const l=s.nb[c],f=e.cases[l],d=t.sens[l],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return aw(f,p,d)?{i:l,k:p,passe:!0}:null}function HU(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(cw(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const x=uE(e,t,y.i,y.k,g);if(!x)return null;const A=e.cases[x.i];if(cw(A,x.k,g))return null;x.passe&&b++;const w=t.bords[x.i]?.[x.k];if(w===Wm)return{d:b,ligne:Gi(A,x.k)};if(w===eE)return null;y=x}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const l=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=l?a:c,[d,h]=YU(f.ligne,l?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:l?-1:1,x:d+m+r()*(p-2*m)}}const fw=1.5;function YU(e,t){const[n,o]=rE(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[l,f]=r[c-1],[d,h]=r[c];if(h>=i-fw){a=d;continue}a=f===h?l:l+(d-l)*(i-fw-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function dw(e){e.lab=null,e.mode.fill(Tl),e.al.fill(0)}function XU(e){const t=u.dlLab;if(!t){e.lab&&dw(e);return}e.lab!==t&&(dw(e),e.lab=t);const n=Hm(),o=Id()>0,r=$d(t),{cases:s}=t,i=aE(t),a=Rd(),c=u.dlJeuT,l=t.ploie,f=l+2,d=new Map,h=(p,m,g)=>lE(r.traits[p],m,g,a,c,l,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+iE[p].v*.8)*Tn.chute;if(m===Tl){if(n<=0||o||e.alea()>JU)continue;const M=Math.floor(e.alea()*s.length),x=r.gauche[M],A=r.droite[M]-x,w=Math.min(3,A/4),C=x+w+e.alea()*(A-2*w),L=tE(s[M],C)[0];if(!L)continue;const k=r.bords[M]?.[L.k];e.ici[p]=M,e.x[p]=C,e.y[p]=(k>=0?h(k,C,L.y):L.y)+2,e.mode[p]=Mh,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Tl:Mh;continue}if(m===Mh){const M=e.x[p];let x=e.y[p]+y;const A=nE(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=h0;else{const w=r.bords[b]?.[A.k];if(w>=0){const C=h(w,M,A.y)-uw;if(x>=C){x=C;const L=HU(t,r,b,A.k,e.alea);L?(e.mode[p]=Gy,e.dir[p]=L.dir,e.cible[p]=L.x,e.bord[p]=A.k):e.mode[p]=h0}}else x>=A.y&&(w===Wm?e.ici[p]=s[b].nb[A.k]:e.mode[p]=h0)}e.y[p]=x,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Gy){const M=e.dir[p],x=e.x[p]+M*Tn.glisse;let A=b,w=e.bord[p],C=!1;for(let L=0;L<32;L++){const[k,P]=rE(Gi(s[A],w));if(M<0?x>=k:x<P)break;const S=uE(t,r,A,w,M);if(!S){C=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=x,C)e.mode[p]=h0;else{const L=r.bords[A]?.[w];L>=0&&(e.y[p]=h(L,x,oE(Gi(s[A],w),x))-uw);const k=e.cible[p];(M>0?x>=k:x<=k)&&(e.mode[p]=Mh)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Tl)}}}function KU(e){const t=u.dlPhase==="arrivee";return{arrive:t,f:t?Bd(e):1,s:t?u.dlS:0,tau:Id(),mol:Rd(),q:u.dlJeuT,reduit:Z()}}const hw=14;function ZU(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Gm(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[l,f]=e[i],d=Math.hypot(l-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(l-a)*h,c+(f-c)*h]),s}s.push([l,f]),r-=d}return s}function eN(e,t){const n=$d(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:XL(t.f,a.rang);d>.001&&i.push(ZU(a.base,d));continue}const c=cE(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const l=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=hw*(1-Math.exp(-l/hw));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const fE=5;function tN(e,t,n,o){const r=$d(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:l})=>{const f=e.cases[i],d=t.tau>0?l:lE(a,f.x,l,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+Tn.respire*.35*Math.sin(n*.021+i*1.7),p=Tn.brumeHaut*e.cote*h*(1-o/fE),m=d-l;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function nN(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,l=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*l])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[WL(e,t.mol,t.q)]}const Fn=16,hg=8,pg=4;let rs=null;function oN(e,t){if(!rs){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;rs={c:n,x:o}}return(rs.c.width!==e||rs.c.height!==t)&&(rs.c.width=e,rs.c.height=t),rs.x}function Wu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,l]=r[a];e.lineTo(c+n,l+o)}}}function rN(e,t){const n=u.dlLab,o=u.dlPlan,r=Hm();if(!n||!o||r<=.001)return;const s=$d(n),i=KU(o),{arrive:a,tau:c,reduit:l}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?WL(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:nN(n,i))Wu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?vr(c/(Tn.retombee*60)):0,M=l?1:1+(Tn.resserre-1)*(1-r),x=Tn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/Tn.flou,C=Math.ceil((h+2*Fn)*w),L=Math.ceil((p+2*Fn)*w),k=oN(C,L);if(!k||!rs)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,C,L),k.setTransform(w,0,0,w,(Fn-f)*w,(Fn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),Wu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:S,debout:T}=eN(n,i);for(let B=0;B<hg;B++){const _=(B+1)*x/hg;k.globalAlpha=.04+.42*(1-B/hg),k.lineWidth=_,Wu(k,S,0,_/2),k.stroke()}for(let B=0;B<pg;B++){const _=(B+1)*x*.5/pg;k.globalAlpha=(.06+.5*(1-B/pg))*Tn.debout,k.lineWidth=_,Wu(k,T,-_/2,0),k.stroke()}for(let B=0;B<fE;B++)k.globalAlpha=Tn.brume*.24*(a?r:1),Wu(k,tN(n,i,t.image,B)),k.fill();P&&k.restore();const I=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,_)=>I.addColorStop(_/Math.max(1,t.teintes.length-1),B)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=I,k.fillRect(f-Fn,d-Fn,h+2*Fn,p+2*Fn),e.globalAlpha=A,e.drawImage(rs.c,0,0,(h+2*Fn)*w,(p+2*Fn)*w,m+f-Fn+i.s,g+d-Fn,h+2*Fn,p+2*Fn),e.globalAlpha=1}function sN(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Id()>0?1:Hm();if(a<=0)return;const c=aE(s),l=n+(u.dlPhase==="arrivee"?u.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Tl||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+l,y=t.y[p]+o,b=iE[p].l;e.moveTo(g,y),t.mode[p]===Gy?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===h0?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(Tn.encreGouttes*a*d/f),e.stroke())}}const mg=2026,iN=7e3,aN=2200,wh=1500,pw=10,Dl=.4,cN=2,lN=8e6;function uN(e,t,n){return n*Dl+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function fN(e,t,n){const o=e*2*t*(1+2*Dl),r=Math.min(cN,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(lN/o)):r}function*dN(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Dl),i=fN(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const l=ur(mg),f=()=>(l()+l()+l()+l()-2)/2;c.fillStyle=Re.fond,c.fillRect(0,0,r,s);const d=(b,M,x,A,w)=>{for(const C of[0,-s,s])if(!(C&&(M+C+x<=0||M+C-x>=s)))for(const L of[-r,0,r]){const k=c.createRadialGradient(b+L,M+C,0,b+L,M+C,x);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+L-x,M+C-x,2*x,2*x)}},h=b=>uN(b,r,n);for(let b=0;b<6;b++)d(l()*r,l()*s,(.2+l()*.3)*n,l()<.5?Re.nebuleuses[0]:Re.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=l()*r;d(M,h(M)+f()*n*.12,(.1+l()*.2)*n,l()<.7?Re.lueurs[0]:Re.lueurs[1],.07),b%pw===pw-1&&(yield)}for(let b=0;b<iN;b++){const M=l()*r,x=h(M)+f()*n*.16;c.fillStyle=`rgba(${l()<.8?Re.etoiles[0]:Re.etoiles[1]},${.25+l()*.6})`,c.fillRect(M,x,l()<.94?.8:1.5,l()<.94?.8:1.5),b%wh===wh-1&&(yield)}for(let b=0;b<40;b++){const M=l()*r;d(M,h(M)+f()*n*.04,(.04+l()*.08)*n,Re.poussiere,.5)}yield;for(let b=0;b<aN;b++){c.fillStyle=`rgba(${Re.etoiles[0]},${.2+l()*.55})`;const M=l()<.92?.8:1.6;c.fillRect(l()*r,l()*s,M,M),b%wh===wh-1&&(yield)}const p=r*.3,m=n*Dl+n*.22,g=n*.07;hN(c,r,s,{x:p,y:m,r:g},ur(mg+1)),yield,pN(c,p,m,g,i,ur(mg+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Dl,densite:i}:null}function hN(e,t,n,o,r){const s=Re.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const l=.55+r()*.45,f=r()<.7?Re.etoiles[0]:Re.etoiles[1],d=s.lueur*(.6+l*.6),h=l>.8?s.rais*l:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*l})`),g.addColorStop(.25,`rgba(${f},${.18*l})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*l})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+l*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function pN(e,t,n,o,r,s){const i=Re.lune,a=Math.PI*2,c=o*i.halo.r,l=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);l.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),l.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=l,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Re.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Re.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,C]of i.mers){const L=h.createRadialGradient(A*o,w*o,0,A*o,w*o,C*o);L.addColorStop(0,`rgba(${i.mer},0.55)`),L.addColorStop(.6,`rgba(${i.mer},0.4)`),L.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=L,h.fillRect((A-C)*o,(w-C)*o,2*C*o,2*C*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,C=Math.sqrt(s())*.9,L=Math.cos(w)*C*o,k=Math.sin(w)*C*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(L,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(L,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(L,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const x=10;M.fillStyle="#000",M.globalAlpha=1/x;for(let A=0;A<x;A++){const w=i.terminateur+i.flou*(A/(x-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const ss=Re.filantes;function dE(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/ss.periode),r=Math.max(0,ss.periode-ss.duree),s=o*ss.periode+V(8,o,0,0)*r,i=(e-s)/ss.duree;if(i<0||i>1)return null;const a=V(8,o,1,0)<.5?-1:1,c=.25+V(8,o,2,0)*.45,l=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=ss.course*t,h=a>0?t*(.08+V(8,o,3,0)*.55):t*(.37+V(8,o,3,0)*.55),p=n*(.06+V(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+l*d*m,y=p+f*d*m,b=ss.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-l*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function mN(e,t,n,o,r,s){const i=dE(t,r,s);if(!i||i.eclat<=.01)return;const a=Re.etoiles[0],c=n+i.x,l=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,l);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=ss.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,l),e.stroke();const d=ss.largeur*3,h=e.createRadialGradient(c,l,0,c,l,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,l-d,2*d,2*d),e.restore()}const mw=375,cp=4;function hE(){return{debut:Pe,fin:$o()}}const gN=Array.from({length:cp},hE);function oM(e){return gN[e]??hE()}function yN(e,t){const{debut:n,fin:o}=oM(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function bN(e,t){return t>=oM(e).fin}function pE(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function xN(e,t,n,o,r){return r.vit[e]*(n.d0+pE(o,t))/n.s0}function Wn(e){const t=e.y+e.h*$.horizon,n=e.y+e.h*$.bas,o=$.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-$.boule),zb:o}}function Pi(e,t){const n=(t-e.za)/$.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function gw(e){return e*(e>0?sn.relief.bosse:sn.relief.plongee)}function Ym(e,t){const n=$.longueur,o=Math.floor((e+$.proche)/n-1)+1,r=Math.ceil((e+$.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,l=e+$.profondeur,f=HC({avance:e}),d=hy(c,f),h=U1(c,f),p=Math.max(o,Math.min(r,Math.floor(l/n))),m=x=>x*n+n/2-$.entree,g=x=>sn.courbe*(hy(c,m(x))-d),y=Q5(c,f),b=x=>sn.courbe*(gw(U1(c,m(x)))-gw(h))+sn.courbe*_1.ecran*Math.sin(Q5(c,m(x))-y),M=x=>x-o;s[M(p)]=-g(p)*(l-p*n),i[M(p)]=-b(p)*(l-p*n);for(let x=p+1;x<=r+1;x++)s[M(x)]=s[M(x-1)]+g(x-1)*n,i[M(x)]=i[M(x-1)]+b(x-1)*n;for(let x=p-1;x>=o;x--)s[M(x)]=s[M(x+1)]-g(x)*n,i[M(x)]=i[M(x+1)]-b(x)*n}const a=[];for(let c=r;c>=o;c--){const l=c*n-e,f=Math.max($.proche,l),d=Math.min($.loin,l+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/$.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:l,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Lf(e,t){const n=HC(e),o=-(hy(e.table,n)/(Math.PI/2)*t.w*sn.glisse),r=U1(e.table,n)/(Math.PI/4)*t.h*sn.leve*sn.glisse,s=Dl*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Xm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=f$(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*$.boule/s}}function vN(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const Gt=(e,t)=>`rgba(${e.join(",")},${t})`,yw=4,bw=.03,Hu=3,MN=.012,p0=(e,t)=>(e%t+t)%t,zi=10.5,rM=.4,mE=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],sM=mE(H),ba=mE(Ye),wN=sM.map((e,t)=>Math.round(e+(ba[t]-e)*.42)),AN=sM.map((e,t)=>Math.round(e+(ba[t]-e)*.21));function Km(e,t,n,o,r){const s=Z(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-hn.ecrase,1+hn.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let l=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);l.addColorStop(0,Gt(wN,.85*hn.volume)),l.addColorStop(.45,Gt(AN,.5*hn.volume)),l.addColorStop(1,Gt(sM,0)),c(l);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?MF(r.balle,r.w,q*hn.flou*y):r.balle,M=hn.couture.force*(y?.4:1)/(f>1?1.25:1);AF(b,o).forEach((x,A)=>{if(x.length){e.lineWidth=hn.couture.large*o*[.55,.8,1][A],e.strokeStyle=Gt(ba,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<x.length;w+=4)e.moveTo(x[w],x[w+1]),e.lineTo(x[w+2],x[w+3]);e.stroke()}})}l=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),l.addColorStop(0,Gt($.sombre,0)),l.addColorStop(1,Gt($.sombre,.85*hn.bord)),c(l);const d=i*o*1.55,h=a*o*1.55;l=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),l.addColorStop(0,Gt($.lumiere,.55*hn.verre)),l.addColorStop(1,Gt($.lumiere,0)),c(l);const p=-.4*o,m=-.45*o;l=e.createRadialGradient(p,m,0,p,m,.42*o),l.addColorStop(0,Gt(ba,.35*hn.reflet)),l.addColorStop(1,Gt(ba,0)),c(l),l=e.createRadialGradient(p,m,0,p,m,.12*o),l.addColorStop(0,Gt(ba,.9*hn.reflet)),l.addColorStop(1,Gt(ba,0)),c(l);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=rM,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function CN(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=Sm(e.roulis),s=WC(e)%1*$.longueur/e.vitesse,i=Math.max(0,1-9*s),a=hn.cahots*t*Math.sin(Math.PI*i),c=hn.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function kN(e,t,n){return new DOMMatrix().translateSelf(t.x+p0(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function zy(e,t,n,o){const r=Z(),s=o?.reprise,i=s?s.verre:gv(t.sortie,r).verre,a=yv(t),c=s?[...s.lignes]:Array.from({length:$.paroi.lignes.n},(F,R)=>kF(t.eclat,t.sortie,R,a,r)),l=Math.max(i,...c);if(l<=0)return;const f=i/l,d=c.map(F=>F/l),h=d.every(F=>F===d[0]),p=t,m=Wn(n),{cx:g,cy:y,f:b}=m,M=$.cases,x=$.longueur,A=Math.PI*2/M,w=o?.rogne??n,C=$.paroi,L=C.lignes;e.save(),e.globalAlpha*=l,e.beginPath(),e.rect(w.x,w.y,w.w,w.h),e.clip();const k=(F,R,U,O=1)=>g+b*(O*Math.cos(F)+U)/R,P=(F,R,U,O=1)=>y-b*(O*Math.sin(F)+U)/R,S=[],T=Ym(p.avance,p);for(const F of T){const{k:R,z0:U,z1:O,fondu:W}=F;if(o&&b/O>o.rayonMax)continue;const[j,Y]=Pi(F,U),[ee,le]=Pi(F,O),z=Qr(p,R),Q=Qr(p,R-1),X=_e=>!!z&&z.trous[p0(_e,M)]===1,te=_e=>!!Q&&Q.trous[p0(_e,M)]===1,ie=Math.pow(Math.max(0,1-U/$.loin),L.fuite)*W;for(const _e of h?[-1]:d.map((Se,Zt)=>Zt)){const Se=d[Math.max(0,_e)];if(ie*Se<=.01)continue;const Zt=Qt=>{e.beginPath();for(let ct=0;ct<L.n;ct++){if(_e>=0&&ct!==_e)continue;const jt=p.tour+(ct+.5)*Math.PI*2/L.n+Qt;X(Math.floor(p0(jt-p.tour,Math.PI*2)/A))||(e.moveTo(k(jt,U,j),P(jt,U,Y)),e.lineTo(k(jt,O,ee),P(jt,O,le)))}},en=Math.max(L.fine,Math.min(L.epaisse,L.largeur/U));Zt(0),e.lineWidth=en,e.strokeStyle=Gt($.clair,L.force*ie*Se),e.stroke(),Zt(L.filet.ecart),e.lineWidth=Math.max(L.fine*.7,en*L.filet.largeur),e.strokeStyle=Gt($.clair,L.filet.force*ie*Se),e.stroke()}const pe=R*x-p.avance,xe=(U+O)/2;if(z?.givre&&pe>$.proche&&xe<$.givre){const _e=Math.min(1,($.givre-xe)/2)*W*f,Se=1/pe,Zt=1/(pe+x),en=(F.xb-F.xa)/x,Qt=(F.yb-F.ya)/x,ct=F.xa-en*F.za,jt=F.ya-Qt*F.za,go=(un,Uu)=>g+b*en+b*(Math.cos(un*A+p.tour)+ct)*(Se+(Zt-Se)*Uu),Ou=(un,Uu)=>y-b*Qt-b*(Math.sin(un*A+p.tour)+jt)*(Se+(Zt-Se)*Uu),{cristaux:yo}=z.givre;e.beginPath();for(let un=0;un+3<yo.length;un+=4)e.moveTo(go(yo[un],yo[un+1]),Ou(yo[un],yo[un+1])),e.lineTo(go(yo[un+2],yo[un+3]),Ou(yo[un+2],yo[un+3]));if(e.lineWidth=.8,e.strokeStyle=Gt($.cristal,$.cristalForce*_e),e.stroke(),xe>.5){const[un,Uu]=Pi(F,xe);for(let ah=0;ah<M;ah++)X(ah)&&S.push([R,ah,xe,un,Uu])}}const Qe=p0(R,C.joint)===0&&(s?s.joint(R):$C(p.eclat,p.jointsAvant,R,F.za,r)==="la"),Ve=EF(U),ke=_e=>{e.beginPath();for(let Se=0;Se<M;Se++){const Zt=Se*A+p.tour;if(!_e&&X(Se)!==X(Se-1)){const Qt=X(Se)?-1:1;for(let ct=0;ct<=Ve;ct++){const jt=U+(O-U)*ct/Ve,go=Zt+Qt*sl(R,Se,!1,(jt-pe)/x)*A,Ou=j+(ee-j)*ct/Ve,yo=Y+(le-Y)*ct/Ve;ct===0?e.moveTo(k(go,jt,Ou),P(go,jt,yo)):e.lineTo(k(go,jt,Ou),P(go,jt,yo))}}const en=X(Se)!==te(Se);if(!(_e&&s?.jointEn&&!s.jointEn(R,Se))&&(_e?!(X(Se)&&te(Se)):en)){const Qt=en?X(Se)?-1:1:0;for(let ct=0;ct<=Ve;ct++){const jt=Zt+A*ct/Ve,go=Math.max($.proche,U+Qt*sl(R,Se,!0,ct/Ve)*x);ct===0?e.moveTo(k(jt,go,j),P(jt,go,Y)):e.lineTo(k(jt,go,j),P(jt,go,Y))}}}},Cn=Math.max(.3,Math.min(2.4,1.4/U));for(const _e of Qe?[!1,!0]:[!1]){const Se=_e?C.jointForce:1;ke(_e),e.lineWidth=(_e?Cn*.6:Cn)+1.4,e.strokeStyle=Gt($.clair,$.lisere*Se*W*f),e.stroke(),e.lineWidth=_e?Cn*.6:Cn,e.strokeStyle=Gt($.sombre,.95*Se*W*f),e.stroke()}}if(S.length&&!Z()){const F=p.age*q,R=Array.from({length:yw*Hu},()=>[]);let U=0,O=0;const W=(Y,ee,le,z)=>{const Q=Math.max($.proche,ee);z.push(k(Y,Q,U,le),P(Y,Q,O,le))};for(const[Y,ee,le,z,Q]of S){U=z,O=Q;const X=(ee+.5)*A+p.tour,te=Math.pow(Math.max(0,1-le/$.loin),1.2)*.45*$.brume;for(let ie=0;ie<$.filets;ie++){const pe=Fr(Y,ee,20,ie),xe=Fr(Y,ee,21,ie),Qe=Fr(Y,ee,22,ie),Ve=(F*.42+ie/$.filets+Qe)%1,ke=.42*Math.sin(Math.PI*Ve)*te*Math.min(1,le/3);if(ke<MN)continue;const Cn=Math.max(.8,Math.min(3.5,5/le))*(.6+xe),_e=[];for(const en of[Math.max(0,Ve-.05),Ve])if(en<.72){const Qt=At(en/.72);W(X+(pe-.5)*A*5*(1-Qt),le+(xe*1.6-.3)*x*5*(1-Qt),.97,_e)}else{const Qt=(en-.72)/.28;W(X+(Qe-.5)*A*.8*Qt,le+(Qe-.5)*x*Qt,1+Qt*.9,_e)}if(Math.hypot(_e[2]-_e[0],_e[3]-_e[1])<1)continue;const Se=Math.min(yw-1,Math.floor(ke/bw)),Zt=Math.min(Hu-1,Math.floor(Cn/1.4));R[Se*Hu+Zt].push(..._e)}}e.lineCap="round",e.strokeStyle=Gt($.brumeTeinte,1);const j=e.globalAlpha;R.forEach((Y,ee)=>{if(Y.length){e.globalAlpha=j*f*(Math.floor(ee/Hu)+.5)*bw,e.lineWidth=(ee%Hu+.5)*1.4,e.beginPath();for(let le=0;le+3<Y.length;le+=4)e.moveTo(Y[le],Y[le+1]),e.lineTo(Y[le+2],Y[le+3]);e.stroke()}}),e.globalAlpha=j,e.lineCap="butt"}const I=Xm(p,m),B=vN(p,Z()),_=e.globalAlpha;if(e.globalAlpha=_*B*f,B>0&&(o?.zephyr??!0)){const F=Z(),R=CN(p,I.r,F||p.chute>=0),U=I.x+R.x,O=I.y+R.y,W=I.r,j=()=>Km(e,U,O,W,{balle:p.balle,w:Mv(p),contact:Sm(p.roulis),lisere:p.eclair>0?dv:Ye});o?.balle?o.balle(e,U,O,W,j):j()}e.globalAlpha=_,e.restore()}const Ef=Math.PI*2,gE=(e,t,n)=>Math.max(t,Math.min(n,e)),lp=e=>{const t=gE(e,0,1);return t*t*(3-2*t)};function LN(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function yE(e,t,n,o=!1){const r=Wn(n);return W_(o?Math.min(e,cL):e,t,{x:r.cx,y:r.cy})}function EN(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Wn(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Bn)*q;return{...a,couvre:!0,decal:vw(e,n,o),ciel:c}}case"retour":{const c=Math.max(0,e.gcRetour)*q,l=vw(e,n,o);return o?{...a,fondu:bL(c),decal:l}:{...xw(wc(c),t,n,i,a,r,yL(c),!1,!0),decal:l}}default:return xw(e.gcT,t,n,i,a,r,1,o)}}function xw(e,t,n,o,r,s,i,a=!1,c=!1){const l=Uo(e),f=yE(e,t,n,a),d=i<1?{...f,r:f.r*i}:f,h=a?l.entree:0,p=Math.hypot(t.w,t.h)/2,m=c&&d.r>0?1:d.r>0?(1-lp((d.r-.85*p)/(.25*p)))*dL(e)*(1-l.entree):0;return{...r,sphere:d.r>0?d:null,echelle:d.r/Ad(t,o),couvre:h>=1||d.r>0&&LN(d,t),fondu:h,anneau:Math.min(1,Xa.anneau*m*(1+s))*i,largeur:Ct.point.contour*t.h/se.ecranRef*i,fil:Xa.fil*(1-lp(l.entree/.6))*i}}function vw(e,t,n){const o=e.gcTube,r=o?Lf(o,t):{x:0,y:0},s=e.gcEssais?.ciel??{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Bn)*q*$.derive)+r.x+s.x*t.w,y:r.y+s.y*t.h}}const Mw={w:1,h:1};function SN(e,t,n){const o=Lf(t,Mw),r=Lf(n,Mw);return{x:e.x+o.x-r.x,y:e.y+o.y-r.y}}function bE(e=u){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Xa.pluie;return lp((e.gcT*q-t)/(n-t))}case"retour":{const t=wc(Math.max(0,e.gcRetour)*q);if(t>=es)return 1;const[n,o]=Xa.pluie;return lp((t*q-n)/(o-n))}default:return 1}}function iM(e=u){return e.gcPhase!=="none"}const Yu=3;function PN(e=u,t=null){const n=o=>Math.round(gE(o,0,1)*8)*Yu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Yu]:bN(cp-1,e.gcT)?[3*Yu]:[];case"tube":case"choix":return[Yu];case"retour":{const o=Math.max(0,e.gcRetour)*q;return[2*Yu,n(o/ln.fermeture[1])]}default:return[]}}const xE=[1024,512,256,128,64];let Io=null,m0=null,up="",Yl=[],e1="",Kc=null,fp=null;function aM(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(kN(e,{x:0,y:0},r)))}function*TN(e,t,n){const o=[];let r=null;for(const s of xE){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);aM(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,Ef),a.fill(),r=i,o.unshift(i),yield}vE(Yl),Yl=o}function vE(e){for(const t of e)t.width=0}function DN(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==up&&(up=r,e1="",Kc=null,m0=dN(e,t.w,t.h,o)),m0){const a=m0.next();a.done&&(Io=a.value,m0=null);return}if(!Io||!n.sphere)return;const s=Ad(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==e1&&(e1=i,Kc=TN(Io,n.fond,s)),Kc&&Kc.next().done&&(Kc=null)}function RN(){Io=null,m0=null,up="",vE(Yl),Yl=[],e1="",Kc=null}function BN(e,t,n,o,r=0){if(u.gcPhase==="none")return up&&RN(),fp=null,null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:u.width,h:u.height},a=EN(u,s,i,Z(),r);return a&&DN(e,s,a),a?.couvre||(fp=null),a}function ME(e,t,n,o,r,s,i,a){Io?(aM(Io,n,o,t.fond,t.decal),e.fillStyle=Io.motif):e.fillStyle=Re.fond,e.fillRect(r,s,i,a)}function wE(e,t,n){e.fillStyle=Re.fond,e.fillRect(0,0,t,n)}function FN(e,t,n,o){const r=t.sphere,s=t.ciel>=0&&(dE(t.ciel,n,o)?.eclat??0)>.01,i=_N(t,n,o,s);i===fp&&!s||(fp=i,ME(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),s&&mN(e,t.ciel,0,0,n,o))}const ww=new WeakMap;let $N=0;const IN=e=>{let t=ww.get(e);return t===void 0&&ww.set(e,t=++$N),t};function _N(e,t,n,o){const r=e.sphere,s=r??e.fond;return[t,n,Io?IN(Io):0,s.x,s.y,r?e.echelle:1,e.fond.x,e.fond.y,e.decal.x,e.decal.y,o?1:0].join(",")}function qN(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Yl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=xE[0]&&!Yl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,Ef),Io&&!c?(aM(Io,s,t.echelle,t.fond,t.decal),e.fillStyle=Io.motif):e.fillStyle=Re.fond,e.fill()}if(t.anneau>.004&&ON(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Xa.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,Ef),e.lineWidth=Xa.filLargeur,e.strokeStyle=r;const l=e.globalAlpha;e.globalAlpha=l*t.fil,e.stroke(),e.globalAlpha=l}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,ME(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function ON(e,t,n,o){const[r,s,i]=Xa.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,Ef),e.arc(t.x,t.y,t.r,0,Ef,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const UN="nom-juste",Ds=1200,Xl=1e3;function NN(){return{x:0,y:0,w:N.largeur,h:N.hauteur}}function QN(){return{x:N.origine.x,y:N.origine.y,w:u.width,h:u.height}}function na(e=u.gcT,t=Z()){const n=N.origine,o=`${e}|${+t}|${N.largeur}|${N.hauteur}|${n.x}|${n.y}|${u.width}|${u.height}`,r=Xu.get(o);if(r)return r;const s=yE(e,NN(),QN(),t);return Xu.size>=jN&&Xu.delete(Xu.keys().next().value),Xu.set(o,s),s}const jN=8,Xu=new Map;function Rs(e=u.gcT,t=Z()){const n=na(e,t);return{x:n.x-N.origine.x,y:n.y-N.origine.y,r:n.r}}const GN=2;function Co(){return{x:-N.origine.x,y:-N.origine.y,w:N.largeur,h:N.hauteur}}function cM(){const e=Wn({x:0,y:0,w:u.width,h:u.height});return Ad(Co(),{x:e.cx,y:e.cy})}function lM(e=Z()){return{sphere:t=>Rs(t,e),rFin:cM(),cadre:{x:0,y:0,w:u.width,h:u.height}}}function zN(){const e=N.origine;return`${N.largeur}|${N.hauteur}|${e.x}|${e.y}|${u.width}|${u.height}`}const AE=Math.round(ze.de*fo),CE=Math.round(Ct.duree*fo)-AE,li=[0,1,2].map(e=>Ct.calme+e*(Ct.onde.fin+Ct.entre)-(e===2?Ct.point.monte:0));function kE(e){for(let t=0;t<li.length-1;t++)if(e<li[t]+Ct.onde.fin)return li[t];return li[li.length-1]}function VN(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-kE(t)}const Aw=Math.atan(Math.PI)/Math.PI,JN=1/(Math.sin(Math.PI*Aw)*Math.exp(-Aw));function WN(e,t,n){const o=Ct.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function t1(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Ct.onde.queue||t<=0)return 0;const o=e.creux*JN*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function LE(e,t,n=Ct.onde.couture){const o=[],r=Math.max(0,e.R-Ct.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=t1(e,r),l=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+l)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=t1(e,y);if(Math.max(l,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=t1(e,f);c=Math.min(M,b),l=Math.max(M,b)}else c=Math.min(c,b),l=Math.max(l,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const Q0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};li[1]+Ct.onde.fin;function HN(e,t=Ct.point.coeurAcoup){const n=Ct.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*Q0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*Q0(e/n.monte):t+(1-t)*Q0((e-n.monte)/n.retombe)}function YN(e,t,n=!1){const o=Ct.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<AE?CE+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=Q0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*Q0(s/o.grandit),c=kE(s),l=c===li[li.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*HN(s-c,l)}}function dp(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16,a=s.textTransform==="uppercase"?n.toLocaleUpperCase("fr"):n,c=parseFloat(s.letterSpacing)||0;return{texte:a,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,couleur:s.color,...c?{espace:c}:{},x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}function EE(e,t,n=0){const o=[...e];let r=0;return o.map((s,i)=>{const a=t(o.slice(0,i+1).join("")),c={x0:r+i*n,x1:a+i*n,signe:s};return r=a,c})}function uM(e,t,n=0){return t(e)+Math.max(0,[...e].length-1)*n}function XN(e,t,n,o=0){const r=t-uM(e,n,o)/2;return EE(e,n,o).filter(s=>s.signe.trim()).map(s=>({x0:r+s.x0,x1:r+s.x1}))}function SE(e){return e.map((t,n)=>({x0:n===0?-1e6:(e[n-1].x1+t.x0)/2,x1:n===e.length-1?1e6:(t.x1+e[n+1].x0)/2}))}function PE(e,t){const n=e.findIndex(o=>t<o.x1);return n<0?e.length-1:n}function KN(e){return[...e].filter(t=>t.trim()).length}function Zm(e){return e*Ni.pas}function TE(e,t){return 1-DE((t-e)/Ni.fond)}function fM(e){return e+Ni.fond+Ni.brille}function ZN(e){const t=ho;return fM(Zm(Math.max(0,e-1)))+t.disperse*(1-t.ecart)}function Cw(e,t){const n=dp(e,t);if(!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.borderTopWidth)||0;return{texte:n,couleur:s.color,cadre:{boite:{x:o.left-r.left-t.clientLeft+i/2,y:o.top-r.top-t.clientTop+i/2,w:o.width-i,h:o.height-i},rayon:Math.max(0,(parseFloat(s.borderTopLeftRadius)||0)-i/2)},trait:i,bord:s.borderTopColor}}const DE=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function eQ(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=ho,s=Zm(e),i=1-TE(s,t),a=DE((t-fM(s))/(r.disperse*(1-r.ecart)));return{part:a,eclat:1-a,alpha:i*(o?1-a:1)}}function tQ(e,t){const n=Math.max(0,Math.min(1,t)),o=ho.souffle*(.5+e.elan)*6.75*n*(1-n)*(1-n);return{dx:Math.cos(e.angle)*o,dy:Math.sin(e.angle)*o}}function nQ(e,t,n,o){const r=Math.max(e.corps,(n-t)*o.large);return{x:(t+n)/2-r/2,y:e.y-o.haut*e.corps,w:r,h:(o.haut+o.bas)*e.corps}}function oQ(e,t){const n=Math.max(0,Math.min(1,(e-(1-t))/Math.max(1e-6,t)));return 1-n*n*(3-2*n)}function rQ(e,t){return t.map(n=>({x:e.x+n.tx,y:e.y+n.ty,taille:n.taille,phase:n.phase}))}const sQ={beta:0,el:oe.regard};function RE(e){return{beta:oe.tour.cote*e,el:oe.regard*(1-e)}}const e2=(e,t,n)=>Math.max(t,Math.min(n,e)),_a=e=>{const t=e2(e,0,1);return t*t*(3-2*t)};function BE(e,t=!1){const n=e.traces.map(o=>bv(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const dM=e=>e.sortie<0?-1/0:e.sortie*q,hM=oe.parait+oe.couche+oe.coucheEn;function iQ(e,t=!1){const n=dM(e);return t?n>=hM?1:0:_a((n-oe.parait-oe.couche)/oe.coucheEn)}const aQ=.12;function cQ(e,t,n=!1){const o=dM(e);if(n)return o>=hM?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-oe.parait;return i<0?{part:0,alpha:0,marques:0}:{part:1,alpha:1,marques:_a(i/oe.vient)}}const r=o-oe.parait-aQ-(t-1)*oe.decale,s=_a(r/oe.vient);return{part:_a((r-oe.vient*.6)/oe.ecrit),alpha:s,marques:s}}function lQ(e){return dM(e)>=hM}function kw(e,t,n,o=sQ){return FE(o)(e,t,n)}function FE(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,l)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-l)*s)]}}function Ea(e){const t=oe.carte,n=e.y+oe.haut+t.dessus,o=Math.max(t.hMin,e.h-oe.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const Lw=new WeakMap,uQ=24;function fQ(e,t,n,o=0){let r=Lw.get(e);r||Lw.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=RE(o);let c=1/0;const l=e.pts.map((d,h)=>{const p=e.sols[h],m=kw(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const x of d)for(const A of[x.z,p]){const w=kw(x,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*oe.carte.remplit/Math.max(y-g,1),n*oe.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:l};return r.size>=uQ&&r.clear(),r.set(s,f),f}function $E(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*_a(e.bascule*q/oe.carte.bascule))-e.glisse}function oa(e,t,n){const o=oe.carte,r=Ea(n),s=t-$E(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,l=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),l=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=fQ(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[x,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:l,angle:f,trace:d,s:c,ax:i+y-x*M,ay:a+b-A*M,e:M}}function dQ(e,t,n,o,r){const s=oe.carte.depart,i=n.s,a=2.2*1.6+s.ecart*i,c=s.garde*i,l=t2(e,t,n),f=e.pts[t],d=e.sols[t],h=[];for(const C of f)h.push(l(C,C.z),l(C,d));const p=h.reduce((C,L)=>C+L[0]-n.ax,0)>0,[m,g]=[n.ax,n.ay],y=C=>{const L={x:m-o/2,y:g+C,w:o,h:r},k={x:m-C-o,y:g-r/2,w:o,h:r},P={x:m+C,y:g-r/2,w:o,h:r},S={x:m-C-o,y:g+C*.6,w:o,h:r},T={x:m+C,y:g+C*.6,w:o,h:r},I={x:m-o/2,y:g-C-r,w:o,h:r},B={x:m-C-o,y:g-C*.6-r,w:o,h:r},_={x:m+C,y:g-C*.6-r,w:o,h:r},F=p?[k,S,P,T]:[P,T,k,S],R=p?[B,_]:[_,B];return[L,...F,I,...R]},b=n.boite,M=oe.carte.numero.marge*i;let x=y(a)[0],A=1/0;const w=[[a,c],[a,0],[a+s.ecart*i,c],[a+s.ecart*i,0]];for(const[C,L]of w)for(const k of y(C)){let S=k.x<b.x+M||k.y<b.y+M||k.x+k.w>b.x+b.w-M||k.y+k.h>b.y+b.h-M?1e3:0;for(const[T,I]of h)T>k.x-L&&T<k.x+k.w+L&&I>k.y-L&&I<k.y+k.h+L&&S++;if(S===0)return k;S<A&&([x,A]=[k,S])}return x}function IE(e){const t=oe.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function t2(e,t,n){const o=e.pts[t],r=e.sols[t],s=FE(RE(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const l=s(a,c,r);return[n.ax+(l[0]-i[0])*n.e,n.ay+(l[1]-i[1])*n.e]}}function hQ(e,t,n,o){const r=oa(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const pM=e=>e.pts.length;function mM(e,t){const n=e2(Math.round(t),0,pM(e)-1);e.de=$E(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function Ew(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===pM(e)-1&&t<0;e.glisse=n?t*oe.carte.resiste:t}function pQ(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>oe.carte.seuil||Math.abs(t)>oe.carte.vite?n<0?1:-1:0;mM(e,e.ici+o)}function hp(e,t,n=e.pan){e.zoom=e2(t,oe.zoomMin,oe.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function mQ(e,t){const n=e2(e.zoom*t,oe.zoomMin,oe.zoomMax),o=n/e.zoom;hp(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function gQ(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function yQ(e){hp(e,1)}function _E(e,t=e.ici){e.verdict>=0||t<0||t>=pM(e)||(e.coche=e.coche===t?-1:t)}function qE(e){return e.verdict<0&&e.coche>=0}function OE(e){return qE(e)?(e.choisi=e.coche,g_()&&(e.iVrai=e.choisi),e.verdict=0,e.ici!==e.choisi&&mM(e,e.choisi),!0):!1}const UE="Quel tunnel as-tu parcouru ?",bQ="Non : c’était celui en vert.";function xQ(e){return e.verdict<0||Lr(e)||e.cache?"":bQ}function Lr(e){return e.choisi>=0&&e.choisi===e.iVrai}function vQ(e,t){mM(e,e.ici+t)}function MQ(e){e.verdict>=0||(e.coche>=0?OE(e):_E(e))}function wQ(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=oe.carte.bascule&&(e.bascule=-1)}function AQ(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/oe.encre)}const CQ=oe.eclatFaux.monte+oe.eclatFaux.tient+oe.eclatFaux.descend,Vy=Math.max(2,Math.ceil(CQ/q));function NE(e){const t=oe.eclatFaux,n=e.verdict*q;return n<t.monte?_a(n/t.monte):n<t.monte+t.tient?1:1-_a((n-t.monte-t.tient)/t.descend)}function kQ(e,t=!1){return e.verdict<0||Lr(e)?0:t?1:NE(e)}function n2(e,t=!1){return e.cache&&!t&&Lr(e)}function QE(e,t=!1){return Lr(e)?{k:LQ(e,t),juste:!0}:{k:kQ(e,t),juste:!1}}function LQ(e,t=!1){return e.verdict<0||!Lr(e)?0:n2(e,t)?NE(e):1}function jE(e){return e.verdict>=0&&!Lr(e)&&!e.cache}function GE(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&jE(e)?1:.45,faux:t===e.choisi&&!Lr(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const it=an.depart.etoiles,Jt=an.depart.carte,_o=Math.PI*2,fr=(e,t)=>(e%t+t)%t,Sf=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Te=12;function zE(e,t,n=t,o=-1){const{cx:r,cy:s,f:i}=Wn(t),a=$.cases,c=_o/a,l=$.paroi.lignes,f=[],d=(m,g)=>m>=n.x&&m<=n.x+n.w&&g>=n.y&&g<=n.y+n.h,h=(m,g,y)=>r+i*(Math.cos(m)+y)/g,p=(m,g,y)=>s-i*(Math.sin(m)+y)/g;for(const m of Ym(e.avance,e)){const{k:g,z0:y,z1:b,fondu:M}=m,x=Qr(e,g),A=C=>!!x&&x.trous[fr(C,a)]===1,w=Math.pow(Math.max(0,1-y/$.loin),l.fuite)*M;if(!(w<=.02))for(let C=0;C<l.n;C++){if(o>=0&&C!==o)continue;const L=e.tour+(C+.5)*_o/l.n;if(A(Math.floor(fr(L-e.tour,_o)/c)))continue;const[k,P]=Pi(m,y),[S,T]=Pi(m,b),I=Math.hypot(h(L,b,S)-h(L,y,k),p(L,b,T)-p(L,y,P)),B=Math.max(1,Math.round(I/it.ligne));for(let _=0;_<B;_++){const F=(_+V(Te,g,C,_))/B,R=1/(1/y+(1/b-1/y)*F),[U,O]=Pi(m,R),W=h(L,R,U),j=p(L,R,O);d(W,j)&&f.push({x:W,y:j,force:w,ligne:C,z:R})}}}return f}function EQ(e,t,n,o=0,r=it.max){let s=e.map((c,l)=>({...c,i:c.ligne*10007+l}));if(s.length>r){const c=r/s.length;s=s.filter(l=>V(Te,l.i,7,0)<c).slice(0,r)}const i=new Map,a=c=>Math.hypot(c.x-t.x,c.y-t.y);for(const c of s)i.set(c.ligne,Math.max(i.get(c.ligne)??1,a(c)));return s.map(c=>{const l=c.i,f=1-a(c)/(i.get(c.ligne)??1),d=_0(c.ligne,o)+it.long*Math.min(1,.85*f+.15*V(Te,l,11,0));return{x0:c.x,y0:c.y,x1:n.x+V(Te,l,8,0)*n.w,y1:n.y+V(Te,l,9,0)*n.h,allume:d,depart:d+it.tenue*(.6+.8*V(Te,l,14,0)),vol:it.vol,cadre:!1,force:.4+.6*Math.min(1,c.force*2),taille:V(Te,l,12,0),phase:V(Te,l,13,0)*_o}})}function SQ(e,t,n,o,r,s=Math.ceil(it.max/$.paroi.lignes.n)){const{cx:i,cy:a,f:c}=Wn(t),l=$.cases,{k:f,z0:d,fondu:h}=o;if(h<=.02)return[];const p=Qr(e,f),m=Qr(e,f-1),g=w=>!!p&&p.trous[fr(w,l)]===1&&!!m&&m.trous[fr(w,l)]===1,[y,b]=Pi(o,d),M=Math.max(1,Math.round(_o*c/d/it.ligne));let x=[];for(let w=0;w<M;w++){const C=(w+V(Te,f,30,w))/M;if(g(Math.floor(C*l)))continue;const L=e.tour+C*_o,k=i+c*(Math.cos(L)+y)/d,P=a-c*(Math.sin(L)+b)/d;k<n.x||k>n.x+n.w||P<n.y||P>n.y+n.h||x.push({x:k,y:P,i:1e6+fr(f,4096)*1009+w})}if(x.length>s){const w=s/x.length;x=x.filter(C=>V(Te,C.i,7,0)<w).slice(0,s)}const A=.4+.6*Math.min(1,h*2);return x.map(w=>({x0:w.x,y0:w.y,x1:n.x+V(Te,w.i,8,0)*n.w,y1:n.y+V(Te,w.i,9,0)*n.h,allume:r-.3,depart:r+it.tenue*(.6+.8*V(Te,w.i,14,0)),vol:it.vol,cadre:!1,force:A,taille:V(Te,w.i,12,0),phase:V(Te,w.i,13,0)*_o}))}function VE(e,t=null){const n=Ea(e),o={boite:{x:n.x,y:n.y,w:n.w,h:n.h},rayon:oe.carte.rayon},r=t?.pts[0];if(!t||!r||r.length<2)return o;const s=t2(t,0,oa(t,0,e));return{...o,trace:r.map(i=>s(i,i.z))}}function Jy(e){const t=_d(e),n=e.trace??[],o=[0];for(let i=1;i<n.length;i++)o.push(o[i-1]+Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]));const r=n.length>1?o[o.length-1]:0,s=t.long+r;return{long:s,point:i=>{const a=fr(i,1)*s;if(a<t.long||r<=0)return t.point(a/t.long);const c=a-t.long;let l=1;for(;l<o.length-1&&o[l]<c;)l++;const f=n[l-1],d=n[l],h=o[l]-o[l-1],p=h>0?Math.min(1,Math.max(0,(c-o[l-1])/h)):0;return{x:f[0]+(d[0]-f[0])*p,y:f[1]+(d[1]-f[1])*p}}}}function _d(e){const t=e.boite,n=Math.max(0,Math.min(e.rayon,t.w/2,t.h/2)),o=t.w-2*n,r=t.h-2*n,s=Math.PI/2*n,i=2*o+2*r+4*s,a=(l,f,d)=>[l+n*Math.cos(d),f+n*Math.sin(d)],c=[[o,l=>[t.x+n+l*o,t.y]],[s,l=>a(t.x+t.w-n,t.y+n,-Math.PI/2+l*Math.PI/2)],[r,l=>[t.x+t.w,t.y+n+l*r]],[s,l=>a(t.x+t.w-n,t.y+t.h-n,l*Math.PI/2)],[o,l=>[t.x+t.w-n-l*o,t.y+t.h]],[s,l=>a(t.x+n,t.y+t.h-n,Math.PI/2+l*Math.PI/2)],[r,l=>[t.x,t.y+t.h-n-l*r]],[s,l=>a(t.x+n,t.y+n,Math.PI+l*Math.PI/2)]];return{long:i,point:l=>{let f=fr(l,1)*i;for(let d=0;d<c.length;d++){const[h,p]=c[d];if(f<=h||d===c.length-1){const[m,g]=p(h>0?Math.min(1,f/h):0);return{x:m,y:g}}f-=h}return{x:t.x,y:t.y}}}}function Sw(e){return Math.max(8,Math.round(Jy(e).long/Jt.etoiles.pas))}function PQ(e,t){return fr(V(Te,0,35,t)+e*.6180339887498949,1)}function JE(e){return(e.arret?(e.eclat+mv(e.arret,e.fin)+1-e.arret.pas)*q:an.etoilesAvant)+Jt.etoiles.arrivee}function TQ(e,t){return Math.max(Jt.etoiles.volMin,t-e)}let lt=null;function DQ(e,t,n=t,o=e.eclat*q,r=null){const s=r?.boite,i=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${s?`${s.x}|${s.y}|${s.w}|${s.h}|${r.rayon}`:""}`,a=yv(e);(!lt||lt.tube!==e||lt.cle!==i)&&(lt={tube:e,cle:i,lignes:new Map,joints:new Map,cadre:r?{point:Jy(r).point,graine:a,auMoins:Sw(r),avecTrace:!!r.trace,pris:0,extra:[],ciel:RQ(e)}:null}),lt.cadre&&r?.trace&&!lt.cadre.avecTrace&&(lt.cadre.point=Jy(r).point,lt.cadre.auMoins=Sw(r),lt.cadre.avecTrace=!0);const{cx:c,cy:l}=Wn(t),f=$.paroi.lignes.n,d=Array.from({length:f},(p,m)=>m).sort((p,m)=>_0(p,a)-_0(m,a)||p-m);for(const p of d){if(lt.lignes.has(p)||o<_0(p,a))continue;const m=zE(e,t,n,p);let g=EQ(m,{x:c,y:l},n,a,Math.ceil(it.max/f));const y=lt.lignes.size>=f-1;lt.cadre&&(g=gg(lt.cadre,g,y,e,n,o)),lt.lignes.set(p,g)}for(const p of Ym(e.avance,e)){if(fr(p.k,$.paroi.joint)!==0||lt.joints.has(p.k)||$C(e.eclat,e.jointsAvant,p.k,p.za)!=="parti")continue;const m=SQ(e,t,n,p,o);lt.joints.set(p.k,lt.cadre?gg(lt.cadre,m,!1,e,n,o):m)}const h=[];for(const p of lt.lignes.values())h.push(...p);for(const p of lt.joints.values())h.push(...p);if(lt.cadre){const p=lt.cadre;for(;p.ciel.length&&p.ciel[0].allume<=o;){const{i:m,allume:g}=p.ciel.shift();p.extra.push(...gg(p,[BQ(m,g,n)],!1,e,n,o))}h.push(...p.extra)}return h}function RQ(e){const t=Math.max(it.allume,JE(e)-Jt.etoiles.vol-Jt.etoiles.attend);return Array.from({length:Jt.etoiles.ciel},(n,o)=>{const r=3e6+o;return{i:r,allume:it.allume+(t-it.allume)*V(Te,r,36,0)}}).sort((n,o)=>n.allume-o.allume||n.i-o.i)}function BQ(e,t,n){return{x0:n.x+V(Te,e,8,0)*n.w,y0:n.y+V(Te,e,9,0)*n.h,x1:0,y1:0,xe:n.x+V(Te,e,8,0)*n.w,ye:n.y+V(Te,e,9,0)*n.h,allume:t,depart:t+Jt.etoiles.attend,vol:it.vol,cadre:!0,force:1,taille:V(Te,e,12,0),phase:V(Te,e,13,0)*_o}}function gg(e,t,n,o,r,s){const i=JE(o),a=l=>{const f=e.pris++,d=e.point(PQ(f,e.graine)),h=l.xe===void 0?Jt.etoiles.portee:0,p=l.x0+(r.x+V(Te,f,37,e.graine)*r.w-l.x0)*h,m=l.y0+(r.y+V(Te,f,38,e.graine)*r.h-l.y0)*h;return{...l,x1:d.x,y1:d.y,xe:p,ye:m,cadre:!0,force:1,vol:TQ(l.depart,i)}},c=t.map(a);if(n)for(let l=0;e.pris<e.auMoins;l++){const f=2e6+l;e.extra.push(a({x0:r.x+V(Te,f,8,0)*r.w,y0:r.y+V(Te,f,9,0)*r.h,x1:0,y1:0,xe:r.x+V(Te,f,8,0)*r.w,ye:r.y+V(Te,f,9,0)*r.h,allume:s,depart:s+.15,vol:it.vol,cadre:!0,force:1,taille:V(Te,f,12,0),phase:V(Te,f,13,0)*_o}))}return c}function gM(e,t,n){const o=yF,r=Math.max(0,Math.min(1,e)),s=fr(t/_o*7.31,1),i=o.scint.lent+(o.scint.vite-o.scint.lent)*s,c=1-(o.scint.min+(o.scint.max-o.scint.min)*fr(s*3.7,1))*(.5+.5*Math.sin(n*i+t));return{r:o.r.min+(o.r.max-o.r.min)*Math.pow(r,o.r.courbe),a:(o.a.min+(o.a.max-o.a.min)*Math.pow(r,o.a.courbe))*c}}function FQ(e,t){const n=Sf((t-e.allume)/.3);if(n<=0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};if(e.cadre&&e.xe!==void 0&&e.ye!==void 0)return $Q(e,e.xe,e.ye,t,n);const o=Sf((t-e.depart)/e.vol),r=1-o,s=Math.sin(o*Math.PI)*(e.phase/_o-.5)*60,i=e.x1-e.x0,a=e.y1-e.y0,c=Math.hypot(i,a)||1,l=gM(e.taille,e.phase,t);let f=it.r*(.9+.2*r),d=it.calme+(it.vif-it.calme)*r;return e.cadre&&(f+=(Jt.etoiles.r-f)*o,d+=(Jt.etoiles.vif-d)*o),{x:e.x0+i*o-a/c*s,y:e.y0+a*o+i/c*s,r:f*l.r,alpha:n*e.force*d*l.a,eclat:r}}function $Q(e,t,n,o,r){const s=e.depart+e.vol,i=Math.max(e.depart,s-Jt.etoiles.rassemble),a=Math.max(0,Math.min(1,(Math.min(o,i)-e.depart)/Jt.etoiles.eparpille)),c=1-(1-a)*(1-a),l=e.x0+(t-e.x0)*c,f=e.y0+(n-e.y0)*c,d=Sf((o-i)/Math.max(1e-6,s-i)),h=(1-c)*(1-d),p=gM(e.taille,e.phase,o);let m=it.r*(.9+.2*h),g=it.calme+(it.vif-it.calme)*h;m+=(Jt.etoiles.r-m)*d,g+=(Jt.etoiles.vif-g)*d;const y=Math.sin(d*Math.PI)*(e.phase/_o-.5)*40,b=e.x1-l,M=e.y1-f,x=Math.hypot(b,M)||1;return{x:l+b*d-M/x*y,y:f+M*d+b/x*y,r:m*p.r,alpha:r*e.force*g*p.a,eclat:h}}function yM(e,t=!1){return e<0||t?-1:e*q}function IQ(e,t=!1){if(!e.arret||t)return-1;const n=(mv(e.arret,e.fin)+1)*q;return Math.min(1,e.arret.pas*q/(n+Jt.pose))}function WE(e,t,n,o){e=Math.max(0,Math.min(1,e));const r=.35*e+.65*e*e,s=(t.x+n.x)/2,i=(t.y+n.y)/2-.25*Math.hypot(n.x-t.x,n.y-t.y),a=1-r,c=Math.max(0,o);return{x:a*a*t.x+2*a*r*s+r*r*n.x,y:a*a*t.y+2*a*r*i+r*r*n.y,r:c+(t.r-c)*Math.pow(1-e,1.6),balle:e<1?1:0,point:e<1?0:1}}function _Q(e){const t=Jt.eclat;return e<=t.de||e>=t.en?0:e<t.haut?Sf((e-t.de)/(t.haut-t.de)):Math.pow(1-(e-t.haut)/(t.en-t.haut),2)}function Wy(e){return Sf((e-Jt.trait.de)/Jt.trait.en)}const qQ=oe.parait,Kl=Math.PI*2,pp=$.paroi.lignes.n,rr=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},je=13,Mr=Ce.change;function bM(e,t){return Mr.de+Mr.en*e/Math.max(1,t)}function Hy(e,t){return 1-rr((t-e)/Mr.fond)}const xM=Ce.rassemble.de,qd=Ce.rassemble.de+Ce.rassemble.en,HE=Ce.fin;function Od(e,t,n=!1){if(!e||n||!e.apresUnFaux||!e.cartes||e.depuis<0)return-1;const o=Math.max(0,t-e.depuis)*q;return o<HE?o:-1}const OQ=xM;function vM(e,t=!1){return!e||e.verdict<Vy||!n2(e,t)?-1:(e.verdict-Vy)*q}function UQ(e){return rr((e-qd)/Ce.trait)}function NQ(e){return rr((e-qd)/Ce.verre.en)}function QQ(e){const t=UQ(e),n=e>=qd;return{verre:NQ(e),lignes:Array.from({length:pp},()=>t),joint:()=>n,jointEn:()=>n}}function jQ(e){return e>=xM}function GQ(e){const t=Ce.cartes;return{carte:1-rr((e-Ce.carte.de)/Ce.carte.en),trace:1-rr((e-Mr.de)/Mr.en),marques:1-rr(e/t.marques),pile:1-rr(e/t.rentrent)}}function zQ(e){return e<Ce.balle.de?-1:Math.min(1,(e-Ce.balle.de)/(HE-Ce.balle.de))}function VQ(e,t,n,o){const r=WE(1-Math.max(0,Math.min(1,e)),t,n,o);return{x:r.x,y:r.y,r:r.r}}function JQ(e){const{de:t}=Ce.balle,{avant:n,haut:o,apres:r}=Ce.balle.eclat,s=t-n,i=t+o,a=t+r;return e<=s||e>=a?0:e<i?rr((e-s)/(i-s)):Math.pow(1-(e-i)/(a-i),2)}function MM(e,t){const n=oa(e,e.ici,t);return{boite:n.boite,rayon:oe.carte.rayon*n.s,depart:{x:n.ax,y:n.ay}}}const WQ=e=>.5-Math.sin(Math.asin(1-2*Math.max(0,Math.min(1,e)))/3);function HQ(e,t){const n=e.ici,o=e.pts[n];if(!o||o.length<2)return[];const r=t2(e,n,oa(e,n,t)),s=o.map(f=>r(f,f.z)),i=o.length,a=[];let c=0,l=0;for(let f=1;f<i;f++){const[d,h]=s[f-1],[p,m]=s[f],g=Math.hypot(p-d,m-h);for(;c<=l+g;){const y=g>0?(c-l)/g:0,b=(f-1+y)/i,M=a.length,x=Ce.trace.pas*(1-Ce.trace.inegal+2*Ce.trace.inegal*V(je,M,24,0));c+=x,a.push({x:d+(p-d)*y+(V(je,M,25,0)-.5)*2*Ce.trace.hors,y:h+(m-h)*y+(V(je,M,26,0)-.5)*2*Ce.trace.hors,allume:Math.max(0,Mr.de+Mr.en*WQ(1-b)-.12),taille:V(je,M,20,0),phase:V(je,M,21,0)*Kl})}l+=g}return a}function YQ(e,t,n,o){return Array.from({length:e},(r,s)=>s).sort((r,s)=>r+t*V(je,r,o,n)-(s+t*V(je,s,o,n)))}function XQ(e){const t=$.longueur,n=$.paroi.joint,o=Math.ceil((e+$.proche)/t/n)*n,r=Math.floor((e+$.loin)/t),s=[];for(let i=o;i<=r;i+=n)s.push(i);return s}function KQ(e,t,n,o,r){const s=e/Math.max(1,t),i=a=>(a%s+s)%s+n*V(je,a,r,o);return Array.from({length:e},(a,c)=>c).sort((a,c)=>i(a)-i(c)||a-c)}const YE=KQ(Ce.tour.morceaux,Ce.tour.departs,Ce.tour.mele,0,27),Yy=V(je,0,35,0);function ZQ(){const e=[];return YE.forEach((t,n)=>e[t]=bM(n,Ce.tour.morceaux)),e}function XE(e){const t=e.lettres;if(!t.length){const n=e.reglage.morceaux,{x0:o,large:r}=ej(e.points);return Array.from({length:n},(s,i)=>({x0:i===0?-1e6:o+i*r/n,x1:i===n-1?1e6:o+(i+1)*r/n}))}return SE(t)}function ej(e){const t=e.map(o=>o.x),n=t.length?Math.min(...t):0;return{x0:n,large:Math.max(1e-6,(t.length?Math.max(...t):0)-n)}}function KE(e){return Math.min(Ni.pas,Mr.en/Math.max(1,e-1))}function ZE(e){const t=(r,s)=>{const i=[];return YQ(r,e.reglage.mele,0,s).forEach((a,c)=>i[a]=bM(c,r)),i},n=e.lettres.length||e.reglage.morceaux,o=KE(n);return{texte:Array.from({length:n},(r,s)=>Mr.de+Zm(s)*(o/Ni.pas)),cadre:t(e.reglage.cadre,e.slot+1)}}function tj(e){const t=ZE(e),n=XE(e),o=(l,f)=>Mr.fond*.6*V(je,l,f,e.slot),r=KE(e.lettres.length||e.reglage.morceaux)/Ni.pas,s=e.points.map((l,f)=>{const d=t.texte[PE(n,l.x)];return{...l,allume:d+Ni.fond*.6*r*V(je,f,36,e.slot),depart:d+(fM(d)-d)*r}}),i=_d(e.plaque.cadre),a=e.reglage.cadre,c=Ce.trace;for(let l=0,f=0;l<i.long;f++){const d=l/i.long,h=i.point(d),p=t.cadre[Math.min(a-1,Math.floor(d*a))]+o(f,41);s.push({x:h.x+(V(je,f,37,e.slot)-.5)*2*c.hors,y:h.y+(V(je,f,38,e.slot)-.5)*2*c.hors,taille:V(je,f,39,e.slot),phase:V(je,f,40,e.slot)*Kl,allume:p,depart:p+Ce.brille}),l+=c.pas*(1-c.inegal+2*c.inegal*V(je,f,42,e.slot))}return s}const nj={trace:[],tete:[]};let Ic=null;function eS(e,t,n,o,r=nj,s=e.avance){const i=o.boite,a=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}|${i.x}|${i.y}|${i.w}|${i.h}|${o.rayon}|${s}`;if(Ic&&Ic.tube===e&&Ic.cle===a&&Ic.sources===r)return Ic.etoiles;const c=yv(e),l=_d(o).point,f=an.depart.carte.etoiles,d=Math.ceil(an.depart.etoiles.max/pp),h=[],p=(C,L)=>({i:C,x0:0,y0:0,cible:L,de:"tour",allume:0,depart:0,arrivee:qd,r0:f.r,a0:f.vif,taille:V(je,C,3,0),phase:V(je,C,4,0)*Kl});for(let C=0;C<pp;C++){let L=zE(e,t,n,C);if(L.length>d){const k=d/L.length;L=L.filter((P,S)=>V(je,C*10007+S,5,0)<k).slice(0,d)}L.forEach((k,P)=>h.push(p(C*10007+P,{ligne:C,z:k.z})))}const m=h.slice(),g=Ce.rond.etoiles;for(const C of XQ(s))for(let L=0;L<g;L++){const k=1e6+(C&4095)*1009+L;h.push(p(k,{rond:C,u:(L+V(je,k,8,0))/g}))}const y=Ce.tour,b=h.slice().sort((C,L)=>V(je,C.i,29,c)-V(je,L.i,29,c)||C.i-L.i);b.forEach((C,L)=>{const k=Math.min(y.morceaux-1,Math.floor(L*y.morceaux/b.length)),P=YE[k],S=l(Yy+(P+V(je,C.i,28,c))/y.morceaux);C.x0=S.x,C.y0=S.y,C.allume=bM(k,y.morceaux)+Mr.fond*.6*V(je,C.i,2,c),C.depart=C.allume+Ce.brille});const M=[],x=(C,L)=>m[Math.floor(V(je,C,L,c)*m.length)%m.length];m.length&&r.trace.forEach((C,L)=>{M.push({...x(L,22),i:2e6+L,x0:C.x,y0:C.y,de:"trace",allume:C.allume,depart:C.allume+Ce.brille,r0:f.r,a0:f.vif,taille:C.taille,phase:C.phase})}),m.length&&r.tete.flatMap(C=>tj(C)).forEach((C,L)=>{M.push({...x(L,23),i:3e6+L,x0:C.x,y0:C.y,de:"tete",allume:C.allume,depart:C.depart,r0:ho.eclat.r,a0:1,taille:C.taille,phase:C.phase})});const A=Ce.rassemble.portee,w=[...h,...M].map(({i:C,...L})=>({...L,xe:L.x0+(n.x+V(je,C,30,c)*n.w-L.x0)*A,ye:L.y0+(n.y+V(je,C,31,c)*n.h-L.y0)*A}));return Ic={tube:e,cle:a,sources:r,etoiles:w},w}function oj(e,t,n,o){if(!n.length)return null;const{cx:r,cy:s,f:i}=Wn(t),a="ligne"in o?o.z:Math.max($.proche,Math.min($.loin,o.rond*$.longueur-e.avance));let c=n[0];for(const h of n)if(c=h,a>=h.z0)break;const[l,f]=Pi(c,a),d="ligne"in o?e.tour+(o.ligne+.5)*Kl/pp:e.tour+o.u*Kl;return{x:r+i*(Math.cos(d)+l)/a,y:s-i*(Math.sin(d)+f)/a,force:Math.pow(Math.max(0,1-a/$.loin),1.2)}}function tS(e,t,n,o,r=e.arrivee){const s=an.depart.etoiles,i=rr((t-e.allume)/Math.max(.05,Math.min(.3,e.depart-e.allume))),a=rr((t-r)/Ce.fond);if(i<=0||a>=1)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:0,pris:0};const c=Math.max(e.depart,Math.min(xM,r-.001)),l=Math.max(0,Math.min(1,(Math.min(t,c)-e.depart)/Ce.rassemble.eparpille)),f=1-(1-l)*(1-l),d=e.x0+(e.xe-e.x0)*f,h=e.y0+(e.ye-e.y0)*f,p=Number.isFinite(r)?rr((t-c)/Math.max(1e-6,r-c)):0,m=gM(e.taille,e.phase,t);let g=e.r0+(s.r*.9-e.r0)*f,y=e.a0+(s.calme-e.a0)*f;g+=(s.r-g)*p,y+=(s.vif-y)*p;const b=Math.sin(p*Math.PI)*(e.phase/Kl-.5)*40,M=n-d,x=o-h,A=Math.hypot(M,x)||1;return{x:d+M*p-x/A*b,y:h+x*p+M/A*b,r:g*m.r,alpha:i*y*m.a*(1-a),eclat:p*(1-a),pris:p}}function nS(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1,cartes:null,avance:0,ciel:{x:0,y:0}}}function Pw(e,t){return t(ur(e.graine))}function oS(e){return 1+e.chutes+e.refaits}function rS(e,t){const n=oS(t);if(n<=1)return e;const o=md(e.traces.map((r,s)=>s),ur((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function sS(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function rj(e,t,n=!1){return!e||n||e.apresUnFaux?1:Math.min(1,sS(e,t)/q1.fondu)}function Xy(e){return!e||e.depuis<0}function iS(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0,avant:"",roule:1,brise:-1};const o=sS(e,t)-(e.apresUnFaux&&!n?qd:0),{vient:r,tenue:s,part:i,roule:a}=q1.etiquette,c=oS(e),l=`Essai ${c}`,f=String(c-1);if(o<0)return{texte:l,alpha:0,avant:f,roule:1,brise:-1};if(n){const p=o<s?1:1-(o-s)/i;return{texte:l,alpha:Math.max(0,p),avant:f,roule:1,brise:-1}}if(o>=s)return{texte:l,alpha:0,avant:f,roule:1,brise:o-s};const d=o<r?o/r:1,h=Math.max(0,Math.min(1,(o-a.de)/a.duree));return{texte:l,alpha:Math.max(0,Math.min(1,d)),avant:f,roule:1-(1-h)*(1-h)*(1-h),brise:o-s}}const sj=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],ij=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function wM(e){return e.etape==="meme"?ij:sj}function Tw(e,t){const n=Ls.couleurs;return e==="meme"&&t?n[t]:n[e]}function aj(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function aS(e){return e!=="retenir"}function o2(e){return e!=="esquiver"}const cj=1/60,lj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function uj(e,t,n,o=!1){const r=Ls,s=((n-e.debut)*cj-t*r.entre)/r.allume;return o?s>=0?1:0:lj(s)}const r2=(e,t,n)=>Math.max(t,Math.min(n,e)),xa=(e,t,n)=>e+(t-e)*n,Pf=e=>{const t=r2(e,0,1);return t*t*(3-2*t)},yg=Math.PI*2,fj=(e,t)=>(e%t+t)%t,ac=es+Math.round(Ue.zephyr.spirale*se.effondrement/q);function cS(e){return 1-(1-r2((Et(e)-ac)/(Et(Bn)-ac),0,1))**2}function dj(e){const t=Uo(e).effondrement,n=Ue.zephyr;return Pf((t-n.rouleDe)/n.rouleEn)}function bg(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function lS(e){const t=Wn(e);return{...Xm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function hj(e,t){const n=t.sphere(e),o=lS(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/zi,s:n}}function pj(e,t,n){const o=Ue.zephyr,r=lS(n.cadre).r/zi,s=Pf((Et(e)-ac)*q/o.retrecit),i=n.sphere(es).r,a=i>0&&n.rFin>i&&t.r>0?r2(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return xa(xa(1,o.fond,s),r,Pf((a-.25)/.75))}function uS(e,t){const n=Ue.zephyr,o=t.sphere(ac),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=fj(Math.PI/2-i,yg)+yg*n.tours,l=mj,f=Math.min(n.prise,l),[d,h]=fS(f,l,l);let p=2*yg*Wr.elan/Wr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:l,w0:m,we:p}}const mj=Math.max(.1,(Et(Bn)-Et(ac))*q);function fS(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,l=(n*n-e*e)/2/t;i+=c-l,a+=l}return[i,a]}function gj(e,t){const n=r2((Et(t)-Et(ac))*q,0,e.duree),[o,r]=fS(Math.min(Ue.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function Dw(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),l=Math.hypot(a,c);return l>0?1/l:1/0}function AM(e,t,n,o=!1){const r=Uo(e);if(e<es||r.entree>=1)return null;const s=Ue.zephyr,i=dj(e);if(o){const _=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:aL(e),regard:1,alpha:1-r.entree,croise:!0,sx:_.x,sy:_.y}}const a=cS(e),c=n.sphere(e),l=Pf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:l,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=uS(t,n),d=hj(e,n),h=xa(s.plat,1,a),p=xa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+gj(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=pj(e,c,n),M=Pf(a/s.borneEn),x=s.marge*b+1,A=n.cadre,w=_=>xa(Math.min(Math.max(0,_),x),x,M),C=A.x+w(t.x-A.x),L=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>C&&c.x<L&&c.y>k&&c.y<P){const _=Dw(c,g,y,C,L,k,P),F=n.sphere(ac),R=Math.min(Math.max(0,t.x-A.x),x),U=Math.min(Math.max(0,A.x+A.w-t.x),x),O=Math.min(Math.max(0,t.y-A.y),x),W=Math.min(Math.max(0,A.y+A.h-t.y),x),j=Dw(F,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-W),Y=xa(Math.max(1,f.d0/j),1,M);S=Math.max(0,bg(p,-1e9,_*Y,s.borneDouce*M))}const T=bg(c.x+g*S,C,L,s.borneDouce*M),I=bg(c.y+y*S,k,P,s.borneDouce*M),B=xa(1,s.regardTube,r.entree);return{x:T,y:I,echelle:b,roule:i,lisere:l,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const er={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function yj(e,t,n){const o=e-t<er.memoire,r=e-n<er.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const bj=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],fs=[];let Er=null,Rw=!1;function xj(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vj(){Er||(Er=document.createElement("canvas"),Er.className="etincelles",Er.setAttribute("aria-hidden","true"),document.body.appendChild(Er));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(Er.width!==Math.round(t*e)||Er.height!==Math.round(n*e))&&(Er.width=Math.round(t*e),Er.height=Math.round(n*e));const o=Er.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function Mj(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function pn(e,t){return e+Math.random()*(t-e)}function Pn(e,t){const[n,o,r]=dS(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function dS(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function wj(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=er.trainee*a,l=e.createLinearGradient(t,n,t+i*c,n);l.addColorStop(0,Pn(o,.85*r)),l.addColorStop(.35,Pn(o,.35*r)),l.addColorStop(1,Pn(o,0)),e.fillStyle=l;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=er.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,Pn(o,.45*r)),h.addColorStop(1,Pn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,Pn(o,.9*r)),p.addColorStop(1,Pn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function Aj(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+pn(-.4,.4),n+pn(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function Bw(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function Cj(e,t,n,o){const r=n?1:-1,s=Math.floor(er.debit*o+Math.random());for(let i=0;i<s&&fs.length<er.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",l=Math.round(c==="braise"?pn(30,48):c==="gerbe"?pn(16,26):pn(er.vieMin,er.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;fs.push({x:e,y:t,vx:d?pn(-.4,.9)*r:pn(1.2,3.4)*r*f,vy:d?h*pn(1.1,2.3)*f:pn(-1.1,1.1)*f,vie:l,vieMax:l,genre:c})}if(Math.random()<.35*o&&fs.length<er.max+8){const i=Math.round(pn(34,56));fs.push({x:e,y:t-1,vx:pn(.15,.35)*r,vy:pn(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function kj(e){e.lineCap="round";const t=[];for(let n=fs.length-1;n>=0;n--){const o=fs[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=pn(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){fs.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=Bw(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const l=Math.round(pn(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+pn(-.5,.5),vy:o.vy*.5+pn(-.5,.5),vie:l,vieMax:l,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=Bw(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)fs.length<er.max+12&&fs.push(n);e.globalAlpha=1}function hS(e){requestAnimationFrame(hS);const t=vj();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of bj){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&Mj(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>er.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=yj(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const l=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;wj(t,l,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(Aj(t,l,f,o.meche),Cj(l,f,o.bout==="droite",o.meche))}kj(t)}function Lj(){Rw||xj()||typeof requestAnimationFrame!="function"||(Rw=!0,requestAnimationFrame(hS))}function Ej(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function pS(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function CM(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function Sj(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function mS(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function Pj(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:pS(r,i).trim(),boite:c,st:i})}return t}function s2(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:pS(n,i),boite:s,st:i}}function gS(e,t){if(typeof requestAnimationFrame!="function")return null;const n=Pj(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),l=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-l,h=c/a,p=l/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:I,st:B}of n){M.font=CM(B),"letterSpacing"in M&&(M.letterSpacing=Sj(B)),M.fillStyle=B.color;const _=M.measureText(T),F=parseFloat(B.fontSize)||16;M.fillText(T,I.left,mS(_,F,I.top,I.height))}const x=M.getImageData(0,0,f,d).data,A=[],w=[];let C=1/0,L=-1/0,k=1/0,P=-1/0;for(let T=0;T<d;T++)for(let I=0;I<f;I++)(x[(T*f+I)*4+3]??0)<=8||(A.push(I),w.push(T),T<C&&(C=T),T>L&&(L=T),I<k&&(k=I),I>P&&(P=I));if(!A.length)return null;const S=Ej(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:x,xs:A,ys:w,haut:C,bas:L,gauche:k,droite:P,lignes:S}}function yS(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Zl=Ne.fil;function Tj(e,t,n,o,r,s,i,a,c,l){const f=Zl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:l?Array.from({length:f},(g,y)=>Math.max(s,l(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function Dj(e){const t=Zl.effrite;return t.de+e/Math.max(1,Zl.points-1)*t.duree}function Rj(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Zl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<Dj(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function Fw(e){return e.manges.every(Boolean)}function bS(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Zl.minceEn));return e.larg*(1+(Zl.mince-1)*n)}const xS=Math.PI*2;function kM(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function ra(e){return Math.abs(kM(e))}function Lc(e){if(kM(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function LM(e){return Math.max(Ue.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function EM(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],l=e[2*i],f=e[2*i+1],d=a*f-l*c;t+=d,n+=(a+l)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function Bj(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const l=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&l.push(d,h),y>=0!=b>=0){const M=y/(y-b);l.push(d+(m-d)*M,h+(g-h)*M)}}s=l}return s.length>=6?s:[]}function vS(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function SM(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*xS;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function mp(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[l,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(l+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function Fj(e){return p_(Ue.pas)*e}function MS(e,t){return{parts:Math.max(Ue.partsMin.rond,Math.round(xS*e/t)),anneaux:Math.max(Ue.anneauxMin,Math.round(e/t))}}function $j(e,t,n,o){const{parts:r}=MS(n,o);return SM(e,t,n,Math.max(LM(n),3*r))}function wS(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,l=[];for(let d=0;d<=r;d++){l[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ue.bougeX*a:0,m=h%s?(i()-.5)*Ue.bougeY*c:0;l[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=l[d][h],m=l[d+1][h],g=l[d+1][h+1],y=l[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function AS(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),l=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)l(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)l(y,m/r,g);f.push(g)}}return f}function Ij(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const _j=1e-6;function qj(e,t){const n=t.length/2,o=kM(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,l=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,l)<_j)continue;const f=(p,m)=>o*(c*(m-a)-l*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],x=f(m,g),A=f(b,M);if(x>=0&&h.push(m,g),x>=0!=A>=0){const w=x/(x-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const Oj=1e-6,Uj=64;function Ky(e,t,n,o){const[r,s,i,a]=vS(e);let c=Math.max(2,Math.round((i-r)/t)),l=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of wS(r,s,i,a,c,l,o)){const h=qj(d,e);h.length&&ra(h)>Oj&&f.push(h)}if(f.length>=n||c*l>=Uj)return f;c++,l++}}function Nj(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function $w(e,t,n,o){if(Ij(e))return Ky(e,t,n,o);const[r,s]=EM(e),i=Math.max(n,Math.round(Nj(e)/t)),a=Math.max(Ue.anneauxMin,Math.round(Math.sqrt(ra(e)/Math.PI)/t));return AS(r,s,e,i,a,o)}function Iw(e,t,n,o,r){const{parts:s,anneaux:i}=MS(n,o);return AS(e,t,$j(e,t,n,o),s,i,r)}function i2(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function Qj(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||i2(e)&&!e.ar}function jj(e){return i2(e)&&!!e.ar||e.t==="heart"}const PM=2;function gp(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function Ud(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function Nd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function Gj(e,t,n,o){return zj(e,t,Fj(n),o).map(Lc)}function zj(e,t,n,o){const r=e.y??0,s=Ue.partsMin;if(e.t==="dot"&&!e.ar)return Iw(e.x,r,(e.s??0)*.5,n,o);if(i2(e)&&!e.ar)return $w(CS(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Os(e,t)){const[c,l,f,d]=a;if(!(d-l>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-l)/n));i.push(...wS(c,l,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,l=e.w??ge,f=[e.x,i-a,e.x+l,i-a,e.x+l/2,i-c/2],d=[e.x,i+a,e.x+l,i+a,e.x+l/2,i+c/2];return[...Ky(f,n,s.forme,o),...Ky(d,n,s.forme,o)]}case"bomb":return Iw(e.x,r,Ud(e),n,o);case"bombsq":{const i=Nd(e),a=mp(e.x-i,r-i,2*i,2*i,3,Ue.pointsCoin);return $w(a,n,s.carre,o)}default:return[]}}function CS(e){return Lc(kS(e))}function kS(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return SM(e.x,t,n*.5,LM(n*.5));case"square":return mp(e.x-n/2,t-n/2,n,n,4,Ue.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return mp(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ue.pointsCoin)}default:return[]}}function Vj(e,t){const n=e.y??0;if(i2(e))return[kS(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Os(e,t)){const[i,a,c,l]=s;if(!(l-a>.5)||!(c-i>.5))continue;const f=LS(e,r);o.push([i+f,a,c+f,a,c+f,l,i+f,l])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=Ud(e);return[SM(e.x,n,o,LM(o))]}case"bombsq":{const o=Nd(e);return[mp(e.x-o,n-o,2*o,2*o,3,Ue.pointsCoin)]}default:return[]}}function LS(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const _w=24,Jj=22,Zy=[12,21],ES=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Zy.join(" ")}${ES.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function SS(e,t,n,o){const r=o/_w,s=a=>t+(a[0]-_w/2)*r,i=a=>n+(a[1]-Jj/2)*r;e.moveTo(s(Zy),i(Zy));for(const[a,c,l]of ES)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(l),i(l));e.closePath()}const TM=1.2;function Tf(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function Qd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function PS(e,t,n,o,r,s,i=Em.lavis,a=Ei.large){const c=o/24,l=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,Tf(r,i.centre)),f.addColorStop(.75,Tf(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=l*s,e.fillStyle=f,e.beginPath(),SS(e,t,n,o),e.fill(),e.globalAlpha=l*s*Ei.opacite,e.strokeStyle=Qd(r,Ei.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=l}const Wj=(e,t,n)=>e+(t-e)*n,Hj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Qo(e,t,n,o,r,s,i){const a=Vo.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?Vo.obstacle:1),c=(r()-.5)*2*Vo.ecart,l=Vo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Vo.tourne,d=n*q/Vo.grandit,h=i===void 0?1:Vo.grain*Wj(Vo.petit,1,Hj(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:l,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function TS(e){return!1}function DS(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),l=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return l.x=e.x+Math.cos(a)*c,l.y=e.y+Math.sin(a)*c,l.e=i.e0*(1-s)**Vo.fonte,l.rot=e.rot*s,l.u=0,l.vers=0,l}function Yj(e,t){return 0}function qw(e,t){return 0}function mo(e){return e/se.ecranRef}const yi=Ue.obstacles;function Ti(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function Ru(e,t){if(e.t==="couloir")return Os(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function RS(e,t,n){return Ru(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function Xj(e,t){let n=1/0;for(const[o,r,s,i]of Ru(e,t)){const a=Math.max(o-u.birdX,0,u.birdX-s),c=Math.max(r-u.birdY,0,u.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function Ow(e,t,n){let o=n?1/0:-1/0;for(const r of Ru(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function Kj(e,t,n){return Ru(e,n).every(o=>o[2]<=t)}function js(){const e=Rs(Pe,!1),t=N.origine,n=N.largeur||u.width,o=N.hauteur||u.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:qv(n,o,{x:e.x+t.x,y:e.y+t.y})}}function jd(e,t,n){return cc(e,t+e.ox,n+e.oy)}function cc(e,t,n){return rL(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const eb=3;let Ah=null;function Zj(e,t=u.width,n=u.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Ah&&Ah.cle===o)return Ah.t;const r=Math.max(1,Math.ceil(n/eb)),s=[];for(let a=0;a<=r;a++)s.push(jd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ue.bordNoir*s.length)-1)];return Ah={cle:o,t:i},i}function Uw(){return u.gcPhase!=="montee"||u.gcT<Pe?!1:u.gcT>=Zj(js())}function eG(e,t,n){const o=[];for(const[r,s,i,a]of Ru(e,n)){const c=Math.max(0,r),l=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<l)continue;const h=Math.max(1,Math.ceil((f-c)/eb)),p=Math.max(1,Math.ceil((d-l)/eb));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,l,g,d)}for(let m=1;m<p;m++){const g=l+(d-l)*m/p;o.push(c,g,f,g)}}return o}function tG(e,t){let n=1/0;for(const[r,s,i,a]of Ru(e,u.height)){const c=Math.max(r-t.x,0,t.x-i),l=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,l))}const o=ze.proche*L_(n-Ov(t.H),t.dmax);return D_(o)}function nG(e,t,n=u.gcT,o=!1,r=0){const s=tG(e,t);if(s>n+r)return s;const i=eG(e,u.width,u.height);let a=1/0;for(let c=0;c<i.length;c+=2){const l=jd(t,i[c],i[c+1]);if(l<a&&(a=l,o&&a<=n))return a}return a}function ul(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:u.gcT,x0:e.x,y0:Ti(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??Ti(e):Ti(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function BS(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),Z()?ul(e,"palit",o,o,n):Qj(e)?ul(e,"fendu",o,-1,n):jj(e)&&!(e.t==="heart"&&e.rare)?ul(e,"entier",o,-1,n):ul(e,"palit",o,o,n)}function FS(e){if((e.t==="bomb"||e.t==="bombsq")&&gp(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function oG(){const e=u.width,t=u.height,n=u.gcT;for(const o of u.obs)if(!o.dead&&(o.gc?.eclats.length||FS(o),!o.gc)){if(!RS(o,e,t)){o.dead=!0;continue}o.gc=BS(o,n,!1)}}function rG(e,t,n){FS(e),t.x0=e.x,t.y0=Ti(e);for(const o of Gj(e,u.height,mo(u.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function $S(){return 1-(1-Qs())*Ss()}function tb(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function sG(e){return e.t==="gate"?(e.flash??0)>0?Ha:nt:H}function nb(e,t){const n=Rs(u.gcT,!1);return n.r>yi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-yi.margeSphere}function IS(e,t,n,o,r,s,i=0){const a=u.height,c=_S(t,-o,-r),l=i?c:Bj(c,0,0,u.width,a);if(!l.length)return!1;const[f,d]=EM(l),h=$S();return u.gcPremier.pieces.push({sorte:"eclat",p:Qo(f+N.origine.x,d+N.origine.y,n,{sorte:"obstacle"},s,mo(a),ra(l)),poly:l.map((p,m)=>p-(m%2?d:f)),v:Ne.elan*o,encre:tb(sG(e),h),terne:tb(nt,h),trait:i}),!0}function iG(e,t,n,o,r){const s=$S(),i=tb(Tu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));u.gcPremier.pieces.push({sorte:"coeur",p:Qo(n+N.origine.x,o+N.origine.y,t,{sorte:"obstacle"},r,mo(u.height)),rang:-1,larg:(e.s??0)*TM,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:Ei.large})}function aG(e){const[t,n,o,r]=vS(e);return t>=0&&n>=0&&o<=u.width&&r<=u.height}function _S(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function cG(e=Math.random){const t=u.gcT,n=u.width,o=u.height,r=u.gcPhase==="montee",s=u.gcPhase==="effondrement",i=r||s,a=js();for(const c of u.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=ul(c,"palit",t,t);else if(RS(c,n,o)&&Kj(c,n,o))c.gc=BS(c,t,!0);else continue;const l=c.gc,f=l.px-c.x,d=l.py-Ti(c);if(l.px=c.x,l.py=Ti(c),r&&(c.t==="bomb"||c.t==="bombsq")&&l.des<t&&!Hr(c)&&t<l.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<l.tb&&(l.palitDes===l.tb&&(l.palitDes=m),l.tb=m,l.tb0=Math.min(l.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<l.tb){const m=c.t==="bomb"||c.t==="bombsq",g=nG(c,a,t,!m,m?Ue.fleches/q:0);m?g-t<=Ue.fleches/q&&(l.tb0=Math.min(l.tb0,Math.max(g,t+Math.round(Ue.fleches/q)))):l.tb0=Math.min(l.tb0,g),(m?t>=l.tb0:t>=g)&&(l.tb=t)}const h=Ow(c,o,l.sorte==="entier"),p=s&&(Xj(c,o)<yi.pres||f>0&&h<yi.bord);if(p&&t<l.tb&&(l.tb=t),l.palitDes>t&&t>=l.tb&&(l.palitDes=t),l.palitDes>=0){(t-l.palitDes)*q>=Ne.palit&&(c.dead=!0);continue}if(l.avale>=0){(t-l.avale)*q>=yi.avale&&(c.dead=!0);continue}if(l.sorte==="fendu"){i&&!l.eclats.length&&t>=l.tb&&rG(c,l,e);const m=c.x-l.x0,g=Ti(c)-l.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of l.eclats){if(i&&M.cache<0&&M.avale<0){const A=_S(M.poly,m,g),[w,C]=EM(A);if(M.tb===1/0&&t>=l.tb&&(b||jd(a,w,C)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(nb(w,C))M.avale=t;else{const L=IS(c,A,t,f,d,e);M.cache=L?t+Ne.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=yi.avale)&&(M.cache<0||M.cache>t)&&y++}l.eclats.length&&!y&&(c.dead=!0)}else l.sorte==="entier"&&(i&&l.cache<0&&t>=l.tb&&!lG(c,l,t,f,d,e)&&f>0&&Ow(c,o,!0)<0&&(l.palitDes=t),l.cache>=0&&t>=l.cache&&(c.dead=!0))}for(const c of u.obs)!c.dead&&(c.flash??0)>0&&(!r||Hr(c))&&(c.flash=(c.flash??0)-1)}function lG(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*TM/2+2;return e.x-c<0||e.x+c>u.width||i-c<0||i+c>u.height?!1:(nb(e.x,i)?t.avale=n:(iG(e,n,e.x-o,i-r,s),t.cache=n+Ne.relais),!0)}const a=CS(e);return aG(a)?(nb(e.x,i)?t.avale=n:(IS(e,a,n,o,r,s,e.ar?PM:0),t.cache=n+Ne.relais),!0):!1}function uG(){const e=u.gcT;for(const t of u.obs){if(t.dead)continue;const n=t.gc??(t.gc=ul(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function fG(){for(const e of u.obs)e.gc&&(Hr(e)?e.dead=!0:delete e.gc)}function dG(){u.obs=[],u.eclatsFente=[],u.floats=[],u.braise=null}function DM(e,t=u.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/yi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/Ne.palit)):1}function hG(e,t=u.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/yi.avale))}function qS(e,t=u.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ue.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const Df=(e,t,n)=>Math.max(t,Math.min(n,e)),fl=(e,t,n)=>e+(t-e)*n,RM=e=>{const t=Df(e,0,1);return t*t*(3-2*t)},pG=Math.PI*2,n1=6,qa=.001,Rf=.999,mG=Pe,Rl=Et(xc),OS=Et(Bn)+ft.reforme/q,gG=Math.ceil(Bn+ft.reforme/q);function ob(e,t=!1){return 0}function yG(e){const t=Et(e);return t<Rl?t>=$o()?1:0:(1-Df((t-Rl)/(OS-Rl),0,1))**2}function Nw(e,t=!1){return t?0:e>=xc?1:0}function US(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const NS=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ft.boite,r=ft.pas,{queue:s,bec:i}=ft.corps,a=[];let c=0;for(let l=0;e+l*r<t;l++)for(let f=0;n+f*r<o;f++){const d=e+(l+.5)*r,h=n+(f+.5)*r,p=Df((d-s)/(i-s),0,1),m=Df(ft.hasard*V(n1,l,f,0)+(1-ft.hasard)*p,.001,.999),g=US(mG,xc,b=>yG(b)>=m),y=Rl+(1-Math.sqrt(m))*(OS-Rl);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=zi,tr:y,an:pG*V(n1,l,f,1),loin:ft.loin+ft.plusLoin*V(n1,l,f,2)})}return a})();(()=>{const e=new Map;for(const t of NS){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function bG(e){return[]}const QS=[0,1].map(e=>{const t=ft.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ft.oeilDe+ft.oeilEn*V(n1,100+e,o,r)});return n});function BM(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const bi=2/ft.oeil;function xG(e,t=0){const n=(m,g)=>m+(g-m)*e,o=zi,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],l=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,x=1-M;a.push([x*x*m[0]+2*x*M*g[0]+M*M*y[0],x*x*m[1]+2*x*M*g[1]+M*M*y[1]])}};return p([r,i],c,l),p(l,f,d),p(d,h,[r,-i]),a}function vG(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,l]=n[s];a>t!=l>t&&e<(c-i)*(t-a)/(l-a)+i&&(o=!o)}return o}function MG(e,t=!1){return[]}function FM(e){const t=Uo(e).effondrement;return RM((t-Ue.zephyr.rouleDe-ft.detacheApres)/ft.detacheEn)}function wG(e){const t=ft.rentre/q;return RM((Et(e)-(Rl-t))/t)}const rb=US(es,xc,e=>FM(e)>0);function AG(e,t){const n=xc-rb+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=AM(rb+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function CG(e,t){const n=Df(t-rb,0,e.long.length-1);return e.long[Math.floor(n)]}function kG(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:fl(e.xs[r],e.xs[s],i),y:fl(e.ys[r],e.ys[s],i)}}const a2=e=>3.5*(1+.75*e);function LG(e,t,n,o){const r=FM(e),s=wG(e);if(r<=.01||s>=Rf)return null;const i=CG(o,e),a=zi*t.echelle,c=a2(t.peur)*t.echelle,l=ft.chevauche,f=1-RM(r*1.5),d=h=>{const p=(a+c)*(1-l)+h*2*c*(1-.5*l),m=i-p*r*(1-s),g=kG(o,m),[y,b]=n[h];return{x:fl(fl(g.x,y,f),t.x,s),y:fl(fl(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function Qw(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const jS=2*De.aller+De.tenue,EG=Math.max(jS,De.retard+1);function SG(e){return e<0||e>=jS?0:e<De.aller?Qw(e/De.aller):e<De.aller+De.tenue?1:1-Qw((e-De.aller-De.tenue)/De.aller)}function PG(e){const t=Math.hypot(1,De.haut);return[e*De.portee/t,-.35*De.portee/t]}function yp(e,t){const n=u.pretBleuAge,o=u.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=SG(s),[a,c]=PG(r);return[e+(a-e)*i,t+(c-t)*i]}function GS(e){return e<0?Ui:Pu}const TG=9;function DG(e){u.smoke.push({x:u.birdX+e*TG,y:u.birdY-2,vx:e*De.elan,vy:-1.6*De.monte,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,pouvoir:e})}function jw(e,t){return e<0?-1:(e===De.retard&&DG(t),e+1>=EG?-1:e+1)}function RG(){if(u.apercu)return;const e=Hv()||np(u.pretBleu,u.slowGauge,u.slowActive),t=Yv()||np(u.pretRouge,u.wipeGauge,u.bouOn);u.pretBleuAge=e&&!u.pretBleu?0:jw(u.pretBleuAge,-1),u.pretRougeAge=t&&!u.pretRouge?0:jw(u.pretRougeAge,1),u.pretBleu=e,u.pretRouge=t}function $M(){return u.gcPhase==="montee"&&u.gcT>=Pe}const Bf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),sb=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function zS(){return 1-(1-Qs())*Ss()}function VS(e,t,n,o,r,s,i,a){const c=o/2,l=Lc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Qo(t+N.origine.x,n+N.origine.y,r,{sorte:"vol"},a,mo(u.height),ra(l)),poly:l,v:0,encre:s,terne:i})}function Gw(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),l=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>l+o)continue;const d=Math.max(0,Math.min(1,f/l)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const zw=new Map;function JS(e){const t=zw.get(e);if(t)return t;const n=Vh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,l=(a+.5)*n;Gw(c,l,e,n*.75)&&r.push({x:c,y:l,encre:Gw(c,l,e)})}const s={pas:n,c:r};return zw.set(e,s),s}function BG(e,t,n=u.gcT,o=js(),r=Math.random){const{pas:s,c:i}=JS(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),l=Z(),f=Bf(Oi),d=sb(Bf(nt),zS());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;jd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!l&&VS(u.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function WS(e,t,n=u.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=Ne.relais}function FG(e,t=u.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!WS(e,n,t))return!1;return!0}function $G(e){return e.porte?Bf(Ha):e.pouvoir!==void 0?Bf(GS(e.pouvoir)):Sv(e.glycine??0)}function IG(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%Vh.fil!==0)return;const s=t.fil!==void 0?HM(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=$G(t),a=t.pouvoir!==void 0||!!t.porte;VS(e,t.x,t.y,Math.max(Vh.grainMin,Math.min(Vh.grainMax,s)),n,a?i:sb(i,o),sb(Bf(nt),o),r)}let Ku=new Uint8Array(64);function _G(e,t=u.gcT,n=js(),o=Math.random){const r=u.smoke;if(!r.length)return;Ku.length<r.length&&(Ku=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=jd(n,d.x,d.y)<=t?1:0;Ku[f]=h,s+=h}if(!s)return;const i=Z(),a=zS(),c=u.sillage,l=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Ku[f]===1;if(h&&!i&&IG(e,d,t,a,o),d.fil===void 0)continue;let p=l.get(d.fil);if(p||l.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}u.smoke=r.filter((f,d)=>Ku[d]!==1)}const qG=I0.bouchee/q;function OG(e=Math.random){u.gcPremier=wv(),u.gcPremier.heuresEclats=g$(e),u.gcPremier.bandeau=y$(SL(),String(Math.floor(u.score)).length,String(Math.floor(u.souffle)).length,kv,e),UG(u.gcPremier)}function UG(e){const t=js(),n=Gs(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=cc(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>j1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=kd(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(s2(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Cd(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let l=1/0;for(let f=0;f<=c;f++)l=Math.min(l,cc(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=l>j1?1/0:l}}function HS(){u.gcPremier=wv()}function NG(e=Math.random){const t=u.gcPremier,n=u.gcT;if(u.gcPhase==="montee"?QG(t,n,e):u.gcPhase==="effondrement"&&nz(t,n,e),u.gcPhase==="montee"&&sz(t),YG(t,n),$M()&&_G(t,n),rz(t,n),XG(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of Rj(s,n))WG(t,s,a,i,n,e)}t.fils.some(Fw)&&(t.fils=t.fils.filter(s=>!Fw(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+qG>=n&&(o[r++]=i)}o.length=r}function QG(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=VG(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};eu(e,s)||ib(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!eu(e,s)&&kd(s)&&ib(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&Vw(e,t,n,"tawFerveur")}else Vw(e,t,n,"tawPauseBtn")}jG(e,t,n),GG(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&XS(e,t,o);for(const o of e.heuresEclats)o===t&&HG(e,t,n)}function jG(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(l=>l.c.sorte==="chiffre"&&l.c.id===o&&l.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const l=kd(i),f=l?s2(l.n,l.i)?.boite:null,d=Gs();c=f&&f.width>0?cc(js(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!eu(e,i)&&ib(e,t,n,i)}}}function GG(e,t,n){if(e.heuresCoeurs.size)for(const o of ZC(Math.max(0,u.lives),IM(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Cd(o)?.getBoundingClientRect(),i=Gs();r=s&&s.width>0?cc(js(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&YS(e,t,n,o)}}function Vw(e,t,n,o){const r={sorte:"case",id:o};if(!eu(e,r)){e.aCacher.push({piece:r,des:t});for(const s of e9(r,Gs())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Qo(i,a,t,{sorte:"bandeau"},n,mo(u.height))})}}}function Gs(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function zG(){return na(u.gcT,!1)}function IM(e){const t=new Set(Jq());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function VG(e,t,n){const o=ZC(Math.max(0,u.lives),IM(e));return o.length?(YS(e,t,n,o[0]),!0):!1}function YS(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Cd(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Gs();e.pieces.push({sorte:"coeur",p:Qo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,mo(u.height)),rang:o,larg:s.width,couleur:t9(getComputedStyle(r).color)??Tu})}function ib(e,t,n,o){const r=kd(o);e.aCacher.push({piece:o,des:t});const s=r?s2(r.n,r.i):null;if(!s)return;const i=Gs(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Qo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,mo(u.height)),ch:s.ch,police:CM(s.st),couleur:Ff(Vi(s.st.color)??co(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function XS(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(u.nueeBleuePret=!1,u.pretBleu=!1,u.nueeBleueC=-1):(u.nueeRougePret=!1,u.pretRouge=!1,u.nueeRougeC=-1),u.filetGrains.some(p=>p.cote===n)&&(u.filetGrains=u.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?u.slowGauge:u.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,l=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(l-c<Ne.fil.vide)return;const f=Gs(),[d,h]=n==="bleue"?[s.left+c,s.left+l]:[s.right-l,s.right-c];e.fils.push(Tj(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,zG(),mo(N.hauteur),n==="bleue"?Ui:Pu,N.largeur>0?JG(js()):void 0))}const JG=e=>(t,n)=>Math.min(j1,cc(e,t,n));function WG(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],l=n+1<i?n+1:n-1,f=o[2*l]-a,d=o[2*l+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=bS(t,r)*Ne.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Qo(a,c,r,{sorte:"cadre"},s,t.s,ra(b)),poly:Lc(b),v:0,encre:Vi(t.couleur)??co(t.couleur),terne:co(nt)})}function Jw(e,t){return Hr(e)||!!e.gc&&t>=e.gc.tb}function HG(e,t,n){const o=Ne.eclats,r=ge/o.mur,s=o.bout*r,i=mo(u.height),a=[],c=x=>x>o.marge&&x<u.width-o.marge;for(const x of u.obs)if(!(x.t!=="couloir"||x.dead||Ps(x)||Jw(x,t)))for(const A of Os(x,u.height)){const[w,C,L,k]=A.rect;(c(w)||c(L))&&k-C>=2*s&&a.push({sorte:"pan",o:x,r:A.rect})}for(const x of u.obs)x.t!=="bomb"&&x.t!=="bombsq"||x.dead||Ps(x)||x.bouncy||x.libre||Jw(x,t)||!c(x.x)||a.push({sorte:"bombe",o:x});if(!a.length)return;const l=a[Math.floor(n()*a.length)],f=l.o;let d,h,p,m;if(l.sorte==="pan"){const[x,A,w,C]=l.r;m=(u.currentSpeed*u.tnScroll-(f.vx0??0))*u.slowMul;const L=n()<.5;d=(c(x)&&(L||!c(w))?x:w)-m,h=A+s+n()*Math.max(1,C-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(u.currentSpeed*Vl(f.x)-(f.vx0??0))*u.slowMul;const x=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=Ud(f);d=f.x+Math.cos(A)*w-m,h=x+Math.sin(A)*w}else{const A=Nd(f),w=Math.floor(n()*4),C=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:C),h=x+(w===2?-A:w===3?A:C)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Lc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Qs();e.pieces.push({sorte:"eclat",p:Qo(y+N.origine.x,b+N.origine.y,t,{sorte:"bordDeMur"},n,i,ra(g)),poly:g.map((x,A)=>x-(A%2?b:y)),v:Ne.elan*m,encre:Bl(co(H),M),terne:Bl(co(nt),M)})}function YG(e,t){const n=bG();if($M()&&ft.actif,!n.length||Z())return;const o=u.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=u.birdX,s=u.birdY,i=1,a=0;if(o!=="montee"){const k=AM(t,{x:u.birdX,y:u.birdY},lM(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=Fu(),l=1-a,f=Math.cos(c.rot*l),d=Math.sin(c.rot*l),h=(1+(c.sx-1)*l)*i,p=(1+(c.sy-1)*l)*i,m=xG(a,c.queue),g=Ss(),y=1-(1-Qs())*g,b=Bl(co(H),y),M=Bl(co(nt),y),x=Vi(zl(Bs(),g))??co(H),A=Ff(Bl(x,y)),w=mo(u.height),C=(k,P)=>{const S=k*h,T=P*p;return[r+S*f-T*d,s+S*d+T*f]},L=k=>{if(!vG(k.x,k.y,m))return;const[P,S]=C(k.x,k.y),T=P+N.origine.x,I=S+N.origine.y,B=k.s*i/2,_=Lc([-B,-B,B,-B,B,B,-B,B]);let F=0;const R=()=>V(6,k.i,50,F++);e.pieces.push({sorte:"miette",p:Qo(T,I,t,{sorte:"zephyr"},R,w,ra(_)),poly:_,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||L(k)}function XG(e,t,n){const o=KS(t);if(!(!o||Z()))for(const r of o.segs)r.vole&&r.tb===t&&ZG(e,t,n,r,o)}function KS(e=u.gcT){const t=u.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Ll-1)return null;const n=u.gcCadre,o=N.origine;return n&&n.taille.W===u.width&&n.taille.H===u.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:u.gcCadre=ZS(n,e)}function KG(){if(u.gcPhase!=="retour"||Z())return null;const e=u.gcCadre,t=N.origine;if(e&&e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y)return e;const n=D("taw"),o=n?.querySelector(".g-cadre")??null,r=!e&&!!n?.classList.contains("cadre-casse");r&&(o?.style.setProperty("transition","none"),n.classList.remove("cadre-casse"));try{return u.gcCadre=ZS(e,u.gcT)}finally{r&&(n.classList.add("cadre-casse"),o?.style.removeProperty("transition"))}}function ZS(e,t){const n=N.origine,o={W:u.width,H:u.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:Y_),c=e?.encre??(s&&Vi(s.borderTopColor))??co(H),l=Bl(co(nt),Qs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Gs(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=X_(m,Math.max(0,p-a/2),Ne.cadre.pas),y=js();d=Z_(g,(b,M)=>cc(y,b,M),Ll,hL),e&&(d=eq(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:l,taille:o}}function ZG(e,t,n,o,r){const s=Lc(tq(o,r.largeur));e.pieces.push({sorte:"eclat",p:Qo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,mo(u.height),ra(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function ez(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function eu(e,t){return Vq(t)||e.aCacher.some(n=>ez(n.piece,t))}function Ww(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function Hw(e,t,n){const o=s2(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:CM(o.st),couleur:Ff(Vi(o.st.color)??co(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function e9(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=kd(e),o=n?Hw(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Cd(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...Ww(o,t),rang:e.rang,larg:o.width,couleur:t9(getComputedStyle(n).color)??Tu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=Hw(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...Ww(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Ff(Vi(r.borderTopColor)??co(H)),barres:Ff(Vi(r.color)??co(H))}]}default:return[]}}function tz(e=Math.random){Nm();const t=u.gcPremier,n=Gs(),o=[],r=d=>{if(eu(t,d))return;const h=e9(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=SL();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,u.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const l=Ue.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:es+Math.round((l.de+(f>1?l.fenetre*h/(f-1):0)+l.hasard*e())*se.effondrement/q),fait:!1}))}function nz(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||XS(e,t,r.cote);continue}if(!eu(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Qo(i,a,t,{sorte:"bandeau"},n,mo(u.height))})}}}}function oz(){for(const e of u.gcPremier.restes)e.fait=!0}function rz(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+Ne.relais?!0:(_y(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function sz(e){const t=Math.max(0,u.lives);for(const n of IM(e))n>=t&&iz(e,n,!1)}function iz(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):Wq(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Vi(e){return dS(e)}function t9(e){const t=Vi(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function co(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function Bl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Ff(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const n9=["montee","effondrement","entree","tube","choix","retour"],sr=e=>n9.indexOf(e),az=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function cz(){if(!Us()){if(u.gcOuverture>=0){++u.gcOuverture>=CE&&uz();return}!u.gcGarde&&G1(u)&&(u.gcGarde=!0,u.relic&&u.relic.trem===void 0&&Ac()),u.flightFrames>=u.gcA&&!Av(u)&&lz()}}function lz(){Us()||u.gcOuverture>=0||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=0,u.relic&&u.relic.trem===void 0&&Ac())}function uz(){Us()||(u.gcA=1/0,u.gcGarde=!0,u.gcOuverture=-1,u.gcPhase="montee",u.gcT=0,u.gcEssais=nS(Math.floor(D1("tube")()*2**32)),u.gcTube=c2(),u.gcTube.avance=r9(es),u.gcChoix=null,u.gcRetour=-1,u.gcDefile=[0],u.gcCadre=null,OG(),Ac())}function c2(){const e=u.gcEssais??(u.gcEssais=nS(Math.floor(D1("tube")()*4294967296)));let n=Pw(e,o=>j5(o,Y1.actif,Wr.duree));if(tu()==="retenir"){const o=n.chemin;n=Pw({graine:(e.graine^1540483477)>>>0},r=>j5(r,Y1.actif,Wr.duree,o))}return aS(tu())||vv(n),n}function _M(){const e=u.gcTube;return u.gcChoix?u.gcChoix:!e?.arret||!u.gcEssais||!o2(tu())?null:(xg?.tube!==e&&(xg={tube:e,ch:BE(rS(e,u.gcEssais),!0)}),xg.ch)}let xg=null;function tu(){return u.gcQuestion?.mode??null}function qM(e,t=!0){const n=u.gcTube,o=u.gcQuestion;if(u.gcPhase!=="tube"||!n||!o||o.mode)return;const r=aj(o,e,u.gcT);if(u.gcQuestion=r,!!r.mode)if(t&&kB(r.mode),n.attend=!1,r.mode==="retenir"){const s=c2();o$(n,s),s.attend=!1,u.gcTube=s}else aS(r.mode)||vv(n)}const fz={effondrement:es,entree:cL,tube:Bn};function dz(e){u.gcPhase=e;const t=fz[e];switch(t!==void 0&&(u.gcT=Math.max(u.gcT,t)),e){case"effondrement":{oG(),tz(),u.braise&&u.braise.trem===void 0&&!u.braise.noir&&Um(),u.relic&&u.relic.trem===void 0&&Ac(),u.slowActive&&(u.slowActive=!1,u.slowTimer=0),u.bouOn&&(u.bouOn=!1,u.bouT=0,Rv(.4));break}case"entree":uG(),oz();for(const n of az)_y({sorte:"case",id:n});_y({sorte:"nom"});break;case"tube":{HS(),dG();const n=u.gcTube??(u.gcTube=c2());if(Dm(n,0),n.peur=Ue.zephyr.peurTube,u.gcQuestion=null,!Z()){const o={x:u.birdX,y:u.birdY};a$(n,uS(o,lM(!1)).we)}break}case"choix":u.gcTube&&u.gcEssais&&o2(tu())&&(u.gcChoix=BE(rS(u.gcTube,u.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":u.gcRetour=0,Rm(),u.birdX=u.width*Ae.ricochets.arrivee,Vv(),D("tawStick")?.classList.add("on");break}}function o9(e){const t=D("taw");if(!t||t.classList.contains("cadre-casse")===e)return;if(e){t.classList.add("cadre-casse");return}const n=t.querySelector(".g-cadre");n?.style.setProperty("transition","none"),t.classList.remove("cadre-casse"),n&&(getComputedStyle(n).borderTopColor,n.style.removeProperty("transition"))}function ab(){u.gcPhase==="retour"&&KG(),o9(Lq(u,Z()))}function hz(){o9(!1)}function dl(e){for(;sr(u.gcPhase)<sr(e);)dz(n9[sr(u.gcPhase)+1])}function pz(){const e=u.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Lr(e)?n2(e,Z())?vM(e)>=OQ:t>=Math.max(oe.encre+Ds/1e3,mz):Z()?t>=ho.disperse:e.verdict>=gz}const mz=ZN(KN(UE)),gz=Vy;function Yw(e){const t=u.gcEssais;if(!t)return;e?t.refaits++:t.chutes++,t.depuis=u.gcT,t.apresUnFaux=e,t.cartes=e?u.gcChoix:null,u.gcChoix=null,u.gcPhase="tube";const n=u.gcTube;u.gcTube=c2(),n&&(t.ciel=SN(t.ciel,n,u.gcTube)),t.avance=u.gcTube.avance,Od(t,u.gcT,Z())>=0&&(u.gcTube.retenue=0),D("tawStick")?.classList.add("on")}function yz(){l2();const e=vC*60;u.tnTimer=Math.max(u.tnTimer,e),u.dlTimer=Math.max(u.dlTimer,e),u.svTimer=Math.max(u.svTimer,e),u.spawnTimer=Math.max(u.spawnTimer,60),u.invulnTimer=Math.max(u.invulnTimer,60)}const bz=es;function r9(e){return(Et(e)+1-Et(Bn))*$.vitesse*q}function xz(){const e=u.gcDefile;u.gcT!==e.length||u.gcT>bz||e.push(e[e.length-1]+u.currentSpeed*u.slowMul*u.tnScroll)}function vz(){const e=u.gcChoix;if(o2(tu())&&(!e||!Lr(e)))return;const t=oe.prime;u.souffle+=t,u.floats.push({x:u.birdX,y:u.birdY-16,t:`◇ +${t}`,life:60,col:""})}function Mz(e){if(!Us())return;u.gcT++,xz(),sr(u.gcPhase)<sr("tube")&&(dl(J_(u.gcT).phase),NG(),u.gcTube&&(u.gcPhase==="effondrement"||u.gcPhase==="entree")&&(Dm(u.gcTube,r9(u.gcT)),u.gcTube.peur=Mf(u.gcT)));const t=u.gcTube;if(t&&(u.gcPhase==="tube"||u.gcPhase==="choix")){const n=u.gcEssais;let o;t.chute>=0&&t.chute+1>=$.chute?Yw(!1):(o=Od(n,u.gcT,Z()))>=0?jQ(o)&&V5(t,0):(n?.cartes&&(n.cartes=null),V5(t,e),t.sortie>=0&&dl("choix"),!o2(tu())&&t.sortie*q>=FC&&dl("retour"),u.gcChoix&&wQ(u.gcChoix),pz()&&(Lr(u.gcChoix)?dl("retour"):Yw(!0)))}if(u.gcPhase==="retour"){const n=Z1();if(++u.gcRetour,!n&&Z1()&&(vz(),u.invulnTimer=Math.max(u.invulnTimer,Ae.repit)),u.gcRetour>=iq){yz();return}}ab()}function wz(e){if(!(!Us()||sr(u.gcPhase)>=sr(e))){if(e==="choix"){dl("tube"),ab(),qM("deux",!1),p$(u.gcTube);return}dl(e),KS(),ab()}}const Az=6;function Ile(){!Us()||sr(u.gcPhase)>sr("tube")||(sr(u.gcPhase)<sr("tube")&&wz("tube"),qM("deux",!1),h$(u.gcTube,Az))}function l2(){fG(),u.braise?.noir&&(u.braise=null),u.gcPhase="none",u.gcOuverture=-1,u.gcT=0,u.gcTube=null,u.gcChoix=null,u.gcRetour=-1,u.gcEssais=null,u.gcQuestion=null,u.gcDefile=[],u.gcCadre=null,HS(),Vv(),TL(null),D("tawStick")?.style.removeProperty("opacity"),hz();for(const e of cb)e()}const cb=[];function Bu(e){cb.includes(e)||cb.push(e)}const Cz=5e3,kz={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};let o1="",r1=null,Fl=null,Po=null,$f=1/0,Xw=!1;const Zu=new Float32Array(8),Lz=$o();function vg(){Po&&(Po.width=0),Po=null,Fl=null,r1=null,o1="",$f=1/0}function Ez(e,t){const n=document.createElement("canvas"),o=Math.min(window.devicePixelRatio||1,2);n.width=Math.max(1,Math.ceil(e*o)),n.height=Math.max(1,Math.ceil(t*o));const r=n.getContext("2d");return r?(r.setTransform(o,0,0,o,0,0),wE(r,e,t),n):null}function Sz(e){const t=Fl,{i0:n,i1:o}=iL(t,e,$f);if($f=e,o<=n||!Po)return;const r=Po.getContext("2d");if(r){r.save(),r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000",r.strokeStyle="#000",r.beginPath();for(let s=n;s<o;s++){Uv(t,t.ordre[s],Zu),r.moveTo(Zu[0],Zu[1]);for(let i=2;i<8;i+=2)r.lineTo(Zu[i],Zu[i+1]);r.closePath()}r.fill(),r.lineWidth=1,r.stroke(),r.restore()}}function Pz(e,t,n){Xw||(Bu(vg),Xw=!0);const o=po();if(u.gcPhase!=="retour"||n||Qv(o))return o1&&vg(),!1;const r=`${e}x${t}`;if(r!==o1&&(vg(),o1=r),Po??=Ez(e,t),!Po)return!1;if(!Fl){r1??=sL(e,t,na(Pe),kz,0,Cz);const s=o>=ln.monde[0];for(let i=r1.next();;i=r1.next()){if(i.done){Fl=i.value;break}if(!s)break}}if(Fl){const s=wc(o);s<$f&&Sz(s)}return!0}function Tz(){return!!Po&&(!Fl||$f>=Lz)}function Kw(e,t,n){Po&&e.drawImage(Po,0,0,Po.width,Po.height,0,0,t,n)}const Zw=Math.PI*2,Dz=(e,t,n)=>Math.max(t,Math.min(n,e)),_c=e=>{const t=Dz(e,0,1);return t*t*(3-2*t)},Ch=se.montee+se.effondrement+se.entree;function Rz(e,t=!1){const n=Et(e)*q,o=se.montee,r=Uo(e).montee,s=V_(e),i=n>=0&&n<Ch,a=1-_c((n-$c.b)/Math.max(.05,Ch-$c.b)),c=_c((n-o)/Math.max(.1,$c.milieu-o)),l=(.25*_c((r-.3)/.7)+.75*c)*a,f=i?bt.noircit*(1-dL(e)):0,d=i?bt.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,bt.ondule/3),p=Ch-bt.tourDuree,m=(n-p)/bt.tourDuree,g=m>0&&m<1&&bt.tours>0,y=se.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:bt.ondule*(.12*r**2+.88*l+.8*s)*a,tire:.02*(l+s)*a*h,tourne:.012*Math.sin(n*2.3)*(l+s)*a*h,allonge:bt.allonge*_c((n-($c.milieu-y))/y)*(1-_c((n-$c.milieu)/Math.max(.1,Ch-$c.milieu))),angle:g?bt.tours*Zw*_c(m):0,vit:g?bt.tours*Zw*6*m*(1-m)/bt.tourDuree:0}}function Bz(e,t,n,o,r=bt.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,l=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*l)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function Fz(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,l=4;for(let f=0;f<24;f++){const d=(c+l)/2;a(d)?l=d:c=d}return l}const $z=Math.PI*2,qc=Re.fondRgb.join(","),Iz=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function OM(e=u,t=Z()){if(!Iz(e))return null;const n=Rz(e.gcT,t),o=Jk(),r=Math.max(0,Math.min(1,(n.t-se.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const bp={copie:0,pose:0,appels:0};function u2(e,t,n){bp.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),bp.appels++}const eA=new WeakMap;function s9(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=eA.get(t);n||(n=document.createElement("canvas"),eA.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),bp.copie+=n.width*n.height,n):null}function i9(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const a9=()=>(N.hauteur||375)/se.ecranRef;function c9(e,t,n,o,r,s,i){const a=a9();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=s9(e);if(!c)return;const l=c.height/n,f=N.hauteur||n,d=s.ondule*a,h=Bz(f,o.y+r,d,s.t,d<bt.onduleFine?bt.bandes/2:bt.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),i9(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*l,M=Math.min(c.height-b,(y-g)*l+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/l),u2(e.canvas,c.width,M))}e.restore()}const tA=new WeakMap;function l9(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=tA.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},tA.set(s,i));const a=Math.max(1,Math.round(s.width*bt.traineReduite)),c=Math.max(1,Math.round(s.height*bt.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const l=i.a.getContext("2d");l&&(l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.globalAlpha=1,l.clearRect(0,0,a,c),l.setTransform(a/t,0,0,c/n,0,0),i9(l,o.x,o.y,-r.vit*.025,1+r.allonge/bt.echos),l.globalAlpha=.24*(1-1/(bt.echos+1)),l.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(l.globalAlpha=bt.traineGarde,l.drawImage(i.b,0,0,a,c,0,0,t,n)),bp.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),u2(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function nA(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function _z(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=a9();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${qc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${qc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${qc},0)`),e.fillStyle=a,nA(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${qc},${i})`),c.addColorStop(.6,`rgba(${qc},${.6*i})`),c.addColorStop(1,`rgba(${qc},0)`),e.fillStyle=c,nA(e,t,n,o,a)}}function qz(e,t,n,o,r){!o||!r||o.r<=0||(c9(e,t,n,o,0,r,!1),l9(e,t,n,o,r))}function Oz(e,t,n){const o=OM();if(!o||!Jk().surLeVol)return;const r=na();if(r.r<=0)return;const s=N.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,c9(e,t,n,i,s.y,o,!0),l9(e,t,n,i,o),e.restore()}let g0=!1;function Uz(){return g0}function Nz(e=document.body){const t=OM(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-$z*bt.tours)<1e-4){g0&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),g0=!1);return}const o=na(),r=N.largeur,s=N.hauteur,i=Fz(n,o.x,o.y,r,s);g0||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,g0=!0}let lb=null,s1=null;function oA(){lb=null,s1=null}const Qz=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function jz(e,t,n,o){const r=u.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return s1&&oA(),null;const s=u.gcDefile;s1!==s&&(oA(),s1=s);const i=u.gcT,a=n();lb??={d0:t-pE(s,i),s0:e/mw};const c=lb,l=e/mw,f=Array.from({length:cp},(h,p)=>xN(p,i,c,s,a)*l),d=i>=oM(cp-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-Qz(yN(p,i)):1)}}const ub=Math.PI*2,j0=()=>(N.hauteur||se.ecranRef)/se.ecranRef;function u9(e){const t=na(0,e);return{x:t.x,y:t.y}}function f9(e,t){const n=N.largeur,o=N.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function d9(e){if(e)return null;const t=VN(u);if(t<0||!N.largeur||!N.hauteur)return null;const n=u9(e),o=f9(n.x,n.y),r=WN(t,o,j0());return r?{o:r,x:n.x,y:n.y,anneaux:LE(r,o)}:null}function rA(e){if(e||u.gcPhase!=="retour"||!N.largeur||!N.hauteur)return[];const t=po(),[n,o]=ln.ricochets;if(t<n||t>o+Ae.vague.fin)return[];const r={x:u.birdX,y:u.birdY},s=Rs(Pe,!1),i=jv(s,s.r,r,u.height,re.boule),a=N.origine,c=j0(),l=[];for(const f of bq()){const d=xq(t-f.t,f.force,c);if(!d)continue;const h=i.x+(r.x-i.x)*f.part+a.x,p=r.y+a.y;l.push({o:d,x:h,y:p,anneaux:LE(d,f9(h,p))})}return l}function h9(e){const t=u.gcOuverture>=0?d9(e):null;return t?[t,...rA(e)]:rA(e)}function Mg(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[l,f,d,h]of a){const p=[Math.max(0,l),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const sA=new WeakMap;function Gz(e){let t=sA.get(e);return t||(t=document.createElement("canvas"),sA.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function p9(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,ub),o>0&&e.arc(t,n,o,0,ub,!0)}function iA(e,t,n,o,r,s,i,a,c){const{b:l,d:f}=i,d=(i.a+l)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),p9(e,r,s,a,l),e.clip();for(const[x,A,w,C]of c){const L=Math.max(x,g),k=Math.max(A,y),P=Math.min(w,b),S=Math.min(C,M);if(P-L<.5||S-k<.5)continue;const T=r+(L-r)/h,I=s+(k-s)/h;e.drawImage(t,T*p,I*m,(P-L)/h*p,(S-k)/h*m,L,k,P-L,S-k),u2(e.canvas,(P-L)*p,(S-k)*m)}e.restore()}function m9(e,t,n,o,r,s,i){if(!s.length)return;const a=s9(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];iA(e,a,t,n,o,r,g,0,Mg(o,r,g.a,g.b,t,n))}e.restore();return}const c=Gz(e.canvas);if(!c){e.restore();return}const l=s[0].a,f=s[s.length-1].b,d=Mg(o,r,l,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)iA(c,a,t,n,o,r,m,m.a,Mg(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",p9(e,o,r,l,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),u2(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function zz(e,t,n,o){const r=Ct.point,s=YN(u,j0(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,ub);const i=Math.min(1,s.coeur/(r.coeur*j0()));e.lineWidth=2*r.contour*j0()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function Vz(e,t,n,o=Z()){for(const r of h9(o))m9(e,t,n,r.x,r.y,r.anneaux,!1)}function Jz(e,t,n){const o=N.origine;for(const r of h9(Z()))m9(e,t,n,r.x-o.x,r.y-o.y,r.anneaux,!0)}const Wz="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",G0=new Map;function aA(){for(const e of G0.keys())e.style.removeProperty("translate");G0.clear()}function Hz(){const e=u.gcOuverture>=0?d9(Z()):null,t=e?D("lavisFond"):null;if(!e||!t){G0.size&&aA();return}const n=t.getBoundingClientRect();for(const o of uo(Wz)){let r=G0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},G0.set(o,r),Bu(aA)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?t1(e.o,a):0,l=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;l!==r.ecrit&&(r.ecrit=l,l?o.style.setProperty("translate",l):o.style.removeProperty("translate"))}}function Yz(e){if(u.gcOuverture<0&&u.gcPhase!=="montee")return;const t=Z(),n=u9(t);zz(e,n.x-N.origine.x,n.y-N.origine.y,t)}const Xz=60,Kz=5e3;let UM="",fb=null,Zc=null,Ir=null,st=null,NM=null,If=null,QM="",nu=-1/0,db=-1/0,Oa=null,_f=!1,cA=0,lA=0,uA=!1;const To=[],hl=[];function hb(){st&&(st.width=0),st=null,NM=null,If=null,QM="",Ir=null,Zc=null,UM="",fb=null,nu=-1/0,db=-1/0,Oa=null,To.length=0,hl.length=0}const Zz=()=>u.gcPhase==="montee"||u.gcPhase==="effondrement"||u.gcPhase==="entree";function eV(){return Zz()&&u.gcT>=Pe-Xz?!0:(UM&&hb(),!1)}const tV=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function g9(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function fA(e,t,n){st||(st=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);st.width=Math.max(1,Math.ceil(e*o)),st.height=Math.max(1,Math.ceil(t*o));const r=st.getContext("2d");if(!r){st=null;return}r.setTransform(o,0,0,o,0,0),NM=n.peindre(r),If=n.teinte,QM=g9(If(e/2,t/2)),Ir&&N_(Ir,n.astres),nu=Pe-1,To.length=0,hl.length=0}const fn=new Float32Array(8),nV={sx:0,sy:0,rs:0,mx:0,my:0,rl:0};function oV(e,t){const n=Ir,{i0:o,i1:r}=iL(n,nu,e);if(nu=e,r<=o||!st)return;const s=st.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=mo(t);for(let a=o;a<r;a++){const c=n.ordre[a];Uv(n,c,fn),s.moveTo(fn[0],fn[1]);for(let y=2;y<8;y+=2)s.lineTo(fn[y],fn[y+1]);if(s.closePath(),!n.envol[c])continue;__(n,c,fn);const l=(fn[0]+fn[2]+fn[4]+fn[6])/4,f=(fn[1]+fn[3]+fn[5]+fn[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=fn[y]-l,h[y+1]=fn[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Qo(l,f,d,{sorte:"ciel"},ur(q_(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||To.push({p:m,poly:h,couleur:g9(If?If(l,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function rV(e){let t=0;for(const r of To)r.fin>e?To[t++]=r:hl.push(r.p);To.length=t;const n=I0.bouchee/q;let o=0;for(const r of hl)r.tb+r.T>e-n&&(hl[o++]=r);hl.length=o}function sV(e,t,n,o){uA||(Bu(hb),uA=!0);const r=u.gcT;if((fb!==u.gcDefile||e!==cA||t!==lA)&&(hb(),fb=u.gcDefile,cA=e,lA=t,UM=`${e}x${t}`),!Ir){if(Zc||(Zc=sL(e,t,na(Pe),nV,Gk(ze.envol*ze.densite),Kz)),r>=Pe){for(let i=Zc.next();;i=Zc.next())if(i.done){Ir=i.value;break}}else if(r!==db){db=r;const i=Zc.next();i.done&&(Ir=i.value)}}return Oa=r,_f=o,r<Pe||!Ir?{pouls:0,peint:!1}:r>$o()&&!To.length?(st&&(st.width=0),st=null,{pouls:qw(),peint:!0}):((!st&&r<=$o()||st&&r<nu)&&fA(e,t,n()),!o&&st&&r>nu&&oV(Math.min(r,$o()),t),rV(r),{pouls:qw(),peint:!0})}const iV=[...ks.echos,[0,Vo.opacite]],aV={x:0,y:0,e:0,rot:0,u:0,vers:0},Oc=new Map;function cV(e,t,n,o,r){const s=o.e*(1+ks.etire*o.u*o.u)*n,i=o.e*(1-ks.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),l=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*l-m*f)*s,y=(p*f+m*l)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function dA(e,t,n,o){const r=Oa;let s=0;for(const i of t){if(o&&(r-i.p.tb<ks.echoDes*i.p.T||!TS(i.p)))continue;const a=DS(i.p,r-o*i.p.T,n.x,n.y,aV);a&&(s||e.beginPath(),cV(e,i.poly,1,a,0),s++)}return s>0}function hA(){return!_f&&st?st:null}function lV(e,t,n,o){const r=Oa??u.gcT;if(wE(e,t,n),st){const s=e.globalAlpha;_f&&(e.globalAlpha=s*(1-tV((r-Pe)/($o()-Pe)))),e.drawImage(st,0,0,st.width,st.height,0,0,t,n),e.globalAlpha=s}return o&&!_f&&To.length&&uV(e,o),NM}function uV(e,t){for(const s of Oc.values())s.length=0;for(const s of To){let i=Oc.get(s.couleur);i||(i=[],Oc.set(s.couleur,i)),i.push(s)}for(const[s,i]of Oc)i.length||Oc.delete(s);const n=QM||To[To.length>>1].couleur,o=e.globalAlpha,r=m_();for(const[s,i]of iV)if(!(s&&!r)){if(e.globalAlpha=o*i,s){dA(e,To,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of Oc)dA(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function fV(){return!Ir||Oa===null?null:_f?Oa>=$o():U_(Ir,Oa)}const dV={x:0,y:0,e:0,rot:0,u:0,vers:0},qf=[...ks.echos,[0,Vo.opacite]],pA=new WeakMap;function hV(e,t){const n=u.gcPremier.pieces;if(t||u.gcPhase==="none"||!n.length)return Math.min(I0.poulsMax,e);u.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=Yj(s.p))}return Math.min(I0.poulsMax,e+o*I0.pouls)}function pV(e,t,n){const o=u.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=u.gcT;e.save();for(const s of o.fils)AV(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/Ne.palit;i<=0||(e.globalAlpha=i,wg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){yV();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Mc((r-s.p.tb)*q/Ne.efface);if(i<=0)continue;e.globalAlpha=i,wg(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}TS(s.p);for(let i=0;i<qf.length;i++){const[a,c]=qf[i];if(a)continue;const l=DS(s.p,r-a*s.p.T,t.x,t.y,dV);if(!l)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){bV(i,a>0,s,l,f);continue}e.globalAlpha=c,wg(e,s,l,f)}}xV(e)}e.restore()}function mV(e,t){const n=u.gcCadre,o=u.gcPhase;if(o==="retour"){if(!n||t||Qv(po())||!gV(n))return;mA(e,n,-1/0,!1,1);return}const r=u.gcT;if(!n||!n.segs.length||r<Ll||o!=="montee"&&o!=="effondrement"&&o!=="entree")return;const s=t?1-Mc((r-Ll)/(hL-Ll)):1;mA(e,n,r,t,s)}function gV(e){const t=N.origine;return e.taille.W===u.width&&e.taille.H===u.height&&e.taille.coinX===t.x&&e.taille.coinY===t.y}function mA(e,t,n,o,r){if(r<=0)return;let s=0,i=!1;for(const a of t.segs){if(!o&&a.tb<=n){i=!1;continue}s||e.beginPath(),i||e.moveTo(a.x0,a.y0),a.arc?e.arc(a.arc.cx,a.arc.cy,a.arc.r,a.arc.a0,a.arc.a1):e.lineTo(a.x1,a.y1),i=!0,s++}s&&(e.save(),e.globalAlpha=r,e.lineCap="butt",e.lineJoin="round",e.lineWidth=t.largeur,e.strokeStyle=`rgb(${t.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const jM=qf.map(()=>[new Map,new Map,new Map]),y9=new WeakMap;function yV(){for(const e of jM)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function bV(e,t,n,o,r){const s=MV(n),i=wV(n,s,Math.min(1,Math.max(0,(u.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=jM[e][n.sorte==="miette"?2:n.trait?1:0];let l=c.get(a);l||(l={teinte:t?"":i,pts:[],teintes:[]},c.set(a,l)),n.sorte==="miette"&&!l.pts.length&&y9.set(l,n.lisere),t&&l.teintes.push(i);const f=o.e*(1+ks.etire*o.u*o.u),d=o.e*(1-ks.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;l.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,x=(y[b]*p+y[b+1]*h)*d;l.pts.push(M*m-x*g+o.x+r,M*g+x*m+o.y)}}function xV(e){for(let t=0;t<qf.length;t++){const n=qf[t][1],o=jM[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const l=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<l;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*l}if(r===1)e.lineWidth=PM,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const l=r===2?y9.get(s):void 0;l&&(e.globalAlpha=n*ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=l,e.stroke())}}}}function wg(e,t,n,o){const r=n.e*(1+ks.etire*n.u*n.u),s=n.e*(1-ks.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=pA.get(t);i===void 0&&(i=mS(e.measureText(t.ch),t.corps,-t.h/2,t.h),pA.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":PS(e,0,0,t.larg,t.couleur,1,Em.cueilli,t.bord??Ne.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,l=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,l/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+l,f),e.arcTo(i+c,a+l,i,a+l,f),e.arcTo(i,a+l,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const Ag=8,gA=new WeakMap,kh=new Map,vV=512;function MV(e){let t=gA.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},gA.set(e,t)),t}function wV(e,t,n){const o=Math.max(0,Math.min(Ag-1,Math.floor(n*Ag)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=kh.get(s),r===void 0){const i=o/(Ag-1),a=e.encre.map((c,l)=>Math.round(c+(e.terne[l]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,kh.size>=vV&&kh.clear(),kh.set(s,r)}t.crans[o]=r}return r}function AV(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/Ne.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=bS(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const l=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],l,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const St=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],be=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Rt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function dr(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Ji(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $l=1-Yt.part,yA=Math.min(Yt.passage,Yt.part/2),xp={midi:$l/2,crepuscule:$l,minuit:$l+Yt.part/2},Lh=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:xp.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:xp.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:St(e.haut),bas:St(e.bas),encre:St(e.encre),soleil:St(e.soleil)}));function b9(e){let t=0;for(;t<Lh.length-2&&e>Lh[t+1].h;)t++;const n=Lh[t],o=Lh[t+1],r=dr((e-n.h)/(o.h-n.h));return{haut:be(n.haut,o.haut,r),bas:be(n.bas,o.bas,r),encre:be(n.encre,o.encre,r),soleil:be(n.soleil,o.soleil,r)}}function Gd(e){return e<=$l?0:Math.min(dr((e-$l)/yA),dr((1-e)/yA))}const x9=St("#EEF1F5"),v9=St("#1E2947"),CV=be(x9,v9,Yt.haut),kV=be(x9,v9,Yt.horizon),M9=St("#141A33");function ou(e,t,n,o=0){const r=SV(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:pb(r.haut,LV,It.fonceHaut*o,It.encreCiel),bas:pb(r.bas,EV,It.fonceBas*o,It.encreCiel),contraste:r.contraste*(1+.15*o)}}const LV=St("#0F1426"),EV=St("#232B45"),bA=St(H);function pb(e,t,n,o){if(xA(bA,be(e,t,n))>=o)return be(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;xA(bA,be(e,t,a))>=o?r=a:s=a}return be(e,t,r)}function w9(e){return pb(e,M9,It.nuee,It.encreMin)}function A9(e,t){return t<=0||e.nuit<=0?e:{...e,haut:be(e.haut,w9(e.haut),pI(t))}}function SV(e,t,n){const o=b9(e),{trou:r}=t;let s=be(o.haut,St("#F2D6CC"),n*xs.force),i=be(o.bas,St("#F7E4DC"),n*xs.force*.8),a=be(o.encre,St("#5C1A10"),n*xs.encre);s=be(s,St("#D9D7CF"),r*.9),i=be(i,St("#E6E4DD"),r*.7),a=be(a,St("#0B0B07"),r);const c=Gd(e),l=$t.contraste*(1+.6*r)*(1-GM(t))*(1+(Yt.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:l,hautJour:s};const f=(d,h,p)=>{const m=be(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,CV),bas:f(o.bas,i,kV),encre:f(o.encre,a,M9),soleil:o.soleil,contraste:l,hautJour:s}}function vp(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function xA(e,t){const n=vp(e),o=vp(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const PV=b9(xp.midi).haut;function mb(e,t){const n=(vp(e.haut)+.05)/(vp(PV)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Yt.suit*(1-vA(o)/vA(t))}function vA(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const C9=.28,TV=.163;function k9(e){return 1-Yt.teinte*Math.min(1,Math.max(0,e))}function Bs(){const e=wd(),t=A9(ou(N.heure,{trou:0,defi:N.etats.defi},0,e),e),n=mb(t,C9)/k9(t.nuit);return St(Ye).map(o=>Math.min(255,Math.round(o*n)))}function DV(e,t){const n=((e+t)/Yt.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const hr=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function RV(e,t,n){const r=[],s=[];for(let l=1;l<=44;l++)r.push((.4+t())*Math.pow(l,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let l=0;l<=e.periode;l+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*l/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((l,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((l-a)/(c-a),e.aigu))}))}function GM(e){const{paliDefi:t,paliDedale:n}=$t;return e.defi*(t+(n-t)*(e.dedale??0))}const zM=667,zd=375,L9=16,Sa=Math.ceil(Math.max(L9,he.trait.long)*he.rouge.couchee*1.3)+4,E9=4,BV=Math.max(L9,he.trait.long*1.5)+4;function FV(e){return 1+he.profondeur*(e-.5)}const $V=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),gb=10,Mp=31,wo=(()=>{const e=Ji(Mp),t=Ji(Mp+2);return Array.from({length:$V},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:FV(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function IV(){const e=wo.length,t=Ji(Mp+1),n=Ji(Mp+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:S9(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function S9(e){return he.coups.tous*60*(.5+e())}const N={defile:0,image:0,heure:$t.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Ji($t.graine+1),allure:$t.allureCalme,largeur:zM,hauteur:zd,pouvoirs:{bleu:0,rouge:0},pluie:IV(),couloirs:WU(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function yb(e=Date.now()){const t=e/1e3/$t.duree;bb=xb!==void 0?xb:_V()?xp.minuit:null,N.heure=bb??t%1,N.jours=Math.floor(t)%Yt.lunaison}let bb=null,xb;function _le(e,t=Date.now()){xb=e,yb(t)}function _V(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function P9(e){const{monte:t,tient:n,retombe:o}=xs;return e<0?0:e<t?dr(e/t):e<t+n?1:1-dr((e-t-n)/o)}function qV(){return{trou:u.phase==="play"&&u.tnPhase!=="none"?1:0,defi:K.active||K.injecting||u.injecting||lw()?1:0,dedale:lw()?1:0}}function OV(){const e=N.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(l,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});N.vols.push({x:N.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function UV(e,t){const n=N.hauteur,o=hr[e],r=JM(n)[e].pts,s=I9(t+N.defile*o.vit,$9(e,n))/(n/zd);return r[Math.min(r.length-1,Math.round(s/2))].y}function NV(){const e=N,t=Ji($t.graine+2+u.defisGagnes),n=Ln.plan,o=[.7,1,1.4][n],r=e.largeur*Ln.depuis,s=Math.ceil((Ln.oiseaux-1)/2)*12*o,i=Array.from({length:Ln.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:UV(n+1,r-m*Ln.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(zM*(1-Ln.depuis)+40+s),l=Math.round(Ln.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*Ln.cime,duree:l,oiseaux:i}}function QV(e,t,n){const o=n-t.rang*Ln.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=dr(r*3),c=Ln.serre+(1-Ln.serre)*a,l=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(Ln.battement-1)*l*(1-Math.exp(-o/l))/6,encre:dr(o/14)*dr((e.duree-o)/10)}}function jV(){const e=N;u.defisGagnes!==e.defisVus&&(u.defisGagnes>e.defisVus&&!Z()&&(e.feteAttente=Ln.retard),e.defisVus=u.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!iM()?NV():e.fete&&++e.fete.age>Ln.etale+e.fete.duree&&(e.fete=null)}function GV(){return u.phase==="play"?u.currentSpeed*u.slowMul*u.tnScroll:u.phase==="paused"?0:$t.allureCalme}function zV(){const e=u.phase==="play"||u.phase==="paused";return{bleu:e&&u.slowActive?1:0,rouge:e&&u.bouOn?1:0}}function T9(e,t){return{lx:e+2*Sa,ly:t+E9+BV}}function D9(){const e=Math.min(2,N.largeur*N.hauteur/(zM*zd));return Math.min(wo.length,Math.round(he.gouttes*e*(1+uI())))}function VV(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function vb(e,t){return dr((e-t*he.tour)/(1-he.tour))}function JV(){const e=N.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:N.largeur+Sa+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function R9(e){let t=0;for(const n of N.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function B9(e){const t=he.rideaux.largeur,n=(e+N.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+N.image*7e-4)}function WV(e,t){let o=0;for(let r=0;r<48;r++)o+=B9(e+(r+.5)/48*t);return o/48}function Cg(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function F9(){return Math.min(wo.length,Math.ceil(D9()*(1+he.rideaux.part))+gb)}function HV(e){const t=N,n=t.pluie,o=1/(he.fondu*60),r=zV();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=VV(t.image),i=.55+.45*hk(),a=(Tv()-ne.penteMin)/(ne.penteMax-ne.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:l,ly:f}=T9(t.largeur,t.hauteur),d=Z();!d&&--n.prochainCoup<=0&&(JV(),n.prochainCoup=S9(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-Sa)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=D9(),p=WV(-Sa,l),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=F9();for(let b=0;b<y;b++){const M=wo[b],x=vb(t.pouvoirs.bleu,M.tour),A=vb(t.pouvoirs.rouge,M.tour)*(1-x),w=1-x-A,C=n.x[b]*l-Sa,L=n.coups.length?R9(C):0,k=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*L),P=s+he.ecartPente*.3*M.dp+.9*L,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,I=w*k+A*i*T,B=w*(S-P*k)-A*i*c*T,_=w*(1+he.profondeur*(1.2*M.z-.6))+A,F=B+(x*he.bleu.remonte-_*he.emport)*e,R=n.x[b]+F/l,U=n.y[b]+I/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=x,n.rouge[b]=A,n.couche[b]=I>.01?B/I:0;const O=he.rideaux.part*(B9(n.x[b]*l-Sa)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+gb/2-b)/gb))}}function YV(){const e=N;e.image++;const t=1/($t.passage*60),n=qV();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));u.coups!==e.coupsVus?(u.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=u.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=xs.monte+xs.tient+xs.retombe&&(e.coupAge=-1)),e.allure+=(GV()-e.allure)*$t.lissage;const o=e.allure*(1-$t.freinDefi*e.etats.defi);e.defile+=o,e.heure=bb??e.heure+1/($t.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Yt.lunaison);const r=iM();lI(Gd(e.heure),e.largeur,e.defile,r),!Z()&&e.alea()<$t.vols/3600&&!r&&OV();for(const s of e.vols)s.x-=.35+o*hr[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),jV(),HV(o),XU(e.couloirs)}let ns=null;function VM(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function MA(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Eh=null;function JM(e){if(Eh&&Eh.H===e)return Eh.plans;const t=Ji($t.graine),n=hr.map((o,r)=>{const s=RV(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Eh={H:e,plans:n},n}const XV=14,KV=e=>(30+150*(1-$t.brume))*(e/375),ZV=()=>.06+.3*(1-$t.brume);function eJ(e){return 1+$t.flou*e.flouMul*.5}function tJ(e,t,n){const o=eJ(e),r=VM(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])MA(i,a,h,0,n),i.fill();const c=XV,l=KV(n),f=ZV(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])MA(i,a,p,h*l/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function nJ(e,t){if(ns&&ns.W===e&&ns.H===t)return ns;const n=VM(e,t);if(!n)return null;let o=ns&&ns.H===t?ns.masques:null;if(!o){const r=JM(t);o=[];for(let s=0;s<hr.length;s++){const i=tJ(hr[s],r[s],t);if(!i)return null;o.push(i)}}return ns={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},ns}let Sh=null;function oJ(e){if(Sh&&Sh.H===e)return Sh.m;const t=e/zd,n=JM(e),o={vit:hr.map(r=>r.vit),periode:hr.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Sh={H:e,m:o},o}function $9(e,t){return hr[e].periode*(t/zd)}const I9=(e,t)=>(e%t+t)%t;function Mb(e,t,n,o,r,s=0,i=1,a=null){const{W:c,H:l,bx:f}=t,d=$9(n,l),h=t.masques[n];f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over",f.clearRect(0,0,c,l),s&&f.setTransform(1,0,0,-1,0,s);for(let p=-I9(o,d);p<c;p+=d)f.drawImage(h,p,0,d,l);if(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-in",f.fillStyle=Rt(r),f.fillRect(0,0,c,l),a&&(f.globalCompositeOperation="destination-in",f.drawImage(a,0,0,a.width,a.height,0,0,c,l)),f.globalCompositeOperation="source-over",i<1){const p=e.globalAlpha;e.globalAlpha=p*i,e.drawImage(t.brouillon,0,0,c,l),e.globalAlpha=p}else e.drawImage(t.brouillon,0,0,c,l)}let kg=null;const Lg=new WeakMap;function rJ(e){if(!Lg.has(e)){if(!kg){const t=VM(160,160);if(!t)return null;const n=Ji(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);kg=t[0]}Lg.set(e,e.createPattern(kg,"repeat"))}return Lg.get(e)??null}const sJ=St(Ui),iJ=St(Pu);function _9(e,t,n,o){const r=N.pluie,s=F9(),{lx:i,ly:a}=T9(t,n),c=w=>r.x[w]*i-Sa,l=w=>r.y[w]*a-E9,f=(w,C,L=1)=>{const k=c(w),P=l(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*C*L,P-C)},d=zU(),{x:h,y:p}=N.origine,m=w=>!!d?.dedans(c(w)-h,l(w)-p,wo[w].l*wo[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=bE();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-vb(y,wo[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:C,epaisseur:L}=Cg(w);e.lineWidth=L,e.strokeStyle=Rt(o,C),e.beginPath();for(let k=0;k<s;k++){const P=wo[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Rt(o,C*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=wo[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const C=b(w);if(C<=0||C>=1||!g(w))continue;const L=wo[w],{encre:k,epaisseur:P}=Cg(L.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=Rt(o,k*C*S),e.beginPath(),f(w,L.l*L.kz,S),e.stroke())}if(N.pouvoirs.bleu<=0&&N.pouvoirs.rouge<=0)return;const M=be(o,sJ,he.pigment),x=be(o,iJ,he.pigment),A=he.bleu.point;e.strokeStyle=Rt(x,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,wo[w].l);e.stroke(),e.fillStyle=Rt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const C=c(w),L=l(w);e.moveTo(C+A,L),e.arc(C,L,A,0,7)}e.fill();for(let w=0;w<s;w++){const C=r.bleu[w],L=r.rouge[w],k=b(w);if(k<=0||C===0&&L===0||(C===1||L===1)&&k===1)continue;const P=wo[w],S=Cg(P.plan),T=1-C-L,I=be(be(o,M,C),x,C<1?L/(1-C):0),B=k*(T*S.encre+C*he.bleu.encre+L*he.rouge.encre),_=P.l*(T*P.kz+L);_>.3&&(e.strokeStyle=Rt(I,B),e.lineWidth=T*S.epaisseur+C*.7+L*.9,e.beginPath(),f(w,_),e.stroke()),C>0&&(e.fillStyle=Rt(I,B),e.beginPath(),e.arc(c(w),l(w),Math.max(.35,A*C),0,7),e.fill())}}function aJ(e,t,n,o){const r=t.k;e.strokeStyle=Rt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=N.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,l=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-l),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-l)}e.stroke()}function cJ(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=QV(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Rt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function q9(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/$l));return{sx:e*.72,sy:t*(.42-.22*o+.3*Gd(n)),mx:e*.2,my:t*.2}}function lJ(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],l=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*l*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function uJ(){return!!u.dlLab||iM()||u.gcOuverture>=0}function fJ(){const e=Z()?0:P9(N.coupAge),t=ou(N.heure,N.etats,e,wd());return[...t.bas,...t.encre,255*GM(N.etats),...PN(u,fV())]}function dJ(e){return e<.7?dr(e/.7):dr((1-e)/.3)}function O9(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function wb(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=O9(t,o),l=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;l.addColorStop(d,Rt(r,.55*$t.brume*dJ(d)*s))}e.fillStyle=l,e.fillRect(0,i,n,c)}function hJ(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),_9(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function pJ(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:l,h:f}=O9(n,a),d=Math.max(0,Math.floor(l)),h=Math.min(a,Math.ceil(l+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),wb(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function U9(e,t,n,o,r,s,i,a){const c=N,{lueurs:l,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:x}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Rt(g)),A.addColorStop(1,Rt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=Gd(c.heure),{sx:C,sy:L,mx:k,my:P}=q9(n,o,c.heure);if(w<.99&&(e.fillStyle=Rt(be(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(C,L,46*p,0,Math.PI*2),e.fill()),m>.01&&Yt.lueur>0){const T=Yt.lueurPortee*p,I=e.createRadialGradient(k,P,6*p,k,P,T);for(let B=0;B<=8;B++)I.addColorStop(B/8,Rt(wp,.55*Yt.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=I,e.fillRect(k-T,P-T,T*2,T*2)}const S=be(y,b,Math.min(1,x*1.7)*(1-d*.7));return e.fillStyle=Rt(be(S,wp,m)),lJ(e,k,P,16*p,DV(c.jours,c.heure)),e.fill(),vy(e,n,o,l,p,1),Mb(e,t,1,c.defile*.04,be(y,b,Math.min(1,x*.35)),o*.7),wI(e,n,o,l,w9(g),a,c.defile,c.image),Mk(e,l,p,0,y,c.defile,f),A}const Eg=8;function mJ(e,t,n,o,r,s,i){const a=N,{nuit:c,haut:l,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=Gd(a.heure),{sx:y,sy:b,mx:M,my:x}=q9(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,C=be(f,h,(1-r*.7)*(1-s*.6)),L=.7*(1-g),k=be(be(f,d,Math.min(1,p*1.7)*(1-r*.7)),wp,c),P=Yt.lueurPortee*m;return{peindre:S=>U9(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const I=(Math.min(Eg-1,Math.floor(Math.max(0,T/n)*Eg))+.5)/Eg;let B=be(l,f,I);A>0&&Math.hypot(S-y,T-b)<A&&(B=be(B,C,L));const _=Math.hypot(S-M,T-x);return c>.01&&Yt.lueur>0&&_<P&&(B=be(B,wp,.55*Yt.lueur*c*Math.pow(1-_/P,2))),_<16*m&&(B=k),B},astres:{sx:y,sy:b,rs:A,mx:M,my:x,rl:w}}}function gJ(e,t,n){if(t<1||n<1)return;const o=nJ(t,n);if(!o)return;const r=N,s=Z(),{trou:i}=r.etats,a=GM(r.etats),c=a/$t.paliDedale,l=s?0:P9(r.coupAge),f=wd(),d=ou(r.heure,r.etats,l,f),{nuit:h,bas:p,encre:m,contraste:g}=d,y=jz(n,r.defile,()=>oJ(n),s),b=eV()?sV(t,n,()=>mJ(o,t,n,l?ou(r.heure,r.etats,0,f):d,c,i,f),s):null,M=BN(e,t,n,r.origine,hV(b?.pouls??0,s));if(M?.couvre){e.save(),FN(e,M,t,n),e.restore();return}e.save();const x=n/375,A=h*(1-It.defi*r.etats.defi),w=dI(A,x),C=Pz(t,n,s);if(C&&Tz())Kw(e,t,n);else{const L=b?.peint?lV(e,t,n,M?.sphere??null)??e.createLinearGradient(0,0,0,n):U9(e,o,t,n,d,{lueurs:w,attenue:A},{ef:c,et:i},f);for(let S=0;S<hr.length;S++){const T=hr[S];if(!y)Mb(e,o,S,r.defile*T.vit,be(p,m,Math.min(1,g*T.prof))),wb(e,T,t,n,p);else if(!y.parti[S]){const B=be(p,m,Math.min(1,g*T.prof)),{dec:_,opacite:F}=y,R=hA();Mb(e,o,S,_[S],B,0,F[S],R),R?pJ(e,o,T,p,F[S],R):wb(e,T,t,n,p,F[S])}const I=be(p,m,Math.min(1,g*(T.prof+.25)));for(const B of r.vols)B.plan===S&&aJ(e,B,n,I);r.fete&&r.fete.plan===S&&cJ(e,r.fete,be(p,m,Math.min(1,g*(T.prof+.25)*Ln.encre))),S===0?(vy(e,t,n,w,x,.35),Mk(e,w,x,1,p,r.defile,A)):S===1&&vy(e,t,n,w,x,.12)}const k=g/(1-a)*Tn.encre;if(rN(e,{ox:r.origine.x,oy:r.origine.y,ciel:L,teintes:hr.map(S=>Rt(be(p,m,Math.min(1,k*S.prof)))),image:r.image}),!s){const S=be(be(p,m,Math.min(1,g*1.8)),H1,.5*hI(w)),T=y?hA():null;T?bE()<1&&hJ(e,o,S,T):_9(e,t,n,S);const I=be(p,m,Math.min(1,g/(1-a)*1.8));sN(e,r.couloirs,r.origine.x,r.origine.y,B=>Rt(I,B))}const P=rJ(e);P&&(e.fillStyle=P,e.fillRect(0,0,t,n)),M&&mV(e,s),C&&Kw(e,t,n)}if(M){pV(e,M.sphere,s);const L=OM(u,s);_z(e,t,n,M.sphere,L),qN(e,M,t,n,Rt(m)),qz(e,t,n,M.sphere,L)}if(Vz(e,t,n,s),i>.01){const L=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);L.addColorStop(0,"rgba(0,0,0,0)"),L.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=L,e.fillRect(0,0,t,n)}if(l*xs.bords>.005){const L=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);L.addColorStop(0,"rgba(150,30,20,0)"),L.addColorStop(1,`rgba(150,30,20,${(.18*l*xs.bords).toFixed(3)})`),e.fillStyle=L,e.fillRect(0,0,t,n)}e.restore()}const wp=St(Ye),Fe={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function Fu(){return T$(u.smokeTimer,u.agite,u.penche)}function yJ(e){const t=Math.abs(e),{min:n}=Fe.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function bJ(e){const[t,n]=_$(e);return[t+Fe.recul,n*(1-Fe.recul/4)]}function xJ(e){const t=Fu(),[n,o]=e==="queue"?bJ(t.queue):q$[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[u.birdX+r*a-s*c,u.birdY+r*c+s*a]}function wA(e,t,n,o,r){const[s,i]=xJ(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:u.smokeTimer};e!=="queue"&&(a.dePointe=!0),u.smoke.push(a)}function vJ(e,t,n){const o=u.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),wA("queue",o.queue,Fe.vie,Fe.eventail,n);const r=yJ(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Fe.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Fe.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);wA(r.de,o.filPointe,i,a,n)}function ru(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function WM(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function N9(e){const t=Fe.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function Q9(e){return 1-WM((ru(e)-N9(e))/Fe.bascule.fondu)}function j9(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function MJ(e){return WM(j9(e))}function wJ(){const e=Fe.bouffees,t=[];for(const n of u.smoke){if(n.fil===void 0||n.defait)continue;const o=N9(n);if(ru(n)<o)continue;n.defait=!0;const r=n.large??Fe.eventail,s=e.chance*(r/Fe.eventail)*(n.dePointe?Fe.pointe.bouffees:1);if(Math.random()>=s)continue;const i=HM(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Fe.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Fe.eventail)*Math.max(e.col,G9(n))-i),a:Bm*(n.life/n.maxLife)*e.densite,fondu:Fe.bascule.fondu*n.maxLife,avance:(ru(n)-o)/Fe.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}u.smoke.push(...t)}function AJ(e){return Math.min(1,(e.debut??Fe.bascule.debut)+(e.avance??0)*Fe.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function CJ(e){return N.pluie.coups.length?R9(e+(N.largeur-u.width)/2):0}function kJ(){if(Z())return;const e=Fe.flotte,t=u.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of u.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?AJ(n):ru(n),e.depart),r=CJ(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Fe.coup.agite*r)*i*o,n.x-=Fe.coup.etire*r*o,n.bulle){const a=WM(j9(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function HM(e){const t=e.large??Fe.eventail,n=e.dePointe?Fe.pointe.trait:Fe.trait;return(n+(t-n)*Math.pow(ru(e),Fe.courbe))*G9(e)*(1-Fe.bascule.amincit*(1-Q9(e)))}function LJ(e,t){const n=Fe.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function G9(e){const t=Fe.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ru(e),t.depart)*(2*r-1)}function EJ(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const x=Math.hypot(b,M);x<1e-6?(b=-1,M=0):(b/=x,M/=x);const A=r[m],w=HM(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],l=c.x-a.x,f=c.y-a.y,d=l*l+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*l+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let _t=Bt;function z9(e,t){const n=_t;_t=e;const o=t();return _t=n,o}function Pr(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=Lv(e),s=Ev(e),i=u.birdX-r,a=u.birdY-s,c=Math.cos(o),l=Math.sin(o),f=u.birdX,d=u.birdY,h=_t;u.birdX=r+(i*c-a*l)/n,u.birdY=s+(i*l+a*c)/n,_t=h/n;const p=t();return u.birdX=f,u.birdY=d,_t=h,p}function V9(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return z1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return z1(u.birdX,u.birdY,_t,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=u.birdX-e.x,r=u.birdY-(e.y??0);return o*o+r*r<(_t+n)*(_t+n)}function J9(){const{birdX:e,birdY:t}=u,n=_t*.7;return[[e,t],[e-_t,t],[e+_t,t],[e,t-_t],[e,t+_t],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function YM(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[l,f]of J9())if(gy(l,f,e.x,s,e.x+r,s,e.x+r/2,i)||gy(l,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function SJ(e){const t=ok(e);for(const[n,o]of J9())if(gy(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function XM(e){return vd(e,u.height).some(([t,n,o,r])=>z1(u.birdX,u.birdY,_t,t,n,o-t,r-n))}function AA(e,t){const n=u.birdX-e.x,o=u.birdY-(e.y??0);return n*n+o*o<(_t+t)*(_t+t)}function PJ(e,t){return z1(u.birdX,u.birdY,_t,e.x-t,(e.y??0)-t,t*2,t*2)}function W9(e,t){const o=u.height;let r=46,s=o-46;for(const l of u.obs){if(l.dead||l.t!=="couloir"&&l.t!=="gate")continue;const f=l.w??ge;if(e+t<l.x||e-t>l.x+f)continue;const d=l.cy??0,h=l.gap??0;l.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),l.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=l=>{let f=0;for(const d of u.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=l-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+qe()*(s-r),c=i(a);for(let l=0;l<12&&c>0;l++){const f=r+qe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function TJ(){Zi("ramassable");const e=u.width+22;u.relic={x:e,y:W9(e,13),s:13,bob:0,rot:0}}function DJ(){Zi("ramassable");const e=u.width+22;u.braise={x:e,y:W9(e,11),s:11,bob:0,rot:0}}const Ab={taille:15,pousse:2.4};function RJ(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Ab.taille}function BJ(e){if(!Pr(e,()=>V9(e)))return;const t=e.x-u.birdX,n=(e.y??0)-u.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Bt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||Ts(e),e.vx0=r*Ab.pousse,e.vy0=s*Ab.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function FJ(){if(u.svPhase==="none"){Cv(u)||(u.svTimer--,u.svTimer<=0&&$J());return}u.svT++,u.svPhase==="salve"&&u.svT>=En.duree?(u.svPhase="repit",u.svT=0):u.svPhase==="repit"&&u.svT>=En.repit&&(u.svPhase="none",u.svT=0,bd(u,"sv"))}function $J(){u.svPhase="salve",u.svT=0,u.spawnTimer=0,Ac(),Um()}function IJ(){return u.svPhase==="repit"}function _J(e){return Math.max(En.intervalleMin,Math.round(e/En.cadence))}function qJ(){return Math.max(En.mecheMin,_k(ao(En.pres,En.loin)))}function OJ(e){const t=e<En.carrees,n=t?e/En.carrees:(e-En.carrees)/(1-En.carrees),o=n<En.gigognes?"gigogne":n<En.gigognes+En.muettes?"muette":"simple";return{carree:t,variante:o}}function UJ(e,t,n,o,r=En.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function NJ(){let e=-1/0,t=null;for(const n of u.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const CA={meche:qJ,hauteur:(e,t)=>UJ(e,NJ(),t,u.height-t)};function QJ(){Zi("decor");const{carree:e,variante:t}=OJ(qe());e?Yh(t,CA):Hh(t,CA)}function jJ(){u.bouOn=!1,u.bouT=0,u.bouPh=0,K$()}function GJ(){!u.live||u.injecting||(u.bouOn=!0,u.bouT=ne.dur,u.bouPh=0,u.bouOnde=0,u.bouPop=-1,u.bouChocs=[],u.bouTroph=[])}function H9(){Yv()&&GJ()}function Cb(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function zJ(e){return z9(ne.r,()=>Pr(e,()=>e.t==="gate"?YM(e):XM(e)))}function Y9(e){const t=e.w??ge,n=J(u.birdX,e.x,e.x+t),o=e.t==="couloir"?vd(e,u.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=u.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=J(u.birdY,i,a),l=Math.abs(c-u.birdY);l<s&&(s=l,r=c)}return[n,r]}function KM(e,t,n){u.progress+=e,u.souffle+=e,u.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:aF})}function VJ(e){const[t,n]=Y9(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},Pv(Math.atan2(n-u.birdY,t-u.birdX),.75),yf(t,n,Math.sign(t-u.birdX)||1,0,.35)}function JJ(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const l=5+(Math.random()*3|0);for(let f=0;f<l;f++)t.push(vL(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/l),n*(.25+Math.random()*.25)))}}function X9(e,t){const[n,o]=Y9(e),r=t.length;e.t==="couloir"?Fy(e,t):JJ(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ne.debLife,Math.max(20,u.bouT-12)),a.bouChaud=1,u.bouOn||(a.inerte=!0),K5(a.x,a.y??0),K5(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-u.birdX)||1;yf(n,o,s,0,1),Pv(Math.atan2(o-u.birdY,n-u.birdX),1),Dv(n,o,ne.trophMur),KM(ne.ptsMur,n,o)}function WJ(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||Ts(e),e.tnTouche=1,e.vx0=t*ne.push,e.vy0=n*ne.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=u.birdX+t*ne.r,s=u.birdY+n*ne.r,i=!e.bouCompte&&e.bouLife===void 0;Pv(Math.atan2(n,t),i?.6:.25),yf(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Dv(r,s,ne.trophObjet),KM(ne.ptsObjet,r,s))}function HJ(){const e=[];for(const t of u.obs){if(t.dead||t.inerte||Ps(t)||Hr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&zJ(t)&&VJ(t);continue}const n=t.x-u.birdX,o=(t.y??0)-u.birdY,r=Math.hypot(n,o)||.001,s=ne.r+Cb(t);r>=s||WJ(t,n/r,o/r,s-r)}for(const t of e)u.obs.push(t)}function YJ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function XJ(){const e=H$().length,t=Math.min(ne.popRMax,ne.popR0+ne.popParTroph*e),n=[];for(const o of u.obs){if(o.dead||o.inerte||Ps(o)||Hr(o)||!YJ(o))continue;if(o.t==="couloir"||o.t==="gate"){z9(t,()=>Pr(o,()=>o.t==="gate"?YM(o):XM(o)))&&X9(o,n);continue}const r=o.x-u.birdX,s=(o.y??0)-u.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Cb(o))continue;if(i<t*ne.popDetruit){o.dead=!0,yf(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Dv(o.x,o.y??0,ne.trophObjet),KM(ne.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||Ts(o),o.tnTouche=1;const a=1-i/(t+Cb(o));o.vx0=r/i*ne.push*(.8+.9*a),o.vy0=s/i*ne.push*(.8+.9*a)}for(const o of n)u.obs.push(o);u.invulnTimer=Math.max(u.invulnTimer,ne.popRepit),Rv(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;yf(u.birdX+Math.cos(r)*ne.r,u.birdY+Math.sin(r)*ne.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ne.trophMax))}u.bouPop=0,u.bouPopX=u.birdX,u.bouPopY=u.birdY,u.bouPopR=t}function KJ(){u.bouOn&&(u.injecting?(u.bouOn=!1,u.bouT=0,Rv(.4)):(u.bouPh+=ne.swaySpeed,u.bouT--,u.wipeGauge=Math.max(0,u.bouT/ne.dur),HJ(),u.bouT<=0&&(u.bouOn=!1,XJ())));const e=[];for(const t of u.obs)!t.bouFis||t.dead||++t.bouFis.t>=ne.fisDur&&X9(t,e);for(const t of e)u.obs.push(t);for(const t of u.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));X$()}function ZJ(){u.slowWave=Ht.dur,u.slowGraine=Math.random()}function su(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Ap(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ht,a=u.height,c=su(e/i)*su((a-e)/i),l=2*Math.PI/u.width,f=u.slowGraine*2*Math.PI;return c*(o*Math.sin(l*t+f)+r*Math.sin(2*l*t+2*Math.PI*n/s+f*2.3))}function K9(e){const{veines:t,veineL:n}=Ht,o=(u.slowGraine-.5)*.08,r=e/u.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function Z9(){return Ht.dur-u.slowWave}const eW=new Set(["mote","dislo","bcercle","betoile","batt"]);function eP(e,t,n,o){return su((u.width-e)/n)*su(t/o)}function tW(){const e=u.height,t=[],n=[];for(const o of u.obs)if(!(o.dead||o.libre||eW.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Os(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=eP(o.x,i,Ht.ecluseAmont,Ht.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,l=o.x+r/2,f=kA(o.x,o.x+r,c);n.push({cx:l,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:l,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=Fa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:kA(r,i,c)})}return{ecluses:t,cailloux:n}}function kA(e,t,n){const o=n+Ht.caillouPad;return eP(e,t,o*Ht.caillouAmont,o*Ht.caillouAval)}function kb(e,t,n,o,r){return e<t?su(1-(t-e)/o):e>n?su(1-(e-n)/r):1}function Lb(e,t,n){const o=Ht;let r=e,s=1,i=1;for(const c of n.cailloux){const l=c.hh+o.caillouPad,f=c.force*kb(t,c.cx-c.hw,c.cx+c.hw,l*o.caillouAmont,l*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=l*l/4;r=c.cy+d*Math.sqrt(1+l*l*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(l*l))}const a=n.ecluses.map(c=>({e:c,k:c.force*kb(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,l)=>c.k-l.k);for(const{e:c,k:l}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(u.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<u.height?(u.height-m)/(u.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=l*(g-r),i*=1-l+l*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:ZM(t,r,n)}}function nW(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ht.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function ZM(e,t,n){const o=Ht;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-kb(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function tP(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ht,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function oW(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ht,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function rW(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ht,r=oW(u.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(u.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),l=u.birdX+Math.cos(a)*c,f=u.birdY+Math.sin(a)*c;if(l<0||l>u.width||f<0||f>u.height)continue;const d=o*(.4+Math.random()*.9),h=Z9();let p=f;for(let b=0;b<3;b++)p=f-Ap(p,l,h);p=Math.min(u.height,Math.max(0,p));const m=Math.random(),g=p+Ap(p,l,h),y=Lb(g,l,e);u.slowMotes.push({x:l,y:f+y.y-g,hx:l,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:tP(K9(p),m,h)*ZM(l,f+y.y-g,e)})}}function sW(e,t){const{caillouPousse:n,caillouPousseR:o}=Ht;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const l=Math.sqrt(c),f=(1-l/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=l),e.vx+=d/p*f,e.vy+=h/p*f}}function iW(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:l,vif:f}=Ht,d=r*r,h=e?c*u.currentSpeed*u.slowMul:0,p=e?u.currentSpeed*u.slowMul:0,m=Z9();for(const g of u.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=K9(g.ligne),b=Lb(g.ligne+Ap(g.ligne,g.hx,m),g.hx,t),M=nW(h*(l+(f-l)*y)*b.vite,p,b.serre),x=M.u;let A=g.hx+x,w=g.x+x;const C=A>u.width;C&&(A-=u.width,w-=u.width);const k=Lb(g.ligne+Ap(g.ligne,A,m),A,t).y-g.hy,P=C?k:Math.max(-2,Math.min(Ht.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=tP(y,g.ph,m)/M.tasse;const S=g.x-u.birdX,T=g.y-u.birdY,I=S*S+T*T;if(e&&I<d&&I>.01){const B=Math.sqrt(I),_=(1-B/r)*s;g.vx+=S/B*_,g.vy+=T/B*_}e&&sW(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of u.slowMotes)g.lum*=ZM(g.x,g.y,t);u.slowMotes=u.slowMotes.filter(g=>g.fade>0)}function aW(){const e=u.slowWave>0;if(!e&&u.slowMotes.length===0)return;const t=tW();e&&(rW(t),u.slowWave--),iW(e,t)}const nP=Math.PI/180;function ir(e,t=0,n=1){return e<t?t:e>n?n:e}function LA(e){const t=ir(e);return t*t*(3-2*t)}function f2(e=et.portee){const{tn:t}=u;if(!t||u.tnPhase!=="active"||u.apercu)return 0;const n=rn(),o=Math.hypot(t.x-u.birdX,t.y-u.birdY),r=e*u.width;return ir(1-(o-n)/Math.max(1,r-n))*t.fade}function cW(e){return et.loin*Math.pow(et.pres/et.loin,ir(e))}function oP(){if(u.apercu)return 0;if(u.tnPhase==="warn")return et.pressent*Math.min(1,u.tnWarn/zh);const{tn:e}=u;return u.tnPhase!=="active"||!e?0:e.fade*(et.pressent+(1-et.pressent)*f2())}function rP(e=!1){return e?oP():u.peur.effroi}function lW(e,t,n=!1){const o=rP(n);if(o<=.01)return[e,t];const{tn:r}=u,s=r?r.x:u.width+rn()+40,i=r?r.y:u.height*.5,a=s-u.birdX,c=i-u.birdY,l=Math.hypot(a,c)||1;return sP(e,t,a/l,c/l,o)}function sP(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const z0=["Non","!"],Cp=.3,iP=5,aP=3.5,cP=hv,_r=3,EA=56,SA=20;function Eb(e,t,n,o){return e*(t+n+o*Cp)+Math.max(0,e-1)*2*o*Cp}function uW(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*Cp,i:1}),s+=t+n+3*o*Cp;return r}function lP(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function PA(e){if(Math.cos(e)<-.9)return!1;const t=cP+lP(e,EA,SA)+et.elan,n=u.birdX+Math.cos(e)*t,o=u.birdY+Math.sin(e)*t,r=_r+EA/2,s=_r+SA/2;return n>r&&n<u.width-r&&o>s&&o<u.height-s}function fW(e,t=Math.random){const{tn:n,peur:o}=u;if(!n)return;const r=o.nees++,s=Math.atan2(u.birdY-n.y,u.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*et.eventail*nP;let c=a;if(!PA(c)){const l=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*l;if(Math.cos(d-s)>-.35&&PA(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:u.birdX,y:u.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function dW(e=Math.random){const{peur:t}=u;t.effroi+=(oP()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=f2();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/cW(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<et.maxi&&fW(n,e))):(t.crie=!1,t.charge=0,u.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<et.duree)}}function hW(e,t,n,o){const r=ir(e.age/et.duree),s=1+et.grossit*e.p,i=et.corps*s,a=t*s+2*iP,c=i+2*aP,l=1-Math.pow(1-r,3),f=LA(e.age/5),d=cP+lP(e.a,a,c)*f+et.elan*e.loin*l;return{x:ir(e.x+Math.cos(e.a)*d,_r+a/2,n-_r-a/2),y:ir(e.y+Math.sin(e.a)*d,_r+c/2,o-_r-c/2),l:a,h:c,corps:i,echelle:f*(1+et.rebond*Math.sin(Math.PI*ir(e.age/11))),rot:e.penche*et.penche*nP*(.5+.5*l),encre:Math.min(1,e.age/2)*(1-LA((r-.6)/.4))}}function pW(e){return e<=0?0:e<.34?1:e<.67?2:3}function uP(e,t,n,o){const r=et.corps+2*aP,s=t-18-r<_r,i=e+12+n>o-_r;return{x:ir(i?e-12-n/2:e+12+n/2,_r+n/2,o-_r-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const mW=iP;function gW(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),l=ir(r-c-5,0,7);if(l<1.5)return null;const f=a?ir(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:ir(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*l,py:d+i*l,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function Of(e,t=0,n=1){return e<t?t:e>n?n:e}function Sg(e){const t=Of(e);return t*t*(3-2*t)}function yW(){return u.injecting||u.dlLock?0:f2(zt.portee)}function bW(e){return zt.videLoin*Math.pow(zt.videPres/zt.videLoin,Of(e))}function xW(e){return zt.cadLoin*Math.pow(zt.cadPres/zt.cadLoin,Of(e))}function vW(e,t){const{tn:n,avale:o}=u;if(!n)return;const r=Math.hypot(u.birdX-n.x,u.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(rn()*1.5,r-hv),a0:Math.atan2(u.birdY-n.y,u.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function MW(){return Math.floor(zt.plafond*u.avale.entree)}function wW(e=!1,t=Math.random){const{avale:n}=u;u.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=yW();o>0&&n.entree===0&&(n.entree=u.souffle);const r=MW(),s=o>0&&u.souffle>0&&n.perdu<r;if(s){const a=Math.floor(u.souffle),c=Math.max(u.souffle-n.entree/bW(o),a-(r-n.perdu));u.souffle=Math.max(0,c);const l=a-Math.floor(u.souffle);n.dette+=l,n.perdu+=l,l>0&&(n.rougit=zt.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/xW(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!u.tn?n.dette=0:n.chiffres.length<zt.maxi&&(n.charge=Math.max(0,n.charge-1),vW(o,t))),n.chiffres.length===0)return;const{tn:i}=u;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<zt.chute)}function AW(e){const t=Of(e.age/zt.chute),n=rn()*xn.dessin*.7,o=zt.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+zt.tours*2*Math.PI*Math.pow(r,1.2),a=Sg(e.age/5)*(1+.3*Math.sin(Math.PI*Of(e.age/11)));let c=e.hx+Math.cos(i)*s,l=e.hy+Math.sin(i)*s;const f=c-u.birdX,d=l-u.birdY,h=Math.hypot(f,d),p=hv+6;if(h<p){const m=p/Math.max(.001,h);c=u.birdX+f*m,l=u.birdY+d*m}return{x:c,y:l,corps:zt.corps*(1+zt.grossit*e.q),echelle:a*(1-.85*Sg((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-Sg((t-.82)/.18)}}function fP(e){return`−${e}`}function CW(e){const{avale:t}=u;if(u.apercu||!u.tn||t.perdu<=0)return null;const o=u.birdY-18-e<3?u.birdY+18+e+12:u.birdY+20;return{x:u.birdX,y:Math.min(u.height-zt.corps,o),texte:fP(t.perdu)}}function e3(e,t=0,n=1){return e<t?t:e>n?n:e}function dP(){return rn()*xn.dessin*1.3}function kW(){const{tn:e}=u;if(!e||u.tnPhase!=="active"||u.apercu)return 0;const t=Math.hypot(e.x-u.birdX,e.y-u.birdY),n=dP()+to.plein,o=Math.max(n+1,to.portee*rn());return Math.pow(e3(1-(t-n)/(o-n)),to.monte)*e.fade}function LW(e){const t=u.happe;t.age++;const n=kW(),o=n>t.e,r=o?to.tension:to.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-to.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=e3(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const EW=-3;function SW(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,l=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-EW,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),to.partie)*Math.min(1,y/8);let M=o*to.longueur*b;if(M>0){const w=Math.max(0,r-s-to.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*l)*to.pince*f*b*(.4+.6*e3(M/10));return A-=to.courbe*M*M/28,a||(A+=to.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+l*A]}}function PW(e,t){const{tn:n}=u,o=u.happe;if(!n||u.apercu||Math.abs(o.e)<.002)return null;const r=n.x-u.birdX,s=n.y-u.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return SW({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:dP(),age:o.age,reduit:t})}const TW=9;function DW(){u.serieAge=0,Xq()}function RW(){u.smoke.push({x:u.birdX-TW,y:u.birdY,vx:-1.6,vy:0,life:De.vie,maxLife:De.vie,r0:De.taille,a:De.encre,derive:De.emporte,gonfle:De.taille*De.gonfle,porte:!0})}function BW(){const e=u.serieAge;e<0||(e%Y2.ecart===0&&RW(),u.serieAge=e+1>(Y2.bouffees-1)*Y2.ecart?-1:e+1)}function FW(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $W(e){const t=(e%gn.cadence+gn.cadence)%gn.cadence/gn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function IW(e){return 1+gn.ampleur*$W(e)}const TA=8;function _W(e){const t=[];for(const n of[0,gn.anneau*gn.second]){const o=(e-n)/gn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:TA+(gn.rayon-TA)*r,encre:gn.encre*(1-FW(o)),trait:gn.trait*(1-.6*o)})}return t}const qW=Math.ceil(gn.anneau*(1+gn.second));function hP(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const DA=8;function OW(e){const t=e/ro.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:DA+(ro.rayon-DA)*n,encre:ro.encre*(1-hP(t)),trait:ro.trait*(1-.6*t)}}function UW(e){return e<0||e>=ro.rentre?null:hP(e/ro.rentre)}function NW(e){return e>=ro.yeuxApres&&e<ro.yeuxApres+ro.yeux}const QW=Math.max(ro.anneau,qW,ro.rentre,ro.yeuxApres+ro.yeux);function Pg(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function pP(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:l,encre:f,fondu:d}=$1;if(e<t){const g=Pg(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(l-1-n)*Pg(h),a:f*(h<d?1:1-Pg((h-d)/(1-d)))}}function jW(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function GW(){if(jW())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-u.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;u.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const el=[];function zW(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function mP(){const e=u.coeursPerdus;for(;el.length>e.length;)el.shift()?.remove();for(;el.length<e.length;)el.push(zW());e.forEach((t,n)=>{const o=pP(t.age),r=el[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function VW(){if(u.coeursPerdus.length){const e=u.currentSpeed*u.slowMul*u.tnScroll;for(const t of u.coeursPerdus)t.age++,t.age>$1.elan&&(t.glisse+=$1.derive*e);u.coeursPerdus=u.coeursPerdus.filter(t=>pP(t.age)!==null)}(el.length||u.coeursPerdus.length)&&mP()}function t3(){u.coeursPerdus=[],mP(),UI()}const JW=8;function gP(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>JW,l=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=l.length,b=[];let M=!1;if(r.forme==="rond"){const x=p/2,A=x*x;for(let w=Math.max(0,Math.floor(g-x));w<=Math.min(n-1,Math.ceil(g+x));w++)for(let C=Math.max(0,Math.floor(m-x));C<=Math.min(t-1,Math.ceil(m+x));C++){const L=w*t+C;(C-m)**2+(w-g)**2>A||!c(L)||(a[L]=y,b.push(L))}}else{M=s()<(r.long??.6);const x=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(x/2),C=g-Math.floor(A/2);for(let L=Math.max(0,C);L<Math.min(n,C+A);L++)for(let k=Math.max(0,w);k<Math.min(t,w+x);k++){const P=L*t+k;c(P)&&(a[P]=y,b.push(P))}}l.push(b),f.push(M)}const d=l.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,x=-1/0;for(const k of h){const P=k%t,S=Math.floor(k/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>x&&(x=S)}const A=h.length||1,w=m/A+.5,C=g/A+.5;let L=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-C);P>L&&(L=P)}return{pixels:h,cx:w,cy:C,rayon:L+.5,x0:y,y0:b,x1:M,y1:x,long:f[p]??!1}});return{proprio:a,morceaux:d}}function WW(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const HW=2;function yP(e,t=1024){const n=HW,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const l=c.x1-c.x0+1,f=c.y1-c.y0+1;s+l+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=l+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function YW(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const l=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=l?l[0]:e[h]??0,s[d+1]=l?l[1]:e[h+1]??0,s[d+2]=l?l[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Sb(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(YW(e,t,n,o,r)),i.putImageData(a,0,0),s}function bP(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),l=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=l(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[l(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const i1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function XW(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-Xe.lancer*(1-Math.exp(-r/Xe.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,l=i1(1-o/Xe.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:l*l*(3-2*l),cerne:Math.min(i1(o/.14),i1((1-o)/.45))}}function xP(e){return e*Xe.ecart}function KW(e){return xP(Math.max(0,e-1))+Xe.effrite+Xe.vie[1]}const ZW={cote:40,haut:220,bas:20};function Tg(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const kp=new Set;function eH(){for(const e of kp)e.boucle.stop(),e.cv.remove();kp.clear()}function tH(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function vP(e,t,n){if(tH())return!1;const o=gS(e,ZW);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:l}=o,f=[];for(let S=0;S<c.length;S++)f.push(l[S]*i+c[S]);const{morceaux:d}=gP(a,i,o.ch,f,{forme:"rond",petite:Xe.petite*s,grande:Xe.grande*s},Math.random),h=bP(a,i,f,o);if(!h||!d.length)return!1;const p=yP(d),m=Sb(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const I=S.cx/s,B=S.cy/s,_=WW(S.cy,o.lignes),F=o.lignes[_],R=F?(F.haut+F.bas)/2/s:B,U=(o.gauche+o.droite)/2/s,O=Math.atan2(B-R,I-U)+(Math.random()-.5)*.8,W=Xe.eclat[0]+Math.random()*(Xe.eclat[1]-Xe.eclat[0]),j=Math.max(1.2,2*S.rayon/s),Y=i1((j-Xe.petite)/Math.max(.5,Xe.grande-Xe.petite));g.push({b:{x:I,y:B,d:j,depart:xP(_)+Math.random()*Xe.effrite,vie:Xe.vie[0]+Math.random()*(Xe.vie[1]-Xe.vie[0]),ex:Math.cos(O)*W,ey:Math.sin(O)*W,vitesse:Xe.montee*(.7+.6*Y)*(.85+.3*Math.random()),balance:Xe.balance*(.5+.5*Y)*(.7+.6*Math.random()),rythme:Xe.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=Pn(Tg("--muted"),Xe.cerne.gris),M=Pn(Tg("--bad"),Xe.cerne.faux),x=Tg("--surface"),A=Pn(x,Xe.reflet),w=Pn(x,0),C=KW(o.lignes.length);let L=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:I,faux:B}of g){const _=XW(S,L);if(!_)continue;const F=S.d*_.s/2;if(_.encre>0){r.globalAlpha=_.encre;const W=T.x1-T.x0+1,j=T.y1-T.y0+1,Y=W/s*_.s,ee=j/s*_.s;r.drawImage(m,I.x,I.y,W,j,_.x+(T.x0/s-S.x)*_.s,_.y+(T.y0/s-S.y)*_.s,Y,ee)}if(y(T)||_.cerne<=0)continue;r.globalAlpha=.9*_.cerne;const R=_.x-.36*F,U=_.y-.4*F,O=r.createRadialGradient(R,U,0,R,U,F*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc(_.x,_.y,F,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc(_.x,_.y,Math.max(.1,F-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=ta({step(){L+=1e3/fo;for(const S of g)S.parti||L<S.b.depart||(S.parti=!0,h.retirer(S.m));return L<C?!0:(P.boucle.stop(),P.cv.remove(),kp.delete(P),!1)},draw:k}),yS(o,n),k(),kp.add(P),P.boucle.start(),!0}let Me=null,MP=null,d2=0,ui=0,h2=!1,Lp=1,Pb=[],a1=0;const wP=560,AP=320,nH=wP+AP,CP=1e3;function Uf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function oH(e,t){PP(),d2=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();MP=o,Me=document.createElement("div"),Me.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=Jl(t),s.style.setProperty("--mult-l",`${iH(t)}ch`),Me.append(r,s),Me.classList.add("descente"),t>1&&Me.classList.add("withmult","porte");const i=Me;setTimeout(()=>i.classList.remove("descente"),B1.descente+100),document.body.appendChild(Me);const a=Me.getBoundingClientRect().width;Uf(Me,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function rH(){return Me}function kP(e,t){Me&&(Me.classList.add("en-paire"),Uf(Me,e,t))}function sH(e){if(!Me)return;const t=e.getBoundingClientRect();t.width>0&&kP(t.left+t.width/2,t.top)}function iH(e){return Math.max(Jl(Math.max(1,e)).length,...kL.map(t=>Jl(t).length))}function aH(e){if(!Me)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Me.offsetWidth,Uf(Me,n.left+n.width/2,n.top)}function cH(){return MP}function lH(){Me?.classList.add("withmult")}function LP(e){if(h2){Lp=e;return}const t=Me,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=Jl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!p2()&&(n.offsetWidth,n.classList.add("saut"))}const EP=840;function p2(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function uH(e){n3(),Me&&(h2=!0,Pb=[setTimeout(()=>o3(e,!0),B1.descente+B1.lecture)])}function n3(){for(const e of Pb)clearTimeout(e);Pb=[],h2=!1,Lp=1}function fH(e){SP(e),n3();const t=Me,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(o3(e),!0)}function o3(e,t=!1){const n=Me,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++a1,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Me!==n||r!==a1)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),h2=!1;const f=Lp;Lp=1,f>1&&LP(f)};if(p2()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),l=()=>{if(Me!==n||r!==a1)return;const f=Math.min(1,(performance.now()-c)/EP),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(l):a()};requestAnimationFrame(l)}function dH(){Me?.classList.add("acquis")}function SP(e){d2=Math.max(0,Math.floor(e))}const hH=620;function pH(e){const t=Me,n=t?.querySelector("b");if(!t||!n)return;const o=pC(d2,e),r=parseInt(n.textContent??"",10)||0;if(ui&&cancelAnimationFrame(ui),ui=0,p2()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),RA(n,{nombre:5,retard:80,teinte:"faux"}),RA(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Me!==t)return;const a=Math.min(1,(performance.now()-s)/hH),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),ui=a<1?requestAnimationFrame(i):0};ui=requestAnimationFrame(i)}function mH(e){const t=Me?.querySelector("b");t&&(t.textContent=String(e))}const Hn={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function RA(e,t={}){if(p2())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??Hn.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=Hn.min+Math.pow(Math.random(),1.6)*(Hn.max-Hn.min),l=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=Hn.eclatMin+Math.random()*(Hn.eclatMax-Hn.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(Hn.monteeMin+Math.random()*(Hn.monteeMax-Hn.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*Hn.derive).toFixed(1)}px`),a.style.animationDuration=`${l.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*Hn.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+l+Hn.etalement+50)}}function gH(){if(!Me)return;const e=Me;Me=null,vP(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},CP)}function PP(){ui&&cancelAnimationFrame(ui),ui=0,n3(),a1++,d2=0,Me&&(Me.remove(),Me=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function yH(e){if(!Me){e();return}const t=Me;Me=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,Uf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,Uf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},AP)},wP)}const mt={setMult:LP,start:oH,toEl:aH,origine:cH,showMult:lH,porterFerveur:uH,valider:fH,fondre:o3,miser:SP,entamer:pH,acquire:dH,setValue:mH,bloc:rH,placer:kP,suivre:sH,evaporate:gH,kill:PP,home:yH};function TP(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function BA(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const DP=e=>Math.min(5,Math.max(1,e));function RP(e){return pd(Math.round(DP(e.p)))}function BP(e){return e.mode==="ressort"?e.cible:RP(e)}function bH(e,t,n){e.v=t,e.cible=pd(Math.round(DP(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function xH(e,t){e.v=0,e.cible=t,e.mode="ressort"}function m2(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const FA=4;function vH(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/FA;for(let i=0;i<FA;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(m2(e,e.cible),!1):!0}function MH(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const wH=1/60;let We=TP(),Tb=null,V0=!1,Nf=!1,Db=1,g2=0,Rb=[],FP=()=>{},pl=null,Dg=0,$A=0,Uc=1,Ws=[],qr=0;function r3(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const s3=()=>g2*ut.repere,J0=()=>ut.ecart;function AH(e){ae(e),Rb=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Rb.push({el:n,u:t})}}function CH(){const e=D("tiLuCorps");e&&!r3()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(ut.vibre)}catch{}}function $P(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=U0(e)),n&&(n.textContent=Jl(wf(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${U0(e)}, mise ${Jl(wf(e))}`)}function Qf(){const e=s3();for(const n of Rb){const o=MH(n.u,We.p,ut.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/ut.fondu),i=e-o.y*J0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=RP(We);t!==Db&&(Db=t,$P(t),CH(),FP(t))}function c1(){Tb??=ta({step:()=>vH(We,wH,ut.raideur,ut.amorti),draw:Qf}),Tb.start()}function Bb(e){if(bH(We,e,ut.elan),r3()){m2(We,We.cible),Qf();return}c1()}function kH(e,t){const n=e-t.getBoundingClientRect().top,o=ut.rayon,r=Math.max(-1,Math.min(1,(s3()-n)/(o*J0())));return pd(Math.round(Math.min(5,Math.max(1,We.p+o*Math.asin(r)))))}function LH(e){e.addEventListener("pointerdown",n=>{if(!(!V0||Nf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}pl=n.pointerId,We.mode="tire",We.v=0,Uc=We.p,Dg=$A=n.clientY,Ws=[{t:n.timeStamp,y:n.clientY}],c1()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==pl||We.mode!=="tire")return;const o=n.clientY-Dg;for(Dg=n.clientY,Uc+=o*ut.sensibilite/J0(),We.p=BA(Uc,ut.elastique),Ws.push({t:n.timeStamp,y:n.clientY});Ws.length>2&&n.timeStamp-(Ws[0]?.t??0)>100;)Ws.shift()});const t=n=>{if(n.pointerId!==pl||(pl=null,We.mode!=="tire"))return;if(Math.abs(n.clientY-$A)<4){xH(We,kH(n.clientY,e)),r3()?(m2(We,We.cible),Qf()):c1();return}const o=Ws[0],r=Ws[Ws.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Bb(s*ut.sensibilite/J0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{V0&&(g2=e.clientHeight,IP(),Qf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!V0||Nf)return;We.mode!=="tire"&&(Uc=We.p),We.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;Uc-=o*ut.molette/J0(),We.p=BA(Uc,ut.elastique),c1(),qr&&clearTimeout(qr),qr=setTimeout(()=>{qr=0,Bb(0)},130)},{passive:!1})}let IA=!1;function IP(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${ut.largeur}px`),t("--repere",`${s3()}px`),t("--lu-echelle",String(ut.badge)),t("--cran-echelle",String(ut.cranEchelle)),t("--cran-ms",`${ut.cranMs}ms`),t("--jouer-d",`${ut.bouton}px`),t("--jouer-y",`${g2*ut.boutonHaut}px`),t("--jouer-bord",`${ut.boutonBord}px`)}function EH(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(IA||(IA=!0,LH(t)),FP=e,g2=t.clientHeight,IP(),AH(n),We=TP(1),Db=1,Nf=!1,V0=!0,$P(1),Qf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function SH(){qr&&(clearTimeout(qr),qr=0),We.mode==="tire"&&Bb(0),Nf=!0,pl=null;const e=BP(We);return D("tiRoulette")?.classList.add("valide"),e}function PH(){return BP(We)}function TH(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function _P(){V0=!1,Nf=!1,pl=null,qr&&clearTimeout(qr),qr=0,Tb?.stop(),m2(We,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=io.vitrail,Oe=pF,Wi=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Ho=(e,[t,n])=>Wi((e-t)/(n-t)),pr=e=>{const t=Wi(e);return t*t*(3-2*t)},Ep=e=>{const t=Wi(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Fb=e=>1-(1-Wi(e))**3;function Rg(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function DH(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Wi(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const Pa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function RH(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const _A=(1+Math.sqrt(5))/2,BH=(()=>{const e=[];for(const t of[-1,1])for(const n of[-_A,_A])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),Di=e=>BH[e],i3=(()=>{const e=(r,s)=>{const i=Di(r),a=Di(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function qP(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const tl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Zo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ds=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Sp=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],OP=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],W0=e=>ds(e,1/(Math.hypot(...e)||1));function qA(e,t,n,o){const r=tl(e,t),s=Math.cos(o),i=Math.sin(o);return Zo(t,Zo(Zo(ds(r,s),ds(OP(n,r),i)),ds(n,Sp(n,r)*(1-s))))}function $b(e,t){const[n,o,r]=i3[e],s=[Di(n),Di(o),Di(r)].map(c=>qP(c,t.a)),i=W0(Zo(Zo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function FH(e,t,n,o,r,s){const i=Oe.petale,[a,c,l]=i3[e],[f,d,h]=[Di(a),Di(c),Di(l)].map(O=>qP(O,t.a)),p=(O,W)=>{const j=ds(Zo(O,W),.5);return ds(j,1+(1/Math.hypot(...j)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,W,j)=>{const Y=W0(OP(tl(W,O),tl(j,O)));return Sp(Y,Zo(Zo(O,W),j))<0?ds(Y,-1):Y},x=Math.floor(Pa(e+.5)*3)%3,[A,w,C]=x===0?[f,d,h]:x===1?[d,h,f]:[h,f,d],L=W0(tl(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*Pa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*Pa(e+.8)));let P=i.angle*o+k;Math.hypot(...qA(C,A,L,.1))<Math.hypot(...C)&&(P=-P);const S=O=>{const W=tl(O,A),j=tl(W,ds(L,Sp(W,L)));return qA(Zo(O,ds(j,i.pointe*s+i.effile*o)),A,L,P)},[T,I,B,_,F,R]=[f,d,h,m,g,y].map(S),U=(O,W,j)=>({pts:[b(O),b(W),b(j)],n:M(O,W,j)});return{faces:[U(T,_,R),U(_,I,F),U(R,F,B),U(_,F,R)],bord:[T,_,I,F,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:W0(Zo(Zo(f,d),h))}}function UP(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,l=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:l,touche:[r[0]+l[0]*o,r[1]+l[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function OA(e){return 1-(1-pr(Ho(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function $u(e,t){const n=OA(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*Ep(Ho(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*OA(r)}}function UA(e,t){if(t<0||t>=fe.casse)return null;const n=$u(e,t);return{x:n.cx,y:n.cy,r:n.r}}function NA(e,t){const n=$u(e,t);return[n.cx,n.cy]}const y2=e=>e-fe.pose[0];function Ib(e){const t=y2(e);if(t<=0)return 0;const n=e-(fe.casse-2*Oe.souffle.periode);return pr(t/Oe.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/Oe.souffle.periode))}function $H(e,t){const n=y2(t),o=n<=0?0:pr(n/Oe.murmure.entree);let r=0,s=0,i=0;for(const a of Oe.murmure.vagues){const c=a.tour*n+a.ph,l=W0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=Sp(e,l),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=Oe.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(l[0]-f*e[0]),i+=h*(l[1]-f*e[1])}return[r*o,s*o,i*o]}function IH(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function _H(e,t){const n=F1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function qH(e,t){const n=fe.escortes,[o,r]=e.p0,s=_H(n,t),i={...$u(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const l=$b(c,i).c;return(Math.atan2(l[1]-r,l[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return i3.map((c,l)=>l).sort((c,l)=>a(c)-a(l)).map((c,l)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*l/(n-1),col:s[l]}))}function NP(e,t,n,o){const r=y2(o),s=pr((o-t.arrivee)/12),i=.42+.58*Ep(Ho(o,fe.ferme)),a=Fb((o-t.arrivee)/Oe.nait),c=(Oe.petale.min+(1-Oe.petale.min)*Ib(o))*s,l=FH(t.f,n,s,c,r,s),f=l.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=$H(l.n,o),m=1+(Oe.souffle.ampl*Ib(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*Oe.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*Oe.retrait*i*a+p*s*n.r*n.sy];if(e){const y=pr(r/Oe.chaos.entree)*s;l.faces.forEach((b,M)=>{const x=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*Pa(A))+6.28*Pa(A+.3))+.4*Math.sin(r*(.11+.05*Pa(A+.7))+6.28*Pa(A+.9)),C=Math.max(0,w-Oe.chaos.seuil)/(1-Oe.chaos.seuil)*y*Oe.chaos.ecart,L=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=L[0]-f[0],P=L[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(k,P)||1,T=k/S*C,I=P/S*C;(x?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const _=g(B);return[_[0]+T,_[1]+I]}),col:t.col,a:Wi(2*a),dos:x})})}return[l.bord[0],l.bord[2],l.bord[4]].map(g)}function OH(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=$u(t,n);for(const s of e.escortes)n>=s.arrivee&&NP(o,s,r,n);return o}function UH(e,t,n){const o=fe.casse-1,r=$u(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=NP(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],l=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(l,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:l/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function NH(e){const t=Oe.feuille;e.t++;const n=pr(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=Oe.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function QP(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function QH(e,t){const n=Oe.rond;e.touche&&(e.x-=e.vent*pr(e.t/45));const o=QP(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],C=o[(A+1)%r];o.push([(w[0]+C[0])/2,(w[1]+C[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,l=(i[1]-t.y)/a;e.x+=c*s,e.y+=l*s;const f=e.vx*c+e.vy*l;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*l);const h=-l,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,x=d*l+g*p;e.spin+=n.rotation*n.spin*(y*x-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function jH(e,t,n,o){const r=y2(n);if(n>=fe.casse||r<=10)return;const s=Oe.miette,i=n-(fe.casse-2*Oe.souffle.periode);let a=r%s.cadence===0?1:0;if(i%Oe.souffle.periode===Oe.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=$u(t,n),l=1+Oe.souffle.ampl*Ib(n),f=e.escortes.filter(d=>n>=d.arrivee&&$b(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=$b(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*l,y:c.cy+g*l,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function GH(e,t,n,o,r){Number.isFinite(o)&&jH(e,n,o,r),o===fe.casse&&e.escortes.length&&UH(e,n,r);for(const i of e.feuilles)NH(i),e.rond&&QH(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=Oe.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function zH(e,t){const n=[];for(const o of e.feuilles){const r=QP(o).flat(),s=DH(o.teinte,o.col,pr(o.t/20));n.push({pts:r,col:s,a:Wi((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:RH(o.x,o.y,o.s,o.rot),col:o.col,a:Wi((t.hauteur-6-o.y)/40)});return n}function VH(e,t,n,o){const r=UP(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=NA(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Ho(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Ho(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=Ep(Ho(t,fe.elan));s.th=n.th+Rg(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),x=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*x],w=[A[0]-M*4*b-x*6*b,A[1]-x*4*b+M*6*b];let C=w;if(t>=fe.touche[0]){const L=Fb(Ho(t+1,fe.touche));C=[w[0]+(r.touche[0]-w[0])*L,w[1]+(r.touche[1]-w[1])*L],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*pr(Ho(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:C,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),l=NA(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[l[0],l[1]+Oe.pese/2*f*f],p=b=>r.thTouche+Rg(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=l[0],m.cy=l[1]+Oe.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),x=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),C=Math.exp(-b/14);let L=c+C*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=Ep(Ho(t,fe.raccord));L+=(c-L)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(L),m.cy=i[1]+P*Math.cos(L);const S=Math.PI/2-L;m.th=S+Rg(S,p(f))*.65**b;const T=A*(1-k)/x;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<fe.lance[1]){const b=Fb(Ho(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=pr(Ho(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-pr(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const jf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),pt=(e,t,n)=>e+(t-e)*n,Mt=e=>{const t=jf(e);return t*t*(3-2*t)},Tt=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),ml=(e,t,n=10)=>e<=0||e>=t?0:Math.min(Mt(e/n),Mt((t-e)/n)),QA=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,JH=e=>Math.min(QA((e%197+197)%197),QA((e%431+431)%431-14)),b2=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function jP(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function GP(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function jA(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const e0=3,t0=20,Pp=3.5,WH=io.debut,HH=io.arrivee,Fs=io.vitrail.debut,Gf=Fs+io.vitrail.duree,YH=128,zP=e=>e>=Gf?e-(Gf-YH):e,a3=e=>e>=Fs&&e<Gf;function x2(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Ko(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Pp,ext:1,extTours:1,ondule:0,ph:0,...t}}function ei(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function zf(e,t){if(a3(t))return VH(e,t-Fs,zf(e,Fs-1),zf(e,Gf));const n=zP(t),o=x2(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Tt(f,0,10);return ei(o,s,d,pt(24,i,Mt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Ko(s,{tours:2.5,R:2.6-.5*Tt(f,0,12)}),o.peur=.3*(1-Mt(f/30)),o.reg=b2(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=ml(f,20,6);return ei(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-Mt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Ko(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=Mt(f/14);return ei(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Ko(s,{tours:pt(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*Mt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=Mt((f-9)/5);return o.q={...Ko([pt(h[0],s[0],p),pt(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}ei(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Ko(s,{tours:1.5,extTours:Mt(f/6),R:2.4}),o.peur=pt(.9,.2,Mt(f/22)),o.reg=[0,-1],o.oG=1-.95*Tt(f,26,33),o.oD=1-.95*Tt(f,29,36),o}if(n<266+e0*t0){const f=n-266,d=Math.floor(f/t0),h=f%t0/t0,p=d%2?1:-1,m=c-4,g=(m-i)/e0,y=(Pp-1.5)/e0,b=Mt(h/.6),M=m-g*(d+b);ei(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const x=Tt(h,.6,1);return o.sx=1-.06*x,o.sy=1+.04*x,o.q=Ko(s,{tours:1.5+y*(d+b),R:pt(2.4,2.1,(d+b)/e0)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const l=n-(266+e0*t0);return ei(o,s,0,i),o.sx=1+.04*Tt(l,0,6)-.05*Tt(l,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Tt(l,1,14),o.q=Ko(s),o.reg=[0,0],o}function XH(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=jA(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:WH,v:0,pose:x2(),fumee:[],rnd:o,vitrail:IH(),chemin:null,rndVerre:jA(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=gl(r),r}function KH(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<io.suitGeste?e.geste:e.geo.centre}function ZH(e){let t=0;for(const n of e.inclins)t+=n.a*ml(e.v-n.v0,n.d,10);return t}function VP(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function eY(e){const t=x2(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=JH(n),t.reg=e.regard,e.reduit)return ei(t,r,0,o.tige),t.q=Ko(r,{tours:Pp}),t.rieur=e.content||e.reactions.some(g=>tY(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=ZH(e),c=o.tige,l=2.1,f=Pp,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Tt(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,l+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=Mt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-Mt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Tt(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*jf(y/2)),c+=2*Tt(y,0,8),t.peur=Math.max(t.peur,.75*jf(y/2)*(1-Mt((y-4)/18))),l-=.3*Tt(y,2,22);const b=ml(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,pt(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*ml(M,50,8),t.douteY=2*Mt(M/12))}else if(g.type==="penche"&&y<80){const b=ml(y,76,16);a+=.22*b;const M=Tt(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Tt(y,34,42)+Tt(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*ml(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Tt(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Tt(y,34,52)+Tt(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=Mt(e.decisif);if(m>0){i+=.18*m,c-=5*m,l=pt(l,1.8,m),f+=.8*m,t.sx=pt(t.sx,.965,m),t.sy=pt(t.sy,1.02,m),t.oG=pt(t.oG,.72,m),t.oD=pt(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<VP(g.type))&&(t.rieur=1),ei(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Ko(r,{R:l,tours:f,ondule:d,ph:n*.25}),t}function tY(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function nY(e){const t=x2(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=Mt(n/8);return t.cx=pt(r.cx,i[0],a),t.cy=pt(r.cy,i[1],a),t.th=pt(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Ko(s)),t.reg=b2(o[0]-t.cx,o[1]-t.cy),t}if(n<io.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],l=Mt((n-8)/48),f=jP(i,a,c,o,l),d=GP(i,a,c,o,Math.min(.999,Math.max(.001,l))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=pt(pt(Math.PI/2,h,Mt((n-8)/10)),0,Mt((l-.75)/.25));const p=Tt(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-Mt((n-10)/16);return s&&m>0&&(t.q=Ko(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function gl(e){if(e.mode==="arrivee"){const t=zf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?nY(e):eY(e)}function Ri(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const _b=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ua(e,t=.3){return(e.rnd()-.5)*2*t}function l1(e,t,n,o){Ri(e,[t.cx+Ua(e,3),t.cy+12],n+Ua(e),o+Ua(e),{vie:20,r0:2.2,a:.32})}function GA(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();Ri(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function oY(e,t){if(e.t<Fs&&e.t%3===0){const o=_b(t);Ri(e,[o[0],o[1]+Ua(e,1.5)],-.5,0)}if(a3(e.t))return;const n=zP(e.t);n===150&&Ri(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&l1(e,t,0,1.3),(n===328||n===332||n===336)&&Ri(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function rY(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?l1(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?GA(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?l1(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&l1(e,t,.2,1),o===76&&GA(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&Ri(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function sY(e,t){const n=e.retourU;if(n>=9&&n<13&&Ri(e,_b(t),-1.3*Math.cos(t.th)+Ua(e),-1.3*Math.sin(t.th)+Ua(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=_b(t);Ri(e,[o[0],o[1]+Ua(e,1.5)],-.6,0)}}function zA(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-Fs:1/0;if(t===0&&!e.vitrail.choisi){const n=zf(e.geo,Fs-1),o=zf(e.geo,Gf);e.chemin=UP(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=qH(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||GH(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function iY(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<VP(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=KH(e),o=e.pose,r=n==="joueur"?[0,0]:b2(n[0]-o.cx,n[1]-o.cy);e.regard=[pt(e.regard[0],r[0],.3),pt(e.regard[1],r[1],.3)]}function aY(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-Fs;if(t<io.vitrail.ferme[1])return null;const n=UA(e.chemin,t);if(!n)return null;const o=UA(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function cY(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&zA(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=HH?(e.mode="vie",e.regard=[0,0],e.pose=gl(e)):(e.pose=gl(e),oY(e,e.pose)),zA(e)):e.mode==="vie"?(iY(e),e.pose=gl(e),rY(e,e.pose)):(e.retourU++,e.retourU>=io.retour&&(e.mode="fini"),e.pose=gl(e),e.mode==="retour"&&sY(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,JP(e)):e.attente--))}function JP(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=gl(e)}function lY(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function WP(e,t){e.geste=t,e.gesteDepuis=e.v}function uY(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-io.retour-1;o<0?JP(e):e.attente=o}function fY(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function dY(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Fm(e,t.queue),e.fill(),fY(e,t),e.restore()}function hY(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),l=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const x=M/h,A=jP(i,l,f,a,x),w=GP(i,l,f,a,Math.min(.999,Math.max(.001,x))),C=b2(-w[1],w[0]),L=o.ondule*Math.sin(Math.PI*x)*Math.sin(x*7-o.ph);d.push({x:A[0]+C[0]*L,y:A[1]+C[1]*L,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let x=1;x<=M;x++){const A=x/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=jf(1-(c-13)/60,.55,1),y=M=>d[M].helice?pt(1.3,2.4,jf((m-1-M)/10)):pt(3,2.4,M/h)*pt(1,g,Math.sin(Math.PI*M/h)),b=(M,x,A)=>{const w=d[M-1],C=d[M];e.strokeStyle=A,e.lineWidth=x,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(C.x,C.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const x=d[M];x.helice&&x.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const x=`rgb(${Bs().join(",")})`;e.strokeStyle=x,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,x);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function pY(e,t){e.fillStyle=nt;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function mY(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function Bg(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Wv(t.col),e.fill(),e.globalAlpha=1}}function gY(e,t){const n=t.pose;pY(e,t);const o=t.mode==="arrivee"&&a3(t.t)&&t.chemin?OH(t.vitrail,t.chemin,t.t-Fs):null;if(o)for(const r of o.dos)Bg(e,r);if(hY(e,n,t.geo.K0[1]),dY(e,n),mY(e,n),o)for(const r of o.devant)Bg(e,r,AC.devant);for(const r of zH(t.vitrail,t.geo))Bg(e,r)}const xi=16,yY=30,HP=e=>Math.max(xi,Math.min(yY,Math.floor(e)));let cn=null,Pt=null,vi=null,qb=null,Ob=[0,0];function bY(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Vd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function YP(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function xY(){const e=Vd();return e?{w:e.r.width,h:e.r.height}:{w:u.width+3,h:u.height+3}}function XP(e,t){const n=Vd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function KP(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?XP(t.left+t.width/2,t.top+t.height/2):null}function Tp(e){if(!cn||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=XP(e.clientX,e.clientY);t&&WP(cn,t)}function ZP(){if(!cn)return;const e=KP(document.activeElement);e&&WP(cn,e)}function vY(e){cn&&lY(cn,e.signal,KP(e.cible))}function MY(e){if(!Pt||!vi)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=HP(e.top),o=Math.round(e.width+2*xi),r=Math.round(e.height+xi+n),s=`${e.left-xi}px`,i=`${e.top-n}px`;Pt.style.left!==s&&(Pt.style.left=s),Pt.style.top!==i&&(Pt.style.top=i),(Pt.width!==Math.round(o*t)||Pt.height!==Math.round(r*t))&&(Pt.width=Math.round(o*t),Pt.height=Math.round(r*t),Pt.style.width=`${o}px`,Pt.style.height=`${r}px`),vi.setTransform(t,0,0,t,t*xi,t*n)}function wY(){const e=cn;if(!e)return;const t=Vd();if(e.mode==="fini"&&(u.spectateur=!1,u.phase==="play")){Iu();return}if(vi&&Pt){const n=t?.r??{left:0,top:0,width:u.width+3,height:u.height+3};MY(n);const o=HP(n.top);vi.clearRect(-xi,-o,n.width+2*xi,n.height+xi+o),gY(vi,e),Jv(vi)}}function AY(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=Vd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const e7=ta({step(){cn&&(cn.vitrail.rond=cn.vitrail.feuilles.length?AY():null,cY(cn))},draw:wY});function CY(){const e=cn?aY(cn):null;return e?{...e,x:e.x-Ob[0],y:e.y-Ob[1]}:null}function kY(e,t){Iu();const[n,o]=YP();Ob=[n,o];const{w:r,h:s}=xY(),i=Du()?io.coinTel:io.coin,a=Vd()?.r.top??125;cn=XH({F:[e+n,t+o],K0:[i,.75],tige:io.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:bY()}),u.spectateur=!0,Pt=document.createElement("canvas"),Pt.className="zspectateur",Pt.setAttribute("aria-hidden","true"),document.body.appendChild(Pt),vi=Pt.getContext("2d"),qb=K.ecouter(vY),document.addEventListener("pointerdown",Tp,{capture:!0,passive:!0}),document.addEventListener("pointermove",Tp,{capture:!0,passive:!0}),document.addEventListener("keydown",ZP,{capture:!0}),e7.start()}function LY(e,t,n){if(!cn)return;if(!(n>0)){Iu();return}const[o,r]=YP();uY(cn,[e+o,t+r],n/1e3*60)}function Iu(){e7.stop(),qb?.(),qb=null,document.removeEventListener("pointerdown",Tp,{capture:!0}),document.removeEventListener("pointermove",Tp,{capture:!0}),document.removeEventListener("keydown",ZP,{capture:!0}),Pt?.remove(),Pt=null,vi=null,cn=null,u.spectateur=!1}const mn=hF;function VA(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const Fg=e=>Math.abs(e)<.001?0:e;function $g(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=Fg(t.bx*mn.amorti),t.by=Fg(t.by*mn.amorti),t.bs=Fg(t.bs*mn.amorti))}function EY(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=mn.amorti,n.by*=mn.amorti,n.bs*=mn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function SY(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let l=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return l+=d*g*mn.biais*Math.abs(m)*i,f+=h*g*mn.biais*Math.abs(m)*i,[l,f]}function PY(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<mn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+mn.epaisseur+o.s*.5;if(a>=c+mn.portee)continue;const l=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-l*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*l+h*f<0){const[p,m]=SY(d,h,l,f,a,c),g=VA(o);g.bx+=p*mn.prise,g.by+=m*mn.prise,g.bs+=J((p*-f+m*l)*mn.prise*mn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(mn.sortieMax,c-a);if(r!==null){const m=VA(o);m.ox+=l*p/r,m.oy+=f*p/r}o.x+=l*p,o.y+=f*p}}}const Vf=e=>{const t=J(e,0,1);return t*t*(3-2*t)},Ub=e=>1-(1-J(e,0,1))**3;function TY(e,t){const n=J(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const t7=2.5*wn.depassement;function DY(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(wn.etalement*J(o,0,1))}function RY(e){const t=wn.elan*wn.trajet/(3+t7),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function BY(e,t,n){const o=e.arc;if(!o)return;const r=J(t/wn.trajet,0,1),s=TY(r,t7),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Ub(r);const l=o.r0+(e.spin??.08)*wn.trajet*.6*Ub(r),f=Math.round(l/(Math.PI/2))*(Math.PI/2);e.rot=l+(f-l)*Vf((r-.6)/.4)}function n7(e){return 1-Vf(e/wn.trajet)}function Nb(e){const t=(e+3)/wn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:wn.tache*Ub(t),pigment:wn.pigment*.32*(1-Vf(t*.9-.1)),eclat:1-Vf(t*1.5)}}const o7=e=>e+wn.diffusion;function FY(e,t){const n=wn.diffusion*.35;return Vf((e-(t-n))/n)}function $Y(e){const t=e/wn.bondPas;return t<=0||t>=1?1:1+wn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let _n=[],va=null,H0=null;function IY(){const e=new URLSearchParams(location.search).get("defi");return Ql.find(t=>t===e)??null}function qle(e){H0=e}function r7(){_n=[],va=null,H0=IY()}function _Y(){Zi("sac"),_n=nn(Ql);const e=_n[_n.length-1];if(_n.length>1&&e===va){const t=qe()*(_n.length-1)|0;_n[_n.length-1]=_n[t],_n[t]=e}}function qY(){return _n.length||_Y(),H0?(va=H0,H0=null,_n=_n.filter(e=>e!==va),va):(va=_n.pop(),va)}const Qb={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let vo=null,Qn=null,Zn=null,Xn=null,tr=null,dn=null;const s7=1.2,i7=1.4;let Dp=2.4,jb=0,a7=0,Gb=!1,c7={x:0,y:0};function OY(){Qn=null}function UY(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function u1(e,t){return`${CC} ${e}px ${t}`}function zb(e){try{e.letterSpacing=kC}catch{}}function NY(e,t,n,o){try{const r=UY(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,rF));zb(i),i.font=u1(a,r);let c=i.measureText(e).width||1;const l=Math.max(60,t*sF);c>l&&(a=Math.max(17,Math.floor(a*l/c)),i.font=u1(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;zb(i),i.font=u1(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let x=1;x<d;x+=y)for(let A=1;A<f;A+=y)h[(x*f+A)*4+3]>120&&b.push([A-f/2,x-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function l7(){return F1[Math.random()*F1.length|0]}function QY(){if(u.injecting)return;const{relic:e}=u;e&&(u.injecting=!0,u.injPhase="blink",u.injT=0,u.invulnTimer=0,e.s0=e.s,e.rot=0,c7={x:e.x,y:e.y},u.shards=[])}function jY(){const{height:e}=u;u.shards=[];const t=[];for(const o of u.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of vd(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,l=s+Math.random()*i;u.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*l,vy:Math.sin(c)*l,spin:(Math.random()-.5)*.26,col:l7()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let l=0;l<c;l++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}u.obs=[],u.floats=[]}function GY(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,l=a?Math.hypot(a.vx,a.vy):0,f=a&&l>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,l)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:J(m,c,n-c),y:J(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??l7()})}}function zY(){if(!vo)return;const e=J(u.shards.length,170,460),t=NY(u.injName,vo.w,vo.h,e);if(!t||!t.points.length){u.shards=[];return}Dp=Math.max(1.6,t.step*.68),Qn={cx:vo.cx,cy:vo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:u.injName};const n=window.devicePixelRatio||1;try{Zn=document.createElement("canvas"),Zn.width=Math.round(t.pw*s7*n),Zn.height=Math.round(t.ph*i7*n),Xn=Zn.getContext("2d"),tr=document.createElement("canvas"),tr.width=Zn.width,tr.height=Zn.height,dn=tr.getContext("2d")}catch{Zn=null,Xn=null,tr=null,dn=null}GY(u.shards,t.points.length,u.width,u.height,c7);const o=u.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=vo.cx+m[0],p.ty=vo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=DY(m[0],c,Math.random()),p.pose=p.depart+wn.trajet,p.a=1}const l=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){l.push(d);continue}const h=Math.atan2(d.y-vo.cy,d.x-vo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}jb=l.reduce((f,d)=>Math.max(f,d.pose??0),0),Gb=p7(),a7=o7(jb)+(Gb?0:wn.bondPas)}const Ig=new Map;function JA(e,t){const n=`${e}${t?"+":""}`;if(Ig.has(n))return Ig.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,l=r.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,c(1)),t&&l.addColorStop(.55,c(.85)),l.addColorStop(1,c(0)),r.fillStyle=l,r.fillRect(0,0,64,64)}catch{o=null}return Ig.set(n,o),o}function u7(e,t,n,o){zb(e),e.font=u1(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function VY(e){if(Qn){if(u.injPhase==="mot"){JY(e,Qn);return}u.injPhase==="tirage"&&(e.save(),u7(e,Qn,Qn.cx,Qn.cy),e.restore())}}function JY(e,t){const n=u.injT;for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Nb(n-h.pose);if(p.pigment<=.005)continue;const m=JA(h.cf??H,!1);if(!m)continue;const g=Dp*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=JA("#000000",!0);if(!dn||!tr||!Xn||!Zn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*s7,i=t.ph*i7,a=t.cx-s/2,c=t.cy-i/2,l=o7(jb);Xn.setTransform(1,0,0,1,0,0),Xn.clearRect(0,0,Zn.width,Zn.height),Xn.setTransform(r,0,0,r,0,0);for(const h of u.shards){if(!h.keep||h.pose===void 0)continue;const p=Dp*Nb(n-h.pose).rayon;p<=0||Xn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=FY(n,l);f>0&&(Xn.globalAlpha=f,Xn.fillStyle="#000",Xn.fillRect(0,0,s,i),Xn.globalAlpha=1),dn.setTransform(1,0,0,1,0,0),dn.globalCompositeOperation="source-over",dn.clearRect(0,0,tr.width,tr.height),dn.setTransform(r,0,0,r,0,0);const d=Gb?1:$Y(n-l);dn.translate(s/2,i/2),dn.scale(d,d),u7(dn,t,0,0),dn.globalCompositeOperation="destination-in",dn.setTransform(1,0,0,1,0,0),dn.drawImage(Zn,0,0),dn.globalCompositeOperation="source-over",e.drawImage(tr,a,c,s,i)}function f7(){D("tiScoreSlot")?.classList.remove("on"),_P(),u.tapArm=!1}function WY(){D("tawInject")?.classList.add("on")}function HY(){const e=D("tawInject");e&&(e.classList.remove("on"),u.tapArm=!1)}function YY(){f7();const{width:e,height:t}=u;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const l=a.getBoundingClientRect(),f=c.getBoundingClientRect();l.width>40&&(n=l.width,o=l.height,r=l.left+l.width/2-f.left,s=l.top+l.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}vo={cx:r,cy:s,w:n,h:o}}let Na=0,Il=0,Jf=!1;const XY=B1.attente;function d7(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function KY(e,t,n){return Math.floor(d7(e,t)*wf(n))}function h7(){Na&&clearTimeout(Na),Il&&clearTimeout(Il),Na=0,Il=0}function p7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function m7(){Na&&clearTimeout(Na),Na=0,!(Jf||!u.injecting)&&(Jf=!0,D("tiScoreSlot")?.classList.add("on"),Cc.onStake(Math.floor(u.souffle),Math.max(1,u.mult),wf(PH())))}function ZY(e){Jf&&mt.setMult(wf(e))}function eX(){u.injPhase="tirage",u.rouletteDone=!0,u.chosenKey&&(EH(ZY),h7(),Jf=!1,u.tapArm=!0,Na=setTimeout(m7,XY))}function WA(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function tX(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=J((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function HA(e){const t=CY();t&&PY(u.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?n7(e-(n.depart??0)):null);for(const n of u.shards)n.px=n.x,n.py=n.y}function nX(){const{width:e,height:t}=u;if(u.injPhase==="blink"){u.injT++;const{relic:n}=u;if(n){const o=Math.min(1,u.injT/nF);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(u.relic=null)}u.injT>=tF&&(u.relic=null,jY(),kY(u.birdX,u.birdY),u.injPhase="burst",u.injT=0)}else if(u.injPhase==="burst"){u.injT++;for(const n of u.shards)WA(n,.994,e,t),$g(n);if(HA(null),u.injT>=oF){YY();const n=qY();u.chosenKey=n,u.injName=Qb[n].toUpperCase(),zY(),f7(),WY(),u.injPhase="mot",u.injT=0}}else if(u.injPhase==="mot"){u.injT++;const n=u.injT;for(const o of u.shards){if(!o.keep){tX(o,n),$g(o);continue}const r=o.depart??0;if(n<r){WA(o,.95,e,t),$g(o);continue}o.arc||RY(o),BY(o,n-r,Dp),EY(o,n7(n-r)),o.a=Nb(n-(o.pose??0)).eclat}HA(n),n>=a7&&(u.shards=[],Zn=null,Xn=null,tr=null,dn=null,vo=null,eX())}for(const n of u.pulses)n.life++;return u.pulses=u.pulses.filter(n=>n.life<wC),u.injPhase!=="tirage"}function oX(){if(!u.tapArm||!u.injecting||u.injPhase!=="tirage"||!u.chosenKey)return!1;u.tapArm=!1;const e=SH();m7(),u.mise=KY(u.souffle,u.mult,e);const t=mt.valider(u.mise),n=u.chosenKey,o=()=>{if(Il=0,!(!u.injecting||u.chosenKey!==n)){if(u.phase==="paused"){Il=setTimeout(o,400);return}Cc.onLaunch(n,e)}},r=p7()?0:ut.lancer+(t?EP:0);return r>0?Il=setTimeout(o,r):o(),!0}function g7(){h7(),_P(),Jf=!1,u.injecting=!1,u.injPhase="none",u.rouletteDone=!1,u.chosenKey=null,u.shards=[],u.pulses=[],u.injT=0,u.injName="",u.tapArm=!1,vo=null,Qn=null,Zn=null,Xn=null,tr=null,dn=null}function rX(){const e=D("tawCanvas");if(!Qn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Qn.txt,fs:Qn.fs,fam:Qn.fam,weight:CC,track:kC,x:t.left+Qn.cx,y:t.top+Qn.cy}}catch{return null}}const Ke={active:!1,dx:0,dy:0,cote:0},Wf=Math.PI/180;function y7(e,t){const n=e*Wf,o=t*Wf;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function b7(e,t){const n=t*Wf,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function x7(e){return{pitch:Math.atan2(e.y,e.z)/Wf,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Wf}}function Vb(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Jb(e){const t=(Math.abs(e)-Ca.mort)/Ca.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),Ca.courbe)}function sX(e,t){let n=Jb(Vb(e.roll,t.roll)),o=Jb(Vb(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function v7(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function M7(){return(Math.round(v7())%360+360)%360}const iu=new Map;let YA=null,Ma=[],XA=0;function w7(){iu.clear(),Ma=[],Ke.dx=0,Ke.dy=0,Ke.cote=0}function iX(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function f1(e){D("taw")?.classList.toggle("prise",e)}function aX(e,t,n=performance.now()){if(e===null||t===null)return;const o=M7(),r=x7(b7(y7(e,t),o));o!==YA&&(YA=o,Ma=[],Ke.dx=0,Ke.dy=0,Ke.cote=0,f1(!1));let s=iu.get(o);if(!s){if(Ma.length||(XA=n,f1(!0)),Ma.push(r),n-XA<Ca.prise){KA();return}s=iX(Ma),iu.set(o,s),Ma=[],f1(!1)}const i=sX(r,s);Ke.dx+=(i.dx-Ke.dx)*Ca.lissage,Ke.dy+=(i.dy-Ke.dy)*Ca.lissage,Ke.cote+=(Jb(Vb(r.roll,s.roll))-Ke.cote)*Ca.lissage,Math.abs(Ke.dx)<.02&&(Ke.dx=0),Math.abs(Ke.dy)<.02&&(Ke.dy=0),Math.abs(Ke.cote)<.02&&(Ke.cote=0),KA()}function KA(){Ke.active||(Ke.active=!0,D("taw")?.classList.add("tilt"))}let ZA=!1,e6=!1,ca=null;const Rp=new Set;function t6(){e6||(e6=!0,window.addEventListener("deviceorientation",cX))}function cX(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(Rp.size){const n=x7(b7(y7(e.beta,e.gamma),v7()));for(const o of Rp)o(n,t)}aX(e.beta,e.gamma,t)}function Bp(){if(ca)return ca;if(typeof matchMedia!="function"||!matchMedia(xd).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(t6(),ca=Promise.resolve(!0),ca):(ca=t.call(e).then(n=>(n==="granted"&&t6(),n==="granted")).catch(()=>(ca=null,!1)),ca)}function A7(e){return Rp.add(e),()=>Rp.delete(e)}function lX(e){iu.clear(),iu.set(M7(),{...e}),Ma=[],f1(!1)}function C7(){return iu.size>0}function uX(){if(ZA||(ZA=!0,!matchMedia(xd).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){Bp();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||Bp().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const On={u:!1,d:!1,l:!1,r:!1},Un={active:!1,dx:0,dy:0};function fX(){let e=0,t=0,n=0;const o=On.l||On.r||On.u||On.d;return Un.active?(e=Un.dx,t=Un.dy,n=e):o||!Ke.active?(On.l&&(e-=1),On.r&&(e+=1),On.u&&(t-=1),On.d&&(t+=1),n=e):(e=Ke.dx,t=Ke.dy,n=Ke.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function v2(){On.u=!1,On.d=!1,On.l=!1,On.r=!1,Un.active=!1,Un.dx=0,Un.dy=0}function n6(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let o6=!1;function dX(e){o6||(o6=!0,kr(t=>{if(u.phase==="suspended"||u.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return u.phase==="play"||u.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||u.injecting)return t.preventDefault(),!0;if(!u.live||u.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return H9(),t.preventDefault(),!0;const n=n6(t);return n?(On[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=n6(t);n&&(On[n]=!1)}),lv(v2),uX(),pX(),hX(e),mX(e))}function hX(e){const t=D("tiJouer");if(!t)return;const n=o=>{u.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function pX(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(l,f){const d=Math.hypot(l,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${l*h}px),calc(-50% + ${f*h}px))`,d<o?(Un.dx=0,Un.dy=0):(Un.dx=l/d,Un.dy=f/d)}e.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=l.pointerId;try{e.setPointerCapture(r)}catch{}Un.active=!0,a(l.clientX-s,l.clientY-i)}),e.addEventListener("pointermove",l=>{l.pointerId===r&&(l.preventDefault(),a(l.clientX-s,l.clientY-i))});const c=l=>{l.pointerId===r&&(r=null,Un.active=!1,Un.dx=0,Un.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function mX(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():H9()})}function Nc(){return u.invulnTimer>0||u.apercu||u.bouOn?!1:wk()?(u.invulnTimer=90,u.stunTimer=90,!1):(u.lives--,u.lives>0&&(GW(),u.coups++),u.invulnTimer=90,u.stunTimer=90,u.rebuildT=0,u.mult>1&&(u.mult=1,Ld(!1),u.floats.push({x:u.birdX,y:u.birdY-42,t:"✦ ×1",life:60,col:dv})),u.lives<=0?(Cc.onDeath(),!0):!1)}function gX(){const e=Math.floor(u.souffle);u.souffle=0,d0(0),e>0&&u.floats.push({x:u.birdX,y:u.birdY-24,t:`◇ −${e}`,life:60,col:dv}),u.mult>1&&(u.mult=1,Ld(!1)),u.lives=0,u.invulnTimer=0,u.stunTimer=0,Cc.onDeath()}function yX(){u.cycleStep=u.gatesPassed%6,u.cycleNum=Math.floor(u.gatesPassed/6),u.inRushPhase=u.cycleStep<3,u.targetSpeed=2.4*k$(gf())*ek(u.width)*kq(),u.targetGap=J(130-Math.min(45,u.progress*.025),65,170),u.intervalMul=u.inRushPhase?.65:Math.max(1,1.4-u.cycleNum*.06)}function bX(e){if(e.phase==="forward"){e.x-=u.currentSpeed*u.slowMul*Vl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*u.slowMul,e.phase==="returning"&&e.x>=u.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function xX(e){const{height:t}=u,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-u.currentSpeed*Vl(e.x))*u.slowMul,a=(e.y??0)+r*u.slowMul,c=!1;a<bn+s?(a=2*(bn+s)-a,r<0&&(r=-r)):a>t-bn-s&&(a=2*(t-bn-s)-a,r>0&&(r=-r));for(const l of u.obs){if(l===e||l.dead||l.t==="heart"||Ps(l)||Hr(l)||l.vx0||l.vy0||l.t==="couloir")continue;const f=[];if(l.t==="gate"){const d=l.cy??0,h=l.half??0,p=l.gap??0,m=l.w??ge;f.push([l.x,d-h,l.x+m,d-p/2]),f.push([l.x,d+p/2,l.x+m,d+h])}else if(l.t==="bomb")f.push([l.x-7,(l.y??0)-7,l.x+7,(l.y??0)+7]);else if(l.t==="bombsq")f.push([l.x-8,(l.y??0)-8,l.x+8,(l.y??0)+8]);else{const d=l.w?l.w/2:l.s?l.s/2:8,h=l.h?l.h/2:l.s?l.s/2:8;f.push([l.x-d,(l.y??0)-h,l.x+d,(l.y??0)+h])}for(const d of f){const h=J(i,d[0],d[2]),p=J(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,C=a-d[1],L=d[3]-a,k=Math.min(A,w,C,L);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===C?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const x=o*b+r*M;x<0&&(o-=2*x*b,r-=2*x*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&Ok(e)}const ti={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function vX(e,t,n){const o=(Math.random()-.5)*4;u.smoke.push({x:u.birdX+e*ti.ecart+0,y:u.birdY+t*ti.ecart+o,vx:e*ti.elan,vy:t*ti.elan,life:ti.vie,maxLife:ti.vie,r0:2,a:.26,glycine:n})}function r6(){if(u.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=fX();FU(e,t,n);const r=!u.apercu&&!u.dlLock&&(!ka()||Z1())&&(!u.injecting||u.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const x=e/n,A=t/n,w=Li*(u.injecting?.45:1)*Math.min(1,n),C=x<0?A$(u.currentSpeed*u.slowMul):1,L=u.birdX,k=u.birdY;u.birdX=J(u.birdX+x*w*C,Be,u.width-Be),u.birdY=J(u.birdY+A*w,bn+Be,u.height-bn-Be),s=(u.birdX-L)/(Li*C),i=(u.birdY-k)/Li}n>.001?(u.lookX=e/n,u.lookY=t/n):(u.lookX*=.85,u.lookY*=.85,Math.abs(u.lookX)<.05&&(u.lookX=0),Math.abs(u.lookY)<.05&&(u.lookY=0));const a=D$(u.agite,u.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));u.agite=a.agite,u.penche=a.penche,u.smokeTimer++;const c=B$();r&&u.smokeTimer%ti.tous===0&&s<-.35&&vX(1,0,c),kJ(),wJ();for(const x of u.smoke)x.vx===void 0?x.x-=Fe.derive:(x.x+=x.vx-(x.derive??ti.derive),x.y+=x.vy??0,x.vx*=.9,x.vy=(x.vy??0)*.9),x.life--;u.smoke=u.smoke.filter(x=>x.life>0),vJ(r,i,c),aW(),u.slowActive&&(u.slowTimer--,u.slowGauge=Math.max(0,u.slowTimer/pv),u.slowTimer<=0&&(u.slowActive=!1)),u.invulnTimer>0&&u.invulnTimer--,u.stunTimer>0&&u.stunTimer--,u.rebuildT>0&&u.rebuildT--,!u.injecting&&!u.slowActive&&!u.dlLock&&!Gl("bleue")&&u.slowGauge<1&&(u.slowGauge=Math.min(1,u.slowGauge+1/fF)),!u.injecting&&!u.dlLock&&!Gl("rouge")&&!u.bouOn&&u.wipeGauge<1&&(u.wipeGauge=Math.min(1,u.wipeGauge+1/dF)),u.wipeFlash>0&&u.wipeFlash--;const l=u.injPhase==="blink"?$0.relique:u.slowActive?$0.ralenti:1;if(u.frein=S$(u.frein,l),u.slowMul=u.frein*u.bouVit,yX(),u.currentSpeed+=(u.targetSpeed-u.currentSpeed)*.05,u.currentGap+=(u.targetGap-u.currentGap)*.05,!u.injecting){if(Bq(),Fq(gX))return!1;FJ(),cz(),Mz(o)}Nm(),DL();let f=u.tnPhase==="warn"?0:1;if(u.tnPhase==="active"&&u.tn){const x=J((u.tn.x-u.width*.55)/(u.width*.3),0,1);f=1+(jB-1)*x*u.tn.fade}const d=f*u.bouVit*M$(u.width,u.height)*(u.apercu?KB:1);u.spawnTimer-=d,u.couloirCD>0&&(u.couloirCD-=d),u.porteCD>0&&(u.porteCD-=d),u.serieCD>0&&(u.serieCD-=d),_q();const h=u.progress+w$(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*u.intervalMul))*XB),g=!u.injecting&&!Av(u),y=g||!u.injecting&&(u.gcOuverture>=0||u.gcPhase==="montee"&&!Uw());g&&!G1(u)&&CL.relics&&(u.relicTimer--,u.relicTimer<=0&&!u.relic&&u.souffle>=eF&&(TJ(),u.relicTimer=MC)),y&&u.mult<ly&&(u.braiseTimer--,u.braiseTimer<=0&&!u.braise&&(DJ(),u.braiseTimer=WB)),u.spawnTimer<=0&&(!u.injecting&&i_()?u.spawnTimer=4:(!u.injecting&&u.dlPhase==="none"&&!IJ()&&(!ka()||Cq())&&!Uw()&&(u.svPhase==="salve"?QJ():l_()),u.spawnTimer=u.svPhase==="salve"?_J(m):m));for(const x of u.obs)if(x.pvx=x.x,x.pvy=x.t==="couloir"||x.t==="gate"?x.cy??0:x.y??0,x.ar&&!x.tnFree)bX(x);else if(x.bouncy)xX(x);else if(x.libre){const A=(x.plaqT??0)>0?u.tnScroll:Vl(x.x);x.x+=((x.vx0??0)-u.currentSpeed*A)*u.slowMul,x.y=(x.y??0)+(x.vy0??0)*u.slowMul,x.vx0=(x.vx0??0)*.988,x.vy0=(x.vy0??0)*.988,x.tnR=(x.tnR??0)+(x.om??0)*u.slowMul,x.om=(x.om??0)*.995,x.t==="dislo"&&(x.rotA=(x.rotA??0)+(x.omA??0)*u.slowMul,x.rotB=(x.rotB??0)+(x.omB??0)*u.slowMul)}else{let A=-u.currentSpeed*(x.t==="couloir"?u.tnScroll:Vl(x.x)),w=0;x.vx0&&(A+=x.vx0,x.vx0*=.93,Math.abs(x.vx0)<.05&&(x.vx0=0)),x.vy0&&(w=x.vy0,x.vy0*=.93,Math.abs(x.vy0)<.05&&(x.vy0=0)),x.x+=A*u.slowMul,x.y=(x.y??0)+w*u.slowMul}if(KI(),Iq(),$q(),KJ(),Aq()&&cG(),u.obs=u.obs.filter(x=>x.dead?!1:x.ar&&!x.tnFree?x.phase!=="done":x.x>-80&&x.x<u.width+80),!u.injecting&&(!ka()||Z1())){for(const x of u.obs)if(!(x.dead||x.inerte||Ps(x)||Hr(x))){if(x.t==="gate"){if(Pr(x,()=>YM(x))&&Nc())return!1;const A=x.cy??0,w=x.gap??0,C=x.w??ge;if((x.flash??0)>0&&(x.flash=(x.flash??0)-1),!x.scored&&x.x+C/2<=u.birdX)if(x.scored=!0,u.gatesPassed++,!u.apercu&&u.birdY>A-w/2&&u.birdY<A+w/2){const L=w<=80?40:w<=120?15:5;u.progress+=L,u.souffle+=L,x.flash=16,u.floats.push({x:x.x+C/2,y:A,t:`+${L}`,life:42,col:Ha}),x.series&&(x.series.ok>=0&&x.series.ok++,x.sLast&&x.series.ok===x.series.total&&(u.progress+=50,u.souffle+=50,u.floats.push({x:x.x+C/2,y:A-22,t:"+50",life:60,col:Ha}),DW()))}else x.series&&(x.series.ok=-1)}else if(x.t==="batt"){if(Pr(x,()=>SJ(x))&&Nc())return!1}else if(x.t==="couloir"){if(Pr(x,()=>XM(x))&&Nc())return!1;!x.passe&&x.x+(x.w??ge)<=u.birdX&&(x.passe=!0,u.couloirsPassed++)}else if(x.t==="bomb"){if(x.life=(x.life??0)+1,Pr(x,()=>AA(x,7))&&Nc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[4,3,4];by(x).map((C,L)=>[(A[L]??4)*Math.cos(C),(A[L]??4)*Math.sin(C)]).forEach((C,L)=>{x.nested&&L===1?u.obs.push({t:"bomb",x:x.x,y:x.y??0,life:0,fuse:m4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,...J1("bomb")}):u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0})})}}else if(x.t==="bombsq"){if(x.life=(x.life??0)+1,Pr(x,()=>PJ(x,8))&&Nc())return!1;if(x.life>=(x.fuse??0)){x.dead=!0;const A=[8.5,6,8.5];by(x).map((C,L)=>[(A[L]??8.5)*Math.cos(C),(A[L]??8.5)*Math.sin(C)]).forEach((C,L)=>{if(x.nested&&L===1){u.obs.push({t:"bombsq",x:x.x,y:x.y??0,life:0,fuse:m4(x.x,C[0]),nested:!1,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97,...J1("bombsq")});return}u.obs.push({t:"dot",x:x.x,y:x.y??0,s:12,vx0:C[0],vy0:C[1],bouncy:!0,amort:.97})})}}else if(x.t==="heart"){if(x.rare&&(x.battu=(x.battu??0)+1),Pr(x,()=>AA(x,(x.s??0)*.5))){x.dead=!0;const A=u.lives<(x.rare?kv:Eo);A&&u.lives++,u.apercu||(u.cueillette={x:x.x,y:x.y??0,s:x.s??0,age:0,...x.rare?{rare:!0}:{}},A&&Yq())}}else if(RJ(x))BJ(x);else if(Pr(x,()=>V9(x))&&Nc())return!1}}for(const x of u.floats)x.y-=.6,x.life--;u.floats=u.floats.filter(x=>x.life>0),VW(),OI(),u.cueillette&&++u.cueillette.age>=QW&&(u.cueillette=null),!u.injecting&&!u.dlLock&&!ka()&&(u.progress+=.5*u.bouVit,u.avale.aspire||(u.souffle+=.5*u.bouVit),u.flightFrames++),!u.injecting&&u.gcPhase!=="choix"&&u.dureePas++;const{braise:b}=u;if(b&&!u.injecting){const x=u.currentSpeed*u.slowMul*u.tnScroll;if(b.x-=x,b.bob+=.11,b.rot+=.03,b.x<-30)u.braise=null;else if($M()&&BG(b,x)||b.noir)FG(b)&&(u.braise=null);else if(Ey(b))b.trem=(b.trem??0)+1,b.rot+=Nr.vrille*b.trem/Math.max(1,Nr.tremble),b.trem>=Nr.tremble&&ML();else{const A=u.birdX-b.x,w=u.birdY-b.y,C=Bt+b.s*.7;A*A+w*w<C*C&&(u.braise=null,u.mult=Math.min(ly,u.mult+1),Ld(!0),u.floats.push({x:u.birdX,y:u.birdY-26,t:`✦ ×${u.mult}`,life:66,col:Oi}))}}else b&&u.injecting&&(u.braise=null);const{relic:M}=u;if(M&&!u.injecting)if(M.x-=u.currentSpeed*u.slowMul*u.tnScroll,M.bob+=.09,M.x<-30)u.relic=null;else if(Ey(M))M.trem=(M.trem??0)+1,M.trem>=Zr.tremble&&wL();else{const x=u.birdX-M.x,A=u.birdY-M.y,w=Bt+M.s*.7;x*x+A*A<w*w&&u.dlPhase==="none"&&!Us()&&!G1(u)&&Cc.onRelicCaptured()}return d_(),oO(),RG(),BW(),dW(),wW(Z()),LW(Z()),xO(),eU(),nX()}let s6=null,wa=null,i6=!1;function a6(e,t){t!==i6&&(i6=t,e?.classList.toggle("plie",t))}function MX(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==s6&&(s6=e,wa=e.getContext("2d")),!wa)return null;const c=getComputedStyle(t),l=parseFloat(c.borderLeftWidth)||1.5;return wa.setTransform(s,0,0,s,0,0),wa.clearRect(0,0,o.width,o.height),wa.translate(l,l),{trait:l,rayon:parseFloat(c.borderTopLeftRadius)||0}}function ni(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function c3(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function c6(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,l]=e[o];return[i+(c-i)*s,a+(l-a)*s]}function Wb(e,t,n,o){if(o<=n||e.length<2)return[];const r=[c6(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(c6(e,t,o)),r}function Dr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const l=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=l;d++){const h=a+(c-a)*d/l;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function wX(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=c3(e);return Wb(e,r,0,r[r.length-1]*t)}function l6(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function u6(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:Dr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function AX(e,t,n,o,r,s,i){const a=Math.min(o+He,t.boite.x1+r),c=Dd(e),l=[];for(let C=s;C<a;C+=3)l.push(C);for(const C of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])C+r>s&&C+r<a&&l.push(C+r);l.push(a),l.sort((C,L)=>C-L);const f=e.xBouche+r,d=J(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const C of l){const L=C-r;if(C>=f||L>=e.xBouche){y=m.length,b=g.length,m.push(...u6(h,r,d),...l6(h,r,a).slice(1)),g.push(...u6(p,r,d),...l6(p,r,a).slice(1));break}C>f-d||(m.push([C,Pd(e,n,L)]),g.push([C,Td(e,n,L)]))}const M=e.xPente-c+r,x=C=>C>=Vm?C:0,A=x(J(M-s,0,i)),w=x(J(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function CX(e,t,n,o,r,s,i){const a=l=>zL(t,l[0]-r,l[1]),c=t.grille?void 0:l=>pU(t,l[0]-r,l[1]);return nU(kX(AX(e,t,n,o,r,s,i)),Vm,!0,void 0,a,c)}function kX(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],l=n[n.length-1];return[...Dr(i,[0,-1],[1,0],o),...s(t,e.nH),...Dr(a,[1,0],[0,1],r),...Dr(l,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...Dr(c,[-1,0],[0,-1],o),Dr(i,[0,-1],[1,0],o)[0]]}function LX(e,t,n){const o=-He,r=e+He,s=-He,i=t+He,a=Math.max(0,n-He),c=[[o,t/2],...Dr([o,s],[0,-1],[1,0],a),...Dr([r,s],[1,0],[0,1],a),[r,t/2]],l=c3(c),f=l[l.length-1];return c.push(...Dr([r,i],[0,1],[-1,0],a),...Dr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+He-a+Math.PI*a/2}}function EX(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=LX(t,n,o),c=c3(s),l=c[c.length-1],f=(1-r)*a,d=[Wb(s,c,f,i-f),Wb(s,c,i+f,l-f)];for(const h of d)ni(e,h)}function SX(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=u.dlPlan,o=u.dlLab;if(!u.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),a6(t,!1);return}e.style.display="block";const r=MX(e,t);if(!r||!wa)return;a6(t,!0);const s=wa,{width:i,height:a}=u;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=u.dlPhase,l=u.dlT,f=u.dlJeuT,d=Rd(),h=o.ploie,p=Math.max(0,r.rayon-He);if(c==="arrivee"){const m=Z(),g=Math.min(u.dlXG,n.xBouche+u.dlS);ni(s,CX(n,o,a,i,u.dlS,g,p));const y=m?1:Bd(n);for(const b of o.murs){const M=XL(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,ni(s,wX(b.base,m?1:M).map(([x,A])=>[x+u.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of ap(o,d,f))ni(s,m);for(const m of o.murs)ni(s,ic(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of u.dlDebris)ni(s,QL(g));const m=re.sortie;f6(s,i,a,r.rayon,(l-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...ap(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[ic(g.base,g.graine,d,f,h,10),g.graine])];if(l-re.effondre<PX)for(const[g,y]of m)ni(s,k7(g,y));u.lives>0&&l>=Br.recadre&&f6(s,i,a,r.rayon,(l-Br.recadre)/(Br.recadreFin-Br.recadre));return}}const PX=120;function f6(e,t,n,o,r){const s=vr(r/.45),i=vr((r-.4)/.45),a=Math.max(0,o-He);if(i<=0&&s>0){const c=(t/2+He-a)*s;for(const l of[-He,n+He])ni(e,[[t/2-c,l],[t/2+c,l]])}i>0&&EX(e,t,n,o,i)}function k7(e,t){const n=Math.max(0,u.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),l=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*l+i,r+h*l+p*c+a]})}function TX(e){const t=u.dlLab,n=u.dlPhase;if(!t||!u.dlLock)return;if(n==="teleporte"){BX(e,t);return}let[o,r]=sc(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=u.dlS;const m=u.dlPlan;s=Z()||!m?1:J(Bd(m)*1.5,0,1)}else n==="porte"?i=vr((u.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=k7([[o,r]],.5)[0]);if(s<=.01)return;const a=Ia(t),c=n==="jeu"||n==="porte"||n==="effondre",l=c?u.dlChrono:u.dlChronoMax,f=Math.ceil(l/60),d=c?l%60/60:0,h=f%2===0?H:Ye,p=h===H?Ye:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ye,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const DX=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function RX(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=nt,e.lineWidth=1;for(let c=0;c<3;c++){const l=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),l-.3*(f+1),l-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function BX(e,t){const n=u.dlT,o=re.sortie,r=Z(),s=HL(t,u.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*vr(n/30):.7;RX(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...FX(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ia(t)+6,y:u.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=J(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ia(t)+6,c=u.height/2,l=n-o.crache;if(l>=0&&l<26&&!r){const f=Ia(t);l<14&&(e.globalAlpha=.7*(1-l/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-l/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=nt;for(const d of DX){const h=f+2+d.v*(1-(1-J(l/18,0,1))**3);e.globalAlpha=.85*(1-l/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+l/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=nt,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(u.birdX-8-4*Math.abs(d),u.birdY+d*3.5),e.lineTo(u.birdX-16-8*(1-f),u.birdY+d*3.5),e.stroke()}e.restore()}function FX(e){const[t,n]=sc(e,e.sortie);return{x:t,y:n}}const $X=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function L7(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=nt;const i=a=>r[a];for(const[a,c,l]of $X){const f=i(0)*a+i(1)*c+i(2)*l,d=i(3)*a+i(4)*c+i(5)*l,h=i(6)*a+i(7)*c+i(8)*l;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Hb=Br,Yb=mi,$n=(e,t)=>e[t];function IX(e,t){return Ei.large*(1-t*(1-J((1-e)/.2,.35,1)))}const Ph=new Float32Array(Wo),Th=new Float32Array(Wo);function _X(e,t,n){const o=t.t;if(o>=Yb.retraitFin)return;const r=$n(t.qx,0),s=$n(t.qy,0),i=$n(t.qx,Wo-1),a=$n(t.qy,Wo-1),c=Math.hypot(i-r,a-s)||1,l=-(a-s)/c,f=(i-r)/c,d=o<Hb.accroche?1:At((o-Yb.lache)/8);for(let p=0;p<Wo;p++){const m=p/(Wo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Ph[p]=$n(t.qx,p)+l*g,Th[p]=$n(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Wo-1,p+1),b=$n(Ph,y)-$n(Ph,g),M=$n(Th,y)-$n(Th,g),x=Math.hypot(b,M)||1,A=m*IX(p/(Wo-1),d)/2;return[$n(Ph,p)-M/x*A,$n(Th,p)+b/x*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Wo;p++)e.lineTo(...h(p,1));for(let p=Wo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function qX(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function E7(e,t,n,o){if(t.t<Hb.accroche||t.t>=Yb.mue+Hb.efface)return;e.save(),e.globalAlpha*=1-LI(t.t);const r=$n(t.qx,0)-t.vuX,s=$n(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,l=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])qX(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,l,Ei.large,o);e.restore()}function OX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,_X(e,t,n),E7(e,t,!1,n),e.restore())}function UX(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,E7(e,t,!0,n),e.restore())}const NX="Esquive et retiens le chemin.";function S7(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:V(11,o,1,0),v:V(11,o,2,0),allume:V(11,o,3,0),depart:V(11,o,4,0),phase:V(11,o,5,0)*Math.PI*2,taille:V(11,o,6,0),angle:V(11,o,7,0)*Math.PI*2,elan:V(11,o,8,0)}))}function P7(){const e=ho,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse/e.vite}}function QX(e,t=!1){const n=ho,o=e*q,r=P7();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)*n.vite/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function _g(e,t,n,o,r,s,i=ho.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),l=1/(1+i*c);return{x:r+(e-r)*l,y:s+(t-s)*l,s:l}}function jX(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(d,h,p,m=!0)=>{const g=Math.round(Math.max(0,Math.min(1,p))*100)/100,y=g>0?h:m&&d.textContent||"",b=`${y}|${g}`;r.get(d)!==b&&(r.set(d,b),d.textContent!==y&&(d.textContent=y),d.style.opacity=String(g),d.style.visibility=g>0?"":"hidden")},i=document.createTextNode(""),a=document.createElement("span");a.className="te-roue";const c=document.createElement("span");c.className="te-neuf",a.append(c),o.append(i,a);let l="";const f=(d,h,p,m)=>{const g=Math.round(Math.max(0,Math.min(1,h))*100)/100,y=Math.round(Math.max(0,Math.min(1,m))*100)/100,b=g>0?d:o.textContent||"",M=`${b}|${g}|${p}|${y}`;if(l===M)return;l=M;const x=b.lastIndexOf(" "),[A,w]=x<0?[b,""]:[b.slice(0,x+1),b.slice(x+1)];i.data!==A&&(i.data=A),c.textContent!==w&&(c.textContent=w),a.dataset.avant!==p&&(a.dataset.avant=p),a.style.setProperty("--roule",String(y)),o.style.opacity=String(g),o.style.visibility=g>0?"":"hidden"};return{annonce(d){s(n,NX,d??0,d!==null)},etiquette(d,h,p){f(d,h,p?.avant??"",p?.roule??1)},mesurerAnnonce(d){return dp(n,d)},mesurerEtiquette(d){return dp(o,d)},retirer(){t.remove()}}}function T7(e,t,n,o,r=0){if(!r){e.textAlign="center",e.fillText(t,n,o);return}const s=a=>e.measureText(a).width,i=n-uM(t,s,r)/2;e.textAlign="left";for(const a of EE(t,s,r))a.signe.trim()&&e.fillText(a.signe,i+a.x0,o)}function GX(e,t,n,o,r=0){const s=document.createElement("canvas"),i=s.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.font=t;const a=Math.ceil(uM(e,f=>i.measureText(f).width,r));s.width=a+4,s.height=Math.ceil(n*1.4+4),i.font=t,i.textBaseline="middle",i.fillStyle="#000",T7(i,e,s.width/2,s.height/2,r);const c=i.getImageData(0,0,s.width,s.height).data,l=[];for(let f=o/2;f<s.height;f+=o)for(let d=o/2;d<s.width;d+=o)c[(Math.floor(f)*s.width+Math.floor(d))*4+3]>60&&l.push([d-s.width/2,f-s.height/2]);return l}const Dh=new Map;function l3(e){const t=`${e.police}|${e.texte}|${e.espace??0}`;let n=Dh.get(t);return n||(n=S7(GX(e.texte,e.police,e.corps,Math.max(2,e.corps*ho.pas),e.espace)),Dh.size>8&&Dh.clear(),Dh.set(t,n)),n}function D7(e,t){if(typeof e.measureText!="function")return[];e.save(),e.font=t.police;const n=XN(t.texte,t.x,o=>e.measureText(o).width,t.espace);return e.restore(),n.every(o=>o.x1>=o.x0)&&n.some(o=>o.x1>o.x0)?n:[]}const Rh=new Map;function zX(e,t){const n=`${t.police}|${t.texte}|${t.x}|${t.espace??0}`;let o=Rh.get(n);return o||(o=SE(D7(e,t)),Rh.size>8&&Rh.clear(),Rh.set(n,o)),o}function VX(e,t,n,o){const r=e.globalAlpha;e.save(),e.font=t.police,e.textBaseline="middle",e.fillStyle=t.couleur??`rgb(${Re.etoiles[0]})`,n.forEach((s,i)=>{const a=TE(Zm(i),o);a<=.01||(e.save(),e.beginPath(),e.rect(Math.max(s.x0,t.x-1e4),t.y-2*t.corps,Math.min(s.x1,t.x+1e4)-Math.max(s.x0,t.x-1e4),4*t.corps),e.clip(),e.globalAlpha=r*a,T7(e,t.texte,t.x,t.y,t.espace),e.restore())}),e.restore(),e.globalAlpha=r}const d6=(e,t)=>(e%t+t)%t,Qc=8;function R7(e,t,n,o,r={dx:0,dy:0},s=!1,i=0){if(n<0)return;const a=ho,c=l3(t);if(!c.length)return;const l=zX(e,t);l.length&&VX(e,t,l,n);const f=Array.from({length:Qc},()=>new Path2D),d=Array.from({length:Qc},()=>new Path2D);for(const p of c){const m=t.x+p.tx,g=l.length?PE(l,m):0,y=eQ(g,n,!1,s),{part:b,eclat:M}=y,x=y.alpha*(i>0?oQ(b,i):1);if(x<=.01)continue;const A=t.y+p.ty,w=o.x+p.u*o.w,C=o.y+p.v*o.h,L=tQ(p,b),k=m+(w-m)*b+Math.sin(b*Math.PI)*(p.v-.5)*a.courbe+L.dx,P=A+(C-A)*b+L.dy,S=b>0&&!i?o.x+d6(k+r.dx*b-o.x,o.w):k,T=b>0&&!i?o.y+d6(P+r.dy*b-o.y,o.h):P,I=.85+.15*Math.sin(n*5+p.phase),B=a.etoile.r*(.6+.8*p.taille)*b+a.eclat.r*M,_=(a.etoile.force*b+I*M)*x,F=Math.min(Qc-1,Math.floor(_*Qc));if(!(F<=0)&&(d[F].moveTo(S+B,T),d[F].arc(S,T,B,0,Math.PI*2),M>.05)){const R=a.eclat.halo*M;f[F].moveTo(S+R,T),f[F].arc(S,T,R,0,Math.PI*2)}}const h=Re.etoiles[0];for(let p=1;p<Qc;p++){const m=(p+.5)/Qc;e.fillStyle=`rgba(${h},${(m*a.eclat.force).toFixed(3)})`,e.fill(f[p]),e.fillStyle=`rgba(${h},${m.toFixed(3)})`,e.fill(d[p])}}let y0=null,b0=null;function JX(e,t,n){const o=Lf(e,t);return{x:(Z()?0:-n*q*$.derive)+o.x,y:o.y}}function WX(e,t,n,o,r){if(Z())return;const s=P7(),i=t.age*q,a=Math.round(s.lu/q),c=JX(t,n,t.age);(t.age<a||b0?.tube!==t)&&(b0={tube:t,...c}),!(i<s.lu)&&(y0?.tube!==t&&(y0={tube:t,texte:r()}),y0.texte&&R7(e,y0.texte,(i-s.lu)*ho.vite,o,{dx:c.x-b0.x,dy:c.y-b0.y}))}let d1=null;function HX(e,t,n,o,r){if(Z()||t<0)return;if(d1?.cle!==n){const a=r(),c=a?l3(a).map(l=>a.x+l.tx):[];d1={cle:n,texte:a,nuage:a&&c.length?nQ(a,Math.min(...c),Math.max(...c),q1.etiquette.nuage):null}}const{texte:s,nuage:i}=d1;s&&R7(e,s,t,i??o,void 0,!1,q1.etiquette.nuage.eteint)}function YX(){y0=null,b0=null,d1=null}let h1=null;function XX(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=wM({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),l=t*Ls.interligne;o.width=c+4,o.height=Math.ceil(l*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+l*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*Ls.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/l))));return{etoiles:S7(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+l*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function KX(e,t){const n=Math.round(t.h*Ls.corps),o=`${e}|${n}`;return h1?.cle!==o&&(h1={cle:o,texte:XX(e,n)}),h1.texte}let Fp=[],Yn=null;function ZX(){return Fp}const h6=(e,t)=>(e%t+t)%t,n0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},jc=8;function eK(e,t,n,o,r,s){if(Fp=[],!n){Yn=null;return}const i=ho,a=Ls,c=Z(),l=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Lf(t,r),h={x:(c?0:-t.age*q*$.derive)+d.x,y:d.y};l<f||!Yn?Yn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:Yn.tube!==t?Object.assign(Yn,{tube:t,x:h.x,y:h.y}):(Yn.dx+=h.x-Yn.x,Yn.dy+=h.y-Yn.y,Yn.x=h.x,Yn.y=h.y);const{dx:p,dy:m}=Yn,g=KX(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=wM(n),x=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Wn(r),C=M.map((T,I)=>uj(n,I,o,c)),L=Array.from({length:jc},()=>new Path2D),k=Array.from({length:jc},()=>new Path2D);g.etoiles.forEach((T,I)=>{const B=C[g.ligne[I]];if(B<=0)return;const _=c?B:n0((B-T.allume*.75)/.25);let F=0;if(l>=f){const ie=i.disperse*(1-i.ecart);F=c?1:n0((l-f-T.depart*i.disperse*i.ecart)/ie)}if(_<=.01)return;const R=1-F,U=_g(x+T.tx,A+T.ty,x,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,W=s.y+T.v*s.h,j=U.x+(O-U.x)*F+Math.sin(F*Math.PI)*(T.v-.5)*40,Y=U.y+(W-U.y)*F,ee=F>0?s.x+h6(j+p*F-s.x,s.w):j,le=F>0?s.y+h6(Y+m*F-s.y,s.h):Y,z=.85+.15*Math.sin(l*5+T.phase),Q=i.etoile.r*(.6+.8*T.taille)*F+i.eclat.r*U.s*R,X=(i.etoile.force*F+z*R)*_,te=Math.min(jc-1,Math.floor(X*jc));if(!(te<=0)&&(k[te].moveTo(ee+Q,le),k[te].arc(ee,le,Q,0,Math.PI*2),R>.05)){const ie=i.eclat.halo*U.s*R;L[te].moveTo(ee+ie,le),L[te].arc(ee,le,ie,0,Math.PI*2)}});const P=nK(n),S=P&&l>=f?oK(Re.etoiles[0],Tw(P,n.precedent),n0((l-f)/a.teinte)):Re.etoiles[0];for(let T=1;T<jc;T++){const I=(T+.5)/jc;e.fillStyle=`rgba(${S},${(I*i.eclat.force).toFixed(3)})`,e.fill(L[T]),e.fillStyle=`rgba(${S},${I.toFixed(3)})`,e.fill(k[T])}l>=f+i.disperse||M.forEach((T,I)=>{if(!T.reponse)return;const B=C[I];if(B<=0)return;const _=g.lignes[I],F=_g(x+_.g-a.ecart*b,A+_.y,x,y,w.cx,w.cy,a.fuite),R=_g(x+_.d,A+_.y,x,y,w.cx,w.cy,a.fuite),U=T.reponse===P;let O=B,W=1;if(l>=f){const ie=(l-f)/i.disperse;U?(W=1+1.2*Math.sin(Math.min(1,ie*2)*Math.PI*.5),O*=1-n0((ie-.4)/.6)):O*=1-n0(ie*3)}const j=c?1:1+.12*Math.sin(l*Math.PI*2*a.etoile.bat+I),Y=Math.max(2.5,a.etoile.r*b*F.s)*j*W,ee=Math.max(8,a.etoile.halo*b*F.s)*j*W,le=Tw(T.reponse,n.precedent);O>.01&&tK(e,F.x,F.y,Y,ee,le,O);const z=b*a.interligne*Math.min(F.s,R.s),Q=a.cible,X=Math.min(F.x-ee,R.x)-Q,te=Math.max(R.x,F.x+ee)+Q;Fp.push({reponse:T.reponse,texte:T.texte,x:F.x,y:F.y,r:Y,boite:{x:X,y:(F.y+R.y)/2-z/2,w:te-X,h:z},ouverte:B>=1&&!n.mode})})}function tK(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=Ls.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const l=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-l,n),e.lineTo(t+l,n),e.moveTo(t,n-l),e.lineTo(t,n+l),e.stroke(),e.fillStyle=`rgba(${Re.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function nK(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function oK(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function rK(){h1=null,Fp=[],Yn=null}const sK=2,B7=Math.PI*2,{trait:au,juste:p6,faux:iK}=oe.couleurs;function Xb(e,t,n,o,r,s,i,a=1,c=1,l=1,f=!0){const d=t.pts[n],h=t.sols[n],p=t2(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,L]=p(d[w],h);w>0?e.lineTo(C,L):e.moveTo(C,L)}e.globalAlpha=g*oe.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=oe.filsPas){const C=d[w];if(C.z-h<.4)continue;const[L,k]=p(C,h),[P,S]=p(C,C.z);e.moveTo(L,k),e.lineTo(P,S)}e.globalAlpha=g*oe.fils*c,e.lineWidth=oe.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[C,L]=p(d[w],d[w].z);w>0?e.lineTo(C,L):e.moveTo(C,L)}e.globalAlpha=g*oe.trainee*a,e.lineWidth=r*3.5*l,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*l,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,F7(e,y,b,r*1.6);const M=d[m-1],[x,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(x,A,r*1.2,0,B7),e.fillStyle=o,e.fill(),e.globalAlpha=g}function aK(e,t,n,o,r){if(r<=0||o.trace<=0)return;const s=e.globalAlpha;e.save(),cu(e,o.boite,oe.carte.rayon*o.s),e.clip(),e.globalAlpha=s*r*GE(t,n).alpha*o.trace,Xb(e,t,n,au,2.2,1,o),e.restore(),e.globalAlpha=s}function F7(e,t,n,o){e.beginPath(),e.arc(t,n,o,0,B7),e.fillStyle=Re.fond,e.fill(),e.lineWidth=1.3,e.stroke()}function cu(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}function Kb(e,t,n=!1){const{pl:o,dy:r}=t,s=i=>{e.translate(o.cx,o.cy),e.rotate(i),e.translate(-o.cx,-o.cy)};if(n){o.angle&&s(-o.angle),r&&e.translate(0,-r);return}r&&e.translate(0,r),o.angle&&s(o.angle)}const Bh=1e5;function cK(e,t){Kb(e,t),cu(e,t.pl.boite,oe.carte.rayon*t.pl.s),e.rect(-Bh,-Bh,2*Bh,2*Bh),Kb(e,t,!0),e.clip("evenodd")}function $7(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=oe.carte,c=e.globalAlpha,l=t.pts.map((h,p)=>{const m=oa(t,p,n);if(m.alpha<=0||m.boite.x+m.boite.w<n.x-m.boite.h)return null;const g=i?i(p):{part:1,alpha:1,marques:1};if(g.alpha<=0)return null;const y=s?s(p,m):0;if(y>=1)return null;let b=0;if(!r&&g.alpha<1){const M=Ea(n);b=-(1-g.alpha)*(m.cy-(M.y+M.h/2))}return{pl:m,e:g,l:y,dy:b}}),f=QE(t,r),d=lK(f.k,f.juste?p6:iK);for(let h=t.pts.length-1;h>=0;h--){const p=l[h];if(!p)continue;const{pl:m,e:g,l:y}=p,b=GE(t,h),M=y>0?Math.pow(1-y,1.6):1,x=y>0?(1-y)*(1-y):1,A=y>0?1+(sK-1)*y:1,w=c*o*g.alpha*m.alpha;e.save();for(let k=0;k<h;k++){const P=l[k];P&&cK(e,P)}Kb(e,p),cu(e,m.boite,a.rayon*m.s);const C=b.tenu;e.strokeStyle=d,e.globalAlpha=w*x*(C?a.bordPris:a.bord)*(g.bord??1),e.lineWidth=C?1.6:1,g.bord!==0&&e.stroke(),m.trace>0&&(e.save(),e.clip(),e.globalAlpha=w*b.alpha*m.trace,Xb(e,t,h,d,2.2,g.part,m,M,x,A,!0),h===t.iVrai&&jE(t)&&(e.globalAlpha=w*m.trace,Xb(e,t,h,p6,3,AQ(t,r),m,M,x,A,!1)),e.restore());const L=w*x*m.trace*(g.marques??1);L>0&&(dK(e,IE(m),C,d,L),uK(e,h+1,m,d,L),m.trace>0&&(e.save(),cu(e,m.boite,a.rayon*m.s),e.clip(),fK(e,t,h,m,d,L*m.trace),e.restore())),e.restore()}e.globalAlpha=c}function lK(e,t){if(e<=0)return au;if(e>=1)return t;const n=parseInt(au.slice(1),16),o=parseInt(t.slice(1),16);let r="#";for(const s of[16,8,0]){const i=Math.round((n>>s&255)+((o>>s&255)-(n>>s&255))*e);r+=i.toString(16).padStart(2,"0")}return r.toUpperCase()}function uK(e,t,n,o,r){const s=oe.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function fK(e,t,n,o,r,s){const i=oe.carte.depart,a=Math.round(i.corps*o.s);e.font=`500 ${a}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;const c=e.measureText(m6).width,l=dQ(t,n,o,c,a);e.globalAlpha=s*i.force,e.fillStyle=r,e.textAlign="left",e.textBaseline="top",e.fillText(m6,l.x,l.y)}const m6="Départ";function dK(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:oe.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,cu(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const o0=8;function Zb(e,t,n,o=n,r=null,s=null){if(t.eclat<0)return;const i=t.eclat*q,a=DQ(t,n,o,i,r);if(!a.length)return;const c=yM(t.sortie),l=c<0?1:1-Wy(c),f=[];for(const d of a){if(s&&s==="cadre"!==d.cadre)continue;const h=FQ(d,i);f.push(d.cadre?{...h,alpha:h.alpha*l}:h)}u3(e,f)}function u3(e,t){const n=Array.from({length:o0},()=>[]);for(const r of t){const s=Math.min(o0-1,Math.floor(r.alpha*o0));s<=0||r.r<=0||n[s].push(r.x,r.y,r.r)}const o=Re.etoiles[0];for(let r=1;r<o0;r++){const s=n[r];if(s.length){e.fillStyle=`rgba(${o},${((r+.5)/o0).toFixed(3)})`,e.beginPath();for(let i=0;i+2<s.length;i+=3)e.moveTo(s[i]+s[i+2],s[i+1]),e.arc(s[i],s[i+1],s[i+2],0,Math.PI*2);e.fill()}}}const ex=2.2*1.6;function hK(e,t,n,o,r,s=!1){const i=IQ(t,s),a=yM(t.sortie,s);if(i<0||a>=qQ)return;const c=oe.carte,l=oa(n,0,r),f=c.rayon*l.s,d=e.globalAlpha;e.save(),cu(e,l.boite,f);const h=Wy(a)*l.alpha;h>0&&(e.globalAlpha=d*h*c.bord,e.strokeStyle=au,e.lineWidth=1,e.stroke(),e.globalAlpha=d,aK(e,n,0,l,Wy(a)));const p=Xm(t,Wn(o)),m=WE(i,p,{x:l.ax,y:l.ay},ex);m.point>0&&(e.globalAlpha=d*m.point*l.alpha,e.strokeStyle=au,F7(e,l.ax,l.ay,ex)),m.balle>0&&(e.globalAlpha=d*m.balle,Km(e,m.x,m.y,m.r,{balle:t.balle,w:Mv(t),contact:Sm(t.roulis),lisere:Ye,liseA:Math.min(1,m.r/p.r)})),e.restore(),e.globalAlpha=d}function pK(e,t,n,o,r=!1){const s=_Q(yM(t.sortie,r));if(s<=0)return;const i=oa(n,0,o);I7(e,i.ax,i.ay,s,e.globalAlpha*i.alpha,Re.etoiles[0])}function I7(e,t,n,o,r,s){const i=an.depart.carte.eclat;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=r*i.force;const a=i.halo*(.5+.5*o),c=e.createRadialGradient(t,n,0,t,n,a);c.addColorStop(0,`rgba(${s},${(.9*o).toFixed(3)})`),c.addColorStop(.25,`rgba(${s},${(.35*o).toFixed(3)})`),c.addColorStop(1,`rgba(${s},0)`),e.fillStyle=c,e.beginPath(),e.arc(t,n,a,0,Math.PI*2),e.fill();const l=i.rais*o,f=1.6*o+.4;e.fillStyle=`rgba(${s},${(.85*o).toFixed(3)})`,e.beginPath(),e.moveTo(t-l,n),e.lineTo(t,n-f),e.lineTo(t+l,n),e.lineTo(t,n+f),e.closePath(),e.moveTo(t,n-l),e.lineTo(t+f,n),e.lineTo(t,n+l),e.lineTo(t-f,n),e.closePath(),e.fill(),e.restore()}let Hf=null;function mK(e,t,n,o=!1,r=()=>[]){o||t.verdict<0||Hf?.ch!==t&&(Hf={ch:t,texte:n(),tete:gK(e,r())})}function gK(e,t){return t.map((n,o)=>({plaque:n,points:rQ(n.texte,l3(n.texte)),lettres:D7(e,n.texte),reglage:o===0?Ce.question:Ce.valider,slot:31+2*o}))}function yK(e){return Hf?.ch===e?Hf.tete:[]}function bK(){Hf=null}let Fh=null;function _7(e,t){const n=`${t.x}|${t.y}|${t.w}|${t.h}`;return(Fh?.ch!==e||Fh.cle!==n)&&(Fh={ch:e,cle:n,s:{trace:HQ(e,t),tete:yK(e)}}),Fh.s}function q7(e,t,n,o){e.beginPath();for(let r=0;r<=24;r++){const s=t(n+(o-n)*r/24);r?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)}}function g6(e,t,n,o){const r=GQ(o);$7(e,t,n,r.carte,!1,null,l=>l===t.ici?{part:r.trace,alpha:1,marques:r.marques,bord:0}:l>t.ici?{part:1,alpha:r.pile,marques:r.pile}:{part:0,alpha:0,marques:0});const s=_d(MM(t,n)).point,i=ZQ(),a=i.length,c=e.globalAlpha;e.strokeStyle=au,e.lineWidth=1.6,e.lineCap="round",i.forEach((l,f)=>{const d=Hy(l,o);d<=.01||(e.globalAlpha=c*oe.carte.bordPris*d,q7(e,s,Yy+f/a,Yy+(f+1)/a),e.stroke())}),e.globalAlpha=c}function O7(e,t,n){const o=e.globalAlpha;for(const r of t){const s=ZE(r),i=r.plaque,a=i.texte,c=XE(r);if(e.font=a.police,e.textAlign="center",e.textBaseline="middle",e.fillStyle=i.couleur,s.texte.forEach((d,h)=>{const p=Hy(d,n);if(p<=.01)return;const m=Math.max(c[h].x0,a.x-1e4),g=Math.min(c[h].x1,a.x+1e4);e.save(),e.beginPath(),e.rect(m,a.y-2*a.corps,g-m,4*a.corps),e.clip(),e.globalAlpha=o*p,e.fillText(a.texte,a.x,a.y),e.restore()}),i.trait<=0)continue;const l=_d(i.cadre).point,f=s.cadre.length;e.strokeStyle=i.bord,e.lineWidth=i.trait,e.lineCap="butt",s.cadre.forEach((d,h)=>{const p=Hy(d,n);p<=.01||(e.globalAlpha=o*p,q7(e,l,h/f,(h+1)/f),e.stroke())})}e.globalAlpha=o}function xK(e,t,n,o,r,s,i,a){const c=MM(n,s),l=Ym(t.avance,t),f=_7(n,s);O7(e,f.tete,o);const d=eS(t,r,i,c,f,a),h=[];for(const x of d){const A=oj(t,r,l,x.cible);if(!A)continue;const w=tS(x,o,A.x,A.y);"rond"in x.cible&&(w.alpha*=1-w.pris+w.pris*Math.pow(A.force,Ce.rond.pale)),h.push(w)}u3(e,h);const{x:p,y:m}=c.depart,g=JQ(o);g>0&&I7(e,p,m,g,e.globalAlpha,Re.etoiles[0]);const y=zQ(o);if(y<=0||y>=1)return;const b=Xm(t,Wn(r)),M=VQ(y,b,c.depart,ex);Km(e,M.x,M.y,M.r,{balle:t.balle,w:Mv(t),contact:Sm(t.roulis),lisere:Ye,liseA:Math.min(1,M.r/b.r)})}function vK(e,t,n,o,r,s,i){const a=_7(n,s);O7(e,a.tete,o);const c=eS(t,r,i,MM(n,s),a);u3(e,c.map(l=>tS(l,o,l.xe,l.ye,1/0)))}const MK=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},wK=8,AK=350,CK=.0015;function Hs(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function kK(e){const t=Hs("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Hs("div","tc-tete"),o=Hs("div","tc-textes"),r=Hs("p","tc-question",UE),s=Hs("p","tc-verdict");s.setAttribute("role","status");const i=Hs("p","tc-aide");o.append(r,s,i);const a=Hs("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Hs("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let l=null;c.addEventListener("click",()=>{l&&_E(l)}),a.addEventListener("click",()=>{l&&OE(l)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,x=""){l=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Lr(g),C=A?g.verdict*q:-1,L=Z(),k=QE(g,L),P=Math.round(k.k*100);d(n,`${P},${k.juste}`,()=>{n.style.setProperty("--tc-eclat",`${P}%`),n.style.setProperty("--tc-eclat-couleur",`var(--espace-${k.juste?"juste":"faux"})`)});const S=!w||n2(g,L),T=A?L?Math.max(0,1-C/ho.disperse):S?1:0:1;m(r,T);const I=oe.question,B=A?L?C>=I.verdictDe?1:0:MK((C-I.verdictDe)/I.verdictEn):0,_=xQ(g);d(s,_,()=>{s.textContent=_}),m(s,B);const F=A?x:"";d(i,F,()=>{i.textContent=F}),m(i,B);const R=qE(g),U=A&&S&&!L;d(a,`${A},${R},${M},${U}`,()=>{h(a,M&&!A||U),a.disabled=!R});const O=A?g.choisi===g.ici:g.coche===g.ici,W=g.bascule<0&&g.glisse===0,j=IE(oa(g,g.ici,y)),Y=W?`${j.x-y.x},${j.y-y.y},${j.w}`:"part";d(c,`${O},${A},${w},${Y}`,()=>{c.setAttribute("aria-checked",String(O)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,W),W&&Object.assign(c.style,{left:`${j.x-y.x}px`,top:`${j.y-y.y}px`,width:`${j.w}px`,height:`${j.h}px`})})},mesurerQuestion(g){return dp(r,g)},mesurerPlaques(g){return[Cw(r,g),Cw(a,g)].filter(y=>y!==null)},cacher(){l=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){l=null,ae(t),t.remove()}}}function LK(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},l=m=>{const g=Ea(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[x,A]=l(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-x,cy:M.y-A},s&&(s.glisse=!0),Ew(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,C]=l(y),L=r.z0*A.d/Math.max(r.d0,1);hp(g,L,{x:A.x-w-(r.cx-r.px)*L/r.z0,y:A.y-C-(r.cy-r.py)*L/r.z0});return}if(!s)return;const M=m.clientX-s.x,x=m.clientY-s.y;if(Math.hypot(M,x)>wK&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){hp(g,g.zoom,{x:s.px+M,y:s.py+x});return}if(s.sens??=Math.abs(x)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){Ew(g,M/Ea(y).ecart);return}gQ(g,(s.dernierY-m.clientY)/(Ea(y).h*oe.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const C=Math.max(1,performance.now()-g.t)/1e3;pQ(y,(m.clientX-g.x)/Ea(b).ecart/C);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[x,A]=a(m.clientX,m.clientY);if(!hQ(y,b,x,A))return;const w=performance.now();w-i<AK?(yQ(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),mQ(g,Math.exp(-m.deltaY*CK)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const U7=.05;function $p(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of NS){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+U7;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function N7(e,t,n,o,r=U7,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],l=QS[i];for(let f=0;f<l.length;f++){const d=l[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-bi/2)*o-r,c+(d.v-bi/2)*o-r,bi*o+2*r,bi*o+2*r)}}e.clip()}function EK(e,t,n,o,r){if(t.echelle<=.01)return;const s=a2(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>qa){e.beginPath();for(const c of QS[n])c.h<=r||e.rect(t.x+(c.u-bi/2)*s-.1,t.y+(c.v-bi/2)*s-.1,bi*s+.2,bi*s+.2);e.clip()}e.fillStyle=Ye,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function Q7(e,t,n,o,r,s,i,a=!1){const c=MG(t,a);if(!c.length)return;const l=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*l*d,m=o+f.y*r+Math.sin(f.an)*f.loin*l*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ft.lisereA,e.lineWidth=ft.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let p1=null;function SK(e,t,n){const o=`${e.x}|${e.y}|${n}`;return p1?.cle!==o&&(p1={cle:o,ch:AG(e,t)}),p1.ch}Bu(()=>{p1=null});let yn=null,nr=null,yl=null,tx=null,Y0=null;const Tr=(e,t)=>({x:0,y:0,w:e,h:t});function j7(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const PK=()=>j7().y;function G7(e,t){const{x:n,y:o}=j7();return{x:n,y:0,w:e,h:t+o}}const Qa=(e,t)=>{const n=PK();return{x:0,y:-n,w:e,h:t+n}};function z7(){const e=u.gcTube,t=!!e&&!!e.arret&&!!_M()&&!Z(),n=Od(u.gcEssais,u.gcT,Z());if(e&&n>=0)return{rogne:Co(),rayonMax:1/0,zephyr:!1,lueur:1,reprise:QQ(n)};const o={rogne:Co(),rayonMax:1/0,zephyr:!t,lueur:1};return u.gcT<gG&&!Z()?{...o,balle:TK}:o}function TK(e,t,n,o,r){const s=u.gcT,i=o/zi;Q7(e,s,t,n,i,u.height,Ye);const a=ob(s);if(!(a>=Rf)){if(a<=qa){r();return}e.save(),$p(e,a,t,n,i),r(),e.restore()}}let In=null;function DK(){const e=D("cassureFond"),t=N.largeur,n=N.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!In||In.canvas!==e){const s=e.getContext("2d");if(!s)return null;In={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(In.l!==t||In.h!==n||In.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),In.l=t,In.h=n,In.dpr=o);const{ctx:r}=In;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function V7(){In&&(In.canvas.width=0,In.canvas.height=0,In=null)}function RK(e,t){const n=u.gcTube,o=u.gcPhase,r=Z(),s=!r&&!!n&&n.eclat>=0,i=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(gv(n.sortie,r).verre>0||s||n.sortie*q<FC)||o==="retour"&&s&&po()<ln.fermeture[1];if(!n||!i){V7();return}const a=DK();if(!a)return;if(a.translate(N.origine.x,N.origine.y),o==="effondrement"||o==="entree"){FK(a,e,t);return}if(o==="retour"){BK(a,n,e,t);return}const c=a.globalAlpha;a.globalAlpha=c*rj(u.gcEssais,u.gcT,r),u.gcQuestion&&eK(a,n,u.gcQuestion,u.gcT,Tr(e,t),Co()),zy(a,n,Tr(e,t),z7());const l=Od(u.gcEssais,u.gcT,r),f=u.gcEssais?.cartes;l>=0&&f&&xK(a,n,f,l,Tr(e,t),Qa(e,t),Co(),u.gcEssais?.avance??0);const d=_M(),h=VE(Qa(e,t),d);if(r||Zb(a,n,Tr(e,t),Co(),h,"ciel"),J7(a,n,e,t,r),d&&hK(a,n,d,Tr(e,t),Qa(e,t),r),r||Zb(a,n,Tr(e,t),Co(),h,"cadre"),!u.gcQuestion&&Xy(u.gcEssais)&&WX(a,n,Tr(e,t),Co(),()=>{const p=D("tawCanvas");return nr&&p?nr.mesurerAnnonce(p):null}),!u.gcQuestion&&!Xy(u.gcEssais)&&u.gcEssais){const p=iS(u.gcEssais,u.gcT,r);HX(a,p.brise,`${u.gcEssais.depuis}|${p.texte}`,Co(),()=>{const m=D("tawCanvas");return nr&&m?nr.mesurerEtiquette(m):null})}a.globalAlpha=c}Bu(V7);function J7(e,t,n,o,r){const s=u.gcChoix,i=vM(s,r);i<0||!s||vK(e,t,s,i,Tr(n,o),Qa(n,o),Co())}function BK(e,t,n,o){const r=po(),s=Rs(wc(r),!1),i=s.r*yL(r);if(!(i>.5))return;const a=Tr(n,o),c=Wn(a),l=i/cM(),f=Co(),d={x:c.cx+(f.x-s.x)/l,y:c.cy+(f.y-s.y)/l,w:f.w/l,h:f.h/l};e.save(),e.beginPath(),e.arc(s.x,s.y,i,0,Math.PI*2),e.clip(),e.translate(s.x,s.y),e.scale(l,l),e.translate(-c.cx,-c.cy),Zb(e,t,a,d,VE(Qa(n,o),_M())),J7(e,t,n,o,!1),e.restore()}function FK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return;const r=u.gcT,s=Tr(t,n),i=e.globalAlpha;if(Z()){const T=Uo(r).entree;if(T<=0)return;e.globalAlpha=i*T,zy(e,o,s,z7()),e.globalAlpha=i;return}const a=Nv(r);if(a<$K)return;const c=Rs(r,!1),l=Rs(Math.max(es,r-GN),!1);if(!(c.r>.5)||!(l.r>.5))return;const f=Wn(s),d=c.r/cM(),h=Co(),p=Math.max(h.x,l.x-l.r),m=Math.max(h.y,l.y-l.r),g=Math.min(h.x+h.w,l.x+l.r),y=Math.min(h.y+h.h,l.y+l.r);if(!(g>p)||!(y>m))return;const b=(T,I)=>[f.cx+(T-c.x)/d,f.cy+(I-c.y)/d],[M,x]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),zy(e,o,s,{rogne:{x:M,y:x,w:A-M,h:w-x},rayonMax:l.r/d*(1+IK),zephyr:!1,lueur:cS(r)}),e.restore();const C=h.x-l.x,L=h.x+h.w-l.x,k=h.y-l.y,P=h.y+h.h-l.y;Math.max(Math.hypot(C,k),Math.hypot(L,k),Math.hypot(C,P),Math.hypot(L,P))<=l.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(l.x,l.y,l.r,0,Math.PI*2,!0),e.fill(),e.restore())}const $K=.01,IK=.05;let x0={stick:"",bandeau:""};const y6=new WeakMap;function b6(e){const t=N.largeur,n=N.hauteur,o=`${t}|${n}|${N.origine.x}|${N.origine.y}`,r=y6.get(e);if(r&&r.cle===o)return r.t;const s=e.getBoundingClientRect(),i=D("lavisFond")?.getBoundingClientRect();let a=ln.main;if(t>0&&n>0&&s.width>0&&s.height>0){const c=s.left+s.width/2-(i?.left??0),l=s.top+s.height/2-(i?.top??0);a=uq(rL(c,l,t,n,na(Pe)))}return y6.set(e,{cle:o,t:a}),a}function _K(e,t,n){if(u.gcPhase!=="retour")return;const o=po(),r=Z(),s=u.gcChoix;if(yn){const l=r&&s?Math.round(bL(o)*100)/100:0;l>0&&s?yn.poser(s,G7(t,n),l,!1):yn.cacher()}const i=`${Math.round(o*60)}`;i!==x0.bandeau&&(x0.bandeau=i,TL((l,f,d)=>S4(o,b6(d),r)));const a=D("tawStick"),c=a?S4(o,b6(a),r).toFixed(2):"";a&&c!==x0.stick&&(x0.stick=c,a.style.opacity=c==="1.00"?"":c)}function qK(e,t,n){const o=u.gcTube;if(!o||u.gcPhase!=="tube"&&u.gcPhase!=="choix")return!1;const r=Qa(t,n),s=u.gcChoix,i=Z();if(QK(),NK(Xy(u.gcEssais)?!u.gcQuestion&&!s?QX(o.age,i):0:null,iS(u.gcEssais,u.gcT,i)),!s){yn?.cacher();const f=Od(u.gcEssais,u.gcT,i),d=u.gcEssais?.cartes;return f>=0&&d&&g6(e,d,r,f),!0}const a=vM(s,i);if(a>=0)return yn?.cacher(),g6(e,s,r,a),!0;const c=iQ(o,i);mK(e,s,OK,i,UK),$7(e,s,r,1,i,null,f=>cQ(o,f,i)),pK(e,o,s,r,i);const l=D("tawCanvas");return l&&jK(l).poser(s,G7(t,n),c,m1()),!0}function OK(){const e=D("tawCanvas");return yn&&e?yn.mesurerQuestion(e):null}function UK(){const e=D("tawCanvas");return yn&&e?yn.mesurerPlaques(e):[]}function NK(e,t){if(!(!nr&&(e??0)<=0&&t.alpha<=0)){if(!nr){const n=D("tawStage");if(!n)return;nr=jX(n)}nr.annonce(e),nr.etiquette(t.texte,t.alpha,t)}}function QK(){const e=u.gcQuestion,t=ZX(),n=D("tawCanvas");if(!e||!n||!t.length&&!yl)return;if(!yl){const l=document.createElement("div");l.className="tube-question",l.setAttribute("role","group"),(n.parentElement??document.body).append(l),yl={racine:l,boutons:new Map,ecrit:""}}const o=yl,r=u.phase==="play"&&u.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(l=>`${l.reponse}:${Math.round(l.boite.x)},${Math.round(l.boite.y)},${Math.round(l.boite.w)},${Math.round(l.boite.h)},${l.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",wM(e)[0].texte);const c=new Set;for(const l of t){c.add(l.reponse);let f=o.boutons.get(l.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=l.reponse;f.addEventListener("click",h=>{h.stopPropagation(),qM(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",l.texte),f.disabled=!(r&&l.ouverte),Object.assign(f.style,{left:`${Math.round(s+l.boite.x)}px`,top:`${Math.round(i+l.boite.y)}px`,width:`${Math.round(l.boite.w)}px`,height:`${Math.round(l.boite.h)}px`})}for(const[l,f]of o.boutons)c.has(l)||(f.remove(),o.boutons.delete(l))}function jK(e){return yn||(yn=kK(D("tawStage")??e.parentElement??document.body),tx=LK(e,()=>({ch:u.gcChoix,b:Qa(u.width,u.height),ouvert:m1()})),Y0=t=>{const n=u.gcChoix;if(!(!n||!m1())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")vQ(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||MQ(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",Y0,!0),yn.racine.addEventListener("click",t=>{m1()||(t.preventDefault(),t.stopPropagation())},!0),yn)}function m1(){return u.phase==="play"&&u.gcPhase==="choix"&&!!u.gcChoix&&!!u.gcTube&&lQ(u.gcTube)}function GK(){yn?.retirer(),yn=null,yl?.racine.remove(),yl=null,nr?.retirer(),nr=null,YX(),bK(),rK(),tx?.(),tx=null,Y0&&window.removeEventListener("keydown",Y0,!0),Y0=null}function zK(){GK(),x0={stick:"",bandeau:""}}Bu(zK);let v,g1=null;function zo(e){return g1??e}function VK(e){v=e}let x6=!1,v6=!1;function JK(e,t){if(e===x6&&t===v6)return;x6=e,v6=t;const n=v.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Ip(e,t,n,o,r){v.beginPath(),v.moveTo(e+r,t),v.arcTo(e+n,t,e+n,t+o,r),v.arcTo(e+n,t+o,e,t+o,r),v.arcTo(e,t+o,e,t,r),v.arcTo(e,t,e+n,t,r),v.closePath()}function WK(e){const t=!!e.ar,n=()=>{t?v.stroke():v.fill()},o=e.y??0;if(e.t==="dot")v.beginPath(),v.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Ip(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;v.beginPath(),v.moveTo(e.x,o-r),v.lineTo(e.x+r,o),v.lineTo(e.x,o+r),v.lineTo(e.x-r,o),v.closePath(),n()}else{const r=e.w??0,s=e.h??0;Ip(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function W7(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[l,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=l-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}v.beginPath();for(const[s,i]of o.entries())s===0?v.moveTo(i[0],i[1]):v.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&v.lineTo(i[0],i[1])}v.closePath(),v.fill()}function H7(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);W7(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function Y7(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);W7(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function nx(e,t){v.fillStyle=e;for(let n=0;n<4;n++)H7(t,n);v.fillStyle=Qd(e,.35);for(let n=0;n<4;n++)Y7(t,n)}function HK(e,t,n){v.fillStyle=e,H7(t,n),v.fillStyle=Qd(e,.35),Y7(t,n)}function X7(e,t,n){v.beginPath(),v.moveTo(e,t-n),v.lineTo(e+n,t),v.lineTo(e,t+n),v.lineTo(e-n,t),v.closePath()}function YK(e){return u.injPhase!=="blink"||Math.floor((u.injT+12-4*e)/6)%2===1?1:.2}function ox(e,t){if(e.muet)return;const n=by(e),o=(.3+.7*J((e.life??0)/Math.max(1,e.fuse??1),0,1))*_l;v.save(),v.globalAlpha=o,v.strokeStyle=H,v.fillStyle=H,v.lineWidth=1.4,v.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);v.globalAlpha=o*YK(s);const[c,l]=t(i,a),f=c+i*8,d=l+a*8;v.beginPath(),v.moveTo(c,l),v.lineTo(f,d),v.stroke();const h=-a,p=i;v.beginPath(),v.moveTo(f,d),v.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),v.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),v.closePath(),v.fill()}),v.restore()}function $h(e){return e==="mote"?Ya:Oi}function XK(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Lm/2)}function K7(e,t,n,o,r,s=Em.lavis){PS(v,e,t,n,o,r,s)}function Z7(e){const{couleur:t,alpha:n}=Xh(e*Zr.terniT,Tu);return{couleur:t,alpha:n,queue:Qd(t,Ei.encre),alphaQueue:n*Ei.opacite}}function KK(){const e=u.porteur;if(!e)return;const{queue:t,alphaQueue:n}=Z7(e.terni);OX(v,e,t,n)}function ZK(){const e=u.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=Z7(e.terni);UX(v,e,o,r),!(e.relais<0||e.a<=.005)&&(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.scale(e.sx,e.sy),v.globalAlpha=1,K7(0,0,e.largeur,t,e.a*n),v.restore())}function rx(e){const t=e.y??0;if(e.t==="bomb"){const o=Ud(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=Nd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function eZ(e){const t=e.gc,n=DM(e),o=u.gcT,r=e.x-t.x0,s=Ti(e)-t.y0;v.globalAlpha=n,v.fillStyle=e.t==="gate"?(e.flash??0)>0?Ha:zo(nt):zo(H),v.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&M6(a.poly,r,s);v.fill();for(let a=i?ja:0;a>0;a--){let c=0;for(const l of t.eclats)l.avale<0||eT(hG(l))!==a||(c||v.beginPath(),M6(l.poly,r,s),c++);c&&(v.globalAlpha=n*a/ja,v.fill())}v.globalAlpha=n,_l=n*qS(e),(e.t==="bomb"||e.t==="bombsq")&&_l>0&&ox(e,rx(e)),_l=1,v.globalAlpha=1}const ja=8;function eT(e){return Math.max(0,Math.min(ja,Math.round(e*ja)))}function M6(e,t,n){v.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)v.lineTo(e[o]+t,e[o+1]+n);v.closePath()}let _l=1,v0=1;function sx(e){const t=e.y??0;if(e.t==="gate"){v.fillStyle=(e.flash??0)>0?Ha:zo(nt);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;v.beginPath(),v.moveTo(e.x,n-o),v.lineTo(e.x+s,n-o),v.lineTo(e.x+s/2,n-r/2),v.closePath(),v.fill(),v.beginPath(),v.moveTo(e.x,n+o),v.lineTo(e.x+s,n+o),v.lineTo(e.x+s/2,n+r/2),v.closePath(),v.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;v.save(),v.translate(e.x-n,t-o),v.rotate(e.rotB??0),nx(Sn($h("dislo")),(e.rB??0)/.92),v.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:Xh(e.terni,Sn(Oi),Nr),o=n?n.couleur:Sn($h("bcercle")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.fillStyle=o,v.beginPath(),v.arc(0,0,(e.s??0)*.5,0,7),v.fill(),v.restore(),v.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:Xh(e.terni,Sn(Oi),Nr),o=n?n.couleur:Sn($h("betoile")),r=v.globalAlpha;n&&(v.globalAlpha=r*n.alpha),v.save(),v.translate(e.x,t),v.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?HK(o,s,e.branche):nx(o,s),v.restore(),v.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:Sn($h("mote")),alpha:1}:Xh(e.terni,Sn(Ya)),r=v.globalAlpha;v.globalAlpha=r*o,v.beginPath(),e.arcL!==void 0?(v.strokeStyle=n,v.lineWidth=Lm,v.lineCap="round",v.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),v.stroke(),v.lineCap="butt"):(v.fillStyle=n,v.arc(e.x,t,(e.s??0)*.5,0,7),v.fill()),v.globalAlpha=r;return}if(e.t==="batt"){v.fillStyle=zo(nt);const n=ok(e);v.beginPath(),v.moveTo(n[0],n[1]),v.lineTo(n[2],n[3]),v.lineTo(n[4],n[5]),v.closePath(),v.fill();return}if(e.t==="couloir"){v.fillStyle=zo(H);for(const{cote:n,rect:o}of Os(e,u.height)){const[r,s,i,a]=o,c=LS(e,n);v.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){v.fillStyle=zo(H),v.strokeStyle=zo(H),v.lineWidth=2;const n=Ud(e);v.beginPath(),v.arc(e.x,t,n,0,7),gp(e)?v.stroke():v.fill(),ox(e,rx(e));return}if(e.t==="bombsq"){v.fillStyle=zo(H),v.strokeStyle=zo(H),v.lineWidth=2;const n=Nd(e);Ip(e.x-n,t-n,n*2,n*2,3),gp(e)?v.stroke():v.fill(),ox(e,rx(e));return}if(e.t==="heart"){const n=e.rare?Ya:Tu,o=e.rare&&!Z()?IW(e.battu??0):1,r=(e.s??0)*TM*o;K7(e.x,t,r,n,1,Em.cueilli),e.rare&&(v.globalAlpha=.75*v0,v.strokeStyle=Qd(n,.35),v.lineWidth=.8,v.beginPath(),SS(v,e.x,t,r+gn.cerne),v.stroke()),v.globalAlpha=1;return}v.fillStyle=zo(H),v.strokeStyle=zo(H),v.lineWidth=2,WK(e)}function tZ(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function w6(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const l=c/28*6.2832,f=n*(1+o*(.5+.5*tZ(l,r)));i.push(e+Math.cos(l)*f),a.push(t+Math.sin(l)*f)}v.beginPath(),v.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const l=(c+1)%28;v.quadraticCurveTo(i[c],a[c],(i[c]+i[l])/2,(a[c]+a[l])/2)}v.closePath()}const A6=new WeakMap;function nZ(e){const t=rn()*xn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*xn.halo;v.save(),v.translate(e.x,e.y),v.rotate(Math.sin(n*.23)*.3),v.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=v.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),v.fillStyle=s,v.beginPath(),v.arc(0,0,r,0,6.2832),v.fill(),v.restore(),v.fillStyle=H;const i=t*VB+Gv()*xn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(A6.get(e)??0)+1;A6.set(e,a);const c=Math.min(1,a/60),l=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*l;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));v.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*l*o,v.beginPath(),v.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),v.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));v.globalAlpha=.32*o,w6(e.x,e.y,t*d*1.26,.3,n*.9+1.7),v.fill(),v.globalAlpha=o,w6(e.x,e.y,t*d,.22,n*.9),v.fill(),v.globalAlpha=1}function C6(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(v.fillStyle=Ye,v.beginPath(),v.ellipse(e,t,3.5,i,0,0,7),v.fill(),v.fillStyle=H,v.beginPath(),v.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),v.fill()):(v.strokeStyle=H,v.lineWidth=1,v.beginPath(),v.moveTo(e-3,t),v.lineTo(e+3,t),v.stroke())}function tT(e,t,n=1){C6(2,-5,e,t,n),C6(2,5,e,t,n)}function oZ(){v.strokeStyle=Ye,v.lineWidth=1.1,v.lineCap="round",v.lineJoin="round",v.beginPath();for(const e of[-5,5])v.moveTo(2-2.8,e+1.2),v.lineTo(2,e-1.3),v.lineTo(2+2.8,e+1.2);v.stroke()}function k6(e,t,n,o,r,s,i,a,c,l,f){v.save(),v.translate(e,t),v.rotate(i),v.scale(a,a),v.globalAlpha=c,v.strokeStyle=H,v.lineWidth=1,v.lineJoin="round",v.fillStyle=Tf(Ye,et.papier),Ip(-n/2,-o/2,n,o,5),v.fill(),v.stroke();const d=l-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=gW(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(v.fillStyle=Ye,v.beginPath(),v.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),v.closePath(),v.fill(),v.beginPath(),v.moveTo(y.bx-y.ex,y.by-y.ey),v.lineTo(y.px,y.py),v.lineTo(y.bx+y.ex,y.by+y.ey),v.stroke()),v.font=f3(r),v.fillStyle=H,v.textAlign="left",v.textBaseline="middle";const b=v.measureText(z0[0]).width,M=v.measureText(z0[1]).width,x=-Eb(s,b,M,r)/2;for(const A of uW(s,b,M,r))v.fillText(z0[A.i],x+A.x,.5);v.restore()}function f3(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function rZ(){if(u.apercu)return;const{bulles:e}=u.peur,t=Z(),n=t?pW(f2()):0;if(t?n===0:e.length===0)return;v.save(),v.font=f3(et.corps);const o=v.measureText(z0[0]).width,r=v.measureText(z0[1]).width;if(t){const s=Eb(n,o,r,et.corps)+2*mW,i=uP(u.birdX,u.birdY,s,u.width);k6(i.x,i.y,s,i.h,et.corps,n,0,1,1,i.tx,i.ty)}else{const s=Eb(1,o,r,et.corps);for(const i of e){const a=hW(i,s,u.width,u.height);k6(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}v.restore()}function L6(e,t,n,o,r,s,i){v.save(),v.translate(t,n),v.rotate(r),v.scale(s,s),v.globalAlpha=i,v.font=f3(o),v.textAlign="center",v.textBaseline="middle",v.strokeStyle=Ye,v.lineWidth=3,v.lineJoin="round",v.strokeText(e,0,.5),v.fillStyle=H,v.fillText(e,0,.5),v.restore()}function sZ(){if(!u.apercu){if(Z()){const e=CW(uP(u.birdX,u.birdY,0,u.width).h);e&&L6(e.texte,e.x,e.y,zt.corps,0,1,1);return}for(const e of u.avale.chiffres){const t=AW(e);L6(fP(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function iZ(){const e=u.cueillette;if(!e||Z())return;const t=UW(e.age);t!==null&&sx({t:"heart",x:e.x+(u.birdX-e.x)*t,y:e.y+(u.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ya:Tu,o=OW(e.age);for(const r of e.rare?_W(e.age):o?[o]:[])v.strokeStyle=Tf(n,r.encre),v.lineWidth=r.trait,v.beginPath(),v.arc(u.birdX,u.birdY,r.r,0,7),v.stroke()}const Gc=[2,80,87],y1=[40,171,186],aZ=[74,145,159],Yf=()=>Qm(aZ),ix=[1,99,111],E6=[24,102,113],nT=[15,109,122],cZ=[171,211,235],lZ=[3,79,88],Dn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,uZ=18;function vn(e,t){const n=1/(Qs()||1),o=Math.min(255,(Gc[0]+(y1[0]-Gc[0])*e)*n),r=Math.min(255,(Gc[1]+(y1[1]-Gc[1])*e)*n),s=Math.min(255,(Gc[2]+(y1[2]-Gc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function d3(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function Mi(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const l=c/34*6.2832,[f,d]=r.length?z$(l,r,s):[0,0],h=e*(1+t*(.5+.5*d3(l+o,n))*(1-f)+d);a.push([Math.cos(l)*h,Math.sin(l)*h])}return a}function _p(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function wi(e,t=!0){const n=e.length,o=_p(e,n-1,0);t&&v.beginPath(),v.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=_p(e,r,s),a=e[r];v.quadraticCurveTo(a[0],a[1],i[0],i[1])}v.closePath()}function S6(e,t,n,o,r,s){const i=e.length;v.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,l=a/i*6.2832,f=J((.5+.5*d3(l-n*1.7,t*1.4))*o,0,1),d=_p(e,a===0?i-1:a-1,a),h=_p(e,a,c),p=e[a];v.strokeStyle=vn(f,r*(.42+.58*f)),v.lineWidth=s*(.55+.95*f),v.beginPath(),v.moveTo(d[0],d[1]),v.quadraticCurveTo(p[0],p[1],h[0],h[1]),v.stroke()}}let qg=null;function fZ(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function dZ(){if(u.bouOn){const e=u.bouPh,t=ne.r,n=ne.dur-u.bouT-(Z()?0:ne.ondeImplo),o=J(n/uZ,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(u.bouT<=ne.endWin){const x=u.bouT/ne.endWin,A=3+Math.round(x*15),w=.92-.62*(1-x)*(1-x);r*=Math.floor(u.bouT/A)%2===0?1:w,i=.18+.82*x*x,a=(1-x)*.14}const c=u.birdX+(Math.random()-.5)*1.2,l=u.birdY+(Math.random()-.5)*1.2;v.save(),v.translate(c,l);const f=Math.sin(e*.21)*.22;v.rotate(f),v.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),v.lineJoin="round";const d=t*1.5,h=v.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,Dn(Yf(),0)),h.addColorStop(.66,Dn(Yf(),(.06*r).toFixed(3))),h.addColorStop(.88,Dn(ix,(.18*r).toFixed(3))),h.addColorStop(1,Dn(ix,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,d,0,7),v.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=u.bouChocs,y=Mi(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);v.fillStyle=vn(.06,.2*r),wi(y),wi(Mi(t*.74,.3,e*.71+4.2,m*1.3),!1),v.fill("evenodd");const b=Mi(t*p,.3+a,e*.85+.6,m,g,f),M=Mi(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);v.fillStyle=vn(.22,.42*r),wi(b),wi(M,!1),v.fill("evenodd"),S6(b,e*.85,m,i,r,1.1),S6(M,e*1.05,-m*1.6,i*.7,.4*r,.6),v.lineCap="round";for(let x=0;x<22;x++){const A=x/22*6.2832+m*.8,w=.5+.5*d3(A,e*.7+x*.13),C=(.86+.04*Math.sin(e*.9+x))*t,L=C+(.1+.12*w)*t,k=.16*Math.sin(e*.6+x*1.7),P=J(w*i,0,1);v.strokeStyle=vn(P,(.1+.3*P)*r),v.lineWidth=.4+.5*w,v.beginPath(),v.moveTo(Math.cos(A)*C,Math.sin(A)*C);const S=A+k,T=(C+L)/2;v.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(A+k*.4)*L,Math.sin(A+k*.4)*L),v.stroke()}qg??=fZ();for(const x of qg){x.a+=x.v*(1+.4*Math.sin(e*.5+x.ph));const A=x.r+.07*Math.sin(e*1.3+x.ph*2),w=J((A-.76)/.4,0,1)*i;v.fillStyle=vn(w,(.22+.55*w)*r),v.beginPath(),v.arc(Math.cos(x.a)*A*t,Math.sin(x.a)*A*t,x.s,0,7),v.fill()}v.restore()}else qg=null;MZ(),AZ(),CZ(),LZ()}function hZ(e,t){const n=u.bouFond;if(n<=0)return;const o=u.bouOn&&!Z()?.85+.15*Math.sin(u.bouPh*1.6):1;v.fillStyle=Dn(Yf(),(.035*n).toFixed(3)),v.fillRect(0,0,e,t);const r=v.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,Dn(E6,0)),r.addColorStop(1,Dn(E6,(.2*n*o).toFixed(3))),v.fillStyle=r,v.fillRect(0,0,e,t)}const pZ={bleue:Ui,rouge:Pu};function mZ(){if(!Z())for(const e of u.nueeGrains){const t=e.cote==="bleue"?u.nueeBleue:u.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));v.fillStyle=Tf(Sn(pZ[e.cote]),Number((ht.grainAlpha*t*n).toFixed(3))),v.beginPath(),v.arc(e.x,e.y,e.r,0,7),v.fill()}}function gZ(){if(!u.bouOn||u.bouFond<.02)return null;const e=v.createRadialGradient(u.birdX,u.birdY,ne.r*.8,u.birdX,u.birdY,ne.chaleurR);return e.addColorStop(0,Dn(y1,.95)),e.addColorStop(.25,Dn(Yf(),.8)),e.addColorStop(.6,Dn(ix,.35)),e.addColorStop(1,Dn(nT,0)),e}function yZ(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function bZ(e){const t=ne.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(J(u.birdX,e.x,e.x+n)-u.birdX)<t}return Math.hypot(e.x-u.birdX,(e.y??0)-u.birdY)<t+20}function xZ(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function vZ(e){const t=e.bouFis;if(!t)return;const n=J((t.t+1)/ne.fisDur,0,1),o=e.w??ge,r=xZ(t.seed);if(v.save(),v.beginPath(),e.t==="couloir")for(const{rect:s}of Os(e,u.height)){const[i,a,c,l]=s;v.rect(i,a,c-i,l-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;v.moveTo(e.x,s-i),v.lineTo(e.x+o,s-i),v.lineTo(e.x+o/2,s-a/2),v.closePath(),v.moveTo(e.x,s+i),v.lineTo(e.x+o,s+i),v.lineTo(e.x+o/2,s+a/2),v.closePath()}v.clip(),v.lineCap="round",v.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,l=t.y;const f=[[c,l]];for(let d=0;d<5;d++)l+=i*a/5*(.6+r()*.8),c=J(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,l]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])v.strokeStyle=vn(h,p),v.lineWidth=d,v.beginPath(),f.forEach(([m,g],y)=>y===0?v.moveTo(m,g):v.lineTo(m,g)),v.stroke()}v.restore()}function MZ(){if(u.bouOnde<0||!u.bouOn||Z())return;const{birdX:e,birdY:t,width:n,height:o}=u,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=u.bouPh,i=ne.r;if(v.save(),v.translate(e,t),v.lineJoin="round",v.lineCap="round",u.bouOnde<ne.ondeImplo){const a=u.bouOnde/ne.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(wi(Mi(f,.08,s*.9,s*.3)),v.strokeStyle=vn(.3+.7*a,.3+.5*a),v.lineWidth=.9+1.3*a,v.stroke(),a>.75){const d=(a-.75)/.25,h=v.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,Dn(cZ,(.85*d).toFixed(3))),h.addColorStop(.5,Dn(Yf(),(.45*d).toFixed(3))),h.addColorStop(1,Dn(nT,0)),v.fillStyle=h,v.beginPath(),v.arc(0,0,i*1.3,0,7),v.fill()}}else{const a=(u.bouOnde-ne.ondeImplo)/ne.ondeExplo,c=1-(1-a)*(1-a)*(1-a),l=i+(r*1.05-i)*c;wi(Mi(l,.1,s*.9,s*.3)),v.fillStyle=vn(.4,.2*(1-a)*(1-a)),v.fill(),v.strokeStyle=vn(1-a*.6,.7*(1-a)),v.lineWidth=1+3*(1-a),v.stroke();const f=1-Math.pow(1-a*.82,3);wi(Mi(i+(r-i)*f,.14,s*1.1+2,-s*.4)),v.strokeStyle=vn(.7,.35*(1-a)),v.lineWidth=.8,v.stroke()}v.restore()}function wZ(e,t){if(e===0){X7(0,0,t);return}v.beginPath(),e===1?(v.moveTo(0,-t),v.lineTo(t*.9,t*.7),v.lineTo(-t*.9,t*.7),v.closePath()):v.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function AZ(){if(u.bouTroph.length){v.save();for(const e of u.bouTroph){const t=e.lache?J(e.life/30,0,1):1;t<=0||(v.save(),v.translate(e.x,e.y),v.rotate(e.rot),wZ(e.forme,e.s),v.globalAlpha=t,v.fillStyle=H,v.fill(),v.fillStyle=vn(1,e.chaud*t),v.fill(),v.restore())}v.restore()}}function CZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){const t=J(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){v.strokeStyle=vn(1,t),v.lineWidth=1.2,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx*2,e.y-e.vy*2),v.stroke();continue}e.k==="cendre"?(v.globalAlpha=.4*Math.min(1,t*2),v.fillStyle=nt):(v.globalAlpha=1,v.fillStyle=vn(t*t*(3-2*t),.9*Math.min(1,t*2))),v.beginPath(),v.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),v.fill()}}v.globalAlpha=1,v.restore()}}function kZ(){if(u.bouParts.length){v.save(),v.lineCap="round";for(const e of u.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;v.strokeStyle=e.rouge?Dn(lZ,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,v.lineWidth=.6+(e.a??.12)*2.5,v.beginPath(),v.moveTo(e.x,e.y),v.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),v.stroke()}v.restore()}}function LZ(){if(u.bouPop<0)return;const e=u.bouPop/fk,t=1-(1-e)*(1-e)*(1-e),n=ne.r+(u.bouPopR*1.05-ne.r)*t;v.save(),v.translate(u.bouPopX,u.bouPopY),v.lineJoin="round",e<.3&&(v.fillStyle=vn(.6,.22*(1-e/.3)),v.beginPath(),v.arc(0,0,n,0,7),v.fill()),wi(Mi(n,.2,u.bouPop*.2,u.bouPop*.05)),v.strokeStyle=vn(1-e,(1-e)*.75),v.lineWidth=1+3*(1-e),v.stroke(),v.restore()}function EZ(){const{braise:e}=u;if(!e)return;v.save();const t=Sn(Oi);v.fillStyle=t;const n=e.noir?[]:Iv(e,Nr);for(const r of n)v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1;const o=e.trem!==void 0&&!Z()?Qk(e.trem,Nr):{dx:0,dy:0};if(v.translate(e.x+o.dx,e.y+o.dy),v.rotate(e.rot),e.noir){const{pas:r,c:s}=JS(e.s),i=r/2+.05;v.beginPath(),s.forEach((a,c)=>{WS(e,c)||v.rect(a.x-i,a.y-i,2*i,2*i)}),v.clip()}nx(t,e.s),v.restore()}function SZ(){const{relic:e}=u;if(!e)return;v.save();const t=Sn(Ya);if(!u.injecting){v.fillStyle=t;for(const r of Iv(e))v.globalAlpha=r.a,v.beginPath(),v.arc(r.x,r.y,r.d,0,7),v.fill();v.globalAlpha=1}const n=e.trem!==void 0&&!Z()?Qk(e.trem):{dx:0,dy:0};v.translate(e.x+n.dx,e.y+n.dy);const o=XK(e.s,e.bob);o>0&&(v.strokeStyle=t,v.lineWidth=Lm,v.beginPath(),v.arc(0,0,o,0,7),v.stroke()),v.restore()}function PZ(){const{ondes:e,motesRejetees:t}=u;if(!(!e.length&&!t.length)){v.save();for(const n of e){const o=n.age/n.vie;v.strokeStyle=Sn(n.teinte),v.lineWidth=1.2*(1-o),v.globalAlpha=n.a*(1-o),v.beginPath(),v.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),v.stroke()}for(const n of t)v.fillStyle=Sn(n.teinte),v.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),v.beginPath(),v.arc(n.x,n.y,n.d,0,7),v.fill();v.restore()}}function TZ(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function DZ(){if(u.shards.length){v.save();for(const e of u.shards){let t=J(e.s/6,.25,1);if(e.a!==void 0&&(t*=J(e.a,0,1)),!(t<=.01)){v.save(),v.translate(e.x,e.y),v.rotate(e.rot),v.globalAlpha=t,v.beginPath();for(const[n,o]of TZ(e).entries())n===0?v.moveTo(o[0],o[1]):v.lineTo(o[0],o[1]);v.closePath(),v.fillStyle=e.col?Wv(e.col):H,v.fill(),v.restore()}}v.restore()}}function RZ(){if(u.pulses.length){v.save(),v.strokeStyle=H,v.lineWidth=1.5;for(const e of u.pulses){if(e.life<=0)continue;const t=e.life/wC;v.globalAlpha=(1-t)*.7,v.beginPath(),v.arc(u.width/2,u.height/2,12+t*80,0,7),v.stroke()}v.restore()}}function BZ(e,t){if(e.length!==0){v.save(),v.fillStyle=t;for(const n of e)v.globalAlpha=J(J(n.fade,0,1)*.8*n.lum,0,1),v.beginPath(),v.arc(n.x,n.y,1.2,0,7),v.fill();v.globalAlpha=1,v.restore()}}let Og=!1;function FZ(){v.globalAlpha=1;for(const e of EJ(u.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>ak(i.glycine??0,i.life/i.maxLife*Q9(i)*ck(Bm,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)v.fillStyle=s(e.arrets[0].s);else{const i=v.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));v.fillStyle=i}v.beginPath(),e.bord.forEach(([i,a],c)=>c?v.lineTo(i,a):v.moveTo(i,a)),v.closePath(),v.fill()}}function $Z(){const e=u.gcPhase,t=e==="retour"?pq(po()):e==="montee"||e==="effondrement"||e==="entree"?O_(u.gcT):0;if(t<=.01)return;const n=zl(Bs(),Ss()),o=ze.lisere.largeur;for(let r=ja;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of u.obs)if(!(a.dead||Ps(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?eT(DM(a)):ja)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&gp(a))!==s)){for(const l of Vj(a,u.height))if(!(l.length<6)){i||v.beginPath(),v.moveTo(l[0],l[1]);for(let f=2;f<l.length;f+=2)v.lineTo(l[f],l[f+1]);v.closePath(),i++}}i&&(v.globalAlpha=ze.lisere.force*t*r/ja,v.lineWidth=s?PM+2*o:2*o,v.strokeStyle=n,v.stroke())}v.globalAlpha=1}function oT(e){if(u.apercu||u.spectateur)return;if(v.globalAlpha=u.injPhase==="blink"?e?1:.2:1,v.fillStyle=H,v.strokeStyle=H,v.lineWidth=1.5,u.injecting&&u.injPhase!=="blink"){v.globalAlpha=1;return}if(IZ()||qZ()){v.globalAlpha=1;return}const t=u.dlLock?u.dlEchelle:1;if(t<=.01){v.globalAlpha=1;return}if(t<1&&!Og){Og=!0,v.save(),v.translate(u.birdX,u.birdY),v.scale(t,t),v.translate(-u.birdX,-u.birdY),oT(e),v.restore(),Og=!1;return}const n=AU();if(u.dlBoule>0||n>0){VZ(u.dlBoule,n);return}let o=!1;if(u.stunTimer>0)o=Math.floor(u.smokeTimer/6)%2===1;else if(u.slowActive&&u.slowTimer<60){const x=Math.max(2,Math.round(u.slowTimer/5));o=Math.floor(u.smokeTimer/x)%2===1}const r=u.rebuildT>0?1-u.rebuildT/xC:1;if(u.rebuildT>0){v.save(),v.fillStyle=H;for(let x=0;x<11;x++){const A=x*.5712+r*.9,w=(1-r)*(30+x*13%18);v.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const C=2.2+x*7%5*.5;v.save(),v.translate(u.birdX+Math.cos(A)*w,u.birdY+Math.sin(A)*w),v.rotate(A+r*3),X7(0,0,C),v.fill(),v.restore()}v.restore()}v.save(),v.translate(u.birdX,u.birdY);const s=Fu();if(v.rotate(s.rot),v.scale(s.sx,s.sy),u.rebuildT>0){const x=r-1,w=.55+.45*(1+2.70158*x*x*x+1.70158*x*x);v.scale(w,w),v.globalAlpha*=Math.min(1,r*1.9)}const i=Z(),a=u.gcPhase==="montee"?rT(u.gcT,i):0,c=u.gcPhase==="montee"?h3(u.gcT,i):0,l=u.gcPremier,f=u.gcT-Ne.relais,d=u.gcPhase==="montee"&&l.noirZephyr.size>0,h=d?x=>(l.noirZephyr.get(x)??1/0)<=f:void 0,p=u.gcPhase==="montee"&&l.noirYeux.size>0,m=p?(x,A)=>(l.noirYeux.get(100*x+A)??1/0)<=f:void 0,g=a>qa||d;g&&(v.save(),$p(v,a,0,0,1,h));const y=PW(s.rot,i);y?(v.beginPath(),O$(s.queue).forEach((x,A)=>{const[w,C]=y(x);A?v.lineTo(w,C):v.moveTo(w,C)}),v.closePath()):Fm(v,s.queue),o?v.stroke():v.fill();const b=u.gcPhase==="montee"&&i?aL(u.gcT):0;if(b>.004&&!o){const x=v.globalAlpha;v.globalAlpha=x*b,v.lineWidth=rM,v.strokeStyle=zl(Bs(),Ss()),v.stroke(),v.globalAlpha=x,v.strokeStyle=H,v.lineWidth=1.5}g&&v.restore();const M=c>qa||p;if(M){v.save();const x=u.gcPhase==="montee"?Mf(u.gcT):0;N7(v,c,BM(x),a2(x),void 0,m)}if(u.stunTimer>0)v.strokeStyle=H,v.lineWidth=1.2,v.beginPath(),v.moveTo(-.5,-7.5),v.lineTo(4.5,-2.5),v.moveTo(-.5,-2.5),v.lineTo(4.5,-7.5),v.moveTo(-.5,2.5),v.lineTo(4.5,7.5),v.moveTo(-.5,7.5),v.lineTo(4.5,2.5),v.stroke();else{u.rebuildT>0&&(v.globalAlpha*=Math.max(0,(r-.58)/.42));const x=u.cueillette!==null&&NW(u.cueillette.age),A=u.gcPhase==="montee",w=A?Mf(u.gcT):rP(i);if(x)oZ();else if(w>.01){const C=A?sT(Rs(u.gcT,i),u.birdX,u.birdY,1,w):lW(...yp(u.lookX,u.lookY),i),L=y?(k,P)=>{const[S,T]=y([k,P],to.yeux);return[S-k,T-P]}:void 0;Md(v,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:et.yeux),C,L)}else{const[C,L]=yp(u.lookX,u.lookY);tT(C,L,s.ouv)}}M&&v.restore(),v.restore(),v.globalAlpha=1}function rT(e,t){return e<xc?ob(Math.max(0,e-Ne.relais),t):ob(e,t)}function h3(e,t){return e<xc?Nw(Math.max(0,e-Ne.relais),t):Nw(e,t)}function IZ(){if(u.gcPhase!=="effondrement"&&u.gcPhase!=="entree")return!1;const e=Z(),t={x:u.birdX,y:u.birdY},n=lM(e),o=AM(u.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&Ng(o,0,o.alpha*(1-o.roule)),o.roule>0&&Ng(o,1,o.alpha*o.roule),!0;const r=u.gcT,s=zl(Bs(),Ss());Q7(v,r,o.x,o.y,o.echelle,u.height,s);const i=FM(r)>.01;return Ng(o,o.roule,o.alpha,rT(r,!1),i),i&&_Z(o,t,n),!0}function _Z(e,t,n){const o=u.gcT,r=Mf(o),s=Fu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),l=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=BM(r).map(([g,y])=>[e.x+g*l*a-y*f*c,e.y+g*l*c+y*f*a]),h=SK(t,n,zN()),p=LG(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=h3(o,!1);m>=Rf||(v.save(),v.globalAlpha=e.alpha,p.forEach((g,y)=>EK(v,g,y,r,m)),v.restore())}function qZ(){if(u.gcPhase!=="retour")return!1;const e=po();if(Z()){const a=mq(e);return a>=1?!1:(a>0&&OZ(u.birdX,u.birdY,a),!0)}if(e>=ln.main)return!1;const t=re.boule,n={x:u.birdX,y:u.birdY},o=Rs(Pe,!1),r=jv(o,o.r,n,u.height,t);if(e>=ln.mue[0]){const a=Math.hypot(n.x-r.x,n.y-r.y);return Ug(n.x,n.y,t,Mq(e),0,Math.sign(n.x-r.x)*a/t),!0}const s=yq(e,o,o.r,n,u.height,t);if(s)return v.save(),v.beginPath(),v.rect(-u.width,-u.height,3*u.width,3*u.height),v.arc(o.x,o.y,o.r,0,Math.PI*2,!0),v.clip("evenodd"),Ug(s.x,s.y,t*s.taille,1,0,0),v.restore(),!0;const i=vq(e,r,n,u.height,t);return i&&Ug(i.x,i.y,t*i.taille,1,i.choc,i.tour),!0}function Ug(e,t,n,o,r,s){const{tasse:i,tour:a,repli:c,yeux:l,rond:f,bond:d,rot:h,sx:p,sy:m}=Ak(o),g=Math.max(r,Math.sin(Math.PI*f)),y=p*(1+Ae.ricochets.choc*g),b=m*(1-Ae.ricochets.choc*.8*g),M=t-d;if(Ck(v,e,M,h,a,-1),v.save(),v.translate(e,M),v.scale(y,b),v.rotate(h),v.fillStyle=H,$v(v,c,n),v.fill(),l>.01){v.save(),v.globalAlpha=l;const x=1-.45*c;v.scale(x,x),Md(v,1-i,0,[u.lookX,u.lookY]),v.restore()}if(v.restore(),f>0){const x=Math.cos(s),A=Math.sin(s);v.save(),v.translate(e,M),v.scale(y/p,b/m),L7(v,0,0,n,[x,-A,0,A,x,0,0,0,1],f),v.restore()}}function OZ(e,t,n){const o=Fu();v.save(),v.globalAlpha=n,v.translate(e,t),v.rotate(o.rot),v.scale(o.sx,o.sy),Fm(v,o.queue),v.fillStyle=H,v.fill();const[r,s]=yp(u.lookX,u.lookY);tT(r,s,o.ouv),v.restore()}function Ng(e,t,n,o=0,r=!1){if(o>=Rf)return;const s=Fu(),i=1-t;v.save(),v.globalAlpha=n,v.translate(e.x,e.y),v.rotate(s.rot*i),v.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),v.scale(e.echelle,e.echelle);const a=o>qa;a&&(v.save(),$p(v,o)),v.fillStyle=H,$v(v,t,zi,s.queue),v.fill(),e.lisere>.004&&(v.globalAlpha=n*e.lisere,v.lineWidth=rM/e.echelle,v.strokeStyle=zl(Bs(),Ss()),v.stroke(),v.globalAlpha=n),a&&v.restore();const c=e.croise||!u.gcTube?0:Uo(u.gcT).entree,l=Mf(u.gcT),f=e.croise?0:h3(u.gcT,!1);c<1&&!r&&f<Rf&&(v.globalAlpha=n*(1-c),f>qa&&(v.save(),N7(v,f,BM(l),a2(l))),Md(v,Math.max(s.ouv,Math.min(1,l*3)),l,sT({x:e.sx,y:e.sy},e.x,e.y,e.regard,l)),f>qa&&v.restore()),v.restore(),c>0&&u.gcTube&&(v.save(),v.globalAlpha=n*c,a&&$p(v,o,e.x,e.y,e.echelle),Km(v,e.x,e.y,zi*e.echelle,{balle:u.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:zl(Bs(),Ss()),liseA:e.lisere}),v.restore())}function sT(e,t,n,o,r){const[s,i]=yp(u.lookX,u.lookY),a=e.x-t,c=e.y-n,l=Math.hypot(a,c)||1;return sP(s,i,a/l*o,c/l*o,r)}function Ih(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const UZ=[-2.05,-1.35,-.7,-.05,.6,1.25],NZ=[-1.75,-.85,.25],QZ=10,jZ=8,GZ=60;function zZ(e,t,n){if(n<=.02)return;const o=u.dlPeurT,r=e+4;v.save(),v.strokeStyle=H,v.lineCap="round",v.lineWidth=1,UZ.forEach((s,i)=>{if((Math.floor(o/jZ)+i)%2===1)return;const a=13+i%2*1.5;v.globalAlpha=.7*n,v.beginPath(),v.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),v.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),v.stroke()}),v.lineWidth=.8,NZ.forEach((s,i)=>{const a=GZ,c=(o+i*a/3)%a,l=c*30/a,f=9+l*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+l*l*.03;v.globalAlpha=n*(1-c/a),v.fillStyle=Ye,v.beginPath(),v.moveTo(d,h-3),v.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),v.quadraticCurveTo(d-1.6,h-.6,d,h-3),v.closePath(),v.fill(),v.stroke()}),v.restore()}function VZ(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:l,sx:f,sy:d}=Ak(e),h=t*(1-o),p=u.dlPeurT,m=u.birdX+(Ih(p*1.3)-.5)*2.4*h,g=u.birdY-c+(Ih(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/QZ),b=Ih(y)*Math.PI*2,M=.55+.45*Ih(y+71),x=[u.lookX+(Math.cos(b)*M-u.lookX)*h,u.lookY+(Math.sin(b)*M-u.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),C=d*(1-.18*A);if(Ck(v,m,g,l,r,u.dlPhase==="teleporte"?-1:1),v.save(),v.translate(m,g),v.scale(w,C),v.rotate(l),v.fillStyle=H,$v(v,s,n),v.fill(),i>.01){v.save(),v.globalAlpha=i;const L=1-.45*s;v.scale(L,L),Md(v,1-o,h,x),v.restore()}v.restore(),zZ(m,g,h),a>0&&L7(v,u.birdX,u.birdY,n*(1+.1*A),u.dlRot,a)}function M2(){const{width:e,height:t}=u;if(v.clearRect(0,0,e,t),RK(e,t),qK(v,e,t)){G4();return}hZ(e,t),kZ(),mZ(),rZ();const n=u.injPhase==="blink"&&Math.floor(u.injT/6)%2===1;n&&(v.globalAlpha=.2),$Z();const o=gZ();for(const r of u.obs){if(r.dead||Ps(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){eZ(r);continue}r.gc&&(v0=DM(r),_l=v0*qS(r),v.globalAlpha=v0);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=Lv(r),c=Ev(r),l=r.tnS??1;v.save(),v.translate(a,c),v.rotate(r.tnR??0),v.scale(l,l),v.translate(-a,-c)}sx(r);const i=r.bouChaud??0;if(i>0||o&&yZ(r)&&bZ(r)){const a=v.globalAlpha;i>0?(g1=vn(i,1),v.globalAlpha=a*i):(g1=o,v.globalAlpha=a*u.bouFond),sx(r),g1=null,v.globalAlpha=a}r.bouFis&&vZ(r),s&&v.restore(),r.gc&&(v0=1,_l=1,v.globalAlpha=1)}v.globalAlpha=1;for(const r of u.eclatsFente)v.globalAlpha=J(r.life/ot.eclatVie,0,1),v.fillStyle=H,v.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);v.globalAlpha=1,u.tn&&nZ(u.tn),u.slowActive&&(v.globalAlpha=.06,v.fillStyle=Sn(Ui),v.fillRect(0,0,e,t),v.globalAlpha=1),u.wipeFlash>0&&(v.fillStyle=`rgba(255,255,255,${u.wipeFlash/6*.85})`,v.fillRect(0,0,e,t)),JK(u.injPhase==="blink",u.injPhase==="blink"&&Math.floor((u.injT+9)/6)%2!==1),PZ(),EZ(),SZ(),VY(v),DZ(),RZ(),v.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",v.textAlign="center";for(const r of u.floats)v.globalAlpha=J(r.life/42,0,1),v.fillStyle=r.col||iF,v.fillText(r.t,r.x,r.y);v.globalAlpha=1,v.textAlign="start",FZ();for(const r of u.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;v.fillStyle=r.porte?Ha:r.pouvoir===void 0?I$(i):Sn(GS(r.pouvoir));const a=r.bulle?MJ(r):1,c=r.life/r.maxLife*a*ck(r.a??Bm,i);if(r.bulle){const l=LJ(c,s),f=v.createRadialGradient(r.x,r.y,0,r.x,r.y,l.rayon);for(const[d,h]of l.arrets)f.addColorStop(d,ak(i,h));v.globalAlpha=1,v.fillStyle=f,v.beginPath(),v.arc(r.x,r.y,l.rayon,0,7),v.fill();continue}v.globalAlpha=c,v.beginPath(),v.arc(r.x,r.y,s,0,7),v.fill()}BZ(u.slowMotes,Sn(Ui)),TX(v),KK(),iZ(),sZ(),Oz(v,e,t),oT(n),ZK(),dZ(),G4(),Jz(v,e,t),Hz(),SX(),Jv(v,Ss()),Yz(v),_K(v,e,t)}const P6=24,T6=8;function JZ(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Be+P6,c=n-Be-P6;for(let l=t*.2;l<=t*.4;l+=T6)for(let f=a;f<=c;f+=T6){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,WZ(p,p.x-s,l,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:l,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function WZ(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Os({...e,x:t},r))a=Math.min(a,HZ(n,o,d));const c=e.cy??0,l=(e.gap??0)/2-Be,f=Math.max(0,Math.abs(o-c)-l);return t>n&&f>0&&(a=Math.min(a,t-n-f/Li*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Be}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Be}function HZ(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Be}let la=null,D6=null;function iT(){if(la)return la;const e=E("tawCanvas");return la=cv(e,(t,n)=>{u.width=t,u.height=n,u.birdX=J(u.birdX,Be,t-Be),u.birdY=J(u.birdY,bn+Be,n-bn-Be)}),VK(la.ctx),u.width=la.width,u.height=la.height,la}const aT=NB(()=>cT());function YZ(){const e=yC(),t=e?performance.now():0;M2(),e?.("vol",performance.now()-t)}function No(){return D6??=ta({step:aT.pas,draw:YZ}),D6}const R6=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function cT(){if(!u.apercu)return r6();const e=R6.map(n=>u[n]),t=r6();return R6.forEach((n,o)=>{u[n]=e[o]}),t}const XZ=40;function KZ(e){y3({garderTenue:!0},!0),w2(),u.apercu=!0,e&&ZZ(e(u.width,u.height)),No().start()}function ZZ({obs:e,allure:t}){u.obs=e.filter(o=>o.x>-80&&o.x<u.width+80),u.currentSpeed=t;let n=-1/0;for(const o of u.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>u.width-70*t&&(u.couloirCD=70);u.spawnTimer=Math.max(u.spawnTimer,(n-u.width+XZ)/t),M2()}function eee(e){if(!u.apercu)return;const t=JZ(u.obs,u.width,u.height,u.currentSpeed,e);u.birdX=t.x,u.birdY=t.y}function tee({garderTenue:e=!1}={}){u.apercu&&(u.apercu=!1,mT(),(ki.actif||m3!==null)&&(bd(u,null),r7()),(!e||!C7())&&w7(),g3(),Nm())}function p3(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function lT(){u.injecting||u.apercu||u.phase!=="play"||(u.phase="paused",No().stop(),v2(),D("tawPauseOverlay")?.classList.add("on"),p3(!0))}function uT(){u.injecting||u.phase!=="paused"||(u.phase="play",D("tawPauseOverlay")?.classList.remove("on"),p3(!1),No().start())}function ax(){u.injecting||u.apercu||(u.phase==="play"?lT():u.phase==="paused"&&uT())}function Ole(){return u.injecting||u.apercu||u.phase!=="play"?!1:(u.phase="paused",No().stop(),v2(),!0)}function Ule(){u.phase==="paused"&&(u.phase="play",No().start())}function Nle(){return u.phase!=="paused"||(u.phase="play",cT(),M2(),u.phase!=="play")?!1:u.injecting?(No().start(),!1):(u.phase="paused",!0)}function Qle(e){aT.regler(e)}let m3=null;function jle(e){m3=e}function nee(){u.apercu||Hv()&&(u.slowActive=!0,u.slowTimer=pv,ZJ())}let b1=0;const oee=["left","top","width","height"];function fT(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function dT(e){for(const t of oee)e.style.removeProperty(t)}function qp(){b1&&window.clearTimeout(b1),b1=0;const e=E("tawStage");e.classList.remove("part","revient"),dT(e)}function ree(){qp();const e=E("tawStage"),t=()=>{qp(),e.classList.remove("show"),w2()};if(!fT(e))return t();e.classList.add("part");const n=av(e);if(!(n>1))return t();b1=window.setTimeout(t,n)}let x1=0;function X0(){x1&&window.clearTimeout(x1),x1=0;const e=E("tawResult");e.classList.remove("part"),dT(e)}function see(){X0();const e=E("tawResult"),t=e.classList.contains("show")&&fT(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=av(e);return n>1?(x1=window.setTimeout(X0,n),!0):(X0(),!1)}const hT="distance",pT="duree",B6={libre:"Vol terminé",jour:"Vol du jour"};function iee(){u.phase="over",u.live=!1,No().stop(),t3(),l2(),u.souffle=0;const e=Math.floor(u.score),t=D("tawFilet");if(E("tawScoreFinal").textContent=`Score ${e}`,ki.actif){const n=ki.finir(e);br("#tawResult .g-over-title").textContent=B6.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${ki.resultat().meilleur}`)}else{const n=V2("zephyr",e);V2(hT,u.progress);const o=Math.floor(u.dureePas/fo);V2(pT,o),Lt.noterVol({duree:o,score:e,distance:u.progress}),br("#tawResult .g-over-title").textContent=B6.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${F0("zephyr")}`)}ree(),X0(),E("tawResult").classList.add("show")}function w2(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function g3(){D("tawStick")?.classList.add("on")}function aee(){No().stop(),Iu(),t3(),l2(),iv(null),K.jour(!1),u.apercu=!1,u.phase="idle",u.live=!1,v2(),qp(),X0(),E("tawStage").classList.remove("show"),E("tawResult").classList.remove("show"),w2()}function mT(){const e=ki.commencer();iv(e??m3),K.jour(e!==null),FB()}function cee(){iv(null)}function y3({garderTenue:e=!1}={},t=!1){const n=see();qp();const o=E("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=iT();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),Iu(),t3(),l2(),t?cee():mT(),C$(),jJ(),zq(),g7(),r7(),u.phase="play",u.live=!0,(!e||!C7())&&w7(),Gr("tawScore",0),Gr("tawSouffle",0),Ld(!1),ji(),DL(),g3(),D("tawPauseOverlay")?.classList.remove("on"),p3(!1)}function gT(){No().start()}function yT(e={}){y3(e),gT()}function lee(){const e=E("tawCanvas").getBoundingClientRect();return{x:e.left+u.birdX,y:e.top+u.birdY}}function uee(){OY(),M2()}function fee(){No().stop(),u.phase="suspended"}function dee(e,t=0,n=0,o=e){HY(),D("tiScoreSlot")?.classList.remove("on"),g7();const r=o?pC(u.mise,n):0;u.mise=0;const s=Math.floor(u.score);u.score+=r,u.souffle=0,e&&u.defisGagnes++,ji(),u.relicTimer=MC,u.invulnTimer=80,u.stunTimer=0,u.rebuildT=0,Rm(),LY(u.birdX,u.birdY,t);const i=Math.round(vC*60);u.tnTimer=Math.max(u.tnTimer,i),u.dlTimer=Math.max(u.dlTimer,i),u.svTimer=Math.max(u.svTimer,i),u.gcA=Math.max(u.gcA,u.flightFrames+i),E("tawStage").classList.add("show"),E("tawResult").classList.remove("show"),g3(),No().stop();const a=t>0?t:0;let c=!1;const l=()=>{c||(c=!0,u.phase="play",u.live=!0,No().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&l()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(u.mult=1,Ld(!1)),!o){d0(0),Gr("tawScore",Math.floor(u.score)),ji(),h();return}u.phase="cashing",u.live=!1;const p=Math.floor(u.score),m=D("tawSouffle");d0(r),m&&mt.suivre(m);const g=t>0?Math.max(200,t-nH):1500,y=performance.now(),b=M=>{const x=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-x,3);Gr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(mt.setValue(w),d0(w),m&&mt.suivre(m),x<1){requestAnimationFrame(b);return}Gr("tawScore",p),mt.setValue(0),d0(0),mt.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let F6=!1;function hee(){if(F6)return;F6=!0,iT(),AL({onDeath:iee,onRelicCaptured:QY,onStake:(t,n,o)=>{w2(),mt.start(t,n),requestAnimationFrame(()=>mt.toEl("tiScoreSlot")),n>1?mt.porterFerveur(d7(t,n)):mt.setMult(o)}}),dX({togglePause:ax,activateSlow:nee,fireTirage:oX}),E("tawAgainBtn").addEventListener("click",()=>yT());const e=E("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),ax()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),uT())}),lv(()=>{u.phase==="play"&&lT()}),Nm()}function pee(e){u.gaugesHeld=e}const Xt={install:hee,start:yT,preparer:y3,envol:gT,placeDeDepart:lee,apercu:KZ,choisirDepart:eee,finApercu:tee,stop:aee,suspend:fee,togglePause:ax,resumeFromInjection:dee,arreterSpectateur:Iu,holdGauges:pee,nameInfo:rX,hideName:uee,features:CL};function Gn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function cx(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const l=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(l,f,d)}const a=r;r=s,s=a}return r[o]}function mee(e,t,n){return n?!!(Gn(e)===n||t.some(o=>Gn(o)===n)||n.length>=4&&(cx(n,Gn(e))<=2||t.some(o=>{const r=Gn(o);return r.length>=4&&cx(n,r)<=2}))):!1}function gee(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function bT(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const yee=5,bee=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function sa(e){return Math.max(1,Math.min(yee,e|0))}function xee(e,t){e&&(t!=null&&(e.textContent=String(t)),Wa(e,"juice-pop"))}function vee(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function b3(e){return e?.querySelector(":scope > .juice-combo")??null}function Jd(e,t,n=!1){if(!e)return;let o=b3(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=sa(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Wa(o,"bump"),n&&Wa(o,"shake")}function xT(e,t){b3(e)?.classList.toggle("warn",t)}function Ec(e){const t=b3(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function Mee(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function Sc(e){const t=e.combo??0,n=sa(t);if(e.scoreEl&&e.scoreValue!=null&&xee(e.scoreEl,e.scoreValue),e.host&&Jd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&vee(o,r,s);const i=bee.find(a=>a.at===t);i&&Mee(i.label)}let Qg=null;function vT(){return Qg??=sv(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw Qg=null,e}),Qg}const wee=`[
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
]`,Aee=`{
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
}`,Cee=`{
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
`,Rr=JSON.parse(wee),kee=JSON.parse(Aee),Lee=JSON.parse(Cee);function MT(e){return kee[e]??null}function Eee(e){return Lee[e]??null}function M0(e){return e!==""&&e!=="—"}function See(e){return M0(e)?e.split(" et "):[]}const $6={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function Pee(e,t){return $6[e.kind]===$6[t.kind]}function I6(e,t){return Gn(e.title)===t||e.accepted.some(n=>Gn(n)===t)}function Tee(e,t,n){return mee(e.title,e.accepted,t)?I6(e,t)?!0:!n.some(o=>o!==e&&I6(o,t)):!1}function Pc(e,t){E(e).addEventListener("click",()=>{K.active||t()})}const Op=new Set;function wT(e){return Op.add(e),()=>Op.delete(e)}function Gle(e){for(const t of Op)e?t.figer():t.rendre()}function zle(){for(const e of[...Op])e.ecouler()}function Wd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function l(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(l)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(l))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(l))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return wT({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const jg=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],Dee=["1","2","3","4","5","6","7","8","9","0"],Ree=["W","X","C","V","B","N","'","-"],x3="⌫",_6="123",Bee="ABC";function Fee(e,t){return t===x3?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function zc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===x3&&n.setAttribute("aria-label","Effacer"),n}function _h(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function AT(e,t){const n=_h(jg[0].map(c=>zc(c))),o=zc(_6,"large");e.append(n,_h(jg[1].map(c=>zc(c))),_h([...Ree.map(c=>zc(c)),zc(x3,"large")]),_h([o,zc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?Dee:jg[0];Array.from(n.children).forEach((l,f)=>{const d=c[f];l.dataset.k=d,l.textContent=d}),o.textContent=r?Bee:_6};e.addEventListener("click",c=>{const l=c.target?.closest(".g-touche");if(!l||t.disabled)return;if(l===o){s();return}const f=l.dataset.k;if(f==null)return;const d=Fee(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(xd),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const $ee="(orientation: landscape) and (max-height: 500px)",zr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},CT=42,Iee=24,ql=e=>Math.min(1,Math.max(0,e)),lx=e=>e*e*(3-2*e),kT=e=>1-(1-e)**3;function Ta(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function LT(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function ET(){return matchMedia($ee).matches}function _ee(e,t,n,o=zr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return ql((e-t*s)/r)}function qee(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,CT-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function ST(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function PT(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function v3(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function Oee(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function TT(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/zr.duree):Math.max(n,t-c/zr.retour)},i=ta({step(){return s(1e3/fo),t!==n},draw:r}),a=c=>{n=c,LT()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){ET()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*zr.retour):0,pas(c){s(c),r()}}}function Uee(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:Ta(e,s,1)*t,y:Ta(e,s,2)*n,rayon:n*.5+Ta(e,s,4)*n*.45,retard:Ta(e,s,3)*.32}))}function Nee(e,t){const{style:n}=e.el;if(t<=0){DT(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-lx(ql((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(zr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),v3(n);return}n.filter=`blur(${(lx(ql(t*1.7))*zr.flou).toFixed(2)}px)`,PT(n,ST(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*kT(ql((t-o.retard)/.62))}))))}function DT(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),v3(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function RT(e,t){let n=[];return TT({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=qee(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],l=document.createElement("i");l.className="eau-tache",l.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return l.style.left=`${c.x-f}px`,l.style.top=`${c.y-d}px`,l.style.width=`${f*2}px`,l.style.height=`${d*2}px`,l.style.opacity="0",o.appendChild(l),a.dataset.eau="",{el:a,eau:l,taches:Uee(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>Nee(r,_ee(o,s,n.length)))},rendre(){for(const o of n)DT(o),o.eau.remove();n=[]}})}function Qee(e,t,n=Iee){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+Ta(f,d,7)*.4)*a,p=r+(f+.3+Ta(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const l=Math.ceil(c.length/n);return c.filter((f,d)=>d%l===0)}function jee(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function Gee(e,t){let n=null,o=[];return TT({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,l=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/l,h=Math.max(r[2],r[3])/7*d,p=Qee(r,jee(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,CT-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+Ta(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-zr.ecart);n.style.opacity=(1-lx(ql((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(zr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),PT(n.style,ST(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*kT(ql((r-i.d*zr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),v3(n.style),delete n.dataset.eau),n=null,o=[]}})}const Up=new WeakMap;function BT(e){const t=Up.get(e);t!==void 0&&clearTimeout(t),Up.delete(e)}function FT(e){BT(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function A2(e,t=!1){BT(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!ET()||LT()){e.classList.remove("part"),ae(e);return}e.classList.add("part"),Up.set(e,setTimeout(()=>{Up.delete(e),e.classList.remove("part"),ae(e)},zr.listePart))}const zee={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function Vee(e,t,n,o=Math.random){const r=zee,s=[],i=(l,f,d,h,p)=>s.every(m=>l+d+p<=m.x||m.x+m.w+p<=l||f+h+p<=m.y||m.y+m.h+p<=f),a=(l,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(l+d,m.x+m.w)-Math.max(l,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(l,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(l+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(l=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-l.w-2*r.marge),y=r.marge+o()*Math.max(1,n-l.h-2*r.marge);if(!i(g,y,l.w,l.h,p))continue;h++;const b=c(g,y,l);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-l.w-2*r.marge)/6),g=Math.max(12,(n-l.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-l.h-r.marge;b+=g)for(let M=r.marge;M<=t-l.w-r.marge;M+=m){if(i(M,b,l.w,l.h,r.ecartMin)){f={x:M,y:b};break e}const x=a(M,b,l.w,l.h);x<y&&(y=x,f={x:M,y:b})}}return s.push({...f,w:l.w,h:l.h,rang:l.rang}),f})}const qh=2e4,$T=45e3,q6=4e3,O6=.45,Jee=2400,Wee=2600,Hee=3800,Yee=2e3,Xee=2400,Kee=[0,.2,.4,.55,.7];let C2=!1,da=[],wr=null,K0=0,bs=0,lo=!1,Z0=0,is=0,ef=3,Np=0,ar=!1,Or=0,Qp=!0,M3=0,Ze=!1,Ai=[],jp=0,oi=0,ux=[],k2=[],Xf=0,ri=[];const Gp=new Set,lc=RT(()=>E("stage"),()=>ri.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function Zee(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function ete(){const e=Ze?Kee[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,M3/8);return{cap:O6-(O6-.2)*e,start:q6+(8e3-q6)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function tte(){if(Ze){const t=Rr.filter(n=>n.tier===K.level);return R1("pixele",t.length?t:Rr,n=>n.title)}da.length||(da=nn(Rr.map((t,n)=>n)));let e=da.pop();return wr&&Rr[e].title===wr.title&&da.length&&(da.unshift(e),e=da.pop()),Rr[e]}function nte(e){const t=E("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=Vee(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const ote=/[a-z0-9\u00c0-\u024f]/i;function IT(e){return ote.test(e)}function rte(e){const t=[...e].map(IT),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=nn(n.filter(i=>!o(i)));return r.concat(s)}function ste(e,t){return t>0&&e>=t?1:0}function ite(e){ux=[...e].map(n=>({ch:n,letter:IT(n)})),k2=rte(e),Xf=0;const t=E("amask");t.style.setProperty("--mask-n",String(ux.length)),t.classList.remove("rate")}function fx(){const e=new Set(k2.slice(0,Xf)),t=E("amask");ae(t),ux.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function ate(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),Gp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);Gp.add(a)})}function _T(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function w3(){for(const e of Gp)clearInterval(e);Gp.clear()}function cte(e){const t=document.createElement("span");t.className="flag";const n=Eee(e);return n?(t.innerHTML=n,t):(vT().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function lte(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=MT(e.val)??"";else if(e.kind==="pays")t.append(...See(e.val).map(cte),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?bT(n):n}return t}function tf(){wr=tte();const e=wr;cancelAnimationFrame(bs),lo=!0,E("result").textContent="",E("result").className="result";const t=E("answer");t.value="",t.disabled=!1,E("go").disabled=!1,E("go").textContent="Valider",uc(),lc.oublier(),t.focus(),ite(e.title),fx();const n=gee(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(M0),r=[];n.forEach((y,b)=>{const M=n.length>1?Jee*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:Wee}),M0(e.year)&&r.push({kind:"year",val:e.year,at:Hee}),M0(e.studio)&&r.push({kind:"studio",val:e.studio,at:Yee}),MT(e.title)&&r.push({kind:"motif",val:e.title,at:Xee}),M0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=qh-6e3,a=nn(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),w3();const c=E("stage");ae(c),ri=[{kind:"categorie",val:bT(e.kind),at:0},...a].map(y=>{const b=lte(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),nte(ri);const f=ete(),d=Ze?0:Math.floor(k2.length*f.cap);let h=!1;K0=performance.now();let p=0,m=K0;const g=y=>{if(oi){m=y,bs=requestAnimationFrame(g);return}const b=y-K0,M=Math.min(1,b/qh),x=lc.enCours();x||(p+=y-m),m=y;let A=0;Ze?A=qT(y):E("timebar").style.width=`${100-M*100}%`;const w=E("score").parentElement;if(xT(w,lo&&(Ze?A:M)>.82&&is>=2),!x)if(b>=qh-f.finalWin){if(!h){h=!0;for(const k of ri)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&_T(k.el,k.val)}}else for(const k of ri)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+Zee(k.kind)*f.flashMul,k.kind==="year"&&ate(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const C=p-f.start,L=Ze?ste(ri.filter(k=>k.shown).length,ri.length):C<=0?0:Math.min(d,Math.floor(d*Math.min(1,C/(qh-f.start))));if(L>Xf&&(Xf=L,fx()),Ze?A>=1:M>=1){lu(!1);return}lo&&(bs=requestAnimationFrame(g))};bs=requestAnimationFrame(g)}function qT(e){const t=Math.min(1,(e-jp)/$T);return E("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function OT(e){!oi&&qT(e)>=1||(bs=requestAnimationFrame(OT))}function U6(){if(Or=0,Ze&&K.ecoule){ar=!0,E("go").disabled=!0,px();return}tf()}function lu(e){if(!wr)return;const t=wr;lo=!1,cancelAnimationFrame(bs);const n=e&&lc.enCours();uc(e);const o=e?0:lc.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:E("answer")),e&&(Lt.reconnaitre("pixele",t.title),Lt.mesurer("pixele",Math.round(performance.now()-K0)));const r=E("score").parentElement;xT(r,!1);let s=!1;const i=E("answer");i.disabled=!0,e&&(i.value=""),E("go").disabled=e||Ze,e||(E("go").textContent="Suivant"),w3();for(const a of n?[]:ri)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&_T(a.el,a.val);if(Xf=k2.length,fx(),E("amask").classList.toggle("rate",!e),Ze||(E("timebar").style.width="0%"),e){is++;const c=100*(Ze?1:sa(is));Z0+=c,M3++,is>Np&&(Np=is),Sc({scoreEl:E("score"),scoreValue:Z0,gain:c,host:r,combo:is,perfect:!0}),E("result").className="result bad",ae(E("result")),Ze&&(Ai.push(!0),hx(),Cs(Ai)&&(ar=!0,E("go").disabled=!0,px())),ar||(Or=setTimeout(U6,o+Xl))}else is=0,Ec(r),ef--,Ns("aLives",ef,Ze?Nt:3),E("result").className="result bad",ae(E("result")),Ze?(Ai.push(!1),hx(),s=Cs(Ai)||K.ecoule,s||(Or=setTimeout(U6,o+Ds))):s=ef<=0;E("score").textContent=String(Z0),E("streak").textContent=String(is),Ze&&!ar&&!s&&(bs=requestAnimationFrame(OT)),s&&(ar=!0,E("go").disabled=!0,Or=setTimeout(()=>{Or=0,px()},o+Ds))}function dx(e){if(!lo||!wr)return;const t=Gn(e);if(t){if(Tee(wr,t,Rr)){lu(!0);return}lu(!1)}}let Bi=[],Yo=-1;function uc(e=!1){A2(E("sug")),Bi=[],Yo=-1,e||lc.fermer()}function UT(){const e=E("sug");ae(e),Bi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Yo&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function ute(){const e=Gn(E("answer").value),t=wr;if(!lo||!t||e.length<1){uc();return}if(Bi=Rr.filter(n=>Pee(n,t)&&Gn(n.title).includes(e)).slice(0,6),!Bi.length){uc();return}Yo=-1,UT(),FT(E("sug")),lc.ouvrir()}function N6(e){const t=Bi[e];t&&(E("answer").value=t.title,uc(!0),dx(t.title))}function hx(){const e=D("aRemain");if(!e)return;if(!Ze){e.style.display="none";return}const t=yc(Ai);e.textContent=bc(t),e.style.display="",K.showDiamonds(t)}function px(){ar=!0,lo=!1,cancelAnimationFrame(bs),E("go").disabled=!0,E("answer").disabled=!0;const e=Ze&&!K.ecoule&&Su(Ai);kc("aOver",e);const t=E("aOverSub");ae(t),Ze?(K.report(e),E("aOverScore").textContent=`${Ai.filter(Boolean).length} / ${ea}`,t.style.display="none"):(E("aOverScore").textContent=`Score ${Z0}`,t.style.display="",t.append(`Série max ${Np}`)),Ze||E("aPlay").classList.add("aend"),E("aOver").classList.add("show")}function NT(){Or&&clearTimeout(Or),Or=0}function QT(){NT(),Ze=K.active,Ai=[],Z0=0,is=0,M3=0,ef=Ze?Nt:3,Np=0,ar=!1,E("score").textContent="0",E("streak").textContent="0",Jd(E("score").parentElement,0),Ns("aLives",ef,Ze?Nt:3),E("aOver").classList.remove("show"),E("aPlay").classList.remove("aend"),E("go").disabled=!1,E("answer").disabled=!1,da=[],lo=!1,E("result").textContent="",E("result").className="result",hx()}function mx(){C2=!0,QT(),Qp=!1,E("aIntro").classList.remove("show"),E("aPlay").style.display="",jp=performance.now(),tf()}function fte(){C2=!0,Qp=!0,QT(),E("aPlay").style.display="none",E("aIntro").classList.add("show")}function dte(){NT(),C2=!1,lo=!1,cancelAnimationFrame(bs),w3(),uc(),A2(E("sug"),!0),lc.oublier(),E("aOver").classList.remove("show"),E("aPlay").classList.remove("aend")}let Q6=!1;function hte(){if(Q6)return;Q6=!0;const e=E("answer");e.addEventListener("input",ute),AT(E("aClavier"),e),E("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&N6(Number(n.dataset.i))}),E("go").addEventListener("click",()=>{ar||Qp||Or||(lo?e.value.trim()?dx(e.value):lu(!1):tf())}),E("aGoBtn").addEventListener("click",mx),Pc("aOverAgain",mx),kr(t=>{if(!C2)return!1;if(Or)return t.key==="Enter";if(ar)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(Qp)return!1;const n=E("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Yo+=t.key==="ArrowDown"?1:-1,Yo<0&&(Yo=Bi.length-1),Yo>=Bi.length&&(Yo=0),e.value=Bi[Yo].title,UT(),!0):t.key==="Escape"?(uc(),!0):t.key!=="Enter"?!1:n&&Yo>=0?(t.preventDefault(),N6(Yo),!0):lo?(e.value.trim()?dx(e.value):tf(),!0):(tf(),!0)},{section:"game",allowWhileTyping:!0})}function pte(){ar||!lo||!wr||lu(!1)}function mte(){ar||!lo||!wr||lu(!0)}wT({figer(){Ze&&!oi&&(oi=performance.now())},rendre(){if(!oi)return;const e=performance.now()-oi;oi=0,K0+=e,jp+=e},ecouler(){if(!Ze)return;oi=0,jp=performance.now()-$T-1}});const gte={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:fte,stop:dte,begin:mx,passer:pte,reussir:mte},Hd=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],yte=Hd.length,A3=3,jT=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],gx=jT.length,bte=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],j6={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},xte=4e4;let w0=0,Da=1,zp=A3,Aa=0,gt=!1,Ci=[],mr=2,fi=2,Ga=[],$s=[],cr=0,yt="idle",GT=0;const Vp=new Set;function C3(e,t){const n=setTimeout(()=>{Vp.delete(n),e()},t);Vp.add(n)}function _u(){for(const e of Vp)clearTimeout(e);Vp.clear()}const L2=Wd({fillId:"mtimeFill",duration:xte,onExpire:()=>{!gt||yt==="over"||xx(!1)}}),zT=e=>jT[Math.min(e,gx)-1];function vte(e){const t=zT(e)[2];return e<=gx?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-gx)))}const G6=e=>25*e;function Mte(e){const t=K.level,n=bte[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function wte(e){return md([...Array(Hd.length).keys()]).slice(0,e)}const Gg=e=>`var(${Hd[e].jeton})`;function yx(){const e=E("mhud");ae(e);const t=yc(Ci);if(gt){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=bc(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),Ns("mLives",zp,gt?Nt:A3),gt&&K.showDiamonds(t)}function Ate(){const e=E("mgrid");ae(e),e.style.gridTemplateColumns=`repeat(${fi},1fr)`,e.style.width=j6[fi]??j6[4];for(let t=0;t<mr;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{yt==="recall"&&(cr=t,Hi())}),e.appendChild(n)}}function Hi(){Array.from(E("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),yt==="observe"){t.style.backgroundColor=Gg(Ga[n]);return}if(yt==="reveal"){t.style.backgroundColor=Gg(Ga[n]),$s[n]===Ga[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=$s[n];t.style.backgroundColor=r>=0?Gg(r):"transparent",yt==="recall"&&n===cr&&t.classList.add("m-cur")})}function Cte(){const e=E("mswatches");ae(e),Hd.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>WT(n)),e.appendChild(o)})}function VT(e){for(const t of uo("#mswatches button"))t.disabled=e}function bx(){_u();const e=gt?Mte(Math.min(Ci.length,2)):zT(Da);mr=Math.min(e[0],yte),fi=e[1],Ga=wte(mr),$s=new Array(mr).fill(-1),cr=0,yt="idle",Ate(),yx(),Hi(),E("mrecall").classList.add("hidden"),E("mresult").classList.remove("show"),E("mstartBtn").classList.add("hidden"),ae(E("mbanner")),C3(JT,950)}function JT(){if(E("mstartBtn").classList.add("hidden"),yt="observe",GT=performance.now(),Hi(),ae(E("mbanner")),gt){const e=E("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}C3(E2,vte(Da))}function z6(){yt==="observe"&&(E("mstartBtn").classList.add("hidden"),E2())}function E2(){yt="recall",$s=new Array(mr).fill(-1),cr=0,E("mrecall").classList.remove("hidden"),E("mvalidBtn").disabled=!1,VT(!1),ae(E("mbanner")),Hi()}function WT(e){yt==="recall"&&($s[cr]=e,cr=Math.min(mr-1,cr+1),Hi())}function Jp(){if(yt!=="recall")return;yt="reveal",E("mvalidBtn").disabled=!0,VT(!0);let e=0;for(let r=0;r<mr;r++)$s[r]===Ga[r]&&e++;Hi();const t=e===mr;t&&Lt.mesurer("memoire",Math.round(performance.now()-GT));const n=Ga.findIndex((r,s)=>$s[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:E("mgrid").children[n]??null);const o=E("mhud");if(t){w0++;const r=G6(Da)*e*(gt?1:sa(w0));Aa+=r,E("mtotal").textContent=String(Aa),Sc({scoreEl:E("mtotal"),scoreValue:Aa,gain:r,host:o,combo:w0,perfect:!0})}else w0=0,Aa+=G6(Da)*e,E("mtotal").textContent=String(Aa),Ec(o),zp--,yx();if(gt&&(Ci.push(t),yx()),!t){const r=E("mbanner");ae(r);const s=document.createElement("b");s.textContent=`${e}/${mr}`,r.append(s," cases")}gt&&Cs(Ci)&&L2.pause(),C3(()=>{if(gt){if(Cs(Ci)){xx(Su(Ci));return}Da++,bx();return}if(zp<=0){xx(!1);return}t&&Da++,bx()},t?Xl:Ds)}function xx(e){_u(),L2.stop(),yt="over",gt||(E("mrecall").classList.add("hidden"),E("mstartBtn").classList.add("hidden"),ae(E("mbanner"))),kc("mresult",e),gt?(K.report(e),E("mgain").textContent=`${Ci.filter(Boolean).length} / ${ea}`):E("mgain").textContent=`Total ${Aa} points`,E("mroundName").textContent="",gt||E("mPlay").classList.add("mend"),E("mresult").classList.add("show")}function HT(){_u(),gt=K.active,Ci=[],Da=gt?5:1,zp=gt?Nt:A3,Aa=0,w0=0,Jd(E("mhud"),0),E("mtotal").textContent="0",E("mPlay").classList.remove("mend"),E("mPlay").classList.toggle("mdefi",gt),E("mresult").classList.remove("show"),Cte(),E("mswatches").classList.remove("hidden"),bx(),L2.start(gt)}function kte(){E("mPlay").style.display="none",E("mTotalWrap").style.display="none",E("mIntro").classList.add("show")}function Lte(){_u(),L2.stop(),yt="idle",E("mrecall").classList.add("hidden");const e=E("mswatches");e.classList.add("hidden"),ae(e),E("mresult").classList.remove("show"),E("mPlay").classList.remove("mend")}function YT(){E("mIntro").classList.remove("show"),E("mPlay").style.display="",HT()}let V6=!1;function Ete(){V6||(V6=!0,E("mstartBtn").addEventListener("click",()=>{gt?z6():JT()}),E("mvalidBtn").addEventListener("click",Jp),Pc("mnextBtn",HT),E("mGoBtn").addEventListener("click",YT),kr(e=>{if(gt&&yt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),z6(),!0;if(yt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(mr/fi);let o=Math.floor(cr/fi),r=cr%fi;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(fi-1,r+1));const s=o*fi+r;return s<mr&&(cr=s),Hi(),!0}if(t==="Enter")return e.preventDefault(),Jp(),!0;if(t==="Backspace")return e.preventDefault(),$s[cr]=-1,Hi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Hd.length&&(e.preventDefault(),WT(n-1)),!0}return!1},{section:"memoire"}))}function Ste(){!gt||yt==="over"||yt==="reveal"||(_u(),E("mstartBtn").classList.add("hidden"),yt!=="recall"&&E2(),Jp())}function Pte(){!gt||yt==="over"||yt==="reveal"||(_u(),E("mstartBtn").classList.add("hidden"),yt!=="recall"&&E2(),$s=[...Ga],Jp())}const Tte={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:kte,stop:Lte,begin:YT,passer:Ste,reussir:Pte};let zg=null;function XT(){return zg??=sv(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw zg=null,e}),zg}function Dte(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const Rte=1.5,Bte=1.04;function Fte(e){const[t,n,o,r]=e,s=k3(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function k3(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*Rte,Math.max(t,n)*Bte)}const $te=.1,Ite=.1,J6=new WeakMap;function KT(e){let t=J6.get(e);return t||(t=_te(e.d),J6.set(e,t)),t}function _te(e){const t=qte(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*$te),r=W6(o.map(c=>c.boite)),s=Nte(r),i=k3(r)*Ite,a=t.filter(c=>o.includes(c)||Qte(c.boite,s)||jte(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:W6(a.map(c=>c.boite))}}function qte(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),l=(a?0:r)+(i[1]??0);o=c,r=l;const f=[[c,l]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,l+=i[p+1]??0,f.push([c,l]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=l),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:Ute(f),aire:Ote(f)})}return t}function Ote(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function Ute(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function W6(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function Nte(e){const[t,n,o,r]=e,s=k3(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function Qte(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function jte(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const ZT=["contour","drapeau","capitale"],eD=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),Gte=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function zte(e){return ZT.filter(t=>!(t==="capitale"&&eD.has(e.fr))&&!(t==="drapeau"&&Gte.has(e.fr)))}function Vte(){const e=new URLSearchParams(location.search).get("forme");return ZT.find(t=>t===e)??null}function Jte(e,t=qe){const n=zte(e),o=Vte();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function Wte(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return eD.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const H6=2,Hte=4;function Yte(e,t,n){const o=Gn(e);if(!o)return null;const r=t.find(c=>Gn(c.fr)===o);if(r)return r;if(o.length<Hte)return null;const s=c=>cx(o,Gn(c.fr));if(n&&s(n)<=H6)return n;let i=null,a=H6+1;for(const c of t){const l=s(c);l<a&&(i=c,a=l)}return i}const L3=[1e3,750,500,300,150],Xte=45e3,Y6="http://www.w3.org/2000/svg";let A0=0,Mn=null,Ms=0,An=!1,uu=0,nf=0,E3=[],X6=null,fu=3,Ra=0,qo=!1,Ie=!1,fc=[],Yr=!1,tD=0,Do=[],Wp=new Map,nD={},vx=0;const Hp=new Set;function Yp(e,t){const n=setTimeout(()=>{Hp.delete(n),e()},t);Hp.add(n)}function oD(){for(const e of Hp)clearTimeout(e);Hp.clear()}const S3=Wd({fillId:"ctimeFill",duration:Xte,onExpire:()=>Kte()});function Kte(){!Ie||qo||!Mn||(An=!0,qo=!0,E("canswer").disabled=!0,E("cgo").disabled=!0,Yi(),P3(Mn.fr,!0,!0),Ec(br("#carte .g-hud")),Yp(()=>{Yr||P2()},Ds))}function Mx(){return br("#carte .g-hud")}function S2(){E("cHudTotal").textContent=String(uu),E("ctotal").textContent=String(uu),Ns("cLives",fu,Ie?Nt:3)}function rD(){const e=D("cRemain");if(!e)return;if(!Ie){e.style.display="none",e.textContent="";return}const t=yc(fc);e.textContent=bc(t),e.style.display="block",K.showDiamonds(t)}function Zte(e){return Yte(e,Do,Mn)}function P3(e,t,n=!1){const o=E("cmask");ae(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let hs=[],Xo=-1,sD=null;const Yd=Gee(()=>E("cshape").querySelector("svg"),()=>sD),Xd=RT(()=>E("cshape"),()=>Array.from(E("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Yi(e=!1){A2(E("csug")),hs=[],Xo=-1,!e&&(Yd.fermer(),Xd.fermer())}function iD(){const e=E("csug");ae(e),hs.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Xo&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function ene(){const e=Gn(E("canswer").value);if(!Ie||An||e.length<1){Yi();return}if(hs=Do.filter(t=>Gn(t.fr).includes(e)).slice(0,6),!hs.length){Yi();return}Xo=-1,iD(),FT(E("csug")),Yd.ouvrir(),Xd.ouvrir()}function r0(e){if(!Ie||An)return;const t=Zte(e);t&&T3(t===Mn)}function T3(e){Yi(e),An=!0;const t=E("canswer");t.disabled=!0,e&&(t.value=""),E("cgo").disabled=!0,e?Kp(!0,L3[Ms]):(fu--,S2(),Kp(!1,0))}function tne(){const e=Wp.get(K.level)??[];return R1("carte",e.length?e:Do,t=>t.fr)}function aD(){const e=E("cstages");ae(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Ms&&(r.className="on"),e.appendChild(r)}const t=E("chint");ae(t);const n=document.createElement("b");n.textContent=String(L3[Ms]),t.append(n," pts en jeu")}function nne(e){const t=E3[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),E("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function K6(e){const t=E("cchoices");ae(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>cne(n,o)),t.appendChild(o)}}function one(){if(!Mn)return;const e=Mn;if(Ie){const o=Wp.get(e.tier)??[];let r=nn(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=nn(Do.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}K6(nn([e,...r]));return}const t=Ra<=6?4:Ra<=9?5:6;let n;if(Ra<=3)n=nn((Wp.get(e.tier)??[]).filter(o=>o!==e));else{let o=nn(Do.filter(r=>r!==e&&r.cont===e.cont));if(Ra>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(nn(Do.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(nn(Do.filter(o=>o!==e&&!n.includes(o))))),K6(nn([e,...n.slice(0,t-1)]))}function rne(e){const t=KT(e),[n,o,r,s]=t.vb;sD=t.vb;let i;if(Ie)i=Fte(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=E("cshape");ae(a);const c=document.createElementNS(Y6,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const l=document.createElementNS(Y6,"path");l.setAttribute("d",t.d),c.appendChild(l),a.appendChild(c)}function sne(e){const t=E("cshape");ae(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(nD[e.fr]??"")}`,t.appendChild(n)}function ine(e){const t=E("cshape");ae(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function ane(e,t){Yd.oublier(),Xd.oublier(),t==="drapeau"?sne(e):t==="capitale"?ine(e):rne(e)}function cD(){const e=E("cmoreBtn").parentElement;e&&(e.style.visibility=nf<E3.length?"":"hidden")}function Xp(){if(An=!1,Ms=0,nf=0,Ra++,Ie)Mn=tne();else do Mn=bF(Do);while(Do.length>1&&Mn.fr===X6);const e=Mn;X6=e.fr;const t=Jte(e);if(E3=Wte(e,t),ane(e,t),tD=performance.now(),ae(E("cclues")),aD(),Ie){P3(e.fr,!1),Yi(),ae(E("cchoices"));const o=E("canswer");o.value="",o.disabled=!1,E("cgo").disabled=!1,Yp(()=>{!Yr&&Ie&&!An&&o.focus()},60)}else one();E("cresult").classList.remove("show");const n=E("cmoreBtn").parentElement;n&&(n.style.display=""),cD(),E("cnextBtn").textContent="Suivant",S2()}function lD(){if(!(Ms>=4)){for(Ms++,aD();nf<Ms;)nne(nf),nf++;cD()}}function cne(e,t){if(!An){if(e===Mn){An=!0,t.classList.add("right");for(const n of Array.from(E("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;Kp(!0,L3[Ms]);return}t.classList.add("wrong"),t.disabled=!0,fu--,S2(),fu<=0||Ms>=4?(An=!0,Kp(!1,0)):lD()}}function Kp(e,t){if(!Mn)return;const n=Mn,o=e?0:Math.max(Yd.retourRestant(),Xd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(Lt.reconnaitre("carte",n.fr),Lt.mesurer("carte",Math.round(performance.now()-tD))),!Ie&&!e){const i=E("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Ie&&P3(n.fr,!0,!e),!e&&!Ie)for(const i of Array.from(E("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Ie||(A0++,r=t*sa(A0)):A0=0,uu+=r,S2(),e?Sc({scoreEl:E("cHudTotal"),scoreValue:uu,gain:r,host:Mx(),combo:Ie?0:A0,perfect:!0}):Ec(Mx()),Ie){fc.push(e),rD(),qo=Cs(fc),Yp(()=>{Yr||(qo?P2():Xp())},o+(e?Xl:Ds));return}if(e){Yp(()=>{Yr||Xp()},o+Xl);return}E("cverdict").textContent="raté",E("canswerName").textContent=n.fr,E("canswerName").classList.add(UN);const s=E("cgain");ae(s),s.className="pts",fu<=0&&(qo=!0,E("cnextBtn").textContent="Voir le score"),E("cresult").classList.add("show")}function P2(){S3.stop(),oD(),Ie||E("cresult").classList.remove("show");const e=Ie&&!K.ecoule&&Su(fc);kc("cOver",e),Ie?(K.report(e),E("cOverScore").textContent=`${fc.filter(Boolean).length} / ${ea}`,ae(E("cOverSub"))):(E("cOverScore").textContent=`Total ${uu} points`,E("cOverSub").textContent=`${Ra} pays affrontés`),E("cOver").classList.add("show")}function wx(){Ie=K.active,fc=[],Yr=!1,fu=Ie?Nt:3,uu=0,Ra=0,qo=!1,A0=0,E("cOver").classList.remove("show"),E("cPlay").classList.toggle("cdefi",Ie),E("cTotalWrap").style.display=Ie?"none":"",Yi();const e=E("canswer");e.value="",e.disabled=!1,E("cgo").disabled=!1,ae(E("cmask")),rD(),Jd(Mx(),0),Xp(),S3.start(Ie)}function uD(){return Promise.all([XT(),vT()]).then(([e,t])=>{Do.length||(Do=e,Wp=Dte(e),nD=t)})}function fD(){if(E("cIntro").classList.remove("show"),E("cPlay").style.display="",E("cTotalWrap").style.display="",Do.length){wx();return}const e=++vx;Ie=K.active,fc=[],Mn=null,qo=!1,Yr=!1,An=!0,uD().then(()=>{e===vx&&!Yr&&!qo&&wx()},()=>{})}function lne(){E("cPlay").style.display="none",E("cTotalWrap").style.display="none",E("cIntro").classList.add("show")}function une(){An=!0,Yr=!0,vx++,Yi(),A2(E("csug"),!0),Yd.oublier(),Xd.oublier(),S3.stop(),oD(),E("cOver").classList.remove("show"),E("cresult").classList.remove("show")}let Z6=!1;function fne(){if(Z6)return;Z6=!0;const e=E("canswer");e.addEventListener("input",ene),AT(E("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=E("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Xo+=t.key==="ArrowDown"?1:-1,Xo<0&&(Xo=hs.length-1),Xo>=hs.length&&(Xo=0),e.value=hs[Xo].fr,iD();return}if(t.key==="Escape"){Yi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Ie||Yr||An))){if(o&&Xo>=0){const r=hs[Xo];e.value=r.fr,r0(r.fr);return}r0(e.value)}},!0),E("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=hs[Number(n.dataset.i)];o&&(e.value=o.fr,r0(o.fr))}),E("cgo").addEventListener("click",()=>{Ie&&r0(e.value)}),E("cmoreBtn").addEventListener("click",()=>{An||lD()}),E("cnextBtn").addEventListener("click",()=>{qo?P2():Xp()}),Pc("cOverAgain",wx),E("cGoBtn").addEventListener("click",fD),kr(t=>t.key!=="Enter"?!1:E("cOver").classList.contains("show")?(t.preventDefault(),E("cOverAgain").click(),!0):!Ie||Yr||An||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),r0(e.value),!0),{section:"carte",allowWhileTyping:!0})}function dne(){if(!(!Ie||qo)){if(!Mn){qo=!0,P2();return}An||T3(!1)}}function hne(){!Ie||qo||!Mn||An||T3(!0)}const pne={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:lne,stop:une,begin:fD,passer:dne,reussir:hne},of=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],dD=e=>`var(${e.jeton})`,hD=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];hD.map(e=>e.tries);const pD=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],mne=75e3;let C0=0,Zp=0,em=0,Ot=3,Xi=5,za=6,Ax=!1,tm=[],lr=[],so=[],Jn=!1,du=0,T2=!1,jn=0,nm=3,Is=!1,qt=!1,Va=!1;const e8=e=>qe()*e|0,D2=Wd({fillId:"ktimeFill",duration:mne,onExpire:()=>{!qt||Is||(Jn=!0,Va=!1,Is=!0,Ec(br("#code .g-hud")),D3(),B3())}});function D3(){const e=D("kRemain");if(!e)return;if(!qt){e.style.display="none",e.textContent="";return}const t=yc(Is?[Va]:[],1);e.textContent=bc(t),e.style.display="",K.showDiamonds(t)}function Cx(){E("kHudTotal").textContent=String(du),E("ktotal").textContent=String(du);const e=D("kHudTotalWrap"),t=D("kLives");if(qt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),Ns("kLives",nm,3)}function gne(){if(Ax)return Array.from({length:Ot},()=>e8(Xi));const e=Array.from({length:Xi},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=e8(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Ot)}function yne(e){let t=0;const n=new Array(of.length).fill(0),o=new Array(of.length).fill(0);for(let s=0;s<Ot;s++)e[s]===tm[s]?t++:(n[tm[s]]++,o[e[s]]++);let r=0;for(let s=0;s<of.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Kf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=of[e];n.style.backgroundColor=dD(o),n.setAttribute("aria-label",o.name)}return n}function bne(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Ot;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function xne(){return Ot<=3?38:Ot===4?36:Ot===5?34:30}function vne(){return Ot<=4?10:9}function t8(e){for(let t=0;t<Ot;t++){const n=so[t],o=n!=null?Kf(n):Kf(-1,"slot");t===jn&&o.classList.add("sel"),o.addEventListener("click",()=>{Jn||(jn=t,Kd())}),e.appendChild(o)}}function Kd(){const e=E("kboard");ae(e),qt?(e.style.setProperty("--kpeg",`${xne()}px`),e.style.setProperty("--kgap",`${vne()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=E("kPlayArea");t.style.setProperty("--k-rangs",String(za)),t.style.setProperty("--k-long",String(Ot)),t.style.setProperty("--k-couleurs",String(Xi));for(let o=0;o<za;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<lr.length){const a=lr[o];r.classList.add("done");for(const c of a.g)i.appendChild(Kf(c));r.appendChild(i),r.appendChild(bne(a.fb.ex,a.fb.co))}else if(o===lr.length&&!Jn)r.classList.add("active"),t8(i),r.appendChild(i);else{for(let a=0;a<Ot;a++)i.appendChild(Kf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=E("kcur");if(ae(n),!Jn&&lr.length<za){const o=document.createElement("div");o.className="k-pegs",t8(o),n.appendChild(o)}E("kokBtn").disabled=Jn||so.includes(null)||so.length!==Ot}function Mne(){const e=E("kpalette");ae(e);for(let t=0;t<Xi;t++){const n=of[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=dD(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>mD(t)),e.appendChild(o)}}function n8(){for(let e=0;e<Ot;e++)if(so[e]==null)return e;return-1}function mD(e){if(Jn||e>=Xi||((jn<0||jn>=Ot)&&(jn=n8()),jn<0))return;so[jn]=e;const t=n8();t>=0&&(jn=t),Kd()}function o8(){if(!Jn){if(so[jn]!=null)so[jn]=null;else for(let e=jn-1;e>=0;e--)if(so[e]!=null){so[e]=null,jn=e;break}Kd()}}function r8(){if(Jn||so.includes(null))return;const e=so.map(o=>o),t=yne(e);lr.push({g:e,fb:t});const n=t.ex===Ot;so=new Array(Ot).fill(null),jn=0,(n||lr.length>=za)&&R3(n),Kd()}function gD(){const e=qt?hD[Math.min(4,Math.max(0,K.level-1))]:pD[Zp];Ot=e.len,Xi=e.colors,za=e.tries,Ax=e.repeats,!qt&&em>0&&(za=Math.max(7,za-em)),tm=gne(),lr=[],so=new Array(Ot).fill(null),jn=0,Jn=!1,E("kresult").classList.remove("show"),E("kplay").style.display="",E("knextBtn").textContent="Suivant";const t=E("kbanner");if(ae(t),!qt){const n=document.createElement("b");n.textContent=String(Ot);const o=document.createElement("b");o.textContent=String(Xi),t.append(n," cases · ",o,Ax?" couleurs · répétitions":" couleurs · sans répétition")}Mne(),Kd(),D2.start(qt)}function R3(e){D2.stop(),Jn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Nt),e&&Lt.mesurer("code",lr.length),qt||(E("kplay").style.display="none");let t=e?Math.max(100,1e3-(lr.length-1)*120):0;e?(C0++,t*=qt?1:sa(C0)):C0=0,du+=t,Cx();const n=br("#code .g-hud");if(e?Sc({scoreEl:E("kHudTotal"),scoreValue:du,gain:t,host:n,combo:qt?0:C0,perfect:!0}):Ec(n),qt){Va=e,Is=!0,D3(),B3();return}E("kverdict").textContent=e?`résolu en ${lr.length} essai${lr.length>1?"s":""}`:"perdu";const o=E("kcodeReveal");ae(o);for(const s of tm)o.appendChild(Kf(s));const r=E("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(nm--,Cx()),e&&(Zp<pD.length-1?Zp++:em++),nm<=0&&(Is=!0,E("knextBtn").textContent="Voir le score"),E("kresult").classList.add("show")}function B3(){D2.stop(),qt||E("kresult").classList.remove("show"),kc("kOver",Va),qt?(K.report(Va),E("kOverScore").textContent=`${Va?1:0} / 1`,E("kOverSub").textContent=""):(E("kOverScore").textContent=`Total ${du} points`,E("kOverSub").textContent=""),E("kOver").classList.add("show")}function yD(){qt=K.active,Va=!1,Zp=0,em=0,du=0,nm=3,Is=!1,T2=!0,C0=0,E("kPlayArea").classList.toggle("kdefi",qt),E("kOver").classList.remove("show"),Jd(br("#code .g-hud"),0),D3(),Cx(),gD()}function bD(){E("kIntro").classList.remove("show"),E("kPlayArea").style.display="",yD(),E("kTotalWrap").style.display=qt?"none":""}function wne(){T2=!1;const e=E("kPlayArea");e.style.display="none",E("kTotalWrap").style.display="none",E("kIntro").classList.add("show")}function Ane(){T2=!1,Jn=!0,D2.stop(),E("kOver").classList.remove("show"),E("kresult").classList.remove("show")}let s8=!1;function Cne(){s8||(s8=!0,E("keraseBtn").addEventListener("click",o8),E("kokBtn").addEventListener("click",r8),E("knextBtn").addEventListener("click",()=>{Is?B3():gD()}),Pc("kOverAgain",yD),E("kGoBtn").addEventListener("click",bD),kr(e=>!T2||Jn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Xi?(mD(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),o8(),!0):e.key==="Enter"?(r8(),!0):!1,{section:"code"}))}function kne(){!qt||Jn||Is||R3(!1)}function Lne(){!qt||Jn||Is||R3(!0)}const Ene={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:wne,stop:Ane,begin:bD,passer:kne,reussir:Lne},Sne=["+","−","×","÷"],Pne=3,Vg=["calcul","voles","symboles"],F3=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],Tne=F3.length;function R2(e){return F3[xD(e)-1]}function xD(e){return Math.min(Tne,Math.max(1,Math.floor(e)||1))}function Dne(e,t="calcul"){const n=R2(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function Rne(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const vD=Math.max(...F3.map(e=>String(Rne(e)).length));function Ys(e,t){return Jo(Math.min(e,t),Math.max(e,t))}function kx(e,t){const n=R2(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ys(o,n.addMax-o),s=Ys(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ys(Math.min(2*o,n.addMax),n.addMax),s=Ys(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return Jo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ys(n.tableMin,n.tableMax),s=Ys(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function MD(){let e=[];return()=>(e.length===0&&(e=nn(Sne)),e.pop())}function Bne(e){return`${e.a} ${e.op} ${e.b}`}const Fne=400,$ne=200;function wD(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Jg=e=>String(e).split("").map(Number);function Ine(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[l,f,d]=i.map(h=>Number(h.join("")));if(wD(l,t,f)===d&&++o>1)return o}return o}function i8(e,t){const n=t.map((o,r)=>[e,r]);return nn(n).slice(0,Math.max(1,t.length-1))}function a8(e,t){const n=[Jg(e.a),Jg(e.b),Jg(e.answer)],o=[i8(0,n[0]),i8(1,n[1])],r=nn([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const l=o[c]?.[a];s.length<t&&l&&s.push(l)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),Ine(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function _ne(e,t){const n=R2(e).trous;for(let o=0;o<Fne;o++){const r=o<$ne?n:Jo(1,n),s=a8(kx(e,t),r);if(s)return s}for(;;){const o=a8(kx(e,t),1);if(o)return o}}function qne(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,l])=>c===s&&l===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const AD=["rond","triangle","carre","etoile"],c8=["+","−","×"],l8=999,One=400;function u8(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=wD(n,o,t[e.symboles[r+1]])}),n}function Une(e,t,n){const o=Array.from({length:e},()=>Jo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Jo(0,2)]];for(let b=1;b<e;b++){const M=Jo(0,b-1),x=c8[Jo(0,2)],A=Jo(0,1)?[b,M]:[M,b],w=u8({symboles:A,ops:[x]},o);if(!(w>=1)||w>l8)return null;i.push({symboles:A,ops:[x],resultat:w})}const a=(b,M,x)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!x||A.ops[0]===x)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const l=c.filter(b=>b.includes(e-1)),f=l.length?l:c;if(!f.length)return null;const[d,h]=f[Jo(0,f.length-1)],p=c8.filter(b=>!a(d,h,b)),m=p[Jo(0,p.length-1)],g={symboles:Jo(0,1)?[d,h]:[h,d],ops:[m]},y=u8(g,o);return!(y>=0)||y>l8?null:{valeurs:o,formes:nn(AD).slice(0,e),indices:i,question:g,reponse:y}}function Nne(e){const t=R2(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,AD.length);r>=2;r--)for(let s=0;s<One;s++){const i=Une(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const Qne={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function jne(e){const t=o=>o.symboles.map((r,s)=>Qne[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function Gne(e,t,n){switch(e){case"calcul":{const o=kx(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=_ne(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=Nne(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function zne(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function $3(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function Vne(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function Jne(e){switch(e.epreuve){case"calcul":return Bne(e.calcul);case"voles":return qne(e.voles);case"symboles":return jne(e.symboles)}}const Wne=" ";function Vr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Zf(e,t,n=!1){const o=Vr(e||Wne,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function CD(e,t,n){const o=n?Zf(e.reponse,n,!0):Zf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(kD)),o}const kD=vD,s0="http://www.w3.org/2000/svg";function LD(e){const t=document.createElementNS(s0,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(s0,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(s0,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(s0,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(s0,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function ED(e){const t=Vr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function Hne(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=ED(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const l=e.trous.findIndex(([f,d])=>f===i&&d===c);if(l<0)r.append(String(a));else if(n)r.append(Zf(String(a),n));else{const f=t[l];r.append(Zf(f??"",f!==void 0?"plein":l===t.length?"ici":"attente"))}}),i===0&&r.append(Vr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(Vr(" = ","co-op"))}),r}function f8(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(LD(e.formes[o]));const s=t.ops[r];s&&n.append(Vr(s,"co-op"))}),n}function Yne(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(f8(o,a),Vr("=","co-op"),Vr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(CD(e,t,n)),r.append(f8(o,o.question),Vr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const l=document.createElement("span");l.append(LD(a),` = ${o.valeurs[c]}`),i.append(l)}),r.append(i),r}function Xne(e,t,n,o){switch(ae(e),t.epreuve){case"calcul":{const r=t.calcul,s=ED(`${r.a}${r.b}`.length+6+kD);s.append(String(r.a),Vr(` ${r.op} `,"co-op"),String(r.b),Vr(" = ","co-op"),CD(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(Hne(t.voles,n,o));return;case"symboles":e.appendChild(Yne(t,n,o))}}function Kne(e,t,n){if(ae(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Zf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const Zne=120,d8=700,eoe=75e3;let k0=0,Kt=!1,dc=1,B2=0,ed=3,Vt=!1,hc=[],Lx=0,at=null,Ar=!1,F2=null,Ex=0,SD=MD(),Ur="",Sx=0,I3=0;const om=new Set;function $2(e,t){const n=setTimeout(()=>{om.delete(n),e()},t);return om.add(n),n}function Zd(){for(const e of om)clearTimeout(e);om.clear(),Fi=null,L0=null}const I2=Wd({duration:eoe,onExpire:()=>{Kt&&eh(!1)}});function td(){return E("co_frame")}function PD(){td().classList.remove("on")}function _3(){if(!at)return;const e=td();Xne(e,at,Ur,F2),e.setAttribute("aria-label",Jne(at)),e.classList.add("on")}function TD(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function DD(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Fi=null,L0=null,RD=0,BD=0,q3=0;function FD(e,t=e){Vt||(DD(e,!1,t>0?e/t:1),Fi&&clearTimeout(Fi),RD=t,BD=Date.now()+e,Fi=$2(()=>{Kt&&eh(!1)},e))}function toe(){Fi&&(clearTimeout(Fi),q3=Math.max(0,BD-Date.now())),Fi=null}const noe=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function ooe(){E("co_pad").classList.remove("hidden"),E("co_entry").classList.remove("hidden");const e=E("co_keys");ae(e);for(const t of noe){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Px(t)),e.appendChild(n)}rm("")}function rm(e){Ur=e,Kne(E("co_entry"),Kt?at:null,e),at&&td().classList.contains("on")&&_3()}function Px(e){if(!(!Kt||Ar||!at)){if(I3=performance.now(),e==="⏎"){$3(at,Ur)&&O3();return}if(e==="⌫")rm(Ur.slice(0,-1));else if(Ur.length<zne(at,vD))rm(Ur+e);else return;roe()}}function roe(){if(L0&&clearTimeout(L0),L0=null,!at||!$3(at,Ur)){!Fi&&!Vt&&Kt&&!Ar&&FD(Math.max(q3,1),RD);return}toe(),DD(d8,!0),L0=$2(O3,d8)}function O3(){!Kt||Ar||!at||eh(Vne(at,Ur))}function U3(e){E("co_ask").textContent=e}function soe(){const e=D("co_remain");if(!e)return;if(!Vt){e.style.display="none";return}const t=yc(hc);e.textContent=bc(t),e.style.display="",K.showDiamonds(t)}function N3(){Ns("co_lives",ed,Vt?Nt:3),soe()}function $D(){if(!Kt)return;Zd();const e=Vg[Vt?Math.min(hc.length,Vg.length-1):Ex%Vg.length];Ex++;const t=Gne(e??"calcul",dc,SD);at=null,Ar=!1,F2=null,PD(),U3(""),E("co_entry").classList.remove("right","wrong"),E("co_entry").classList.add("hidden"),E("co_pad").classList.add("hidden"),Vt||TD(),$2(()=>ioe(t),Zne)}function ioe(e){Kt&&(at=e,Sx=performance.now(),I3=Sx,q3=0,ooe(),_3(),FD(Dne(dc,e.epreuve)))}function aoe(e){const t=E("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&at&&(t.textContent=`${Ur||"—"} → ${at.reponse}`)}function eh(e){if(!(!Kt||Ar)){Ar=!0,Zd(),TD(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&Lt.mesurer("compte",Math.round(I3-Sx)),at&&(F2=e?"juste":"faux",aoe(e),_3());for(const t of uo("#co_keys .co-key"))t.style.pointerEvents="none";if(U3(""),e){k0++;const t=dc*(Vt?1:sa(k0));B2+=t,Vt||Lx++,Sc({gain:t,anchor:E("co_stage"),combo:k0,perfect:!0})}else k0=0,ed--;Vt&&hc.push(e),N3(),Vt||(dc=xD(1+Math.floor(Lx/Pne))),$2(()=>{if(!Kt)return;(Vt?Cs(hc)||K.ecoule:ed<=0)?coe():$D()},e?Xl:Ds)}}function coe(){Kt=!1,I2.stop(),Zd(),Vt||E("co_zone").classList.remove("show");const e=Vt&&!K.ecoule&&Su(hc);kc("co_result",e),Vt?(K.report(e),E("co_finalScore").textContent=`${hc.filter(Boolean).length} / ${ea}`,E("co_finalLevel").textContent=""):(E("co_finalScore").textContent=`Score ${B2}`,E("co_finalLevel").textContent=`Niveau ${dc}`),E("co_result").classList.add("show")}function ID(){PD(),ae(td()),td().removeAttribute("aria-label"),U3(""),rm(""),E("co_pad").classList.add("hidden"),E("co_entry").classList.add("hidden"),E("co_entry").classList.remove("right","wrong"),ae(E("co_keys"))}function Tx(){Vt=K.active,hc=[],Lx=0,dc=Vt?K.level:1,B2=0,ed=Vt?Nt:3,Kt=!0,k0=0,at=null,Ar=!1,F2=null,Ex=0,SD=MD(),ID(),E("co_intro").classList.remove("show"),E("co_play").style.display="",E("co_result").classList.remove("show"),E("co_zone").classList.add("show"),N3(),I2.start(Vt),$D()}function loe(){Kt=!1,I2.stop(),Zd(),E("co_play").style.display="none",E("co_intro").classList.add("show"),E("co_zone").classList.remove("show"),E("co_result").classList.remove("show"),ID(),dc=1,B2=0,ed=3,N3()}function uoe(){Kt=!1,I2.stop(),Zd(),E("co_result").classList.remove("show")}let h8=!1;function foe(){h8||(h8=!0,E("co_goBtn").addEventListener("click",Tx),Pc("co_againBtn",Tx),kr(e=>e.key==="Enter"||e.code==="NumpadEnter"?E("co_result").classList.contains("show")?(e.preventDefault(),E("co_againBtn").click(),!0):E("co_intro").classList.contains("show")?(e.preventDefault(),E("co_goBtn").click(),!0):Kt&&!Ar&&at&&$3(at,Ur)?(e.preventDefault(),O3(),!0):!1:!Kt||Ar||!at?!1:e.key==="Backspace"?(e.preventDefault(),Px("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Px(e.key),!0):!1,{section:"compte"}))}function doe(){!Kt||Ar||!at||eh(!1)}function hoe(){!Kt||Ar||!at||eh(!0)}const poe={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:loe,stop:uoe,begin:Tx,passer:doe,reussir:hoe},moe=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,goe=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,yoe=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,boe=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,xoe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",voe=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Moe=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,woe=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Aoe=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Coe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",koe=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,Loe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Eoe=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,Soe=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,Poe=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Toe=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Doe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Roe=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Boe=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,Foe=""+new URL("per-C3XGuirF.svg",import.meta.url).href,$oe=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Ioe=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,_oe=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,qoe=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Ooe="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Uoe=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Noe=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Qoe=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,joe=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Goe=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,zoe=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,Voe=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,Joe=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Woe=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Hoe=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Yoe=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Xoe=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,Koe=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Zoe=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,ere=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,tre=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,nre=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,ore=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,rre=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,sre=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,ire=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,are=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,cre=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,lre=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,ure=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,fre=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,dre=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,hre=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,pre=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,mre=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,gre=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,yre=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,bre=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,xre=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,vre=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Mre=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,wre=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Are=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Cre=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,kre=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,Lre=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Ere=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,Sre=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,Pre=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Tre=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Dre=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Rre=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Bre=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,Fre=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,$re=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Ire=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,_re=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,qre=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Ore=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Ure=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Nre=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Qre=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,jre=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Gre=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,zre=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,Vre=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,Jre=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Wre=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Hre=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Yre=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Xre=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,Kre=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Zre=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,ese=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,tse=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,nse=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,ose=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,rse=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,sse=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,ise=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,ase=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,cse=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,lse=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,use=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,fse=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,dse=Object.assign({"../assets/constellations/and.svg":moe,"../assets/constellations/aql.svg":goe,"../assets/constellations/aur.svg":yoe,"../assets/constellations/boo.svg":boe,"../assets/constellations/cas.svg":xoe,"../assets/constellations/cep.svg":voe,"../assets/constellations/cma.svg":Moe,"../assets/constellations/crb.svg":woe,"../assets/constellations/cru.svg":Aoe,"../assets/constellations/crv.svg":Coe,"../assets/constellations/cyg.svg":koe,"../assets/constellations/del.svg":Loe,"../assets/constellations/dra.svg":Eoe,"../assets/constellations/gem.svg":Soe,"../assets/constellations/her.svg":Poe,"../assets/constellations/leo.svg":Toe,"../assets/constellations/lyr.svg":Doe,"../assets/constellations/ori.svg":Roe,"../assets/constellations/peg.svg":Boe,"../assets/constellations/per.svg":Foe,"../assets/constellations/sco.svg":$oe,"../assets/constellations/sgr.svg":Ioe,"../assets/constellations/tau.svg":_oe,"../assets/constellations/uma.svg":qoe,"../assets/constellations/umi.svg":Ooe,"../assets/monuments/aboussimbel.webp":Uoe,"../assets/monuments/alhambra.webp":Noe,"../assets/monuments/angkor.webp":Qoe,"../assets/monuments/arc.webp":joe,"../assets/monuments/basile.webp":Goe,"../assets/monuments/bigben.webp":zoe,"../assets/monuments/borobudur.webp":Voe,"../assets/monuments/brandebourg.webp":Joe,"../assets/monuments/carcassonne.webp":Woe,"../assets/monuments/chambord.webp":Hoe,"../assets/monuments/chichen.webp":Yoe,"../assets/monuments/citeinterdite.webp":Xoe,"../assets/monuments/colisee.webp":Koe,"../assets/monuments/djenne.webp":Zoe,"../assets/monuments/eiffel.webp":ere,"../assets/monuments/gizeh.webp":tre,"../assets/monuments/goldengate.webp":nre,"../assets/monuments/himeji.webp":ore,"../assets/monuments/liberte.webp":rre,"../assets/monuments/machupicchu.webp":sre,"../assets/monuments/moais.webp":ire,"../assets/monuments/msm.webp":are,"../assets/monuments/muraille.webp":cre,"../assets/monuments/neuschwanstein.webp":lre,"../assets/monuments/notredame.webp":ure,"../assets/monuments/pantheon.webp":fre,"../assets/monuments/parthenon.webp":dre,"../assets/monuments/persepolis.webp":hre,"../assets/monuments/petra.webp":pre,"../assets/monuments/pise.webp":mre,"../assets/monuments/pontcharles.webp":gre,"../assets/monuments/pontdugard.webp":yre,"../assets/monuments/potala.webp":bre,"../assets/monuments/sagrada.webp":xre,"../assets/monuments/saintesophie.webp":vre,"../assets/monuments/shwedagon.webp":Mre,"../assets/monuments/stonehenge.webp":wre,"../assets/monuments/tajmahal.webp":Are,"../assets/monuments/templeduciel.webp":Cre,"../assets/monuments/towerbridge.webp":kre,"../assets/portraits/bach.webp":Lre,"../assets/portraits/balzac.webp":Ere,"../assets/portraits/baudelaire.webp":Sre,"../assets/portraits/beethoven.webp":Pre,"../assets/portraits/berlioz.webp":Tre,"../assets/portraits/bernhardt.webp":Dre,"../assets/portraits/catherine2.webp":Rre,"../assets/portraits/chopin.webp":Bre,"../assets/portraits/curie.webp":Fre,"../assets/portraits/darwin.webp":$re,"../assets/portraits/dumas.webp":Ire,"../assets/portraits/eiffel.webp":_re,"../assets/portraits/einstein.webp":qre,"../assets/portraits/elisabeth1.webp":Ore,"../assets/portraits/freud.webp":Ure,"../assets/portraits/galilee.webp":Nre,"../assets/portraits/hugo.webp":Qre,"../assets/portraits/lavoisier.webp":jre,"../assets/portraits/lincoln.webp":Gre,"../assets/portraits/liszt.webp":zre,"../assets/portraits/louis14.webp":Vre,"../assets/portraits/lovelace.webp":Jre,"../assets/portraits/marie-antoinette.webp":Wre,"../assets/portraits/marx.webp":Hre,"../assets/portraits/mendeleiev.webp":Yre,"../assets/portraits/mozart.webp":Xre,"../assets/portraits/napoleon.webp":Kre,"../assets/portraits/newton.webp":Zre,"../assets/portraits/nightingale.webp":ese,"../assets/portraits/pasteur.webp":tse,"../assets/portraits/rembrandt.webp":nse,"../assets/portraits/rousseau.webp":ose,"../assets/portraits/sand.webp":rse,"../assets/portraits/shakespeare.webp":sse,"../assets/portraits/sissi.webp":ise,"../assets/portraits/tesla.webp":ase,"../assets/portraits/tolstoi.webp":cse,"../assets/portraits/van-gogh.webp":lse,"../assets/portraits/verne.webp":use,"../assets/portraits/voltaire.webp":fse}),hse={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},pse=(()=>{const e={};for(const[t,n]of Object.entries(dse)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function mse(e){const t=hse[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function gse(e){const t=mse(e);return t?pse[t]??null:null}function yse(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const _D=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function bse(e,t,n=_D){const o=xse(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return R1("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return R1("pansophie",a.length?a:i,c=>c.id)}function xse(){const e=new URLSearchParams(location.search).get("famille");return _D.find(t=>t.famille===e)?.famille??null}function vse(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(qe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Mse=3,wse=5,Ase=45e3;let zs=!1,zn=!1,hu=1,th=3,Q3=0,E0=0,pu=[],Dx=0,mu=null,pc=!1,Rx=null,qD=0;const sm=new Set;function Cse(e,t){const n=setTimeout(()=>{sm.delete(n),e()},t);sm.add(n)}function nh(){for(const e of sm)clearTimeout(e);sm.clear()}const qu=Wd({duration:Ase,onExpire:()=>{zs&&!pc&&oh(null)}});function kse(){const e=E("pa_remain");if(!zn){e.style.display="none";return}const t=yc(pu);e.textContent=bc(t),e.style.display="",K.showDiamonds(t)}function j3(){Ns("pa_lives",th,zn?Nt:3),kse()}function G3(){return uo("#pa_props .pa-prop")}function OD(e){const t=e?gse(e):null,n=t?.cadre===!0;E("pa_play").classList.toggle("avec-portrait",t!==null),E("pa_portrait").classList.toggle("encadre",n),E("pa_question").classList.toggle("sr-only",n);const o=E("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=yse(e.famille)}function UD(){if(!zs)return;nh();const e=bse(hu,Rx);mu=e,Rx=e.famille,pc=!1,E("pa_question").textContent=e.question,OD(e);const t=E("pa_props");ae(t),vse(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>oh(r)),t.append(r)}),qD=performance.now(),qu.resume()}function oh(e){if(!zs||pc||!mu)return;pc=!0,qu.pause();const t=mu,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of G3())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&Lt.mesurer("pansophie",Math.round(performance.now()-qD)),n){E0++;const r=hu*(zn?1:sa(E0));Q3+=r,zn||Dx++,Sc({gain:r,anchor:E("pa_lecture"),combo:E0,perfect:!0})}else E0=0,th--;zn&&pu.push(n),j3(),zn||(hu=Math.min(wse,1+Math.floor(Dx/Mse))),Cse(Lse,n?Xl:Ds)}function Lse(){if(!zs||!pc)return;(zn?Cs(pu)||K.ecoule:th<=0)?Ese():UD()}function Ese(){zs=!1,qu.stop(),nh();const e=zn&&!K.ecoule&&Su(pu);kc("pa_result",e),zn?(K.report(e),E("pa_finalScore").textContent=`${pu.filter(Boolean).length} / ${ea}`,E("pa_finalLevel").textContent=""):(E("pa_finalScore").textContent=`Score ${Q3}`,E("pa_finalLevel").textContent=`Niveau ${hu}`),E("pa_result").classList.add("show")}function ND(){E("pa_question").textContent="",ae(E("pa_props")),OD(null)}function Bx(){nh(),zn=K.active,hu=zn?K.level:1,th=zn?Nt:3,Q3=0,E0=0,pu=[],Dx=0,mu=null,pc=!1,Rx=null,zs=!0,ND(),E("pa_intro").classList.remove("show"),E("pa_play").style.display="",E("pa_result").classList.remove("show"),j3(),qu.start(zn),UD()}function Sse(){zs=!1,qu.stop(),nh(),E("pa_play").style.display="none",E("pa_intro").classList.add("show"),E("pa_result").classList.remove("show"),ND(),hu=1,th=3,zn=!1,j3()}function Pse(){zs=!1,qu.stop(),nh(),E("pa_result").classList.remove("show")}function Tse(){oh(null)}function Dse(){if(!mu)return;const e=G3().find(t=>t.textContent===mu?.bonne)??null;e&&oh(e)}let p8=!1;function Rse(){p8||(p8=!0,E("pa_goBtn").addEventListener("click",Bx),Pc("pa_againBtn",Bx),kr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return E("pa_result").classList.contains("show")?(e.preventDefault(),E("pa_againBtn").click(),!0):E("pa_intro").classList.contains("show")?(e.preventDefault(),E("pa_goBtn").click(),!0):!1;if(!zs||pc||!/^[1-4]$/.test(e.key))return!1;const t=G3().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),oh(t),!0):!1},{section:"pansophie"}))}const Bse={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:Sse,stop:Pse,begin:Bx,passer:Tse,reussir:Dse},we={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},Fse=-Math.SQRT1_2,$se=-Math.SQRT1_2,S0=we.vitesse*we.duree+1;function Ise(e,t,n,o,r){let s=t,i=n,a=o,c=r;const l={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<S0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,x=b*a+M*c,A=b*b+M*M-e.R*e.R;if(x<0&&A>-.001){const w=x*x-A;if(w>0){const C=-x-Math.sqrt(w);C>1e-6&&C<g&&(g=C,y=!0)}}if(l.ux.push(a),l.uy.push(c),l.b.push(d),f+g>=S0){g=S0-f,l.x.push(s+a*g),l.y.push(i+c*g),l.s.push(S0);break}if(s+=a*g,i+=c*g,f+=g,l.x.push(s),l.y.push(i),l.s.push(f),y){const w=(s-e.cx)/e.R,C=(i-e.cy)/e.R,L=a*w+c*C;a-=2*L*w,c-=2*L*C,l.coups.push({s:f,ang:Math.atan2(C,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;l.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return l}function QD(e,t=we.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Ise(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function _se(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,l=e.x[s],f=e.y[s];return n.x=l+(e.x[s+1]-l)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function jD(e){return e<0||e>=we.duree?0:Math.pow(1-e/we.duree,1.6)}function GD(e){const t=we.clapotis;return[{delai:0,nb:we.anneaux,ecart:we.ecart,amp0:1,k0:0},{delai:e.retour/we.vitesse,nb:t.anneaux,ecart:we.ecart*t.ecart,amp0:t.part*(1-we.amorti),k0:2}]}function zD(e,t){const n=jD(t);if(n<=0)return[];const o=[],r=we.vitesse;for(const s of GD(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>S0)continue;const l=we.encre*s.amp0*Math.pow(we.decroit,i)*n;if(l<.004)continue;const f=Math.max(we.traitMin,we.trait*(1-we.affine*(i+s.k0)));o.push({d:c,amp:l,w:f})}return o}function qse(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-we.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:l,amp:f,w:d}of zD(e,t)){for(let m=0;m<r;m++)c[m]=_se(o[m],l,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+l)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let x=f*Math.pow(i,Math.min(y.b,b.b));x*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*Fse+y.uy*$se;if(x*=1-we.reflets*.5*A,A>.15){const w=we.filet;n(!0,d*.9,Math.min(1,we.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,x,y.x,y.y,b.x,b.y)}}}function Ose(e,t){const n=we.cases,o=we.tau,r=we.vitesse,s=1-we.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of zD(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const l=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)l[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(l)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(we.encre*.3)))*we.flex;return i}function Use(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Nse(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,l=2*i+2*a+4*c,f=Math.round(l/we.cadre.maille),d=l/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,C,L,k,P)=>{h[w]=C-t/2,p[w]=L-t/2,m[w]=k,g[w]=P},b=(w,C,L,k)=>y(w,C+s*Math.cos(k),L+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let C=w*d,L=0;for(;L<7&&C>=M[L];)C-=M[L++];L===0?y(w,s+C,0,0,1):L===1?b(w,o-s,s,-Math.PI/2+C/s):L===2?y(w,o,s+C,-1,0):L===3?b(w,o-s,r-s,C/s):L===4?y(w,o-s-C,r,0,-1):L===5?b(w,s,r-s,Math.PI/2+C/s):L===6?y(w,0,r-s-C,1,0):b(w,s,s,Math.PI+C/s)}const x=(w,C,L)=>w<s?-c*(s-w)/s:w>C-s?L+c*(w-(C-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const C=w.x+t/2,L=w.y+t/2,k=w.cote===0?x(C,o,i):w.cote===1?i+c+x(L,r,a):w.cote===2?i+a+2*c+x(o-C,o,i):2*i+a+3*c+x(r-L,r,a);return(Math.round(k/l*f)%f+f)%f}}}const i0=1e3/240;function Qse(e,t){const n=we.cadre,{n:o,pas:r}=t,s=Math.ceil(we.duree/i0),i=new Float32Array((s+1)*o),a=1-we.amorti,c=Math.max(.6,n.largeur/2/r),l=Math.ceil(3*c),f=[];for(let w=-l;w<=l;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of GD(e))if(Number.isFinite(w.delai))for(let C=0;C<w.nb;C++){const L=w.amp0*Math.pow(we.decroit,C),k=w.delai+C*w.ecart;for(const P of e.rais)for(const S of P.bords){const T=k+S.s/we.vitesse;if(T>=we.duree)break;const I=Math.round(T/i0)*o,B=t.indice(S),_=L*jD(T)*Math.pow(a,S.b);for(let F=-l;F<=l;F++){const R=I+(B+F+o)%o;i[R]=i[R]+_*f[F+l]}}}const d=i0/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,x=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const T=y[S],I=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*I-p*p*T))/(1+m)+i[(w-1)*o+S]*d}const C=Math.min(1,Math.max(0,(we.duree-w*i0)/n.fin)),L=C*C*(3-2*C),k=w%2===0;for(let S=0;S<o;S++){const T=b[S]*L;Math.abs(T)>A&&(A=Math.abs(T)),k&&(x[w/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let w=0;w<x.length;w++)x[w]=x[w]/A*n.creux;return{n:o,pas:i0*2,lignes:M,table:x}}function jse(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let rf=0,v1=!1;function VD(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function z3(){v1=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function JD(){rf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(rf),rf=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),z3()}function WD(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,l=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*l,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-l,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:l,scene:f}}let Oh=null;function HD(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Oh?.cle===i)return Oh;const a=Nse(e,r,s);return Oh={cle:i,contour:a,ondulation:Qse(n??QD(e),a)},Oh}function Gse(){if(VD())return;const e=WD();e&&HD(e.scene,e.cadre)}function zse(){if(JD(),VD())return!1;const e=WD();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:l,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=QD(e.scene),{contour:p,ondulation:m}=HD(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,x=getComputedStyle(o),A=x.borderTopColor,w=parseFloat(x.borderTopWidth)||1.5,C=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),v1=!0;const L=window.devicePixelRatio||1;t.width=Math.round(i*L),t.height=Math.round(a*L);const k=()=>{d.beginPath();for(let B=0;B<p.n;B++){const _=g[B],F=p.x[B]+p.nx[B]*_,R=p.y[B]+p.ny[B]*_;B===0?d.moveTo(F,R):d.lineTo(F,R)}d.closePath()},P=new Map,S=(B,_,F,R,U,O,W)=>{if(F<.004)return;const j=Math.min(1,Math.round(F*48)/48);if(j<=0)return;const Y=`${B?1:0}|${_.toFixed(2)}|${j}`;let ee=P.get(Y);ee||(ee={papier:B,w:_,a:j,pts:[]},P.set(Y,ee)),ee.pts.push(R,U,O,W)},T=performance.now(),I=()=>{const B=performance.now()-T;if(d.setTransform(L,0,0,L,0,0),d.clearRect(0,0,i,a),B>=we.duree){rf=0,n.classList.remove("sur-echo"),z3();return}d.setTransform(L,0,0,L,l*L,f*L),d.save(),v1&&(jse(m,B,g),k(),d.clip()),P.clear(),qse(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const Y of P.values()){d.strokeStyle=Y.papier?Pn(C,Y.a):Pn(b,Y.a),d.lineWidth=Y.w,d.beginPath();const ee=Y.pts;let le=NaN,z=NaN;for(let Q=0;Q<ee.length;Q+=4)(ee[Q]!==le||ee[Q+1]!==z)&&d.moveTo(ee[Q],ee[Q+1]),le=ee[Q+2],z=ee[Q+3],d.lineTo(le,z);d.stroke()}d.restore(),v1&&(k(),d.strokeStyle=Pn(A,1),d.lineWidth=w,d.stroke());const _=n.getBoundingClientRect(),F=_.width/s.width||1,R=(_.left+_.width/2-r.left)*c-l,U=(_.top+_.height/2-r.top)*c-f,O=(_.width-M*F)/2*c,W=Ose(h,B),j=we.contour;d.beginPath();for(let Y=0;Y<=j;Y++){const ee=-Math.PI+2*Math.PI*Y/j,le=O-Use(W,ee)*F;Y===0?d.moveTo(R+le*Math.cos(ee),U+le*Math.sin(ee)):d.lineTo(R+le*Math.cos(ee),U+le*Math.sin(ee))}d.closePath(),d.strokeStyle=Pn(b,1),d.lineWidth=M*F*c,d.stroke(),rf=requestAnimationFrame(I)};return I(),!0}const Vse=[[2e3,3200],[3400,5e3],[5200,6800]],m8=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let im="A",_s=0,Jr="idle";function Xr(e){Jr=e,E("pstage").dataset.phase=e}let g8=0,gu=3,ws=0,Wt=!1,P0=1,ha=0,M1=0,mc=[],Fx=[];const am=new Set;function V3(e,t){const n=setTimeout(()=>{am.delete(n),e()},t);am.add(n)}let w1=null;function YD(e,t){J3(),w1=setInterval(e,t)}function J3(){w1!==null&&(clearInterval(w1),w1=null)}function Vs(){for(const e of am)clearTimeout(e);am.clear(),J3()}function Jse(){if(Wt){const e=m8[K.level-1]??m8[0],t=Fx[Math.min(Fx.length-1,ws)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return ws<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:ws<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function Wse(){const e=D("pRemain");if(!e)return;if(!Wt){e.style.display="none",e.textContent="";return}const t=yc(mc);e.textContent=bc(t),e.style.display="",K.showDiamonds(t)}function W3(){E("pHudRounds").textContent=String(ws);const e=D("pHudRoundsWrap");e&&(e.style.display=Wt?"none":""),Ns("pLives",gu,Wt?Nt:3),Wse()}function XD(){zse()||Wa(E("pwave"),"go")}function Hse(){Wa(E("psquare"),"pulse")}function Ol(e){return(e/1e3).toFixed(2).replace(".",",")}function H3(){Vs(),Xr("countdown");const e=Jse();im=e.blind?"B":"A",P0=e.mul,ha=e.tol,_s=e.lo+Math.floor(qe()*(e.hi-e.lo+1)),E("pstart").style.display="none",E("pHud").style.display="",E("presult").classList.remove("show"),E("pstage").classList.add("show"),E("psquare").classList.remove("pulse"),E("pinstr").textContent=Wt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;E("pnum").textContent=String(t),YD(()=>{t--,t>=1?(E("pnum").textContent=String(t),Gse()):(J3(),Yse())},Wt?1e3:760)}function Yse(){Xr("target"),E("pinstr").textContent="",E("psquare").classList.remove("pulse"),E("pnum").textContent=im==="A"?Ol(0):"",XD();const e=Date.now();im==="A"&&YD(()=>{const t=Date.now()-e;t<_s&&(E("pnum").textContent=Ol(t))},40),V3(Xse,_s)}function Xse(){Vs(),Xr("wait"),im==="A"&&(E("pnum").textContent=Ol(_s)),Hse(),V3(()=>{E("pnum").textContent="",Xr("ready")},600)}function y8(){if(Jr==="ready")Xr("running"),E("pnum").textContent="",XD(),g8=Date.now();else if(Jr==="running")Xr("result"),Y3(Date.now()-g8);else return!1;return!0}function Kse(e,t){const n=E("prows");ae(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Zse(e,t,n,o){const r=E("prows");ae(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${Ol(_s)} s · toi ${Ol(n)} s · écart ${i}${Ol(Math.abs(o))} s${a}`,r.append(s,c)}function Y3(e){Vs();const t=e-_s,n=Math.abs(t)/_s;let o,r="";if(ha>0){const i=Math.abs(t);i<=ha*.2?(o="Parfait",r="good"):i<=ha*.4?(o="Excellent",r="good"):i<=ha*.7?o="Bien":i<=ha?o="Presque":o="Loin"}else n<=.04*P0?(o="Parfait",r="good"):n<=.08*P0?(o="Excellent",r="good"):n<=.15*P0?o="Bien":n<=.25*P0?o="Presque":o="Loin";ws++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&Lt.mesurer("parfait",Math.abs(t)),s?(M1++,Sc({scoreEl:E("pHudRounds"),scoreValue:ws,host:E("pHud"),combo:Wt?0:M1,anchor:E("psquare"),perfect:o==="Parfait",tone:"good"})):(M1=0,gu--,Ec(E("pHud"))),Wt&&mc.push(s),W3(),Wt){const i=ha*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));Kse(s,a)}else Zse(o,r,e,t);if(E("pstage").classList.remove("show"),E("presult").classList.add("show"),E("pinstr").textContent="",Wt){V3(()=>{Cs(mc)?KD():H3()},Ds);return}E("pnextBtn").textContent=gu<=0?"Voir le score":"Suivant"}function KD(){Vs(),z3(),Wt||E("presult").classList.remove("show");const e=Wt&&Su(mc);kc("pOver",e),Wt?(K.report(e),E("pOverScore").textContent=`${mc.filter(Boolean).length} / ${ea}`):E("pOverScore").textContent=`${ws} instants saisis`,E("pOver").classList.add("show")}function eie(){Vs(),Xr("idle"),gu=3,ws=0,mc=[],W3(),E("pHud").style.display="none",E("pOver").classList.remove("show"),E("pstart").style.display="",E("pstage").classList.remove("show"),E("presult").classList.remove("show"),E("pnum").textContent="",E("pinstr").textContent="",E("psquare").classList.remove("pulse")}function tie(){Vs(),JD(),Xr("idle"),E("pstage").classList.remove("show"),E("presult").classList.remove("show"),E("pOver").classList.remove("show"),E("pHud").style.display="none",E("pstart").style.display="",E("pnum").textContent="",E("pinstr").textContent="",E("parfait").classList.remove("pdefi")}function $x(){Wt=K.active,mc=[],gu=Wt?Nt:3,ws=0,M1=0,Fx=nn(Vse),E("parfait").classList.toggle("pdefi",Wt),W3(),H3()}let b8=!1;function nie(){b8||(b8=!0,E("pgoBtn").addEventListener("click",$x),E("pnextBtn").addEventListener("click",()=>{gu<=0?KD():H3()}),Pc("pOverAgain",()=>{E("pOver").classList.remove("show"),$x()}),br("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||y8()&&e.preventDefault()}),kr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Jr!=="ready"&&Jr!=="running"?!1:(e.preventDefault(),y8(),!0),{section:"parfait",allowWhileTyping:!0}),lv(()=>{Jr!=="idle"&&Vs()}))}function oie(){!Wt||Jr==="idle"||Jr==="result"||(Vs(),Xr("result"),Y3(_s*3))}function rie(){!Wt||Jr==="idle"||Jr==="result"||(Vs(),Xr("result"),Y3(_s))}const sie={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:eie,stop:tie,begin:$x,passer:oie,reussir:rie},iie=.995,Ix=e=>parseFloat(e)||0;function cm(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){cm(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&cm(n,t))}return t}function aie(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Ix(t.borderTopWidth),{bas:o}=cm(e,{haut:1/0,bas:n});return o>n?o-n+Ix(t.paddingBottom):0}function cie(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Ix(getComputedStyle(n).paddingBottom):0)}function lie(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=cm(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function uie(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=cie(e),o=aie(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=iie)return;const s=Math.round(lie(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let x8=!1;function fie(){if(x8)return;x8=!0;const e=uo(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=uie(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||Oee(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Nn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ua=1/240,v8=.25,die=12;class ZD{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Nn.longueur*o/Nn.segments;this.reprendre(Array.from({length:Nn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>v8&&(this.t=t-v8);this.t+ua<=t;)this.t+=ua,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Nn.segments,i=Nn.longueur*n/s,a=Math.max(0,1-Nn.air*ua),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let l=1;l<=s;l++){const f=r[l],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Nn.brise*n*(l/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-l*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*ua*ua,f.y+=h+Nn.poids*n*ua*ua}for(let l=0;l<die;l++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Xs=e=>Math.round(e*100)/100;function eR(e){if(e.length<2)return"";const t=e;let n=`M${Xs(t[0].x)} ${Xs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Xs(t[r].x)} ${Xs(t[r].y)} ${Xs(s.x)} ${Xs(s.y)}`}const o=t[t.length-1];return`${n}L${Xs(o.x)} ${Xs(o.y)}`}function hie(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Nn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(eR(t))),e.beginPath(),e.arc(r.x,r.y,Nn.epais*Nn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const bl={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},A1={tenu:0,souplesse:.5,suit:1.4},T0=[12,18.5],pie=12-2.6,Ao={trait:1,tranche:.7,ecrit:.6},lm=new WeakSet,_x=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return lm.add(n),n},Uh=([e,t])=>[24-e,t],X3=e=>{const t=[Uh(e[0]),Uh(e[1]),Uh(e[2]),Uh(e[3])];return lm.has(e)&&lm.add(t),t},mie=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],M8=[mie,_x([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],_x([12,20.8],[12,16.2])],w8=[_x([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],um=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],A8=[X3(um[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],gie=[[12,20.8],[12,22.4]],yie=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],tR=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},bie=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},nR=e=>e*e*(3-2*e),C8=e=>Math.max(0,Math.min(1,e));function Wg(e,t){const n=[];for(const o of e){const r=lm.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(tR(o,s/r))}return t&&n.pop(),n}function oR(e){const t=C8(Math.abs(e-T0[0])/pie);return nR(C8((t-A1.tenu)/(1-A1.tenu)))**A1.souplesse}function rR([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-T0[0],s=t-T0[1],i=Math.cos(o),a=Math.sin(o);return[T0[0]+r*i-s*a,T0[1]+r*a+s*i]}const Hg=(e,t)=>rR(e,t*oR(e[0]));function xie(){const e=um[0],t=e[3],n=bie(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+bl.descente];return[r,[r[0],r[1]+bl.galbeCol],[t[0]+n[0]/o*bl.galbeEcrit,t[1]+n[1]/o*bl.galbeEcrit],t]}const sR=xie(),vie=X3(sR);function k8(e,t){const n=t*oR(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(rR(tR(e,s),n*s**A1.suit))}return o}function iR(e,t){const n=(c,l,f=!1)=>({pts:Wg(c,f).map(d=>Hg(d,e)),k:l,ferme:f}),o=(c,l,f=!1)=>({pts:Wg(c.map(X3),f).map(d=>Hg(d,-t)),k:l,ferme:f}),r=(c,l)=>({pts:Wg([c],!1).map(f=>Hg(f,-t)),k:l,ferme:!1}),s=[n(M8,Ao.trait,!0),o(M8,Ao.trait,!0),...w8.map(c=>n([c],Ao.tranche)),...w8.map(c=>o([c],Ao.tranche)),...um.slice(1).map(c=>n([c],Ao.ecrit)),...A8.slice(1).map(c=>r(c,Ao.ecrit))],i=k8(sR,e),a=k8(vie,-t);return{pages:s,ecrits:[n([um[0]],Ao.ecrit),r(A8[0],Ao.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function aR(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],l=e[Math.min(s,a+1)],f=l[0]-c[0],d=l[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*nR(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const L8=e=>Math.round(e*1e3)/1e3;function ps(e,t=!1){return"M"+e.map(n=>`${L8(n[0])} ${L8(n[1])}`).join("L")+(t?"Z":"")}const as={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},E8=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],S8=1.5*24/as.taille,P8=[12,22.4],Mie=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,wie=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function T8(e,t=!1){const n={dy:0,aile:0,reflets:E8.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/as.soufflePeriode)*wie(0,.8,e);n.dy=-3*o,n.aile=as.pages*o;const r=e-as.premierReflet;if(r>=0){const s=r%as.periode;E8.forEach((i,a)=>{const c=(s-a*as.refletEcart)/as.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Mie(c)*(i.a-i.de),long:as.refletLong*i.l})})}return n}let qx=!1,D8=0,Nh=!1;const Qh=new ZD;let C1=null;function Aie(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/as.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Cie(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let R8=0;function Cie(e,t){if(t===R8)return;R8=t;const n=iR(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",ps(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",ps(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",ps(aR(i,S8,S8*Ao.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",ps(n.gomme,!0))}function kie(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:P8[0]+a.x*o,y:P8[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",eR(r)),s?.setAttribute("stroke-width",String(Nn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Nn.epais*Nn.noeud*o))}function Lie(e){C1=e}function Eie(e,t){if(e&&!qx&&(D8=t,Nh=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,C1&&!Nh?Qh.reprendre(C1,{x:0,y:0},0):Qh.pendre({x:0,y:0},0),C1=null),qx=e,!e)return;const n=(t-D8)/1e3;Aie(T8(n,Nh)),Nh||Qh.avancer(n,o=>({x:0,y:T8(o).dy})),kie(Qh.points())}function Sie(){qx=!1}const gr={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},cR="http://www.w3.org/2000/svg",Pie="retour",a0="RETOUR",gc=11,B8=1.3,Tie=.2*11,Die=[3.7,13,22.1,32.1,42.5,52.5],Rie=56.2,lR=e=>e*e*(3-2*e),F8=e=>1-(1-e)**3,xl=e=>Math.max(0,Math.min(1,e)),Ox=e=>e*Math.PI/180;function Bie(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function Fie(){return Math.min(gr.largeur,gr.largeur*(1-Math.cos(Ox(gr.ouverture))))}function $8(e,t){const n=gr,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=gc+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(l=>s+l),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*Fie(),vy:a+n.fuiteY*n.hauteur}}function $ie(e,t){const n=gr,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:gc};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,l=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=l;p+=1){const m={x:a.x-c*p/l,y:gc};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Iie(e,t,n,o){const r=gr;if(o<0)return{x:e.lettres[t],y:gc,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=xl((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,l=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*l,sx:l,sy:l,opacite:1-lR(xl((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function D0(e){return{angle:gr.ouverture,lettres:e.lettres.map(t=>({x:t,y:gc,sx:1,sy:1,opacite:1,dedans:!1}))}}function uR(e){return Math.max(...e.map((t,n)=>n*gr.decalage+t.duree))}function _ie(e){const t=gr;return uR(e)+t.fermeture*1.9+t.tenue+t.reouverture}function qie(e,t,n){const o=gr,r=uR(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return D0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Iie(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:gc,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-xl((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*xl((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const l=xl((n-a)/o.reouverture);return{angle:o.ouverture*F8(l),lettres:e.lettres.map(f=>({x:f,y:gc-o.revient*(1-F8(l)),sx:1,sy:1,opacite:lR(xl(l*1.4-.25)),dedans:!1}))}}function Go(e,t){const n=document.createElementNS(cR,e);return n.setAttribute("class",t),n}function Ks(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Oie=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Uie(e){const t=gr;ae(e),e.setAttribute("aria-label",Pie);const n=document.createElementNS(cR,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Go("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Go("rect","");o.append(s);const i=Go("rect","porte-embrasure"),a=Go("g","porte-lettres"),c=Go("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const l=[...a0].map(P=>{const S=Go("text","porte-lettre");return S.textContent=P,S}),f=Go("path","porte-trait"),d=Go("path","porte-trait"),h=Go("circle","porte-poignee"),p=Go("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Die,g=Rie;function y(){const P=Go("text","porte-lettre porte-mesure");n.append(P);const S=I=>(P.textContent=I,P.getComputedTextLength?.()??0),T=S(a0);if(T>0){const I=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(I)?I:Tie;g=T-B,m=[...a0].map((_,F)=>S(a0.slice(0,F))+(S(a0[F])-B)/2)}P.remove()}let b=$8(g,m),M=[],x=0;function A(){b=$8(g,m),M=b.lettres.map((T,I)=>$ie(b,I)),x=_ie(M);const P=t.perspective*t.largeur*Math.sin(Ox(t.ouverture)),S=b.yB+P+t.trait;Ks(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*B8,height:S*B8})}function w(P){const{x0:S,xR:T,yT:I,yB:B}=b,_=Ox(P.angle),F=T-t.largeur*Math.cos(_),R=t.perspective*t.largeur*Math.sin(_),U=Math.max(0,Math.min(F,T)-S);Ks(i,{x:S,y:I,width:U,height:t.hauteur}),Ks(s,{x:S-30,y:I-3,width:U+30,height:t.hauteur+6}),Ks(d,{d:`M${T} ${I}L${T} ${B}L${F} ${B+R}L${F} ${I-R}Z`}),Ks(f,{d:Bie(S,T,F,I,B)});const O=Math.abs(T-F)/t.largeur,W=.2,j=F+(T-F)*W,Y=I-R*(1-W),ee=Y+(B+R*(1-W)-Y)*t.poigneeY,le=O>=.2;Ks(h,{cx:j,cy:ee,r:t.poigneeEpais*.75,opacity:le?1:0}),Ks(p,{x1:j,y1:ee,x2:j+(Math.sign(T-F)||1)*t.poignee*O,y2:ee,"stroke-width":t.poigneeEpais,opacity:le?1:0}),l.forEach((z,Q)=>{const X=P.lettres[Q],te=X.dedans?c:a;z.parentNode!==te&&te.append(z),Ks(z,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let C=0,L=!1;const k=ta({step(){C+=1},draw(){const P=C*1e3/fo-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=x;T&&L||(L=T,w(T?D0(b):qie(b,M,S)))}});return A(),w(D0(b)),{demarrer(){y(),A(),w(D0(b)),C=0,L=!0,!Oie()&&!k.running&&k.start()},arreter(){k.stop(),w(D0(b))}}}const fm="http://www.w3.org/2000/svg",nd=" ",As={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Nie={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},R0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let $i=!1,od=null,yu="pixele",si=null,Ba="",K3=null,fR=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function c0(e,t,n){const o=document.createElementNS(fm,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Vn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Ki=(e,t,n)=>`${Vn(e)} ${e>1?n:t}`;function dm(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Qie=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function jie(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const Gie=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function zie(){const e=ue("div","carnet-vol"),t={duree:F0(pT),score:F0("zephyr"),distance:F0(hT)},n=Lt.dernierVol;for(const[o,r]of Qie){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?jie(a,s):o==="distance"?a.append(Vn(s),ue("small","","m")):a.textContent=Vn(s),i.append(a),s>0&&n){const c=n[o],l=c>=s,f=ue("div",l?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Gie(c):o==="distance"?`${Vn(c)} m`:Vn(c);f.append(d,ue("div","carnet-dernier",l?"record battu au dernier vol":`dernier vol${nd}: ${p}`)),i.append(f)}e.append(i)}return e}function Vie(){const{n:e,nuls:t}=Lt.vols;if(e===0)return null;const n=`sur${nd}${Vn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Vn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function dR(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&Ba&&(Ba="",hm()),Z3(e),E("carnetFermer").focus({preventScroll:!0})}),o}function hR(){const e=new Map(Rr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:Lt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function Jie(e){if(e==="pixele"){const t=hR().titres.length;return["films",t>0?Ki(t,"titre","titres"):"titres"]}if(e==="carte"){const t=Lt.reconnus("carte").length;return["pays",t>0?Ki(t,"pays","pays"):"pays"]}return null}const Wie=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Hie(){const e=ue("div","carnet-liste");for(const t of Ql){const n=Lt.niveaux(t),o=ue("div",t===yu?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Qb[t]);r.type="button",r.setAttribute("aria-pressed",String(t===yu));const s=n.filter(l=>l.gagnes>0).length;r.setAttribute("aria-label",`${Qb[t]}, ${Ki(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=Jie(t);a&&i.append(dR(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const l of n)c.append(ue("i",Wie(l)));o.append(i,c),o.addEventListener("click",()=>Kie(t)),e.append(o)}return e}function Yie(e,t){const{haut:n,rayon:o,bord:r}=R0,s=2*Math.PI*o,i=t/e.length,a=l=>[(l+.5)*i,n-o-4-l*R0.pas],c=document.createElementNS(fm,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let l=0;l+1<e.length;l++){const[f,d]=a(l),[h,p]=a(l+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[l]?.gagnes??0)>0&&(e[l+1]?.gagnes??0)>0;c.append(c0("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((l,f)=>{const[d,h]=a(f);if(l.joues===0)c.append(c0("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/R0.grains-.1}`}));else{const m=l.gagnes>0;c.append(c0("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(c0("circle","carnet-coeur",{cx:d,cy:h,r:R0.coeur}))}const p=c0("text",l.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function pR(){const e=D("carnetMontee");e&&(ae(e),e.append(Yie(Lt.niveaux(yu),e.clientWidth||R0.largeur)))}const l0=e=>`moy. ${Vn(e/1e3,1)}${nd}s`,Xie={pixele:l0,memoire:l0,carte:l0,compte:l0,pansophie:l0,code:e=>`${Vn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${nd}${Vn(e/1e3,2)}${nd}s`};function mR(){const e=E("carnetDetail");ae(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of Lt.niveaux(yu)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",Ki(o.joues,"joué","joués")),ue("span","",Ki(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",Xie[yu](o.moyenne)))),n.append(r)}e.append(t,n),pR()}function Kie(e){yu=e;for(const t of uo(".carnet-jeu",E(As.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}mR()}function Zie(){const e=E(As.stats);ae(e);const t=ue("div","carnet-sous-vol"),n=Vie();n&&t.append(n),t.append(dR("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(zie(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(Hie(),s),e.append(o,r),mR()}function eae(){const e=E(As.films);ae(e);const{titres:t,annees:n}=hR();if(t.length===0){dm(e,"Aucun titre",` reconnu sur ${Vn(Rr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}dm(e,Ki(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Vn(Rr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function tae(e){const t=KT(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(fm,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(fm,"path");return c.setAttribute("d",t.d),a.append(c),a}function hm(){const e=E(As.pays);ae(e);const t=new Set(Lt.reconnus("carte")),n=si?si.filter(i=>t.has(i.fr)).length:t.size,o=si?` sur ${Vn(si.length)}`:"",r=n>0?dm(e,Ki(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):dm(e,"Aucun pays",` reconnu${o}`);if(Ba&&t.has(Ba)&&r.append(` · ${Ba}`),!si)return;const s=ue("div","carnet-pays carnet-corps");for(const i of si){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(tae(i)),a.addEventListener("click",()=>{Ba=i.fr;const c=e.scrollTop;hm(),e.scrollTop=c}),s.append(a)}e.append(s)}function nae(){const e=E(As.jour);ae(e);const t=ue("div","carnet-jour"),n=ki.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Vn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${Ki(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{pm(),ki.armer(),fR()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function Z3(e,t=!0){const n=As[e??"stats"],o=As[od??"stats"],r=E(n);if(!(n===o&&r.classList.contains("ouverte"))){E("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(As)){const i=E(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,od=e,E("carnetTitre").textContent=Nie[e??"stats"]}}function I8(){const e=od;e&&(Z3(null),E(As.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function oae(){return $i}function e5(e){Eie(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function rae(){const e=D("carnet");$i||!e||($i=!0,Ba="",Zie(),eae(),hm(),nae(),si||XT().then(t=>{si=t,$i&&hm()},()=>{}),Z3(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),K3?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function pm(e=!1){if(!$i)return;$i=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),K3?.arreter(),Sie(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function sae(e){fR=e;const t=E("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&rae()}),K3=Uie(E("carnetFermer")),E("carnetFermer").addEventListener("click",()=>{od?I8():pm(!0)}),window.addEventListener("resize",()=>{$i&&pR()}),kr(n=>!$i||n.key!=="Escape"?!1:(od?I8():pm(!0),!0),{section:"home",priority:1})}const jh={fenetre:450,appui:120,lent:400};function _8(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class iae{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>jh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/jh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-jh.fenetre&&r.t<=t-jh.appui);return o.length?_8(o):n.length?_8(n):null}}const k1=3e3,gR=1.2,Ux=60,Zs=20,cs=.75,rd=42*cs,yR=23*cs;function aae(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const cae=(()=>{const e=aae(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<k1-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=rd/cs;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*cs});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*cs});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*cs});else{const c=(25+e()*33)*cs,l=(9+e()*9)*cs;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:l}:{t:"bar",x:s,y:r(),w:l,h:c})}s+=32+e()*30+a}return t})();function lae(e,t){return((e.x-t)%k1+k1)%k1-Ux}function bR(e,t){const n=[];for(const o of cae){const r=lae(o,e);r<-Ux||r>t+Ux||n.push({...o,x:r})}return n}function q8(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function O8(e,t,n,o){for(const r of bR(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+yR;e.fillStyle=nt;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+rd,i+c*a),e.lineTo(s+rd/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")q8(e,s-r.s/2,i-r.s/2,r.s,r.s,4*cs);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&q8(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Vc=.5;class uae{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Zs)*Vc),l=Math.ceil((n+2*Zs)*Vc);(this.cv.width!==c||this.cv.height!==l)&&(this.cv.width=c,this.cv.height=l),a.setTransform(Vc,0,0,Vc,Zs*Vc,Zs*Vc),a.globalAlpha=1,a.clearRect(-Zs,-Zs,t+2*Zs,n+2*Zs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),O8(a,n,t,o)):O8(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Ge=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},bu=e=>1-(1-Math.max(0,Math.min(1,e)))**3,xu=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},fae=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function xR(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const Ro={descente:56,remontee:38,pose:40},rh=(()=>{let e=0;const t={};for(const n of Object.keys(Ro))t[n]=e,e+=Ro[n];return t.fin=e,t})(),dae=rh.fin,U8=440,N8=22,hae=.82;function vR(e,t){const n=rh,o=-t*hae;if(e<n.remontee){const r=e/Ro.descente;return U8+(o-U8)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/Ro.remontee;return o+(N8-o)*xu(r)}if(e<n.fin){const r=(e-n.pose)/Ro.pose;return N8*(1-xu(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function pae(e,t){const n=xR(),o=rh;if(n.saut=vR(e,t),e<o.remontee){const r=e/Ro.descente,s=Ge((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/Ro.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Ge(r),n.sy=.96+.04*Ge(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/Ro.pose,s=1-Ge(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function mae(e,t){const n=rh,o=[],r=vR(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Ge(e/Ro.descente*1.6):1-Ge((e-n.remontee)/Ro.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(Ro.remontee+Ro.pose);o.push([0,1/(1+Math.max(0,r)/70),Ge((s-.4)/.6)])}return o}const Jc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function gae(e){const t=(e%400+400)%400;let n=0;for(;n+1<Jc.length&&Jc[n+1][0]<=t;)n++;const o=Jc[(n+Jc.length-1)%Jc.length][1],[r,s]=Jc[n],i=Ge((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function Q8(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Nx=170,MR=300,L1=34;function yae(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(Q8(e%197),Q8(e%431-14)),peur:0,regard:gae(e),rieur:!1};if(t&&e>=Nx){const r=(e-Nx)%MR;if(r<10){const s=Ge(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<L1){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<L1+10){const s=Math.sin(Math.PI*(r-L1)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const qn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},t5=Math.PI/2;function bae(e){return-t5*fae((e-qn.rotation)/qn.rotationDuree)}const xae=!1;function wR(e,t){return 0}function vae(e){const t=(n,o)=>({k:bu(n/qn.flecheTrace),alpha:1-Ge((n-o)/14)});if(e>=qn.fleche&&e<qn.flecheFin+14)return t(e-qn.fleche,qn.flecheFin-qn.fleche);if(e>=qn.rappel){const n=(e-qn.rappel)%qn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function AR(e){return e===270||e===-90?1:-1}const pa={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function CR(e,t=Math.random){const n=()=>({tours:Math.min(pa.toursMax,Math.floor(t()*(pa.toursMax+1)))+.25,duree:Math.round(pa.dureeMin+t()*(pa.dureeMax-pa.dureeMin))});return{oiseau:{...n(),tours:pa.oiseau},lettres:Array.from({length:e},n)}}function Mae(e){return 1-(1-Math.max(0,Math.min(1,e)))**pa.freinage}function kR(e,t,n=.25){return t*n*4*t5*(1-Mae(e))}const LR={ecart:5};function wae(e){return Math.max(0,...e.lettres.map((t,n)=>n*LR.ecart+t.duree))}function Aae(e,t,n,o){return kR((t-e*LR.ecart)/o.duree,n,o.tours)}const Qx=34;function Cae(e,t,n){return(e+t*t5)*(1-xu(n/Qx))}const kae=34;function Lae(e,t,n){if(!(n||!(t>=0&&t<kae))){if(t<7){const o=bu(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const mm=60;function Eae(e){return e===null||e<=0?1:1-2*Ge((e-10)/35)}function n5(e,t){return t.h>0?e.h/t.h:1}function Sae(e,t,n,o){const r=n5(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,l=d=>s?t.h-d:d,f=[];for(const d of bR(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+rd):d.x;f.push({t:"gate",x:i(p),w:rd/r,cy:a(l(h)),gap:d.gap/r,half:(d.gap/2+yR)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(l(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(l(h)),s:d.s/r})}return f}function Pae(e,t){return gR/n5(e,t)}function Tae(e,t,n){const o=n5(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Dae(e){return xu(e/mm)}function Rae(e){return Ge((e-mm*.4)/(mm*.6))}const Ft={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function ER(){const e=Ft.touche-Ft.entre,t=Ft.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Ft.entre,plane:Ft.entre+e*.38,freine:Ft.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const SR=(22.4-12)/24,bo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Yg(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],l=a-s,f=(t-s)/l,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*l*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*l*(h-d)}function Gh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,l,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+l[h])*s+(2*a[h]-5*c[h]+4*l[h]-f[h])*s*s+(-a[h]+3*c[h]-3*l[h]+f[h])*s*s*s);return[d(0),d(1)]}function j8(e){const t=Ft.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Ft.ecart+n:e.oiseau.gauche-Ft.ecart-n,a={x:e.cible.x+8*Ft.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Bae(e){return[[e.entre,Ft.battements],[e.plane-.06,Ft.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function Fae(e){return[[e.entre,Ft.ailes],[e.plane-.06,Ft.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Ft.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function $ae(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Wc=1/240;class Iae{constructor(t){this.scene=t}horaire=ER();signature="";phases=[];parcours=[];longueurs=[];ficelle=new ZD;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+SR*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Bae(n),r=Math.ceil((n.fin-n.entre)/Wc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Wc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*bo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Wc,a+=2*Math.PI*Yg(o,g)*Wc}const l=i[Math.round((n.touche-n.entre)/Wc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/l));const{cles:f}=j8(this.scene),d=[0];let h=Gh(f,0);for(let m=1;m<=400;m++){const g=Gh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Wc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=j8(o),i=Ft.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[l,f]=Gh(r,c);const d=Gh(r,Math.min(1,c+.01))[0]-l,h=this.lire(this.phases,t);let p=Yg(Fae(n),t);t>n.freine+.08&&t<n.touche&&(p=Ft.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Yg($ae(n),t)+p*Math.sin(h);const g=i*26*bo(n.touche-.02,n.touche+.06,t)*(1-bo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,x=1;if(a<1){const A=.18-.1*bo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-bo(n.freine-.1,n.freine+.1,t)),b+=-13*bo(n.freine-.06,n.freine+.2,t)*(1-bo(n.touche-.1,n.touche,t));const w=bo(n.plane-.05,n.plane+.15,t)*(1-bo(n.freine-.15,n.freine,t))*bo(o.nom.bas+20,o.nom.bas+110,f),C=2*Math.PI*(t-n.plane)/1.4;l+=Ft.balance*Math.sin(C)*w,b+=7*Math.cos(C)*w,y+=5*Math.cos(C)*w,m-=5*Math.cos(C)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);x=1-w,M=1+.6*w;const C=(k,P,S)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*S):0;if(b=C(n.touche,-11*i,13)+C(n.reTouche,Ft.cote*4*i,15),t<n.saut)l=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);l=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else l=o.cible.x,f=o.cible.y;const L=bo(n.repos,n.fin,t);b*=1-L,M=1+(M-1)*(1-L),x=1+(x-1)*(1-L)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=bo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:l,y:f,rot:b,ex:M,ey:x,aG:y,aD:m,fini:t>=n.fin}}}let G8=null;function _ae(){return typeof Path2D>"u"?null:(G8??=yie.map(e=>new Path2D(e)),G8)}let Hc=null;function qae(e){return Hc??=document.createElement("canvas"),(Hc.width!==e.width||Hc.height!==e.height)&&(Hc.width=e.width,Hc.height=e.height),Hc.getContext("2d")}function Oae(e,t,n,o,r){const s=_ae();if(!s||t.fini)return;const i=qae(e.canvas);if(!i)return;const a=n/24,c=o/a,l=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+SR*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),l(i);const M=iR(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(ps(A.pts,A.ferme)));i.lineWidth=c*Ao.tranche,i.stroke(new Path2D(ps(gie))),i.globalCompositeOperation="destination-out";const x=new Path2D(ps(M.gomme,!0));i.lineWidth=c+2*bl.marge,i.fill(x),i.stroke(x),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),l(e),e.lineWidth=c*Ao.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(ps(A.pts)));for(const A of M.bords)e.fill(new Path2D(ps(aR(A,c,c*Ao.ecrit),!0)));e.translate(0,bl.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const Lo={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Uae='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Nae=44,PR=30,TR=34,DR=9;(Lo.texte.length-1)*DR+PR+TR;function Qae(e,t){return`${e.poids} ${t}px ${Uae}`}function RR(e,t,n){e.font=Qae(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function z8(e,t,n,o,r){const s=RR(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const l=e.measureText(c).width;if(a===r)return{x:i,w:l};i+=l+n.esp*o,a++}return{x:i,w:0}}function V8(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=RR(e,o,r);let l=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*DR,p=Math.max(0,Math.min(1,h/Nae)),m=Math.max(0,Math.min(1,(h-PR)/TR)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=l,x=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(l+y/2,n-A),e.rotate(b),e.translate(-(l+y/2),-(n-A))}x(),e.restore(),l+=y+o.esp*r,f++}e.restore()}const ms=3,sd=20,J8=sd+rh.remontee,vu=sd+dae,Xg=ER().fin*60,BR=vu-30,jae=12,Gae=72,FR=60,zae=40,Vae=90,Je={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ii=null,Kr=null,jx=null,$R=0,ce=0,ve="repos",$e=!1,gm=0;const Ut=1/0;let Mu=Ut,wu=Ut,Cr=Ut,sf=-1,ym=0,IR=Math.random,Ja=CR([...Lo.texte].length,IR),id=0,bm=0,Kg=null,yr=Ut,_2=Ut,sh=Ut,ih=Ut,xm=Ut,q2=!1,vm=null,eo=null,_i=null,Bo=null,or={x:0,y:0},ad=!1,cd=!1,no=null,af=!1,Fo=!1,o5=Ut,O2=0,E1=1,Gx=0,cf=null,ld=!1,qi=null,ud=!1;function qs(){return typeof matchMedia=="function"&&matchMedia(xd).matches}function Jae(){if(!Fo)return null;if(qi)return qi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Wae=56;function Rn(){const e=Kr?.width??0,t=Kr?.height??0,n=t>e,o=t/2,r=Jae();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Wae:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function _R(e){return e.h/2-11*ms-(e.port?56:22)}function qR(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Kr||!t)return null;const n=Kr.ctx,o=Lo.taille*e.titreEch,r=z8(n,e.cx,Lo,o,0),s=z8(n,e.cx,Lo,o,[...Lo.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},l=11*ms;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-l,droite:e.cx+l,haut:e.cy-l,bas:e.cy+l},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function W8(e,t){if(!$e&&e<sd)return null;let n=t.cx,o=t.cy,r=ms,s;$e?s=xR():e<vu?s=pae(e-sd,_R(t)):s=yae(e-vu,ve==="repos"),n+=s.dx,$e||Lae(s,e-Mu,qs());let i=0;if(e>=wu&&e<Cr){const h=e-wu;i=wR();const p=(h-qn.rotation)/qn.rotationDuree;!$e&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Cr;if(a>=0&&!$e&&xae){i=Cae(ym,sf,a);const h=Math.abs(ym+sf*(Math.PI/2));if(h>.1&&a<Qx){const p=a/Qx;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Ge(p*1.4)))}}else if(a>=0&&!$e&&a<Ja.oiseau.duree){const h=a/Ja.oiseau.duree;i=kR(h,sf,Ja.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Ge((h-.75)/.25))}ve==="calibre"&&e>=yr&&(n+=or.x,o+=or.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(or.x,or.y)/12)));const c=e-sh;!$e&&c>=0&&c<FR&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let l=1;const f=e-ih;if(f>=0&&eo)if(f<Je.elan){const h=Ge(f/Je.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Je.elan)/(Je.pose-Je.elan)),p=xu(h);n=eo.de.x+(eo.vers.x-eo.de.x)*p,o=eo.de.y+(eo.vers.y-eo.de.y)*p,r=ms+(1-ms)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,l=1-Ge(h*2)}let d=o+s.dy*(r/ms)-s.saut*(r/ms)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));l*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:l}}function Hae(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Fm(e,t.o.queue),e.fill(),t.o.rieur?U$(e):Md(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Yae(e,t,n){if(t.ombre<=0)return;const o=ce-sd;if(!$e&&o>=0&&ce<vu){for(const[i,a,c]of mae(o,_R(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/ms),3.6*s*(t.s/ms),0,0,7),e.fill(),e.restore()}function Xae(){const e=[],t=Math.min(Mu,ce);for(let n=vu+Nx+L1;n<t;n+=MR)e.push([n,.45]);return qs()||e.push([Mu+24,.35]),e}function Kae(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Xae()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=nt;for(let a=0;a<6;a++){const c=a%2?1:-1,l=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+l*9+26*bu(i)*(.6+l*.3)),n-2-6*bu(i)*(1+l*.4),(1.4+l*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Zae(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function ece(e,t){if(ce<wu)return;const n=(1-id)*(1-Math.min(1,Math.max(0,ce-Cr)/10));if(n<=0)return;const o=ce-wu,r=$e?-Math.PI/2:bae(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=$e?1:Math.min(1,o/qn.trace);if(e.setLineDash([a*640,9999]),Zae(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*($e?1:Ge((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=Cr)return;const c=$e?{k:1,alpha:1}:vae(o),l=n*c.alpha;if(l<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*l,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*l*Ge((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function tce(e,t){if(ve==="calibre"&&ce>=yr){const r=ce-yr;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*bu(a),0,7),e.stroke(),e.restore()}return}const o=ce-sh;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Ge(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*bu(r),0,7),e.stroke(),e.restore()}}function nce(e,t){const n=eo?.cadre;if(!n)return;const o=Ge(t/.5),r=Ge((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,l=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+l])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(l/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+l),e.arc(m,a+l-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+l-f-p);e.stroke()}e.restore()}let vl=0,H8=-1;function OR(e){Math.abs(e-H8)<.004||(H8=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function Y8(e,t,n){vl=1-(1-vl)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function r5(){if(!Kr)return;const e=Kr.ctx,t=Rn();e.clearRect(0,0,t.w,t.h),vl=0;const n=ce-ih;let o=n>=0?1-Ge((n-Je.voile[0])/(Je.voile[1]-Je.voile[0])):1;if(Fo){o=Math.min(o,1-Ge((ce-_2)/Vae));const i=1-Ge((ce-o5)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,vl=1-(1-vl)*(1-i*o),e.fillStyle=Ye,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&Y8(e,t,o),jx?.cacher()}else{const i=$e?1:Ge(ce/50);ld=t.port&&qs(),jx?.dessiner(t.w,t.h,O2,i*.85,o,ld?"couche":"droit"),o>0&&Y8(e,t,o)}n>=0&&!Fo&&nce(e,(n-Je.cadre[0])/(Je.cadre[1]-Je.cadre[0]));const r=no&&n<0?no.etat(ce/60):null;if($e||ce>=J8){const i=Lo.taille*t.titreEch;if(n<Je.titre[0]||!eo?.titre)n<Je.titre[0]&&V8(e,t.cx,t.titreY,Lo,i,$e?1/0:ce-J8,af?0:1,oce());else{const a=xu((n-Je.titre[0])/(Je.titre[1]-Je.titre[0])),c=eo.titre,l={...Lo,esp:Lo.esp+(c.esp-Lo.esp)*a};V8(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,l,i+(c.taille-i)*a,1/0,af?0:1-Ge((a-.7)/.3))}}const s=W8(ce,t);if(s&&ad===!1){if(Yae(e,s,t),n<0&&Kae(e,s),ece(e,t),tce(e,t),n>=Je.elan&&n<Je.pose+12){e.save(),e.fillStyle=nt;for(let i=1;i<=5;i++){const a=W8(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Ge((n-Je.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Hae(e,s)}r&&no&&!r.fini&&!af&&(hie(e,no.ficelle.points(),no.scene.taille/48,H),Oae(e,r,no.scene.taille,1.5,H)),OR(vl)}function oce(){const e=ce-Cr;if(!($e||!(e>=0)||e>wae(Ja)))return t=>Aae(t,e,sf,Ja.lettres[t])}let zx="";function UR(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&ce>=yr?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!$e&&ce-yr<zae);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===zx)return;zx=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function rce(){if(Rn().port&&qs()){NR();return}QR()}function NR(){ve="tourne",wu=ce,_2=Ut,Cr=Ut,id=bm=0,Kg=null,cf=null,Bo?.(),Bo=q2?A7(e=>{if(ve!=="tourne")return;Kg??=e.roll,cf=e.roll-Kg;const t=Math.abs(cf);bm=Math.max(0,Math.min(1,(t-12)/30))}):null}function QR(){if(!q2||ud){Wx(K8());return}ve="calibre",yr=ce+K8(),_2=yr,_i=new iae,xm=Ut,Bo?.(),Bo=A7((e,t)=>{ve!=="calibre"||!_i||ce<yr||(_i.ajouter(e,t),xm=ce)})}function jR(e){if(!Ii||!Kr||ve==="depart"||ve==="parti")return;const t=!$e&&qs()&&!e.port;if(t&&!Fo){const n=ld;ld=!1;const o=AR(HR());Ii.ouvrirApercu(n?(r,s)=>sce(e,o,r,s):void 0),Fo=!0,o5=n?-Ut:ce,D("taw")?.classList.add("apercu","entree-titre"),zR()}else!t&&Fo&&(U2(),D("taw")?.classList.remove("apercu","entree-titre"),Ii.fermerApercu(),Fo=!1)}function X8(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function sce(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=X8("#tawCanvas",s,i),l=X8("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return qi={t:ce,ecran:a,canevas:f,origine:{x:f.x-(l?l.x:f.x)+n/2,y:f.y-(l?l.y:f.y)+o/2},hautCadre:l?l.y+i:null},{obs:Sae(O2,a,f,t),allure:Pae(a,f)}}const s5=()=>document.querySelector("#taw .g-cadre"),GR=()=>document.querySelector("#taw .g-bande");function zR(){if(!qi)return;const e=ce-qi.t,t=s5(),n=GR();if(e>=mm||!t){U2();return}const{canevas:o,ecran:r,origine:s}=qi,i=Dae(e),a=Tae(i,r,o),c=Rae(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function U2(){qi=null,D("taw")?.classList.remove("liaison");const e=s5();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=GR();t&&(t.style.opacity="")}function ice(e){const t=s5();if(!qi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function ace(){const e=Math.max(0,ce-Gx);if(Gx=ce,$e)return;const t=ve==="tourne"&&q2?Eae(cf):1;E1+=(t-E1)*.3,O2+=gR*E1*e}let Vx=!1;function VR(e){const t=Vx&&!e.port;Vx=e.port,!(!t||!qs())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&JR()}function JR(){ym=ve==="tourne"?wR():0,Cr=ce,sf=AR(HR()),Ja=CR([...Lo.texte].length,IR)}function K8(){return Cr===Ut?0:Math.max(0,Cr+Ja.oiseau.duree+jae-ce)}function WR(e){af=qs()&&!e.port&&ve!=="repos"&&ve!=="demande"}function Jx(){ace(),VR(Rn()),jR(Rn()),zR(),cd&&ve==="repos"&&ce>=BR&&Mm();const e=Rn();if(ve==="demande")vm!==null&&($e||qs()||ce-Mu>=24)&&rce();else if(ve==="tourne")id+=(bm-id)*.3,e.port||(Cr===Ut&&JR(),Bo?.(),Bo=null,QR());else if(ve==="calibre"&&_i){if(e.port&&qs()){NR();return}const t=_i.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};or={x:or.x+(n.x-or.x)*.3,y:or.y+(n.y-or.y)*.3},ce-yr>Gae&&xm===Ut&&(Bo?.(),Bo=null,Wx())}else if(ve==="note")ce-sh>=($e?20:FR)&&Wx();else if(ve==="depart"){const t=ce-ih,n=D("taw");Fo&&t>=Je.voile[0]&&n?.classList.remove("apercu"),t>=Je.titreReel&&n?.classList.remove("entree-titre"),t>=Je.bande&&n?.classList.remove("entree-bande"),t>=Je.pose&&!ad&&(ad=!0,Fo?Xt.finApercu({garderTenue:ud}):Xt.envol()),t>=Je.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Je.fin&&YR()}}function HR(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function cce(){if(ve!=="calibre"||!_i||ce<yr)return;const e=_i.reference(performance.now());e&&lX(e),ud=!0,Bo?.(),Bo=null,ve="note",sh=ce,or={x:0,y:0}}function Wx(e=0){if(!Ii)return;if(ve="depart",ih=ce+e,Fo){Xt.choisirDepart(Je.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),eo=ice(Z8);return}if($e){Ii.ouvrirVol(ud),Xt.envol(),ad=!0,YR();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ii.ouvrirVol(ud),eo=Z8()}function Z8(){const e=Rn(),t=Xt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),l=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*l,taille:l,esp:f/l})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function YR(){ve="parti",OR(0),U2(),Fo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(gm),Bo?.(),Bo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ii?.fermerAccueil()}function XR(e){if(ve==="parti"||(ce=$e?ce+1:(e-$R)/1e3*60,Jx(),ve==="parti"))return;if(WR(Rn()),no&&ce<Xg&&(no.scene=qR(Rn())??no.scene),no?.avancerFicelle(ce/60),no&&ce>=Xg){const n=no.relaisFicelle();n&&Lie(n)}r5(),UR(Rn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),e5(ve==="repos"&&!cd&&($e||ce>=Math.max(vu,Xg))),gm=requestAnimationFrame(XR)}function Mm(){if(!(ve!=="repos"||oae())){if(e5(!1),!$e&&ce<BR){cd=!0,Bp();return}cd=!1,Mu=ce,ve="demande",vm=null,Bp().then(e=>{q2=e,vm=e,$e&&Jx()}),$e&&Jx()}}function lce(){if(!Kr)return;Kr.measure(),Vx=Rn().port,cancelAnimationFrame(gm),$e=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,$R=performance.now(),ce=0,ve="repos",Mu=wu=Cr=yr=_2=sh=ih=Ut,id=bm=0,ym=0,af=!1,xm=Ut,vm=null,eo=null,_i=null,ad=!1,cd=!1,Fo=!1,o5=Ut,U2(),O2=0,E1=1,Gx=0,cf=null,ld=!1,D("taw")?.classList.remove("apercu"),or={x:0,y:0},zx="",D("accueilMot")?.classList.remove("on"),ki.quitter(),pm();const e=$e?null:qR(Rn());no=e?new Iae(e):null,e5($e),r5(),gm=requestAnimationFrame(XR)}function uce(e){Ii=e,jx=new uae(E("accueilFond")),Kr=cv(E("accueilCanvas"),()=>{ve!=="parti"&&(jR(Rn()),WR(Rn()),VR(Rn()),r5(),UR(Rn()))}),E("home").addEventListener("click",Mm),E("home").addEventListener("pointerdown",cce),kr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(Mm(),!0),{section:"home"})}const fce=new Set(["parfait"]),dce=8e3;let Au=null,lf=0,xo=null;function KR(){return Au?D(Au.section):null}function ZR(){return!!KR()?.querySelector(".g-over.show")}function hce(){xo?.classList.remove("on")}function pce(){if(lf=0,!Au||ZR())return;const e=KR()?.querySelector(".g-cadre");e&&(xo||(xo=document.createElement("button"),xo.type="button",xo.className="link g-passe",xo.textContent="Je passe",xo.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),mce()})),xo.parentElement!==e&&e.appendChild(xo),xo.offsetWidth,xo.classList.add("on"))}function mce(){const e=Au;!e||ZR()||e.passer()}function gce(e){i5(),!fce.has(e.key)&&(Au=e,lf=setTimeout(pce,dce))}function i5(){lf&&clearTimeout(lf),lf=0,hce(),xo?.remove(),Au=null}const wm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function yce(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,l=xt.vie[0]+(xt.vie[1]-xt.vie[0])*r;if(t>l)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=xt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(xt.monte[0]+(xt.monte[1]-xt.monte[0])*a),M=xt.frein,x=xt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*xt.flotte*wm(f*2),C=t/l;return{x:e.x+y*A/M+w,y:e.y+x*f+(b-x)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:C<.75?1:1-(C-.75)/.25}}const bce=xt.effrite+xt.vie[1],xce={cote:150,haut:140,bas:260};let S1=null;function Hx(){S1?.boucle.stop(),S1?.cv.remove(),S1=null}function vce(){return F1.map(e=>Wv(e,1))}function Mce(e,t){return xt.effrite*wm(e+(t-.5)*.25)}function wce(e,t){const n=wm(e/(t*xt.vert));return{vire:n*n*(3-2*n),installe:wm(e/xt.installe)}}const Ace=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Cce(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function kce(e){if(Hx(),Cce())return!1;const t=gS(e,xce);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:l,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+l)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=gP(s,r,t.ch,m,{forme:"papier",petite:xt.petit*o,grande:xt.grand*o,long:xt.long},Math.random),y=bP(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=yP(g),x=vce(),A=g.map((S,T)=>{const I=S.cx/o,B=S.cy/o,_=[0,0,0,0,0,0,0].map(()=>Math.random()),F=x[Math.floor(Math.random()*x.length)]??"#16160F";return{p:{x:I,y:B,ox:h,oy:p,h:_},m:S,place:M.places[T]??{x:0,y:0},depart:Mce(Math.hypot(I-h,(B-p)*2)/b,Math.random()),teinte:F,papier:S.pixels.length>=o*o,parti:!1}}),w=Sb(s,r,g,M),C=Sb(s,r,g,M,S=>Ace(A[S]?.teinte??"#16160F"));if(!w||!C)return!1;let L=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const T=yce(S.p,L-S.depart);if(!T)continue;const I=xt.vie[0]+(xt.vie[1]-xt.vie[0])*S.p.h[2],{vire:B,installe:_}=wce(L-S.depart,I),F=S.m,R=F.x1-F.x0+1,U=F.y1-F.y0+1,O=R/o,W=U/o,j=F.x0/o-S.p.x,Y=F.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*_),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*_),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,S.place.x,S.place.y,R,U,j,Y,O,W)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(C,S.place.x,S.place.y,R,U,j,Y,O,W),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const ee=F.long?2:3,le=F.long?4.5:3,z=O+(ee-O)*B,Q=W+(le-W)*B;n.fillRect(-z/2,-Q/2,z,Q)}else n.globalAlpha=T.alpha*B,n.drawImage(C,S.place.x,S.place.y,R,U,j,Y,O,W)}n.globalAlpha=1},P=ta({step(){L+=1e3/fo;for(const S of A)S.parti||L<S.depart||(S.parti=!0,y.retirer(S.m));return L<bce?!0:(Hx(),!1)},draw:k});return yS(t,"zconfettis"),k(),S1={boucle:P,cv:t.cv},P.start(),!0}const Lce=420,eC=280,Ece=50,N2=380,a5=160,Yc=560,eB=180,tB=a5+20+N2,Zg=tB+eB,ii=a5+20+N2,Yx=Lce,Sce=380,ey=170,u0=1900,nB="rgba(22,22,15,0.08)",oB="var(--slow)",rB="var(--bouclier)",Tc=new Map,Xx=new Map;let Oo=null,sB=null;function Pce(e,t){for(const n of e)Tc.set(n.key,n);sB=t}function Kx(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function c5(){D("defiBanner")?.classList.remove("on")}let di=null,Cu=!1,uf=null,ai=null,l5="0%",Am="0%",Zx=0;function Tce(){Cu&&Q2();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),uf=e.parentElement,!uf))return;ai=document.createElement("div"),ai.dataset.zspacer="1",ai.style.height=`${o.bottom-n.top}px`,ai.style.width="100%",ai.style.pointerEvents="none",uf.insertBefore(ai,e);const r=(c,l,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${l.left}px`,c.style.top=`${l.top}px`,c.style.width=`${l.width}px`,c.style.height=`${l.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=nB};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Zx=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";l5=a(s),Am=a(i),s&&(s.style.height="100%",s.style.background=oB),i&&(i.style.height="100%",i.style.background=rB,i.style.marginLeft="auto"),document.body.append(e,t),di=e,Cu=!0,Xt.holdGauges(!0)}function Q2(){if(Cu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",l5],["tawWipeFill",Am]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??uf;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}ai?.remove()}D("zTimebar")?.remove(),Xt.holdGauges(!1),di=null,Cu=!1,uf=null,ai=null}let wt=null,oo=null,B0=null,Ul=null;function Dce(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(j2(),wt=document.createElement("div"),wt.id="zHud",wt.style.left=`${o.left}px`,wt.style.top=`${o.top}px`,wt.style.width=`${o.width}px`,wt.style.height=`${o.height}px`,oo=t.cloneNode(!0),oo.removeAttribute("id"),oo.removeAttribute("aria-live"),oo.style.left=`${r.left+r.width/2-o.left}px`,B0=n.cloneNode(!0),B0.removeAttribute("id"),B0.style.left=`${s.left+s.width/2-o.left}px`,wt.append(oo,B0),document.body.appendChild(wt),document.body.classList.add("zhud"),Ul=e,e.style.visibility="hidden")}let u5=!1,ff=null;function Rce(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function fd(){if(!u5||!wt||!oo)return;const e=parseFloat(wt.style.left)||0,t=parseFloat(wt.style.top)||0,n=e+(parseFloat(wt.style.width)||0)/2,o=oo.getBoundingClientRect().width,r=mt.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Rce():0,a=s+i+o;oo.style.left=`${n+a/2-o/2-e}px`,r&&mt.placer(n-a/2+s/2,t)}function Bce(){if(f5(),!(!wt||!oo)){if(u5=!0,typeof ResizeObserver=="function"){ff=new ResizeObserver(()=>fd()),ff.observe(oo);const e=mt.bloc();e&&ff.observe(e)}fd()}}function f5(){ff?.disconnect(),ff=null,u5=!1}function Fce(){const e=Ul,t=wt;Gce(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${ey}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${ey}ms ease`,t.style.opacity="0"),Ul=null,window.setTimeout(()=>{j2(),e&&(e.style.transition="",e.style.opacity="")},ey)}function j2(){f5(),D("zHud")?.remove(),document.body.classList.remove("zhud"),Ul&&(Ul.style.visibility=""),Ul=null,wt=null,oo=null,B0=null}function d5(){return Oo?Tc.get(Oo)??null:null}function h5(){const e=d5();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function ev(e){if(!di||!Oo||h5())return;const t=d5();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(di.style.transition="top .30s cubic-bezier(.42,0,.18,1)",di.offsetWidth):di.style.transition="none",di.style.top=`${r.top}px`)}function tv(e){if(!wt||!Oo||h5())return;const t=d5();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(wt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",wt.offsetWidth):wt.style.transition="none",wt.style.top=`${o.top}px`,fd())}function tC(){ev(!1),tv(!1)}function nC(e){return e.filter(t=>t==="plein").length}function oC(e,t){ae(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function $ce(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Ice(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const _ce={diamonds(e){if(!oo)return;const t=oo;if(t.classList.contains("dia")){const n=nC($ce(t));oC(t,e),nC(e)>n&&Ice(t),fd();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),oC(t,e),t.style.opacity="1",fd()},170)},entame(e){mt.entamer(e)},time(e){const t=di?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&mt.acquire(),tle()}};function qce(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Oce(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Uce(){const e=Xt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Xt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${Yc}ms ${s}`,`top ${Yc}ms ${s}`,`font-size ${Yc}ms ${s}`,`letter-spacing ${Yc}ms ${s}`,`text-indent ${Yc}ms ${s}`,`font-weight ${Yc}ms ${s}`].join(", "),r.style.left=`${Oce(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Nce(){const e=D("tawLives");e&&uo(".heart",e).forEach((t,n)=>{const o=90+n*Ece;t.style.transition=[`transform ${eC}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${eC}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Qce(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=a5+20+N2;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function jce(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Zx>0?Zx:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,l=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${l}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${ii}ms ease`,f.style.backgroundColor=nB;n.style.transition=`background-color ${ii}ms ease, width ${ii}ms ${r}`,n.style.backgroundColor=oB,n.style.width=l5,o.style.transition=[`background-color ${ii*.6}ms ease`,`width ${ii}ms ${r}`,`margin-left ${ii}ms ${r}`].join(", "),o.style.backgroundColor=rB,o.style.width=Am,o.style.marginLeft=`calc(100% - ${Am})`}function Gce(){const e=D("tawLives");if(e)for(const t of uo(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function zce(){const e=D("tawLives");if(e)for(const t of uo(".heart",e))t.style.transition=[`transform ${Yx}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Yx*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function Vce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${N2}ms ease`,t.offsetWidth,t.style.opacity="0")}}function Jce(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${ii}ms ease`,t.style.opacity="1")}}function ku(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of uo(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Cu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of uo(".zmorph-title"))o.remove()}let nv=null;function iB(e="taw"){dd();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),nv=o}function dd(){nv?.remove(),nv=null}let ov=null;function Wce(e,t,n){if(p5(),!e||!t||!(t.width>0))return;const o=Hce(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),ov=o,n?kce(o):vP(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${Sce}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Hce(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of uo("[id]",t))n.removeAttribute("id");for(const n of uo("button",t))n.remove();return t.className="zover",Gq(t),t}function p5(){ov?.remove(),ov=null}function Yce(){Q2(),j2(),dd(),p5(),ku(),document.body.classList.remove("zdefi")}let Ml=null;const Xce="(orientation: landscape) and (max-height: 500px)";function Kce(e){const t=Tc.get(e);if(!t)return;if(m5(),wt){Bce();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Ml=document.createElement("div"),Ml.className="zscore-slot",n.insertAdjacentElement("afterend",Ml);const o=Ml,r=mt.origine();window.matchMedia(Xce).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>mt.toEl(o))}function m5(){f5(),Ml?.remove(),Ml=null}function Zce(e){if(Xx.has(e.key))return;const t=D(e.againButtonId);Xx.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function aB(e){const t=Tc.get(e),n=Xx.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function ele(e,t=1){const n=Tc.get(e),o=sB;if(!n||!o)return;Oo=n.key,Zce(n);const r=D(n.againButtonId);r&&(r.onclick=l=>{l.preventDefault(),y5()},r.style.display="none"),Zi("defi"),K.begin(n.key,t),Lt.ramasser(n.key,t),K.setPresenter(_ce),document.body.classList.add("zdefi"),c5();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),gce(n);const l=D(n.section);l&&!Kx()&&(l.classList.remove("zin"),l.offsetWidth,l.classList.add("zin"),setTimeout(()=>l.classList.remove("zin"),360)),Kce(n.key),requestAnimationFrame(()=>{ev(!0),tv(!0)}),setTimeout(()=>{ev(!1),tv(!1)},430)};if(Kx()){i();return}hd(!0),setTimeout(()=>hd(!1),Zg+480),Tce(),iB(),TH(),qce();const a=Uce();Nce(),n.key==="parfait"?Vce():Qce();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Dce(),s&&(s.style.transition=`opacity ${eB}ms ease`,s.style.opacity="0")},tB),setTimeout(dd,Zg+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(ku,320)):setTimeout(ku,120)},Zg)}let df=0;function g5(){df&&window.clearTimeout(df),df=0}function tle(){g5(),df=window.setTimeout(()=>{df=0,y5()},Nq)}function hd(e){document.body.classList.toggle("zbascule",e)}let Cm=!1,rv=[];function nle(){for(const e of rv)clearTimeout(e);rv=[],Cm=!1}function y5(){if(g5(),!Oo||Cm)return;const e=Oo,t=Tc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;i5(),t?.stop(),aB(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(Lt.clore(i&&r===0),K.setPresenter(null),c5(),Kx()||!Cu){dd(),rC(e,i,0,r,s),Q2(),j2(),ku();return}Cm=!0,hd(!0),iB(t?.section),Wce(n,o,i),rC(e,i,u0,r,s),ku(),Fce(),rv=[window.setTimeout(()=>{e==="parfait"?Jce():jce()},u0-ii),window.setTimeout(zce,u0-Yx),window.setTimeout(()=>ole(),u0),window.setTimeout(dd,u0+380)]}function rC(e,t,n,o=0,r=t){const s=Tc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(E("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-CP):0;a>0?window.setTimeout(()=>mt.evaporate(),a):mt.evaporate()}m5(),Oo=null,Xt.resumeFromInjection(t,n,o,r)}function ole(){Cm=!1,hd(!1),Q2(),p5(),ku()}function rle(){nle(),eH(),Hx(),Xt.arreterSpectateur(),g5(),hd(!1),i5(),Yce(),mt.kill(),m5(),Oo&&(aB(Oo),Oo=null),K.end(),Lt.clore(!1),K.setPresenter(null),c5()}let sC=!1;function sle(){sC||(sC=!0,Lj(),window.addEventListener("resize",tC),window.addEventListener("scroll",tC,{passive:!0}),kr(e=>e.key!=="Enter"||!Oo||!h5()?!1:(e.preventDefault(),e.stopPropagation(),y5(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const G2=[gte,Tte,pne,Ene,poe,sie,Bse],b5=["home","taw",...G2.map(e=>e.section)],cB={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function ile(){for(const e of b5){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function z2(){ale();for(const e of G2)e.stop();K.injecting?Xt.suspend():(Xt.stop(),mt.kill())}function lB(e){ile(),e==="home"?E("home").style.display="":E(e).classList.add("show"),document.title=cB[e]??"Déclic"}function P1(){rle(),z2(),lB("home"),lce()}let hf=0;function ale(){hf&&window.clearTimeout(hf),hf=0,br("main").classList.remove("cede")}function cle(){if(hf)return;const e=br("main");if(K.injecting||document.body.classList.contains("zbascule"))return P1();e.classList.remove("monte"),e.classList.add("cede");const t=av(e);if(!(t>1))return P1();hf=window.setTimeout(()=>{P1(),e.classList.add("monte")},t)}function lle(e){z2();for(const t of b5)t!=="home"&&D(t)?.classList.remove("show");E("taw").classList.add("show"),Xt.preparer({garderTenue:e})}function ule(e){z2();for(const t of b5)t!=="home"&&D(t)?.classList.remove("show");E("taw").classList.add("show"),Xt.apercu(e)}function fle(){Xt.stop(),E("taw").classList.remove("show")}function dle(){E("home").style.display="none",document.title=cB.taw??"Déclic"}function hle(e){const t=G2.find(n=>n.key===e);t&&(z2(),lB(t.section),t.begin())}function ple(){uce({ouvrirVol:lle,ouvrirApercu:ule,fermerApercu:fle,fermerAccueil:dle}),Pce(G2,hle);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",cle);const e=br("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let ls=null,ty=null;function mle(e){if(!uJ()||Uz())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();N.origine.x=n.left+t.clientLeft-o.left,N.origine.y=n.top+t.clientTop-o.top}function gle(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function yle(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const uB=30,ble=3;let iC=uB,aC="",cC=null;function xle(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=ble)}function vle(e){if(++iC<uB)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...fJ(),n,t.width,t.height];if(!xle(cC,o)||fI())return;iC=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=yle(t.height,n,i);r=gle(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(cC=o,r!==aC&&(aC=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function ny(){if(ls){mle(ls.ctx.canvas);const e=yC(),t=e?performance.now():0;gJ(ls.ctx,ls.width,ls.height),e?.("lavis",performance.now()-t),Nz(),vle(ls.ctx)}eO()}function Mle(){if(ty)return;const e=E("lavisFond");ls=cv(e,(t,n)=>{N.largeur=t,N.hauteur=n,ny()}),N.largeur=ls.width,N.hauteur=ls.height,yb(),document.addEventListener("visibilitychange",()=>{document.hidden||yb()}),ty=ta({step:YV,draw:ny}),ty.start(),ny()}const wle=8,Ale=90;function Cle(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=wle&&n<=Ale?n:0}function kle(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function lC(e=kle()){document.documentElement.classList.toggle("ampute",Cle(e)>0)}let uC=!1;function Lle(){uC||(uC=!0,lC(),window.addEventListener("resize",()=>lC()))}function Ele(){mB(),Xt.install(),hte(),Ete(),fne(),Cne(),foe(),Rse(),nie(),AL({onLaunch:ele}),Xt.features.relics=!0,sle(),fie(),Mle(),Lle(),ple(),sae(Mm),P1(),document.documentElement.classList.add("pret"),uD().catch(()=>{})}Ele();sv(()=>import("./essai-DIObJeKP.js"),[],import.meta.url).then(e=>e.installEssai());export{zle as A,y5 as B,ze as C,g4 as D,y_ as E,x4 as F,Ql as G,xp as H,TJ as I,DJ as J,Sle as K,Av as L,Nc as M,Qb as N,ji as O,Cc as P,Cv as Q,yT as R,fo as S,Ple as T,Nle as U,Eo as V,qle as W,$le as X,Rle as a,Ble as b,Fle as c,h_ as d,Y1 as e,K as f,Ole as g,Gle as h,_le as i,Ule as j,ae as k,wz as l,Ile as m,Tle as n,m_ as o,Dle as p,Jk as q,Qle as r,jle as s,g_ as t,G2 as u,sc as v,u as w,Mm as x,D as y,uz as z};
