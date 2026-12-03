(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const cD="modulepreload",lD=function(e,t){return new URL(e,t).href},a3={},nx=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=lD(f,o),f in a3)return;a3[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":cD,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},ju=[];function uD(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function fD(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function nr(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&fD(i.target)?!1:e(i),priority:n};return ju.push(s),ju.sort((i,a)=>a.priority-i.priority),()=>{const i=ju.indexOf(s);i>=0&&ju.splice(i,1)}}let c3=!1;function dD(){c3||(c3=!0,document.addEventListener("keydown",e=>{for(const t of ju)if(!(t.section!==null&&!uD(t.section))&&t.handler(e)===!0)return},!0))}function jo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Op(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let xl=null,Xh=null;const G0=new Map;function ox(e){xl=e,G0.clear(),Xh=e===null?null:jo(Op(`${e}:depart`))}function l3(){return xl!==null}function _i(e){if(xl===null)return;const t=G0.get(e)??0;G0.set(e,t+1),Xh=jo(Op(`${xl}:${e}:${t}`))}function Kh(e){if(xl===null)return Math.random;const t=G0.get(e)??0;return G0.set(e,t+1),jo(Op(`${xl}:${e}:${t}`))}function Fe(){return Xh?Xh():Math.random()}const z6="zephyr:",V6=new Map;function ru(e){try{return localStorage.getItem(z6+e)}catch{return V6.get(e)??null}}function su(e,t){try{localStorage.setItem(z6+e,t)}catch{V6.set(e,t)}}function h0(e){const t=ru(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function Zm(e,t){const n=Math.max(0,Math.floor(t));return n<=h0(e)?!1:(su(`best:${e}`,String(n)),!0)}function J6(e){const t=ru(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function hD(){return J6("reussis")}function pD(e){su("reussis",JSON.stringify(e))}function mD(){return ru("reussis")!==null}function gD(){return J6("bandes")}function yD(e){const t=ru(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function bD(e,t){su(`vus:${e}`,JSON.stringify(t))}function xD(){const e=ru("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function vD(e){su("carnet",JSON.stringify(e))}function MD(){const e=ru("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function u3(e){su("jour",JSON.stringify(e))}function wD(e){su("modeTube",e)}const vl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Qf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const AD=.2,$t=3;function W6(e,t){const n=Math.max(0,$t-Math.max(0,Math.floor(t)));return Math.round(e*n/$t)}const Oi=$t;function Xa(e,t=Oi){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Ka(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function is(e){return e.length>=Oi}function iu(e){return is(e)&&e.every(t=>t)}const de={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let bu=null;const ig=new Set;function e2(e,t=null){if(de.active)for(const n of ig)n({signal:e,cible:t})}const Bc=new Map;function f3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!vl.includes(n)||o-t<1||Bc.set(n,Qf(o-t))}mD()?f3(hD(),0):f3(gD(),1);function d3(){pD(Object.fromEntries(Bc))}let t2=!1;const K={get active(){return de.active},get injecting(){return de.injecting},get level(){return de.level},meilleur(e){return Bc.get(e)??0},jour(e){t2=e},get duJour(){return t2},get game(){return de.game},get erreurs(){return de.erreurs},get ecoule(){return de.ecoule},get miseGardee(){return de.outcome!==null&&!de.ecoule&&de.erreurs<$t},get outcome(){return de.outcome},begin(e,t=1){de.active=!0,de.game=e,de.outcome=null,de.level=t,de.chronoBas=!1,de.erreurs=0,de.ecoule=!1},setInjecting(e){de.injecting=e},report(e){de.outcome=e,de.active&&bu?.verdict(e),e2(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&de.active&&!de.ecoule&&de.outcome===null&&(de.erreurs=Math.min($t,de.erreurs+Math.max(1,Math.floor(n))),bu?.entame(de.erreurs)),e2(e,t)},ecouter(e){return ig.add(e),()=>ig.delete(e)},end(){const e=de.outcome===!0;return e&&de.erreurs===0&&de.game&&!t2&&de.level>(Bc.get(de.game)??0)&&(Bc.set(de.game,de.level),d3()),de.active=!1,de.injecting=!1,de.outcome=null,de.game=null,de.level=1,de.erreurs=0,de.ecoule=!1,e},oublierReussis(){Bc.clear(),d3()},setPresenter(e){bu=e},showDiamonds(e){de.active&&bu?.diamonds(e)},showTime(e){if(!de.active)return;bu?.time(e),e<=0&&(de.ecoule=!0);const t=e<=AD;t!==de.chronoBas&&(de.chronoBas=t,e2(t?"chrono-bas":"chrono-repris"))}},H6=["pixele","carte"],CD=5,ag=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),cg=()=>Array.from({length:CD},ag),Ir=new Map,Rc=new Map,ta={pixele:[],carte:[]};let Kr=null,Zs={n:0,nuls:0},zi=null;function Un(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function h3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function kD(e){if(!Array.isArray(e))return ag();const t=Un(e[0]);if(t===0)return ag();const n=Un(e[2]),o=n>0?h3(e[3]):0;return{joues:t,gagnes:Math.min(t,Un(e[1])),n,somme:o,meilleur:n>0?Math.min(h3(e[4]),o/n):0}}function LD(){const e=xD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!vl.includes(i)||!Array.isArray(a))continue;const c=Un(a[0]);c!==0&&Ir.set(i,{ramassees:c,gagnees:Math.min(c,Un(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!vl.includes(i)||!Array.isArray(a))continue;const c=cg().map((u,f)=>kD(a[f]));c.some(u=>u.joues>0)&&Rc.set(i,c)}const o=e.vol;Array.isArray(o)&&(Kr={duree:Un(o[0]),score:Un(o[1]),distance:Un(o[2])});const r=e.vols;if(Array.isArray(r)){const i=Un(r[0]);Zs={n:i,nuls:Math.min(i,Un(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of H6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");ta[i]=[...new Set(c)].slice(-600)}}LD();function cc(){vD({reliques:Object.fromEntries([...Ir].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Rc].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Kr?{vol:[Kr.duree,Kr.score,Kr.distance]}:{},...Zs.n>0?{vols:[Zs.n,Zs.nuls]}:{},reconnus:ta})}const bt={ramasser(e,t=1){const n=Ir.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Ir.set(e,n);let o=null;if(!K.duJour){const r=Rc.get(e)??cg();Rc.set(e,r),o=r[Qf(t)-1]??null,o&&o.joues++}zi={jeu:e,cumul:o},cc()},clore(e){const t=zi;if(zi=null,!t||!e)return;const n=Ir.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),cc()},mesurer(e,t){const n=zi?.jeu===e?zi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,cc())},reconnaitre(e,t){zi?.jeu!==e||ta[e].includes(t)||(ta[e]=[...ta[e],t].slice(-600),cc())},compte(e){return Ir.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Rc.get(e)??cg()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Ir.get(e)?.ramassees??0)>0},noterVol(e){Kr={duree:Un(e.duree),score:Un(e.score),distance:Un(e.distance)},Zs.n++,Kr.score===0&&Zs.nuls++,cc()},get vols(){return{...Zs}},get dernierVol(){return Kr},get ramassees(){let e=0;for(const t of Ir.values())e+=t.ramassees;return e},reconnus(e){return ta[e]},oublier(){Ir.clear(),Rc.clear(),Kr=null,Zs={n:0,nuls:0};for(const e of H6)ta[e]=[];zi=null,cc()}};function k(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Ho(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Kn(e,t=document){return Array.from(t.querySelectorAll(e))}function Da(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function rx(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ie(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function p3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function ED(e){return Op(`zephyr:${e}`)}function m3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function n2(e){const t=MD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:m3(t.meilleur),essais:m3(t.essais)}}let Fr=null;const fi={get actif(){return Fr!==null},armer(e=new Date){Fr=p3(e)},quitter(){Fr=null},commencer(){if(Fr===null)return null;const e=n2(Fr);return u3({...e,essais:e.essais+1}),ED(Fr)},finir(e){if(Fr===null)return!1;const t=n2(Fr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(u3({...t,meilleur:n}),!0)},resultat(e=new Date){return n2(Fr??p3(e))}},SD=.5;function PD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*SD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function TD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function Zh(e,t,n,o=Fe){const r=yD(e),s=PD(t,n,l3()?g3(e):r,o);return l3()&&g3(e).push(n(s)),bD(e,TD(r,n(s))),s}const lg=new Map;function g3(e){let t=lg.get(e);return t||lg.set(e,t=[]),t}function DD(){lg.clear()}const BD=520,RD=460;function sx(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||BD,d=e.clientHeight||RD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let Y6=null;function qie(e){Y6=e}function X6(){return Y6}const Zn=60,Fc=1e3/Zn,y3=5,FD=600,b3=.01,$D=1e-6;function ID(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function qD(e){const t=ID(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Fc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<b3*i)return Fc/i;const a=r/Fc,c=Math.round(a);return c>=2&&Math.abs(a-c)<b3*c?Fc*c:r}function Ui(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=FD;)s-=r.shift();const h=qD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Fc+$D);g>y3?(g=y3,o=0):o=Math.max(0,o-g*Fc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function _D(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const ug=new Set;let x3=!1;function v3(){for(const e of ug)e()}function ix(e){return ug.add(e),OD(),()=>ug.delete(e)}function OD(){x3||(x3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&v3()}),window.addEventListener("blur",v3))}const Te=7,Et=4,ge=36,rn=0,di=3,K6=.7,z0={largeur:655,hauteur:323,min:.85,max:1.5},ua={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},ax={reaction:12,allure:.8},fg={garde:40},Ke={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},e1={attente:300,descente:800,lecture:700},nt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},Z6=58,cx=460,sn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},M3={pas:30,devant:40},w3=.35,UD=1.6,ND=6,dh=70,QD=55,jD=1.4,Rd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},e8=6,hn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},re={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},zt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Vi={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},ee={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},dg=5,GD=1500,zD=2400,VD=1e3,JD=1300,WD=1.2,HD=.82,YD=1200,t8=1200,XD=60,KD=60,ZD=8,eB=80,ln={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},n8=26,t1=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],o8={devant:.55,teinte:.87},ze={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},dt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},r8="500",tB=46,nB=.78,s8="0.022em",H="#16160F",Ye="#FBFBF9",oB="#0F6435",lx="#962F11",rB="#006467",Li="#9468BF",Ei="#12649A",au="#008A8E",Ba="#44A766",Ra="#BB8D0C",Up=1.9,Dr={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},yr={...Dr,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},cu="#AF484D",hi={large:.9,encre:.25,opacite:.6},Np={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},A3=14.4,sB=240,iB=2700,hg={jusqua:25,ecart:.15,voisins:2},aB=25,on={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},lr={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},n1={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},Vn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},ei={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Pe={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},o2={bouffees:3,ecart:6},We={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},It={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},ux=22,jn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Xe="#9A9A90",fx=360,p0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},cB=1800,lB=2700,Ot={dur:fx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},He={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},Le={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},st={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Wn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},uB={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},fB={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},Pt={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},gn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Ut={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Tt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},dn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},ts={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},he={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},oe={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},ft={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},i8={a:360,garde:40},wt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},C3={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:C3,cadre:{debut:C3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},Ml={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},as={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},dB={irregulier:.45,lent:1.6},Ue={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},m0={bouchee:.35,pouls:.012,poulsMax:1.2},Lo={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},_e={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},qe={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Cr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},hh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ot={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Cr.reforme*Cr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},_={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Zt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},hB=42,yo={evenements:3,pentes:.4,douceur:11,droit:hB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},ao={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},vs={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},cs={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},a8={fondu:.4,etiquette:{vient:.25,part:.6}},kr={frein:2.2,tenue:.5,depart:{verre:.18,efface:{de:.25,en:1.1},etoiles:{ligne:7,aire:260,max:900,allume:.1,onde:.55,vol:1.2,loin:[.6,1.8],elan:40,eteint:.9,r:.9,halo:2.6,calme:.55,lignes:1,verreSeul:.45},carte:{de:.08,ecrase:.62,ecraseA:.28}}},ae={prime:240,parait:1.05,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},Ie={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function jf(e,t=Fe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function Gt(e){return jf(e.slice())}function pB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Fe()*e.length|0]}function Eo(e,t){return e+(Fe()*(t-e+1)|0)}function Hn(e,t){return e+Fe()*(t-e)}const mB=Math.PI*2,c8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o1=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function l8(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function u8(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return l8();const o=o1(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function f8(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function gB(e){const t=o1([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=o1([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=c8(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function dx(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Qp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=c8(r,s);return[i[0]/_.boule,i[1]/_.boule,i[2]/_.boule]}function pg(e,t,n,o=0){f8(u8(t,n),e,e),o%60===0&&gB(e)}function yB(e,t,n){const o=new Float64Array(9);return f8(u8(t,-n),e,o),o}function k3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const r2=(()=>{const e=Zt.couture.forme,t=1-e,n=[];for(let o=0;o<Zt.points;o++){const r=o/Zt.points*mB;n.push(o1([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function bB(e){return e<.25?0:e<.55?1:2}function xB(e,t){const n=[[],[],[]],o=r2.length;let r=k3(e,r2[o-1]);for(let s=0;s<o;s++){const i=k3(e,r2[s]);i[2]>0&&r[2]>0&&n[bB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const Yi=kr,hx=1/60,L3=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function d8(e,t,n){const o=Math.max(.05,e-t),r=Math.max(.1,n);return{pas:0,s0:t,v0:r,a:r*r/(2*o),arret:2*o/r,ici:t+o}}function vB(e){return e.pas*hx-e.arret}function h8(e,t){return t>=e.arret?{s:e.ici,v:0}:{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t}}function p8(e){return h8(e,e.pas*hx).s-_.profondeur}function m8(e,t=!1){if(e<0)return{opacite:1};const n=e*hx,{verre:o,efface:r}=Yi.depart;return{opacite:t?1-L3((n-r.de)/r.en):1-L3(n/o)}}const g8=Math.max(Yi.depart.efface.de+Yi.depart.efface.en,Yi.depart.etoiles.allume+Yi.depart.etoiles.onde+Yi.depart.etoiles.vol/2+Yi.depart.etoiles.eteint),E3=1,S3=5;function Nr(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const MB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],wB=(e,t)=>(e%t+t)%t;function AB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[wB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&MB.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<E3;M++){const v=(M+.25+.5*Nr(e,c,g,M))/E3,A=.06+.05*Nr(e,c,g,M+7),w=.12+.2*Nr(e,c,g,M+3),L=y(v)+(c+.5-y(v))*w*2,E=b(v)+(.5-b(v))*w*2;s.push(y(v-A),b(v-A),L,E,y(v+A),b(v+A))}for(let M=0;M<S3;M++){const v=(M+Nr(e,c,g+30,M))/S3,A=y(v),w=b(v),L=c+.5-A,E=.5-w,C=Math.hypot(L,E)||1,P=(Nr(e,c,g+40,M)-.5)*1.1,S=Math.cos(P),T=Math.sin(P),F=(L*S-E*T)/C,B=(L*T+E*S)/C,$=.06+.12*Nr(e,c,g+50,M);i.push(A,w,A+F*$,w+B*$);for(const I of[.4,.7]){const R=A+F*$*I,U=w+B*$*I;for(const O of[-.7,.7]){const J=Math.cos(O),W=Math.sin(O);i.push(R,U,R+(F*J-B*W)*$*.35,U+(F*W+B*J)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const px=Math.PI/2,mx=Math.PI/4,y8=e=>yo.douceur*Math.abs(e)/px;function CB(e){return e.k==="g"?y8(e.a):e.a>0?ao.bosseLong:ao.plongeLong}function b8(e){return(e.a>0?ao.bosse+ao.fond:-8)*Math.PI/180}const Fd=12;function x8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*ae.droit/yo.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=y8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=ae.relief,a=(t?i.long:CB(s))/Fd,c=t?Math.sign(s.a)*i.angle*Math.PI/180:b8(s);for(let u=0;u<Fd;u++){const f=c*(Math.sin(Math.PI*(u+1)/Fd)-Math.sin(Math.PI*u/Fd));n.push({len:a,dth:0,dps:f/a})}}}return n}function kB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of x8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function gx(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return kB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function v8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const LB=()=>[mx,px];function M8(e){const t=LB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function w8(e){const t={k:"p",a:e()<ao.bosses?1:-1};return t.a=b8(t),t}const A8=e=>e()<yo.pentes?w8(e):M8(e);function EB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function P3(e,t,n){const o=t?.evenements??yo.evenements,r=i=>t&&i>0?t.droit:yo.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(A8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=w8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=M8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!v8(gx(s,.5,!0)))return s}return EB(s),s}const mg=e=>e.k==="g"?`g${Math.round(e.a/mx)}`:e.a>0?"m":"d";function T3(e){return e.v.map(mg).join(",")}const xu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),ph=(e,t)=>e[Math.floor(t()*e.length)];function s2(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function D3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const B3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function SB(e,t,n){switch(e){case"miroir":{const o=xu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>mg(t.v[s])!==mg(t.v[s+1]));if(!o.length)return null;const r=ph(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(s2(t,Math.floor(n()*t.v.length)),t);case"plus":return D3(t,Math.floor(n()*(t.v.length+1)),A8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=xu(t,"g");if(!o.length)return null;const r=t.v[ph(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?mx:px),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=xu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=xu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())s2(t,r);return t}case"deplacee":{const o=xu(t,"p");if(!o.length||t.v.length<2)return null;const r=ph(o,n),s=t.v[r];s2(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return D3(t,i,s),t}}}const PB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function TB(e,t){const n=new Set([T3(e)]),o=[],r=jf([...B3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:ph(B3,t),a=SB(i,PB(e),t);if(!a)continue;const c=T3(a);n.has(c)||v8(gx(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const $d=.05;function DB(e){const t=x8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/$d)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*$d<=a+f;i++){const p=Math.max(0,i*$d-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:$d,longueur:n}}function C8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function gg(e,t){return C8(e.caps,e.ds,t)}function r1(e,t){return C8(e.pentes,e.ds,t)}const k8=Math.PI/180,i2=.05;function BB(e,t){return r1(e,t)-ao.fond*k8}function RB(e,t){const n=_.vitesse,o=ao.allureFond*n,r=ao.gravite*Math.sin(ao.fond*k8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=ao.plancher*n,a=ao.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function FB(e,t,n){const o=t-_.profondeur,r=Math.max(2,Math.ceil(o/i2)+2),s=new Float64Array(r);let i=0,a=_.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+RB(a,BB(e,f+_.profondeur-_.entree))*n);for(;c+1<r&&(c+1)*i2<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:i2,pas:u}}function wl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,s1=Math.PI*2,ns=(e,t)=>(e%t+t)%t,jp=(e,t,n)=>Math.max(t,Math.min(n,e));function $B(e=_.vitesse){const t=e/_.longueur;return _.rotation*_.cases/t*_.marge}function R3(e,t=!1,n=0,o=null){const r=o?P3(e,yo.retenir,o):P3(e),s=TB(r,e).map(h=>h.chemin),i=jf([r,...s],e),a=DB(r),c=_.entree+a.longueur,u=FB(a,c,q);let f=_.sansTrou;for(let h=Math.round(n/q);h>0;h--)f+=wl(u,f-_.sansTrou)*q;const d={avance:0,vitesse:_.vitesse,tour:0,vitesseTour:0,roulis:0,balle:l8(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(L8(d)),Gf(d),d}function pi(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function lc(e,t,n){const o=pi(e,t);return!!o&&o.trous[ns(Math.floor(n),_.cases)]===1}function L8(e){return ns(-Math.PI/2+e.roulis-e.tour,s1)/(s1/_.cases)}function E8(e){return(e.avance+_.profondeur)/_.longueur}function S8(e){return e.avance+_.profondeur-_.entree}function IB(e,t){const n=_.densite,o=UB(n),r=OB(n),s=jB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<_.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<_.parts.epars+_.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=F3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(_.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:F3(e,u)*f});const d=_B(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const qB=.7;function _B(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function OB(e){return(.08+.22*e)*_.epars}function UB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function NB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||QB(n))return;const o=_.cases,r=Math.floor(o/2),s=1+_.ecart,i=Math.round(e.sure),a=ns(i-t+r,o)-r,c=ns(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function F3(e,t){const n=e.ouvertes[0],o=_.cases,r=Math.floor(o/2),s=n?ns(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function QB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function jB(e){return jp(Math.round(1.6-1.2*(e-.5)),0,3)}function GB(e,t){const n=_.cases,o=new Uint8Array(n),r=t*_.longueur;if(e.sansTrous||r<Math.max(_.entree,e.sansTrou)||r>e.fin-yo.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=wl(e.allure,r-_.profondeur),i=$B(s);e.motifs.length||IB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<_.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=_.immobile-_.prevenance&&NB(e,u.c);const f=a.motif.type==="epars"?i*qB:i;if(e.sure+=jp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=ns(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=_.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[ns(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=ns(c+b,n);e.ouvertes.some(v=>v.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=_.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function P8(e,t){const n=pi(e,t);n&&(n.givre=AB(t,n.trous,pi(e,t-1)?.trous??null,pi(e,t+1)?.trous??null))}function Gf(e){const t=_.longueur;for(;e.suivante*t<e.avance+_.loin+t;)e.rangees.push(GB(e,e.suivante)),e.suivante++,P8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+_.proche;)e.rangees.shift(),e.base++}function zB(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Gp(t,e.avance)}function yx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Gp(e,t){t>e.avance&&(e.avance=t,Gf(e))}function VB(e,t=_.roulis){return Math.max(-.5,Math.min(_.roulisMax,e*t))}const ur=1-_.boule,JB=Math.round(Cr.duree/q),WB=e=>{const t=jp(e,0,1);return t*t*(3-2*t)};function HB(e,t){const n=-Math.PI/2+t*q;e.elan={x:ur*Math.cos(n),y:ur*Math.sin(n),vx:t*ur*Math.sin(n),vy:-t*ur*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function yg(e){const t=Cr,n=WB((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-ur-e.y)*n}}function YB(e,t){const n=Cr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<ur)return;const r=e.x/o,s=e.y/o;e.x=r*ur,e.y=s*ur;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const XB=.03;function KB(e,t){const n=yg(t),o=Math.max(1,Math.round(q/Cr.pas));for(let i=0;i<o;i++)YB(t,q/o);t.pas++;const r=yg(t),s=Math.hypot(r.x,r.y);if(e.roulis=ns(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,s1)-Math.PI,s>ur-XB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=Qp(e.vitesse,-i,e.roulis)}t.pas>=JB&&(e.elan=null,e.roulis=0)}function ZB(e){if(!e.elan)return ur;const t=yg(e.elan);return Math.hypot(t.x,t.y)}function eR(e){return e.elan?e.elan.w:Qp(e.vitesse,e.vitesseTour,e.roulis)}function tR(e,t){t.pas++;const n=h8(t,t.pas*q);e.avance=Math.max(e.avance,p8(t)),Gf(e),e.vitesse=n.v;const o=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,pg(e.balle,Qp(n.v,e.vitesseTour,e.roulis),q,e.age),e.sortie>=0?e.sortie++:vB(t)>=kr.tenue&&(e.sortie=0)}function nR(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-kr.frein-_.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=wl(e.allure,n)*q;yx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.age=Math.max(e.age,Math.round(n/_.vitesse/q)),Gp(e,n),e.vitesse=wl(e.allure,e.avance)}function oR(e){if(e.sortie>=0)return;const t=e.fin-kr.frein,n=e.arret??d8(e.fin,Math.max(t,e.avance+_.profondeur),wl(e.allure,t-_.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.arret+kr.tenue)/q)-1),e.arret=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,p8(n)),Gf(e)}const $3=Math.ceil(_.grace*_.vitesse*ao.plafond*q/_.longueur)+2;function rR(e,t){for(let n=t-1;n<=t+$3;n++)pi(e,n)?.trous.fill(0);for(let n=t-2;n<=t+$3+1;n++)P8(e,n)}function sR(e,t){const n=jp(t,-1,1);if(e.age++,e.arret){tR(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?cs.arret:cs.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=wl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,Gf(e),!e.elan&&e.avance+_.profondeur>=e.fin-kr.frein){e.arret=d8(e.fin,e.avance+_.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*_.rotation*s1,i=1-Math.exp(-q/_.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(pg(e.balle,r.w,q,e.age),KB(e,r)):(e.roulis+=(VB(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),pg(e.balle,Qp(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=E8(e),c=Math.floor(a),u=a-c,f=L8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=_.peur;y++)if(lc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=_.chute&&(rR(e,c),e.chute=-1,e.grace=_.grace);return}if(e.grace>0||!lc(e,c,d))return;const m=_.tolerance;h<m&&!lc(e,c,d-1)||h>1-m&&!lc(e,c,d+1)||u<m&&!lc(e,c-1,d)||u>1-m&&!lc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=_.eclair,e.grace=_.graceImmortel):e.chute=0)}function bx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:i1(_e.fils.bleue),rouge:i1(_e.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function i1(e){return Math.round(e*oe.montee/q)}const a1=i1(1)-1;function T8(e){return Math.min(a1,i1(e))}function iR(e){const t=_e.eclats,n=[];for(let o=0;o<t.n;o++)n.push(T8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function aR(e,t,n,o,r){const s=_e.bandeau,i=[],a=c=>{i.push({c,t:T8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function D8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const cR=["tn","dl","sv"];function xx(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function c1(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-i8.garde*Zn}function vx(e){return xx(e)||c1(e)}function lR(e,t){const n=cR.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function uR(e,t=!1){const[n,o]=t?[Rd.premierMin,Rd.premierMax]:[Rd.ecartMin,Rd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function zf(e,t,n=Fe){_i("evenement");const o=lR(t,n),r=uR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const Vf="(hover: none) and (pointer: coarse)";let a2=null;function lu(){return a2===null&&(a2=typeof matchMedia=="function"&&matchMedia(Vf).matches),a2}function bg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(z0.max,Math.max(z0.min,n)):1}function B8(e){return lu()?K6*bg(e,z0.largeur):1}function fR(e,t){return lu()?K6*bg(e,z0.largeur)*bg(t,z0.hauteur):1}function dR(){return lu()?JD:VD}function hR(e){return lu()?1+2*e/di:1}const lo=3,Mx=4,l=R8();function R8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:lo,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:YD,motesRejetees:[],ondes:[],braise:null,braiseTimer:GD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:i8.a*Zn,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:bx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return zf(e,null),e}function zp(){l.birdX=l.width/3,l.birdY=l.height*.5}function pR(){const{width:e,height:t}=l;Object.assign(l,R8()),l.width=e,l.height=t,zp(),l.currentSpeed=l.targetSpeed=2.4*B8(e)}function V(e,t,n){return e<t?t:e>n?n:e}function l1(e,t,n,o,r,s,i){const a=V(e,o,o+s),c=V(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function xg(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function wx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??ge)/2:e.x}function Ax(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function F8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function xa(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??ge;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function Ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??ge,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,rn,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-rn]}),s}function Jf(e,t){return Ms(e,t).map(n=>n.rect)}function $8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const I8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function V0(){return l.flightFrames/Zn}function q8(e){return l.flightFrames>=I8[e]*Zn}const u1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},_ie=Math.max(...Object.values(I8),...u1.paliers.map(e=>e.a+u1.montee))*Zn;function mR(e){let t=1;for(const n of u1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/u1.montee);t+=(n.vitesse-t)*o}return t}const Ao=e=>e*Math.PI/180,vg=[[Ao(-60),0,Ao(60)],[0,Ao(120),Ao(240)],[Ao(90),Ao(180),Ao(270)],[0,Ao(75),Ao(165)],[0,Ao(100),Ao(195)]],gR=Math.PI*(3-Math.sqrt(5)),yR=7,I3=4;function f1(e){const t=l.fuseTurn++,n=vg[t%vg.length],o=t%yR*gR,r=q8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%I3===I3-1}}function Mg(e){return e.dirs??vg[0]}function bR(e,t){const n=t-e;return Math.abs(n)<p0.seuil?t:e+n*(n<0?p0.entree:p0.sortie)}function q3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const xR=1.4;function vR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-xR*Math.max(-1,Math.min(1,n)),ouv:Math.min(q3(e%197),q3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function MR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Vp=.4;function _3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function wR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(dg-2));return ei.premier+(ei.plafond-ei.premier)*t}function O3(e,t,n){const o=wR(n),r=o>=e?ei.montee:ei.retour;return(e+(o-e)*(r<=0?1:_3(t/r)))*(1-_3((t-ei.tenue)/ei.effacement))}function AR(){return l.mult!==l.traineeMult?(l.traineeDe=O3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,O3(l.traineeDe,l.traineeAge,l.traineeMult)}const _8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),CR=_8(Xe),kR=_8(Li);function LR(e){return e<=0?Xe:`rgb(${Cx(e).join(",")})`}function Cx(e){const t=Math.max(0,Math.min(1,e));return CR.map((n,o)=>Math.round(n+((kR[o]??n)-n)*t))}function O8(e,t){return`rgba(${Cx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function U8(e,t){return e*(1+(ei.encre/Vp-1)*Math.max(0,Math.min(1,t)))}function ER(e=0){return[-11,.75*e]}const SR={haut:[-3,-10],bas:[-3,10]};function Jp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function PR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function Wf(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function TR(e){e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const N8=800,DR=1.3,BR=8,RR=46,Q8=54,j8=36;function U3(e){const t=V(e,0,1);return t*t*(3-2*t)}function c2(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ne(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function FR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=ee.dur-l.bouT-ee.ondeImplo,t=U3(e/ee.vitIn),n=U3((l.bouT-(ee.endWin-ee.vitOut))/ee.vitOut);return 1+(ee.vit-1)*t*n}function kx(e,t){l.bouChocs.push({an:e,t:0,f:V(t,0,1)}),l.bouChocs.length>BR&&l.bouChocs.shift()}function $R(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=c2(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=c2(e,i+u),h=c2(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function g0(e,t,n,o,r,s,i){l.bouParts.length>=N8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function J0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);g0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;g0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;g0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function N3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;g0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function IR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=ee.r*(1+Math.random()*.15);g0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function G8(){return ee.dur-l.bouT}function z8(){const e=G8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return V(.5+.5*t,0,1)}function Lx(){const e=G8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return ee.penteMin+(ee.penteMax-ee.penteMin)*V(.5+.5*t,0,1)}function qR(){if(l.bouOnde>=0&&l.bouOnde<ee.ondeImplo)return;const e=z8(),t=V((l.bouVit-1)/(ee.vit-1),0,1),n=ee.pluie*DR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=Lx(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=N8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function _R(){const e=l.currentSpeed*l.slowMul,t=Lx();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function Ex(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=ee.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:ee.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:Q8})}}function OR(){return l.bouTroph.filter(e=>!e.lache)}function Sx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=Q8}}function UR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function NR(){const e=FR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(IR(),qR()),_R(),UR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<RR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>ee.ondeImplo+ee.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>j8&&(l.bouPop=-1)}function QR(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const jR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Al=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function mi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const Px=e=>Math.max(0,Math.min(1,e)),d1=(e,t)=>(e%t+t)%t,h1=[228,233,246],GR=[174,185,224],zR=[185,166,204],ls=375,VR=[.05,.15],wg={retard:30,duree:300},Fa={alea:jo(Tt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function JR(e){return mi((e-.3)/.6)}function Hf(){return Fa.presence*Tt.charge}function WR(e,t){return e<0?0:e<t.monte?mi((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function mh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*WR(e.age-o.d,o));return n}function Wp(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function Q3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),Wp(e)}function HR(e,t){const n=ls*.27,o=ls*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const v=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+v*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function YR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:ls*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=HR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Tt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return Wp(s)}function XR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:ls*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return Wp(o)}function KR(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Tt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return Wp({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:ls*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function ZR(e,t,n,o=!1){const r=Fa;r.presence=JR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<wg.retard+wg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ne(),c=i(),u=i(),f=i();if(!o&&c<Tt.lointains/3600*s){const d=XR(i,t,n);r.eclairs.push(a?Q3(d):d)}if(!o&&r.calme>Tt.ecart&&u<Tt.eclairs/3600*s*s*1.6){const d=YR(i,t,f<Tt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(Q3(d));else{r.eclairs.push(d);const h=Math.round(Tt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(KR(i,d,t))}}}function eF(){let e=0;for(const t of Fa.traits){const n=(t-wg.retard)/60;n>0&&(e+=.6*mi(n/.8)*(1-mi((n-1.5)/3.5)))}return Tt.pluie*(.8*Fa.presence+Math.min(1,e))}function tF(){return Fa.eclairs.length>0}function nF(e,t){const n=[];if(e<=0)return n;for(const o of Fa.eclairs){const r=mh(o)*Tt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*mi(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function oF(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Tx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function rF(e){return 1-Tx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const $c=3;function sF(e,t,n){const o=jo(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(ls/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=Px(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=d1(h,r),v=d1(h+1,r),A=a[p*r+M]+(a[p*r+v]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+v]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function l2(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([sF(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return Px((u/i-.5)*2.4+.5)}}function iF(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=ls*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=mi(a)*Math.min(1,.45+.75*r),u=1-mi((i-o)/120),f=mi(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function aF(e){return{corps:l2(e.graine,e.periode,260,5),detail:l2(e.graine+7,e.periode,70,4),bord:l2(e.graine+13,e.periode,340,3)}}let Id=null,j3=!1;function cF(){if(Id||j3)return Id;const e=[];for(const t of Tx){const n=Math.ceil(ls*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/$c),r=Math.ceil(n/$c),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return j3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=aF(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=iF(t,f,h*$c,d*$c),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return Id=e,Id}let uc=null;function V8(e,t){if(uc&&uc.W===e&&uc.H===t)return uc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/$c),a.height=Math.ceil(t/$c);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(uc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},uc)}function J8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function W8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let G3=[];function lF(e,t,n){const o=Al(n),r=G3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),Y8(i,t.width,t.height,n),G3[e]={cle:o,toile:s},s):null}let z3=null,vu=null,qd=0;const uF=.5/255;function Ag(e,t,n,o,r,s){if(!o.length)return;const i=V8(t,n);if(i){if(z3!==o){z3=o,vu=null,qd=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?zR:GR;qd=Math.min(1,qd+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);vu=J8(vu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let v=0;v<=6;v++)M.addColorStop(v/6,Al(m,p*Math.pow(1-v/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}vu&&qd*s>=uF&&W8(e,i.c,t,n,vu,s)}}function fF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),H8(e,t,n,o,r,s,i,a)}function H8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-d1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function Y8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=Al(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function dF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=cF(),u=V8(t,n);if(!c||!u)return;const f=n/ls,d=-(1-Fa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:v}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=v+d*.6,L=y.r*f;h=J8(h,{x0:M-L,y0:w-L,x1:M+L,y1:w+L});const E=p.createRadialGradient(M,w,0,M,w,L);for(let C=0;C<=6;C++)E.addColorStop(C/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-C/6,1.6))})`);p.fillStyle=E,p.fillRect(M-L,w-L,2*L,2*L)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Tx.forEach((y,b)=>{const M=c[b],v=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=lF(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-d1(A,v);E<t;E+=v)e.drawImage(w,E,d,v,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,H8(g,t,n,M.sombre,v,M.haut*f,A,d),g.globalAlpha=1),fF(u.bx,t,n,M.clair,v,M.haut*f,A,d);const L=u.bx;L.globalCompositeOperation="source-in",L.drawImage(u.a,0,0),Y8(L,u.b.width,u.b.height,h1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&W8(e,u.d,t,n,h)}function hF(e){const t=mh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*mh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*mh(e,n=>!!n.premier)+3*t),avance:e.age<0?Px((e.age+5)/5):1}}const X8=[[9,.05],[4,.13],[1.5,.9]];function K8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of X8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,Al(r,0)),d.addColorStop(1,Al(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,v]=h[b];if(v>i)break;y?e.lineTo(M,v):(e.moveTo(M,v),y=!0)}e.stroke()}}}let V3=new WeakMap;function J3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=X8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),K8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function Z8(e,t,n,o,r,s,i){const a=Math.min(1,Tt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=hF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?jR(h1,r,.25):h1;if(e.save(),e.translate(f.x-(s-f.defile0)*VR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;K8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${Al(y)}|${b}|${g}`;let v=V3.get(f);(!v||v.cle!==M)&&(v={cle:M,tronc:J3(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:J3(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},V3.set(f,v));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,L]of[[v.branches,p],[v.tronc,h]])!w||L<.01||(e.globalAlpha=L,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const p1={actif:!1};function eC(){return p1.actif&&l.lives<=1}const Mu=.17,u2=.43,Fs=.83,y0=e=>Math.max(0,Math.min(1,e)),gt=e=>{const t=y0(e);return t*t*(3-2*t)},W3=e=>{const t=y0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function pF(e){const t=gt(e/Mu),n=y0((e-Mu)/(Fs-Mu)),o=.8*gt((e-Mu)/(u2-Mu))+.2*gt((e-Fs)/((1-Fs)*.7)),r=1-gt((e-Fs)/((1-Fs)*.6)),s=y0((e-u2)/(Fs-u2)),i=y0((e-Fs)/(1-Fs)),c=-.3*t*(1-W3(n*3))+3*Math.PI*W3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function Dx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function mF(e,t,n,o,r,s){if(r<=0||r>=1||ne())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*gt(r);e.save(),e.strokeStyle=Xe,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const z=lr,So=26,jt=So,Zr=z.detache+z.elan,Ic=z.hisse+z.coups*z.coup,Si=Ic+z.pose,tC=Si+z.formation,Yo=tC+z.tient,nC=Yo+z.retrait,el=nC,na=el+z.fane,ti={mue:Si,mueFin:tC,lache:Yo,retraitFin:nC,vol:Yo+z.reprise,feuille:na,fin:na+z.feuille},gF=(()=>{const e=Array.from({length:z.coups},(o,r)=>r===0?.55:r===z.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function yF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function oC(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*z.vaEtVient*n;return{dx:z.balance*Math.sin(r)*o,dy:z.chute*Math.pow(n,1.3),rot:z.incline*Math.cos(r)*o,a:n<.5?1:1-gt((n-.5)/.5),u:n}}const bF=e=>gt((e-Si)/z.efface);function xF(e){return e<Yo||e>=ti.vol?0:-3*Math.sin(Math.PI*(e-Yo)/z.reprise)}function H3(e,t,n,o,r,s){return{t:z.detache-1,e:s/z.cadreRef,x0:e,y0:t,large0:n,xBille:V(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(jt),qy:new Float32Array(jt),qxAvant:new Float32Array(jt),qyAvant:new Float32Array(jt),nee:!1,chute:null,glisse:0}}function rC(e,t){const n=z.queue*e,o=z.masse*z.pesanteur*e,r=o/z.raideur,s=t/2-n-z.pointe-o/z.raideurQueue-r;return{L:n,poids:o,bas0:t-z.tenue*e,haut:s}}function vF(e,t,n,o){const{poids:r,bas0:s,haut:i}=rC(e.e,o),a=r/z.raideur,c=L=>{const E=gF[L];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<z.hisse)return{x:e.xBille,y:s,k:z.raideur,ecrase:0,effort:0};if(t>=Ic){const L=t>=el?i+z.descend*gt((t-el)/z.fane):i;return{x:n/3,y:L,k:z.raideur,ecrase:0,effort:0}}const u=Math.min(z.coups-1,Math.floor((t-z.hisse)/z.coup)),f=(t-z.hisse-u*z.coup)/z.coup,d=c(u),h=c(u+1),p=L=>L>0&&L<z.coups?z.cede*e.e:0,m=d.y+p(u),g=z.creux*e.e,y=h.y-z.depasse*e.e;let b,M,v,A=0,w=0;if(f<.2)A=gt(f/.2),b=m+g*A,M=d.x,v=z.raideur*.85;else if(f<.74){const L=(f-.2)/.54;w=Math.sin(Math.PI*L),A=1-gt(L/.3);const E=gt(L);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,v=z.raideur*1.5}else b=y+(h.y+p(u+1)-y)*gt((f-.74)/.26),M=h.x,v=z.raideur*.8;return{x:M,y:b-r/v,k:v,ecrase:A,effort:w}}function MF(e,t,n,o){const{L:r,poids:s}=rC(e.e,n),i=t>=z.accroche&&t<Yo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-z.freinCoeur*e.vx,f=o.k*(o.y-e.y)-z.freinCoeur*e.vy;if(i&&t<Si){const d=e.bx-(e.x-Math.sin(e.rot)*z.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*z.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,z.raideurQueue*(p-r)+z.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/z.masse*.25)*z.freinBalance,e.bvy=(e.bvy+(-(b*g)/z.masse+z.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function wF(e,t){return e<z.arret?t*gt((e-Zr)/(z.arret-Zr)):e<Yo?t-7:Math.max(.01,(t-7)*(1-gt((e-Yo)/z.retrait)))}function AF(e,t,n,o,r,s){if(t<z.accroche||t>=Yo)return null;if(t<Si){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*gt((t-Si)/z.formation)]}function CF(e,t,n,o,r,s){if(t<Zr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=z.queue*e.e,d=wF(t,f)/(jt-1),h=AF(e,t,n,o,r,s);for(let p=1;p<jt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(u,p))*.985;c[p]=be(i,p),u[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=z.arret-4&&t<z.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=jt-7;g<jt;g++){const y=(g-(jt-8))/7;i[g]=be(i,g)+V((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+V((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[jt-1]=h[0],a[jt-1]=h[1];else for(let p=1;p<jt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<jt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,v=m+1===jt-1&&h?0:1,A=M+v;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*v,a[m+1]=be(a,m+1)-y*w*v}if(!(t<Yo))for(let p=1;p<jt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function Y3(e,t,n){const o=V((t-Zr)/(z.arret-Zr),0,1),r=n-z.tenue*e.e;return yF([e.x0,e.y0-6*z.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function sC(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===z.accroche&&(e.bx=be(e.qx,jt-1),e.by=be(e.qy,jt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Zr){const g=gt((o-z.detache)/z.elan);e.y=e.y0-6*z.gonfle*g,e.largeur=e.large0*(1+z.gonfle*g)}else if(o<z.arret-6){const[g,y]=Y3(e,o,n),[b,M]=Y3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=V(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const v=e.large0*(1+z.gonfle);e.largeur=v+(z.largeur-v)*gt((o-Zr)/(z.arret-Zr))}else if(o<na){const g=vF(e,o,t,n);r=g.ecrase,s=g.effort,MF(e,o,n,g),e.largeur=z.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=oC(o-na,z.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=z.masse*z.pesanteur*e.e,c=o>=z.accroche&&o<Yo,u=c?V((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=gt((o-el)/z.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=el&&o<na&&(e.largeur=z.largeur*(1-.12*f));const d=V((o-z.hisse)/(Ic-z.hisse),0,1)*z.coute;if(o<el?e.terni=d:o<na?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=z.arret-6&&o<na){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(V(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+z.penche*f;const h=o>=Ic?gt((o-Ic)/(Si-Ic)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/z.largeur;CF(e,o,t,n,e.x-Math.sin(e.rot)*z.pointe*e.sy*p,e.y+Math.cos(e.rot)*z.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Zr&&e.y>=z.largeur*.75&&(e.relais=o)}function kF(e,t,n){return e.t<Si?[e.vuX,e.vuY]:[t/3,n/2+xF(e.t)]}const ht=lr;function Cg(e,t,n){return Math.max(t,Math.min(n,e))}function kg(e){const t=Cg(e,0,1);return t*t*(3-2*t)}function X3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const LF=ht.dessous-ht.detache-ht.elan;function f2(e,t,n,o){const r=Cg((e-ht.elan)/LF,0,1),s=r*r,i=[0,-6*ht.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=X3(i,a,c,u,s),[h,p]=X3(i,a,c,u,Math.max(0,s-.03)),m=Cg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+ht.gonfle+(o-1-ht.gonfle)*kg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function EF(e,t,n,o){if(e<ht.elan){const m=kg(e/ht.elan),g=1+ht.gonfle*m;return{dx:0,dy:-6*ht.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=ht.flanche-ht.detache;if(e<r)return f2(e,t,n,o);const s=f2(r,t,n,o),i=f2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=ht.tombeDernier-ht.detache,u=Math.min(e,c)-r,f=kg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+ht.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=oC(e-c,ht.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function SF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/ht.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function PF(e,t){if(ne())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=H3(l.width-30,-20,ht.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+ht.sous-c,bas:i.bottom,porte:ht.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=H3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Lc=null;function TF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function iC(e){return e.dernier?EF(e.age,e.cx,e.cy,e.porte):SF(e)}function aC(){const e=l.sauveur,t=e?iC(e):null;if(!e||!t){Lc?.remove(),Lc=null;return}Lc??=TF(),Lc.style.height=`${e.bas}px`;const n=Lc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function DF(){const e=l.sauveur;e&&(e.age++,iC(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||sC(t,l.width,l.height),t.t>ti.feuille&&(t.glisse+=n1.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=ti.fin&&(l.porteur=null)),(Lc||l.sauveur)&&aC()}function BF(){l.sauveur=null,l.porteur=null,aC()}const W0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],K3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function RF(e){let t=K3[0]?.parts??{};for(const n of K3)e>=n.a&&(t=n.parts);return t}function FF(e,t){const n=W0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of W0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function Z3(e,t){const n=W0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of W0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const d2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",e5=e=>e==="porte"||e==="serie";function Hp(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function cC(e){return Math.max(0,e-Et)/2}function $F(e,t){return Math.max(0,e)*di*ax.allure+cC(t)}function IF(e,t){return Math.max(0,e-cC(t))/(di*ax.allure)}function qF(e){return e==="haut"?"bas":"haut"}function Lg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function _F(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Ke.apres||n)return!1;l.dernierFendu=!0;const o=Fe()<.5?"haut":"bas",r=t===1?Hn(Ke.distMin,Ke.distMax):Hn(Ke.foncerMin,Ke.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function OF(e,t){if(e.x-t.dist<=l.birdX+Et+Ke.gardeFonce)return!1;const n=e.x-t.dist-Ke.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??ge;if(o.x<e.x&&o.x+r>n)return!1}return!0}function UF(e,t){const n=e.x+(e.w??ge),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Ke.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=IF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Et-c*Hp())}return r}function t5(e,t){return t.sens===-1&&!OF(e,t)&&(t.sens=1,t.dist=Hn(Ke.distMin,Ke.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,UF(e,t)),t.dist>=Ke.reculMin)}function NF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-Lg(t.t/Ke.recul))*t.dist}function n5(e){return e.x>l.birdX+Et+Ke.garde}function o5(){return!l.injecting&&l.tnPhase==="none"}function QF(e,t){const n=e.w??ge,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Ke.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Ke.eclatVie})}}function jF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??ge,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=qF(t.cote),t.etat="fini",QF(e,t.cote)}function GF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??ge,r=n.sens===-1?Ke.declicFonce:Ke.declic;if(t.x+o/2>l.width*r)continue;o5()&&n5(t)&&t5(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Ke.presage)continue;o5()&&n5(t)&&t5(t,n)?jF(t,n,e):n.etat="fini"}else{const o=Lg(n.t/Ke.recul);n.t=Math.min(Ke.recul,n.t+l.slowMul),t.x+=(Lg(n.t/Ke.recul)-o)*n.dist*(n.sens??1),n.t>=Ke.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const Eg=["dot","square","diamond","bar"];function lC(e,t){const n=Eg[Fe()*Eg.length|0];if(n==="bar"){const o=Hn(22,50),r=Hn(8,16);return Fe()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function zF(e=!1){const t=8+Math.min(8,l.progress*.015)+Fe()*12,n=22,o=lC(n+Fe()*(l.height-2*n),t);WF(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function VF(e,t){const{width:n,height:o}=l,r=Hp();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??ge)<=l.birdX-Et)continue;const y=NF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Et))/r,c=s?Math.max(0,i+(s.w??ge)-(l.birdX-Et))/r:0,u=a-Math.max(ax.reaction,c),f=s?s.cy??o/2:l.birdY,d=$F(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=V(f,t,o-t);return[m,m]}function Sg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function uC(e){return!e.dead&&!e.bouncy&&Eg.includes(e.t)}function JF(e,t,n){const o=fg.garde;return n>e.x-o&&t<e.x+(e.w??ge)+o}function WF(e,t){const[n,o,r,s]=xa(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!JF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Et,g+y/2+i+Et])}const c=V0()<hg.jusqua?HF():[];if(!a.length&&!c.length)return;const u=l.height,f=hg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=Sg(d,t,u-t,[...a,...h])??Sg(d,t,u-t,a);p!==null&&(e.y=p)}function HF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<hg.voisins;t--){const n=l.obs[t];!n||!uC(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function Pg(e,t){const[n,o]=VF(e,t),r=Fe(),s=l.width,i=l.obs.filter(u=>{if(!uC(u))return!1;const[f,,d]=xa(u);return d>s-fg.garde&&f<s+ge+fg.garde}),a=i.map(u=>{const[,f,,d]=xa(u);return[f-e-Et,d+e+Et]}),c=Sg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=xa(u);if(d<=c-e-Et||f>=c+e+Et)continue;const h=c-e-Et-d,p=c+e+Et-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function YF(e=null){const t=V(l.currentGap+(Fe()-.5)*20,60,180),o=Pg(t/2,t/2+8),r={t:"couloir",x:l.width,w:ge,cy:o,gap:t},s=_F(r,e);return l.obs.push(r),s}function XF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Hn(50,100),m=h/2+20,g=f===null?Pg(h/2,m+o):V(f+(Fe()<.5?-1:1)*Hn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:ge,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=sB,l.serieCD=iB;return}let r=130-Math.min(70,l.progress*.05)-Fe()*55;r=V(r,40,130);const i=r/2+20,a=Pg(r/2,i+o);l.obs.push({t:"gate",x:t,w:ge,cy:a,gap:r,half:i,scored:!1,flash:0})}const fC=2;function dC(){const e=V(hC(40),50,110),t=Math.max(40,e-60);return Hn(t,e)}function hC(e){return(l.width-(l.birdX+e))/Hp()-fC}function r5(e,t){return Math.max(1,Math.min(Hn(45,90),pC(e,t)))}function pC(e,t){const n=Hp()+Math.max(0,-t);return(e-(l.birdX+40))/n-fC}function mC(e){const t=Math.max(1,pC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function gC(e,t){const n=e+Fe()*(l.height-2*e);return t?t.hauteur(n,e):n}function gh(e="simple",t){const{dirs:o}=f1("bomb");l.obs.push({t:"bomb",x:l.width,y:gC(22,t),life:0,fuse:t?t.meche():dC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function yh(e="simple",t){const{dirs:o}=f1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:gC(30,t),life:0,fuse:t?t.meche():dC(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function s5(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Fe()*(l.height-44),s:e?A3*on.taille:A3,...e?{rare:!0,battu:0}:{}})}function KF(){const e=ge+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const h2=.02,ZF=.03*on.part;function e$(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=V0()+aB),V0()<l.coeurApres}function t$(){_i("decor");const e=Fe(),t=e$();if(e<h2)return l.lives<lo&&!t?s5():l.lives===lo&&e<ZF&&q8("coeurRare")?s5(!0):c5(a5(e/h2));c5(a5(yC(e,h2,1)))}function yC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const i5=3;function a5(e){const t=RF(V0()),n=Z3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return d2(n)&&l.mursDus.length<i5&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=e5(n)&&!r(n)?n:null,u}const s=u=>d2(u)&&l.couloirCD>0||e5(u)&&l.porteCD>0||r(u);if(!s(n))return n;d2(n)?l.mursDus.length<i5&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of W0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=FF(n,t);return Z3(yC(e,a,c),i)}function c5(e){switch(e){case"flottant":case"retour":return zF(e==="retour");case"porte":case"serie":return XF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=YF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return gh("simple");case"gigogne":return gh("gigogne");case"muette":return gh("muette");case"carree":return yh("simple");case"carreeGigogne":return yh("gigogne");case"carreeMuette":return yh("muette")}}function n$(e){const{tn:t}=l;if(!t)return;_i("afflux");const n=26,o=n+Fe()*(l.height-2*n),r=lC(o,e*Hn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Fe()<.5?-1:1)*Hn(.42,.84),c=Math.atan2(i,s)+a,u=Hn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Tg(e){return e.trem!==void 0}function Bx(e,t=Dr){const n=Tg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function bC(e,t=Dr){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function bh(e,t=Ra,n=Dr){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Xe.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function xC(e,t=Dr,n=Ra){for(const o of Bx(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const o$=Math.max(Dr.terniT,yr.terniT);function r$(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<o$&&t.terni++}const s$=[1,1.5,2];let Yp=1;function Oie(){return Yp}function Uie(e){s$.includes(e)&&(Yp=e)}function vC(e){return e*Yp}function i$(e){return e/Math.sqrt(Yp)}let MC=Ue.echos;function a$(){return MC}function Nie(e){MC=e}const c$={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let Dg={...c$};function wC(){return Dg}function Qie(e){Dg={...Dg,...e}}function ve(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const AC=4,tl=512,ro=96,CC=1.5,l5=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],l$=7,u$=9.4,kC=.9,LC=1.6,u5=Math.PI*2,Xp=dB;function f$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function d$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const h$=1+Xp.irregulier*(kC+LC),f5=new Map;function p$(e){let t=f5.get(e);if(t)return t;t=new Float32Array(tl*ro);const n=l5.map(([s,i],a)=>({m:s,a:i,p:ve(7,e,a,0)*u5,w:(ve(7,e,a,1)-.5)*u$})),o=l5.reduce((s,[,i])=>s+i,0),r=Array.from({length:l$},(s,i)=>({th:ve(7,e,10+i,0)*u5,l:.12+ve(7,e,10+i,1)*.25,u0:ve(7,e,10+i,2),ul:.25+ve(7,e,10+i,3)*.4}));for(let s=0;s<tl;s++){const i=d$(s/tl*4);for(let a=0;a<ro;a++){const c=a/(ro-1)*CC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*ro+a]=1+Xp.irregulier*(kC*u/o+LC*f)}}return f5.set(e,t),t}function m$(e,t,n,o){const r=p$(e),s=f$(t,n)/4*tl,i=Math.min(ro-1.001,Math.max(0,o/CC*(ro-1))),a=Math.floor(s)%tl,c=(a+1)%tl,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*ro+u]+(r[c*ro+u]-r[a*ro+u])*f,p=r[a*ro+u+1]+(r[c*ro+u+1]-r[a*ro+u+1])*f;return h+(p-h)*d}function g$(e,t,n,o){return Math.min(1,EC(e,t,n,o))**(1/Xp.lent)}function EC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(m$(o,e,t,r/n)*n)}function y$(e,t){return Math.min(1,Math.max(0,e)/(h$*t))**(1/Xp.lent)}const b$=32,H0=4,Ge=Math.round(Ue.de/q),x$=Math.round(Ue.fin/q)-Ge,ni=(()=>{const e=Ue.accelere,t=Math.max(q,e.fin-Ge*q),n=x$*q,o=Math.LN2/e.doublement,r=c=>Ue.elan.part*-Math.expm1(-c/Ue.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*q);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function SC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=ni.length-1;for(;o-n>1;){const i=n+o>>1;ni[i]<=t?n=i:o=i}const r=ni[n],s=ni[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function v$(e){const t=e-Ge;if(t<=0)return 0;const n=ni.length-1;if(t>=n)return 1;const o=Math.floor(t);return ni[o]+(ni[o+1]-ni[o])*(t-o)}function PC(e){return Ge+Math.round(SC(e))}function M$(e){return Ge+Math.floor(SC(e)-1e-6)}function br(){return PC(1)}const TC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function DC(e){return Ue.pas*e/375}function BC(e,t,n,o,r){const s=e>0&&e<n?(ve(H0,e,t,0)-.5)*Ue.bouge*r:0,i=t>0&&t<o?(ve(H0,e,t,1)-.5)*Ue.bouge*r:0;return[e*r+s,t*r+i]}function w$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const wu=new Map;function Rx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=wu.get(o);if(r!==void 0)return r;let s=w$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,EC(u-n.x,f-n.y,s,AC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return wu.size>=4&&wu.delete(wu.keys().next().value),wu.set(o,s),s}function d5(e,t,n){const o=Math.min(1,e/Ue.elan.part),r=Ue.proche*e+(1-Ue.proche)*o*ve(H0,t,n,2);return PC(r)}function Fx(e){return wt.point.coeur*e/oe.ecranRef}function h5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return g$(g*M,y*M,i,AC)}function*RC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ue.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=h5(e,t,u,f,c,n,o,r);if(d>=Ue.morceaux){const h=d5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,d5(h5(e,t,h,p,1,n,o,r),h,p),1)}}}function A$(e){for(;;){const t=e.next();if(t.done)return t.value}}const Au=new Map,C$=4;function k$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=Au.get(o);if(r)return r;const s=DC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Rx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=BC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);A$(RC({ny:a,sx:u,sy:f},i,n,c,Fx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return Au.size>=C$&&Au.delete(Au.keys().next().value),Au.set(o,h),h}function L$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function E$(e,t,n,o,r,s=!1){const i=k$(n,o,r),a=L$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*S$(e,t,n,o,r,s=2e3){const i=DC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let C=0;C<=a;C++){C&&C%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=BC(C,P,a,c,i);f[C*(c+1)+P]=S,d[C*(c+1)+P]=T}}const p=Ge,m=br()-p,g=Rx(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*RC({ny:c,sx:f,sy:d},a,n,g,Fx(t),(C,P,S,T)=>{y[C*c+P]=S,b[C*c+P]=T},Math.max(1,Math.floor(s/(Ue.bloc*c))));const M=new Uint8Array(u),v=Math.min(1,r);let A=p;for(let C=0;C<u;C++){C&&C%s===0&&(yield);const P=Math.floor(C/c),S=C-P*c,T=P*(c+1)+S,F=(P+1)*(c+1)+S,B=(f[T]+f[F]+f[F+1]+f[T+1])/4;(d[T]+d[F]+d[F+1]+d[T+1])/4;const $=y[C];if(b[C]){const I=b[C]===1?v*Ue.envolFin:v;M[C]=ve(H0,P,S,3)<I?1:0}S===c-1&&Math.abs(B-e/2)<b$+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let C=0;C<u;C++)w[y[C]-p+1]++;for(let C=1;C<w.length;C++)w[C]+=w[C-1];const L=w.slice(0,m+1),E=new Uint32Array(u);for(let C=0;C<u;C++)E[L[y[C]-p]++]=C;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function FC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function P$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function T$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ge+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function D$(e,t){const n=Math.floor(t/e.ny);return Math.floor(ve(H0,n,t-n*e.ny,4)*4294967296)}function B$(e){if(e<Ge)return 0;const t=Math.max(Ue.lisere.min/q,Ue.lisere.part*(br()-Ge));return TC((e-Ge)/t)}function $C(e){return e<Ge?0:TC((e-Ge)/(Ue.zephyr/q))}function R$(e,t){return t>=e.basFini}function F$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;FC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const nl=(e,t,n)=>Math.max(t,Math.min(n,e)),Cu=(e,t,n)=>e+(t-e)*n,m1=e=>{const t=nl(e,0,1);return t*t*(3-2*t)},ws=Math.round(oe.montee/q),IC=Math.round((oe.montee+oe.effondrement)/q);function $$(e){const t=1-oe.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(oe.accel*o)-1)/(Math.exp(oe.accel)-1)}const p5=(()=>{const t=1-(1-(1-oe.douceur))/2;return oe.accel/(Math.expm1(oe.accel)*t)})(),I$=Math.round(Ue.de/q)*q/oe.montee,qC=1.3;function _C(e,t){const o=qC*(1-t)/((1-I$)*oe.montee)*$a/Math.max(1e-6,e);return nl((o-p5)/(1-p5),0,1)}function OC(e,t){return t*e+(1-t)*$$(e)}function q$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;OC(s,t)<e?n=s:o=s}return(n+o)/2}const $a=oe.effondrement+oe.entree;function _$(){const e=oe.seuil,t=oe.ecranRef,n=Yf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/oe.rMontee),r=Math.log(e.r*n/oe.rMontee)/o,s=oe.montee+$a,i=_C(o,wt.point.coeur/oe.rMontee),a=Math.min(oe.montee+q$(r,i)*$a,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const kt=_$(),Br=Math.round((oe.montee+$a)/q)+kt.ajout;function xt(e){const t=e*q;if(t<=kt.a)return e;const n=t-kt.a;if(n>=kt.horloge)return e-kt.ajout;const o=kt.duree/kt.horloge,r=Math.PI*n/kt.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(kt.a+kt.duree*i/Math.PI)/q}const fc={milieu:kt.milieu,b:kt.a+kt.duree};function O$(e){const t=xt(e)*q-kt.a;return t>0&&t<kt.duree?Math.sin(Math.PI*t/kt.duree)**2:0}const Za=Math.round((kt.a+kt.horloge/2)/q);function UC(e){const t=xt(e)*q;return 1-m1((t-(kt.milieu-oe.seuil.eteint))/oe.seuil.eteint)}const Bg=Math.round(Ue.de/q);function NC(e){return m1((xt(e)*q-oe.montee)/$a)}function U$(e){const t=xt(e)*q;if(t<oe.montee)return{phase:"montee",part:Math.max(0,t/oe.montee)};const n=t-oe.montee;if(n<oe.effondrement)return{phase:"effondrement",part:n/oe.effondrement};const o=n-oe.effondrement;return o<oe.entree?{phase:"entree",part:o/oe.entree}:{phase:"tube",part:0}}function Xo(e){const t=xt(e)*q;return{montee:nl(t/oe.montee,0,1),effondrement:nl((t-oe.montee)/oe.effondrement,0,1),entree:nl((t-oe.montee-oe.effondrement)/oe.entree,0,1)}}function Yf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function N$(e,t,n){const o=Xo(e).montee,r=t.h/oe.ecranRef,s=oe.rMontee*r,i=Yf(t,n),a=Xo(Bg).montee;let c=e>=Bg?Cu(wt.point.coeur*r,s,((o-a)/(1-a))**qC):0;const u=nl((xt(e)*q-oe.montee)/$a,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*OC(u,_C(g,wt.point.coeur/oe.rMontee)))}const f=m1(v$(e))**2,d=Cu(t.x+t.w*oe.x,t.x+t.w/2,f),h=Cu(t.y+t.h*oe.y,t.y+t.h/2,f),p=br()*q,m=m1((xt(e)*q-p)/Math.max(q,oe.montee+$a-p));return{x:Cu(d,n.x,m),y:Cu(h,n.y,m),r:c}}const Rg=_e.cadre,Q$=(e,t,n)=>Math.max(t,Math.min(n,e)),_d=(e,t,n)=>e+(t-e)*n,ol=Ge,QC=Br-Math.round(Rg.avance/q),jC=Br-1,j$=1.5;function G$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=Q$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:_d(d,p,y/g),y0:_d(h,m,y/g),x1:_d(d,p,(y+1)/g),y1:_d(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function z$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function V$(e,t,n,o){return e.map((r,s)=>{const i=z$(r);return{...r,tb:Math.min(jC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:ve(5,s,0,1)<Math.min(1,Rg.envol*vC(Rg.densite))}})}function J$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(jC,Math.max(i.tb,n))}})}function W$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const Ni=(e,t,n)=>Math.max(t,Math.min(n,e)),H$=(e,t,n)=>e+(t-e)*n,Jt=e=>{const t=Ni(e,0,1);return t*t*(3-2*t)};function Y$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const X$=Y$(.2,.7,.3,1),gi=xe.monts,On=xe.zephyr,Fg=gi.traversee+gi.descente,$x=[0,1,2,3].map(e=>gi.debut+e*gi.ecart),$g=On.naissanceDebut,Ig=$g+On.naissanceDuree,qg=Ig+On.voyage,GC=qg+On.deroule,uu=GC+On.plane,K$=xe.ciel.debut+xe.ciel.duree,fr=Math.max($x[3]+Fg+gi.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,uu+.3,K$+xe.page.lavage+xe.page.retardVrai),Z$=Ni(xe.reserve.extinction,uu,fr-.3),zC={main:uu},eI=Math.round(fr*60);function g1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=Ni((e-n.debut)/n.duree,0,1),a=.7*i+.3*Jt(i);return{y:r+(s-r)*a,e:a}}function tI(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(g1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;g1(i,t).y<e?o=i:r=i}return r}function Ix(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const y1=Math.PI*2,nI=y1*Ix(5,1,2,3),oI=y1*Ix(5,4,5,6);function rI(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(y1*e/(60*t)+nI)+2/3*Math.sin(y1*e/(220*t)+oI))}function VC(e){return Jt((e-xe.ciel.debut)/xe.ciel.duree)}function JC(e){return 1-VC(e)}function sI(e,t,n,o,r){const s=$x[e];if(t<s)return null;const i=(t-s-Fg)/gi.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=Ni((t-s)/Fg,0,1),u=a*gi.traversee/gi.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Jt(i),seche:!0}}function iI(e,t){return Ni((t-$x[e])/.5,0,1)}function m5(e,t,n,o){const r=tI(t,n)+(o?xe.page.retardVrai:0);return Ni((e-r)/xe.page.lavage,0,1)}function _g(e){return 1-Jt((e-.15)/.4)}const aI=10.5;function cI(e){if(e>=fr)return null;const t=Z$,n=1-Jt((e-t)/(.6*(fr-t))),o=1-Jt((e-(t+.3*(fr-t)))/(.7*(fr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function lI(e,t,n,o,r=1){if(e<$g)return null;const s=On.naissanceRayon/aI,i=cI(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(On.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Ig){const p=Jt((e-$g)/On.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Jt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:On.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<qg){const p=Jt((e-Ig)/On.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:H$(s,1,p),peur:On.peur*(1-p),regard:f(g,y)}}if(e<GC){const p=(e-qg)/On.deroule,m=Jt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-On.souffle*r*Math.sin(Math.PI*Ni(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<uu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function uI(e,t,n){const o=Jt((e-.6)/.4);if(o<=0)return null;const r=1-Jt((e-(fr-.3))/.3),s=xe.reserve,i=e<uu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=fr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function fI(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:X$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function WC(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:Jt((e-n.debut)/n.fondu)}function dI(e){return Ni((e-uu)/xe.stick,0,1)}function hI(e){return e<xe.rampe?0:Jt((e-xe.rampe)/(fr-xe.rampe))}function pI(e){return 1-Jt((e-(fr-xe.pluie))/xe.pluie)}function As(e=l){return e.gcPhase!=="none"}function fa(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function mI(e=l){return e.gcPhase==="montee"&&e.gcT>=Bg||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function Lr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function Cs(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function Og(e=l){return e.gcPhase==="retour"&&Cs(e)>=zC.main}const p2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Y0(e){const t=Xo(e),n=qe.zephyr,o=Math.max(p2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,p2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*p2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function gI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return hI(Cs(e));case"effondrement":return 1-Xo(e.gcT).effondrement;default:return 0}}function us(e=l){return e.gcPhase==="retour"?VC(Cs(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-NC(e.gcT)}function yI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=ol+_e.relais;case"retour":return WC(Cs(e),t)<1;default:return!0}}function Cl(e,t=l){return fa(t)||As(t)&&t.gcPremier.coupe[e]}function bI(e,t=l){const n=t.gcPremier.depart[e];if(!As(t)||n<0)return null;const o=(t.gcT-n)*q/_e.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function kl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(Ye.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Kp(){return Math.min(l.width,l.height)}function Vt(){return Kp()*sn.coeur/cx}function xI(){return Kp()*.174}function qx(){return Kp()*sn.portee/cx}function g5(){return Kp()*sn.rupture/cx}function vI(){return l.currentSpeed*(sn.vit/2.4)}function Ll(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=V((e-t.x)/xI(),0,1);return n+(1-n)*o}function fs(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function MI(e,t,n){F8(e,t,n)}function HC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Ug(e,t){const n=e.w??ge,o=Jf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(HC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function ds(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function y5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??ge)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*Ll(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,v={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(v.tnS=e.tnS),ds(v)}function wI(e,t){const n=e.x+(e.w??ge)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(y5(e,n,(i+a)/2,e.w??ge,a-i,1)),u-c>3&&t.push(y5(e,n,(c+u)/2,e.w??ge,u-c,-1))}function Zp(){const{braise:e}=l;e&&(yr.tremble>0?e.trem=0:YC())}function YC(){const{braise:e}=l;if(!e)return;const t=yr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ds({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(ds({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}xC(e,t,Li),l.braise=null}function AI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(ds({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function ec(){const{relic:e}=l;e&&(Dr.tremble>0?e.trem=0:XC())}function XC(){const{relic:e}=l;if(!e)return;const t=Dr,n=e.s*.6-Up/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(ds({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(ds({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}xC(e),l.relic=null}function CI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!vx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,ec(),Zp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/dh),s=e+Vt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=sn.fond*r*l.slowMul;l.birdX=Math.min(e-Te,l.birdX+a/u*f),l.birdY=V(l.birdY+c/u*f,rn+Te,t-rn-Te);const d=Math.min(1,l.tnWarn/dh);l.tnScroll=1-(1-w3)*(1-(1-d)*(1-d)),l.tnWarn>=dh&&(l.tn={x:e+Vt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=vI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=V(o,-.5,sn.chase)*l.slowMul,n.y=V(n.y,Vt(),t-Vt()),n.ring+=.05*l.slowMul,n.x<-Vt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/QD)),l.tnScroll=1-(1-w3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",zf(l,"tn"))}function kI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/qx()),c=Math.max(0,sn.force-sn.fond),u=(sn.fond+c*Math.pow(a,sn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=V(l.birdX,Te,n-Te),l.birdY=V(l.birdY,rn+Te,o-rn-Te),i<Vt()?l.invulnTimer>0||p1.actif?(l.birdX=V(l.birdX-r/i*(Vt()+6),Te,n-Te),l.birdY=V(l.birdY-s/i*(Vt()+6),rn+Te,o-rn-Te),!1):(e(),!0):!1}function b5(e,t,n){F8(e,t,n)}function LI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||Lr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=xa(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||Lr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of Jf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,v,A,w;f>.001?(M=m,v=-1):f<-.001?(M=g,v=1):m<g?(M=m,v=-1):(M=g,v=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(b5(n,v*M,0),o?((n.vx0??0)*v<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&mC(n)):(n.vx0=0,n.plaqX=v,n.plaqY=0,n.plaqT=3)):(b5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=xa(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function EI(){const{tn:e}=l;if(!e)return;const t=qx()*1.1,n=Vt(),o=[];for(const r of l.obs){if(r.dead||fs(r))continue;const s=e.x-wx(r),i=e.y-Ax(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){x5(r)&&(Ug(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*sn.frag*.06*l.slowMul,(a<g5()||r.fat>=1||x5(r))&&(Ug(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){AI(r,o),r.dead=!0;continue}}}else MI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<g5()){wI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function x5(e){const t=e.w??ge;return e.x+t>l.width||e.x<l.birdX+M3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=M3.pas)}function SI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(n$(Vt()),l.tnAffluxT=ND):l.tnAffluxT=0}const Od=()=>{},tc={onDeath:Od,onLaunch:Od,onRelicCaptured:Od,onStake:Od};function KC(e){Object.assign(tc,e)}const ZC={relics:!1};function b0(e){return`Niveau ${e}`}const ek=[1,1.5,2,2.5,3];function X0(e){return ek[e-1]??1}function El(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const PI=120,tk=PI+350,TI=600,DI=1e3,BI=tk+TI+DI,Ud=new WeakMap;function RI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function FI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Ud.set(e,(Ud.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=b0(t),o.append(r),o.setAttribute("aria-label",n?`${b0(t)} réussi`:b0(t)),!(e instanceof HTMLElement))return;const s=e,i=Ud.get(s)??0,a=()=>Ud.get(s)===i&&s.isConnected;RI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},tk)})}function $I(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function ks(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function nc(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&FI(o,K.active?K.level:null,t)}let Ng=-1,b1=-1,K0=-1,Qg=null,qc=lo;const Ee={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let uo=null;const Ia=()=>D("taw")?.querySelector(".g-head h2")??null;function xr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Ee.chiffres.get(e);if(r?.size){ie(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function II(){Ng=-1,b1=-1,K0=-1,Qg=null,qc=lo,Ox()}function em(){const e=Math.floor(l.score);e!==Ng&&(Ng=e,xr("tawScore",e));const t=Math.floor(l.souffle);t!==b1&&(b1=t,xr("tawSouffle",t));const n=l.avale.rougit>0;n!==Qg&&(Qg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==K0&&(K0=o,Pi())}function Pi(){const e=Math.max(0,l.lives);e>lo&&(qc=Mx),ks("tawLives",e,qc,qc-lo),_x(),qc>lo&&e<=lo&&UI()}function _x(){const e=D("tawLives");if(!e||!Ee.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Ee.coeurs.has(t.length-1-o)))}function nk(){const e=Ia();if(!e)return[];if(uo===null){uo=e.textContent??"",e.setAttribute("aria-label",uo),ie(e);for(const t of uo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function jg(e){switch(e.sorte){case"coeur":Ee.coeurs.add(e.rang),_x();return;case"lettre":{Ee.lettres.add(e.rang),nk()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Ee.chiffres.get(e.id)??new Set;t.add(e.rang),Ee.chiffres.set(e.id,t);const n=D(e.id);n&&xr(e.id,n.textContent??"");return}case"case":Ee.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Ee.nom=!0,Ia()?.classList.add("parti");return}}function ok(){return[...uo??Ia()?.textContent??""].length}function qI(e){switch(e.sorte){case"coeur":return Ee.coeurs.has(e.rang);case"lettre":return Ee.nom||Ee.lettres.has(e.rang);case"chiffre":return Ee.cases.has(e.id)||!!Ee.chiffres.get(e.id)?.has(e.rang);case"case":return Ee.cases.has(e.id);case"nom":return Ee.nom}}function _I(){return Ee.coeurs}function Xf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Kf(e){if(e.sorte==="lettre"){const t=Ia();if(!t||e.rang<0)return null;if(uo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Ee.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function OI(e,t=!0){if(!Ee.coeurs.delete(e)||(K0=Math.max(0,l.lives),Pi(),!t))return;const n=Xf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function v5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function rk(){return Ee.coeurs.size>0||Ee.lettres.size>0||Ee.chiffres.size>0||Ee.cases.size>0||Ee.nom}function Ox(){if(!rk())return;const e=Ee.coeurs.size>0,t=[...Ee.chiffres.keys()];if(Ee.coeurs.clear(),Ee.lettres.clear(),Ee.chiffres.clear(),e&&_x(),uo!==null){const n=Ia();n&&(n.textContent=uo,n.removeAttribute("aria-label")),uo=null}for(const n of t){const o=D(n);o&&xr(n,o.textContent??"")}for(const n of Ee.cases)v5(D(n));Ee.cases.clear(),Ee.nom&&v5(Ia()),Ee.nom=!1}const m2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let g2=!1;function sk(e){if(e===null){if(!g2)return;g2=!1;for(const s of m2)D(s)?.style.removeProperty("opacity");const r=Ia();r&&uo!==null&&!rk()&&(r.textContent=uo,r.removeAttribute("aria-label"),uo=null);return}g2=!0;const t=nk(),n=t.length+m2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),m2.forEach((r,s)=>o(D(r),t.length+s))}function UI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{qc=lo,Pi()},{once:!0}))}function NI(){K0=Math.max(0,l.lives),Pi();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>lo?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Gu(e){b1=e,xr("tawSouffle",e)}function QI(){const e=D("tawSouffle");e&&(Da(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function Zf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&Da(t,"bump"))}function ik(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||fa(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!Cl("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!Cl("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const jI=60;function GI(){const e=Hf(),t=SE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e);return{jour:yy(t,PE),gris:yy(t,Gj),nuit:t.nuit,teinte:TE(t.nuit)}}let Z0=1;function Ls(){return Z0}function Ux(e,t=1){const n=e.canvas;Z0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-Z0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let M5=-1;function zI(e=document.documentElement){const t=GI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*jI),r=t.nuit>0;if(o===M5&&r===e.classList.contains("nuit"))return;if(M5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);Z0=1;return}const s=Il(j.heure,{trou:0,defi:j.etats.defi},0,Hf()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),Z0=Number((t.teinte*100).toFixed(1))/100}const x1=new Map;function Nx(e,t=Ls()){const n=Math.min(1,o8.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=x1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,x1.set(o,r)),r}function tm(e,t=Ls()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function pn(e,t=Ls()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=x1.get(n);return o||(o=`#${tm([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,x1.set(n,o)),o}function Qx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!Cl("bleue")}function jx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!Cl("rouge")}function v1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Nd(e,t){return e+Math.random()*(t-e)}function VI(e){if(e<0||e>=st.duree)return 0;if(e<st.montee)return e/st.montee;const t=(e-st.montee)/(st.duree-st.montee);return 1-t*t*(3-2*t)}function JI(e){const t=Math.round(Nd(st.vieMin,st.vieMax)),n=Nd(st.elanMin,st.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Nd(-.15,.15),vie:t,vieMax:t,r:Nd(st.rMin,st.rMax),cote:e}}function rl(e){if(e<0)return 0;const t=Math.min(1,e/st.course);return(1-Math.cos(Math.PI*t))/2}function w5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=st.course&&(r=-1,o=0)):o>=0&&(o++,n=VI(o),o>=st.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-st.tombe)),{presence:n,t:o,pret:t,c:r}}function A5(e,t){if(!(t<0||t>=st.emission))for(let n=0;n<st.debit;n++)l.nueeGrains.push(JI(e))}function WI(){const e=lu(),t=w5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Qx()||v1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=w5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(jx()||v1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,A5("bleue",l.nueeBleueT),A5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=st.frein,s.vy=Math.max(-.35,Math.min(st.erranceMax,s.vy+(Math.random()-.5)*st.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const C5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],HI={bleue:C5(Ei),rouge:C5(au)};function oa(e,t=1){const[n,o,r]=tm(HI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const Gg=He.coudeTrait,ku=Gg*.9;function y2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function k5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(qa(e,t+(n-t)*i/s,o));return r}function YI(e,t,n){const o=Gx(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(y2(e,k5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),oa(t.cote),Gg),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));y2(e,k5(t,t.sBas,i,o),oa(t.cote),Gg)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=_c(t,i,n),u=_c(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?qa(t,t.sBas,o):[a.x,a.y],h=u?qa(t,t.sHaut,o):[f.x,f.y];let p=oa(t.cote),m=ku;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=oa(t.cote,1-.75*Math.min(1,g)),m=ku+(.5-ku)*Math.min(1,g)}else{const g=dk(t,i,n);g>0&&(p=oa(t.cote,1-.5*g),m=ku+(.6-ku)*g)}y2(e,[d,h],p,m)}}function XI(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)YI(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=oa(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=oa(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function rt(e,t){return e+Math.random()*(t-e)}const Ze={w:He.ref,bord:0,r:He.coudeR,cote:He.coudeCote,rb:He.coinBas,bas:He.basLong};function KI(e){Object.assign(Ze,e)}function ed(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function ak(e=Ze){const t=ed(e);return t.total>0?t.droit/t.total:1}function ZI(e=Ze){const t=ed(e);return t.total>0?(t.droit+t.arc)/t.total:1}function eq(e,t=Ze){const n=ed(t),o=n.droit+n.arc+n.cote*He.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function va(e,t,n=Ze){const o=ed(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function tq(e,t){return va(e,rl(t)).x/Ze.w}function nq(e,t){return va(e,rl(t)).y}function nm(e){l.filetGrains.length<He.max&&l.filetGrains.push(e)}function oq(e,t){const n=tq(e,t),o=nq(e,t),r=e==="bleue"?1:-1;for(let s=0;s<He.traineeDebit;s++){const i=Math.round(rt(22,46));nm({cote:e,u:n,y:o+rt(-1,1),vx:r*rt(0,.35),vy:rt(-.25,.45),vie:i,vieMax:i,r:rt(.6,1.5)})}}function rq(e){const t=va(e,1),n=t.x/Ze.w,o=e==="bleue"?1:-1;for(let r=0;r<He.bris;r++){const s=Math.round(rt(20,40));nm({cote:e,u:n,y:t.y,vx:o*rt(.2,1.4),vy:rt(-.8,1.4),vie:s,vieMax:s,r:rt(.8,1.8)})}}function sq(e){if(aq(e),Math.random()>He.fumee)return;const t=Math.round(rt(50,95)),n=rt(.01,.49);nm({cote:e,u:e==="bleue"?n:1-n,y:rt(-1,1),vx:rt(-.12,.12),vy:rt(-.22,.22),vie:t,vieMax:t,r:rt(.6,1.7)})}function iq(e,t){const n=Ze.bord+t;return{u:(e==="bleue"?n:Ze.w-n)/Ze.w,y:Ze.r+Math.random()*Ze.cote}}function aq(e){if(Ze.cote<=0||Math.random()>He.fumeeCote)return;const t=Math.random()<.5,n=iq(e,t?-rt(1,3):rt(1,4)),o=Math.round(rt(50,95)),r=e==="bleue"?1:-1;nm({cote:e,u:n.u,y:n.y,vx:r*(t?-rt(.02,.1):rt(.05,.3)),vy:rt(-.15,.15),vie:o,vieMax:o,r:rt(.6,1.7),pale:t?1:He.dedans})}function cq(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,rl(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-He.coudeTombe),r.a===0&&(r.e=0))}function lq(e){if(l.injecting)return null;const t=bI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function uq(){const e=ne();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(cq(n,o,r,lq(n)),e)continue;o>0&&oq(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&rq(n),r&&o<0&&sq(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/He.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const L5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),fq={bleue:L5(Ei),rouge:L5(au)};function da(e,t){const[n,o,r]=tm(fq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let E5=null,ck=0,zr=null,M1=!1;function dq(){if(!zr)return null;const e=zr.y0-zr.oy;return{yF:e,r:Ze.r,haut:e+Ze.r,bas:e+Ze.r+Ze.cote,xG:Ze.bord-zr.ox,xD:Ze.w-Ze.bord-zr.ox}}let Qd=null;function hq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;ck=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(zr={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return KI({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(He.basLong,(t/2-m-f)/2))}),d}function pq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=hq(e,t,n);if(e!==E5&&(E5=e,Qd=e.getContext("2d"),M1=!1),!Qd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,M1=!1),Qd.setTransform(r,0,0,r,0,0),{c:Qd,w:t,h:n,y0:o}}function S5(e,t,n,o){const r=va(t,rl(n)),s=r.x,i=o+r.y,a=rl(n),c=rl(Math.max(0,n-He.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=va(t,c+(a-c)*y/u),M=va(t,c+(a-c)*(y+1)/u),v=(y+1)/u;e.strokeStyle=da(t,v<.6?.45*v/.6:.45+(v-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Er();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,da(t,1)),h.addColorStop(.45,da(t,.55)),h.addColorStop(1,da(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function w1(e){const t=l.coudes[e];return t.a>0&&t.e>ak()}function mq(){return!w1("bleue")&&!w1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function P5(e,t,n){const o=l.coudes[t],r=ak();if(!w1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=ZI(),c=ed(Ze),u=(c.droit+c.arc+c.cote*He.fonduDepuis)/c.total,f=(A,w,L)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/L)),C=[];for(let P=0;P<=E;P++){const S=va(t,A+(w-A)*P/E);C.push({x:S.x,y:n+S.y})}return C},d=A=>{e.beginPath(),A.forEach((w,L)=>L===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Er(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=He.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=da(t,s),e.lineWidth=He.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const v=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<v.length;A++){const w=u+(i-u)*(A+.5)/(v.length-1),L=1-eq(w),E=[v[A],v[A+1]];e.strokeStyle=g(o.a*L),e.lineWidth=He.coudeGomme,d(E),e.stroke(),e.strokeStyle=da(t,s*L),e.lineWidth=He.coudeTrait,d(E),e.stroke()}}function T5(e,t){if(!e)return;const n=w1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Ze.bord+Ze.r-ck).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function D5(){const e=pq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");T5(s,"bleue"),T5(i,"rouge");const a=mq()||fa();if(!(a&&!M1)&&(t.clearRect(0,0,n,o),M1=!a,!a)){P5(t,"bleue",r),P5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*He.grainAlpha*(c.pale??1);t.fillStyle=da(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&S5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&S5(t,"rouge",l.nueeRougeC,r),zr&&XI(t,zr.ox,zr.oy),Ux(t)}}function gq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function zg(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,v]=e[b],[A,w]=e[b+1],[L,E]=td(M,v,A,w,s,i),C=Math.hypot(L-s,E-i);C<c&&(c=C,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,v]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(v-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const v=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const L=e[A],E=v[v.length-1];if((L[0]!==E[0]||L[1]!==E[1])&&v.push(L),A===g)break;A=(A+M+n)%n}return v};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function om(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function Vg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function ef(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function td(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function b2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let v=b;v<=M;v++)for(let A=g;A<=y;A++)c[v*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const yq=[];function lk(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:yq}function x0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function bq(e,t,n){const o=e/2,r=t/2;let s=t*zt.hauteur/2,i=s*zt.rapport;i>e*zt.largeur/2&&(i=e*zt.largeur/2,s=i/zt.rapport);const a=[];for(let p=2;p<=zt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+zt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function xq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function vq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const v=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M,r)}else if(b<=0){const v=p/(p-b);u.push([h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M)}h=y,p=b}return[u,f]}function B5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const R5=(e,t)=>(e+1048576)*2097152+(t+1048576);function Mq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function wq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*zt.desordre)*t,i+(y+.5+(n()-.5)*zt.desordre)*t])}const d=zt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,v=-1/0;for(const[C,P]of f)y=Math.min(y,Math.floor(C/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(C/d)),v=Math.max(v,Math.floor(P/d));const A=M-y+1,w=v-b+1,L=Array.from({length:A*w},()=>[]);f.forEach(([C,P],S)=>{L[(Math.floor(P/d)-b)*A+Math.floor(C/d)-y].push(S)});const E=[];return f.map((C,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const F=Math.floor(C[0]/d),B=Math.floor(C[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let R=-1;R<=1;R++){const U=F+I-y,O=B+R-b;if(U<0||O<0||U>=A||O>=w)continue;const J=L[O*A+U];for(const W of J){const Z=f[W];W!==P&&Math.abs(Z[0]-C[0])<=d&&Math.abs(Z[1]-C[1])<=d&&E.push(W)}}E.sort((I,R)=>I-R);let $=B5(S,C);for(const I of E){const R=f[I];if(S.length<3||Math.hypot(R[0]-C[0],R[1]-C[1])<1e-6)continue;const U=R[0]-C[0],O=R[1]-C[1];U*U+O*O>4*$*(1+1e-9)+1e-6||([S,T]=vq(S,T,C,R,I),$=B5(S,C))}return{x:C[0],y:C[1],poly:S,nb:T}})};let p=h();for(let y=0;y<zt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?Mq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),v=Math.round(b*100);for(let w=-1;w<=1;w++)for(let L=-1;L<=1;L++){const E=m.get(R5(M+w,v+L));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(R5(M,v),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((v,A)=>{const w=g(v);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function Aq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function uk(e,t){return Math.max(zt.passage*e,2*t+1+2*zt.ploieMin)}const fk=e=>e/2-1,jd=3;function F5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function Cq(e,t,n,o,r,s,i,a=zt.voronoi){const c=bq(e,t,r),u=o==="voronoi"?wq(c,n*a,r):xq(c,e,t,n),f=u.map(G=>G.poly.length>=3&&c.dedans(G.x,G.y)),d=uk(o==="voronoi"?n*a:n,s),h=(G,N)=>{const X=u[G],Q=X.nb[N];return Q>=0&&!!f[Q]&&Aq(X,N)>=d},p=(G,N)=>{const X=u[G].nb[N];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((G,N)=>{if(!f[N]||m[N]>=0)return;const X=g.length;let Q=0;m[N]=X;for(const Y=[N];Y.length;Q++){const se=Y.pop();u[se].nb.forEach((ye,we)=>{h(se,we)&&m[ye]<0&&(m[ye]=X,Y.push(ye))})}g.push(Q)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,v=-1,A=1/0,w=[[0,0],[0,0]],L=0;if(u.forEach((G,N)=>{if(!f[N]||m[N]!==y)return;const X=G.poly.length,Q=Y=>{const[se,ye]=G.poly[Y],[we,Ht]=G.poly[(Y+1)%X];return p(N,Y)&&ye-Ht>=Math.abs(we-se)&&ye>Ht};for(let Y=0;Y<X;Y++){if(!Q(Y)||Q((Y-1+X)%X))continue;let se=Y;for(;Q((se+1)%X)&&(se+1)%X!==Y;)se=(se+1)%X;const ye=G.poly[Y],we=G.poly[(se+1)%X],Ht=ye[1]-we[1],Se=fk(n);if(Se<i+2||Ht<2*Se+2||Math.abs(we[0]-ye[0])>.6*Ht)continue;const xn=Math.min(Math.max(G.y,we[1]+Se+1),ye[1]-Se-1),Bs=(ye[0]+we[0])/2+Math.abs(xn-t/2)*3;if(Bs>=A)continue;const Yt=Gi=>[ye[0]+(we[0]-ye[0])*(ye[1]-Gi)/Ht,Gi],vn=Yt(xn-Se),ke=Yt(xn+Se),Rs=Math.max(vn[0],ke[0])+Se+1;T(G.poly,Rs,vn[1],ke[1])&&S(N,Y,se,Math.min(vn[0],ke[0])-.5,xn-Se-jd,xn+Se+jd)&&(A=Bs,b=N,M=Y,v=se,w=[vn,ke],L=Rs)}}),b<0)return null;{const G=u[b],N=G.poly.length;if(v!==M){const X=[];for(let se=0;se<N;se++)(M<=v?se>M&&se<=v:se>M||se<=v)||X.push(se);const Q=X.map(se=>G.poly[se]),Y=X.map(se=>se===M?-1:G.nb[se]);M=X.indexOf(M),G.poly=Q,G.nb=Y}}const E=new Uint8Array(u.length);E[b]=1;for(const G=[b];G.length;){const N=G.pop();u[N].nb.forEach((Q,Y)=>{h(N,Y)&&!E[Q]&&(E[Q]=1,G.push(Q))})}u.forEach((G,N)=>{E[N]||(f[N]=!1)});const C=new Int32Array(u.length).fill(-1),P=[];u.forEach((G,N)=>{f[N]&&(C[N]=P.length,P.push({x:G.x,y:G.y,poly:G.poly,nb:[]}))});function S(G,N,X,Q,Y,se){for(let ye=0;ye<u.length;ye++){if(!f[ye]||m[ye]!==y)continue;const we=u[ye],Ht=we.poly.length;for(let Se=0;Se<Ht;Se++)if(!h(ye,Se)&&!(ye===G&&(N<=X?Se>=N&&Se<=X:Se>=N||Se<=X))&&F5(we.poly[Se],we.poly[(Se+1)%Ht],Q,Y,se))return!1}return!0}function T(G,N,X,Q){return[X+s,(X+Q)/2,Q-s].every(Y=>ef(G,N,Y)&&Lq(G,N,Y)>=s)}const F=[];u.forEach((G,N)=>{if(!f[N])return;const X=C[N];P[X].nb=G.nb.map((Q,Y)=>h(N,Y)?C[Q]:(Q>=0&&f[Q]&&Q>N&&F.push({base:[G.poly[Y],G.poly[(Y+1)%G.poly.length]],cases:[X,C[Q]]}),-1))});const B=[],$=u[b],I=$.poly[M],R=$.poly[(M+1)%$.poly.length];u.forEach((G,N)=>{f[N]&&G.poly.forEach((X,Q)=>{!p(N,Q)||N===b&&Q===M||B.push({a:X,b:G.poly[(Q+1)%G.poly.length],i:C[N],pris:!1})})});const U=(G,N)=>Math.abs(G[0]-N[0])<.01&&Math.abs(G[1]-N[1])<.01,O=[I,R];let J=R,W=[R[0]-I[0],R[1]-I[1]];for(let G=0;G<=B.length&&!U(J,I);G++){let N=null,X=1/0;for(const Q of B){if(Q.pris||!U(Q.a,J))continue;const Y=[Q.b[0]-Q.a[0],Q.b[1]-Q.a[1]],se=Math.atan2(W[0]*Y[1]-W[1]*Y[0],W[0]*Y[0]+W[1]*Y[1]);se<X&&(X=se,N=Q)}if(!N)return null;N.pris=!0,O.push(N.b),J=N.b,W=[N.b[0]-N.a[0],N.b[1]-N.a[1]]}if(!U(J,I))return null;O[O.length-1]=I;for(const G of B)G.pris||F.push({base:[G.a,G.b],cases:[G.i,G.i]});const{haut:Z,bas:te}=zg(O,w),le=[Z,te].map(G=>{const[N,X,Q]=G,Y=Math.hypot(X[0]-N[0],X[1]-N[1])<zt.recolle,[se,ye]=Y?[X,Q]:[N,X];return ye&&ye[0]-se[0]<-.5*Math.abs(ye[1]-se[1])?null:se});if(!le[0]||!le[1]||(w=[le[0],le[1]],!T($.poly,L,w[0][1],w[1][1])))return null;{const G=Math.min(w[0][0],w[1][0])-.5,N=w[0][1]-jd,X=w[1][1]+jd;for(let Q=1;Q<O.length;Q++)if(F5(O[Q-1],O[Q],G,N,X))return null}return{cases:P,cote:n,entree:C[b],contour:Eq(O,r),bouche:w,xEntree:L,fixes:F,grille:null,creusage:{suite:zt.suite,porte:zt.porte}}}function kq(e,t,n,o,r,s){const i=n,a=fk(n);if(a<r+2)return null;const c=uk(n,o),u=Math.min(t*Vi.hauteur/2,e*Vi.largeur/2),f=Math.max(2,Math.floor(u/i-Vi.coeur)),d=R=>(Vi.coeur+R-1)*i,h=[1,Vi.premier];for(let R=2;R<=f;R++){const U=h[R-1],O=2*Math.PI*(d(R)+i/2)/U,J=2*d(R)*Math.sin(Math.PI/(2*U));h.push(O>Vi.dedouble*i&&J>=c?U*2:U)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,U)=>{const O=h[R];return p[R]+(U%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,v=2*Math.PI/m,A=Math.PI-v/2,w=R=>A+(R%m+m)%m*v,L=(R,U)=>{const O=w(U);return[b+R*Math.cos(O),M+R*Math.sin(O)]},E=(R,U)=>[b+R*Math.cos(U),M+R*Math.sin(U)],C=(R,U,O)=>{const J=Math.max(2,Math.ceil((O-U)*v*R/4)),W=w(U),Z=[L(R,U)];for(let te=1;te<J;te++)Z.push(E(R,W+(O-U)*v*te/J));return Z.push(L(R,O)),Z},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),F=E(P,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((v/2-S)*P/4)),U=w(0),O=w(1),J=[L(P,0)];for(let W=1;W<R;W++)J.push(E(P,U+(Math.PI-S-U)*W/R));J.push(T,F);for(let W=1;W<R;W++)J.push(E(P,Math.PI+S+(O-Math.PI-S)*W/R));return J.push(L(P,1)),J},$=[];{const R=d(1),U=y(1),O=Array.from({length:Vi.premier},(J,W)=>C(R,W*U,(W+1)*U));$.push({x:b,y:M,poly:O.map(J=>J[0]),nb:O.map((J,W)=>g(1,W)),arcs:O,fin:O.flatMap(J=>J.slice(0,-1))})}for(let R=1;R<=f;R++){const U=h[R],O=y(R),J=d(R),W=d(R+1);for(let Z=0;Z<U;Z++){const te=Z*O,le=te+O,G=[],N=[],X=[];if(R===f){const we=R===f&&Z===0?B():C(W,te,le);G.push(we[0]),N.push(-1),X.push(we)}else{const we=h[R+1]/U,Ht=y(R+1);for(let Se=0;Se<we;Se++){const xn=C(W,te+Se*Ht,te+(Se+1)*Ht);G.push(xn[0]),N.push(g(R+1,Z*we+Se)),X.push(xn)}}G.push(L(W,le)),N.push(g(R,Z+1)),X.push(null),G.push(L(J,le)),N.push(R===1?0:g(R-1,Math.floor(Z*h[R-1]/U))),X.push(C(J,te,le).reverse()),G.push(L(J,te)),N.push(g(R,Z-1)),X.push(null);const Q=[];G.forEach((we,Ht)=>{const Se=X[Ht];Se?Q.push(...Se.slice(0,-1)):Q.push(we)});const Y=w(te)+O*v/2,[se,ye]=E((J+W)/2,Y);$.push({x:se,y:ye,poly:G,nb:N,arcs:X,fin:Q})}}const I=[];for(let R=0;R<m;R++){const U=$[g(f,R)].arcs?.[0];I.push({base:U,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[F,T],xEntree:Math.max(F[0],T[0])+a+1,fixes:[],grille:null}}function Lq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function Eq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function Sq(){const e=dq();if(e)return e;const t=l.width,n=l.height,o=He.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-je,xD:t+je}}let A1=0;const Jg=(e,t,n)=>e+(t-e)*n,Pq=(e,t,n)=>{const o=V((n-e)/(t-e),0,1);return o*o*(3-2*o)},yt=(e,t)=>e+Math.random()*(t-e),me=(e,t)=>e.pts[t],Sl=e=>e.cote==="bleue"?-1:1;function Tq(e){const t=V(e,0,1);return V(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Dq(e){let t=Pl(e);const n=Jx(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Wx(t,n),o++;return Math.max(1,o)}function Gx(e){if(e.cote==="bleue")return e.bord0+l.dlXG+je;const t=l.dlLab,n=l.width+je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function qa(e,t,n){if(t<e.arc){const o=-Math.PI/2+Sl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function _c(e,t,n){const o=me(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function Bq(e,t){return Pq(e.necrose,e.cede,t)}function dk(e,t,n){return t>=Le.jonction||n>=e.cede?0:Bq(e,n)*(1-t/Le.jonction*.6)}function Rq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=Le.points,c=l.dlFilD,u=Math.round((o<0?Le.cedeBleue:Le.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-Le.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=qa(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=V(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(yt(Le.boutMin,Le.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(me(f,g-1).coupe=0),p=g-1}}return f}function Fq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Dq(e),l.dlRetrait={bleue:!1,rouge:!1},A1=l.dlS,ne())return;const t=Sq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Rq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function $q(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function rm(e){l.dlGrains.length<Le.grains&&l.dlGrains.push(e)}function $5(e,t,n){rm({k:"fibre",cote:e.cote,x:t-Sl(e),y:n,vx:-Sl(e)*yt(15,65)/60,vy:yt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function hk(e,t,n,o,r){const s=Math.round(yt(30,42));rm({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:yt(.6,1.3)})}function Wg(e,t,n,o){rm({k:"cendre",cote:e.cote,x:t,y:n,vx:yt(o?-30:-18,o?30:18)/60,vy:(yt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:yt(.45,1)})}function Iq(e,t,n,o){const r=Math.round(yt(Le.poussiereTientMin,Le.poussiereTientMax)),s=r+36;rm({k:"cendre",cote:e.cote,x:t,y:n,vx:yt(-6,6)/60,vy:(yt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:yt(.5,1.1),tient:r,suit:o})}function Hg(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)pk(e,r,s,t);e.cote==="rouge"&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,t));const n=1/(60*Le.sous),o=me(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=me(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?Sl(e):-Sl(e);s.px=s.x-a*Le.fouet*i*n}}function pk(e,t,n,o){if(me(e,t).chute===1/0){for(let r=t;r<=n;r++)me(e,r).chute=o;for(let r=t;r<n;r++)me(e,r).mort=o+yt(Le.boutVieMin,Le.boutVieMax);t-1===e.iM&&(me(e,e.iM).coupe=Math.min(me(e,e.iM).coupe,o))}}function qq(e,t,n){const o=l.height,r=l.dlS,s=Gx(e),i=t.xPente-rd(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*V(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=V((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:Jg(nd(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:Jg(od(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,V(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,V(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=me(e,h).s&&pk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=me(e,e.iM).s,Hg(e,n))}function _q(e,t){for(let s=0;s<=e.fin;s++)me(e,s).chute=Math.min(me(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(yt(3,e.fin-3));me(e,i).coupe=Math.min(me(e,i).coupe,t+Math.round(yt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;me(e,s).mort=t+Jg(Le.defaitMin,Le.defaitMax,V(i,0,1))*yt(.85,1)}}function Oq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+je,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-rd(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[nd,od]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Uq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Nq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=A1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+je;for(let f=3;c&&f<=e.fin;f++){const d=me(e,f);if(d.x<u&&ef(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Oq(t,c))for(let p=3;p<=e.fin;p++){const m=me(e,p),g=n[p];if(Uq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){me(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)me(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=me(e,f),h=me(e,f+1);f>=s&&(d.mort=o);const p=f-s<Le.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Iq(e,y+yt(-1.2,1.2),b+yt(-1.2,1.2),a):Wg(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=me(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=yt(10,50)/60;hk(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Qq(e,t,n){const o=e.pts.length-1,r=Sl(e),s=1/(60*Le.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<Le.sous;f++){for(let d=0;d<=o;d++){if(_c(e,d,t))continue;const h=me(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*Le.bombe:-r*Le.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,L]=h.ph;g+=Le.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=Le.tordY*Math.sin(9.1*u+L)}const b=p?Le.amortiChute:Le.amorti,M=(h.x-h.px)*b,v=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=v+(Le.g+y)*i}for(let d=0;d<Le.iterations;d++){if(a){const h=me(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=me(e,h);if(p.coupe<=t)continue;const m=me(e,h+1),g=c*(1+.9*dk(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,v=(M-g)/M*Le.raideur;h===0&&a?(m.x-=y*v,m.y-=b*v):(p.x+=y*v/2,p.y+=b*v/2,m.x-=y*v/2,m.y-=b*v/2)}for(let h=1;h<=o;h++){const p=me(e,h);_c(e,h,t)?[p.x,p.y]=qa(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(_c(e,f,t)||me(e,f-1).coupe<=t||me(e,f).coupe<=t)continue;const d=me(e,f-1),h=me(e,f),p=me(e,f+1),m=((d.x+p.x)/2-h.x)*Le.lisse,g=((d.y+p.y)/2-h.y)*Le.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=me(e,f);_c(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=me(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function jq(e,t,n){const o=Gx(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*Tq(t/Math.max(1,Le.decolle*l.dlFilD)),e.sHaut>=e.long&&Hg(e,t)):n?qq(e,n,t):Hg(e,t),e.lache<0)){const[s,i]=qa(e,e.sHaut,o);if(e.sHaut>0&&$5(e,s,i),e.sBas<e.long){const[a,c]=qa(e,e.sBas,o);$5(e,a,c)}}t>=e.cede&&me(e,0).chute===1/0&&_q(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Qq(e,t,o),e.cote==="rouge"&&n&&Nq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=me(e,Math.floor(Math.random()*Le.jonction));hk(e,s.x,s.y,yt(-18,18)/60,yt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=me(e,s);if(t<i.chute||i.coupe<=t)continue;const a=me(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Wg(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Wg(e,c,u,!0)}}function Gq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=me(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function zq(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)jq(r,e,t);l.dlFils=l.dlFils.filter(r=>!Gq(r,e));const n=l.dlS-A1;A1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const sm=6,mk=Math.PI/6,I5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function xh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function q5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function _5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function gk(e,t,n,o,r){const s=q5(e,t,n),i=q5(e,t,o),a=_5(e,t,n),c=_5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let v=0;v<=b;v++){const A=v/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function zx(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const Vq=Math.PI/9;function C1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=zx(e[a-n],e[a],e[a+n]),s>Vq))break}return r}function O5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=zx(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=xh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(C1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(C1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...gk(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function U5(e,t,n=sm){const o=xh(e),r=xh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,C1(a,c,-1,u),C1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=xh(a),h=gk(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const N5=()=>!1;function Jq(e,t=sm,n=!1,o=mk,r=N5,s=N5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!I5(c,a))&&i.push(a)}if(n){for(;i.length>2&&I5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return O5([d,...h,d],t,o,r,s)}return i.length<3?i:O5(i,t,o,r,s)}const Wq=.12,Q5=.14;function j5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function yk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Hq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Yq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Hq(yk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-Q5,Math.min(Q5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*Wq}}}const je=.75,Ko=e=>{const t=V(e,0,1);return t*t*(3-2*t)};function _a(){return re.boule+.75}function Xq(e){return Math.max(0,(e-2*_a()-1)/2)}function Kq(e,t,n){let o=Math.max(5,Math.floor(t*re.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*re.largeur,r*re.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-re.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+je,xPente:Math.min(u-n,Math.max(n,e*re.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function G5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=x0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-re.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*re.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const Zq=["rectangle","grille","voronoi","rond"];function e_(e,t=Fe){const n=Zq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*t_(e,t,n,o,r){if(o==="rond"){const i=kq(e,t,n,_a(),Te,r);if(i)return{plan:G5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=Cq(e,t,n,o,r,_a(),Te);if(a)return{plan:G5(e,t,a),forme:a};yield}const s=Kq(e,t,n);return{plan:s,forme:gq(s)}}let bk=null;function jie(e){bk=e}function nd(e,t,n){return n>=e.xBouche?null:xk(e,n,t/2-e.demi,e.milieu-e.g)}function od(e,t,n){return n>=e.xBouche?null:xk(e,n,t/2+e.demi,e.milieu+e.g)}function rd(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function xk(e,t,n,o){const r=rd(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const sl=e=>1<<e;function Vx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function z5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of Vx(e,s))e.ouvert[s]&sl(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Oa(e,t){const n=e.cases[t];return[n.x,n.y]}function n_(e,t){return Vx(e,t).filter(([,n])=>e.ouvert[t]&sl(n)).length}function o_(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const C=t()<o?f.length-1:Math.floor(t()*f.length),P=f[C],S=Vx(e,P).filter(([B])=>!u[B]);if(!S.length){f.splice(C,1);continue}const[T,F]=S[Math.floor(t()*S.length)];c[P]=c[P]|sl(F),c[T]=c[T]|sl(s[T].nb.indexOf(P)),u[T]=1,f.push(T)}const d=z5({cases:s,ouvert:c},i),h=Array.from({length:a},(C,P)=>P).filter(C=>C!==i&&n_({cases:s,ouvert:c},C)===1).sort((C,P)=>d[P]-d[C]),p=h[Math.floor(h.length*r)]??a-1,m=z5({cases:s,ouvert:c},p),g=Vg(e.contour.map(C=>C.base),e.contour.map(C=>C.rebours)),[y,b,M,v]=x0(g),A={x0:y,y0:b,x1:M,y1:v},w=zg(g,e.bouche);let L=e.cote;s.forEach((C,P)=>{C.poly.forEach((S,T)=>{if(!(c[P]&sl(T)))return;const F=C.poly[(T+1)%C.poly.length];L=Math.min(L,Math.hypot(F[0]-S[0],F[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:Xq(L),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:b2(s.map(C=>x0(C.fin??C.poly)),A,e.cote,0),seauxMurs:b2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=a_(E,e.fixes,t),E.joints=r_(E.murs,g),e.grille||(E.contour=i_(e.contour,E.joints),E.enroule=zg(Vg(E.contour.map(C=>C.base),E.contour.map(C=>C.rebours)),e.bouche)),E.seauxMurs=b2(E.murs.map(C=>x0(C.base)),A,e.cote,2*_a()+E.ploie),E}function r_(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=td(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function s_(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function vk(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function i_(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function a_(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Oa(e,e.entree),[d,h]=Oa(e,e.sortie),p=[],m=(g,y,b)=>{const[M,v]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-u,v-f)<=Math.hypot(A-u,w-f)?b:[...b].reverse(),[C,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(C-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&sl(M))return;const v=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[v,A];m(y,b,v[0]<A[0]||v[0]===A[0]&&v[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Ua(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),v=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*v+.2*T)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=A(S);w.push([i+f*S+p*T,a+d*S+m*T])}return w}const L=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[F,B]=e[P];L.push(L[P-1]+Math.hypot(F-S,B-T))}const E=L[L.length-1];let C=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;C<e.length-1&&L[C]<T;)C++;const[F,B]=e[C-1],[$,I]=e[C],R=Math.hypot($-F,I-B)||1,U=P===s?1:(T-L[C-1])/R,O=A(S);w.push([F+($-F)*U-(I-B)/R*O,B+(I-B)*U+($-F)/R*O])}return w}function sd(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(V((e-re.mouDebut)/(1-re.mouDebut),0,1),1.2)}function Mk(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=V(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function V5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=Mk(e,t,s,i,a,c);u&&o(u)}}function wk(e){return Math.ceil(om(e)/4)}function c_(e,t,n,o,r){const s=_a(),i=e.ploie,a=lk(e.seauxMurs,t.x,t.y);for(const c of e.contour)V5(t,s,Ua(c.base,c.graine,n,o,i,wk(c.base)),r);for(const c of a){const u=e.murs[c];V5(t,s,Ua(u.base,u.graine,n,o,i),r)}l_(e,t,s)}function l_(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=td(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=ef(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function u_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*re.elan)*(1-re.frottement),i.vy=(i.vy+o*re.elan)*(1-re.frottement);const a=Math.hypot(i.vx,i.vy);a>re.vMax&&(i.vx*=re.vMax/a,i.vy*=re.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,c_(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+re.rebond)*d*u,i.vy-=(1+re.rebond)*d*f)});return i}function Ma(e){return e.cote*.42}function f_(e,t,n){const[o,r]=Oa(e,e.sortie);return Math.hypot(t-o,n-r)<Ma(e)}function k1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Ua(u.base,u.graine,t,n,o,wk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(vk(e,g[0],g[1])||zx(p[p.length-2],g,m[1])<=mk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=U5(s[f],s[u]);continue}const[y,b]=U5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function Ak(e,t,n){return Vg(k1(e,t,n),e.contour.map(o=>o.rebours))}function Ck(e,t,n){const o=re.sortie,r=Ma(e);if(n<o.effaceFin){const[a,c]=Oa(e,e.sortie),u=V((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=V((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Ko((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=V((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=V((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=V((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function im(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return d_(h)}function d_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function h_(e,t,n){return t+n>=e.xGoulot}function p_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Ko(Math.min(1,e/re.paniqueMonte))}return 0}function m_(e){return e.xEntree-_a()+.5}function kk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=nd(e,t,f+m),y=od(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=V(s,d+i,Math.max(d+i,h-i));return[u,p]}function Jx(e,t){const n=e/(re.arriveeMax-re.freinage/2);return Math.max(.5,t,n)}function Wx(e,t){const n=Math.max(.5,t),o=n*re.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function id(e){const t=1-l.dlS/Pl(e);return V((t-.45)/.5,0,1)}function Lk(e,t){return Ko((e-.1-.6*t)/.3)}function g_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,fn=null,ec(),Zp()}let fn=null;function y_(){const e=l.width,t=l.height;if(fn&&(fn.W!==e||fn.H!==t)&&(fn=null),!fn){const n=Kh("formeDedale"),o=bk??e_(l.dlForme,n),r=Kh("dedale");fn={W:e,H:t,forme:o,rng:r,essais:t_(e,t,Ek(re.cases),o,r),trace:null}}if(!fn.trace){const n=fn.essais.next();return n.done&&(fn.trace=n.value),!1}return!0}function Ek(e){return e[Math.min(l.dlCompte,e.length-1)]}function b_(){const e=y_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<re.blanc||!e||!fn?.trace)return;const{plan:o,forme:r}=fn.trace;l.dlForme=fn.forme,l.dlPlan=o,l.dlLab=o_(r,fn.rng),fn=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=Pl(o),l.dlXG=-je,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(Ek(re.chrono)*60),l.dlChrono=l.dlChronoMax,Fq(o)}function Pl(e){return l.width+je-e.xPente+rd(e)+10}function ad(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,$q(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,zf(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=Z6,l.invulnTimer=90)}function x_(e){(l.dlBoule>0||v_(l.dlS,Jx(Pl(e),l.currentSpeed))<=re.mue+re.roulade||h_(e,l.birdX-l.dlS,Te))&&Sk()}function v_(e,t){let n=0;for(;e>0&&n<1e4;)e=Wx(e,t),n++;return n}function Sk(){const e=l.dlBoule+1/re.mue;l.dlBoule=e>1-1e-9?1:e}function M_(){return Te+(_a()-Te)*l.dlBoule}function w_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:nd(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:od(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function A_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*re.elan)*(1-re.frottement),c.vy=(c.vy+i*re.elan)*(1-re.frottement);const u=Math.hypot(c.vx,c.vy);u>re.vMax&&(c.vx*=re.vMax/u,c.vy*=re.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+re.rebond)*p*d,c.vy-=(1+re.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,v,A]of w_(e,t,n,o,c.x,a)){const w=Mk(c,a,b,M,v,A);w&&f(w)}const[h,p]=kk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function C_(e,t,n,o){const r=l.birdX,s=l.birdY;x_(e);const i=M_();if(l.dlBoule>0){const a=o>1?1/o:1,c=A_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=im(l.dlRot,c.x-r,c.y-s,re.boule);return}if(o>.001){const a=di*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=kk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function k_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!vx(l)&&(l.dlTimer--,l.dlTimer<=0&&g_());return}if(l.dlPeurT++,l.dlPhase==="calme"){b_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){ad(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Wx(l.dlS,Jx(Pl(o),l.currentSpeed));const i=1-l.dlS/Pl(o);l.dlXG=-je+(m_(o)+je)*i,C_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/re.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){Sk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=u_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,sd(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=im(l.dlRot,u.x-a,u.y-c,re.boule),f_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*re.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Oa(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Ko((s/re.porte-.05)/.4),s>=re.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,P_(r));return}if(l.dlPhase==="teleporte"){T_(r,s);return}L_(s)}function L_(e){const t=lr;if(e===t.detache&&(eC()||(l.lives--,l.lives>0&&l.coups++),PF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Hx(e),e>=t.finPartie&&(l.lives=0,Pi(),ad(!1),tc.onDeath());return}e>=t.detache&&!ne()&&l.porteur?E_(e):S_(e)}function E_(e){const t=lr,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)sC(n,o,r);if(e<t.accroche){Hx(e);return}const[s,i]=kF(n,o,r);e>t.accroche&&(l.dlRot=im(l.dlRot,s-l.birdX,i-l.birdY,re.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+re.boule*3?0:1,e>=ti.mue&&(l.dlBoule=Math.max(0,1-(e-ti.mue)/t.formation)),e>=ti.mueFin&&(l.lookX=0,l.lookY=-1),e>=ti.vol&&ad(!0)}function S_(e){const t=lr.repli;if(e<t.remonte){Hx(e);return}l.dlEchelle=1,zp(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&ad(!0)}function Hx(e){e<=re.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+re.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function P_(e){const t=sd(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...k1(e,t,n).map((r,s)=>j5(r,e.contour[s].chute)),...e.murs.map(r=>j5(Ua(r.base,r.graine,t,n,o,10),r.graine))]}function T_(e,t){const n=re.sortie,o=Ck(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+je+.5}:null;for(const a of l.dlDebris)Yq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=Ma(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=V((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=im(l.dlRot,c-l.birdX,0,re.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-V(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&ad(!0)}const am=-1,Pk=-2,J5=new WeakMap;function Ti(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function D_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Gd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function B_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=td(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function R_(e,t){const n=t[0],o=t[t.length-1],r=D_(t);for(const a of lk(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Gd(u,n)&&Gd(f,o)||Gd(u,o)&&Gd(f,n))return a}let s=Pk,i=.05;return e.contour.forEach((a,c)=>{const u=B_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function F_(e,t){const n=om(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function Tk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ti(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function Dk(e,t,n,o){const r=Tk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function Bk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function Rk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function W5(e,t,n){const o=Ti(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const $_=.7;function H5(e,t,n){const o=Ti(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>$_*Math.abs(i-r)}function cd(e){const t=J5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(om(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?am:R_(e,Ti(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],v)=>{const[A,w]=p[(v+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=x0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=Dk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:F_(Ti(u,h[1].k),1.5),yc:h[1].y})}),J5.set(e,a),a}function ld(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-re.effondre):0}function Y5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return id(e)>0;case"jeu":case"porte":return!0;case"effondre":return ld()===0;default:return!1}}function cm(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Ko(id(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Ko(ld()/(gn.retombee*60));default:return 0}}function I_(){const e=l.dlLab,t=cm();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=cd(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||ef(u,f-n,d)||ef(u,f-n,d-h))}}const zd=0,Yg=1,zu=2,il=3,rr=gn.gouttes*2,q_=169,X5=1.2,__=.035;function Fk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const $k=(()=>{const e=Fk(53);return Array.from({length:rr},()=>({l:4+e()*5,v:e()}))})();function O_(){return{lab:null,alea:Fk(4321),x:new Float32Array(rr),y:new Float32Array(rr),al:new Float32Array(rr),mode:new Uint8Array(rr).fill(il),dir:new Int8Array(rr),cible:new Float32Array(rr),ici:new Int16Array(rr),bord:new Int16Array(rr)}}function Ik(e){return Math.min(rr,Math.round(gn.gouttes*e.cases.length/q_))}function qk(e,t,n,o){return Ua(e.base,e.graine,t,n,o,e.n)}function _k(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=qk(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],v=h[b+1][1];return M+(v-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,v]=h[g];if(y<=t==M<=t)continue;const A=b+(v-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:Bk(h,t)}function Ok(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(W5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==am)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return W5(f,p,d)?{i:u,k:p,passe:!0}:null}function U_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(H5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const v=Ok(e,t,y.i,y.k,g);if(!v)return null;const A=e.cases[v.i];if(H5(A,v.k,g))return null;v.passe&&b++;const w=t.bords[v.i]?.[v.k];if(w===am)return{d:b,ligne:Ti(A,v.k)};if(w===Pk)return null;y=v}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=N_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const K5=1.5;function N_(e,t){const[n,o]=Rk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-K5){a=d;continue}a=f===h?u:u+(d-u)*(i-K5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function Z5(e){e.lab=null,e.mode.fill(il),e.al.fill(0)}function Q_(e){const t=l.dlLab;if(!t){e.lab&&Z5(e);return}e.lab!==t&&(Z5(e),e.lab=t);const n=cm(),o=ld()>0,r=cd(t),{cases:s}=t,i=Ik(t),a=sd(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>_k(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+$k[p].v*.8)*gn.chute;if(m===il){if(n<=0||o||e.alea()>__)continue;const M=Math.floor(e.alea()*s.length),v=r.gauche[M],A=r.droite[M]-v,w=Math.min(3,A/4),L=v+w+e.alea()*(A-2*w),E=Tk(s[M],L)[0];if(!E)continue;const C=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=L,e.y[p]=(C>=0?h(C,L,E.y):E.y)+2,e.mode[p]=zd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?il:zd;continue}if(m===zd){const M=e.x[p];let v=e.y[p]+y;const A=Dk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=zu;else{const w=r.bords[b]?.[A.k];if(w>=0){const L=h(w,M,A.y)-X5;if(v>=L){v=L;const E=U_(t,r,b,A.k,e.alea);E?(e.mode[p]=Yg,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=zu}}else v>=A.y&&(w===am?e.ici[p]=s[b].nb[A.k]:e.mode[p]=zu)}e.y[p]=v,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Yg){const M=e.dir[p],v=e.x[p]+M*gn.glisse;let A=b,w=e.bord[p],L=!1;for(let E=0;E<32;E++){const[C,P]=Rk(Ti(s[A],w));if(M<0?v>=C:v<P)break;const S=Ok(t,r,A,w,M);if(!S){L=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=v,L)e.mode[p]=zu;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,v,Bk(Ti(s[A],w),v))-X5);const C=e.cible[p];(M>0?v>=C:v<=C)&&(e.mode[p]=zd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=il)}}}function j_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?id(e):1,s:t?l.dlS:0,tau:ld(),mol:sd(),q:l.dlJeuT,reduit:ne()}}const e4=14;function G_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*om(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function z_(e,t){const n=cd(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:Lk(t.f,a.rang);d>.001&&i.push(G_(a.base,d));continue}const c=qk(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=e4*(1-Math.exp(-u/e4));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Uk=5;function V_(e,t,n,o){const r=cd(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:_k(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+gn.respire*.35*Math.sin(n*.021+i*1.7),p=gn.brumeHaut*e.cote*h*(1-o/Uk),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function J_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[Ak(e,t.mol,t.q)]}const Mn=16,x2=8,v2=4;let qr=null;function W_(e,t){if(!qr){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;qr={c:n,x:o}}return(qr.c.width!==e||qr.c.height!==t)&&(qr.c.width=e,qr.c.height=t),qr.x}function Lu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function H_(e,t){const n=l.dlLab,o=l.dlPlan,r=cm();if(!n||!o||r<=.001)return;const s=cd(n),i=j_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?Ak(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:J_(n,i))Lu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?Ko(c/(gn.retombee*60)):0,M=u?1:1+(gn.resserre-1)*(1-r),v=gn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/gn.flou,L=Math.ceil((h+2*Mn)*w),E=Math.ceil((p+2*Mn)*w),C=W_(L,E);if(!C||!qr)return;C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over",C.globalAlpha=1,C.clearRect(0,0,L,E),C.setTransform(w,0,0,w,(Mn-f)*w,(Mn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(C.save(),Lu(C,[P]),C.clip()),C.strokeStyle="#000",C.fillStyle="#000",C.lineCap="butt",C.lineJoin="round";const{couches:S,debout:T}=z_(n,i);for(let B=0;B<x2;B++){const $=(B+1)*v/x2;C.globalAlpha=.04+.42*(1-B/x2),C.lineWidth=$,Lu(C,S,0,$/2),C.stroke()}for(let B=0;B<v2;B++){const $=(B+1)*v*.5/v2;C.globalAlpha=(.06+.5*(1-B/v2))*gn.debout,C.lineWidth=$,Lu(C,T,-$/2,0),C.stroke()}for(let B=0;B<Uk;B++)C.globalAlpha=gn.brume*.24*(a?r:1),Lu(C,V_(n,i,t.image,B)),C.fill();P&&C.restore();const F=C.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>F.addColorStop($/Math.max(1,t.teintes.length-1),B)),C.globalCompositeOperation="source-in",C.globalAlpha=1,C.fillStyle=F,C.fillRect(f-Mn,d-Mn,h+2*Mn,p+2*Mn),e.globalAlpha=A,e.drawImage(qr.c,0,0,(h+2*Mn)*w,(p+2*Mn)*w,m+f-Mn+i.s,g+d-Mn,h+2*Mn,p+2*Mn),e.globalAlpha=1}function Y_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=ld()>0?1:cm();if(a<=0)return;const c=Ik(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===il||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=$k[p].l;e.moveTo(g,y),t.mode[p]===Yg?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===zu?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(gn.encreGouttes*a*d/f),e.stroke())}}const M2=2026,X_=7e3,K_=2200,Vd=1500,t4=10,al=.4,Z_=2,eO=8e6;function tO(e,t,n){return n*al+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function nO(e,t,n){const o=e*2*t*(1+2*al),r=Math.min(Z_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(eO/o)):r}function*oO(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*al),i=nO(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=jo(M2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=Ie.fond,c.fillRect(0,0,r,s);const d=(b,M,v,A,w)=>{for(const L of[0,-s,s])if(!(L&&(M+L+v<=0||M+L-v>=s)))for(const E of[-r,0,r]){const C=c.createRadialGradient(b+E,M+L,0,b+E,M+L,v);C.addColorStop(0,`rgba(${A},${w})`),C.addColorStop(1,`rgba(${A},0)`),c.fillStyle=C,c.fillRect(b+E-v,M+L-v,2*v,2*v)}},h=b=>tO(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?Ie.nebuleuses[0]:Ie.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?Ie.lueurs[0]:Ie.lueurs[1],.07),b%t4===t4-1&&(yield)}for(let b=0;b<X_;b++){const M=u()*r,v=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?Ie.etoiles[0]:Ie.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,v,u()<.94?.8:1.5,u()<.94?.8:1.5),b%Vd===Vd-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,Ie.poussiere,.5)}yield;for(let b=0;b<K_;b++){c.fillStyle=`rgba(${Ie.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%Vd===Vd-1&&(yield)}const p=r*.3,m=n*al+n*.22,g=n*.07;rO(c,r,s,{x:p,y:m,r:g},jo(M2+1)),yield,sO(c,p,m,g,i,jo(M2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*al,densite:i}:null}function rO(e,t,n,o,r){const s=Ie.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?Ie.etoiles[0]:Ie.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function sO(e,t,n,o,r,s){const i=Ie.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=Ie.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=Ie.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,L]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,L*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-L)*o,(w-L)*o,2*L*o,2*L*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,L=Math.sqrt(s())*.9,E=Math.cos(w)*L*o,C=Math.sin(w)*L*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,C,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,C,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,C,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const v=10;M.fillStyle="#000",M.globalAlpha=1/v;for(let A=0;A<v;A++){const w=i.terminateur+i.flou*(A/(v-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const _r=Ie.filantes;function iO(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/_r.periode),r=Math.max(0,_r.periode-_r.duree),s=o*_r.periode+ve(8,o,0,0)*r,i=(e-s)/_r.duree;if(i<0||i>1)return null;const a=ve(8,o,1,0)<.5?-1:1,c=.25+ve(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=_r.course*t,h=a>0?t*(.08+ve(8,o,3,0)*.55):t*(.37+ve(8,o,3,0)*.55),p=n*(.06+ve(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=_r.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function aO(e,t,n,o,r,s){const i=iO(t,r,s);if(!i||i.eclat<=.01)return;const a=Ie.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=_r.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=_r.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Xg=375,cO=(e,t,n)=>e+(t-e)*n,lO=(e,t)=>(e%t+t)%t,L1=4;function Nk(){return{debut:Ge,fin:br()}}const uO=Array.from({length:L1},Nk);function Yx(e){return uO[e]??Nk()}function fO(e,t){const{debut:n,fin:o}=Yx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function dO(e,t){return t>=Yx(e).fin}function Qk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function hO(e,t,n,o,r){return r.vit[e]*(n.d0+Qk(o,t))/n.s0}function pO(e,t,n){const o=e.cretes[t],r=lO(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return cO(o[s],o[s+1],r-s)}function mO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Rr(e){const t=e.y+e.h*_.horizon,n=e.y+e.h*_.bas,o=_.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-_.boule),zb:o}}function Qr(e,t){const n=(t-e.za)/_.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function jk(e,t){const n=_.longueur,o=Math.floor((e+_.proche)/n-1)+1,r=Math.ceil((e+_.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,u=e+_.profondeur,f=S8({avance:e}),d=gg(c,f),h=r1(c,f),p=Math.max(o,Math.min(r,Math.floor(u/n))),m=M=>M*n+n/2-_.entree,g=M=>yo.courbe*(gg(c,m(M))-d),y=M=>yo.courbe*(r1(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(u-p*n),i[b(p)]=-y(p)*(u-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const u=c*n-e,f=Math.max(_.proche,u),d=Math.min(_.loin,u+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/_.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:u,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Xx(e,t){const n=S8(e),o=-(gg(e.table,n)/(Math.PI/2)*t.w*yo.glisse),r=r1(e.table,n)/(Math.PI/4)*t.h*yo.leve*yo.glisse,s=al*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function lm(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=ZB(e)+2.4*o*o,s=t.zb;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*_.boule/s}}function gO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ut=(e,t)=>`rgba(${e.join(",")},${t})`,n4=4,o4=.03,Eu=3,yO=.012,Vu=(e,t)=>(e%t+t)%t,hs=10.5,Kx=.4,Gk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Zx=Gk(H),ra=Gk(Ye),bO=Zx.map((e,t)=>Math.round(e+(ra[t]-e)*.42)),xO=Zx.map((e,t)=>Math.round(e+(ra[t]-e)*.21));function ev(e,t,n,o,r){const s=ne(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Zt.ecrase,1+Zt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(H);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,ut(bO,.85*Zt.volume)),u.addColorStop(.45,ut(xO,.5*Zt.volume)),u.addColorStop(1,ut(Zx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?yB(r.balle,r.w,q*Zt.flou*y):r.balle,M=Zt.couture.force*(y?.4:1)/(f>1?1.25:1);xB(b,o).forEach((v,A)=>{if(v.length){e.lineWidth=Zt.couture.large*o*[.55,.8,1][A],e.strokeStyle=ut(ra,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<v.length;w+=4)e.moveTo(v[w],v[w+1]),e.lineTo(v[w+2],v[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,ut(_.sombre,0)),u.addColorStop(1,ut(_.sombre,.85*Zt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,ut(_.lumiere,.55*Zt.verre)),u.addColorStop(1,ut(_.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,ut(ra,.35*Zt.reflet)),u.addColorStop(1,ut(ra,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,ut(ra,.9*Zt.reflet)),u.addColorStop(1,ut(ra,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=Kx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function vO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=dx(e.roulis),s=E8(e)%1*_.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Zt.cahots*t*Math.sin(Math.PI*i),c=Zt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function MO(e,t,n){return new DOMMatrix().translateSelf(t.x+Vu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function wO(){return _.voile*_.paroi.voile}function Kg(e,t,n,o){const r=m8(t.sortie,ne());if(r.opacite<=0)return;const s=t,i=Rr(n),{cx:a,cy:c,f:u}=i,f=_.cases,d=_.longueur,h=Math.PI*2/f,p=o?.rogne??n,m=_.paroi,g=m.lignes;e.save(),e.globalAlpha*=r.opacite,e.beginPath(),e.rect(p.x,p.y,p.w,p.h),e.clip();const y=(E,C,P,S=1)=>a+u*(S*Math.cos(E)+P)/C,b=(E,C,P,S=1)=>c-u*(S*Math.sin(E)+P)/C,M=[],v=jk(s.avance,s);for(const E of v){const{k:C,z0:P,z1:S,fondu:T}=E;if(o&&u/S>o.rayonMax)continue;const[F,B]=Qr(E,P),[$,I]=Qr(E,S),R=pi(s,C),U=pi(s,C-1),O=Q=>!!R&&R.trous[Vu(Q,f)]===1,J=Q=>!!U&&U.trous[Vu(Q,f)]===1,W=Q=>{const Y=Q*h+s.tour,se=Y+h;e.moveTo(y(Y,P,F),b(Y,P,B)),e.lineTo(y(se,P,F),b(se,P,B)),e.lineTo(y(se,S,$),b(se,S,I)),e.lineTo(y(Y,S,$),b(Y,S,I)),e.closePath()};e.beginPath();for(let Q=0;Q<f;Q++)O(Q)||W(Q);e.fillStyle=ut(_.verre,wO()*T),e.fill();const Z=Math.pow(Math.max(0,1-P/_.loin),g.fuite)*T;if(Z>.01){const Q=se=>{e.beginPath();for(let ye=0;ye<g.n;ye++){const we=s.tour+(ye+.5)*Math.PI*2/g.n+se;O(Math.floor(Vu(we-s.tour,Math.PI*2)/h))||(e.moveTo(y(we,P,F),b(we,P,B)),e.lineTo(y(we,S,$),b(we,S,I)))}},Y=Math.max(g.fine,Math.min(g.epaisse,g.largeur/P));Q(0),e.lineWidth=Y,e.strokeStyle=ut(_.clair,g.force*Z),e.stroke(),Q(g.filet.ecart),e.lineWidth=Math.max(g.fine*.7,Y*g.filet.largeur),e.strokeStyle=ut(_.clair,g.filet.force*Z),e.stroke()}const te=C*d-s.avance,le=(P+S)/2;if(R?.givre&&te>_.proche&&le<_.givre){const Q=Math.min(1,(_.givre-le)/2)*T,Y=1/te,se=1/(te+d),ye=(E.xb-E.xa)/d,we=(E.yb-E.ya)/d,Ht=E.xa-ye*E.za,Se=E.ya-we*E.za,xn=(ke,Rs)=>a+u*ye+u*(Math.cos(ke*h+s.tour)+Ht)*(Y+(se-Y)*Rs),Bs=(ke,Rs)=>c-u*we-u*(Math.sin(ke*h+s.tour)+Se)*(Y+(se-Y)*Rs),{pointes:Yt,cristaux:vn}=R.givre;e.beginPath();for(let ke=0;ke+5<Yt.length;ke+=6)e.moveTo(xn(Yt[ke],Yt[ke+1]),Bs(Yt[ke],Yt[ke+1])),e.lineTo(xn(Yt[ke+2],Yt[ke+3]),Bs(Yt[ke+2],Yt[ke+3])),e.lineTo(xn(Yt[ke+4],Yt[ke+5]),Bs(Yt[ke+4],Yt[ke+5])),e.closePath();e.fillStyle=ut(_.pointe,.18*Q),e.fill(),e.lineWidth=.8,e.strokeStyle=ut(_.pointeTrait,.6*Q),e.stroke(),e.beginPath();for(let ke=0;ke+3<vn.length;ke+=4)e.moveTo(xn(vn[ke],vn[ke+1]),Bs(vn[ke],vn[ke+1])),e.lineTo(xn(vn[ke+2],vn[ke+3]),Bs(vn[ke+2],vn[ke+3]));if(e.strokeStyle=ut(_.cristal,.85*Q),e.stroke(),le>.5){const[ke,Rs]=Qr(E,le);for(let Gi=0;Gi<f;Gi++)O(Gi)&&M.push([C,Gi,le,ke,Rs])}}const G=Vu(C,m.joint)===0,N=Q=>{e.beginPath();for(let Y=0;Y<f;Y++){const se=Y*h+s.tour;!Q&&O(Y)!==O(Y-1)&&(e.moveTo(y(se,P,F),b(se,P,B)),e.lineTo(y(se,S,$),b(se,S,I))),(Q?!(O(Y)&&J(Y)):O(Y)!==J(Y))&&(e.moveTo(y(se,P,F),b(se,P,B)),e.lineTo(y(se+h,P,F),b(se+h,P,B)))}},X=Math.max(.3,Math.min(2.4,1.4/P));for(const Q of G?[!1,!0]:[!1]){const Y=Q?m.jointForce:1;N(Q),e.lineWidth=(Q?X*.6:X)+1.4,e.strokeStyle=ut(_.clair,_.lisere*Y*T),e.stroke(),e.lineWidth=Q?X*.6:X,e.strokeStyle=ut(_.sombre,.95*Y*T),e.stroke()}}if(M.length&&!ne()){const E=s.age*q,C=Array.from({length:n4*Eu},()=>[]);let P=0,S=0;const T=(B,$,I,R)=>{const U=Math.max(_.proche,$);R.push(y(B,U,P,I),b(B,U,S,I))};for(const[B,$,I,R,U]of M){P=R,S=U;const O=($+.5)*h+s.tour,J=Math.pow(Math.max(0,1-I/_.loin),1.2)*.45*_.brume;for(let W=0;W<_.filets;W++){const Z=Nr(B,$,20,W),te=Nr(B,$,21,W),le=Nr(B,$,22,W),G=(E*.42+W/_.filets+le)%1,N=.42*Math.sin(Math.PI*G)*J*Math.min(1,I/3);if(N<yO)continue;const X=Math.max(.8,Math.min(3.5,5/I))*(.6+te),Q=[];for(const ye of[Math.max(0,G-.05),G])if(ye<.72){const we=gt(ye/.72);T(O+(Z-.5)*h*5*(1-we),I+(te*1.6-.3)*d*5*(1-we),.97,Q)}else{const we=(ye-.72)/.28;T(O+(le-.5)*h*.8*we,I+(le-.5)*d*we,1+we*.9,Q)}if(Math.hypot(Q[2]-Q[0],Q[3]-Q[1])<1)continue;const Y=Math.min(n4-1,Math.floor(N/o4)),se=Math.min(Eu-1,Math.floor(X/1.4));C[Y*Eu+se].push(...Q)}}e.lineCap="round",e.strokeStyle=ut(_.brumeTeinte,1);const F=e.globalAlpha;C.forEach((B,$)=>{if(B.length){e.globalAlpha=F*(Math.floor($/Eu)+.5)*o4,e.lineWidth=($%Eu+.5)*1.4,e.beginPath();for(let I=0;I+3<B.length;I+=4)e.moveTo(B[I],B[I+1]),e.lineTo(B[I+2],B[I+3]);e.stroke()}}),e.globalAlpha=F,e.lineCap="butt"}const A=lm(s,i),w=gO(s,ne()),L=e.globalAlpha;if(e.globalAlpha=L*w,w>0&&(o?.zephyr??!0)){const E=ne(),C=vO(s,A.r,E||s.chute>=0||!!s.arret),P=A.x+C.x,S=A.y+C.y,T=A.r,F=()=>ev(e,P,S,T,{balle:s.balle,w:s.sortie>=0?[0,0,0]:eR(s),contact:dx(s.roulis),lisere:s.eclair>0?lx:Ye});o?.balle?o.balle(e,P,S,T,F):F()}e.globalAlpha=L,e.restore()}const tf=Math.PI*2,zk=(e,t,n)=>Math.max(t,Math.min(n,e)),Zg=e=>{const t=zk(e,0,1);return t*t*(3-2*t)};function AO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Vk(e,t,n,o=!1){const r=Rr(n);return N$(o?Math.min(e,IC):e,t,{x:r.cx,y:r.cy})}function CO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Rr(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Br)*q;return{...a,couvre:!0,decal:r4(e,n,o),ciel:c}}case"retour":return{...a,decal:r4(e,n,o)};default:{const c=Xo(e.gcT),u=Vk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-Zg((u.r-.85*d)/(.25*d)))*UC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Yf(t,i),couvre:f>=1||u.r>0&&AO(u,t),fondu:f,anneau:Math.min(1,Ml.anneau*h*(1+r)),largeur:wt.point.contour*t.h/oe.ecranRef,fil:Ml.fil*(1-Zg(c.entree/.6))}}}}function r4(e,t,n){const o=e.gcTube,r=o?Xx(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Br)*q*_.derive)+r.x,y:r.y}}function Jk(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=Ml.pluie;return Zg((e.gcT*q-t)/(n-t))}case"retour":return pI(Math.max(0,e.gcRetour)*q);default:return 1}}function tv(e=l){return e.gcPhase!=="none"}const Su=3;function kO(e=l,t=null){const n=o=>Math.round(zk(o,0,1)*8)*Su;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*Su]:dO(L1-1,e.gcT)?[3*Su]:[];case"tube":case"choix":return[Su];case"retour":return[2*Su,n(JC(Math.max(0,e.gcRetour)*q))];default:return[]}}const Wk=[1024,512,256,128,64];let vr=null,Ju=null,E1="",Tl=[],vh="",Ec=null;function nv(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(MO(e,{x:0,y:0},r)))}function*LO(e,t,n){const o=[];let r=null;for(const s of Wk){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);nv(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,tf),a.fill(),r=i,o.unshift(i),yield}Hk(Tl),Tl=o}function Hk(e){for(const t of e)t.width=0}function EO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==E1&&(E1=r,vh="",Ec=null,Ju=oO(e,t.w,t.h,o)),Ju){const a=Ju.next();a.done&&(vr=a.value,Ju=null);return}if(!vr||!n.sphere)return;const s=Yf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==vh&&(vh=i,Ec=LO(vr,n.fond,s)),Ec&&Ec.next().done&&(Ec=null)}function SO(){vr=null,Ju=null,E1="",Hk(Tl),Tl=[],vh="",Ec=null}function PO(e,t,n,o,r=0){if(l.gcPhase==="none")return E1&&SO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=CO(l,s,i,ne(),r);return a&&EO(e,s,a),a}function ov(e,t,n,o,r,s,i,a){vr?(nv(vr,n,o,t.fond,t.decal),e.fillStyle=vr.motif):e.fillStyle=Ie.fond,e.fillRect(r,s,i,a)}function TO(e,t,n){e.fillStyle=Ie.fond,e.fillRect(0,0,t,n)}function DO(e,t,n,o){const r=t.sphere;ov(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&aO(e,t.ciel,0,0,n,o)}function BO(e,t,n,o){ov(e,t,t.fond,1,0,0,n,o)}function RO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Tl.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Wk[0]&&!Tl.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,tf),vr&&!c?(nv(vr,s,t.echelle,t.fond,t.decal),e.fillStyle=vr.motif):e.fillStyle=Ie.fond,e.fill()}if(t.anneau>.004&&FO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+Ml.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,tf),e.lineWidth=Ml.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,ov(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function FO(e,t,n,o){const[r,s,i]=Ml.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,tf),e.arc(t.x,t.y,t.r,0,tf,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const s4=Math.PI*2,Mh=(e,t,n)=>Math.max(t,Math.min(n,e)),i4=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],wh=(e,t=1)=>`rgba(${Math.round(Mh(e[0],0,255))},${Math.round(Mh(e[1],0,255))},${Math.round(Mh(e[2],0,255))},${t})`,tn=4,w2=3;function $O(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=s4*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+s4*Ix(e,c,31,7))}),r*xe.monts.ondulation*o}function IO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-tn;f<=t+tn;f+=tn){const d=f+o.dec;c.push(o.crete(d)+$O(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-tn,n+20),c.forEach((h,p)=>e.lineTo(-tn+p*tn,h+f)),d&&(e.lineTo(t+tn,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<w2;h++){const p=1-(h+1)/w2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(w2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=wh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function qO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const L=JC(o);if(L<=0)return;e.globalAlpha=u*L,c(e),e.globalAlpha=u;return}const f=n/375,d=g1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=L=>{const E=[];for(let C=-tn;C<=t+tn;C+=tn)E.push(d.y+rI(C,f)+L);return E},y=(L,E)=>{if(e.beginPath(),L.forEach((C,P)=>e.lineTo(-tn+P*tn,C)),E)for(let C=E.length-1;C>=0;C--)e.lineTo(-tn+C*tn,E[C]);else e.lineTo(t+tn,n+2),e.lineTo(-tn,n+2);e.closePath()},b=i4(r,s,Mh(d.y/n,0,1)),M=i4(b,i,-.6),v=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,wh(M,0)),A.addColorStop(1,wh(M,1)),e.fillStyle=A,y(g(-p-m),v),e.fill();const w=g(0);e.fillStyle=wh(M),y(v,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const a4=Math.PI*2,_O=(e,t,n)=>Math.max(t,Math.min(n,e)),dc=e=>{const t=_O(e,0,1);return t*t*(3-2*t)},Jd=oe.montee+oe.effondrement+oe.entree;function OO(e,t=!1){const n=xt(e)*q,o=oe.montee,r=Xo(e).montee,s=O$(e),i=n>=0&&n<Jd,a=1-dc((n-fc.b)/Math.max(.05,Jd-fc.b)),c=dc((n-o)/Math.max(.1,fc.milieu-o)),u=(.25*dc((r-.3)/.7)+.75*c)*a,f=i?ft.noircit*(1-UC(e)):0,d=i?ft.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ft.ondule/3),p=Jd-ft.tourDuree,m=(n-p)/ft.tourDuree,g=m>0&&m<1&&ft.tours>0,y=oe.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:ft.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:ft.allonge*dc((n-(fc.milieu-y))/y)*(1-dc((n-fc.milieu)/Math.max(.1,Jd-fc.milieu))),angle:g?ft.tours*a4*dc(m):0,vit:g?ft.tours*a4*6*m*(1-m)/ft.tourDuree:0}}function UO(e,t,n,o,r=ft.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function NO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function QO(){return{x:0,y:0,w:j.largeur,h:j.hauteur}}function jO(){return{x:j.origine.x,y:j.origine.y,w:l.width,h:l.height}}function fu(e=l.gcT,t=ne()){const n=j.origine,o=`${e}|${+t}|${j.largeur}|${j.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=Pu.get(o);if(r)return r;const s=Vk(e,QO(),jO(),t);return Pu.size>=GO&&Pu.delete(Pu.keys().next().value),Pu.set(o,s),s}const GO=8,Pu=new Map;function Dl(e=l.gcT,t=ne()){const n=fu(e,t);return{x:n.x-j.origine.x,y:n.y-j.origine.y,r:n.r}}const zO=2;function cl(){return{x:-j.origine.x,y:-j.origine.y,w:j.largeur,h:j.hauteur}}function Yk(){const e=Rr({x:0,y:0,w:l.width,h:l.height});return Yf(cl(),{x:e.cx,y:e.cy})}function rv(e=ne()){return{sphere:t=>Dl(t,e),rFin:Yk(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function VO(){const e=j.origine;return`${j.largeur}|${j.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const JO=Math.PI*2,hc=Ie.fondRgb.join(","),WO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function sv(e=l,t=ne()){if(!WO(e))return null;const n=OO(e.gcT,t),o=wC(),r=Math.max(0,Math.min(1,(n.t-oe.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const S1={copie:0,pose:0,appels:0};function um(e,t,n){S1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),S1.appels++}const c4=new WeakMap;function Xk(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=c4.get(t);n||(n=document.createElement("canvas"),c4.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),S1.copie+=n.width*n.height,n):null}function Kk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const Zk=()=>(j.hauteur||375)/oe.ecranRef;function eL(e,t,n,o,r,s,i){const a=Zk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Xk(e);if(!c)return;const u=c.height/n,f=j.hauteur||n,d=s.ondule*a,h=UO(f,o.y+r,d,s.t,d<ft.onduleFine?ft.bandes/2:ft.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Kk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),um(e.canvas,c.width,M))}e.restore()}const l4=new WeakMap;function tL(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=l4.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},l4.set(s,i));const a=Math.max(1,Math.round(s.width*ft.traineReduite)),c=Math.max(1,Math.round(s.height*ft.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Kk(u,o.x,o.y,-r.vit*.025,1+r.allonge/ft.echos),u.globalAlpha=.24*(1-1/(ft.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=ft.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),S1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),um(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function u4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function HO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=Zk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${hc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${hc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=a,u4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${hc},${i})`),c.addColorStop(.6,`rgba(${hc},${.6*i})`),c.addColorStop(1,`rgba(${hc},0)`),e.fillStyle=c,u4(e,t,n,o,a)}}function YO(e,t,n,o,r){!o||!r||o.r<=0||(eL(e,t,n,o,0,r,!1),tL(e,t,n,o,r))}function XO(e,t,n){const o=sv();if(!o||!wC().surLeVol)return;const r=fu();if(r.r<=0)return;const s=j.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,eL(e,t,n,i,s.y,o,!0),tL(e,t,n,i,o),e.restore()}let Wu=!1;function KO(){return Wu}function ZO(e=document.body){const t=sv(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-JO*ft.tours)<1e-4){Wu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Wu=!1);return}const o=fu(),r=j.largeur,s=j.hauteur,i=NO(n,o.x,o.y,r,s);Wu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Wu=!0}let ey=null,Ah=null;function f4(){ey=null,Ah=null}const eU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function tU(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return Ah&&f4(),null;const s=l.gcDefile;Ah!==s&&(f4(),Ah=s);const i=l.gcT,a=n();ey??={d0:t-Qk(s,i),s0:e/Xg};const c=ey,u=e/Xg,f=Array.from({length:L1},(h,p)=>hO(p,i,c,s,a)*u),d=i>=Yx(L1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-eU(fO(p,i)):1)}}const nU="nom-juste",ps=1200,Bl=1e3,nL=Math.round(Ue.de*Zn),oL=Math.round(wt.duree*Zn)-nL,Hs=[0,1,2].map(e=>wt.calme+e*(wt.onde.fin+wt.entre)-(e===2?wt.point.monte:0));function rL(e){for(let t=0;t<Hs.length-1;t++)if(e<Hs[t]+wt.onde.fin)return Hs[t];return Hs[Hs.length-1]}function oU(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-rL(t)}const d4=Math.atan(Math.PI)/Math.PI,rU=1/(Math.sin(Math.PI*d4)*Math.exp(-d4));function sU(e,t,n){const o=wt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function Ch(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=wt.onde.queue||t<=0)return 0;const o=e.creux*rU*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function iU(e,t,n=wt.onde.couture){const o=[],r=Math.max(0,e.R-wt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=Ch(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=Ch(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=Ch(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const v0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};Hs[1]+wt.onde.fin;function aU(e,t=wt.point.coeurAcoup){const n=wt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*v0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*v0(e/n.monte):t+(1-t)*v0((e-n.monte)/n.retombe)}function cU(e,t,n=!1){const o=wt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<nL?oL+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=v0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*v0(s/o.grandit),c=rL(s),u=c===Hs[Hs.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*aU(s-c,u)}}function sL(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const lU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function uU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=vs,s=r.disperse*(1-r.ecart),i=lU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const fU="Esquive et retiens le chemin.";function iL(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:ve(11,o,1,0),v:ve(11,o,2,0),allume:ve(11,o,3,0),depart:ve(11,o,4,0),phase:ve(11,o,5,0)*Math.PI*2,taille:ve(11,o,6,0)}))}function iv(){const e=vs,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function dU(e,t=!1){const n=vs,o=e*q,r=iv();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function A2(e,t,n,o,r,s,i=vs.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function hU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,u=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:u&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,fU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return sL(n,i)},retirer(){t.remove()}}}function aL(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function h4(e,t){return t(jo(e.graine))}function cL(e){return 1+e.chutes+e.refaits}function pU(e,t){const n=cL(t);if(n<=1)return e;const o=jf(e.traces.map((r,s)=>s),jo((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function lL(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function mU(e,t,n=!1){return!e||n?1:Math.min(1,lL(e,t)/a8.fondu)}function uL(e){return!e||e.depuis<0}function gU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=lL(e,t),{vient:r,part:s}=a8.etiquette,i=iv().lu,a=`Essai ${cL(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const p4=e=>`${e} fois`;function yU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${p4(e.chutes)} · Tube refait ${p4(e.refaits)}`}const bU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],xU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function av(e){return e.etape==="meme"?xU:bU}function m4(e,t){const n=cs.couleurs;return e==="meme"&&t?n[t]:n[e]}function vU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function fL(e){return e!=="retenir"}function cv(e){return e!=="esquiver"}const MU=1/60,wU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function AU(e,t,n,o=!1){const r=cs,s=((n-e.debut)*MU-t*r.entre)/r.allume;return o?s>=0?1:0:wU(s)}const fm=(e,t,n)=>Math.max(t,Math.min(n,e)),sa=(e,t,n)=>e+(t-e)*n,nf=e=>{const t=fm(e,0,1);return t*t*(3-2*t)},C2=Math.PI*2,CU=(e,t)=>(e%t+t)%t,Na=ws+Math.round(qe.zephyr.spirale*oe.effondrement/q);function dL(e){return 1-(1-fm((xt(e)-Na)/(xt(Br)-Na),0,1))**2}function kU(e){const t=Xo(e).effondrement,n=qe.zephyr;return nf((t-n.rouleDe)/n.rouleEn)}function k2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function hL(e){const t=Rr(e);return{...lm({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function LU(e,t){const n=t.sphere(e),o=hL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/hs,s:n}}function EU(e,t,n){const o=qe.zephyr,r=hL(n.cadre).r/hs,s=nf((xt(e)-Na)*q/o.retrecit),i=n.sphere(ws).r,a=i>0&&n.rFin>i&&t.r>0?fm(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return sa(sa(1,o.fond,s),r,nf((a-.25)/.75))}function pL(e,t){const n=qe.zephyr,o=t.sphere(Na),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=CU(Math.PI/2-i,C2)+C2*n.tours,u=SU,f=Math.min(n.prise,u),[d,h]=mL(f,u,u);let p=2*C2*Cr.elan/Cr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const SU=Math.max(.1,(xt(Br)-xt(Na))*q);function mL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function PU(e,t){const n=fm((xt(t)-xt(Na))*q,0,e.duree),[o,r]=mL(Math.min(qe.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function g4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function lv(e,t,n,o=!1){const r=Xo(e);if(e<ws||r.entree>=1)return null;const s=qe.zephyr,i=kU(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:$C(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=dL(e),c=n.sphere(e),u=nf((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=pL(t,n),d=LU(e,n),h=sa(s.plat,1,a),p=sa(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+PU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=EU(e,c,n),M=nf(a/s.borneEn),v=s.marge*b+1,A=n.cadre,w=$=>sa(Math.min(Math.max(0,$),v),v,M),L=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),C=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>L&&c.x<E&&c.y>C&&c.y<P){const $=g4(c,g,y,L,E,C,P),I=n.sphere(Na),R=Math.min(Math.max(0,t.x-A.x),v),U=Math.min(Math.max(0,A.x+A.w-t.x),v),O=Math.min(Math.max(0,t.y-A.y),v),J=Math.min(Math.max(0,A.y+A.h-t.y),v),W=g4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-U,A.y+O,A.y+A.h-J),Z=sa(Math.max(1,f.d0/W),1,M);S=Math.max(0,k2(p,-1e9,$*Z,s.borneDouce*M))}const T=k2(c.x+g*S,L,E,s.borneDouce*M),F=k2(c.y+y*S,C,P,s.borneDouce*M),B=sa(1,s.regardTube,r.entree);return{x:T,y:F,echelle:b,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const TU={beta:0,el:ae.regard};function gL(e){return{beta:ae.tour.cote*e,el:ae.regard*(1-e)}}const dm=(e,t,n)=>Math.max(t,Math.min(n,e)),Oc=e=>{const t=dm(e,0,1);return t*t*(3-2*t)};function DU(e,t=!1){const n=e.traces.map(o=>gx(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const uv=e=>e.sortie<0?-1/0:e.sortie*q,fv=ae.parait+ae.couche+ae.coucheEn;function BU(e,t=!1){const n=uv(e);return t?n>=fv?1:0:Oc((n-ae.parait-ae.couche)/ae.coucheEn)}const RU=.12;function FU(e,t,n=!1){const o=uv(e);if(n)return o>=fv?{part:1,alpha:1,marques:1}:{part:0,alpha:0,marques:0};if(t===0){const i=o-ae.parait;return i<0?{part:0,alpha:0,marques:0}:{part:Oc((i-.1)/ae.ecrit),alpha:1,marques:Oc(i/ae.vient)}}const r=o-ae.parait-RU-(t-1)*ae.decale,s=Oc(r/ae.vient);return{part:Oc((r-ae.vient*.6)/ae.ecrit),alpha:s,marques:s}}function $U(e){return uv(e)>=fv}function y4(e,t,n,o=TU){return yL(o)(e,t,n)}function yL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function Uc(e){const t=ae.carte,n=e.y+ae.haut+t.dessus,o=Math.max(t.hMin,e.h-ae.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const b4=new WeakMap,IU=24;function qU(e,t,n,o=0){let r=b4.get(e);r||b4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=gL(o);let c=1/0;const u=e.pts.map((d,h)=>{const p=e.sols[h],m=y4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const v of d)for(const A of[v.z,p]){const w=y4(v,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*ae.carte.remplit/Math.max(y-g,1),n*ae.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:u};return r.size>=IU&&r.clear(),r.set(s,f),f}function bL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*Oc(e.bascule*q/ae.carte.bascule))-e.glisse}function ud(e,t,n){const o=ae.carte,r=Uc(n),s=t-bL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,u=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),u=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=qU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[v,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:u,angle:f,trace:d,s:c,ax:i+y-v*M,ay:a+b-A*M,e:M}}function xL(e){const t=ae.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function vL(e,t,n){const o=e.pts[t],r=e.sols[t],s=yL(gL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function _U(e,t,n,o){const r=ud(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const dv=e=>e.pts.length;function hv(e,t){const n=dm(Math.round(t),0,dv(e)-1);e.de=bL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function x4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===dv(e)-1&&t<0;e.glisse=n?t*ae.carte.resiste:t}function OU(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>ae.carte.seuil||Math.abs(t)>ae.carte.vite?n<0?1:-1:0;hv(e,e.ici+o)}function P1(e,t,n=e.pan){e.zoom=dm(t,ae.zoomMin,ae.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function UU(e,t){const n=dm(e.zoom*t,ae.zoomMin,ae.zoomMax),o=n/e.zoom;P1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function NU(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function QU(e){P1(e,1)}function ML(e,t=e.ici){e.verdict>=0||t<0||t>=dv(e)||(e.coche=e.coche===t?-1:t)}function wL(e){return e.verdict<0&&e.coche>=0}function AL(e){return wL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&hv(e,e.choisi),!0):!1}const jU="Quel tunnel as-tu parcouru ?",GU="Juste, c’était celui-là.",zU="Non : c’était celui en vert.";function VU(e){return e.verdict<0?"":Es(e)?GU:e.cache?"":zU}function Es(e){return e.choisi>=0&&e.choisi===e.iVrai}function JU(e,t){hv(e,e.ici+t)}function WU(e){e.verdict>=0||(e.coche>=0?AL(e):ML(e))}function HU(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=ae.carte.bascule&&(e.bascule=-1)}function YU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/ae.encre)}function CL(e){return e.verdict>=0&&(!e.cache||Es(e))}function XU(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&CL(e)?1:.45,faux:t===e.choisi&&!Es(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const $o={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function KU(e,t,n){const o=e-t<$o.memoire,r=e-n<$o.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const ZU=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Vr=[];let or=null,v4=!1;function eN(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function tN(){or||(or=document.createElement("canvas"),or.className="etincelles",or.setAttribute("aria-hidden","true"),document.body.appendChild(or));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(or.width!==Math.round(t*e)||or.height!==Math.round(n*e))&&(or.width=Math.round(t*e),or.height=Math.round(n*e));const o=or.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function nN(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function en(e,t){return e+Math.random()*(t-e)}function mn(e,t){const[n,o,r]=kL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function kL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function oN(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=$o.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,mn(o,.85*r)),u.addColorStop(.35,mn(o,.35*r)),u.addColorStop(1,mn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=$o.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,mn(o,.45*r)),h.addColorStop(1,mn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,mn(o,.9*r)),p.addColorStop(1,mn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function rN(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+en(-.4,.4),n+en(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function M4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function sN(e,t,n,o){const r=n?1:-1,s=Math.floor($o.debit*o+Math.random());for(let i=0;i<s&&Vr.length<$o.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?en(30,48):c==="gerbe"?en(16,26):en($o.vieMin,$o.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Vr.push({x:e,y:t,vx:d?en(-.4,.9)*r:en(1.2,3.4)*r*f,vy:d?h*en(1.1,2.3)*f:en(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Vr.length<$o.max+8){const i=Math.round(en(34,56));Vr.push({x:e,y:t-1,vx:en(.15,.35)*r,vy:en(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function iN(e){e.lineCap="round";const t=[];for(let n=Vr.length-1;n>=0;n--){const o=Vr[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=en(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Vr.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=M4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(en(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+en(-.5,.5),vy:o.vy*.5+en(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=M4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Vr.length<$o.max+12&&Vr.push(n);e.globalAlpha=1}function LL(e){requestAnimationFrame(LL);const t=tN();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of ZU){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&nN(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>$o.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=KU(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;oN(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(rN(t,u,f,o.meche),sN(u,f,o.bout==="droite",o.meche))}iN(t)}function aN(){v4||eN()||typeof requestAnimationFrame!="function"||(v4=!0,requestAnimationFrame(LL))}function cN(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function EL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function pv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function lN(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function SL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function uN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:EL(r,i).trim(),boite:c,st:i})}return t}function hm(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:EL(n,i),boite:s,st:i}}function PL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=uN(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:F,st:B}of n){M.font=pv(B),"letterSpacing"in M&&(M.letterSpacing=lN(B)),M.fillStyle=B.color;const $=M.measureText(T),I=parseFloat(B.fontSize)||16;M.fillText(T,F.left,SL($,I,F.top,F.height))}const v=M.getImageData(0,0,f,d).data,A=[],w=[];let L=1/0,E=-1/0,C=1/0,P=-1/0;for(let T=0;T<d;T++)for(let F=0;F<f;F++)(v[(T*f+F)*4+3]??0)<=8||(A.push(F),w.push(T),T<L&&(L=T),T>E&&(E=T),F<C&&(C=F),F>P&&(P=F));if(!A.length)return null;const S=cN(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:v,xs:A,ys:w,haut:L,bas:E,gauche:C,droite:P,lignes:S}}function TL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Rl=_e.fil;function fN(e,t,n,o,r,s,i,a,c,u){const f=Rl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function dN(e){const t=Rl.effrite;return t.de+e/Math.max(1,Rl.points-1)*t.duree}function hN(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Rl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<dN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function w4(e){return e.manges.every(Boolean)}function DL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Rl.minceEn));return e.larg*(1+(Rl.mince-1)*n)}const BL=Math.PI*2;function mv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Qi(e){return Math.abs(mv(e))}function oc(e){if(mv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function gv(e){return Math.max(qe.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function yv(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function pN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function RL(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function bv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*BL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function T1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function mN(e){return i$(qe.pas)*e}function FL(e,t){return{parts:Math.max(qe.partsMin.rond,Math.round(BL*e/t)),anneaux:Math.max(qe.anneauxMin,Math.round(e/t))}}function gN(e,t,n,o){const{parts:r}=FL(n,o);return bv(e,t,n,Math.max(gv(n),3*r))}function $L(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*qe.bougeX*a:0,m=h%s?(i()-.5)*qe.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function IL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function yN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const bN=1e-6;function xN(e,t){const n=t.length/2,o=mv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<bN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],v=f(m,g),A=f(b,M);if(v>=0&&h.push(m,g),v>=0!=A>=0){const w=v/(v-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const vN=1e-6,MN=64;function ty(e,t,n,o){const[r,s,i,a]=RL(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of $L(r,s,i,a,c,u,o)){const h=xN(d,e);h.length&&Qi(h)>vN&&f.push(h)}if(f.length>=n||c*u>=MN)return f;c++,u++}}function wN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function A4(e,t,n,o){if(yN(e))return ty(e,t,n,o);const[r,s]=yv(e),i=Math.max(n,Math.round(wN(e)/t)),a=Math.max(qe.anneauxMin,Math.round(Math.sqrt(Qi(e)/Math.PI)/t));return IL(r,s,e,i,a,o)}function C4(e,t,n,o,r){const{parts:s,anneaux:i}=FL(n,o);return IL(e,t,gN(e,t,n,o),s,i,r)}function pm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function AN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||pm(e)&&!e.ar}function CN(e){return pm(e)&&!!e.ar||e.t==="heart"}const xv=2;function D1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function fd(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function dd(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function kN(e,t,n,o){return LN(e,t,mN(n),o).map(oc)}function LN(e,t,n,o){const r=e.y??0,s=qe.partsMin;if(e.t==="dot"&&!e.ar)return C4(e.x,r,(e.s??0)*.5,n,o);if(pm(e)&&!e.ar)return A4(qL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of Ms(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...$L(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??ge,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...ty(f,n,s.forme,o),...ty(d,n,s.forme,o)]}case"bomb":return C4(e.x,r,fd(e),n,o);case"bombsq":{const i=dd(e),a=T1(e.x-i,r-i,2*i,2*i,3,qe.pointsCoin);return A4(a,n,s.carre,o)}default:return[]}}function qL(e){return oc(_L(e))}function _L(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return bv(e.x,t,n*.5,gv(n*.5));case"square":return T1(e.x-n/2,t-n/2,n,n,4,qe.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return T1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,qe.pointsCoin)}default:return[]}}function EN(e,t){const n=e.y??0;if(pm(e))return[_L(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of Ms(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=OL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??ge;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=fd(e);return[bv(e.x,n,o,gv(o))]}case"bombsq":{const o=dd(e);return[T1(e.x-o,n-o,2*o,2*o,3,qe.pointsCoin)]}default:return[]}}function OL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const k4=24,SN=22,ny=[12,21],UL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${ny.join(" ")}${UL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function NL(e,t,n,o){const r=o/k4,s=a=>t+(a[0]-k4/2)*r,i=a=>n+(a[1]-SN/2)*r;e.moveTo(s(ny),i(ny));for(const[a,c,u]of UL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const vv=1.2;function of(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function hd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(H.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function QL(e,t,n,o,r,s,i=Np.lavis,a=hi.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,of(r,i.centre)),f.addColorStop(.75,of(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),NL(e,t,n,o),e.fill(),e.globalAlpha=u*s*hi.opacite,e.strokeStyle=hd(r,hi.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const PN=(e,t,n)=>e+(t-e)*n,TN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function wo(e,t,n,o,r,s,i){const a=Lo.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?Lo.obstacle:1),c=(r()-.5)*2*Lo.ecart,u=Lo.loin*s*(.4+.6*r()),f=(r()-.5)*2*Lo.tourne,d=n*q/Lo.grandit,h=i===void 0?1:Lo.grain*PN(Lo.petit,1,TN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function jL(e){return!1}function GL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**Lo.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function DN(e,t){return 0}function L4(e,t){return 0}function eo(e){return e/oe.ecranRef}const oi=qe.obstacles;function yi(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function du(e,t){if(e.t==="couloir")return Ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??ge;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function zL(e,t,n){return du(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function BN(e,t){let n=1/0;for(const[o,r,s,i]of du(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function E4(e,t,n){let o=n?1/0:-1/0;for(const r of du(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function RN(e,t,n){return du(e,n).every(o=>o[2]<=t)}function Ss(){const e=Dl(Ge,!1),t=j.origine,n=j.largeur||l.width,o=j.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Rx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function pd(e,t,n){return Qa(e,t+e.ox,n+e.oy)}function Qa(e,t,n){return E$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const oy=3;let Wd=null;function FN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(Wd&&Wd.cle===o)return Wd.t;const r=Math.max(1,Math.ceil(n/oy)),s=[];for(let a=0;a<=r;a++)s.push(pd(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(qe.bordNoir*s.length)-1)];return Wd={cle:o,t:i},i}function S4(){return l.gcPhase!=="montee"||l.gcT<Ge?!1:l.gcT>=FN(Ss())}function $N(e,t,n){const o=[];for(const[r,s,i,a]of du(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/oy)),p=Math.max(1,Math.ceil((d-u)/oy));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function IN(e,t){let n=1/0;for(const[r,s,i,a]of du(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Ue.proche*y$(n-Fx(t.H),t.dmax);return M$(o)}function qN(e,t,n=l.gcT,o=!1,r=0){const s=IN(e,t);if(s>n+r)return s;const i=$N(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=pd(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Nc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:yi(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??yi(e):yi(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function VL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ne()?Nc(e,"palit",o,o,n):AN(e)?Nc(e,"fendu",o,-1,n):CN(e)&&!(e.t==="heart"&&e.rare)?Nc(e,"entier",o,-1,n):Nc(e,"palit",o,o,n)}function JL(e){if((e.t==="bomb"||e.t==="bombsq")&&D1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function _N(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||JL(o),!o.gc)){if(!zL(o,e,t)){o.dead=!0;continue}o.gc=VL(o,n,!1)}}function ON(e,t,n){JL(e),t.x0=e.x,t.y0=yi(e);for(const o of kN(e,l.height,eo(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function WL(){return 1-(1-Ls())*us()}function ry(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function UN(e){return e.t==="gate"?(e.flash??0)>0?Ba:Xe:H}function sy(e,t){const n=Dl(l.gcT,!1);return n.r>oi.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-oi.margeSphere}function HL(e,t,n,o,r,s,i=0){const a=l.height,c=YL(t,-o,-r),u=i?c:pN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=yv(u),h=WL();return l.gcPremier.pieces.push({sorte:"eclat",p:wo(f+j.origine.x,d+j.origine.y,n,{sorte:"obstacle"},s,eo(a),Qi(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:_e.elan*o,encre:ry(UN(e),h),terne:ry(Xe,h),trait:i}),!0}function NN(e,t,n,o,r){const s=WL(),i=ry(cu,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:wo(n+j.origine.x,o+j.origine.y,t,{sorte:"obstacle"},r,eo(l.height)),rang:-1,larg:(e.s??0)*vv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:hi.large})}function QN(e){const[t,n,o,r]=RL(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function YL(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function jN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=Ss();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Nc(c,"palit",t,t);else if(zL(c,n,o)&&RN(c,n,o))c.gc=VL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-yi(c);if(u.px=c.x,u.py=yi(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!Lr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=qN(c,a,t,!m,m?qe.fleches/q:0);m?g-t<=qe.fleches/q&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(qe.fleches/q)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=E4(c,o,u.sorte==="entier"),p=s&&(BN(c,o)<oi.pres||f>0&&h<oi.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*q>=_e.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*q>=oi.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&ON(c,u,e);const m=c.x-u.x0,g=yi(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=YL(M.poly,m,g),[w,L]=yv(A);if(M.tb===1/0&&t>=u.tb&&(b||pd(a,w,L)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(sy(w,L))M.avale=t;else{const E=HL(c,A,t,f,d,e);M.cache=E?t+_e.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=oi.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!GN(c,u,t,f,d,e)&&f>0&&E4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||Lr(c))&&(c.flash=(c.flash??0)-1)}function GN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*vv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(sy(e.x,i)?t.avale=n:(NN(e,n,e.x-o,i-r,s),t.cache=n+_e.relais),!0)}const a=qL(e);return QN(a)?(sy(e.x,i)?t.avale=n:(HL(e,a,n,o,r,s,e.ar?xv:0),t.cache=n+_e.relais),!0):!1}function zN(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Nc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function VN(){for(const e of l.obs)e.gc&&(Lr(e)?e.dead=!0:delete e.gc)}function JN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function Mv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/oi.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/_e.palit)):1}function WN(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/oi.avale))}function XL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(qe.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const rf=(e,t,n)=>Math.max(t,Math.min(n,e)),Qc=(e,t,n)=>e+(t-e)*n,wv=e=>{const t=rf(e,0,1);return t*t*(3-2*t)},HN=Math.PI*2,kh=6,wa=.001,sf=.999,YN=Ge,ll=xt(Za),KL=xt(Br)+ot.reforme/q,XN=Math.ceil(Br+ot.reforme/q);function iy(e,t=!1){return 0}function KN(e){const t=xt(e);return t<ll?t>=br()?1:0:(1-rf((t-ll)/(KL-ll),0,1))**2}function P4(e,t=!1){return t?0:e>=Za?1:0}function ZL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const eE=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ot.boite,r=ot.pas,{queue:s,bec:i}=ot.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=rf((d-s)/(i-s),0,1),m=rf(ot.hasard*ve(kh,u,f,0)+(1-ot.hasard)*p,.001,.999),g=ZL(YN,Za,b=>KN(b)>=m),y=ll+(1-Math.sqrt(m))*(KL-ll);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=hs,tr:y,an:HN*ve(kh,u,f,1),loin:ot.loin+ot.plusLoin*ve(kh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of eE){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function ZN(e){return[]}const tE=[0,1].map(e=>{const t=ot.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ot.oeilDe+ot.oeilEn*ve(kh,100+e,o,r)});return n});function Av(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const ri=2/ot.oeil;function eQ(e,t=0){const n=(m,g)=>m+(g-m)*e,o=hs,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,v=1-M;a.push([v*v*m[0]+2*v*M*g[0]+M*M*y[0],v*v*m[1]+2*v*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function tQ(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function nQ(e,t=!1){return[]}function Cv(e){const t=Xo(e).effondrement;return wv((t-qe.zephyr.rouleDe-ot.detacheApres)/ot.detacheEn)}function oQ(e){const t=ot.rentre/q;return wv((xt(e)-(ll-t))/t)}const ay=ZL(ws,Za,e=>Cv(e)>0);function rQ(e,t){const n=Za-ay+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=lv(ay+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function sQ(e,t){const n=rf(t-ay,0,e.long.length-1);return e.long[Math.floor(n)]}function iQ(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Qc(e.xs[r],e.xs[s],i),y:Qc(e.ys[r],e.ys[s],i)}}const mm=e=>3.5*(1+.75*e);function aQ(e,t,n,o){const r=Cv(e),s=oQ(e);if(r<=.01||s>=sf)return null;const i=sQ(o,e),a=hs*t.echelle,c=mm(t.peur)*t.echelle,u=ot.chevauche,f=1-wv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=iQ(o,m),[y,b]=n[h];return{x:Qc(Qc(g.x,y,f),t.x,s),y:Qc(Qc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function T4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const nE=2*Pe.aller+Pe.tenue,cQ=Math.max(nE,Pe.retard+1);function lQ(e){return e<0||e>=nE?0:e<Pe.aller?T4(e/Pe.aller):e<Pe.aller+Pe.tenue?1:1-T4((e-Pe.aller-Pe.tenue)/Pe.aller)}function uQ(e){const t=Math.hypot(1,Pe.haut);return[e*Pe.portee/t,-.35*Pe.portee/t]}function B1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=lQ(s),[a,c]=uQ(r);return[e+(a-e)*i,t+(c-t)*i]}function oE(e){return e<0?Ei:au}const fQ=9;function dQ(e){l.smoke.push({x:l.birdX+e*fQ,y:l.birdY-2,vx:e*Pe.elan,vy:-1.6*Pe.monte,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,pouvoir:e})}function D4(e,t){return e<0?-1:(e===Pe.retard&&dQ(t),e+1>=cQ?-1:e+1)}function hQ(){if(l.apercu)return;const e=Qx()||v1(l.pretBleu,l.slowGauge,l.slowActive),t=jx()||v1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:D4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:D4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function kv(){return l.gcPhase==="montee"&&l.gcT>=Ge}const af=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),cy=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function rE(){return 1-(1-Ls())*us()}function sE(e,t,n,o,r,s,i,a){const c=o/2,u=oc([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:wo(t+j.origine.x,n+j.origine.y,r,{sorte:"vol"},a,eo(l.height),Qi(u)),poly:u,v:0,encre:s,terne:i})}function B4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const R4=new Map;function iE(e){const t=R4.get(e);if(t)return t;const n=hh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;B4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:B4(c,u,e)})}const s={pas:n,c:r};return R4.set(e,s),s}function pQ(e,t,n=l.gcT,o=Ss(),r=Math.random){const{pas:s,c:i}=iE(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ne(),f=af(Li),d=cy(af(Xe),rE());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;pd(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&sE(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function aE(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=_e.relais}function mQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!aE(e,n,t))return!1;return!0}function gQ(e){return e.porte?af(Ba):e.pouvoir!==void 0?af(oE(e.pouvoir)):Cx(e.glycine??0)}function yQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%hh.fil!==0)return;const s=t.fil!==void 0?Ov(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=gQ(t),a=t.pouvoir!==void 0||!!t.porte;sE(e,t.x,t.y,Math.max(hh.grainMin,Math.min(hh.grainMax,s)),n,a?i:cy(i,o),cy(af(Xe),o),r)}let Tu=new Uint8Array(64);function bQ(e,t=l.gcT,n=Ss(),o=Math.random){const r=l.smoke;if(!r.length)return;Tu.length<r.length&&(Tu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=pd(n,d.x,d.y)<=t?1:0;Tu[f]=h,s+=h}if(!s)return;const i=ne(),a=rE(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=Tu[f]===1;if(h&&!i&&yQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>Tu[d]!==1)}const xQ=m0.bouchee/q;function vQ(e=Math.random){l.gcPremier=bx(),l.gcPremier.heuresEclats=iR(e),l.gcPremier.bandeau=aR(ok(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,Mx,e),MQ(l.gcPremier)}function MQ(e){const t=Ss(),n=Ps(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Qa(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>a1?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Kf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(hm(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Xf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Qa(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>a1?1/0:u}}function cE(){l.gcPremier=bx()}function wQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?AQ(t,n,e):l.gcPhase==="effondrement"&&qQ(t,n,e),l.gcPhase==="montee"&&UQ(t),DQ(t,n),kv()&&bQ(t,n),OQ(t,n),BQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of hN(s,n))PQ(t,s,a,i,n,e)}t.fils.some(w4)&&(t.fils=t.fils.filter(s=>!w4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+xQ>=n&&(o[r++]=i)}o.length=r}function AQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=EQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};Fl(e,s)||ly(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!Fl(e,s)&&Kf(s)&&ly(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&F4(e,t,n,"tawFerveur")}else F4(e,t,n,"tawPauseBtn")}CQ(e,t,n),kQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&uE(e,t,o);for(const o of e.heuresEclats)o===t&&TQ(e,t,n)}function CQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Kf(i),f=u?hm(u.n,u.i)?.boite:null,d=Ps();c=f&&f.width>0?Qa(Ss(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!Fl(e,i)&&ly(e,t,n,i)}}}function kQ(e,t,n){if(e.heuresCoeurs.size)for(const o of D8(Math.max(0,l.lives),Lv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Xf(o)?.getBoundingClientRect(),i=Ps();r=s&&s.width>0?Qa(Ss(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&lE(e,t,n,o)}}function F4(e,t,n,o){const r={sorte:"case",id:o};if(!Fl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of dE(r,Ps())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:wo(i,a,t,{sorte:"bandeau"},n,eo(l.height))})}}}function Ps(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function LQ(){return fu(l.gcT,!1)}function Lv(e){const t=new Set(_I());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function EQ(e,t,n){const o=D8(Math.max(0,l.lives),Lv(e));return o.length?(lE(e,t,n,o[0]),!0):!1}function lE(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Xf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Ps();e.pieces.push({sorte:"coeur",p:wo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,eo(l.height)),rang:o,larg:s.width,couleur:hE(getComputedStyle(r).color)??cu})}function ly(e,t,n,o){const r=Kf(o);e.aCacher.push({piece:o,des:t});const s=r?hm(r.n,r.i):null;if(!s)return;const i=Ps(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:wo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,eo(l.height)),ch:s.ch,police:pv(s.st),couleur:cf(Di(s.st.color)??Yn(H)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function uE(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<_e.fil.vide)return;const f=Ps(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(fN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,LQ(),eo(j.hauteur),n==="bleue"?Ei:au,j.largeur>0?SQ(Ss()):void 0))}const SQ=e=>(t,n)=>Math.min(a1,Qa(e,t,n));function PQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=DL(t,r)*_e.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:wo(a,c,r,{sorte:"cadre"},s,t.s,Qi(b)),poly:oc(b),v:0,encre:Di(t.couleur)??Yn(t.couleur),terne:Yn(Xe)})}function $4(e,t){return Lr(e)||!!e.gc&&t>=e.gc.tb}function TQ(e,t,n){const o=_e.eclats,r=ge/o.mur,s=o.bout*r,i=eo(l.height),a=[],c=v=>v>o.marge&&v<l.width-o.marge;for(const v of l.obs)if(!(v.t!=="couloir"||v.dead||fs(v)||$4(v,t)))for(const A of Ms(v,l.height)){const[w,L,E,C]=A.rect;(c(w)||c(E))&&C-L>=2*s&&a.push({sorte:"pan",o:v,r:A.rect})}for(const v of l.obs)v.t!=="bomb"&&v.t!=="bombsq"||v.dead||fs(v)||v.bouncy||v.libre||$4(v,t)||!c(v.x)||a.push({sorte:"bombe",o:v});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[v,A,w,L]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(v)&&(E||!c(w))?v:w)-m,h=A+s+n()*Math.max(1,L-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*Ll(f.x)-(f.vx0??0))*l.slowMul;const v=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=fd(f);d=f.x+Math.cos(A)*w-m,h=v+Math.sin(A)*w}else{const A=dd(f),w=Math.floor(n()*4),L=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:L),h=v+(w===2?-A:w===3?A:L)}p=(o.taille+o.tailleEnPlus*n())*i}const g=oc([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=Ls();e.pieces.push({sorte:"eclat",p:wo(y+j.origine.x,b+j.origine.y,t,{sorte:"bordDeMur"},n,i,Qi(g)),poly:g.map((v,A)=>v-(A%2?b:y)),v:_e.elan*m,encre:ul(Yn(H),M),terne:ul(Yn(Xe),M)})}function DQ(e,t){const n=ZN();if(kv()&&ot.actif,!n.length||ne())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const C=lv(t,{x:l.birdX,y:l.birdY},rv(!1));if(!C)return;r=C.x,s=C.y,i=C.echelle,a=C.roule}const c=hu(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=eQ(a,c.queue),g=us(),y=1-(1-Ls())*g,b=ul(Yn(H),y),M=ul(Yn(Xe),y),v=Di(kl(Er(),g))??Yn(H),A=cf(ul(v,y)),w=eo(l.height),L=(C,P)=>{const S=C*h,T=P*p;return[r+S*f-T*d,s+S*d+T*f]},E=C=>{if(!tQ(C.x,C.y,m))return;const[P,S]=L(C.x,C.y),T=P+j.origine.x,F=S+j.origine.y,B=C.s*i/2,$=oc([-B,-B,B,-B,B,B,-B,B]);let I=0;const R=()=>ve(6,C.i,50,I++);e.pieces.push({sorte:"miette",p:wo(T,F,t,{sorte:"zephyr"},R,w,Qi($)),poly:$,encre:b,terne:M,lisere:A})};for(const C of n)e.noirZephyr.has(C.i)||E(C)}function BQ(e,t,n){const o=fE(t);if(!(!o||ne()))for(const r of o.segs)r.vole&&r.tb===t&&FQ(e,t,n,r,o)}function fE(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<ol-1)return null;const n=l.gcCadre,o=j.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=RQ(n,e)}function RQ(e,t){const n=j.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:j$),c=e?.encre??(s&&Di(s.borderTopColor))??Yn(H),u=ul(Yn(Xe),Ls()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=Ps(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=G$(m,Math.max(0,p-a/2),_e.cadre.pas),y=Ss();d=V$(g,(b,M)=>Qa(y,b,M),ol,QC),e&&(d=J$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function FQ(e,t,n,o,r){const s=oc(W$(o,r.largeur));e.pieces.push({sorte:"eclat",p:wo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,eo(l.height),Qi(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function $Q(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function Fl(e,t){return qI(t)||e.aCacher.some(n=>$Q(n.piece,t))}function I4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function q4(e,t,n){const o=hm(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:pv(o.st),couleur:cf(Di(o.st.color)??Yn(H)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function dE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Kf(e),o=n?q4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Xf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...I4(o,t),rang:e.rang,larg:o.width,couleur:hE(getComputedStyle(n).color)??cu}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=q4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...I4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:cf(Di(r.borderTopColor)??Yn(H)),barres:cf(Di(r.color)??Yn(H))}]}default:return[]}}function IQ(e=Math.random){em();const t=l.gcPremier,n=Ps(),o=[],r=d=>{if(Fl(t,d))return;const h=dE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=ok();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=qe.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:ws+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*oe.effondrement/q),fait:!1}))}function qQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||uE(e,t,r.cote);continue}if(!Fl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:wo(i,a,t,{sorte:"bandeau"},n,eo(l.height))})}}}}function _Q(){for(const e of l.gcPremier.restes)e.fait=!0}function OQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+_e.relais?!0:(jg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function UQ(e){const t=Math.max(0,l.lives);for(const n of Lv(e))n>=t&&NQ(e,n,!1)}function NQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):OI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function Di(e){return kL(e)}function hE(e){const t=Di(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Yn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function ul(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function cf(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const pE=["montee","effondrement","entree","tube","choix","retour"],_o=e=>pE.indexOf(e),QQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function jQ(){if(!As()){if(l.gcOuverture>=0){++l.gcOuverture>=oL&&zQ();return}!l.gcGarde&&c1(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&ec()),l.flightFrames>=l.gcA&&!xx(l)&&GQ()}}function GQ(){As()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&ec())}function zQ(){As()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=aL(Math.floor(Kh("tube")()*2**32)),l.gcTube=gm(),l.gcTube.avance=yE(ws),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,vQ(),ec())}function gm(){const e=l.gcEssais??(l.gcEssais=aL(Math.floor(Kh("tube")()*4294967296)));let n=h4(e,o=>R3(o,p1.actif,Cr.duree));if(lf()==="retenir"){const o=n.chemin;n=h4({graine:(e.graine^1540483477)>>>0},r=>R3(r,p1.actif,Cr.duree,o))}return fL(lf())||yx(n),n}function lf(){return l.gcQuestion?.mode??null}function Ev(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=vU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&wD(r.mode),n.attend=!1,r.mode==="retenir"){const s=gm();zB(n,s),s.attend=!1,l.gcTube=s}else fL(r.mode)||yx(n)}const VQ={effondrement:ws,entree:IC,tube:Br};function JQ(e){l.gcPhase=e;const t=VQ[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{_N(),IQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&Zp(),l.relic&&l.relic.trem===void 0&&ec(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,Sx(.4));break}case"entree":zN(),_Q();for(const n of QQ)jg({sorte:"case",id:n});jg({sorte:"nom"});break;case"tube":{cE(),JN();const n=l.gcTube??(l.gcTube=gm());if(Gp(n,0),n.peur=qe.zephyr.peurTube,l.gcQuestion=null,!ne()){const o={x:l.birdX,y:l.birdY};HB(n,pL(o,rv(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&cv(lf())&&(l.gcChoix=DU(pU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,zp(),Ox(),D("tawStick")?.classList.add("on");break}}function mE(e){D("taw")?.classList.toggle("cadre-casse",e)}function gE(){return D("taw")?.querySelector(".g-cadre")??null}let jc=-1;function WQ(e){const t=gE();if(e>=1){jc>=0&&t?.style.removeProperty("border-color"),jc=-1;return}const n=Math.round(Math.max(0,e)*100);n!==jc&&(jc=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function uy(){const e=ne();l.gcPhase==="retour"&&WQ(WC(Cs(),e)),mE(yI(l,e))}function HQ(){mE(!1),jc>=0&&gE()?.style.removeProperty("border-color"),jc=-1}function Gc(e){for(;_o(l.gcPhase)<_o(e);)JQ(pE[_o(l.gcPhase)+1])}function YQ(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Es(e)?t>=ae.encre+ps/1e3:t>=vs.disperse}function _4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=gm(),D("tawStick")?.classList.add("on"))}function XQ(){ym();const e=e8*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const KQ=ws;function yE(e){return(xt(e)+1-xt(Br))*_.vitesse*q}function ZQ(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>KQ||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function ej(){const e=l.gcChoix;if(cv(lf())&&(!e||!Es(e)))return;const t=ae.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function tj(e){if(!As())return;l.gcT++,ZQ(),_o(l.gcPhase)<_o("tube")&&(Gc(U$(l.gcT).phase),wQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(Gp(l.gcTube,yE(l.gcT)),l.gcTube.peur=Y0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=_.chute?_4(!1):(sR(t,e),t.sortie>=0&&Gc("choix"),!cv(lf())&&t.sortie*q>=g8&&Gc("retour"),l.gcChoix&&HU(l.gcChoix),YQ()&&(Es(l.gcChoix)?Gc("retour"):_4(!0)))),l.gcPhase==="retour"){const n=Og();if(++l.gcRetour,!n&&Og()&&ej(),l.gcRetour>=eI){XQ();return}}uy()}function nj(e){if(!(!As()||_o(l.gcPhase)>=_o(e))){if(e==="choix"){Gc("tube"),uy(),Ev("deux",!1),oR(l.gcTube);return}Gc(e),fE(),uy()}}const oj=3;function Gie(){!As()||_o(l.gcPhase)>_o("tube")||(_o(l.gcPhase)<_o("tube")&&nj("tube"),Ev("deux",!1),nR(l.gcTube,oj))}function ym(){VN(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,cE(),Ox(),sk(null),D("tawStick")?.style.removeProperty("opacity"),HQ();for(const e of fy)e()}const fy=[];function md(e){fy.includes(e)||fy.push(e)}const dy=Math.PI*2,Lh=()=>(j.hauteur||oe.ecranRef)/oe.ecranRef;function bE(e){const t=fu(0,e);return{x:t.x,y:t.y}}function rj(e,t){const n=j.largeur,o=j.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function Sv(e){if(e)return null;const t=oU(l);if(t<0||!j.largeur||!j.hauteur)return null;const n=bE(e),o=rj(n.x,n.y),r=sU(t,o,Lh());return r?{o:r,x:n.x,y:n.y,anneaux:iU(r,o)}:null}function L2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const O4=new WeakMap;function sj(e){let t=O4.get(e);return t||(t=document.createElement("canvas"),O4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function xE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,dy),o>0&&e.arc(t,n,o,0,dy,!0)}function U4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),xE(e,r,s,a,u),e.clip();for(const[v,A,w,L]of c){const E=Math.max(v,g),C=Math.max(A,y),P=Math.min(w,b),S=Math.min(L,M);if(P-E<.5||S-C<.5)continue;const T=r+(E-r)/h,F=s+(C-s)/h;e.drawImage(t,T*p,F*m,(P-E)/h*p,(S-C)/h*m,E,C,P-E,S-C),um(e.canvas,(P-E)*p,(S-C)*m)}e.restore()}function vE(e,t,n,o,r,s,i){if(!s.length)return;const a=Xk(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];U4(e,a,t,n,o,r,g,0,L2(o,r,g.a,g.b,t,n))}e.restore();return}const c=sj(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=L2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)U4(c,a,t,n,o,r,m,m.a,L2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",xE(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),um(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function ij(e,t,n,o){const r=wt.point,s=cU(l,Lh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,dy);const i=Math.min(1,s.coeur/(r.coeur*Lh()));e.lineWidth=2*r.contour*Lh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function aj(e,t,n,o=ne()){if(l.gcOuverture<0)return;const r=Sv(o);r&&vE(e,t,n,r.x,r.y,r.anneaux,!1)}function cj(e,t,n){if(l.gcOuverture<0)return;const o=Sv(ne());if(!o)return;const r=j.origine;vE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const lj="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",M0=new Map;function N4(){for(const e of M0.keys())e.style.removeProperty("translate");M0.clear()}function uj(){const e=l.gcOuverture>=0?Sv(ne()):null,t=e?D("lavisFond"):null;if(!e||!t){M0.size&&N4();return}const n=t.getBoundingClientRect();for(const o of Kn(lj)){let r=M0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},M0.set(o,r),md(N4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?Ch(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function fj(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ne(),n=bE(t);ij(e,n.x-j.origine.x,n.y-j.origine.y,t)}const dj=60,hj=5e3;let Pv="",hy=null,Sc=null,dr=null,et=null,Tv=null,uf=null,Dv="",$l=-1/0,py=-1/0,Aa=null,ff=!1,Q4=0,j4=0,G4=!1;const fo=[],zc=[];function my(){et&&(et.width=0),et=null,Tv=null,uf=null,Dv="",dr=null,Sc=null,Pv="",hy=null,$l=-1/0,py=-1/0,Aa=null,fo.length=0,zc.length=0}const pj=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function mj(){return pj()&&l.gcT>=Ge-dj?!0:(Pv&&my(),!1)}const gj=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function ME(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function z4(e,t,n){et||(et=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);et.width=Math.max(1,Math.ceil(e*o)),et.height=Math.max(1,Math.ceil(t*o));const r=et.getContext("2d");if(!r){et=null;return}r.setTransform(o,0,0,o,0,0),Tv=n.peindre(r),uf=n.teinte,Dv=ME(uf(e/2,t/2)),dr&&F$(dr,n.astres),$l=Ge-1,fo.length=0,zc.length=0}const Xt=new Float32Array(8),yj={};function bj(e,t){const n=dr,{i0:o,i1:r}=T$(n,$l,e);if($l=e,r<=o||!et)return;const s=et.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=eo(t);for(let a=o;a<r;a++){const c=n.ordre[a];FC(n,c,Xt),s.moveTo(Xt[0],Xt[1]);for(let y=2;y<8;y+=2)s.lineTo(Xt[y],Xt[y+1]);if(s.closePath(),!n.envol[c])continue;P$(n,c,Xt);const u=(Xt[0]+Xt[2]+Xt[4]+Xt[6])/4,f=(Xt[1]+Xt[3]+Xt[5]+Xt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Xt[y]-u,h[y+1]=Xt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=wo(u,f,d,{sorte:"ciel"},jo(D$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||fo.push({p:m,poly:h,couleur:ME(uf?uf(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function xj(e){let t=0;for(const r of fo)r.fin>e?fo[t++]=r:zc.push(r.p);fo.length=t;const n=m0.bouchee/q;let o=0;for(const r of zc)r.tb+r.T>e-n&&(zc[o++]=r);zc.length=o}function vj(e,t,n,o){G4||(md(my),G4=!0);const r=l.gcT;if((hy!==l.gcDefile||e!==Q4||t!==j4)&&(my(),hy=l.gcDefile,Q4=e,j4=t,Pv=`${e}x${t}`),!dr){if(Sc||(Sc=S$(e,t,fu(Ge),yj,vC(Ue.envol*Ue.densite),hj)),r>=Ge){for(let i=Sc.next();;i=Sc.next())if(i.done){dr=i.value;break}}else if(r!==py){py=r;const i=Sc.next();i.done&&(dr=i.value)}}return Aa=r,ff=o,r<Ge||!dr?{pouls:0,peint:!1}:r>br()&&!fo.length?(et&&(et.width=0),et=null,{pouls:L4(),peint:!0}):((!et&&r<=br()||et&&r<$l)&&z4(e,t,n()),!o&&et&&r>$l&&bj(Math.min(r,br()),t),xj(r),{pouls:L4(),peint:!0})}const Mj=[...as.echos,[0,Lo.opacite]],wj={x:0,y:0,e:0,rot:0,u:0,vers:0},pc=new Map;function Aj(e,t,n,o,r){const s=o.e*(1+as.etire*o.u*o.u)*n,i=o.e*(1-as.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function V4(e,t,n,o){const r=Aa;let s=0;for(const i of t){if(o&&(r-i.p.tb<as.echoDes*i.p.T||!jL(i.p)))continue;const a=GL(i.p,r-o*i.p.T,n.x,n.y,wj);a&&(s||e.beginPath(),Aj(e,i.poly,1,a,0),s++)}return s>0}function J4(){return!ff&&et?et:null}function Cj(e,t,n,o){const r=Aa??l.gcT;if(TO(e,t,n),et){const s=e.globalAlpha;ff&&(e.globalAlpha=s*(1-gj((r-Ge)/(br()-Ge)))),e.drawImage(et,0,0,et.width,et.height,0,0,t,n),e.globalAlpha=s}return o&&!ff&&fo.length&&kj(e,o),Tv}function kj(e,t){for(const s of pc.values())s.length=0;for(const s of fo){let i=pc.get(s.couleur);i||(i=[],pc.set(s.couleur,i)),i.push(s)}for(const[s,i]of pc)i.length||pc.delete(s);const n=Dv||fo[fo.length>>1].couleur,o=e.globalAlpha,r=a$();for(const[s,i]of Mj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){V4(e,fo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of pc)V4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function Lj(){return!dr||Aa===null?null:ff?Aa>=br():R$(dr,Aa)}const Ej={x:0,y:0,e:0,rot:0,u:0,vers:0},df=[...as.echos,[0,Lo.opacite]],W4=new WeakMap;function Sj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(m0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=DN(s.p))}return Math.min(m0.poulsMax,e+o*m0.pouls)}function Pj(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)qj(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/_e.palit;i<=0||(e.globalAlpha=i,E2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Dj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Jt((r-s.p.tb)*q/_e.efface);if(i<=0)continue;e.globalAlpha=i,E2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}jL(s.p);for(let i=0;i<df.length;i++){const[a,c]=df[i];if(a)continue;const u=GL(s.p,r-a*s.p.T,t.x,t.y,Ej);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){Bj(i,a>0,s,u,f);continue}e.globalAlpha=c,E2(e,s,u,f)}}Rj(e)}e.restore()}function Tj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<ol||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Jt((o-ol)/(QC-ol)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const Bv=df.map(()=>[new Map,new Map,new Map]),wE=new WeakMap;function Dj(){for(const e of Bv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function Bj(e,t,n,o,r){const s=$j(n),i=Ij(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=Bv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&wE.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+as.etire*o.u*o.u),d=o.e*(1-as.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,v=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-v*g+o.x+r,M*g+v*m+o.y)}}function Rj(e){for(let t=0;t<df.length;t++){const n=df[t][1],o=Bv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=xv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?wE.get(s):void 0;u&&(e.globalAlpha=n*ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=u,e.stroke())}}}}function E2(e,t,n,o){const r=n.e*(1+as.etire*n.u*n.u),s=n.e*(1-as.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=W4.get(t);i===void 0&&(i=SL(e.measureText(t.ch),t.corps,-t.h/2,t.h),W4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":QL(e,0,0,t.larg,t.couleur,1,Np.cueilli,t.bord??_e.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const S2=8,H4=new WeakMap,Hd=new Map,Fj=512;function $j(e){let t=H4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},H4.set(e,t)),t}function Ij(e,t,n){const o=Math.max(0,Math.min(S2-1,Math.floor(n*S2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=Hd.get(s),r===void 0){const i=o/(S2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,Hd.size>=Fj&&Hd.clear(),Hd.set(s,r)}t.crans[o]=r}return r}function qj(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/_e.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=DL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const Mt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],pe=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Lt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Go(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Bi(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const fl=1-Ut.part,Y4=Math.min(Ut.passage,Ut.part/2),R1={midi:fl/2,crepuscule:fl,minuit:fl+Ut.part/2},Yd=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:R1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:R1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:Mt(e.haut),bas:Mt(e.bas),encre:Mt(e.encre),soleil:Mt(e.soleil)}));function AE(e){let t=0;for(;t<Yd.length-2&&e>Yd[t+1].h;)t++;const n=Yd[t],o=Yd[t+1],r=Go((e-n.h)/(o.h-n.h));return{haut:pe(n.haut,o.haut,r),bas:pe(n.bas,o.bas,r),encre:pe(n.encre,o.encre,r),soleil:pe(n.soleil,o.soleil,r)}}function gd(e){return e<=fl?0:Math.min(Go((e-fl)/Y4),Go((1-e)/Y4))}const CE=Mt("#EEF1F5"),kE=Mt("#1E2947"),_j=pe(CE,kE,Ut.haut),Oj=pe(CE,kE,Ut.horizon),LE=Mt("#141A33");function Il(e,t,n,o=0){const r=Qj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:gy(r.haut,Uj,Tt.fonceHaut*o,Tt.encreCiel),bas:gy(r.bas,Nj,Tt.fonceBas*o,Tt.encreCiel),contraste:r.contraste*(1+.15*o)}}const Uj=Mt("#0F1426"),Nj=Mt("#232B45"),X4=Mt(H);function gy(e,t,n,o){if(K4(X4,pe(e,t,n))>=o)return pe(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;K4(X4,pe(e,t,a))>=o?r=a:s=a}return pe(e,t,r)}function EE(e){return gy(e,LE,Tt.nuee,Tt.encreMin)}function SE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:pe(e.haut,EE(e.haut),rF(t))}}function Qj(e,t,n){const o=AE(e),{trou:r}=t;let s=pe(o.haut,Mt("#F2D6CC"),n*ts.force),i=pe(o.bas,Mt("#F7E4DC"),n*ts.force*.8),a=pe(o.encre,Mt("#5C1A10"),n*ts.encre);s=pe(s,Mt("#D9D7CF"),r*.9),i=pe(i,Mt("#E6E4DD"),r*.7),a=pe(a,Mt("#0B0B07"),r);const c=gd(e),u=Pt.contraste*(1+.6*r)*(1-Rv(t))*(1+(Ut.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=pe(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,_j),bas:f(o.bas,i,Oj),encre:f(o.encre,a,LE),soleil:o.soleil,contraste:u,hautJour:s}}function F1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function K4(e,t){const n=F1(e),o=F1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const jj=AE(R1.midi).haut;function yy(e,t){const n=(F1(e.haut)+.05)/(F1(jj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Ut.suit*(1-Z4(o)/Z4(t))}function Z4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const PE=.28,Gj=.163;function TE(e){return 1-Ut.teinte*Math.min(1,Math.max(0,e))}function Er(){const e=Hf(),t=SE(Il(j.heure,{trou:0,defi:j.etats.defi},0,e),e),n=yy(t,PE)/TE(t.nuit);return Mt(Ye).map(o=>Math.min(255,Math.round(o*n)))}function zj(e,t){const n=((e+t)/Ut.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const bo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Vj(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Rv(e){const{paliDefi:t,paliDedale:n}=Pt;return e.defi*(t+(n-t)*(e.dedale??0))}const Fv=667,yd=375,DE=16,ha=Math.ceil(Math.max(DE,he.trait.long)*he.rouge.couchee*1.3)+4,BE=4,Jj=Math.max(DE,he.trait.long*1.5)+4;function Wj(e){return 1+he.profondeur*(e-.5)}const Hj=Math.ceil(he.gouttes*2*(1+he.rideaux.part)),by=10,$1=31,so=(()=>{const e=Bi($1),t=Bi($1+2);return Array.from({length:Hj},()=>{const n=he.trait.court+e()*(he.trait.long-he.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(he.plans-1,Math.floor(s*he.plans)),kz:Wj(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Yj(){const e=so.length,t=Bi($1+1),n=Bi($1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:RE(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function RE(e){return he.coups.tous*60*(.5+e())}const j={defile:0,image:0,heure:Pt.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Bi(Pt.graine+1),allure:Pt.allureCalme,largeur:Fv,hauteur:yd,pouvoirs:{bleu:0,rouge:0},pluie:Yj(),couloirs:O_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function xy(e=Date.now()){const t=e/1e3/Pt.duree;vy=My!==void 0?My:Xj()?R1.minuit:null,j.heure=vy??t%1,j.jours=Math.floor(t)%Ut.lunaison}let vy=null,My;function zie(e,t=Date.now()){My=e,xy(t)}function Xj(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function FE(e){const{monte:t,tient:n,retombe:o}=ts;return e<0?0:e<t?Go(e/t):e<t+n?1:1-Go((e-t-n)/o)}function Kj(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:K.active||K.injecting||l.injecting||Y5()?1:0,dedale:Y5()?1:0}}function Zj(){const e=j.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});j.vols.push({x:j.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function eG(e,t){const n=j.hauteur,o=bo[e],r=Iv(n)[e].pts,s=NE(t+j.defile*o.vit,qv(e,n))/(n/yd);return r[Math.min(r.length-1,Math.round(s/2))].y}function tG(){const e=j,t=Bi(Pt.graine+2+l.defisGagnes),n=dn.plan,o=[.7,1,1.4][n],r=e.largeur*dn.depuis,s=Math.ceil((dn.oiseaux-1)/2)*12*o,i=Array.from({length:dn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:eG(n+1,r-m*dn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Fv*(1-dn.depuis)+40+s),u=Math.round(dn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*dn.cime,duree:u,oiseaux:i}}function nG(e,t,n){const o=n-t.rang*dn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Go(r*3),c=dn.serre+(1-dn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(dn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Go(o/14)*Go((e.duree-o)/10)}}function oG(){const e=j;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ne()&&(e.feteAttente=dn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!tv()?tG():e.fete&&++e.fete.age>dn.etale+e.fete.duree&&(e.fete=null)}function rG(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:Pt.allureCalme}function sG(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function $E(e,t){return{lx:e+2*ha,ly:t+BE+Jj}}function IE(){const e=Math.min(2,j.largeur*j.hauteur/(Fv*yd));return Math.min(so.length,Math.round(he.gouttes*e*(1+eF())))}function iG(e){const t=e/he.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return he.penche+he.sautes*n}function wy(e,t){return Go((e-t*he.tour)/(1-he.tour))}function aG(){const e=j.pluie,t=he.coups.largeur*(.7+.6*e.alea());e.coups.push({x:j.largeur+ha+t*.5,w:t,a:he.coups.force*(.6+.4*e.alea()),v:he.coups.vitesse*(.8+.4*e.alea())})}function qE(e){let t=0;for(const n of j.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function _E(e){const t=he.rideaux.largeur,n=(e+j.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+j.image*7e-4)}function cG(e,t){let o=0;for(let r=0;r<48;r++)o+=_E(e+(r+.5)/48*t);return o/48}function P2(e){const t=(e+.5)/he.plans,n=he.profondeur;return{encre:Math.min(.95,he.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function OE(){return Math.min(so.length,Math.ceil(IE()*(1+he.rideaux.part))+by)}function lG(e){const t=j,n=t.pluie,o=1/(he.fondu*60),r=sG();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=iG(t.image),i=.55+.45*z8(),a=(Lx()-ee.penteMin)/(ee.penteMax-ee.penteMin),c=he.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=$E(t.largeur,t.hauteur),d=ne();!d&&--n.prochainCoup<=0&&(aG(),n.prochainCoup=RE(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ha)),d&&(n.coups=[]),n.rideau+=s*1.7+he.emport*e;const h=IE(),p=cG(-ha,u),m=d?0:he.flotte.ampleur*.55,g=Math.PI*2/(he.flotte.rythme*60),y=OE();for(let b=0;b<y;b++){const M=so[b],v=wy(t.pouvoirs.bleu,M.tour),A=wy(t.pouvoirs.rouge,M.tour)*(1-v),w=1-v-A,L=n.x[b]*u-ha,E=n.coups.length?qE(L):0,C=1.7*(1+2*he.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+he.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,F=w*C+A*i*T,B=w*(S-P*C)-A*i*c*T,$=w*(1+he.profondeur*(1.2*M.z-.6))+A,I=B+(v*he.bleu.remonte-$*he.emport)*e,R=n.x[b]+I/u,U=n.y[b]+F/f;n.x[b]=R-Math.floor(R),n.y[b]=U-Math.floor(U),n.bleu[b]=v,n.rouge[b]=A,n.couche[b]=F>.01?B/F:0;const O=he.rideaux.part*(_E(n.x[b]*u-ha)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+by/2-b)/by))}}function uG(){const e=j;e.image++;const t=1/(Pt.passage*60),n=Kj();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=ts.monte+ts.tient+ts.retombe&&(e.coupAge=-1)),e.allure+=(rG()-e.allure)*Pt.lissage;const o=e.allure*(1-Pt.freinDefi*e.etats.defi);e.defile+=o,e.heure=vy??e.heure+1/(Pt.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Ut.lunaison);const r=tv();ZR(gd(e.heure),e.largeur,e.defile,r),!ne()&&e.alea()<Pt.vols/3600&&!r&&Zj();for(const s of e.vols)s.x-=.35+o*bo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),oG(),lG(o),Q_(e.couloirs)}let $r=null;function $v(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function ew(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Xd=null;function Iv(e){if(Xd&&Xd.H===e)return Xd.plans;const t=Bi(Pt.graine),n=bo.map((o,r)=>{const s=Vj(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Xd={H:e,plans:n},n}const fG=14,dG=e=>(30+150*(1-Pt.brume))*(e/375),hG=()=>.06+.3*(1-Pt.brume);function pG(e){return 1+Pt.flou*e.flouMul*.5}function mG(e,t,n){const o=pG(e),r=$v(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])ew(i,a,h,0,n),i.fill();const c=fG,u=dG(n),f=hG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])ew(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function gG(e,t){if($r&&$r.W===e&&$r.H===t)return $r;const n=$v(e,t);if(!n)return null;let o=$r&&$r.H===t?$r.masques:null;if(!o){const r=Iv(t);o=[];for(let s=0;s<bo.length;s++){const i=mG(bo[s],r[s],t);if(!i)return null;o.push(i)}}return $r={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},$r}let Kd=null;function UE(e){if(Kd&&Kd.H===e)return Kd.m;const t=e/yd,n=Iv(e),o={vit:bo.map(r=>r.vit),periode:bo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Kd={H:e,m:o},o}function qv(e,t){return bo[e].periode*(t/yd)}const NE=(e,t)=>(e%t+t)%t;function dl(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=qv(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-NE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=Lt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let T2=null;const D2=new WeakMap;function QE(e){if(!D2.has(e)){if(!T2){const t=$v(160,160);if(!t)return null;const n=Bi(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);T2=t[0]}D2.set(e,e.createPattern(T2,"repeat"))}return D2.get(e)??null}const yG=Mt(Ei),bG=Mt(au);function jE(e,t,n,o){const r=j.pluie,s=OE(),{lx:i,ly:a}=$E(t,n),c=w=>r.x[w]*i-ha,u=w=>r.y[w]*a-BE,f=(w,L,E=1)=>{const C=c(w),P=u(w);e.moveTo(C,P),e.lineTo(C-r.couche[w]*L*E,P-L)},d=I_(),{x:h,y:p}=j.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,so[w].l*so[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=Jk();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-wy(y,so[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<he.plans;w++){const{encre:L,epaisseur:E}=P2(w);e.lineWidth=E,e.strokeStyle=Lt(o,L),e.beginPath();for(let C=0;C<s;C++){const P=so[C];P.plan===w&&b(C)===1&&g(C)&&!m(C)&&f(C,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=Lt(o,L*(1-d.k)),e.beginPath();for(let C=0;C<s;C++){const P=so[C];P.plan===w&&b(C)===1&&g(C)&&m(C)&&f(C,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const L=b(w);if(L<=0||L>=1||!g(w))continue;const E=so[w],{encre:C,epaisseur:P}=P2(E.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=Lt(o,C*L*S),e.beginPath(),f(w,E.l*E.kz,S),e.stroke())}if(j.pouvoirs.bleu<=0&&j.pouvoirs.rouge<=0)return;const M=pe(o,yG,he.pigment),v=pe(o,bG,he.pigment),A=he.bleu.point;e.strokeStyle=Lt(v,he.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,so[w].l);e.stroke(),e.fillStyle=Lt(M,he.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const L=c(w),E=u(w);e.moveTo(L+A,E),e.arc(L,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const L=r.bleu[w],E=r.rouge[w],C=b(w);if(C<=0||L===0&&E===0||(L===1||E===1)&&C===1)continue;const P=so[w],S=P2(P.plan),T=1-L-E,F=pe(pe(o,M,L),v,L<1?E/(1-L):0),B=C*(T*S.encre+L*he.bleu.encre+E*he.rouge.encre),$=P.l*(T*P.kz+E);$>.3&&(e.strokeStyle=Lt(F,B),e.lineWidth=T*S.epaisseur+L*.7+E*.9,e.beginPath(),f(w,$),e.stroke()),L>0&&(e.fillStyle=Lt(F,B),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*L),0,7),e.fill())}}function xG(e,t,n,o){const r=t.k;e.strokeStyle=Lt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=j.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function vG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=nG(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=Lt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function GE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/fl));return{sx:e*.72,sy:t*(.42-.22*o+.3*gd(n)),mx:e*.2,my:t*.2}}function MG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function wG(){return!!l.dlLab||tv()||l.gcOuverture>=0}function AG(){const e=ne()?0:FE(j.coupAge),t=Il(j.heure,j.etats,e,Hf());return[...t.bas,...t.encre,255*Rv(j.etats),...kO(l,Lj())]}function CG(e){return e<.7?Go(e/.7):Go((1-e)/.3)}function zE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function hl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=zE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,Lt(r,.55*Pt.brume*CG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function kG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),jE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function LG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=zE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),hl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function EG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=bo[n],d=j.defile*f.vit,h=pe(r,s,Math.min(1,i*f.prof));if(a){const A=iI(n,o);if(A<=0)return;dl(e,t,n,d,h,0,A),hl(e,f,c,u,r,A);return}const p=UE(u),m=u/Xg,g=sI(n,o,c,u,mO(p,n)*m);if(!g)return;if(g.sec){dl(e,t,n,d,h),hl(e,f,c,u,r);return}const y=xe.monts,b=pe(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=pe(r,s,Math.min(1,i*f.prof*(1+y.perle))),v={i:n,dec:d,per:qv(n,u),crete:A=>pO(p,n,A/m)*m,perle:M,grain:null};dl(e,t,n,d,b,0,1,A=>IO(A,c,u,{...v,grain:QE(A)},g)),hl(e,f,c,u,r,g.brume)}function VE(e,t,n,o,r,s,i,a){const c=j,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:v}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,Lt(g)),A.addColorStop(1,Lt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=gd(c.heure),{sx:L,sy:E,mx:C,my:P}=GE(n,o,c.heure);if(w<.99&&(e.fillStyle=Lt(pe(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(L,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Ut.lueur>0){const T=Ut.lueurPortee*p,F=e.createRadialGradient(C,P,6*p,C,P,T);for(let B=0;B<=8;B++)F.addColorStop(B/8,Lt(hf,.55*Ut.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=F,e.fillRect(C-T,P-T,T*2,T*2)}const S=pe(y,b,Math.min(1,v*1.7)*(1-d*.7));return e.fillStyle=Lt(pe(S,hf,m)),MG(e,C,P,16*p,zj(c.jours,c.heure)),e.fill(),Ag(e,n,o,u,p,1),dl(e,t,1,c.defile*.04,pe(y,b,Math.min(1,v*.35)),o*.7),dF(e,n,o,u,EE(g),a,c.defile,c.image),Z8(e,u,p,0,y,c.defile,f),A}const B2=8;function SG(e,t,n,o,r,s,i){const a=j,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=gd(a.heure),{sx:y,sy:b,mx:M,my:v}=GE(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,L=pe(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),C=pe(pe(f,d,Math.min(1,p*1.7)*(1-r*.7)),hf,c),P=Ut.lueurPortee*m;return{peindre:S=>VE(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const F=(Math.min(B2-1,Math.floor(Math.max(0,T/n)*B2))+.5)/B2;let B=pe(u,f,F);A>0&&Math.hypot(S-y,T-b)<A&&(B=pe(B,L,E));const $=Math.hypot(S-M,T-v);return c>.01&&Ut.lueur>0&&$<P&&(B=pe(B,hf,.55*Ut.lueur*c*Math.pow(1-$/P,2))),$<16*m&&(B=C),B},astres:{sx:y,sy:b,rs:A,mx:M,my:v,rl:w}}}function PG(e,t,n){if(t<1||n<1)return;const o=gG(t,n);if(!o)return;const r=j,s=ne(),{trou:i}=r.etats,a=Rv(r.etats),c=a/Pt.paliDedale,u=s?0:FE(r.coupAge),f=Hf(),d=Il(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=tU(n,r.defile,()=>UE(n),s),M=mj()?vj(t,n,()=>SG(o,t,n,u?Il(r.heure,r.etats,0,f):d,c,i,f),s):null,v=PO(e,t,n,r.origine,Sj(M?.pouls??0,s));if(v?.couvre){e.save(),DO(e,v,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Tt.defi*r.etats.defi),L=nF(w,A),E=M?.peint?Cj(e,t,n,v?.sphere??null)??e.createLinearGradient(0,0,0,n):VE(e,o,t,n,d,{lueurs:L,attenue:w},{ef:c,et:i},f),C=l.gcPhase==="retour"?Cs():null;for(let T=0;T<bo.length;T++){const F=bo[T];if(C!==null)EG(e,o,T,C,m,g,y,s);else if(!b)dl(e,o,T,r.defile*F.vit,pe(m,g,Math.min(1,y*F.prof))),hl(e,F,t,n,m);else if(!b.parti[T]){const $=pe(m,g,Math.min(1,y*F.prof)),{dec:I,opacite:R}=b,U=J4();dl(e,o,T,I[T],$,0,R[T],null,U),U?LG(e,o,F,m,R[T],U):hl(e,F,t,n,m,R[T])}const B=pe(m,g,Math.min(1,y*(F.prof+.25)));for(const $ of r.vols)$.plan===T&&xG(e,$,n,B);r.fete&&r.fete.plan===T&&vG(e,r.fete,pe(m,g,Math.min(1,y*(F.prof+.25)*dn.encre))),T===0?(Ag(e,t,n,L,A,.35),Z8(e,L,A,1,m,r.defile,w)):T===1&&Ag(e,t,n,L,A,.12)}const P=y/(1-a)*gn.encre;if(H_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:bo.map(T=>Lt(pe(m,g,Math.min(1,P*T.prof)))),image:r.image}),!s){const T=pe(pe(m,g,Math.min(1,y*1.8)),h1,.5*oF(L)),F=b?J4():null;F?Jk()<1&&kG(e,o,T,F):jE(e,t,n,T);const B=pe(m,g,Math.min(1,y/(1-a)*1.8));Y_(e,r.couloirs,r.origine.x,r.origine.y,$=>Lt(B,$))}const S=QE(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),v){Tj(e,s),Pj(e,v.sphere,s);const T=sv(l,s);HO(e,t,n,v.sphere,T),RO(e,v,t,n,Lt(g)),YO(e,t,n,v.sphere,T)}if(aj(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*ts.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*ts.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}C!==null&&v&&qO(e,t,n,C,p,m,hf,s,T=>BO(T,v,t,n)),e.restore()}const hf=Mt(Ye),De={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function hu(){return vR(l.smokeTimer,l.agite,l.penche)}function TG(e){const t=Math.abs(e),{min:n}=De.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function DG(e){const[t,n]=ER(e);return[t+De.recul,n*(1-De.recul/4)]}function BG(e){const t=hu(),[n,o]=e==="queue"?DG(t.queue):SR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function tw(e,t,n,o,r){const[s,i]=BG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function RG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),tw("queue",o.queue,De.vie,De.eventail,n);const r=TG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=De.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(De.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);tw(r.de,o.filPointe,i,a,n)}function ql(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function _v(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function JE(e){const t=De.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function WE(e){return 1-_v((ql(e)-JE(e))/De.bascule.fondu)}function HE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function FG(e){return _v(HE(e))}function $G(){const e=De.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=JE(n);if(ql(n)<o)continue;n.defait=!0;const r=n.large??De.eventail,s=e.chance*(r/De.eventail)*(n.dePointe?De.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Ov(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:De.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/De.eventail)*Math.max(e.col,YE(n))-i),a:Vp*(n.life/n.maxLife)*e.densite,fondu:De.bascule.fondu*n.maxLife,avance:(ql(n)-o)/De.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function IG(e){return Math.min(1,(e.debut??De.bascule.debut)+(e.avance??0)*De.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function qG(e){return j.pluie.coups.length?qE(e+(j.largeur-l.width)/2):0}function _G(){if(ne())return;const e=De.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?IG(n):ql(n),e.depart),r=qG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+De.coup.agite*r)*i*o,n.x-=De.coup.etire*r*o,n.bulle){const a=_v(HE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Ov(e){const t=e.large??De.eventail,n=e.dePointe?De.pointe.trait:De.trait;return(n+(t-n)*Math.pow(ql(e),De.courbe))*YE(e)*(1-De.bascule.amincit*(1-WE(e)))}function OG(e,t){const n=De.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function YE(e){const t=De.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(ql(e),t.depart)*(2*r-1)}function UG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const v=Math.hypot(b,M);v<1e-6?(b=-1,M=0):(b/=v,M/=v);const A=r[m],w=Ov(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Dt=Et;function XE(e,t){const n=Dt;Dt=e;const o=t();return Dt=n,o}function ir(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=wx(e),s=Ax(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Dt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Dt=h/n;const p=t();return l.birdX=f,l.birdY=d,Dt=h,p}function KE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return l1(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return l1(l.birdX,l.birdY,Dt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Dt+n)*(Dt+n)}function ZE(){const{birdX:e,birdY:t}=l,n=Dt*.7;return[[e,t],[e-Dt,t],[e+Dt,t],[e,t-Dt],[e,t+Dt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Uv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??ge,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of ZE())if(xg(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||xg(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function NG(e){const t=$8(e);for(const[n,o]of ZE())if(xg(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Nv(e){return Jf(e,l.height).some(([t,n,o,r])=>l1(l.birdX,l.birdY,Dt,t,n,o-t,r-n))}function nw(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Dt+t)*(Dt+t)}function QG(e,t){return l1(l.birdX,l.birdY,Dt,e.x-t,(e.y??0)-t,t*2,t*2)}function eS(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??ge;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Fe()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Fe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function jG(){_i("ramassable");const e=l.width+22;l.relic={x:e,y:eS(e,13),s:13,bob:0,rot:0}}function GG(){_i("ramassable");const e=l.width+22;l.braise={x:e,y:eS(e,11),s:11,bob:0,rot:0}}const Ay={taille:15,pousse:2.4};function zG(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<Ay.taille}function VG(e){if(!ir(e,()=>KE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Et+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||ds(e),e.vx0=r*Ay.pousse,e.vy0=s*Ay.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function JG(){if(l.svPhase==="none"){vx(l)||(l.svTimer--,l.svTimer<=0&&WG());return}l.svT++,l.svPhase==="salve"&&l.svT>=hn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=hn.repit&&(l.svPhase="none",l.svT=0,zf(l,"sv"))}function WG(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,ec(),Zp()}function HG(){return l.svPhase==="repit"}function YG(e){return Math.max(hn.intervalleMin,Math.round(e/hn.cadence))}function XG(){return Math.max(hn.mecheMin,hC(Hn(hn.pres,hn.loin)))}function KG(e){const t=e<hn.carrees,n=t?e/hn.carrees:(e-hn.carrees)/(1-hn.carrees),o=n<hn.gigognes?"gigogne":n<hn.gigognes+hn.muettes?"muette":"simple";return{carree:t,variante:o}}function ZG(e,t,n,o,r=hn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function ez(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const ow={meche:XG,hauteur:(e,t)=>ZG(e,ez(),t,l.height-t)};function tz(){_i("decor");const{carree:e,variante:t}=KG(Fe());e?yh(t,ow):gh(t,ow)}function nz(){l.bouOn=!1,l.bouT=0,l.bouPh=0,QR()}function oz(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=ee.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function tS(){jx()&&oz()}function Cy(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function rz(e){return XE(ee.r,()=>ir(e,()=>e.t==="gate"?Uv(e):Nv(e)))}function nS(e){const t=e.w??ge,n=V(l.birdX,e.x,e.x+t),o=e.t==="couloir"?Jf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=V(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Qv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:rB})}function sz(e){const[t,n]=nS(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},kx(Math.atan2(n-l.birdY,t-l.birdX),.75),J0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function iz(e,t){const n=e.w??ge,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(HC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function oS(e,t){const[n,o]=nS(e),r=t.length;e.t==="couloir"?Ug(e,t):iz(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(ee.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),N3(a.x,a.y??0),N3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;J0(n,o,s,0,1),kx(Math.atan2(o-l.birdY,n-l.birdX),1),Ex(n,o,ee.trophMur),Qv(ee.ptsMur,n,o)}function az(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||ds(e),e.tnTouche=1,e.vx0=t*ee.push,e.vy0=n*ee.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*ee.r,s=l.birdY+n*ee.r,i=!e.bouCompte&&e.bouLife===void 0;kx(Math.atan2(n,t),i?.6:.25),J0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,Ex(r,s,ee.trophObjet),Qv(ee.ptsObjet,r,s))}function cz(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||fs(t)||Lr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&rz(t)&&sz(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=ee.r+Cy(t);r>=s||az(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function lz(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function uz(){const e=OR().length,t=Math.min(ee.popRMax,ee.popR0+ee.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||fs(o)||Lr(o)||!lz(o))continue;if(o.t==="couloir"||o.t==="gate"){XE(t,()=>ir(o,()=>o.t==="gate"?Uv(o):Nv(o)))&&oS(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+Cy(o))continue;if(i<t*ee.popDetruit){o.dead=!0,J0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(Ex(o.x,o.y??0,ee.trophObjet),Qv(ee.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||ds(o),o.tnTouche=1;const a=1-i/(t+Cy(o));o.vx0=r/i*ee.push*(.8+.9*a),o.vy0=s/i*ee.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,ee.popRepit),Sx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;J0(l.birdX+Math.cos(r)*ee.r,l.birdY+Math.sin(r)*ee.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/ee.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function fz(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,Sx(.4)):(l.bouPh+=ee.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/ee.dur),cz(),l.bouT<=0&&(l.bouOn=!1,uz())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=ee.fisDur&&oS(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));NR()}function dz(){l.slowWave=Ot.dur,l.slowGraine=Math.random()}function _l(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function I1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=Ot,a=l.height,c=_l(e/i)*_l((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function rS(e){const{veines:t,veineL:n}=Ot,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function sS(){return Ot.dur-l.slowWave}const hz=new Set(["mote","dislo","bcercle","betoile","batt"]);function iS(e,t,n,o){return _l((l.width-e)/n)*_l(t/o)}function pz(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||hz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of Ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??ge),a=iS(o.x,i,Ot.ecluseAmont,Ot.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??ge,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=rw(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=xa(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:rw(r,i,c)})}return{ecluses:t,cailloux:n}}function rw(e,t,n){const o=n+Ot.caillouPad;return iS(e,t,o*Ot.caillouAmont,o*Ot.caillouAval)}function ky(e,t,n,o,r){return e<t?_l(1-(t-e)/o):e>n?_l(1-(e-n)/r):1}function Ly(e,t,n){const o=Ot;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*ky(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*ky(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:jv(t,r,n)}}function mz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,Ot.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function jv(e,t,n){const o=Ot;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-ky(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function aS(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=Ot,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function gz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=Ot,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function yz(e){const{seedRate:t,moteMax:n,seedSpeed:o}=Ot,r=gz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=sS();let p=f;for(let b=0;b<3;b++)p=f-I1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+I1(p,u,h),y=Ly(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:aS(rS(p),m,h)*jv(u,f+y.y-g,e)})}}function bz(e,t){const{caillouPousse:n,caillouPousseR:o}=Ot;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function xz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=Ot,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=sS();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=rS(g.ligne),b=Ly(g.ligne+I1(g.ligne,g.hx,m),g.hx,t),M=mz(h*(u+(f-u)*y)*b.vite,p,b.serre),v=M.u;let A=g.hx+v,w=g.x+v;const L=A>l.width;L&&(A-=l.width,w-=l.width);const C=Ly(g.ligne+I1(g.ligne,A,m),A,t).y-g.hy,P=L?C:Math.max(-2,Math.min(Ot.glisse,C));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=aS(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,T=g.y-l.birdY,F=S*S+T*T;if(e&&F<d&&F>.01){const B=Math.sqrt(F),$=(1-B/r)*s;g.vx+=S/B*$,g.vy+=T/B*$}e&&bz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=jv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function vz(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=pz();e&&(yz(t),l.slowWave--),xz(e,t)}const cS=Math.PI/180;function Oo(e,t=0,n=1){return e<t?t:e>n?n:e}function sw(e){const t=Oo(e);return t*t*(3-2*t)}function bm(e=We.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=Vt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return Oo(1-(o-n)/Math.max(1,r-n))*t.fade}function Mz(e){return We.loin*Math.pow(We.pres/We.loin,Oo(e))}function lS(){if(l.apercu)return 0;if(l.tnPhase==="warn")return We.pressent*Math.min(1,l.tnWarn/dh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(We.pressent+(1-We.pressent)*bm())}function uS(e=!1){return e?lS():l.peur.effroi}function wz(e,t,n=!1){const o=uS(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+Vt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return fS(e,t,a/u,c/u,o)}function fS(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const w0=["Non","!"],q1=.3,dS=5,hS=3.5,pS=ux,hr=3,iw=56,aw=20;function Ey(e,t,n,o){return e*(t+n+o*q1)+Math.max(0,e-1)*2*o*q1}function Az(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*q1,i:1}),s+=t+n+3*o*q1;return r}function mS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function cw(e){if(Math.cos(e)<-.9)return!1;const t=pS+mS(e,iw,aw)+We.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=hr+iw/2,s=hr+aw/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function Cz(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*We.eventail*cS;let c=a;if(!cw(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&cw(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function kz(e=Math.random){const{peur:t}=l;t.effroi+=(lS()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=bm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/Mz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<We.maxi&&Cz(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<We.duree)}}function Lz(e,t,n,o){const r=Oo(e.age/We.duree),s=1+We.grossit*e.p,i=We.corps*s,a=t*s+2*dS,c=i+2*hS,u=1-Math.pow(1-r,3),f=sw(e.age/5),d=pS+mS(e.a,a,c)*f+We.elan*e.loin*u;return{x:Oo(e.x+Math.cos(e.a)*d,hr+a/2,n-hr-a/2),y:Oo(e.y+Math.sin(e.a)*d,hr+c/2,o-hr-c/2),l:a,h:c,corps:i,echelle:f*(1+We.rebond*Math.sin(Math.PI*Oo(e.age/11))),rot:e.penche*We.penche*cS*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-sw((r-.6)/.4))}}function Ez(e){return e<=0?0:e<.34?1:e<.67?2:3}function gS(e,t,n,o){const r=We.corps+2*hS,s=t-18-r<hr,i=e+12+n>o-hr;return{x:Oo(i?e-12-n/2:e+12+n/2,hr+n/2,o-hr-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const Sz=dS;function Pz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=Oo(r-c-5,0,7);if(u<1.5)return null;const f=a?Oo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:Oo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function pf(e,t=0,n=1){return e<t?t:e>n?n:e}function R2(e){const t=pf(e);return t*t*(3-2*t)}function Tz(){return l.injecting||l.dlLock?0:bm(It.portee)}function Dz(e){return It.videLoin*Math.pow(It.videPres/It.videLoin,pf(e))}function Bz(e){return It.cadLoin*Math.pow(It.cadPres/It.cadLoin,pf(e))}function Rz(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(Vt()*1.5,r-ux),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Fz(){return Math.floor(It.plafond*l.avale.entree)}function $z(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=Tz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=Fz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Dz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=It.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/Bz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<It.maxi&&(n.charge=Math.max(0,n.charge-1),Rz(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<It.chute)}function Iz(e){const t=pf(e.age/It.chute),n=Vt()*sn.dessin*.7,o=It.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+It.tours*2*Math.PI*Math.pow(r,1.2),a=R2(e.age/5)*(1+.3*Math.sin(Math.PI*pf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=ux+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:It.corps*(1+It.grossit*e.q),echelle:a*(1-.85*R2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-R2((t-.82)/.18)}}function yS(e){return`−${e}`}function qz(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-It.corps,o),texte:yS(t.perdu)}}function Gv(e,t=0,n=1){return e<t?t:e>n?n:e}function bS(){return Vt()*sn.dessin*1.3}function _z(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=bS()+jn.plein,o=Math.max(n+1,jn.portee*Vt());return Math.pow(Gv(1-(t-n)/(o-n)),jn.monte)*e.fade}function Oz(e){const t=l.happe;t.age++;const n=_z(),o=n>t.e,r=o?jn.tension:jn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-jn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Gv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Uz=-3;function Nz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Uz,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),jn.partie)*Math.min(1,y/8);let M=o*jn.longueur*b;if(M>0){const w=Math.max(0,r-s-jn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*jn.pince*f*b*(.4+.6*Gv(M/10));return A-=jn.courbe*M*M/28,a||(A+=jn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function Qz(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Nz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:bS(),age:o.age,reduit:t})}const jz=9;function Gz(){l.serieAge=0,QI()}function zz(){l.smoke.push({x:l.birdX-jz,y:l.birdY,vx:-1.6,vy:0,life:Pe.vie,maxLife:Pe.vie,r0:Pe.taille,a:Pe.encre,derive:Pe.emporte,gonfle:Pe.taille*Pe.gonfle,porte:!0})}function Vz(){const e=l.serieAge;e<0||(e%o2.ecart===0&&zz(),l.serieAge=e+1>(o2.bouffees-1)*o2.ecart?-1:e+1)}function Jz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Wz(e){const t=(e%on.cadence+on.cadence)%on.cadence/on.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Hz(e){return 1+on.ampleur*Wz(e)}const lw=8;function Yz(e){const t=[];for(const n of[0,on.anneau*on.second]){const o=(e-n)/on.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:lw+(on.rayon-lw)*r,encre:on.encre*(1-Jz(o)),trait:on.trait*(1-.6*o)})}return t}const Xz=Math.ceil(on.anneau*(1+on.second));function xS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const uw=8;function Kz(e){const t=e/Vn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:uw+(Vn.rayon-uw)*n,encre:Vn.encre*(1-xS(t)),trait:Vn.trait*(1-.6*t)}}function Zz(e){return e<0||e>=Vn.rentre?null:xS(e/Vn.rentre)}function eV(e){return e>=Vn.yeuxApres&&e<Vn.yeuxApres+Vn.yeux}const tV=Math.max(Vn.anneau,Xz,Vn.rentre,Vn.yeuxApres+Vn.yeux);function F2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function vS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=n1;if(e<t){const g=F2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*F2(h),a:f*(h<d?1:1-F2((h-d)/(1-d)))}}function nV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function oV(){if(nV())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Pc=[];function rV(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function MS(){const e=l.coeursPerdus;for(;Pc.length>e.length;)Pc.shift()?.remove();for(;Pc.length<e.length;)Pc.push(rV());e.forEach((t,n)=>{const o=vS(t.age),r=Pc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function sV(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>n1.elan&&(t.glisse+=n1.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>vS(t.age)!==null)}(Pc.length||l.coeursPerdus.length)&&MS()}function zv(){l.coeursPerdus=[],MS(),BF()}const iV=8;function wS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>iV,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const v=p/2,A=v*v;for(let w=Math.max(0,Math.floor(g-v));w<=Math.min(n-1,Math.ceil(g+v));w++)for(let L=Math.max(0,Math.floor(m-v));L<=Math.min(t-1,Math.ceil(m+v));L++){const E=w*t+L;(L-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const v=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(v/2),L=g-Math.floor(A/2);for(let E=Math.max(0,L);E<Math.min(n,L+A);E++)for(let C=Math.max(0,w);C<Math.min(t,w+v);C++){const P=E*t+C;c(P)&&(a[P]=y,b.push(P))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,v=-1/0;for(const C of h){const P=C%t,S=Math.floor(C/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>v&&(v=S)}const A=h.length||1,w=m/A+.5,L=g/A+.5;let E=0;for(const C of h){const P=Math.hypot(C%t+.5-w,Math.floor(C/t)+.5-L);P>E&&(E=P)}return{pixels:h,cx:w,cy:L,rayon:E+.5,x0:y,y0:b,x1:M,y1:v,long:f[p]??!1}});return{proprio:a,morceaux:d}}function aV(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const cV=2;function AS(e,t=1024){const n=cV,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function lV(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function Sy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(lV(e,t,n,o,r)),i.putImageData(a,0,0),s}function CS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const Eh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function uV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-ze.lancer*(1-Math.exp(-r/ze.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=Eh(1-o/ze.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(Eh(o/.14),Eh((1-o)/.45))}}function kS(e){return e*ze.ecart}function fV(e){return kS(Math.max(0,e-1))+ze.effrite+ze.vie[1]}const dV={cote:40,haut:220,bas:20};function $2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const _1=new Set;function hV(){for(const e of _1)e.boucle.stop(),e.cv.remove();_1.clear()}function pV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function LS(e,t,n){if(pV())return!1;const o=PL(e,dV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=wS(a,i,o.ch,f,{forme:"rond",petite:ze.petite*s,grande:ze.grande*s},Math.random),h=CS(a,i,f,o);if(!h||!d.length)return!1;const p=AS(d),m=Sy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const F=S.cx/s,B=S.cy/s,$=aV(S.cy,o.lignes),I=o.lignes[$],R=I?(I.haut+I.bas)/2/s:B,U=(o.gauche+o.droite)/2/s,O=Math.atan2(B-R,F-U)+(Math.random()-.5)*.8,J=ze.eclat[0]+Math.random()*(ze.eclat[1]-ze.eclat[0]),W=Math.max(1.2,2*S.rayon/s),Z=Eh((W-ze.petite)/Math.max(.5,ze.grande-ze.petite));g.push({b:{x:F,y:B,d:W,depart:kS($)+Math.random()*ze.effrite,vie:ze.vie[0]+Math.random()*(ze.vie[1]-ze.vie[0]),ex:Math.cos(O)*J,ey:Math.sin(O)*J,vitesse:ze.montee*(.7+.6*Z)*(.85+.3*Math.random()),balance:ze.balance*(.5+.5*Z)*(.7+.6*Math.random()),rythme:ze.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=mn($2("--muted"),ze.cerne.gris),M=mn($2("--bad"),ze.cerne.faux),v=$2("--surface"),A=mn(v,ze.reflet),w=mn(v,0),L=fV(o.lignes.length);let E=0;const C=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:F,faux:B}of g){const $=uV(S,E);if(!$)continue;const I=S.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const J=T.x1-T.x0+1,W=T.y1-T.y0+1,Z=J/s*$.s,te=W/s*$.s;r.drawImage(m,F.x,F.y,J,W,$.x+(T.x0/s-S.x)*$.s,$.y+(T.y0/s-S.y)*$.s,Z,te)}if(y(T)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const R=$.x-.36*I,U=$.y-.4*I,O=r.createRadialGradient(R,U,0,R,U,I*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Ui({step(){E+=1e3/Zn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<L?!0:(P.boucle.stop(),P.cv.remove(),_1.delete(P),!1)},draw:C}),TL(o,n),C(),_1.add(P),P.boucle.start(),!0}let Ae=null,ES=null,xm=0,Ys=0,vm=!1,O1=1,Py=[],Sh=0;const SS=560,PS=320,mV=SS+PS,TS=1e3;function mf(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function gV(e,t){$S(),xm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();ES=o,Ae=document.createElement("div"),Ae.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=El(t),s.style.setProperty("--mult-l",`${xV(t)}ch`),Ae.append(r,s),Ae.classList.add("descente"),t>1&&Ae.classList.add("withmult","porte");const i=Ae;setTimeout(()=>i.classList.remove("descente"),e1.descente+100),document.body.appendChild(Ae);const a=Ae.getBoundingClientRect().width;mf(Ae,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function yV(){return Ae}function DS(e,t){Ae&&(Ae.classList.add("en-paire"),mf(Ae,e,t))}function bV(e){if(!Ae)return;const t=e.getBoundingClientRect();t.width>0&&DS(t.left+t.width/2,t.top)}function xV(e){return Math.max(El(Math.max(1,e)).length,...ek.map(t=>El(t).length))}function vV(e){if(!Ae)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();Ae.offsetWidth,mf(Ae,n.left+n.width/2,n.top)}function MV(){return ES}function wV(){Ae?.classList.add("withmult")}function BS(e){if(vm){O1=e;return}const t=Ae,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=El(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!Mm()&&(n.offsetWidth,n.classList.add("saut"))}const RS=840;function Mm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function AV(e){Vv(),Ae&&(vm=!0,Py=[setTimeout(()=>Jv(e,!0),e1.descente+e1.lecture)])}function Vv(){for(const e of Py)clearTimeout(e);Py=[],vm=!1,O1=1}function CV(e){FS(e),Vv();const t=Ae,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(Jv(e),!0)}function Jv(e,t=!1){const n=Ae,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++Sh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(Ae!==n||r!==Sh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),vm=!1;const f=O1;O1=1,f>1&&BS(f)};if(Mm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(Ae!==n||r!==Sh)return;const f=Math.min(1,(performance.now()-c)/RS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function kV(){Ae?.classList.add("acquis")}function FS(e){xm=Math.max(0,Math.floor(e))}const LV=620;function EV(e){const t=Ae,n=t?.querySelector("b");if(!t||!n)return;const o=W6(xm,e),r=parseInt(n.textContent??"",10)||0;if(Ys&&cancelAnimationFrame(Ys),Ys=0,Mm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),fw(n,{nombre:5,retard:80,teinte:"faux"}),fw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(Ae!==t)return;const a=Math.min(1,(performance.now()-s)/LV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Ys=a<1?requestAnimationFrame(i):0};Ys=requestAnimationFrame(i)}function SV(e){const t=Ae?.querySelector("b");t&&(t.textContent=String(e))}const In={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function fw(e,t={}){if(Mm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??In.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=In.min+Math.pow(Math.random(),1.6)*(In.max-In.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=In.eclatMin+Math.random()*(In.eclatMax-In.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-(In.monteeMin+Math.random()*(In.monteeMax-In.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*In.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*In.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+In.etalement+50)}}function PV(){if(!Ae)return;const e=Ae;Ae=null,LS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},TS)}function $S(){Ys&&cancelAnimationFrame(Ys),Ys=0,Vv(),Sh++,xm=0,Ae&&(Ae.remove(),Ae=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function TV(e){if(!Ae){e();return}const t=Ae;Ae=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,mf(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,mf(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},PS)},SS)}const at={setMult:BS,start:gV,toEl:vV,origine:MV,showMult:wV,porterFerveur:AV,valider:CV,fondre:Jv,miser:FS,entamer:EV,acquire:kV,setValue:SV,bloc:yV,placer:DS,suivre:bV,evaporate:PV,kill:$S,home:TV};function IS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function dw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const qS=e=>Math.min(5,Math.max(1,e));function _S(e){return Qf(Math.round(qS(e.p)))}function OS(e){return e.mode==="ressort"?e.cible:_S(e)}function DV(e,t,n){e.v=t,e.cible=Qf(Math.round(qS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function BV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function wm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const hw=4;function RV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/hw;for(let i=0;i<hw;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(wm(e,e.cible),!1):!0}function FV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const $V=1/60;let Qe=IS(),Ty=null,A0=!1,gf=!1,Dy=1,Am=0,By=[],US=()=>{},Vc=null,I2=0,pw=0,mc=1,$s=[],pr=0;function Wv(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Hv=()=>Am*nt.repere,C0=()=>nt.ecart;function IV(e){ie(e),By=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),By.push({el:n,u:t})}}function qV(){const e=D("tiLuCorps");e&&!Wv()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(nt.vibre)}catch{}}function NS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=b0(e)),n&&(n.textContent=El(X0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${b0(e)}, mise ${El(X0(e))}`)}function yf(){const e=Hv();for(const n of By){const o=FV(n.u,Qe.p,nt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/nt.fondu),i=e-o.y*C0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=_S(Qe);t!==Dy&&(Dy=t,NS(t),qV(),US(t))}function Ph(){Ty??=Ui({step:()=>RV(Qe,$V,nt.raideur,nt.amorti),draw:yf}),Ty.start()}function Ry(e){if(DV(Qe,e,nt.elan),Wv()){wm(Qe,Qe.cible),yf();return}Ph()}function _V(e,t){const n=e-t.getBoundingClientRect().top,o=nt.rayon,r=Math.max(-1,Math.min(1,(Hv()-n)/(o*C0())));return Qf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function OV(e){e.addEventListener("pointerdown",n=>{if(!(!A0||gf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}Vc=n.pointerId,Qe.mode="tire",Qe.v=0,mc=Qe.p,I2=pw=n.clientY,$s=[{t:n.timeStamp,y:n.clientY}],Ph()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==Vc||Qe.mode!=="tire")return;const o=n.clientY-I2;for(I2=n.clientY,mc+=o*nt.sensibilite/C0(),Qe.p=dw(mc,nt.elastique),$s.push({t:n.timeStamp,y:n.clientY});$s.length>2&&n.timeStamp-($s[0]?.t??0)>100;)$s.shift()});const t=n=>{if(n.pointerId!==Vc||(Vc=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-pw)<4){BV(Qe,_V(n.clientY,e)),Wv()?(wm(Qe,Qe.cible),yf()):Ph();return}const o=$s[0],r=$s[$s.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Ry(s*nt.sensibilite/C0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{A0&&(Am=e.clientHeight,QS(),yf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!A0||gf)return;Qe.mode!=="tire"&&(mc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;mc-=o*nt.molette/C0(),Qe.p=dw(mc,nt.elastique),Ph(),pr&&clearTimeout(pr),pr=setTimeout(()=>{pr=0,Ry(0)},130)},{passive:!1})}let mw=!1;function QS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${nt.largeur}px`),t("--repere",`${Hv()}px`),t("--lu-echelle",String(nt.badge)),t("--cran-echelle",String(nt.cranEchelle)),t("--cran-ms",`${nt.cranMs}ms`),t("--jouer-d",`${nt.bouton}px`),t("--jouer-y",`${Am*nt.boutonHaut}px`),t("--jouer-bord",`${nt.boutonBord}px`)}function UV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(mw||(mw=!0,OV(t)),US=e,Am=t.clientHeight,QS(),IV(n),Qe=IS(1),Dy=1,gf=!1,A0=!0,NS(1),yf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function NV(){pr&&(clearTimeout(pr),pr=0),Qe.mode==="tire"&&Ry(0),gf=!0,Vc=null;const e=OS(Qe);return D("tiRoulette")?.classList.add("valide"),e}function QV(){return OS(Qe)}function jV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function jS(){A0=!1,gf=!1,Vc=null,pr&&clearTimeout(pr),pr=0,Ty?.stop(),wm(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const fe=Wn.vitrail,$e=fB,Ri=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Po=(e,[t,n])=>Ri((e-t)/(n-t)),zo=e=>{const t=Ri(e);return t*t*(3-2*t)},U1=e=>{const t=Ri(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Fy=e=>1-(1-Ri(e))**3;function q2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function GV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ri(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const pa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function zV(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const gw=(1+Math.sqrt(5))/2,VV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-gw,gw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),bi=e=>VV[e],Yv=(()=>{const e=(r,s)=>{const i=bi(r),a=bi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function GS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const Tc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Fo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Jr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],N1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],zS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],k0=e=>Jr(e,1/(Math.hypot(...e)||1));function yw(e,t,n,o){const r=Tc(e,t),s=Math.cos(o),i=Math.sin(o);return Fo(t,Fo(Fo(Jr(r,s),Jr(zS(n,r),i)),Jr(n,N1(n,r)*(1-s))))}function $y(e,t){const[n,o,r]=Yv[e],s=[bi(n),bi(o),bi(r)].map(c=>GS(c,t.a)),i=k0(Fo(Fo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function JV(e,t,n,o,r,s){const i=$e.petale,[a,c,u]=Yv[e],[f,d,h]=[bi(a),bi(c),bi(u)].map(O=>GS(O,t.a)),p=(O,J)=>{const W=Jr(Fo(O,J),.5);return Jr(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,J,W)=>{const Z=k0(zS(Tc(J,O),Tc(W,O)));return N1(Z,Fo(Fo(O,J),W))<0?Jr(Z,-1):Z},v=Math.floor(pa(e+.5)*3)%3,[A,w,L]=v===0?[f,d,h]:v===1?[d,h,f]:[h,f,d],E=k0(Tc(w,A)),C=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*pa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*pa(e+.8)));let P=i.angle*o+C;Math.hypot(...yw(L,A,E,.1))<Math.hypot(...L)&&(P=-P);const S=O=>{const J=Tc(O,A),W=Tc(J,Jr(E,N1(J,E)));return yw(Fo(O,Jr(W,i.pointe*s+i.effile*o)),A,E,P)},[T,F,B,$,I,R]=[f,d,h,m,g,y].map(S),U=(O,J,W)=>({pts:[b(O),b(J),b(W)],n:M(O,J,W)});return{faces:[U(T,$,R),U($,F,I),U(R,I,B),U($,I,R)],bord:[T,$,F,I,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:k0(Fo(Fo(f,d),h))}}function VS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function bw(e){return 1-(1-zo(Po(Math.min(e,fe.monte[1]),fe.monte)))**1.65}function pu(e,t){const n=bw(t),o=1-n,r=Math.min(t,fe.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:fe.rayonLache+(e.rayon-fe.rayonLache)*U1(Po(t,fe.serre)),sx:1,sy:1,a:.03*r+2.4*bw(r)}}function xw(e,t){if(t<0||t>=fe.casse)return null;const n=pu(e,t);return{x:n.cx,y:n.cy,r:n.r}}function vw(e,t){const n=pu(e,t);return[n.cx,n.cy]}const Cm=e=>e-fe.pose[0];function Iy(e){const t=Cm(e);if(t<=0)return 0;const n=e-(fe.casse-2*$e.souffle.periode);return zo(t/$e.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/$e.souffle.periode))}function WV(e,t){const n=Cm(t),o=n<=0?0:zo(n/$e.murmure.entree);let r=0,s=0,i=0;for(const a of $e.murmure.vagues){const c=a.tour*n+a.ph,u=k0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=N1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=$e.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function HV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function YV(e,t){const n=t1,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function XV(e,t){const n=fe.escortes,[o,r]=e.p0,s=YV(n,t),i={...pu(e,fe.pose[1]),cx:o,cy:r,r:fe.rayonLache},a=c=>{const u=$y(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Yv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:fe.pose[0]+(fe.pose[1]-fe.pose[0])*u/(n-1),col:s[u]}))}function JS(e,t,n,o){const r=Cm(o),s=zo((o-t.arrivee)/12),i=.42+.58*U1(Po(o,fe.ferme)),a=Fy((o-t.arrivee)/$e.nait),c=($e.petale.min+(1-$e.petale.min)*Iy(o))*s,u=JV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=WV(u.n,o),m=1+($e.souffle.ampl*Iy(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*$e.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*$e.retrait*i*a+p*s*n.r*n.sy];if(e){const y=zo(r/$e.chaos.entree)*s;u.faces.forEach((b,M)=>{const v=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*pa(A))+6.28*pa(A+.3))+.4*Math.sin(r*(.11+.05*pa(A+.7))+6.28*pa(A+.9)),L=Math.max(0,w-$e.chaos.seuil)/(1-$e.chaos.seuil)*y*$e.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let C=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(C,P)<.5)&&(C=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(C,P)||1,T=C/S*L,F=P/S*L;(v?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const $=g(B);return[$[0]+T,$[1]+F]}),col:t.col,a:Ri(2*a),dos:v})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function KV(e,t,n){const o={dos:[],devant:[]};if(n>=fe.casse||!e.escortes.length)return o;const r=pu(t,n);for(const s of e.escortes)n>=s.arrivee&&JS(o,s,r,n);return o}function ZV(e,t,n){const o=fe.casse-1,r=pu(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=JS(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function eJ(e){const t=$e.feuille;e.t++;const n=zo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=$e.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function WS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function tJ(e,t){const n=$e.rond;e.touche&&(e.x-=e.vent*zo(e.t/45));const o=WS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],L=o[(A+1)%r];o.push([(w[0]+L[0])/2,(w[1]+L[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,v=d*u+g*p;e.spin+=n.rotation*n.spin*(y*v-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function nJ(e,t,n,o){const r=Cm(n);if(n>=fe.casse||r<=10)return;const s=$e.miette,i=n-(fe.casse-2*$e.souffle.periode);let a=r%s.cadence===0?1:0;if(i%$e.souffle.periode===$e.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=pu(t,n),u=1+$e.souffle.ampl*Iy(n),f=e.escortes.filter(d=>n>=d.arrivee&&$y(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=$y(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function oJ(e,t,n,o,r){Number.isFinite(o)&&nJ(e,n,o,r),o===fe.casse&&e.escortes.length&&ZV(e,n,r);for(const i of e.feuilles)eJ(i),e.rond&&tJ(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=$e.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function rJ(e,t){const n=[];for(const o of e.feuilles){const r=WS(o).flat(),s=GV(o.teinte,o.col,zo(o.t/20));n.push({pts:r,col:s,a:Ri((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:zV(o.x,o.y,o.s,o.rot),col:o.col,a:Ri((t.hauteur-6-o.y)/40)});return n}function sJ(e,t,n,o){const r=VS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<fe.casse){if([s.cx,s.cy]=vw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<fe.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<fe.monte[0]?[0,0]:[-.3,-.9],s.peur=t<fe.monte[0]?.35*Po(t,[0,fe.ferme[1]]):0,t>=fe.monte[0]&&t<fe.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*Po(t,[fe.monte[0],fe.arret[0]]))),t>=fe.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=fe.elan[0]){const b=U1(Po(t,fe.elan));s.th=n.th+q2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),v=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*v],w=[A[0]-M*4*b-v*6*b,A[1]-v*4*b+M*6*b];let L=w;if(t>=fe.touche[0]){const E=Fy(Po(t+1,fe.touche));L=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=fe.touche[1]&&(s.peur=.6*zo(Po(t,[fe.touche[1],fe.casse]))),s.q={libre:!0,K:L,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=vw(r,fe.casse),f=fe.lance[1]-fe.casse,d=fe.casse+f,h=[u[0],u[1]+$e.pese/2*f*f],p=b=>r.thTouche+q2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-fe.casse;m.cx=u[0],m.cy=u[1]+$e.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),v=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),L=Math.exp(-b/14);let E=c+L*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const C=U1(Po(t,fe.raccord));E+=(c-E)*C;const P=a+A*(1-C);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+q2(S,p(f))*.65**b;const T=A*(1-C)/v;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<fe.lance[1]){const b=Fy(Po(t+1,fe.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=zo(Po(t,fe.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-zo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const bf=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),it=(e,t,n)=>e+(t-e)*n,pt=e=>{const t=bf(e);return t*t*(3-2*t)},Ct=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Jc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(pt(e/n),pt((t-e)/n)),Mw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,iJ=e=>Math.min(Mw((e%197+197)%197),Mw((e%431+431)%431-14)),km=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function HS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function YS(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function ww(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Du=3,Bu=20,Q1=3.5,aJ=Wn.debut,cJ=Wn.arrivee,ms=Wn.vitrail.debut,xf=ms+Wn.vitrail.duree,lJ=128,XS=e=>e>=xf?e-(xf-lJ):e,Xv=e=>e>=ms&&e<xf;function Lm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Bo(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:Q1,ext:1,extTours:1,ondule:0,ph:0,...t}}function Ns(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function vf(e,t){if(Xv(t))return sJ(e,t-ms,vf(e,ms-1),vf(e,xf));const n=XS(t),o=Lm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=Ct(f,0,10);return Ns(o,s,d,it(24,i,pt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Bo(s,{tours:2.5,R:2.6-.5*Ct(f,0,12)}),o.peur=.3*(1-pt(f/30)),o.reg=km(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Jc(f,20,6);return Ns(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-pt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Bo(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=pt(f/14);return Ns(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Bo(s,{tours:it(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*pt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=pt((f-9)/5);return o.q={...Bo([it(h[0],s[0],p),it(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}Ns(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Bo(s,{tours:1.5,extTours:pt(f/6),R:2.4}),o.peur=it(.9,.2,pt(f/22)),o.reg=[0,-1],o.oG=1-.95*Ct(f,26,33),o.oD=1-.95*Ct(f,29,36),o}if(n<266+Du*Bu){const f=n-266,d=Math.floor(f/Bu),h=f%Bu/Bu,p=d%2?1:-1,m=c-4,g=(m-i)/Du,y=(Q1-1.5)/Du,b=pt(h/.6),M=m-g*(d+b);Ns(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const v=Ct(h,.6,1);return o.sx=1-.06*v,o.sy=1+.04*v,o.q=Bo(s,{tours:1.5+y*(d+b),R:it(2.4,2.1,(d+b)/Du)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Du*Bu);return Ns(o,s,0,i),o.sx=1+.04*Ct(u,0,6)-.05*Ct(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*Ct(u,1,14),o.q=Bo(s),o.reg=[0,0],o}function uJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=ww(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:aJ,v:0,pose:Lm(),fumee:[],rnd:o,vitrail:HV(),chemin:null,rndVerre:ww(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Wc(r),r}function fJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Wn.suitGeste?e.geste:e.geo.centre}function dJ(e){let t=0;for(const n of e.inclins)t+=n.a*Jc(e.v-n.v0,n.d,10);return t}function KS(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function hJ(e){const t=Lm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=iJ(n),t.reg=e.regard,e.reduit)return Ns(t,r,0,o.tige),t.q=Bo(r,{tours:Q1}),t.rieur=e.content||e.reactions.some(g=>pJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=dJ(e),c=o.tige,u=2.1,f=Q1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=Ct(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=pt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-pt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=Ct(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*bf(y/2)),c+=2*Ct(y,0,8),t.peur=Math.max(t.peur,.75*bf(y/2)*(1-pt((y-4)/18))),u-=.3*Ct(y,2,22);const b=Jc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,it(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Jc(M,50,8),t.douteY=2*pt(M/12))}else if(g.type==="penche"&&y<80){const b=Jc(y,76,16);a+=.22*b;const M=Ct(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=Ct(y,34,42)+Ct(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Jc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=Ct(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(Ct(y,34,52)+Ct(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=pt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=it(u,1.8,m),f+=.8*m,t.sx=it(t.sx,.965,m),t.sy=it(t.sy,1.02,m),t.oG=it(t.oG,.72,m),t.oD=it(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<KS(g.type))&&(t.rieur=1),Ns(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Bo(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function pJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function mJ(e){const t=Lm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=pt(n/8);return t.cx=it(r.cx,i[0],a),t.cy=it(r.cy,i[1],a),t.th=it(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Bo(s)),t.reg=km(o[0]-t.cx,o[1]-t.cy),t}if(n<Wn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=pt((n-8)/48),f=HS(i,a,c,o,u),d=YS(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=it(it(Math.PI/2,h,pt((n-8)/10)),0,pt((u-.75)/.25));const p=Ct(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-pt((n-10)/16);return s&&m>0&&(t.q=Bo(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Wc(e){if(e.mode==="arrivee"){const t=vf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?mJ(e):hJ(e)}function xi(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const qy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function Ca(e,t=.3){return(e.rnd()-.5)*2*t}function Th(e,t,n,o){xi(e,[t.cx+Ca(e,3),t.cy+12],n+Ca(e),o+Ca(e),{vie:20,r0:2.2,a:.32})}function Aw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();xi(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function gJ(e,t){if(e.t<ms&&e.t%3===0){const o=qy(t);xi(e,[o[0],o[1]+Ca(e,1.5)],-.5,0)}if(Xv(e.t))return;const n=XS(e.t);n===150&&xi(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&Th(e,t,0,1.3),(n===328||n===332||n===336)&&xi(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function yJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?Th(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?Aw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?Th(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&Th(e,t,.2,1),o===76&&Aw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&xi(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function bJ(e,t){const n=e.retourU;if(n>=9&&n<13&&xi(e,qy(t),-1.3*Math.cos(t.th)+Ca(e),-1.3*Math.sin(t.th)+Ca(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=qy(t);xi(e,[o[0],o[1]+Ca(e,1.5)],-.6,0)}}function Cw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-ms:1/0;if(t===0&&!e.vitrail.choisi){const n=vf(e.geo,ms-1),o=vf(e.geo,xf);e.chemin=VS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=XV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||oJ(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function xJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<KS(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=fJ(e),o=e.pose,r=n==="joueur"?[0,0]:km(n[0]-o.cx,n[1]-o.cy);e.regard=[it(e.regard[0],r[0],.3),it(e.regard[1],r[1],.3)]}function vJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-ms;if(t<Wn.vitrail.ferme[1])return null;const n=xw(e.chemin,t);if(!n)return null;const o=xw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function MJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&Cw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=cJ?(e.mode="vie",e.regard=[0,0],e.pose=Wc(e)):(e.pose=Wc(e),gJ(e,e.pose)),Cw(e)):e.mode==="vie"?(xJ(e),e.pose=Wc(e),yJ(e,e.pose)):(e.retourU++,e.retourU>=Wn.retour&&(e.mode="fini"),e.pose=Wc(e),e.mode==="retour"&&bJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,ZS(e)):e.attente--))}function ZS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Wc(e)}function wJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function e9(e,t){e.geste=t,e.gesteDepuis=e.v}function AJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Wn.retour-1;o<0?ZS(e):e.attente=o}function CJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=Ye,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=Ye,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=H,e.lineWidth=.4,e.stroke()),e.fillStyle=H,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=Ye,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function kJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=H,Jp(e,t.queue),e.fill(),CJ(e,t),e.restore()}function LJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const v=M/h,A=HS(i,u,f,a,v),w=YS(i,u,f,a,Math.min(.999,Math.max(.001,v))),L=km(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*v)*Math.sin(v*7-o.ph);d.push({x:A[0]+L[0]*E,y:A[1]+L[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let v=1;v<=M;v++){const A=v/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=bf(1-(c-13)/60,.55,1),y=M=>d[M].helice?it(1.3,2.4,bf((m-1-M)/10)):it(3,2.4,M/h)*it(1,g,Math.sin(Math.PI*M/h)),b=(M,v,A)=>{const w=d[M-1],L=d[M];e.strokeStyle=A,e.lineWidth=v,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(L.x,L.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const v=d[M];v.helice&&v.devant||b(M,y(M),H)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const v=`rgb(${Er().join(",")})`;e.strokeStyle=v,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=H,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,v);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),H)}}function EJ(e,t){e.fillStyle=Xe;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function SJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=H,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function _2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Nx(t.col),e.fill(),e.globalAlpha=1}}function PJ(e,t){const n=t.pose;EJ(e,t);const o=t.mode==="arrivee"&&Xv(t.t)&&t.chemin?KV(t.vitrail,t.chemin,t.t-ms):null;if(o)for(const r of o.dos)_2(e,r);if(LJ(e,n,t.geo.K0[1]),kJ(e,n),SJ(e,n),o)for(const r of o.devant)_2(e,r,o8.devant);for(const r of rJ(t.vitrail,t.geo))_2(e,r)}const si=16,TJ=30,t9=e=>Math.max(si,Math.min(TJ,Math.floor(e)));let Wt=null,At=null,ii=null,_y=null,Oy=[0,0];function DJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function bd(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function n9(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function BJ(){const e=bd();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function o9(e,t){const n=bd();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function r9(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?o9(t.left+t.width/2,t.top+t.height/2):null}function j1(e){if(!Wt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=o9(e.clientX,e.clientY);t&&e9(Wt,t)}function s9(){if(!Wt)return;const e=r9(document.activeElement);e&&e9(Wt,e)}function RJ(e){Wt&&wJ(Wt,e.signal,r9(e.cible))}function FJ(e){if(!At||!ii)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=t9(e.top),o=Math.round(e.width+2*si),r=Math.round(e.height+si+n),s=`${e.left-si}px`,i=`${e.top-n}px`;At.style.left!==s&&(At.style.left=s),At.style.top!==i&&(At.style.top=i),(At.width!==Math.round(o*t)||At.height!==Math.round(r*t))&&(At.width=Math.round(o*t),At.height=Math.round(r*t),At.style.width=`${o}px`,At.style.height=`${r}px`),ii.setTransform(t,0,0,t,t*si,t*n)}function $J(){const e=Wt;if(!e)return;const t=bd();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){mu();return}if(ii&&At){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};FJ(n);const o=t9(n.top);ii.clearRect(-si,-o,n.width+2*si,n.height+si+o),PJ(ii,e),Ux(ii)}}function IJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=bd(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const i9=Ui({step(){Wt&&(Wt.vitrail.rond=Wt.vitrail.feuilles.length?IJ():null,MJ(Wt))},draw:$J});function qJ(){const e=Wt?vJ(Wt):null;return e?{...e,x:e.x-Oy[0],y:e.y-Oy[1]}:null}function _J(e,t){mu();const[n,o]=n9();Oy=[n,o];const{w:r,h:s}=BJ(),i=lu()?Wn.coinTel:Wn.coin,a=bd()?.r.top??125;Wt=uJ({F:[e+n,t+o],K0:[i,.75],tige:Wn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:DJ()}),l.spectateur=!0,At=document.createElement("canvas"),At.className="zspectateur",At.setAttribute("aria-hidden","true"),document.body.appendChild(At),ii=At.getContext("2d"),_y=K.ecouter(RJ),document.addEventListener("pointerdown",j1,{capture:!0,passive:!0}),document.addEventListener("pointermove",j1,{capture:!0,passive:!0}),document.addEventListener("keydown",s9,{capture:!0}),i9.start()}function OJ(e,t,n){if(!Wt)return;if(!(n>0)){mu();return}const[o,r]=n9();AJ(Wt,[e+o,t+r],n/1e3*60)}function mu(){i9.stop(),_y?.(),_y=null,document.removeEventListener("pointerdown",j1,{capture:!0}),document.removeEventListener("pointermove",j1,{capture:!0}),document.removeEventListener("keydown",s9,{capture:!0}),At?.remove(),At=null,ii=null,Wt=null,l.spectateur=!1}const nn=uB;function kw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const O2=e=>Math.abs(e)<.001?0:e;function U2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=O2(t.bx*nn.amorti),t.by=O2(t.by*nn.amorti),t.bs=O2(t.bs*nn.amorti))}function UJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=nn.amorti,n.by*=nn.amorti,n.bs*=nn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function NJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*nn.biais*Math.abs(m)*i,f+=h*g*nn.biais*Math.abs(m)*i,[u,f]}function QJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<nn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+nn.epaisseur+o.s*.5;if(a>=c+nn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=NJ(d,h,u,f,a,c),g=kw(o);g.bx+=p*nn.prise,g.by+=m*nn.prise,g.bs+=V((p*-f+m*u)*nn.prise*nn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(nn.sortieMax,c-a);if(r!==null){const m=kw(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const Mf=e=>{const t=V(e,0,1);return t*t*(3-2*t)},Uy=e=>1-(1-V(e,0,1))**3;function jJ(e,t){const n=V(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const a9=2.5*ln.depassement;function GJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(ln.etalement*V(o,0,1))}function zJ(e){const t=ln.elan*ln.trajet/(3+a9),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function VJ(e,t,n){const o=e.arc;if(!o)return;const r=V(t/ln.trajet,0,1),s=jJ(r,a9),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Uy(r);const u=o.r0+(e.spin??.08)*ln.trajet*.6*Uy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*Mf((r-.6)/.4)}function c9(e){return 1-Mf(e/ln.trajet)}function Ny(e){const t=(e+3)/ln.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:ln.tache*Uy(t),pigment:ln.pigment*.32*(1-Mf(t*.9-.1)),eclat:1-Mf(t*1.5)}}const l9=e=>e+ln.diffusion;function JJ(e,t){const n=ln.diffusion*.35;return Mf((e-(t-n))/n)}function WJ(e){const t=e/ln.bondPas;return t<=0||t>=1?1:1+ln.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let Cn=[],ia=null,L0=null;function HJ(){const e=new URLSearchParams(location.search).get("defi");return vl.find(t=>t===e)??null}function Vie(e){L0=e}function u9(){Cn=[],ia=null,L0=HJ()}function YJ(){_i("sac"),Cn=Gt(vl);const e=Cn[Cn.length-1];if(Cn.length>1&&e===ia){const t=Fe()*(Cn.length-1)|0;Cn[Cn.length-1]=Cn[t],Cn[t]=e}}function XJ(){return Cn.length||YJ(),L0?(ia=L0,L0=null,Cn=Cn.filter(e=>e!==ia),ia):(ia=Cn.pop(),ia)}const Qy={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let oo=null,Pn=null,Nn=null,_n=null,Io=null,Kt=null;const f9=1.2,d9=1.4;let G1=2.4,jy=0,h9=0,Gy=!1,p9={x:0,y:0};function KJ(){Pn=null}function ZJ(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Dh(e,t){return`${r8} ${e}px ${t}`}function zy(e){try{e.letterSpacing=s8}catch{}}function eW(e,t,n,o){try{const r=ZJ(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,tB));zy(i),i.font=Dh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*nB);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Dh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;zy(i),i.font=Dh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let v=1;v<d;v+=y)for(let A=1;A<f;A+=y)h[(v*f+A)*4+3]>120&&b.push([A-f/2,v-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function m9(){return t1[Math.random()*t1.length|0]}function tW(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,p9={x:e.x,y:e.y},l.shards=[])}function nW(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of Jf(o,e))t.push([r,a,c,o.w??ge]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??ge]),t.push([r,s+i/2,s+a,o.w??ge])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:m9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function oW(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:V(m,c,n-c),y:V(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??m9()})}}function rW(){if(!oo)return;const e=V(l.shards.length,170,460),t=eW(l.injName,oo.w,oo.h,e);if(!t||!t.points.length){l.shards=[];return}G1=Math.max(1.6,t.step*.68),Pn={cx:oo.cx,cy:oo.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Nn=document.createElement("canvas"),Nn.width=Math.round(t.pw*f9*n),Nn.height=Math.round(t.ph*d9*n),_n=Nn.getContext("2d"),Io=document.createElement("canvas"),Io.width=Nn.width,Io.height=Nn.height,Kt=Io.getContext("2d")}catch{Nn=null,_n=null,Io=null,Kt=null}oW(l.shards,t.points.length,l.width,l.height,p9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=oo.cx+m[0],p.ty=oo.cy+m[1],p.keep=!0,p.cf=p.col??H,p.depart=GJ(m[0],c,Math.random()),p.pose=p.depart+ln.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-oo.cy,d.x-oo.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}jy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),Gy=v9(),h9=l9(jy)+(Gy?0:ln.bondPas)}const N2=new Map;function Lw(e,t){const n=`${e}${t?"+":""}`;if(N2.has(n))return N2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return N2.set(n,o),o}function g9(e,t,n,o){zy(e),e.font=Dh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=H,e.fillText(t.txt,n,o)}function sW(e){if(Pn){if(l.injPhase==="mot"){iW(e,Pn);return}l.injPhase==="tirage"&&(e.save(),g9(e,Pn,Pn.cx,Pn.cy),e.restore())}}function iW(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=Ny(n-h.pose);if(p.pigment<=.005)continue;const m=Lw(h.cf??H,!1);if(!m)continue;const g=G1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=Lw("#000000",!0);if(!Kt||!Io||!_n||!Nn||!o)return;const r=window.devicePixelRatio||1,s=t.pw*f9,i=t.ph*d9,a=t.cx-s/2,c=t.cy-i/2,u=l9(jy);_n.setTransform(1,0,0,1,0,0),_n.clearRect(0,0,Nn.width,Nn.height),_n.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=G1*Ny(n-h.pose).rayon;p<=0||_n.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=JJ(n,u);f>0&&(_n.globalAlpha=f,_n.fillStyle="#000",_n.fillRect(0,0,s,i),_n.globalAlpha=1),Kt.setTransform(1,0,0,1,0,0),Kt.globalCompositeOperation="source-over",Kt.clearRect(0,0,Io.width,Io.height),Kt.setTransform(r,0,0,r,0,0);const d=Gy?1:WJ(n-u);Kt.translate(s/2,i/2),Kt.scale(d,d),g9(Kt,t,0,0),Kt.globalCompositeOperation="destination-in",Kt.setTransform(1,0,0,1,0,0),Kt.drawImage(Nn,0,0),Kt.globalCompositeOperation="source-over",e.drawImage(Io,a,c,s,i)}function y9(){D("tiScoreSlot")?.classList.remove("on"),jS(),l.tapArm=!1}function aW(){D("tawInject")?.classList.add("on")}function cW(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function lW(){y9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}oo={cx:r,cy:s,w:n,h:o}}let ka=0,pl=0,wf=!1;const uW=e1.attente;function b9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function fW(e,t,n){return Math.floor(b9(e,t)*X0(n))}function x9(){ka&&clearTimeout(ka),pl&&clearTimeout(pl),ka=0,pl=0}function v9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function M9(){ka&&clearTimeout(ka),ka=0,!(wf||!l.injecting)&&(wf=!0,D("tiScoreSlot")?.classList.add("on"),tc.onStake(Math.floor(l.souffle),Math.max(1,l.mult),X0(QV())))}function dW(e){wf&&at.setMult(X0(e))}function hW(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(UV(dW),x9(),wf=!1,l.tapArm=!0,ka=setTimeout(M9,uW))}function Ew(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function pW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=V((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function Sw(e){const t=qJ();t&&QJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?c9(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function mW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/ZD);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=KD&&(l.relic=null,nW(),_J(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)Ew(n,.994,e,t),U2(n);if(Sw(null),l.injT>=eB){lW();const n=XJ();l.chosenKey=n,l.injName=Qy[n].toUpperCase(),rW(),y9(),aW(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){pW(o,n),U2(o);continue}const r=o.depart??0;if(n<r){Ew(o,.95,e,t),U2(o);continue}o.arc||zJ(o),VJ(o,n-r,G1),UJ(o,c9(n-r)),o.a=Ny(n-(o.pose??0)).eclat}Sw(n),n>=h9&&(l.shards=[],Nn=null,_n=null,Io=null,Kt=null,oo=null,hW())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<n8),l.injPhase!=="tirage"}function gW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=NV();M9(),l.mise=fW(l.souffle,l.mult,e);const t=at.valider(l.mise),n=l.chosenKey,o=()=>{if(pl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){pl=setTimeout(o,400);return}tc.onLaunch(n,e)}},r=v9()?0:nt.lancer+(t?RS:0);return r>0?pl=setTimeout(o,r):o(),!0}function w9(){x9(),jS(),wf=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,oo=null,Pn=null,Nn=null,_n=null,Io=null,Kt=null}function yW(){const e=D("tawCanvas");if(!Pn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Pn.txt,fs:Pn.fs,fam:Pn.fam,weight:r8,track:s8,x:t.left+Pn.cx,y:t.top+Pn.cy}}catch{return null}}const Ve={active:!1,dx:0,dy:0,cote:0},Af=Math.PI/180;function A9(e,t){const n=e*Af,o=t*Af;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function C9(e,t){const n=t*Af,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function k9(e){return{pitch:Math.atan2(e.y,e.z)/Af,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/Af}}function Vy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function Jy(e){const t=(Math.abs(e)-ua.mort)/ua.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),ua.courbe)}function bW(e,t){let n=Jy(Vy(e.roll,t.roll)),o=Jy(Vy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function L9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function E9(){return(Math.round(L9())%360+360)%360}const Ol=new Map;let Pw=null,aa=[],Tw=0;function S9(){Ol.clear(),aa=[],Ve.dx=0,Ve.dy=0,Ve.cote=0}function xW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function Bh(e){D("taw")?.classList.toggle("prise",e)}function vW(e,t,n=performance.now()){if(e===null||t===null)return;const o=E9(),r=k9(C9(A9(e,t),o));o!==Pw&&(Pw=o,aa=[],Ve.dx=0,Ve.dy=0,Ve.cote=0,Bh(!1));let s=Ol.get(o);if(!s){if(aa.length||(Tw=n,Bh(!0)),aa.push(r),n-Tw<ua.prise){Dw();return}s=xW(aa),Ol.set(o,s),aa=[],Bh(!1)}const i=bW(r,s);Ve.dx+=(i.dx-Ve.dx)*ua.lissage,Ve.dy+=(i.dy-Ve.dy)*ua.lissage,Ve.cote+=(Jy(Vy(r.roll,s.roll))-Ve.cote)*ua.lissage,Math.abs(Ve.dx)<.02&&(Ve.dx=0),Math.abs(Ve.dy)<.02&&(Ve.dy=0),Math.abs(Ve.cote)<.02&&(Ve.cote=0),Dw()}function Dw(){Ve.active||(Ve.active=!0,D("taw")?.classList.add("tilt"))}let Bw=!1,Rw=!1,Ji=null;const z1=new Set;function Fw(){Rw||(Rw=!0,window.addEventListener("deviceorientation",MW))}function MW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(z1.size){const n=k9(C9(A9(e.beta,e.gamma),L9()));for(const o of z1)o(n,t)}vW(e.beta,e.gamma,t)}function V1(){if(Ji)return Ji;if(typeof matchMedia!="function"||!matchMedia(Vf).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Fw(),Ji=Promise.resolve(!0),Ji):(Ji=t.call(e).then(n=>(n==="granted"&&Fw(),n==="granted")).catch(()=>(Ji=null,!1)),Ji)}function P9(e){return z1.add(e),()=>z1.delete(e)}function wW(e){Ol.clear(),Ol.set(E9(),{...e}),aa=[],Bh(!1)}function T9(){return Ol.size>0}function AW(){if(Bw||(Bw=!0,!matchMedia(Vf).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){V1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||V1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const Ln={u:!1,d:!1,l:!1,r:!1},En={active:!1,dx:0,dy:0};function CW(){let e=0,t=0,n=0;const o=Ln.l||Ln.r||Ln.u||Ln.d;return En.active?(e=En.dx,t=En.dy,n=e):o||!Ve.active?(Ln.l&&(e-=1),Ln.r&&(e+=1),Ln.u&&(t-=1),Ln.d&&(t+=1),n=e):(e=Ve.dx,t=Ve.dy,n=Ve.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function Em(){Ln.u=!1,Ln.d=!1,Ln.l=!1,Ln.r=!1,En.active=!1,En.dx=0,En.dy=0}function $w(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Iw=!1;function kW(e){Iw||(Iw=!0,nr(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return tS(),t.preventDefault(),!0;const n=$w(t);return n?(Ln[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=$w(t);n&&(Ln[n]=!1)}),ix(Em),AW(),EW(),LW(e),SW(e))}function LW(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function EW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(En.dx=0,En.dy=0):(En.dx=u/d,En.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}En.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,En.active=!1,En.dx=0,En.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function SW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():tS()})}function gc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:eC()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(oV(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,Zf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:lx})),l.lives<=0?(tc.onDeath(),!0):!1)}function PW(){const e=Math.floor(l.souffle);l.souffle=0,Gu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:lx}),l.mult>1&&(l.mult=1,Zf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,tc.onDeath()}function TW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*mR(V0())*B8(l.width)*gI(),l.targetGap=V(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function DW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*Ll(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function BW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*Ll(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<rn+s?(a=2*(rn+s)-a,r<0&&(r=-r)):a>t-rn-s&&(a=2*(t-rn-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||fs(u)||Lr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??ge;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=V(i,d[0],d[2]),p=V(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,L=a-d[1],E=d[3]-a,C=Math.min(A,w,L,E);C===A?(b=-1,M=0,i=d[0]-s):C===w?(b=1,M=0,i=d[2]+s):C===L?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const v=o*b+r*M;v<0&&(o-=2*v*b,r-=2*v*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&mC(e)}const Qs={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function RW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Qs.ecart+0,y:l.birdY+t*Qs.ecart+o,vx:e*Qs.elan,vy:t*Qs.elan,life:Qs.vie,maxLife:Qs.vie,r0:2,a:.26,glycine:n})}function qw(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=CW();k_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!fa()||Og())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const v=e/n,A=t/n,w=di*(l.injecting?.45:1)*Math.min(1,n),L=v<0?hR(l.currentSpeed*l.slowMul):1,E=l.birdX,C=l.birdY;l.birdX=V(l.birdX+v*w*L,Te,l.width-Te),l.birdY=V(l.birdY+A*w,rn+Te,l.height-rn-Te),s=(l.birdX-E)/(di*L),i=(l.birdY-C)/di}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=MR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=AR();r&&l.smokeTimer%Qs.tous===0&&s<-.35&&RW(1,0,c),_G(),$G();for(const v of l.smoke)v.vx===void 0?v.x-=De.derive:(v.x+=v.vx-(v.derive??Qs.derive),v.y+=v.vy??0,v.vx*=.9,v.vy=(v.vy??0)*.9),v.life--;l.smoke=l.smoke.filter(v=>v.life>0),RG(r,i,c),vz(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/fx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!Cl("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/cB)),!l.injecting&&!l.dlLock&&!Cl("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/lB)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?p0.relique:l.slowActive?p0.ralenti:1;if(l.frein=bR(l.frein,u),l.slowMul=l.frein*l.bouVit,TW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(CI(),kI(PW))return!1;JG(),jQ(),tj(o)}em(),ik();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const v=V((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(UD-1)*v*l.tn.fade}const d=f*l.bouVit*fR(l.width,l.height)*(l.apercu?HD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),SI();const h=l.progress+dR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*WD),g=!l.injecting&&!xx(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!S4());g&&!c1(l)&&ZC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=XD&&(jG(),l.relicTimer=t8)),y&&l.mult<dg&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(GG(),l.braiseTimer=zD)),l.spawnTimer<=0&&(!l.injecting&&KF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!HG()&&!fa()&&!S4()&&(l.svPhase==="salve"?tz():t$()),l.spawnTimer=l.svPhase==="salve"?YG(m):m));for(const v of l.obs)if(v.pvx=v.x,v.pvy=v.t==="couloir"||v.t==="gate"?v.cy??0:v.y??0,v.ar&&!v.tnFree)DW(v);else if(v.bouncy)BW(v);else if(v.libre){const A=(v.plaqT??0)>0?l.tnScroll:Ll(v.x);v.x+=((v.vx0??0)-l.currentSpeed*A)*l.slowMul,v.y=(v.y??0)+(v.vy0??0)*l.slowMul,v.vx0=(v.vx0??0)*.988,v.vy0=(v.vy0??0)*.988,v.tnR=(v.tnR??0)+(v.om??0)*l.slowMul,v.om=(v.om??0)*.995,v.t==="dislo"&&(v.rotA=(v.rotA??0)+(v.omA??0)*l.slowMul,v.rotB=(v.rotB??0)+(v.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(v.t==="couloir"?l.tnScroll:Ll(v.x)),w=0;v.vx0&&(A+=v.vx0,v.vx0*=.93,Math.abs(v.vx0)<.05&&(v.vx0=0)),v.vy0&&(w=v.vy0,v.vy0*=.93,Math.abs(v.vy0)<.05&&(v.vy0=0)),v.x+=A*l.slowMul,v.y=(v.y??0)+w*l.slowMul}if(GF(),EI(),LI(),fz(),mI()&&jN(),l.obs=l.obs.filter(v=>v.dead?!1:v.ar&&!v.tnFree?v.phase!=="done":v.x>-80&&v.x<l.width+80),!l.injecting&&!fa()){for(const v of l.obs)if(!(v.dead||v.inerte||fs(v)||Lr(v))){if(v.t==="gate"){if(ir(v,()=>Uv(v))&&gc())return!1;const A=v.cy??0,w=v.gap??0,L=v.w??ge;if((v.flash??0)>0&&(v.flash=(v.flash??0)-1),!v.scored&&v.x+L/2<=l.birdX)if(v.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,v.flash=16,l.floats.push({x:v.x+L/2,y:A,t:`+${E}`,life:42,col:Ba}),v.series&&(v.series.ok>=0&&v.series.ok++,v.sLast&&v.series.ok===v.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:v.x+L/2,y:A-22,t:"+50",life:60,col:Ba}),Gz()))}else v.series&&(v.series.ok=-1)}else if(v.t==="batt"){if(ir(v,()=>NG(v))&&gc())return!1}else if(v.t==="couloir"){if(ir(v,()=>Nv(v))&&gc())return!1;!v.passe&&v.x+(v.w??ge)<=l.birdX&&(v.passe=!0,l.couloirsPassed++)}else if(v.t==="bomb"){if(v.life=(v.life??0)+1,ir(v,()=>nw(v,7))&&gc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[4,3,4];Mg(v).map((L,E)=>[(A[E]??4)*Math.cos(L),(A[E]??4)*Math.sin(L)]).forEach((L,E)=>{v.nested&&E===1?l.obs.push({t:"bomb",x:v.x,y:v.y??0,life:0,fuse:r5(v.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,...f1("bomb")}):l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0})})}}else if(v.t==="bombsq"){if(v.life=(v.life??0)+1,ir(v,()=>QG(v,8))&&gc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[8.5,6,8.5];Mg(v).map((L,E)=>[(A[E]??8.5)*Math.cos(L),(A[E]??8.5)*Math.sin(L)]).forEach((L,E)=>{if(v.nested&&E===1){l.obs.push({t:"bombsq",x:v.x,y:v.y??0,life:0,fuse:r5(v.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97,...f1("bombsq")});return}l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97})})}}else if(v.t==="heart"){if(v.rare&&(v.battu=(v.battu??0)+1),ir(v,()=>nw(v,(v.s??0)*.5))){v.dead=!0;const A=l.lives<(v.rare?Mx:lo);A&&l.lives++,l.apercu||(l.cueillette={x:v.x,y:v.y??0,s:v.s??0,age:0,...v.rare?{rare:!0}:{}},A&&NI())}}else if(zG(v))VG(v);else if(ir(v,()=>KE(v))&&gc())return!1}}for(const v of l.floats)v.y-=.6,v.life--;l.floats=l.floats.filter(v=>v.life>0),sV(),DF(),l.cueillette&&++l.cueillette.age>=tV&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!fa()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const v=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=v,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(kv()&&pQ(b,v)||b.noir)mQ(b)&&(l.braise=null);else if(Tg(b))b.trem=(b.trem??0)+1,b.rot+=yr.vrille*b.trem/Math.max(1,yr.tremble),b.trem>=yr.tremble&&YC();else{const A=l.birdX-b.x,w=l.birdY-b.y,L=Et+b.s*.7;A*A+w*w<L*L&&(l.braise=null,l.mult=Math.min(dg,l.mult+1),Zf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:Li}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Tg(M))M.trem=(M.trem??0)+1,M.trem>=Dr.tremble&&XC();else{const v=l.birdX-M.x,A=l.birdY-M.y,w=Et+M.s*.7;v*v+A*A<w*w&&l.dlPhase==="none"&&!As()&&!c1(l)&&tc.onRelicCaptured()}return r$(),WI(),hQ(),Vz(),kz(),$z(ne()),Oz(ne()),uq(),zq(),mW()}let _w=null,ca=null,Ow=!1;function Uw(e,t){t!==Ow&&(Ow=t,e?.classList.toggle("plie",t))}function FW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==_w&&(_w=e,ca=e.getContext("2d")),!ca)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return ca.setTransform(s,0,0,s,0,0),ca.clearRect(0,0,o.width,o.height),ca.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function js(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Kv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Nw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Wy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[Nw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(Nw(e,t,o)),r}function ar(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function $W(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Kv(e);return Wy(e,r,0,r[r.length-1]*t)}function Qw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function jw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:ar([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function IW(e,t,n,o,r,s,i){const a=Math.min(o+je,t.boite.x1+r),c=rd(e),u=[];for(let L=s;L<a;L+=3)u.push(L);for(const L of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])L+r>s&&L+r<a&&u.push(L+r);u.push(a),u.sort((L,E)=>L-E);const f=e.xBouche+r,d=V(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const L of u){const E=L-r;if(L>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...jw(h,r,d),...Qw(h,r,a).slice(1)),g.push(...jw(p,r,d),...Qw(p,r,a).slice(1));break}L>f-d||(m.push([L,nd(e,n,E)]),g.push([L,od(e,n,E)]))}const M=e.xPente-c+r,v=L=>L>=sm?L:0,A=v(V(M-s,0,i)),w=v(V(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function qW(e,t,n,o,r,s,i){const a=u=>vk(t,u[0]-r,u[1]),c=t.grille?void 0:u=>s_(t,u[0]-r,u[1]);return Jq(_W(IW(e,t,n,o,r,s,i)),sm,!0,void 0,a,c)}function _W(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...ar(i,[0,-1],[1,0],o),...s(t,e.nH),...ar(a,[1,0],[0,1],r),...ar(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...ar(c,[-1,0],[0,-1],o),ar(i,[0,-1],[1,0],o)[0]]}function OW(e,t,n){const o=-je,r=e+je,s=-je,i=t+je,a=Math.max(0,n-je),c=[[o,t/2],...ar([o,s],[0,-1],[1,0],a),...ar([r,s],[1,0],[0,1],a),[r,t/2]],u=Kv(c),f=u[u.length-1];return c.push(...ar([r,i],[0,1],[-1,0],a),...ar([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+je-a+Math.PI*a/2}}function UW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=OW(t,n,o),c=Kv(s),u=c[c.length-1],f=(1-r)*a,d=[Wy(s,c,f,i-f),Wy(s,c,i+f,u-f)];for(const h of d)js(e,h)}function NW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Uw(t,!1);return}e.style.display="block";const r=FW(e,t);if(!r||!ca)return;Uw(t,!0);const s=ca,{width:i,height:a}=l;s.strokeStyle=H,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=sd(),h=o.ploie,p=Math.max(0,r.rayon-je);if(c==="arrivee"){const m=ne(),g=Math.min(l.dlXG,n.xBouche+l.dlS);js(s,qW(n,o,a,i,l.dlS,g,p));const y=m?1:id(n);for(const b of o.murs){const M=Lk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,js(s,$W(b.base,m?1:M).map(([v,A])=>[v+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of k1(o,d,f))js(s,m);for(const m of o.murs)js(s,Ua(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)js(s,yk(g));const m=re.sortie;Gw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...k1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Ua(g.base,g.graine,d,f,h,10),g.graine])];if(u-re.effondre<QW)for(const[g,y]of m)js(s,D9(g,y));l.lives>0&&u>=lr.recadre&&Gw(s,i,a,r.rayon,(u-lr.recadre)/(lr.recadreFin-lr.recadre));return}}const QW=120;function Gw(e,t,n,o,r){const s=Ko(r/.45),i=Ko((r-.4)/.45),a=Math.max(0,o-je);if(i<=0&&s>0){const c=(t/2+je-a)*s;for(const u of[-je,n+je])js(e,[[t/2-c,u],[t/2+c,u]])}i>0&&UW(e,t,n,o,i)}function D9(e,t){const n=Math.max(0,l.dlT-re.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function jW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){VW(e,t);return}let[o,r]=Oa(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ne()||!m?1:V(id(m)*1.5,0,1)}else n==="porte"?i=Ko((l.dlT/re.porte-.35)/.65):n==="effondre"&&([o,r]=D9([[o,r]],.5)[0]);if(s<=.01)return;const a=Ma(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?H:Ye,p=h===H?Ye:H;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=Ye,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=H,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const GW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function zW(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Xe,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function VW(e,t){const n=l.dlT,o=re.sortie,r=ne(),s=Ck(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Ko(n/30):.7;zW(e,s.x,s.y,s.r,s.tourne,f,H,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...JW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:Ma(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=V(i.k,0,1),e.fillStyle=H,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=Ma(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=Ma(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=H,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Xe;for(const d of GW){const h=f+2+d.v*(1-(1-V(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Xe,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function JW(e){const[t,n]=Oa(e,e.sortie);return{x:t,y:n}}const WW=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function HW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=H,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=H,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Xe;const i=a=>r[a];for(const[a,c,u]of WW){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Hy=lr,Yy=ti,wn=(e,t)=>e[t];function YW(e,t){return hi.large*(1-t*(1-V((1-e)/.2,.35,1)))}const Zd=new Float32Array(So),eh=new Float32Array(So);function XW(e,t,n){const o=t.t;if(o>=Yy.retraitFin)return;const r=wn(t.qx,0),s=wn(t.qy,0),i=wn(t.qx,So-1),a=wn(t.qy,So-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Hy.accroche?1:gt((o-Yy.lache)/8);for(let p=0;p<So;p++){const m=p/(So-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Zd[p]=wn(t.qx,p)+u*g,eh[p]=wn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(So-1,p+1),b=wn(Zd,y)-wn(Zd,g),M=wn(eh,y)-wn(eh,g),v=Math.hypot(b,M)||1,A=m*YW(p/(So-1),d)/2;return[wn(Zd,p)-M/v*A,wn(eh,p)+b/v*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<So;p++)e.lineTo(...h(p,1));for(let p=So-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function KW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function B9(e,t,n,o){if(t.t<Hy.accroche||t.t>=Yy.mue+Hy.efface)return;e.save(),e.globalAlpha*=1-bF(t.t);const r=wn(t.qx,0)-t.vuX,s=wn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])KW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,hi.large,o);e.restore()}function ZW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,XW(e,t,n),B9(e,t,!1,n),e.restore())}function eH(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,B9(e,t,!0,n),e.restore())}function tH(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let u=o/2;u<r.height;u+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(u)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,u-r.height/2]);return c}const th=new Map;function nH(e){const t=`${e.police}|${e.texte}`;let n=th.get(t);return n||(n=iL(tH(e.texte,e.police,e.corps,Math.max(2,e.corps*vs.pas))),th.size>8&&th.clear(),th.set(t,n)),n}const zw=(e,t)=>(e%t+t)%t,yc=8;function R9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=vs,a=nH(t);if(!a.length)return;const c=Array.from({length:yc},()=>new Path2D),u=Array.from({length:yc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=uU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,v=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,A=y+(M-y)*h,w=h>0?o.x+zw(v+r.dx*h-o.x,o.w):v,L=h>0?o.y+zw(A+r.dy*h-o.y,o.h):A,E=.85+.15*Math.sin(n*5+d.phase),C=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,P=(i.etoile.force*h+E*p)*m,S=Math.min(yc-1,Math.floor(P*yc));if(!(S<=0)&&(u[S].moveTo(w+C,L),u[S].arc(w,L,C,0,Math.PI*2),p>.05)){const T=i.eclat.halo*p;c[S].moveTo(w+T,L),c[S].arc(w,L,T,0,Math.PI*2)}}const f=Ie.etoiles[0];for(let d=1;d<yc;d++){const h=(d+.5)/yc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(u[d])}}let Hu=null,Yu=null;function oH(e,t,n){const o=Xx(e,t);return{x:(ne()?0:-n*q*_.derive)+o.x,y:o.y}}function rH(e,t,n,o,r){if(ne())return;const s=iv(),i=t.age*q,a=Math.round(s.lu/q),c=oH(t,n,t.age);(t.age<a||Yu?.tube!==t)&&(Yu={tube:t,...c}),!(i<s.lu)&&(Hu?.tube!==t&&(Hu={tube:t,texte:r()}),Hu.texte&&R9(e,Hu.texte,i-s.lu,o,{dx:c.x-Yu.x,dy:c.y-Yu.y}))}function sH(){Hu=null,Yu=null}let Rh=null;function iH(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=av({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*cs.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*cs.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:iL(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function aH(e,t){const n=Math.round(t.h*cs.corps),o=`${e}|${n}`;return Rh?.cle!==o&&(Rh={cle:o,texte:iH(e,n)}),Rh.texte}let J1=[],qn=null;function cH(){return J1}const Vw=(e,t)=>(e%t+t)%t,Ru=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},bc=8;function lH(e,t,n,o,r,s){if(J1=[],!n){qn=null;return}const i=vs,a=cs,c=ne(),u=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Xx(t,r),h={x:(c?0:-t.age*q*_.derive)+d.x,y:d.y};u<f||!qn?qn={tube:t,x:h.x,y:h.y,dx:0,dy:0}:qn.tube!==t?Object.assign(qn,{tube:t,x:h.x,y:h.y}):(qn.dx+=h.x-qn.x,qn.dy+=h.y-qn.y,qn.x=h.x,qn.y=h.y);const{dx:p,dy:m}=qn,g=aH(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=av(n),v=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Rr(r),L=M.map((T,F)=>AU(n,F,o,c)),E=Array.from({length:bc},()=>new Path2D),C=Array.from({length:bc},()=>new Path2D);g.etoiles.forEach((T,F)=>{const B=L[g.ligne[F]];if(B<=0)return;const $=c?B:Ru((B-T.allume*.75)/.25);let I=0;if(u>=f){const Y=i.disperse*(1-i.ecart);I=c?1:Ru((u-f-T.depart*i.disperse*i.ecart)/Y)}if($<=.01)return;const R=1-I,U=A2(v+T.tx,A+T.ty,v,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,J=s.y+T.v*s.h,W=U.x+(O-U.x)*I+Math.sin(I*Math.PI)*(T.v-.5)*40,Z=U.y+(J-U.y)*I,te=I>0?s.x+Vw(W+p*I-s.x,s.w):W,le=I>0?s.y+Vw(Z+m*I-s.y,s.h):Z,G=.85+.15*Math.sin(u*5+T.phase),N=i.etoile.r*(.6+.8*T.taille)*I+i.eclat.r*U.s*R,X=(i.etoile.force*I+G*R)*$,Q=Math.min(bc-1,Math.floor(X*bc));if(!(Q<=0)&&(C[Q].moveTo(te+N,le),C[Q].arc(te,le,N,0,Math.PI*2),R>.05)){const Y=i.eclat.halo*U.s*R;E[Q].moveTo(te+Y,le),E[Q].arc(te,le,Y,0,Math.PI*2)}});const P=fH(n),S=P&&u>=f?dH(Ie.etoiles[0],m4(P,n.precedent),Ru((u-f)/a.teinte)):Ie.etoiles[0];for(let T=1;T<bc;T++){const F=(T+.5)/bc;e.fillStyle=`rgba(${S},${(F*i.eclat.force).toFixed(3)})`,e.fill(E[T]),e.fillStyle=`rgba(${S},${F.toFixed(3)})`,e.fill(C[T])}u>=f+i.disperse||M.forEach((T,F)=>{if(!T.reponse)return;const B=L[F];if(B<=0)return;const $=g.lignes[F],I=A2(v+$.g-a.ecart*b,A+$.y,v,y,w.cx,w.cy,a.fuite),R=A2(v+$.d,A+$.y,v,y,w.cx,w.cy,a.fuite),U=T.reponse===P;let O=B,J=1;if(u>=f){const Y=(u-f)/i.disperse;U?(J=1+1.2*Math.sin(Math.min(1,Y*2)*Math.PI*.5),O*=1-Ru((Y-.4)/.6)):O*=1-Ru(Y*3)}const W=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+F),Z=Math.max(2.5,a.etoile.r*b*I.s)*W*J,te=Math.max(8,a.etoile.halo*b*I.s)*W*J,le=m4(T.reponse,n.precedent);O>.01&&uH(e,I.x,I.y,Z,te,le,O);const G=b*a.interligne*Math.min(I.s,R.s),N=a.cible,X=Math.min(I.x-te,R.x)-N,Q=Math.max(R.x,I.x+te)+N;J1.push({reponse:T.reponse,texte:T.texte,x:I.x,y:I.y,r:Z,boite:{x:X,y:(I.y+R.y)/2-G/2,w:Q-X,h:G},ouverte:B>=1&&!n.mode})})}function uH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=cs.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${Ie.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function fH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function dH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function hH(){Rh=null,J1=[],qn=null}const vt=kr.depart.etoiles,Fh=Math.PI*2,Jw=(e,t)=>(e%t+t)%t,sr=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ro=12;function pH(e,t,n=t){const o=Rr(t),{cx:r,cy:s,f:i}=o,a=_.cases,c=Fh/a,u=_.paroi.lignes,f=[],d=(g,y)=>g>=n.x&&g<=n.x+n.w&&y>=n.y&&y<=n.y+n.h,h=(g,y,b)=>r+i*(Math.cos(g)+b)/y,p=(g,y,b)=>s-i*(Math.sin(g)+b)/y,m=3;for(const g of jk(e.avance,e)){const{k:y,z0:b,z1:M,fondu:v}=g,A=pi(e,y),w=E=>!!A&&A.trous[Jw(E,a)]===1,L=Math.pow(Math.max(0,1-b/_.loin),u.fuite)*v;if(L>.02)for(let E=0;E<u.n;E++){const C=e.tour+(E+.5)*Fh/u.n;if(w(Math.floor(Jw(C-e.tour,Fh)/c)))continue;const[P,S]=Qr(g,b),[T,F]=Qr(g,M),B=h(C,b,P),$=p(C,b,S),I=h(C,M,T),R=p(C,M,F),U=Math.hypot(I-B,R-$),O=Math.max(1,Math.round(U/vt.ligne));for(let J=0;J<O;J++){const W=(J+ve(Ro,y,E,J))/O,Z=1/(1/b+(1/M-1/b)*W),[te,le]=Qr(g,Z),G=h(C,Z,te),N=p(C,Z,le);d(G,N)&&f.push({x:G,y:N,force:vt.lignes*L})}}if(!(v<.02)){for(let E=0;E<a;E++)if(!w(E))for(let C=0;C<m;C++){const P=e.tour+(E+C/m)*c,S=P+c/m,[T,F]=Qr(g,b),[B,$]=Qr(g,M),I=[[h(P,b,T),p(P,b,F)],[h(S,b,T),p(S,b,F)],[h(S,M,B),p(S,M,$)],[h(P,M,B),p(P,M,$)]];let R=0;for(let J=0;J<4;J++){const[W,Z]=I[J],[te,le]=I[(J+1)%4];R+=W*le-te*Z}const U=Math.abs(R)/2/vt.aire,O=Math.floor(U+ve(Ro,y,E*m+C,991));for(let J=0;J<O;J++){const W=ve(Ro,y,E*m+C,2*J+1),Z=ve(Ro,y,E*m+C,2*J+2),te=P+(S-P)*W,le=1/(1/b+(1/M-1/b)*Z),[G,N]=Qr(g,le),X=h(te,le,G),Q=p(te,le,N);d(X,Q)&&f.push({x:X,y:Q,force:vt.verreSeul*v})}}}}return f}function mH(e,t){let n=e.map((r,s)=>({...r,i:s}));if(n.length>vt.max){const r=vt.max/n.length;n=n.filter(s=>ve(Ro,s.i,7,0)<r).slice(0,vt.max)}let o=1;for(const r of n)o=Math.max(o,Math.hypot(r.x-t.x,r.y-t.y));return n.map(r=>{const s=r.i,i=r.x-t.x,a=r.y-t.y,c=Math.hypot(i,a),[u,f]=c>.5?[i/c,a/c]:[0,-1],d=vt.loin[0]+(vt.loin[1]-vt.loin[0])*ve(Ro,s,8,0),h=c*d+vt.elan*(.5+ve(Ro,s,9,0)),p=(ve(Ro,s,10,0)-.5)*.35,m=Math.cos(p),g=Math.sin(p),y=u*m-f*g,b=u*g+f*m;return{x0:r.x,y0:r.y,x1:r.x+y*h,y1:r.y+b*h,depart:vt.allume+vt.onde*Math.min(1,c/o*.88+.12*ve(Ro,s,11,0)),force:Math.min(1,r.force),taille:ve(Ro,s,12,0),phase:ve(Ro,s,13,0)*Fh}})}let Fu=null;function gH(e,t,n=t){const o=`${t.x}|${t.y}|${t.w}|${t.h}|${n.x}|${n.y}|${n.w}|${n.h}`;if(Fu&&Fu.tube===e&&Fu.cle===o)return Fu.etoiles;const r=lm(e,Rr(t)),s=mH(pH(e,t,n),r);return Fu={tube:e,cle:o,etoiles:s},s}function yH(e,t){if(t<0)return{x:e.x0,y:e.y0,r:0,alpha:0,eclat:1};const n=Math.max(0,Math.min(1,(t-e.depart)/vt.vol)),o=1-Math.pow(1-n,3),r=1-o,s=sr((t-e.depart-vt.vol/2)/vt.eteint),i=.85+.15*Math.sin(t*9+e.phase);return{x:e.x0+(e.x1-e.x0)*o,y:e.y0+(e.y1-e.y0)*o,r:vt.r*(.6+.8*e.taille)*(.7+.5*r),alpha:sr(t/vt.allume)*(1-s)*e.force*(vt.calme+(1-vt.calme)*r)*i,eclat:r}}const Ww=kr.depart.carte.de,bH=ae.parait;function xH(e,t=!1){if(e<0||t)return-1;const n=e*q;return Math.max(0,Math.min(1,(n-Ww)/(bH-Ww)))}function vH(e,t,n,o){const r=kr.depart.carte,s=Math.max(0,Math.min(1,e)),i=2*t.r,a=sr(s),c=i+(n.w-i)*sr(s*1.1),u=i*(1-(1-r.ecrase)*sr(s/r.ecraseA)),f=u+(n.h-u)*sr((s-r.ecraseA)/(1-r.ecraseA)),d=Math.min(c,f)/2,h=sr((s-.15)/.6);return{cx:t.x+(n.x+n.w/2-t.x)*a,cy:t.y+(n.y+n.h/2-t.y)*a,w:c,h:f,rayon:Math.min(d,d+(o-d)*h),balle:1-sr(s/.55),fond:sr((s-.05)/.5),bord:sr((s-.35)/.65)}}const Hw=Math.PI*2,{trait:Xu,juste:Yw,faux:Xw}=ae.couleurs;function Kw(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=vL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],h);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*ae.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=ae.filsPas){const L=d[w];if(L.z-h<.4)continue;const[E,C]=p(L,h),[P,S]=p(L,L.z);e.moveTo(E,C),e.lineTo(P,S)}e.globalAlpha=g*ae.fils*c,e.lineWidth=ae.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],d[w].z);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*ae.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,b,r*1.6,0,Hw),e.fillStyle=Ie.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[v,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(v,A,r*1.2,0,Hw),e.fillStyle=o,e.fill(),e.globalAlpha=g}function MH(e,t,n){const o=e.pts[t],r=o[o.length-1];return vL(e,t,n)(r,r.z)}function W1(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[wH,AH,CH]=Ie.fondRgb,F9=`rgba(${wH},${AH},${CH},${ae.carte.fond})`;function Xy(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=ae.carte,c=e.globalAlpha;for(let u=t.pts.length-1;u>=0;u--){const f=ud(t,u,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(u):{part:1,alpha:1,marques:1};if(d.alpha<=0)continue;const h=XU(t,u),p=s?s(u,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;if(e.save(),!r&&d.alpha<1){const w=Uc(n);e.translate(0,-(1-d.alpha)*(f.cy-(w.y+w.h/2)))}f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),W1(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=F9,e.fill();const M=h.tenu,v=M&&t.verdict>=0?h.faux?Xw:Yw:null;e.strokeStyle=v??Xu,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,Kw(e,t,u,h.faux?Xw:Xu,2.2,d.part,f,m,g,y),u===t.iVrai&&CL(t)&&(e.globalAlpha=b*f.trace,Kw(e,t,u,Yw,3,YU(t,r),f,m,g,y,!1)),e.restore());const A=b*g*f.trace*(d.marques??1);A>0&&(LH(e,xL(f),M,v??Xu,A),kH(e,u+1,f,v??Xu,A)),e.restore()}e.globalAlpha=c}function kH(e,t,n,o,r){const s=ae.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function LH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:ae.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,W1(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}const $u=8;function EH(e,t,n,o=n){if(t.sortie<0)return;const r=t.sortie*q,s=kr.depart.etoiles,i=gH(t,n,o);if(!i.length)return;const a=Array.from({length:$u},()=>[]);for(const f of i){const d=yH(f,r),h=Math.min($u-1,Math.floor(d.alpha*$u));h<=0||a[h].push(d.x,d.y,d.r,d.eclat>.05?s.halo*d.eclat:0)}const c=Ie.etoiles[0],u=(f,d)=>{e.beginPath();for(let h=0;h+3<f.length;h+=4){const p=d?f[h+3]:f[h+2];p<=0||(e.moveTo(f[h]+p,f[h+1]),e.arc(f[h],f[h+1],p,0,Math.PI*2))}e.fill()};for(let f=1;f<$u;f++){const d=a[f];if(!d.length)continue;const h=(f+.5)/$u;e.fillStyle=`rgba(${c},${(h*.22).toFixed(3)})`,u(d,!0),e.fillStyle=`rgba(${c},${h.toFixed(3)})`,u(d,!1)}}function SH(e,t,n,o,r,s=!1){const i=xH(t.sortie,s);if(i<0||i>=1)return;const a=lm(t,Rr(o)),c=ud(n,0,r),u=ae.carte,f=vH(i,a,c.boite,u.rayon*c.s),d={x:f.cx-f.w/2,y:f.cy-f.h/2,w:f.w,h:f.h},h=e.globalAlpha;e.save(),W1(e,d,f.rayon),f.fond>0&&(e.globalAlpha=h*f.fond,e.fillStyle=F9,e.fill()),f.balle>0&&(e.save(),e.clip(),e.globalAlpha=h*f.balle,e.translate(f.cx,f.cy),e.scale(f.w/(2*a.r),f.h/(2*a.r)),ev(e,0,0,a.r,{balle:t.balle,w:[0,0,0],contact:dx(t.roulis),lisere:Ye,liseA:1-i}),e.restore(),W1(e,d,f.rayon)),f.bord>0&&(e.globalAlpha=h*f.bord*u.bord,e.strokeStyle=Xu,e.lineWidth=1,e.stroke()),e.restore(),e.globalAlpha=h}let Ku=null;function $9(e,t,n,o,r=!1){r||t.verdict<0||(Ku?.ch!==t&&(Ku={ch:t,texte:o()}),Ku.texte&&R9(e,Ku.texte,t.verdict*q,n,void 0,t.cache&&!Es(t)))}function PH(){Ku=null}const TH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},DH=8,BH=350,RH=.0015;function Is(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function FH(e){const t=Is("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Is("div","tc-tete"),o=Is("div","tc-textes"),r=Is("p","tc-question",jU),s=Is("p","tc-verdict");s.setAttribute("role","status");const i=Is("p","tc-aide");o.append(r,s,i);const a=Is("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Is("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let u=null;c.addEventListener("click",()=>{u&&ML(u)}),a.addEventListener("click",()=>{u&&AL(u)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,v=""){u=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Es(g),L=A?g.verdict*q:-1,E=ne(),C=A?E?Math.max(0,1-L/vs.disperse):0:1;m(r,C);const P=ae.question,S=A?E?L>=P.verdictDe?1:0:TH((L-P.verdictDe)/P.verdictEn):0,T=VU(g);d(s,T,()=>{s.textContent=T}),m(s,S);const F=A?v:"";d(i,F,()=>{i.textContent=F}),m(i,S);const B=wL(g);d(a,`${A},${B},${M}`,()=>{h(a,M&&!A),a.disabled=!B});const $=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,R=xL(ud(g,g.ici,y)),U=I?`${R.x-y.x},${R.y-y.y},${R.w}`:"part";d(c,`${$},${A},${w},${U}`,()=>{c.setAttribute("aria-checked",String($)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${R.x-y.x}px`,top:`${R.y-y.y}px`,width:`${R.w}px`,height:`${R.h}px`})})},mesurerQuestion(g){return sL(r,g)},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ie(t),t.remove()}}}function $H(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},u=m=>{const g=Uc(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[v,A]=u(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-v,cy:M.y-A},s&&(s.glisse=!0),x4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,L]=u(y),E=r.z0*A.d/Math.max(r.d0,1);P1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-L-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,v=m.clientY-s.y;if(Math.hypot(M,v)>DH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){P1(g,g.zoom,{x:s.px+M,y:s.py+v});return}if(s.sens??=Math.abs(v)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){x4(g,M/Uc(y).ecart);return}NU(g,(s.dernierY-m.clientY)/(Uc(y).h*ae.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const L=Math.max(1,performance.now()-g.t)/1e3;OU(y,(m.clientX-g.x)/Uc(b).ecart/L);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[v,A]=a(m.clientX,m.clientY);if(!_U(y,b,v,A))return;const w=performance.now();w-i<BH?(QU(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),UU(g,Math.exp(-m.deltaY*RH)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const I9=.05;function H1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of eE){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+I9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function q9(e,t,n,o,r=I9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=tE[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-ri/2)*o-r,c+(d.v-ri/2)*o-r,ri*o+2*r,ri*o+2*r)}}e.clip()}function IH(e,t,n,o,r){if(t.echelle<=.01)return;const s=mm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>wa){e.beginPath();for(const c of tE[n])c.h<=r||e.rect(t.x+(c.u-ri/2)*s-.1,t.y+(c.v-ri/2)*s-.1,ri*s+.2,ri*s+.2);e.clip()}e.fillStyle=Ye,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=H,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=H,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function _9(e,t,n,o,r,s,i,a=!1){const c=nQ(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=H,e.fill(),e.globalAlpha*=ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let $h=null;function qH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return $h?.cle!==o&&($h={cle:o,ch:rQ(e,t)}),$h.ch}md(()=>{$h=null});let Dn=null,Wr=null,Hc=null,Ky=null,E0=null;const Dc=(e,t)=>({x:0,y:0,w:e,h:t});function O9(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const U9=()=>O9().y;function N9(e,t){const{x:n,y:o}=O9();return{x:n,y:0,w:e,h:t+o}}const Ul=(e,t)=>{const n=U9();return{x:0,y:-n,w:e,h:t+n}};function Q9(){const e=l.gcTube,t=!!e&&e.sortie>=0&&!!l.gcChoix&&!ne(),n={rogne:cl(),rayonMax:1/0,zephyr:!t,lueur:1};return l.gcT<XN&&!ne()?{...n,balle:_H}:n}function _H(e,t,n,o,r){const s=l.gcT,i=o/hs;_9(e,s,t,n,i,l.height,Ye);const a=iy(s);if(!(a>=sf)){if(a<=wa){r();return}e.save(),H1(e,a,t,n,i),r(),e.restore()}}let An=null;function OH(){const e=D("cassureFond"),t=j.largeur,n=j.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!An||An.canvas!==e){const s=e.getContext("2d");if(!s)return null;An={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(An.l!==t||An.h!==n||An.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),An.l=t,An.h=n,An.dpr=o);const{ctx:r}=An;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function j9(){An&&(An.canvas.width=0,An.canvas.height=0,An=null)}function UH(e,t){const n=l.gcTube,o=l.gcPhase,r=ne(),s=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&(m8(n.sortie,r).opacite>0||!r&&n.sortie>=0&&n.sortie*q<g8);if(!n||!s){j9();return}const i=OH();if(!i)return;if(i.translate(j.origine.x,j.origine.y),o==="effondrement"||o==="entree"){NH(i,e,t);return}const a=i.globalAlpha;i.globalAlpha=a*mU(l.gcEssais,l.gcT,r),l.gcQuestion&&lH(i,n,l.gcQuestion,l.gcT,Dc(e,t),cl()),Kg(i,n,Dc(e,t),Q9()),r||EH(i,n,Dc(e,t),cl()),l.gcChoix&&SH(i,n,l.gcChoix,Dc(e,t),Ul(e,t),r),!l.gcQuestion&&uL(l.gcEssais)&&rH(i,n,Dc(e,t),cl(),()=>{const c=D("tawCanvas");return Wr&&c?Wr.mesurerAnnonce(c):null}),i.globalAlpha=a}md(j9);function NH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=Dc(t,n),i=e.globalAlpha;if(ne()){const T=Xo(r).entree;if(T<=0)return;e.globalAlpha=i*T,Kg(e,o,s,Q9()),e.globalAlpha=i;return}const a=NC(r);if(a<QH)return;const c=Dl(r,!1),u=Dl(Math.max(ws,r-zO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Rr(s),d=c.r/Yk(),h=cl(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(T,F)=>[f.cx+(T-c.x)/d,f.cy+(F-c.y)/d],[M,v]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),Kg(e,o,s,{rogne:{x:M,y:v,w:A-M,h:w-v},rayonMax:u.r/d*(1+jH),zephyr:!1,lueur:dL(r)}),e.restore();const L=h.x-u.x,E=h.x+h.w-u.x,C=h.y-u.y,P=h.y+h.h-u.y;Math.max(Math.hypot(L,C),Math.hypot(E,C),Math.hypot(L,P),Math.hypot(E,P))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const QH=.01,jH=.05;function GH(e){const t=D("lavisFond")?.clientHeight||l.height;return g1(e,t).y-j.origine.y}function zH(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=Cs();if(ne()){Xy(e,o,Ul(t,n),_g(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=j.origine.y,c=Ul(t,n),u=m5(r,a+c.y+ae.haut/2,i,!1);if(u<1&&l.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-u),$9(e,o,c,G9),e.globalAlpha=f}Xy(e,o,c,1,!1,(f,d)=>m5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function VH(e,t){const n=l.gcChoix;if(!n)return null;const o=ud(n,n.iVrai,Ul(e,t)),[r,s]=MH(n,n.iVrai,o);return{x:r,y:s}}let Xi={masque:"",stick:"",bandeau:""};function JH(e,t,n){if(l.gcPhase!=="retour")return;const o=Cs(),r=ne(),s=l.gcChoix,i=D("tawCanvas");if(Dn&&s&&i){const u=GH(o),f=xe.page.masque,d=r?_g(o)<=0:u-f>=n,h=U9();Dn.poser(s,N9(t,n),d?0:r?Math.round(_g(o)*100)/100:1,!1);const p=r||d||u+h<=0?"":`linear-gradient(to bottom, transparent ${(u+h-f).toFixed(1)}px, #000 ${(u+h).toFixed(1)}px)`;p!==Xi.masque&&(Xi.masque=p,Dn.racine.style.maskImage=p,Dn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==Xi.bandeau&&(Xi.bandeau=a,sk((u,f)=>fI(u,f,o,r)));const c=(r?o>=zC.main?1:0:dI(o)).toFixed(2);if(c!==Xi.stick){Xi.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function WH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=Ul(t,n),s=l.gcChoix,i=ne();if(XH(),YH(uL(l.gcEssais)?!l.gcQuestion&&!s?dU(o.age,i):0:null,gU(l.gcEssais,l.gcT,i)),!s)return Dn?.cacher(),!0;const a=BU(o,i);$9(e,s,r,G9,i),Xy(e,s,r,1,i,null,u=>FU(o,u,i));const c=D("tawCanvas");return c&&KH(c).poser(s,N9(t,n),a,Ih(),HH(s)),!0}function HH(e){const t=l.gcEssais;return!t||e.verdict<0||!Es(e)?"":yU(t)}function G9(){const e=D("tawCanvas");return Dn&&e?Dn.mesurerQuestion(e):null}function YH(e,t){if(!(!Wr&&(e??0)<=0&&t.alpha<=0)){if(!Wr){const n=D("tawStage");if(!n)return;Wr=hU(n)}Wr.annonce(e),Wr.etiquette(t.texte,t.alpha)}}function XH(){const e=l.gcQuestion,t=cH(),n=D("tawCanvas");if(!e||!n||!t.length&&!Hc)return;if(!Hc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Hc={racine:u,boutons:new Map,ecrit:""}}const o=Hc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",av(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),Ev(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function KH(e){return Dn||(Dn=FH(D("tawStage")??e.parentElement??document.body),Ky=$H(e,()=>({ch:l.gcChoix,b:Ul(l.width,l.height),ouvert:Ih()})),E0=t=>{const n=l.gcChoix;if(!(!n||!Ih())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")JU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||WU(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",E0,!0),Dn.racine.addEventListener("click",t=>{Ih()||(t.preventDefault(),t.stopPropagation())},!0),Dn)}function Ih(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&$U(l.gcTube)}function ZH(){Dn?.retirer(),Dn=null,Hc?.racine.remove(),Hc=null,Wr?.retirer(),Wr=null,sH(),PH(),hH(),Ky?.(),Ky=null,E0&&window.removeEventListener("keydown",E0,!0),E0=null}function eY(){ZH(),Xi={masque:"",stick:"",bandeau:""}}md(eY);let x,qh=null;function ko(e){return qh??e}function tY(e){x=e}let Zw=!1,eA=!1;function nY(e,t){if(e===Zw&&t===eA)return;Zw=e,eA=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function Y1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function oY(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;Y1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;Y1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function z9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function V9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);z9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function J9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);z9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Zy(e,t){x.fillStyle=e;for(let n=0;n<4;n++)V9(t,n);x.fillStyle=hd(e,.35);for(let n=0;n<4;n++)J9(t,n)}function rY(e,t,n){x.fillStyle=e,V9(t,n),x.fillStyle=hd(e,.35),J9(t,n)}function W9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function sY(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function eb(e,t){if(e.muet)return;const n=Mg(e),o=(.3+.7*V((e.life??0)/Math.max(1,e.fuse??1),0,1))*ml;x.save(),x.globalAlpha=o,x.strokeStyle=H,x.fillStyle=H,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*sY(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function nh(e){return e==="mote"?Ra:Li}function iY(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Up/2)}function H9(e,t,n,o,r,s=Np.lavis){QL(x,e,t,n,o,r,s)}function Y9(e){const{couleur:t,alpha:n}=bh(e*Dr.terniT,cu);return{couleur:t,alpha:n,queue:hd(t,hi.encre),alphaQueue:n*hi.opacite}}function aY(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=Y9(e.terni);ZW(x,e,t,n)}function cY(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=Y9(e.terni);eH(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,H9(0,0,e.largeur,t,e.a*n),x.restore())}function tb(e){const t=e.y??0;if(e.t==="bomb"){const o=fd(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=dd(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function lY(e){const t=e.gc,n=Mv(e),o=l.gcT,r=e.x-t.x0,s=yi(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?Ba:ko(Xe):ko(H),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&tA(a.poly,r,s);x.fill();for(let a=i?La:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||X9(WN(u))!==a||(c||x.beginPath(),tA(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/La,x.fill())}x.globalAlpha=n,ml=n*XL(e),(e.t==="bomb"||e.t==="bombsq")&&ml>0&&eb(e,tb(e)),ml=1,x.globalAlpha=1}const La=8;function X9(e){return Math.max(0,Math.min(La,Math.round(e*La)))}function tA(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let ml=1,Zu=1;function nb(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?Ba:ko(Xe);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??ge;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),Zy(pn(nh("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:bh(e.terni,pn(Li),yr),o=n?n.couleur:pn(nh("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:bh(e.terni,pn(Li),yr),o=n?n.couleur:pn(nh("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?rY(o,s,e.branche):Zy(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:pn(nh("mote")),alpha:1}:bh(e.terni,pn(Ra)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=Up,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=ko(Xe);const n=$8(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=ko(H);for(const{cote:n,rect:o}of Ms(e,l.height)){const[r,s,i,a]=o,c=OL(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=ko(H),x.strokeStyle=ko(H),x.lineWidth=2;const n=fd(e);x.beginPath(),x.arc(e.x,t,n,0,7),D1(e)?x.stroke():x.fill(),eb(e,tb(e));return}if(e.t==="bombsq"){x.fillStyle=ko(H),x.strokeStyle=ko(H),x.lineWidth=2;const n=dd(e);Y1(e.x-n,t-n,n*2,n*2,3),D1(e)?x.stroke():x.fill(),eb(e,tb(e));return}if(e.t==="heart"){const n=e.rare?Ra:cu,o=e.rare&&!ne()?Hz(e.battu??0):1,r=(e.s??0)*vv*o;H9(e.x,t,r,n,1,Np.cueilli),e.rare&&(x.globalAlpha=.75*Zu,x.strokeStyle=hd(n,.35),x.lineWidth=.8,x.beginPath(),NL(x,e.x,t,r+on.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=ko(H),x.strokeStyle=ko(H),x.lineWidth=2,oY(e)}function uY(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function nA(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*uY(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const oA=new WeakMap;function fY(e){const t=Vt()*sn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*sn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=H;const i=t*jD+qx()*sn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(oA.get(e)??0)+1;oA.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,nA(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,nA(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function rA(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=Ye,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=H,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=H,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function K9(e,t,n=1){rA(2,-5,e,t,n),rA(2,5,e,t,n)}function dY(){x.strokeStyle=Ye,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function sA(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=H,x.lineWidth=1,x.lineJoin="round",x.fillStyle=of(Ye,We.papier),Y1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=Pz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=Ye,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=Zv(r),x.fillStyle=H,x.textAlign="left",x.textBaseline="middle";const b=x.measureText(w0[0]).width,M=x.measureText(w0[1]).width,v=-Ey(s,b,M,r)/2;for(const A of Az(s,b,M,r))x.fillText(w0[A.i],v+A.x,.5);x.restore()}function Zv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function hY(){if(l.apercu)return;const{bulles:e}=l.peur,t=ne(),n=t?Ez(bm()):0;if(t?n===0:e.length===0)return;x.save(),x.font=Zv(We.corps);const o=x.measureText(w0[0]).width,r=x.measureText(w0[1]).width;if(t){const s=Ey(n,o,r,We.corps)+2*Sz,i=gS(l.birdX,l.birdY,s,l.width);sA(i.x,i.y,s,i.h,We.corps,n,0,1,1,i.tx,i.ty)}else{const s=Ey(1,o,r,We.corps);for(const i of e){const a=Lz(i,s,l.width,l.height);sA(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function iA(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=Zv(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=Ye,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=H,x.fillText(e,0,.5),x.restore()}function pY(){if(!l.apercu){if(ne()){const e=qz(gS(l.birdX,l.birdY,0,l.width).h);e&&iA(e.texte,e.x,e.y,It.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Iz(e);iA(yS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function mY(){const e=l.cueillette;if(!e||ne())return;const t=Zz(e.age);t!==null&&nb({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ra:cu,o=Kz(e.age);for(const r of e.rare?Yz(e.age):o?[o]:[])x.strokeStyle=of(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const xc=[2,80,87],_h=[40,171,186],gY=[74,145,159],Cf=()=>tm(gY),ob=[1,99,111],aA=[24,102,113],Z9=[15,109,122],yY=[171,211,235],bY=[3,79,88],yn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,xY=18;function an(e,t){const n=1/(Ls()||1),o=Math.min(255,(xc[0]+(_h[0]-xc[0])*e)*n),r=Math.min(255,(xc[1]+(_h[1]-xc[1])*e)*n),s=Math.min(255,(xc[2]+(_h[2]-xc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function eM(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ai(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?$R(u,r,s):[0,0],h=e*(1+t*(.5+.5*eM(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function X1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ci(e,t=!0){const n=e.length,o=X1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=X1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function cA(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=V((.5+.5*eM(u-n*1.7,t*1.4))*o,0,1),d=X1(e,a===0?i-1:a-1,a),h=X1(e,a,c),p=e[a];x.strokeStyle=an(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let Q2=null;function vY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function MY(){if(l.bouOn){const e=l.bouPh,t=ee.r,n=ee.dur-l.bouT-(ne()?0:ee.ondeImplo),o=V(n/xY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=ee.endWin){const v=l.bouT/ee.endWin,A=3+Math.round(v*15),w=.92-.62*(1-v)*(1-v);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*v*v,a=(1-v)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,yn(Cf(),0)),h.addColorStop(.66,yn(Cf(),(.06*r).toFixed(3))),h.addColorStop(.88,yn(ob,(.18*r).toFixed(3))),h.addColorStop(1,yn(ob,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ai(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=an(.06,.2*r),ci(y),ci(ai(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const b=ai(t*p,.3+a,e*.85+.6,m,g,f),M=ai(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=an(.22,.42*r),ci(b),ci(M,!1),x.fill("evenodd"),cA(b,e*.85,m,i,r,1.1),cA(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let v=0;v<22;v++){const A=v/22*6.2832+m*.8,w=.5+.5*eM(A,e*.7+v*.13),L=(.86+.04*Math.sin(e*.9+v))*t,E=L+(.1+.12*w)*t,C=.16*Math.sin(e*.6+v*1.7),P=V(w*i,0,1);x.strokeStyle=an(P,(.1+.3*P)*r),x.lineWidth=.4+.5*w,x.beginPath(),x.moveTo(Math.cos(A)*L,Math.sin(A)*L);const S=A+C,T=(L+E)/2;x.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(A+C*.4)*E,Math.sin(A+C*.4)*E),x.stroke()}Q2??=vY();for(const v of Q2){v.a+=v.v*(1+.4*Math.sin(e*.5+v.ph));const A=v.r+.07*Math.sin(e*1.3+v.ph*2),w=V((A-.76)/.4,0,1)*i;x.fillStyle=an(w,(.22+.55*w)*r),x.beginPath(),x.arc(Math.cos(v.a)*A*t,Math.sin(v.a)*A*t,v.s,0,7),x.fill()}x.restore()}else Q2=null;TY(),BY(),RY(),$Y()}function wY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ne()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=yn(Cf(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,yn(aA,0)),r.addColorStop(1,yn(aA,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const AY={bleue:Ei,rouge:au};function CY(){if(!ne())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=of(pn(AY[e.cote]),Number((st.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function kY(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,ee.r*.8,l.birdX,l.birdY,ee.chaleurR);return e.addColorStop(0,yn(_h,.95)),e.addColorStop(.25,yn(Cf(),.8)),e.addColorStop(.6,yn(ob,.35)),e.addColorStop(1,yn(Z9,0)),e}function LY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function EY(e){const t=ee.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??ge;return Math.abs(V(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function SY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function PY(e){const t=e.bouFis;if(!t)return;const n=V((t.t+1)/ee.fisDur,0,1),o=e.w??ge,r=SY(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of Ms(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=V(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=an(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function TY(){if(l.bouOnde<0||!l.bouOn||ne())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=ee.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<ee.ondeImplo){const a=l.bouOnde/ee.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ci(ai(f,.08,s*.9,s*.3)),x.strokeStyle=an(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,yn(yY,(.85*d).toFixed(3))),h.addColorStop(.5,yn(Cf(),(.45*d).toFixed(3))),h.addColorStop(1,yn(Z9,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-ee.ondeImplo)/ee.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;ci(ai(u,.1,s*.9,s*.3)),x.fillStyle=an(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=an(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);ci(ai(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=an(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function DY(e,t){if(e===0){W9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function BY(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?V(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),DY(e.forme,e.s),x.globalAlpha=t,x.fillStyle=H,x.fill(),x.fillStyle=an(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function RY(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=V(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=an(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=Xe):(x.globalAlpha=1,x.fillStyle=an(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function FY(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?yn(bY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function $Y(){if(l.bouPop<0)return;const e=l.bouPop/j8,t=1-(1-e)*(1-e)*(1-e),n=ee.r+(l.bouPopR*1.05-ee.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=an(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),ci(ai(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=an(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function IY(){const{braise:e}=l;if(!e)return;x.save();const t=pn(Li);x.fillStyle=t;const n=e.noir?[]:Bx(e,yr);for(const r of n)x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1;const o=e.trem!==void 0&&!ne()?bC(e.trem,yr):{dx:0,dy:0};if(x.translate(e.x+o.dx,e.y+o.dy),x.rotate(e.rot),e.noir){const{pas:r,c:s}=iE(e.s),i=r/2+.05;x.beginPath(),s.forEach((a,c)=>{aE(e,c)||x.rect(a.x-i,a.y-i,2*i,2*i)}),x.clip()}Zy(t,e.s),x.restore()}function qY(){const{relic:e}=l;if(!e)return;x.save();const t=pn(Ra);if(!l.injecting){x.fillStyle=t;for(const r of Bx(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ne()?bC(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=iY(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=Up,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function _Y(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=pn(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=pn(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function OY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function UY(){if(l.shards.length){x.save();for(const e of l.shards){let t=V(e.s/6,.25,1);if(e.a!==void 0&&(t*=V(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of OY(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?Nx(e.col):H,x.fill(),x.restore()}}x.restore()}}function NY(){if(l.pulses.length){x.save(),x.strokeStyle=H,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/n8;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function QY(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=V(V(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let j2=!1;function jY(){x.globalAlpha=1;for(const e of UG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>O8(i.glycine??0,i.life/i.maxLife*WE(i)*U8(Vp,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function GY(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=B$(l.gcT);if(t<=.01)return;const n=kl(Er(),us()),o=Ue.lisere.largeur;for(let r=La;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||fs(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?X9(Mv(a)):La)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&D1(a))!==s)){for(const u of EN(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=Ue.lisere.force*t*r/La,x.lineWidth=s?xv+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function eP(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=H,x.strokeStyle=H,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(zY()||JY()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!j2){j2=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),eP(e),x.restore(),j2=!1;return}const n=p_();if(l.dlBoule>0||n>0){tX(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const v=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/v)%2===1}const r=l.rebuildT>0?1-l.rebuildT/Z6:1;if(l.rebuildT>0){x.save(),x.fillStyle=H;for(let v=0;v<11;v++){const A=v*.5712+r*.9,w=(1-r)*(30+v*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const L=2.2+v*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),x.rotate(A+r*3),W9(0,0,L),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=hu();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const v=r-1,w=.55+.45*(1+2.70158*v*v*v+1.70158*v*v);x.scale(w,w),x.globalAlpha*=Math.min(1,r*1.9)}const i=ne(),a=l.gcPhase==="montee"?tP(l.gcT,i):0,c=l.gcPhase==="montee"?tM(l.gcT,i):0,u=l.gcPremier,f=l.gcT-_e.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?v=>(u.noirZephyr.get(v)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(v,A)=>(u.noirYeux.get(100*v+A)??1/0)<=f:void 0,g=a>wa||d;g&&(x.save(),H1(x,a,0,0,1,h));const y=Qz(s.rot,i);y?(x.beginPath(),PR(s.queue).forEach((v,A)=>{const[w,L]=y(v);A?x.lineTo(w,L):x.moveTo(w,L)}),x.closePath()):Jp(x,s.queue),o?x.stroke():x.fill();const b=l.gcPhase==="montee"&&i?$C(l.gcT):0;if(b>.004&&!o){const v=x.globalAlpha;x.globalAlpha=v*b,x.lineWidth=Kx,x.strokeStyle=kl(Er(),us()),x.stroke(),x.globalAlpha=v,x.strokeStyle=H,x.lineWidth=1.5}g&&x.restore();const M=c>wa||p;if(M){x.save();const v=l.gcPhase==="montee"?Y0(l.gcT):0;q9(x,c,Av(v),mm(v),void 0,m)}if(l.stunTimer>0)x.strokeStyle=H,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const v=l.cueillette!==null&&eV(l.cueillette.age),A=l.gcPhase==="montee",w=A?Y0(l.gcT):uS(i);if(v)dY();else if(w>.01){const L=A?nP(Dl(l.gcT,i),l.birdX,l.birdY,1,w):wz(...B1(l.lookX,l.lookY),i),E=y?(C,P)=>{const[S,T]=y([C,P],jn.yeux);return[S-C,T-P]}:void 0;Wf(x,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:We.yeux),L,E)}else{const[L,E]=B1(l.lookX,l.lookY);K9(L,E,s.ouv)}}M&&x.restore(),x.restore(),x.globalAlpha=1}function tP(e,t){return e<Za?iy(Math.max(0,e-_e.relais),t):iy(e,t)}function tM(e,t){return e<Za?P4(Math.max(0,e-_e.relais),t):P4(e,t)}function zY(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ne(),t={x:l.birdX,y:l.birdY},n=rv(e),o=lv(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&G2(o,0,o.alpha*(1-o.roule)),o.roule>0&&G2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=kl(Er(),us());_9(x,r,o.x,o.y,o.echelle,l.height,s);const i=Cv(r)>.01;return G2(o,o.roule,o.alpha,tP(r,!1),i),i&&VY(o,t,n),!0}function VY(e,t,n){const o=l.gcT,r=Y0(o),s=hu(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=Av(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=qH(t,n,VO()),p=aQ(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=tM(o,!1);m>=sf||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>IH(x,g,y,r,m)),x.restore())}function JY(){if(l.gcPhase!=="retour")return!1;const e=Cs(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ne()?uI(e,t,n):lI(e,VH(l.width,l.height)??t,t,n);return o&&WY(o),!0}function WY(e){const t=hu();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),Jp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,Dx(x,e.roule,hs,t.queue)}x.fillStyle=H,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,x.strokeStyle=H,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=Er();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=B1(l.lookX,l.lookY);K9(r,s,t.ouv)}else Wf(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function G2(e,t,n,o=0,r=!1){if(o>=sf)return;const s=hu(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>wa;a&&(x.save(),H1(x,o)),x.fillStyle=H,Dx(x,t,hs,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=Kx/e.echelle,x.strokeStyle=kl(Er(),us()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:Xo(l.gcT).entree,u=Y0(l.gcT),f=e.croise?0:tM(l.gcT,!1);c<1&&!r&&f<sf&&(x.globalAlpha=n*(1-c),f>wa&&(x.save(),q9(x,f,Av(u),mm(u))),Wf(x,Math.max(s.ouv,Math.min(1,u*3)),u,nP({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>wa&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&H1(x,o,e.x,e.y,e.echelle),ev(x,e.x,e.y,hs*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:kl(Er(),us()),liseA:e.lisere}),x.restore())}function nP(e,t,n,o,r){const[s,i]=B1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return fS(s,i,a/u*o,c/u*o,r)}function oh(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const HY=[-2.05,-1.35,-.7,-.05,.6,1.25],YY=[-1.75,-.85,.25],XY=10,KY=8,ZY=60;function eX(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=H,x.lineCap="round",x.lineWidth=1,HY.forEach((s,i)=>{if((Math.floor(o/KY)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,YY.forEach((s,i)=>{const a=ZY,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=Ye,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function tX(e,t){const n=re.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=pF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(oh(p*1.3)-.5)*2.4*h,g=l.birdY-c+(oh(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/XY),b=oh(y)*Math.PI*2,M=.55+.45*oh(y+71),v=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),L=d*(1-.18*A);if(mF(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(w,L),x.rotate(u),x.fillStyle=H,Dx(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),Wf(x,1-o,h,v),x.restore()}x.restore(),eX(m,g,h),a>0&&HW(x,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function Sm(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),UH(e,t),WH(x,e,t)){D5();return}zH(x,e,t),wY(e,t),FY(),CY(),hY();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),GY();const o=kY();for(const r of l.obs){if(r.dead||fs(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){lY(r);continue}r.gc&&(Zu=Mv(r),ml=Zu*XL(r),x.globalAlpha=Zu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=wx(r),c=Ax(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}nb(r);const i=r.bouChaud??0;if(i>0||o&&LY(r)&&EY(r)){const a=x.globalAlpha;i>0?(qh=an(i,1),x.globalAlpha=a*i):(qh=o,x.globalAlpha=a*l.bouFond),nb(r),qh=null,x.globalAlpha=a}r.bouFis&&PY(r),s&&x.restore(),r.gc&&(Zu=1,ml=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=V(r.life/Ke.eclatVie,0,1),x.fillStyle=H,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&fY(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=pn(Ei),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),nY(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),_Y(),IY(),qY(),sW(x),UY(),NY(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=V(r.life/42,0,1),x.fillStyle=r.col||oB,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",jY();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?Ba:r.pouvoir===void 0?LR(i):pn(oE(r.pouvoir));const a=r.bulle?FG(r):1,c=r.life/r.maxLife*a*U8(r.a??Vp,i);if(r.bulle){const u=OG(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,O8(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}QY(l.slowMotes,pn(Ei)),jW(x),aY(),mY(),pY(),XO(x,e,t),eP(n),cY(),MY(),D5(),cj(x,e,t),uj(),NW(),Ux(x,us()),fj(x),JH(x,e,t)}const lA=24,uA=8;function nX(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Te+lA,c=n-Te-lA;for(let u=t*.2;u<=t*.4;u+=uA)for(let f=a;f<=c;f+=uA){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,oX(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function oX(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of Ms({...e,x:t},r))a=Math.min(a,rX(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Te,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/di*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Te}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Te}function rX(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Te}let Wi=null,fA=null;function oP(){if(Wi)return Wi;const e=k("tawCanvas");return Wi=sx(e,(t,n)=>{l.width=t,l.height=n,l.birdX=V(l.birdX,Te,t-Te),l.birdY=V(l.birdY,rn+Te,n-rn-Te)}),tY(Wi.ctx),l.width=Wi.width,l.height=Wi.height,Wi}const rP=_D(()=>sP());function sX(){const e=X6(),t=e?performance.now():0;Sm(),e?.("vol",performance.now()-t)}function Mo(){return fA??=Ui({step:rP.pas,draw:sX}),fA}const dA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function sP(){if(!l.apercu)return qw();const e=dA.map(n=>l[n]),t=qw();return dA.forEach((n,o)=>{l[n]=e[o]}),t}const iX=40;function aX(e){sM({garderTenue:!0},!0),Pm(),l.apercu=!0,e&&cX(e(l.width,l.height)),Mo().start()}function cX({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+iX)/t),Sm()}function lX(e){if(!l.apercu)return;const t=nX(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function uX({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,dP(),(fi.actif||oM!==null)&&(zf(l,null),u9()),(!e||!T9())&&S9(),rM(),em())}function nM(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function iP(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",Mo().stop(),Em(),D("tawPauseOverlay")?.classList.add("on"),nM(!0))}function aP(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),nM(!1),Mo().start())}function rb(){l.injecting||l.apercu||(l.phase==="play"?iP():l.phase==="paused"&&aP())}function Jie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",Mo().stop(),Em(),!0)}function Wie(){l.phase==="paused"&&(l.phase="play",Mo().start())}function Hie(){return l.phase!=="paused"||(l.phase="play",sP(),Sm(),l.phase!=="play")?!1:l.injecting?(Mo().start(),!1):(l.phase="paused",!0)}function Yie(e){rP.regler(e)}let oM=null;function Xie(e){oM=e}function fX(){l.apercu||Qx()&&(l.slowActive=!0,l.slowTimer=fx,dz())}let Oh=0;const dX=["left","top","width","height"];function cP(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function lP(e){for(const t of dX)e.style.removeProperty(t)}function K1(){Oh&&window.clearTimeout(Oh),Oh=0;const e=k("tawStage");e.classList.remove("part","revient"),lP(e)}function hX(){K1();const e=k("tawStage"),t=()=>{K1(),e.classList.remove("show"),Pm()};if(!cP(e))return t();e.classList.add("part");const n=rx(e);if(!(n>1))return t();Oh=window.setTimeout(t,n)}let Uh=0;function S0(){Uh&&window.clearTimeout(Uh),Uh=0;const e=k("tawResult");e.classList.remove("part"),lP(e)}function pX(){S0();const e=k("tawResult"),t=e.classList.contains("show")&&cP(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=rx(e);return n>1?(Uh=window.setTimeout(S0,n),!0):(S0(),!1)}const uP="distance",fP="duree",hA={libre:"Vol terminé",jour:"Vol du jour"};function mX(){l.phase="over",l.live=!1,Mo().stop(),zv(),ym(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(k("tawScoreFinal").textContent=`Score ${e}`,fi.actif){const n=fi.finir(e);Ho("#tawResult .g-over-title").textContent=hA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${fi.resultat().meilleur}`)}else{const n=Zm("zephyr",e);Zm(uP,l.progress);const o=Math.floor(l.dureePas/Zn);Zm(fP,o),bt.noterVol({duree:o,score:e,distance:l.progress}),Ho("#tawResult .g-over-title").textContent=hA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${h0("zephyr")}`)}hX(),S0(),k("tawResult").classList.add("show")}function Pm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function rM(){D("tawStick")?.classList.add("on")}function gX(){Mo().stop(),mu(),zv(),ym(),ox(null),K.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,Em(),K1(),S0(),k("tawStage").classList.remove("show"),k("tawResult").classList.remove("show"),Pm()}function dP(){const e=fi.commencer();ox(e??oM),K.jour(e!==null),DD()}function yX(){ox(null)}function sM({garderTenue:e=!1}={},t=!1){const n=pX();K1();const o=k("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=oP();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),mu(),zv(),ym(),t?yX():dP(),pR(),nz(),II(),w9(),u9(),l.phase="play",l.live=!0,(!e||!T9())&&S9(),xr("tawScore",0),xr("tawSouffle",0),Zf(!1),Pi(),ik(),rM(),D("tawPauseOverlay")?.classList.remove("on"),nM(!1)}function hP(){Mo().start()}function pP(e={}){sM(e),hP()}function bX(){const e=k("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function xX(){KJ(),Sm()}function vX(){Mo().stop(),l.phase="suspended"}function MX(e,t=0,n=0,o=e){cW(),D("tiScoreSlot")?.classList.remove("on"),w9();const r=o?W6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Pi(),l.relicTimer=t8,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,zp(),OJ(l.birdX,l.birdY,t);const i=Math.round(e8*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),k("tawStage").classList.add("show"),k("tawResult").classList.remove("show"),rM(),Mo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,Mo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,Zf(!1)),!o){Gu(0),xr("tawScore",Math.floor(l.score)),Pi(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Gu(r),m&&at.suivre(m);const g=t>0?Math.max(200,t-mV):1500,y=performance.now(),b=M=>{const v=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-v,3);xr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(at.setValue(w),Gu(w),m&&at.suivre(m),v<1){requestAnimationFrame(b);return}xr("tawScore",p),at.setValue(0),Gu(0),at.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let pA=!1;function wX(){if(pA)return;pA=!0,oP(),KC({onDeath:mX,onRelicCaptured:tW,onStake:(t,n,o)=>{Pm(),at.start(t,n),requestAnimationFrame(()=>at.toEl("tiScoreSlot")),n>1?at.porterFerveur(b9(t,n)):at.setMult(o)}}),kW({togglePause:rb,activateSlow:fX,fireTirage:gW}),k("tawAgainBtn").addEventListener("click",()=>pP());const e=k("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),rb()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),aP())}),ix(()=>{l.phase==="play"&&iP()}),em()}function AX(e){l.gaugesHeld=e}const Nt={install:wX,start:pP,preparer:sM,envol:hP,placeDeDepart:bX,apercu:aX,choisirDepart:lX,finApercu:uX,stop:gX,suspend:vX,togglePause:rb,resumeFromInjection:MX,arreterSpectateur:mu,holdGauges:AX,nameInfo:yW,hideName:xX,features:ZC};function Bn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function sb(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function CX(e,t,n){return n?!!(Bn(e)===n||t.some(o=>Bn(o)===n)||n.length>=4&&(sb(n,Bn(e))<=2||t.some(o=>{const r=Bn(o);return r.length>=4&&sb(n,r)<=2}))):!1}function kX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function mP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const LX=5,EX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function ji(e){return Math.max(1,Math.min(LX,e|0))}function SX(e,t){e&&(t!=null&&(e.textContent=String(t)),Da(e,"juice-pop"))}function PX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function iM(e){return e?.querySelector(":scope > .juice-combo")??null}function xd(e,t,n=!1){if(!e)return;let o=iM(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=ji(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),Da(o,"bump"),n&&Da(o,"shake")}function gP(e,t){iM(e)?.classList.toggle("warn",t)}function rc(e){const t=iM(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function TX(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function sc(e){const t=e.combo??0,n=ji(t);if(e.scoreEl&&e.scoreValue!=null&&SX(e.scoreEl,e.scoreValue),e.host&&xd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&PX(o,r,s);const i=EX.find(a=>a.at===t);i&&TX(i.label)}let z2=null;function yP(){return z2??=nx(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw z2=null,e}),z2}const DX=`[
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
]`,BX=`{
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
}`,RX=`{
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
`,cr=JSON.parse(DX),FX=JSON.parse(BX),$X=JSON.parse(RX);function bP(e){return FX[e]??null}function IX(e){return $X[e]??null}function e0(e){return e!==""&&e!=="—"}function qX(e){return e0(e)?e.split(" et "):[]}const mA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function _X(e,t){return mA[e.kind]===mA[t.kind]}function gA(e,t){return Bn(e.title)===t||e.accepted.some(n=>Bn(n)===t)}function OX(e,t,n){return CX(e.title,e.accepted,t)?gA(e,t)?!0:!n.some(o=>o!==e&&gA(o,t)):!1}function ic(e,t){k(e).addEventListener("click",()=>{K.active||t()})}const Z1=new Set;function xP(e){return Z1.add(e),()=>Z1.delete(e)}function Kie(e){for(const t of Z1)e?t.figer():t.rendre()}function Zie(){for(const e of[...Z1])e.ecouler()}function vd({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return xP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const V2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],UX=["1","2","3","4","5","6","7","8","9","0"],NX=["W","X","C","V","B","N","'","-"],aM="⌫",yA="123",QX="ABC";function jX(e,t){return t===aM?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function vc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===aM&&n.setAttribute("aria-label","Effacer"),n}function rh(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function vP(e,t){const n=rh(V2[0].map(c=>vc(c))),o=vc(yA,"large");e.append(n,rh(V2[1].map(c=>vc(c))),rh([...NX.map(c=>vc(c)),vc(aM,"large")]),rh([o,vc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?UX:V2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?QX:yA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=jX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(Vf),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const GX="(orientation: landscape) and (max-height: 500px)",Mr={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},MP=42,zX=24,gl=e=>Math.min(1,Math.max(0,e)),ib=e=>e*e*(3-2*e),wP=e=>1-(1-e)**3;function ma(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function AP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function CP(){return matchMedia(GX).matches}function VX(e,t,n,o=Mr.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return gl((e-t*s)/r)}function JX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,MP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function kP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function LP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function cM(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function WX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function EP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/Mr.duree):Math.max(n,t-c/Mr.retour)},i=Ui({step(){return s(1e3/Zn),t!==n},draw:r}),a=c=>{n=c,AP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){CP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*Mr.retour):0,pas(c){s(c),r()}}}function HX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ma(e,s,1)*t,y:ma(e,s,2)*n,rayon:n*.5+ma(e,s,4)*n*.45,retard:ma(e,s,3)*.32}))}function YX(e,t){const{style:n}=e.el;if(t<=0){SP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-ib(gl((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(Mr.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),cM(n);return}n.filter=`blur(${(ib(gl(t*1.7))*Mr.flou).toFixed(2)}px)`,LP(n,kP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*wP(gl((t-o.retard)/.62))}))))}function SP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),cM(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function PP(e,t){let n=[];return EP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=JX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:HX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>YX(r,VX(o,s,n.length)))},rendre(){for(const o of n)SP(o),o.eau.remove();n=[]}})}function XX(e,t,n=zX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ma(f,d,7)*.4)*a,p=r+(f+.3+ma(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function KX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function ZX(e,t){let n=null,o=[];return EP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=XX(r,KX(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,MP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ma(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-Mr.ecart);n.style.opacity=(1-ib(gl((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(Mr.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),LP(n.style,kP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*wP(gl((r-i.d*Mr.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),cM(n.style),delete n.dataset.eau),n=null,o=[]}})}const ep=new WeakMap;function TP(e){const t=ep.get(e);t!==void 0&&clearTimeout(t),ep.delete(e)}function DP(e){TP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function Tm(e,t=!1){TP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!CP()||AP()){e.classList.remove("part"),ie(e);return}e.classList.add("part"),ep.set(e,setTimeout(()=>{ep.delete(e),e.classList.remove("part"),ie(e)},Mr.listePart))}const eK={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function tK(e,t,n,o=Math.random){const r=eK,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const v=a(M,b,u.w,u.h);v<y&&(y=v,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const sh=2e4,BP=45e3,bA=4e3,xA=.45,nK=2400,oK=2600,rK=3800,sK=2e3,iK=2400,aK=[0,.2,.4,.55,.7];let Dm=!1,Ki=[],Zo=null,P0=0,es=0,Xn=!1,T0=0,Or=0,D0=3,tp=0,Uo=!1,mr=0,np=!0,lM=0,Je=!1,li=[],op=0,Gs=0,ab=[],Bm=[],kf=0,zs=[];const rp=new Set,ja=PP(()=>k("stage"),()=>zs.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function cK(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function lK(){const e=Je?aK[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,lM/8);return{cap:xA-(xA-.2)*e,start:bA+(8e3-bA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function uK(){if(Je){const t=cr.filter(n=>n.tier===K.level);return Zh("pixele",t.length?t:cr,n=>n.title)}Ki.length||(Ki=Gt(cr.map((t,n)=>n)));let e=Ki.pop();return Zo&&cr[e].title===Zo.title&&Ki.length&&(Ki.unshift(e),e=Ki.pop()),cr[e]}function fK(e){const t=k("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=tK(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const dK=/[a-z0-9\u00c0-\u024f]/i;function RP(e){return dK.test(e)}function hK(e){const t=[...e].map(RP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=Gt(n.filter(i=>!o(i)));return r.concat(s)}function pK(e,t){return t>0&&e>=t?1:0}function mK(e){ab=[...e].map(n=>({ch:n,letter:RP(n)})),Bm=hK(e),kf=0;const t=k("amask");t.style.setProperty("--mask-n",String(ab.length)),t.classList.remove("rate")}function cb(){const e=new Set(Bm.slice(0,kf)),t=k("amask");ie(t),ab.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function gK(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),rp.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);rp.add(a)})}function FP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function uM(){for(const e of rp)clearInterval(e);rp.clear()}function yK(e){const t=document.createElement("span");t.className="flag";const n=IX(e);return n?(t.innerHTML=n,t):(yP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function bK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=bP(e.val)??"";else if(e.kind==="pays")t.append(...qX(e.val).map(yK),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?mP(n):n}return t}function B0(){Zo=uK();const e=Zo;cancelAnimationFrame(es),Xn=!0,k("result").textContent="",k("result").className="result";const t=k("answer");t.value="",t.disabled=!1,k("go").disabled=!1,k("go").textContent="Valider",Ga(),ja.oublier(),t.focus(),mK(e.title),cb();const n=kX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(e0),r=[];n.forEach((y,b)=>{const M=n.length>1?nK*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:oK}),e0(e.year)&&r.push({kind:"year",val:e.year,at:rK}),e0(e.studio)&&r.push({kind:"studio",val:e.studio,at:sK}),bP(e.title)&&r.push({kind:"motif",val:e.title,at:iK}),e0(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=sh-6e3,a=Gt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),uM();const c=k("stage");ie(c),zs=[{kind:"categorie",val:mP(e.kind),at:0},...a].map(y=>{const b=bK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),fK(zs);const f=lK(),d=Je?0:Math.floor(Bm.length*f.cap);let h=!1;P0=performance.now();let p=0,m=P0;const g=y=>{if(Gs){m=y,es=requestAnimationFrame(g);return}const b=y-P0,M=Math.min(1,b/sh),v=ja.enCours();v||(p+=y-m),m=y;let A=0;Je?A=$P(y):k("timebar").style.width=`${100-M*100}%`;const w=k("score").parentElement;if(gP(w,Xn&&(Je?A:M)>.82&&Or>=2),!v)if(b>=sh-f.finalWin){if(!h){h=!0;for(const C of zs)C.shown=!0,C.gone=!1,C.el.classList.add("in"),C.kind==="year"&&FP(C.el,C.val)}}else for(const C of zs)!C.shown&&p>=C.at&&(C.shown=!0,C.el.classList.add("in"),C.hideAt=p+cK(C.kind)*f.flashMul,C.kind==="year"&&gK(C.el,C.val)),C.shown&&!C.gone&&p>=C.hideAt&&(C.gone=!0,C.el.classList.remove("in"));const L=p-f.start,E=Je?pK(zs.filter(C=>C.shown).length,zs.length):L<=0?0:Math.min(d,Math.floor(d*Math.min(1,L/(sh-f.start))));if(E>kf&&(kf=E,cb()),Je?A>=1:M>=1){Nl(!1);return}Xn&&(es=requestAnimationFrame(g))};es=requestAnimationFrame(g)}function $P(e){const t=Math.min(1,(e-op)/BP);return k("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function IP(e){!Gs&&$P(e)>=1||(es=requestAnimationFrame(IP))}function vA(){if(mr=0,Je&&K.ecoule){Uo=!0,k("go").disabled=!0,fb();return}B0()}function Nl(e){if(!Zo)return;const t=Zo;Xn=!1,cancelAnimationFrame(es);const n=e&&ja.enCours();Ga(e);const o=e?0:ja.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:k("answer")),e&&(bt.reconnaitre("pixele",t.title),bt.mesurer("pixele",Math.round(performance.now()-P0)));const r=k("score").parentElement;gP(r,!1);let s=!1;const i=k("answer");i.disabled=!0,e&&(i.value=""),k("go").disabled=e||Je,e||(k("go").textContent="Suivant"),uM();for(const a of n?[]:zs)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&FP(a.el,a.val);if(kf=Bm.length,cb(),k("amask").classList.toggle("rate",!e),Je||(k("timebar").style.width="0%"),e){Or++;const c=100*(Je?1:ji(Or));T0+=c,lM++,Or>tp&&(tp=Or),sc({scoreEl:k("score"),scoreValue:T0,gain:c,host:r,combo:Or,perfect:!0}),k("result").className="result bad",ie(k("result")),Je&&(li.push(!0),ub(),is(li)&&(Uo=!0,k("go").disabled=!0,fb())),Uo||(mr=setTimeout(vA,o+Bl))}else Or=0,rc(r),D0--,ks("aLives",D0,Je?$t:3),k("result").className="result bad",ie(k("result")),Je?(li.push(!1),ub(),s=is(li)||K.ecoule,s||(mr=setTimeout(vA,o+ps))):s=D0<=0;k("score").textContent=String(T0),k("streak").textContent=String(Or),Je&&!Uo&&!s&&(es=requestAnimationFrame(IP)),s&&(Uo=!0,k("go").disabled=!0,mr=setTimeout(()=>{mr=0,fb()},o+ps))}function lb(e){if(!Xn||!Zo)return;const t=Bn(e);if(t){if(OX(Zo,t,cr)){Nl(!0);return}Nl(!1)}}let vi=[],To=-1;function Ga(e=!1){Tm(k("sug")),vi=[],To=-1,e||ja.fermer()}function qP(){const e=k("sug");ie(e),vi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===To&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function xK(){const e=Bn(k("answer").value),t=Zo;if(!Xn||!t||e.length<1){Ga();return}if(vi=cr.filter(n=>_X(n,t)&&Bn(n.title).includes(e)).slice(0,6),!vi.length){Ga();return}To=-1,qP(),DP(k("sug")),ja.ouvrir()}function MA(e){const t=vi[e];t&&(k("answer").value=t.title,Ga(!0),lb(t.title))}function ub(){const e=D("aRemain");if(!e)return;if(!Je){e.style.display="none";return}const t=Xa(li);e.textContent=Ka(t),e.style.display="",K.showDiamonds(t)}function fb(){Uo=!0,Xn=!1,cancelAnimationFrame(es),k("go").disabled=!0,k("answer").disabled=!0;const e=Je&&!K.ecoule&&iu(li);nc("aOver",e);const t=k("aOverSub");ie(t),Je?(K.report(e),k("aOverScore").textContent=`${li.filter(Boolean).length} / ${Oi}`,t.style.display="none"):(k("aOverScore").textContent=`Score ${T0}`,t.style.display="",t.append(`Série max ${tp}`)),Je||k("aPlay").classList.add("aend"),k("aOver").classList.add("show")}function _P(){mr&&clearTimeout(mr),mr=0}function OP(){_P(),Je=K.active,li=[],T0=0,Or=0,lM=0,D0=Je?$t:3,tp=0,Uo=!1,k("score").textContent="0",k("streak").textContent="0",xd(k("score").parentElement,0),ks("aLives",D0,Je?$t:3),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend"),k("go").disabled=!1,k("answer").disabled=!1,Ki=[],Xn=!1,k("result").textContent="",k("result").className="result",ub()}function db(){Dm=!0,OP(),np=!1,k("aIntro").classList.remove("show"),k("aPlay").style.display="",op=performance.now(),B0()}function vK(){Dm=!0,np=!0,OP(),k("aPlay").style.display="none",k("aIntro").classList.add("show")}function MK(){_P(),Dm=!1,Xn=!1,cancelAnimationFrame(es),uM(),Ga(),Tm(k("sug"),!0),ja.oublier(),k("aOver").classList.remove("show"),k("aPlay").classList.remove("aend")}let wA=!1;function wK(){if(wA)return;wA=!0;const e=k("answer");e.addEventListener("input",xK),vP(k("aClavier"),e),k("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&MA(Number(n.dataset.i))}),k("go").addEventListener("click",()=>{Uo||np||mr||(Xn?e.value.trim()?lb(e.value):Nl(!1):B0())}),k("aGoBtn").addEventListener("click",db),ic("aOverAgain",db),nr(t=>{if(!Dm)return!1;if(mr)return t.key==="Enter";if(Uo)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(np)return!1;const n=k("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),To+=t.key==="ArrowDown"?1:-1,To<0&&(To=vi.length-1),To>=vi.length&&(To=0),e.value=vi[To].title,qP(),!0):t.key==="Escape"?(Ga(),!0):t.key!=="Enter"?!1:n&&To>=0?(t.preventDefault(),MA(To),!0):Xn?(e.value.trim()?lb(e.value):B0(),!0):(B0(),!0)},{section:"game",allowWhileTyping:!0})}function AK(){Uo||!Xn||!Zo||Nl(!1)}function CK(){Uo||!Xn||!Zo||Nl(!0)}xP({figer(){Je&&!Gs&&(Gs=performance.now())},rendre(){if(!Gs)return;const e=performance.now()-Gs;Gs=0,P0+=e,op+=e},ecouler(){if(!Je)return;Gs=0,op=performance.now()-BP-1}});const kK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:vK,stop:MK,begin:db,passer:AK,reussir:CK},Md=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],LK=Md.length,fM=3,UP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],hb=UP.length,EK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],AA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},SK=4e4;let t0=0,ga=1,sp=fM,la=0,ct=!1,ui=[],Vo=2,Xs=2,Ea=[],gs=[],No=0,lt="idle",NP=0;const ip=new Set;function dM(e,t){const n=setTimeout(()=>{ip.delete(n),e()},t);ip.add(n)}function gu(){for(const e of ip)clearTimeout(e);ip.clear()}const Rm=vd({fillId:"mtimeFill",duration:SK,onExpire:()=>{!ct||lt==="over"||gb(!1)}}),QP=e=>UP[Math.min(e,hb)-1];function PK(e){const t=QP(e)[2];return e<=hb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-hb)))}const CA=e=>25*e;function TK(e){const t=K.level,n=EK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function DK(e){return jf([...Array(Md.length).keys()]).slice(0,e)}const J2=e=>`var(${Md[e].jeton})`;function pb(){const e=k("mhud");ie(e);const t=Xa(ui);if(ct){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Ka(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),ks("mLives",sp,ct?$t:fM),ct&&K.showDiamonds(t)}function BK(){const e=k("mgrid");ie(e),e.style.gridTemplateColumns=`repeat(${Xs},1fr)`,e.style.width=AA[Xs]??AA[4];for(let t=0;t<Vo;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{lt==="recall"&&(No=t,Fi())}),e.appendChild(n)}}function Fi(){Array.from(k("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),lt==="observe"){t.style.backgroundColor=J2(Ea[n]);return}if(lt==="reveal"){t.style.backgroundColor=J2(Ea[n]),gs[n]===Ea[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=gs[n];t.style.backgroundColor=r>=0?J2(r):"transparent",lt==="recall"&&n===No&&t.classList.add("m-cur")})}function RK(){const e=k("mswatches");ie(e),Md.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>zP(n)),e.appendChild(o)})}function jP(e){for(const t of Kn("#mswatches button"))t.disabled=e}function mb(){gu();const e=ct?TK(Math.min(ui.length,2)):QP(ga);Vo=Math.min(e[0],LK),Xs=e[1],Ea=DK(Vo),gs=new Array(Vo).fill(-1),No=0,lt="idle",BK(),pb(),Fi(),k("mrecall").classList.add("hidden"),k("mresult").classList.remove("show"),k("mstartBtn").classList.add("hidden"),ie(k("mbanner")),dM(GP,950)}function GP(){if(k("mstartBtn").classList.add("hidden"),lt="observe",NP=performance.now(),Fi(),ie(k("mbanner")),ct){const e=k("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}dM(Fm,PK(ga))}function kA(){lt==="observe"&&(k("mstartBtn").classList.add("hidden"),Fm())}function Fm(){lt="recall",gs=new Array(Vo).fill(-1),No=0,k("mrecall").classList.remove("hidden"),k("mvalidBtn").disabled=!1,jP(!1),ie(k("mbanner")),Fi()}function zP(e){lt==="recall"&&(gs[No]=e,No=Math.min(Vo-1,No+1),Fi())}function ap(){if(lt!=="recall")return;lt="reveal",k("mvalidBtn").disabled=!0,jP(!0);let e=0;for(let r=0;r<Vo;r++)gs[r]===Ea[r]&&e++;Fi();const t=e===Vo;t&&bt.mesurer("memoire",Math.round(performance.now()-NP));const n=Ea.findIndex((r,s)=>gs[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:k("mgrid").children[n]??null);const o=k("mhud");if(t){t0++;const r=CA(ga)*e*(ct?1:ji(t0));la+=r,k("mtotal").textContent=String(la),sc({scoreEl:k("mtotal"),scoreValue:la,gain:r,host:o,combo:t0,perfect:!0})}else t0=0,la+=CA(ga)*e,k("mtotal").textContent=String(la),rc(o),sp--,pb();if(ct&&(ui.push(t),pb()),!t){const r=k("mbanner");ie(r);const s=document.createElement("b");s.textContent=`${e}/${Vo}`,r.append(s," cases")}ct&&is(ui)&&Rm.pause(),dM(()=>{if(ct){if(is(ui)){gb(iu(ui));return}ga++,mb();return}if(sp<=0){gb(!1);return}t&&ga++,mb()},t?Bl:ps)}function gb(e){gu(),Rm.stop(),lt="over",ct||(k("mrecall").classList.add("hidden"),k("mstartBtn").classList.add("hidden"),ie(k("mbanner"))),nc("mresult",e),ct?(K.report(e),k("mgain").textContent=`${ui.filter(Boolean).length} / ${Oi}`):k("mgain").textContent=`Total ${la} points`,k("mroundName").textContent="",ct||k("mPlay").classList.add("mend"),k("mresult").classList.add("show")}function VP(){gu(),ct=K.active,ui=[],ga=ct?5:1,sp=ct?$t:fM,la=0,t0=0,xd(k("mhud"),0),k("mtotal").textContent="0",k("mPlay").classList.remove("mend"),k("mPlay").classList.toggle("mdefi",ct),k("mresult").classList.remove("show"),RK(),k("mswatches").classList.remove("hidden"),mb(),Rm.start(ct)}function FK(){k("mPlay").style.display="none",k("mTotalWrap").style.display="none",k("mIntro").classList.add("show")}function $K(){gu(),Rm.stop(),lt="idle",k("mrecall").classList.add("hidden");const e=k("mswatches");e.classList.add("hidden"),ie(e),k("mresult").classList.remove("show"),k("mPlay").classList.remove("mend")}function JP(){k("mIntro").classList.remove("show"),k("mPlay").style.display="",VP()}let LA=!1;function IK(){LA||(LA=!0,k("mstartBtn").addEventListener("click",()=>{ct?kA():GP()}),k("mvalidBtn").addEventListener("click",ap),ic("mnextBtn",VP),k("mGoBtn").addEventListener("click",JP),nr(e=>{if(ct&&lt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),kA(),!0;if(lt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Vo/Xs);let o=Math.floor(No/Xs),r=No%Xs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(Xs-1,r+1));const s=o*Xs+r;return s<Vo&&(No=s),Fi(),!0}if(t==="Enter")return e.preventDefault(),ap(),!0;if(t==="Backspace")return e.preventDefault(),gs[No]=-1,Fi(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=Md.length&&(e.preventDefault(),zP(n-1)),!0}return!1},{section:"memoire"}))}function qK(){!ct||lt==="over"||lt==="reveal"||(gu(),k("mstartBtn").classList.add("hidden"),lt!=="recall"&&Fm(),ap())}function _K(){!ct||lt==="over"||lt==="reveal"||(gu(),k("mstartBtn").classList.add("hidden"),lt!=="recall"&&Fm(),gs=[...Ea],ap())}const OK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:FK,stop:$K,begin:JP,passer:qK,reussir:_K};let W2=null;function WP(){return W2??=nx(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw W2=null,e}),W2}function UK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const NK=1.5,QK=1.04;function jK(e){const[t,n,o,r]=e,s=hM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function hM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*NK,Math.max(t,n)*QK)}const GK=.1,zK=.1,EA=new WeakMap;function HP(e){let t=EA.get(e);return t||(t=VK(e.d),EA.set(e,t)),t}function VK(e){const t=JK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*GK),r=SA(o.map(c=>c.boite)),s=YK(r),i=hM(r)*zK,a=t.filter(c=>o.includes(c)||XK(c.boite,s)||KK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:SA(a.map(c=>c.boite))}}function JK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:HK(f),aire:WK(f)})}return t}function WK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function HK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function SA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function YK(e){const[t,n,o,r]=e,s=hM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function XK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function KK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const YP=["contour","drapeau","capitale"],XP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),ZK=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function eZ(e){return YP.filter(t=>!(t==="capitale"&&XP.has(e.fr))&&!(t==="drapeau"&&ZK.has(e.fr)))}function tZ(){const e=new URLSearchParams(location.search).get("forme");return YP.find(t=>t===e)??null}function nZ(e,t=Fe){const n=eZ(e),o=tZ();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function oZ(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return XP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const PA=2,rZ=4;function sZ(e,t,n){const o=Bn(e);if(!o)return null;const r=t.find(c=>Bn(c.fr)===o);if(r)return r;if(o.length<rZ)return null;const s=c=>sb(o,Bn(c.fr));if(n&&s(n)<=PA)return n;let i=null,a=PA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const pM=[1e3,750,500,300,150],iZ=45e3,TA="http://www.w3.org/2000/svg";let n0=0,cn=null,os=0,un=!1,Ql=0,R0=0,mM=[],DA=null,jl=3,ya=0,xo=!1,Re=!1,za=[],Sr=!1,KP=0,ho=[],cp=new Map,ZP={},yb=0;const lp=new Set;function up(e,t){const n=setTimeout(()=>{lp.delete(n),e()},t);lp.add(n)}function e7(){for(const e of lp)clearTimeout(e);lp.clear()}const gM=vd({fillId:"ctimeFill",duration:iZ,onExpire:()=>aZ()});function aZ(){!Re||xo||!cn||(un=!0,xo=!0,k("canswer").disabled=!0,k("cgo").disabled=!0,$i(),yM(cn.fr,!0,!0),rc(Ho("#carte .g-hud")),up(()=>{Sr||Im()},ps))}function bb(){return Ho("#carte .g-hud")}function $m(){k("cHudTotal").textContent=String(Ql),k("ctotal").textContent=String(Ql),ks("cLives",jl,Re?$t:3)}function t7(){const e=D("cRemain");if(!e)return;if(!Re){e.style.display="none",e.textContent="";return}const t=Xa(za);e.textContent=Ka(t),e.style.display="block",K.showDiamonds(t)}function cZ(e){return sZ(e,ho,cn)}function yM(e,t,n=!1){const o=k("cmask");ie(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let Hr=[],Do=-1,n7=null;const wd=ZX(()=>k("cshape").querySelector("svg"),()=>n7),Ad=PP(()=>k("cshape"),()=>Array.from(k("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function $i(e=!1){Tm(k("csug")),Hr=[],Do=-1,!e&&(wd.fermer(),Ad.fermer())}function o7(){const e=k("csug");ie(e),Hr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Do&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function lZ(){const e=Bn(k("canswer").value);if(!Re||un||e.length<1){$i();return}if(Hr=ho.filter(t=>Bn(t.fr).includes(e)).slice(0,6),!Hr.length){$i();return}Do=-1,o7(),DP(k("csug")),wd.ouvrir(),Ad.ouvrir()}function Iu(e){if(!Re||un)return;const t=cZ(e);t&&bM(t===cn)}function bM(e){$i(e),un=!0;const t=k("canswer");t.disabled=!0,e&&(t.value=""),k("cgo").disabled=!0,e?dp(!0,pM[os]):(jl--,$m(),dp(!1,0))}function uZ(){const e=cp.get(K.level)??[];return Zh("carte",e.length?e:ho,t=>t.fr)}function r7(){const e=k("cstages");ie(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=os&&(r.className="on"),e.appendChild(r)}const t=k("chint");ie(t);const n=document.createElement("b");n.textContent=String(pM[os]),t.append(n," pts en jeu")}function fZ(e){const t=mM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),k("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function BA(e){const t=k("cchoices");ie(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>yZ(n,o)),t.appendChild(o)}}function dZ(){if(!cn)return;const e=cn;if(Re){const o=cp.get(e.tier)??[];let r=Gt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=Gt(ho.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}BA(Gt([e,...r]));return}const t=ya<=6?4:ya<=9?5:6;let n;if(ya<=3)n=Gt((cp.get(e.tier)??[]).filter(o=>o!==e));else{let o=Gt(ho.filter(r=>r!==e&&r.cont===e.cont));if(ya>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(Gt(ho.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(Gt(ho.filter(o=>o!==e&&!n.includes(o))))),BA(Gt([e,...n.slice(0,t-1)]))}function hZ(e){const t=HP(e),[n,o,r,s]=t.vb;n7=t.vb;let i;if(Re)i=jK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=k("cshape");ie(a);const c=document.createElementNS(TA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(TA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function pZ(e){const t=k("cshape");ie(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(ZP[e.fr]??"")}`,t.appendChild(n)}function mZ(e){const t=k("cshape");ie(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function gZ(e,t){wd.oublier(),Ad.oublier(),t==="drapeau"?pZ(e):t==="capitale"?mZ(e):hZ(e)}function s7(){const e=k("cmoreBtn").parentElement;e&&(e.style.visibility=R0<mM.length?"":"hidden")}function fp(){if(un=!1,os=0,R0=0,ya++,Re)cn=uZ();else do cn=pB(ho);while(ho.length>1&&cn.fr===DA);const e=cn;DA=e.fr;const t=nZ(e);if(mM=oZ(e,t),gZ(e,t),KP=performance.now(),ie(k("cclues")),r7(),Re){yM(e.fr,!1),$i(),ie(k("cchoices"));const o=k("canswer");o.value="",o.disabled=!1,k("cgo").disabled=!1,up(()=>{!Sr&&Re&&!un&&o.focus()},60)}else dZ();k("cresult").classList.remove("show");const n=k("cmoreBtn").parentElement;n&&(n.style.display=""),s7(),k("cnextBtn").textContent="Suivant",$m()}function i7(){if(!(os>=4)){for(os++,r7();R0<os;)fZ(R0),R0++;s7()}}function yZ(e,t){if(!un){if(e===cn){un=!0,t.classList.add("right");for(const n of Array.from(k("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;dp(!0,pM[os]);return}t.classList.add("wrong"),t.disabled=!0,jl--,$m(),jl<=0||os>=4?(un=!0,dp(!1,0)):i7()}}function dp(e,t){if(!cn)return;const n=cn,o=e?0:Math.max(wd.retourRestant(),Ad.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(bt.reconnaitre("carte",n.fr),bt.mesurer("carte",Math.round(performance.now()-KP))),!Re&&!e){const i=k("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Re&&yM(n.fr,!0,!e),!e&&!Re)for(const i of Array.from(k("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Re||(n0++,r=t*ji(n0)):n0=0,Ql+=r,$m(),e?sc({scoreEl:k("cHudTotal"),scoreValue:Ql,gain:r,host:bb(),combo:Re?0:n0,perfect:!0}):rc(bb()),Re){za.push(e),t7(),xo=is(za),up(()=>{Sr||(xo?Im():fp())},o+(e?Bl:ps));return}if(e){up(()=>{Sr||fp()},o+Bl);return}k("cverdict").textContent="raté",k("canswerName").textContent=n.fr,k("canswerName").classList.add(nU);const s=k("cgain");ie(s),s.className="pts",jl<=0&&(xo=!0,k("cnextBtn").textContent="Voir le score"),k("cresult").classList.add("show")}function Im(){gM.stop(),e7(),Re||k("cresult").classList.remove("show");const e=Re&&!K.ecoule&&iu(za);nc("cOver",e),Re?(K.report(e),k("cOverScore").textContent=`${za.filter(Boolean).length} / ${Oi}`,ie(k("cOverSub"))):(k("cOverScore").textContent=`Total ${Ql} points`,k("cOverSub").textContent=`${ya} pays affrontés`),k("cOver").classList.add("show")}function xb(){Re=K.active,za=[],Sr=!1,jl=Re?$t:3,Ql=0,ya=0,xo=!1,n0=0,k("cOver").classList.remove("show"),k("cPlay").classList.toggle("cdefi",Re),k("cTotalWrap").style.display=Re?"none":"",$i();const e=k("canswer");e.value="",e.disabled=!1,k("cgo").disabled=!1,ie(k("cmask")),t7(),xd(bb(),0),fp(),gM.start(Re)}function a7(){return Promise.all([WP(),yP()]).then(([e,t])=>{ho.length||(ho=e,cp=UK(e),ZP=t)})}function c7(){if(k("cIntro").classList.remove("show"),k("cPlay").style.display="",k("cTotalWrap").style.display="",ho.length){xb();return}const e=++yb;Re=K.active,za=[],cn=null,xo=!1,Sr=!1,un=!0,a7().then(()=>{e===yb&&!Sr&&!xo&&xb()},()=>{})}function bZ(){k("cPlay").style.display="none",k("cTotalWrap").style.display="none",k("cIntro").classList.add("show")}function xZ(){un=!0,Sr=!0,yb++,$i(),Tm(k("csug"),!0),wd.oublier(),Ad.oublier(),gM.stop(),e7(),k("cOver").classList.remove("show"),k("cresult").classList.remove("show")}let RA=!1;function vZ(){if(RA)return;RA=!0;const e=k("canswer");e.addEventListener("input",lZ),vP(k("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=k("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),Do+=t.key==="ArrowDown"?1:-1,Do<0&&(Do=Hr.length-1),Do>=Hr.length&&(Do=0),e.value=Hr[Do].fr,o7();return}if(t.key==="Escape"){$i(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Re||Sr||un))){if(o&&Do>=0){const r=Hr[Do];e.value=r.fr,Iu(r.fr);return}Iu(e.value)}},!0),k("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=Hr[Number(n.dataset.i)];o&&(e.value=o.fr,Iu(o.fr))}),k("cgo").addEventListener("click",()=>{Re&&Iu(e.value)}),k("cmoreBtn").addEventListener("click",()=>{un||i7()}),k("cnextBtn").addEventListener("click",()=>{xo?Im():fp()}),ic("cOverAgain",xb),k("cGoBtn").addEventListener("click",c7),nr(t=>t.key!=="Enter"?!1:k("cOver").classList.contains("show")?(t.preventDefault(),k("cOverAgain").click(),!0):!Re||Sr||un||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Iu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function MZ(){if(!(!Re||xo)){if(!cn){xo=!0,Im();return}un||bM(!1)}}function wZ(){!Re||xo||!cn||un||bM(!0)}const AZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:bZ,stop:xZ,begin:c7,passer:MZ,reussir:wZ},F0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],l7=e=>`var(${e.jeton})`,u7=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];u7.map(e=>e.tries);const f7=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],CZ=75e3;let o0=0,hp=0,pp=0,Rt=3,Ii=5,Sa=6,vb=!1,mp=[],Qo=[],Jn=[],$n=!1,Gl=0,qm=!1,Tn=0,gp=3,ys=!1,Bt=!1,Pa=!1;const FA=e=>Fe()*e|0,_m=vd({fillId:"ktimeFill",duration:CZ,onExpire:()=>{!Bt||ys||($n=!0,Pa=!1,ys=!0,rc(Ho("#code .g-hud")),xM(),MM())}});function xM(){const e=D("kRemain");if(!e)return;if(!Bt){e.style.display="none",e.textContent="";return}const t=Xa(ys?[Pa]:[],1);e.textContent=Ka(t),e.style.display="",K.showDiamonds(t)}function Mb(){k("kHudTotal").textContent=String(Gl),k("ktotal").textContent=String(Gl);const e=D("kHudTotalWrap"),t=D("kLives");if(Bt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),ks("kLives",gp,3)}function kZ(){if(vb)return Array.from({length:Rt},()=>FA(Ii));const e=Array.from({length:Ii},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=FA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Rt)}function LZ(e){let t=0;const n=new Array(F0.length).fill(0),o=new Array(F0.length).fill(0);for(let s=0;s<Rt;s++)e[s]===mp[s]?t++:(n[mp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<F0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function Lf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=F0[e];n.style.backgroundColor=l7(o),n.setAttribute("aria-label",o.name)}return n}function EZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Rt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function SZ(){return Rt<=3?38:Rt===4?36:Rt===5?34:30}function PZ(){return Rt<=4?10:9}function $A(e){for(let t=0;t<Rt;t++){const n=Jn[t],o=n!=null?Lf(n):Lf(-1,"slot");t===Tn&&o.classList.add("sel"),o.addEventListener("click",()=>{$n||(Tn=t,Cd())}),e.appendChild(o)}}function Cd(){const e=k("kboard");ie(e),Bt?(e.style.setProperty("--kpeg",`${SZ()}px`),e.style.setProperty("--kgap",`${PZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=k("kPlayArea");t.style.setProperty("--k-rangs",String(Sa)),t.style.setProperty("--k-long",String(Rt)),t.style.setProperty("--k-couleurs",String(Ii));for(let o=0;o<Sa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Qo.length){const a=Qo[o];r.classList.add("done");for(const c of a.g)i.appendChild(Lf(c));r.appendChild(i),r.appendChild(EZ(a.fb.ex,a.fb.co))}else if(o===Qo.length&&!$n)r.classList.add("active"),$A(i),r.appendChild(i);else{for(let a=0;a<Rt;a++)i.appendChild(Lf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=k("kcur");if(ie(n),!$n&&Qo.length<Sa){const o=document.createElement("div");o.className="k-pegs",$A(o),n.appendChild(o)}k("kokBtn").disabled=$n||Jn.includes(null)||Jn.length!==Rt}function TZ(){const e=k("kpalette");ie(e);for(let t=0;t<Ii;t++){const n=F0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=l7(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>d7(t)),e.appendChild(o)}}function IA(){for(let e=0;e<Rt;e++)if(Jn[e]==null)return e;return-1}function d7(e){if($n||e>=Ii||((Tn<0||Tn>=Rt)&&(Tn=IA()),Tn<0))return;Jn[Tn]=e;const t=IA();t>=0&&(Tn=t),Cd()}function qA(){if(!$n){if(Jn[Tn]!=null)Jn[Tn]=null;else for(let e=Tn-1;e>=0;e--)if(Jn[e]!=null){Jn[e]=null,Tn=e;break}Cd()}}function _A(){if($n||Jn.includes(null))return;const e=Jn.map(o=>o),t=LZ(e);Qo.push({g:e,fb:t});const n=t.ex===Rt;Jn=new Array(Rt).fill(null),Tn=0,(n||Qo.length>=Sa)&&vM(n),Cd()}function h7(){const e=Bt?u7[Math.min(4,Math.max(0,K.level-1))]:f7[hp];Rt=e.len,Ii=e.colors,Sa=e.tries,vb=e.repeats,!Bt&&pp>0&&(Sa=Math.max(7,Sa-pp)),mp=kZ(),Qo=[],Jn=new Array(Rt).fill(null),Tn=0,$n=!1,k("kresult").classList.remove("show"),k("kplay").style.display="",k("knextBtn").textContent="Suivant";const t=k("kbanner");if(ie(t),!Bt){const n=document.createElement("b");n.textContent=String(Rt);const o=document.createElement("b");o.textContent=String(Ii),t.append(n," cases · ",o,vb?" couleurs · répétitions":" couleurs · sans répétition")}TZ(),Cd(),_m.start(Bt)}function vM(e){_m.stop(),$n=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,$t),e&&bt.mesurer("code",Qo.length),Bt||(k("kplay").style.display="none");let t=e?Math.max(100,1e3-(Qo.length-1)*120):0;e?(o0++,t*=Bt?1:ji(o0)):o0=0,Gl+=t,Mb();const n=Ho("#code .g-hud");if(e?sc({scoreEl:k("kHudTotal"),scoreValue:Gl,gain:t,host:n,combo:Bt?0:o0,perfect:!0}):rc(n),Bt){Pa=e,ys=!0,xM(),MM();return}k("kverdict").textContent=e?`résolu en ${Qo.length} essai${Qo.length>1?"s":""}`:"perdu";const o=k("kcodeReveal");ie(o);for(const s of mp)o.appendChild(Lf(s));const r=k("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(gp--,Mb()),e&&(hp<f7.length-1?hp++:pp++),gp<=0&&(ys=!0,k("knextBtn").textContent="Voir le score"),k("kresult").classList.add("show")}function MM(){_m.stop(),Bt||k("kresult").classList.remove("show"),nc("kOver",Pa),Bt?(K.report(Pa),k("kOverScore").textContent=`${Pa?1:0} / 1`,k("kOverSub").textContent=""):(k("kOverScore").textContent=`Total ${Gl} points`,k("kOverSub").textContent=""),k("kOver").classList.add("show")}function p7(){Bt=K.active,Pa=!1,hp=0,pp=0,Gl=0,gp=3,ys=!1,qm=!0,o0=0,k("kPlayArea").classList.toggle("kdefi",Bt),k("kOver").classList.remove("show"),xd(Ho("#code .g-hud"),0),xM(),Mb(),h7()}function m7(){k("kIntro").classList.remove("show"),k("kPlayArea").style.display="",p7(),k("kTotalWrap").style.display=Bt?"none":""}function DZ(){qm=!1;const e=k("kPlayArea");e.style.display="none",k("kTotalWrap").style.display="none",k("kIntro").classList.add("show")}function BZ(){qm=!1,$n=!0,_m.stop(),k("kOver").classList.remove("show"),k("kresult").classList.remove("show")}let OA=!1;function RZ(){OA||(OA=!0,k("keraseBtn").addEventListener("click",qA),k("kokBtn").addEventListener("click",_A),k("knextBtn").addEventListener("click",()=>{ys?MM():h7()}),ic("kOverAgain",p7),k("kGoBtn").addEventListener("click",m7),nr(e=>!qm||$n?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ii?(d7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),qA(),!0):e.key==="Enter"?(_A(),!0):!1,{section:"code"}))}function FZ(){!Bt||$n||ys||vM(!1)}function $Z(){!Bt||$n||ys||vM(!0)}const IZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:DZ,stop:BZ,begin:m7,passer:FZ,reussir:$Z},qZ=["+","−","×","÷"],_Z=3,H2=["calcul","voles","symboles"],wM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],OZ=wM.length;function Om(e){return wM[g7(e)-1]}function g7(e){return Math.min(OZ,Math.max(1,Math.floor(e)||1))}function UZ(e,t="calcul"){const n=Om(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function NZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const y7=Math.max(...wM.map(e=>String(NZ(e)).length));function qs(e,t){return Eo(Math.min(e,t),Math.max(e,t))}function wb(e,t){const n=Om(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=qs(o,n.addMax-o),s=qs(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=qs(Math.min(2*o,n.addMax),n.addMax),s=qs(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=qs(n.tableMin,n.tableMax),s=qs(n.multMin,n.multMax);return Eo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=qs(n.tableMin,n.tableMax),s=qs(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function b7(){let e=[];return()=>(e.length===0&&(e=Gt(qZ)),e.pop())}function QZ(e){return`${e.a} ${e.op} ${e.b}`}const jZ=400,GZ=200;function x7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const Y2=e=>String(e).split("").map(Number);function zZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(x7(u,t,f)===d&&++o>1)return o}return o}function UA(e,t){const n=t.map((o,r)=>[e,r]);return Gt(n).slice(0,Math.max(1,t.length-1))}function NA(e,t){const n=[Y2(e.a),Y2(e.b),Y2(e.answer)],o=[UA(0,n[0]),UA(1,n[1])],r=Gt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),zZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function VZ(e,t){const n=Om(e).trous;for(let o=0;o<jZ;o++){const r=o<GZ?n:Eo(1,n),s=NA(wb(e,t),r);if(s)return s}for(;;){const o=NA(wb(e,t),1);if(o)return o}}function JZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const v7=["rond","triangle","carre","etoile"],QA=["+","−","×"],jA=999,WZ=400;function GA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=x7(n,o,t[e.symboles[r+1]])}),n}function HZ(e,t,n){const o=Array.from({length:e},()=>Eo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Eo(0,2)]];for(let b=1;b<e;b++){const M=Eo(0,b-1),v=QA[Eo(0,2)],A=Eo(0,1)?[b,M]:[M,b],w=GA({symboles:A,ops:[v]},o);if(!(w>=1)||w>jA)return null;i.push({symboles:A,ops:[v],resultat:w})}const a=(b,M,v)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!v||A.ops[0]===v)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Eo(0,f.length-1)],p=QA.filter(b=>!a(d,h,b)),m=p[Eo(0,p.length-1)],g={symboles:Eo(0,1)?[d,h]:[h,d],ops:[m]},y=GA(g,o);return!(y>=0)||y>jA?null:{valeurs:o,formes:Gt(v7).slice(0,e),indices:i,question:g,reponse:y}}function YZ(e){const t=Om(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,v7.length);r>=2;r--)for(let s=0;s<WZ;s++){const i=HZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const XZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function KZ(e){const t=o=>o.symboles.map((r,s)=>XZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function ZZ(e,t,n){switch(e){case"calcul":{const o=wb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=VZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=YZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function eee(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function AM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function tee(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function nee(e){switch(e.epreuve){case"calcul":return QZ(e.calcul);case"voles":return JZ(e.voles);case"symboles":return KZ(e.symboles)}}const oee=" ";function wr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function Ef(e,t,n=!1){const o=wr(e||oee,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function M7(e,t,n){const o=n?Ef(e.reponse,n,!0):Ef(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(w7)),o}const w7=y7,qu="http://www.w3.org/2000/svg";function A7(e){const t=document.createElementNS(qu,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(qu,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(qu,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(qu,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(qu,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function C7(e){const t=wr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function ree(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=C7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(Ef(String(a),n));else{const f=t[u];r.append(Ef(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(wr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(wr(" = ","co-op"))}),r}function zA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(A7(e.formes[o]));const s=t.ops[r];s&&n.append(wr(s,"co-op"))}),n}function see(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(zA(o,a),wr("=","co-op"),wr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(M7(e,t,n)),r.append(zA(o,o.question),wr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(A7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function iee(e,t,n,o){switch(ie(e),t.epreuve){case"calcul":{const r=t.calcul,s=C7(`${r.a}${r.b}`.length+6+w7);s.append(String(r.a),wr(` ${r.op} `,"co-op"),String(r.b),wr(" = ","co-op"),M7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(ree(t.voles,n,o));return;case"symboles":e.appendChild(see(t,n,o))}}function aee(e,t,n){if(ie(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(Ef(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const cee=120,VA=700,lee=75e3;let r0=0,Qt=!1,Va=1,Um=0,Sf=3,qt=!1,Ja=[],Ab=0,tt=null,er=!1,Nm=null,Cb=0,k7=b7(),gr="",kb=0,CM=0;const yp=new Set;function Qm(e,t){const n=setTimeout(()=>{yp.delete(n),e()},t);return yp.add(n),n}function kd(){for(const e of yp)clearTimeout(e);yp.clear(),Mi=null,s0=null}const jm=vd({duration:lee,onExpire:()=>{Qt&&Ld(!1)}});function Pf(){return k("co_frame")}function L7(){Pf().classList.remove("on")}function kM(){if(!tt)return;const e=Pf();iee(e,tt,gr,Nm),e.setAttribute("aria-label",nee(tt)),e.classList.add("on")}function E7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function S7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let Mi=null,s0=null,P7=0,T7=0,LM=0;function D7(e,t=e){qt||(S7(e,!1,t>0?e/t:1),Mi&&clearTimeout(Mi),P7=t,T7=Date.now()+e,Mi=Qm(()=>{Qt&&Ld(!1)},e))}function uee(){Mi&&(clearTimeout(Mi),LM=Math.max(0,T7-Date.now())),Mi=null}const fee=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function dee(){k("co_pad").classList.remove("hidden"),k("co_entry").classList.remove("hidden");const e=k("co_keys");ie(e);for(const t of fee){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>Lb(t)),e.appendChild(n)}bp("")}function bp(e){gr=e,aee(k("co_entry"),Qt?tt:null,e),tt&&Pf().classList.contains("on")&&kM()}function Lb(e){if(!(!Qt||er||!tt)){if(CM=performance.now(),e==="⏎"){AM(tt,gr)&&EM();return}if(e==="⌫")bp(gr.slice(0,-1));else if(gr.length<eee(tt,y7))bp(gr+e);else return;hee()}}function hee(){if(s0&&clearTimeout(s0),s0=null,!tt||!AM(tt,gr)){!Mi&&!qt&&Qt&&!er&&D7(Math.max(LM,1),P7);return}uee(),S7(VA,!0),s0=Qm(EM,VA)}function EM(){!Qt||er||!tt||Ld(tee(tt,gr))}function SM(e){k("co_ask").textContent=e}function pee(){const e=D("co_remain");if(!e)return;if(!qt){e.style.display="none";return}const t=Xa(Ja);e.textContent=Ka(t),e.style.display="",K.showDiamonds(t)}function PM(){ks("co_lives",Sf,qt?$t:3),pee()}function B7(){if(!Qt)return;kd();const e=H2[qt?Math.min(Ja.length,H2.length-1):Cb%H2.length];Cb++;const t=ZZ(e??"calcul",Va,k7);tt=null,er=!1,Nm=null,L7(),SM(""),k("co_entry").classList.remove("right","wrong"),k("co_entry").classList.add("hidden"),k("co_pad").classList.add("hidden"),qt||E7(),Qm(()=>mee(t),cee)}function mee(e){Qt&&(tt=e,kb=performance.now(),CM=kb,LM=0,dee(),kM(),D7(UZ(Va,e.epreuve)))}function gee(e){const t=k("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&tt&&(t.textContent=`${gr||"—"} → ${tt.reponse}`)}function Ld(e){if(!(!Qt||er)){er=!0,kd(),E7(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&bt.mesurer("compte",Math.round(CM-kb)),tt&&(Nm=e?"juste":"faux",gee(e),kM());for(const t of Kn("#co_keys .co-key"))t.style.pointerEvents="none";if(SM(""),e){r0++;const t=Va*(qt?1:ji(r0));Um+=t,qt||Ab++,sc({gain:t,anchor:k("co_stage"),combo:r0,perfect:!0})}else r0=0,Sf--;qt&&Ja.push(e),PM(),qt||(Va=g7(1+Math.floor(Ab/_Z))),Qm(()=>{if(!Qt)return;(qt?is(Ja)||K.ecoule:Sf<=0)?yee():B7()},e?Bl:ps)}}function yee(){Qt=!1,jm.stop(),kd(),qt||k("co_zone").classList.remove("show");const e=qt&&!K.ecoule&&iu(Ja);nc("co_result",e),qt?(K.report(e),k("co_finalScore").textContent=`${Ja.filter(Boolean).length} / ${Oi}`,k("co_finalLevel").textContent=""):(k("co_finalScore").textContent=`Score ${Um}`,k("co_finalLevel").textContent=`Niveau ${Va}`),k("co_result").classList.add("show")}function R7(){L7(),ie(Pf()),Pf().removeAttribute("aria-label"),SM(""),bp(""),k("co_pad").classList.add("hidden"),k("co_entry").classList.add("hidden"),k("co_entry").classList.remove("right","wrong"),ie(k("co_keys"))}function Eb(){qt=K.active,Ja=[],Ab=0,Va=qt?K.level:1,Um=0,Sf=qt?$t:3,Qt=!0,r0=0,tt=null,er=!1,Nm=null,Cb=0,k7=b7(),R7(),k("co_intro").classList.remove("show"),k("co_play").style.display="",k("co_result").classList.remove("show"),k("co_zone").classList.add("show"),PM(),jm.start(qt),B7()}function bee(){Qt=!1,jm.stop(),kd(),k("co_play").style.display="none",k("co_intro").classList.add("show"),k("co_zone").classList.remove("show"),k("co_result").classList.remove("show"),R7(),Va=1,Um=0,Sf=3,PM()}function xee(){Qt=!1,jm.stop(),kd(),k("co_result").classList.remove("show")}let JA=!1;function vee(){JA||(JA=!0,k("co_goBtn").addEventListener("click",Eb),ic("co_againBtn",Eb),nr(e=>e.key==="Enter"||e.code==="NumpadEnter"?k("co_result").classList.contains("show")?(e.preventDefault(),k("co_againBtn").click(),!0):k("co_intro").classList.contains("show")?(e.preventDefault(),k("co_goBtn").click(),!0):Qt&&!er&&tt&&AM(tt,gr)?(e.preventDefault(),EM(),!0):!1:!Qt||er||!tt?!1:e.key==="Backspace"?(e.preventDefault(),Lb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),Lb(e.key),!0):!1,{section:"compte"}))}function Mee(){!Qt||er||!tt||Ld(!1)}function wee(){!Qt||er||!tt||Ld(!0)}const Aee={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:bee,stop:xee,begin:Eb,passer:Mee,reussir:wee},Cee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,kee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,Lee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,Eee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,See="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Pee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,Tee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,Dee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,Bee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,Ree="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Fee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,$ee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",Iee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,qee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,_ee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Oee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,Uee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Nee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Qee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,jee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,Gee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,zee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,Vee=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Jee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Wee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Hee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Yee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Xee=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Kee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,Zee=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,ete=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,tte=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,nte=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,ote=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,rte=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,ste=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,ite=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,ate=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,cte=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,lte=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,ute=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,fte=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,dte=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,hte=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,pte=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,mte=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,gte=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,yte=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,bte=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,xte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,vte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,Mte=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,wte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,Ate=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,Cte=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,kte=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,Lte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,Ete=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,Ste=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,Pte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,Tte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,Dte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,Bte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,Rte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,Fte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,$te=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,Ite=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,qte=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,_te=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Ote=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,Ute=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Nte=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Qte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,jte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Gte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,zte=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Vte=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Jte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Wte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Hte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Yte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Xte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Kte=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,Zte=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,ene=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,tne=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,nne=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,one=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,rne=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,sne=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,ine=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,ane=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,cne=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,lne=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,une=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,fne=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,dne=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,hne=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,pne=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,mne=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,gne=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,yne=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,bne=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,xne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,vne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,Mne=Object.assign({"../assets/constellations/and.svg":Cee,"../assets/constellations/aql.svg":kee,"../assets/constellations/aur.svg":Lee,"../assets/constellations/boo.svg":Eee,"../assets/constellations/cas.svg":See,"../assets/constellations/cep.svg":Pee,"../assets/constellations/cma.svg":Tee,"../assets/constellations/crb.svg":Dee,"../assets/constellations/cru.svg":Bee,"../assets/constellations/crv.svg":Ree,"../assets/constellations/cyg.svg":Fee,"../assets/constellations/del.svg":$ee,"../assets/constellations/dra.svg":Iee,"../assets/constellations/gem.svg":qee,"../assets/constellations/her.svg":_ee,"../assets/constellations/leo.svg":Oee,"../assets/constellations/lyr.svg":Uee,"../assets/constellations/ori.svg":Nee,"../assets/constellations/peg.svg":Qee,"../assets/constellations/per.svg":jee,"../assets/constellations/sco.svg":Gee,"../assets/constellations/sgr.svg":zee,"../assets/constellations/tau.svg":Vee,"../assets/constellations/uma.svg":Jee,"../assets/constellations/umi.svg":Wee,"../assets/monuments/aboussimbel.webp":Hee,"../assets/monuments/alhambra.webp":Yee,"../assets/monuments/angkor.webp":Xee,"../assets/monuments/arc.webp":Kee,"../assets/monuments/basile.webp":Zee,"../assets/monuments/bigben.webp":ete,"../assets/monuments/borobudur.webp":tte,"../assets/monuments/brandebourg.webp":nte,"../assets/monuments/carcassonne.webp":ote,"../assets/monuments/chambord.webp":rte,"../assets/monuments/chichen.webp":ste,"../assets/monuments/citeinterdite.webp":ite,"../assets/monuments/colisee.webp":ate,"../assets/monuments/djenne.webp":cte,"../assets/monuments/eiffel.webp":lte,"../assets/monuments/gizeh.webp":ute,"../assets/monuments/goldengate.webp":fte,"../assets/monuments/himeji.webp":dte,"../assets/monuments/liberte.webp":hte,"../assets/monuments/machupicchu.webp":pte,"../assets/monuments/moais.webp":mte,"../assets/monuments/msm.webp":gte,"../assets/monuments/muraille.webp":yte,"../assets/monuments/neuschwanstein.webp":bte,"../assets/monuments/notredame.webp":xte,"../assets/monuments/pantheon.webp":vte,"../assets/monuments/parthenon.webp":Mte,"../assets/monuments/persepolis.webp":wte,"../assets/monuments/petra.webp":Ate,"../assets/monuments/pise.webp":Cte,"../assets/monuments/pontcharles.webp":kte,"../assets/monuments/pontdugard.webp":Lte,"../assets/monuments/potala.webp":Ete,"../assets/monuments/sagrada.webp":Ste,"../assets/monuments/saintesophie.webp":Pte,"../assets/monuments/shwedagon.webp":Tte,"../assets/monuments/stonehenge.webp":Dte,"../assets/monuments/tajmahal.webp":Bte,"../assets/monuments/templeduciel.webp":Rte,"../assets/monuments/towerbridge.webp":Fte,"../assets/portraits/bach.webp":$te,"../assets/portraits/balzac.webp":Ite,"../assets/portraits/baudelaire.webp":qte,"../assets/portraits/beethoven.webp":_te,"../assets/portraits/berlioz.webp":Ote,"../assets/portraits/bernhardt.webp":Ute,"../assets/portraits/catherine2.webp":Nte,"../assets/portraits/chopin.webp":Qte,"../assets/portraits/curie.webp":jte,"../assets/portraits/darwin.webp":Gte,"../assets/portraits/dumas.webp":zte,"../assets/portraits/eiffel.webp":Vte,"../assets/portraits/einstein.webp":Jte,"../assets/portraits/elisabeth1.webp":Wte,"../assets/portraits/freud.webp":Hte,"../assets/portraits/galilee.webp":Yte,"../assets/portraits/hugo.webp":Xte,"../assets/portraits/lavoisier.webp":Kte,"../assets/portraits/lincoln.webp":Zte,"../assets/portraits/liszt.webp":ene,"../assets/portraits/louis14.webp":tne,"../assets/portraits/lovelace.webp":nne,"../assets/portraits/marie-antoinette.webp":one,"../assets/portraits/marx.webp":rne,"../assets/portraits/mendeleiev.webp":sne,"../assets/portraits/mozart.webp":ine,"../assets/portraits/napoleon.webp":ane,"../assets/portraits/newton.webp":cne,"../assets/portraits/nightingale.webp":lne,"../assets/portraits/pasteur.webp":une,"../assets/portraits/rembrandt.webp":fne,"../assets/portraits/rousseau.webp":dne,"../assets/portraits/sand.webp":hne,"../assets/portraits/shakespeare.webp":pne,"../assets/portraits/sissi.webp":mne,"../assets/portraits/tesla.webp":gne,"../assets/portraits/tolstoi.webp":yne,"../assets/portraits/van-gogh.webp":bne,"../assets/portraits/verne.webp":xne,"../assets/portraits/voltaire.webp":vne}),wne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},Ane=(()=>{const e={};for(const[t,n]of Object.entries(Mne)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function Cne(e){const t=wne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function kne(e){const t=Cne(e);return t?Ane[t]??null:null}function Lne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const F7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function Ene(e,t,n=F7){const o=Sne(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return Zh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return Zh("pansophie",a.length?a:i,c=>c.id)}function Sne(){const e=new URLSearchParams(location.search).get("famille");return F7.find(t=>t.famille===e)?.famille??null}function Pne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Fe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const Tne=3,Dne=5,Bne=45e3;let Ts=!1,Rn=!1,zl=1,Ed=3,TM=0,i0=0,Vl=[],Sb=0,Jl=null,Wa=!1,Pb=null,$7=0;const xp=new Set;function Rne(e,t){const n=setTimeout(()=>{xp.delete(n),e()},t);xp.add(n)}function Sd(){for(const e of xp)clearTimeout(e);xp.clear()}const yu=vd({duration:Bne,onExpire:()=>{Ts&&!Wa&&Pd(null)}});function Fne(){const e=k("pa_remain");if(!Rn){e.style.display="none";return}const t=Xa(Vl);e.textContent=Ka(t),e.style.display="",K.showDiamonds(t)}function DM(){ks("pa_lives",Ed,Rn?$t:3),Fne()}function BM(){return Kn("#pa_props .pa-prop")}function I7(e){const t=e?kne(e):null,n=t?.cadre===!0;k("pa_play").classList.toggle("avec-portrait",t!==null),k("pa_portrait").classList.toggle("encadre",n),k("pa_question").classList.toggle("sr-only",n);const o=k("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=Lne(e.famille)}function q7(){if(!Ts)return;Sd();const e=Ene(zl,Pb);Jl=e,Pb=e.famille,Wa=!1,k("pa_question").textContent=e.question,I7(e);const t=k("pa_props");ie(t),Pne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>Pd(r)),t.append(r)}),$7=performance.now(),yu.resume()}function Pd(e){if(!Ts||Wa||!Jl)return;Wa=!0,yu.pause();const t=Jl,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of BM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&bt.mesurer("pansophie",Math.round(performance.now()-$7)),n){i0++;const r=zl*(Rn?1:ji(i0));TM+=r,Rn||Sb++,sc({gain:r,anchor:k("pa_lecture"),combo:i0,perfect:!0})}else i0=0,Ed--;Rn&&Vl.push(n),DM(),Rn||(zl=Math.min(Dne,1+Math.floor(Sb/Tne))),Rne($ne,n?Bl:ps)}function $ne(){if(!Ts||!Wa)return;(Rn?is(Vl)||K.ecoule:Ed<=0)?Ine():q7()}function Ine(){Ts=!1,yu.stop(),Sd();const e=Rn&&!K.ecoule&&iu(Vl);nc("pa_result",e),Rn?(K.report(e),k("pa_finalScore").textContent=`${Vl.filter(Boolean).length} / ${Oi}`,k("pa_finalLevel").textContent=""):(k("pa_finalScore").textContent=`Score ${TM}`,k("pa_finalLevel").textContent=`Niveau ${zl}`),k("pa_result").classList.add("show")}function _7(){k("pa_question").textContent="",ie(k("pa_props")),I7(null)}function Tb(){Sd(),Rn=K.active,zl=Rn?K.level:1,Ed=Rn?$t:3,TM=0,i0=0,Vl=[],Sb=0,Jl=null,Wa=!1,Pb=null,Ts=!0,_7(),k("pa_intro").classList.remove("show"),k("pa_play").style.display="",k("pa_result").classList.remove("show"),DM(),yu.start(Rn),q7()}function qne(){Ts=!1,yu.stop(),Sd(),k("pa_play").style.display="none",k("pa_intro").classList.add("show"),k("pa_result").classList.remove("show"),_7(),zl=1,Ed=3,Rn=!1,DM()}function _ne(){Ts=!1,yu.stop(),Sd(),k("pa_result").classList.remove("show")}function One(){Pd(null)}function Une(){if(!Jl)return;const e=BM().find(t=>t.textContent===Jl?.bonne)??null;e&&Pd(e)}let WA=!1;function Nne(){WA||(WA=!0,k("pa_goBtn").addEventListener("click",Tb),ic("pa_againBtn",Tb),nr(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return k("pa_result").classList.contains("show")?(e.preventDefault(),k("pa_againBtn").click(),!0):k("pa_intro").classList.contains("show")?(e.preventDefault(),k("pa_goBtn").click(),!0):!1;if(!Ts||Wa||!/^[1-4]$/.test(e.key))return!1;const t=BM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),Pd(t),!0):!1},{section:"pansophie"}))}const Qne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:qne,stop:_ne,begin:Tb,passer:One,reussir:Une},Ce={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},jne=-Math.SQRT1_2,Gne=-Math.SQRT1_2,a0=Ce.vitesse*Ce.duree+1;function zne(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<a0;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,v=b*a+M*c,A=b*b+M*M-e.R*e.R;if(v<0&&A>-.001){const w=v*v-A;if(w>0){const L=-v-Math.sqrt(w);L>1e-6&&L<g&&(g=L,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=a0){g=a0-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(a0);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,L=(i-e.cy)/e.R,E=a*w+c*L;a-=2*E*w,c-=2*E*L,u.coups.push({s:f,ang:Math.atan2(L,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function O7(e,t=Ce.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=zne(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Vne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function U7(e){return e<0||e>=Ce.duree?0:Math.pow(1-e/Ce.duree,1.6)}function N7(e){const t=Ce.clapotis;return[{delai:0,nb:Ce.anneaux,ecart:Ce.ecart,amp0:1,k0:0},{delai:e.retour/Ce.vitesse,nb:t.anneaux,ecart:Ce.ecart*t.ecart,amp0:t.part*(1-Ce.amorti),k0:2}]}function Q7(e,t){const n=U7(t);if(n<=0)return[];const o=[],r=Ce.vitesse;for(const s of N7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>a0)continue;const u=Ce.encre*s.amp0*Math.pow(Ce.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ce.traitMin,Ce.trait*(1-Ce.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Jne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ce.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of Q7(e,t)){for(let m=0;m<r;m++)c[m]=Vne(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let v=f*Math.pow(i,Math.min(y.b,b.b));v*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*jne+y.uy*Gne;if(v*=1-Ce.reflets*.5*A,A>.15){const w=Ce.filet;n(!0,d*.9,Math.min(1,Ce.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,v,y.x,y.y,b.x,b.y)}}}function Wne(e,t){const n=Ce.cases,o=Ce.tau,r=Ce.vitesse,s=1-Ce.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of Q7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ce.encre*.3)))*Ce.flex;return i}function Hne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Yne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ce.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,L,E,C,P)=>{h[w]=L-t/2,p[w]=E-t/2,m[w]=C,g[w]=P},b=(w,L,E,C)=>y(w,L+s*Math.cos(C),E+s*Math.sin(C),-Math.cos(C),-Math.sin(C)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let L=w*d,E=0;for(;E<7&&L>=M[E];)L-=M[E++];E===0?y(w,s+L,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+L/s):E===2?y(w,o,s+L,-1,0):E===3?b(w,o-s,r-s,L/s):E===4?y(w,o-s-L,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+L/s):E===6?y(w,0,r-s-L,1,0):b(w,s,s,Math.PI+L/s)}const v=(w,L,E)=>w<s?-c*(s-w)/s:w>L-s?E+c*(w-(L-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const L=w.x+t/2,E=w.y+t/2,C=w.cote===0?v(L,o,i):w.cote===1?i+c+v(E,r,a):w.cote===2?i+a+2*c+v(o-L,o,i):2*i+a+3*c+v(r-E,r,a);return(Math.round(C/u*f)%f+f)%f}}}const _u=1e3/240;function Xne(e,t){const n=Ce.cadre,{n:o,pas:r}=t,s=Math.ceil(Ce.duree/_u),i=new Float32Array((s+1)*o),a=1-Ce.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of N7(e))if(Number.isFinite(w.delai))for(let L=0;L<w.nb;L++){const E=w.amp0*Math.pow(Ce.decroit,L),C=w.delai+L*w.ecart;for(const P of e.rais)for(const S of P.bords){const T=C+S.s/Ce.vitesse;if(T>=Ce.duree)break;const F=Math.round(T/_u)*o,B=t.indice(S),$=E*U7(T)*Math.pow(a,S.b);for(let I=-u;I<=u;I++){const R=F+(B+I+o)%o;i[R]=i[R]+$*f[I+u]}}}const d=_u/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,v=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const T=y[S],F=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*F-p*p*T))/(1+m)+i[(w-1)*o+S]*d}const L=Math.min(1,Math.max(0,(Ce.duree-w*_u)/n.fin)),E=L*L*(3-2*L),C=w%2===0;for(let S=0;S<o;S++){const T=b[S]*E;Math.abs(T)>A&&(A=Math.abs(T)),C&&(v[w/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let w=0;w<v.length;w++)v[w]=v[w]/A*n.creux;return{n:o,pas:_u*2,lignes:M,table:v}}function Kne(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let $0=0,Nh=!1;function j7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function RM(){Nh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function G7(){$0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame($0),$0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),RM()}function z7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let ih=null;function V7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(ih?.cle===i)return ih;const a=Yne(e,r,s);return ih={cle:i,contour:a,ondulation:Xne(n??O7(e),a)},ih}function Zne(){if(j7())return;const e=z7();e&&V7(e.scene,e.cadre)}function eoe(){if(G7(),j7())return!1;const e=z7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=O7(e.scene),{contour:p,ondulation:m}=V7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,v=getComputedStyle(o),A=v.borderTopColor,w=parseFloat(v.borderTopWidth)||1.5,L=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Nh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const C=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],I=p.x[B]+p.nx[B]*$,R=p.y[B]+p.ny[B]*$;B===0?d.moveTo(I,R):d.lineTo(I,R)}d.closePath()},P=new Map,S=(B,$,I,R,U,O,J)=>{if(I<.004)return;const W=Math.min(1,Math.round(I*48)/48);if(W<=0)return;const Z=`${B?1:0}|${$.toFixed(2)}|${W}`;let te=P.get(Z);te||(te={papier:B,w:$,a:W,pts:[]},P.set(Z,te)),te.pts.push(R,U,O,J)},T=performance.now(),F=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ce.duree){$0=0,n.classList.remove("sur-echo"),RM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Nh&&(Kne(m,B,g),C(),d.clip()),P.clear(),Jne(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const Z of P.values()){d.strokeStyle=Z.papier?mn(L,Z.a):mn(b,Z.a),d.lineWidth=Z.w,d.beginPath();const te=Z.pts;let le=NaN,G=NaN;for(let N=0;N<te.length;N+=4)(te[N]!==le||te[N+1]!==G)&&d.moveTo(te[N],te[N+1]),le=te[N+2],G=te[N+3],d.lineTo(le,G);d.stroke()}d.restore(),Nh&&(C(),d.strokeStyle=mn(A,1),d.lineWidth=w,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,R=($.left+$.width/2-r.left)*c-u,U=($.top+$.height/2-r.top)*c-f,O=($.width-M*I)/2*c,J=Wne(h,B),W=Ce.contour;d.beginPath();for(let Z=0;Z<=W;Z++){const te=-Math.PI+2*Math.PI*Z/W,le=O-Hne(J,te)*I;Z===0?d.moveTo(R+le*Math.cos(te),U+le*Math.sin(te)):d.lineTo(R+le*Math.cos(te),U+le*Math.sin(te))}d.closePath(),d.strokeStyle=mn(b,1),d.lineWidth=M*I*c,d.stroke(),$0=requestAnimationFrame(F)};return F(),!0}const toe=[[2e3,3200],[3400,5e3],[5200,6800]],HA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let vp="A",bs=0,Ar="idle";function Pr(e){Ar=e,k("pstage").dataset.phase=e}let YA=0,Wl=3,rs=0,_t=!1,c0=1,Zi=0,Qh=0,Ha=[],Db=[];const Mp=new Set;function FM(e,t){const n=setTimeout(()=>{Mp.delete(n),e()},t);Mp.add(n)}let jh=null;function J7(e,t){$M(),jh=setInterval(e,t)}function $M(){jh!==null&&(clearInterval(jh),jh=null)}function Ds(){for(const e of Mp)clearTimeout(e);Mp.clear(),$M()}function noe(){if(_t){const e=HA[K.level-1]??HA[0],t=Db[Math.min(Db.length-1,rs)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return rs<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:rs<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function ooe(){const e=D("pRemain");if(!e)return;if(!_t){e.style.display="none",e.textContent="";return}const t=Xa(Ha);e.textContent=Ka(t),e.style.display="",K.showDiamonds(t)}function IM(){k("pHudRounds").textContent=String(rs);const e=D("pHudRoundsWrap");e&&(e.style.display=_t?"none":""),ks("pLives",Wl,_t?$t:3),ooe()}function W7(){eoe()||Da(k("pwave"),"go")}function roe(){Da(k("psquare"),"pulse")}function yl(e){return(e/1e3).toFixed(2).replace(".",",")}function qM(){Ds(),Pr("countdown");const e=noe();vp=e.blind?"B":"A",c0=e.mul,Zi=e.tol,bs=e.lo+Math.floor(Fe()*(e.hi-e.lo+1)),k("pstart").style.display="none",k("pHud").style.display="",k("presult").classList.remove("show"),k("pstage").classList.add("show"),k("psquare").classList.remove("pulse"),k("pinstr").textContent=_t?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;k("pnum").textContent=String(t),J7(()=>{t--,t>=1?(k("pnum").textContent=String(t),Zne()):($M(),soe())},_t?1e3:760)}function soe(){Pr("target"),k("pinstr").textContent="",k("psquare").classList.remove("pulse"),k("pnum").textContent=vp==="A"?yl(0):"",W7();const e=Date.now();vp==="A"&&J7(()=>{const t=Date.now()-e;t<bs&&(k("pnum").textContent=yl(t))},40),FM(ioe,bs)}function ioe(){Ds(),Pr("wait"),vp==="A"&&(k("pnum").textContent=yl(bs)),roe(),FM(()=>{k("pnum").textContent="",Pr("ready")},600)}function XA(){if(Ar==="ready")Pr("running"),k("pnum").textContent="",W7(),YA=Date.now();else if(Ar==="running")Pr("result"),_M(Date.now()-YA);else return!1;return!0}function aoe(e,t){const n=k("prows");ie(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function coe(e,t,n,o){const r=k("prows");ie(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${yl(bs)} s · toi ${yl(n)} s · écart ${i}${yl(Math.abs(o))} s${a}`,r.append(s,c)}function _M(e){Ds();const t=e-bs,n=Math.abs(t)/bs;let o,r="";if(Zi>0){const i=Math.abs(t);i<=Zi*.2?(o="Parfait",r="good"):i<=Zi*.4?(o="Excellent",r="good"):i<=Zi*.7?o="Bien":i<=Zi?o="Presque":o="Loin"}else n<=.04*c0?(o="Parfait",r="good"):n<=.08*c0?(o="Excellent",r="good"):n<=.15*c0?o="Bien":n<=.25*c0?o="Presque":o="Loin";rs++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&bt.mesurer("parfait",Math.abs(t)),s?(Qh++,sc({scoreEl:k("pHudRounds"),scoreValue:rs,host:k("pHud"),combo:_t?0:Qh,anchor:k("psquare"),perfect:o==="Parfait",tone:"good"})):(Qh=0,Wl--,rc(k("pHud"))),_t&&Ha.push(s),IM(),_t){const i=Zi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));aoe(s,a)}else coe(o,r,e,t);if(k("pstage").classList.remove("show"),k("presult").classList.add("show"),k("pinstr").textContent="",_t){FM(()=>{is(Ha)?H7():qM()},ps);return}k("pnextBtn").textContent=Wl<=0?"Voir le score":"Suivant"}function H7(){Ds(),RM(),_t||k("presult").classList.remove("show");const e=_t&&iu(Ha);nc("pOver",e),_t?(K.report(e),k("pOverScore").textContent=`${Ha.filter(Boolean).length} / ${Oi}`):k("pOverScore").textContent=`${rs} instants saisis`,k("pOver").classList.add("show")}function loe(){Ds(),Pr("idle"),Wl=3,rs=0,Ha=[],IM(),k("pHud").style.display="none",k("pOver").classList.remove("show"),k("pstart").style.display="",k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pnum").textContent="",k("pinstr").textContent="",k("psquare").classList.remove("pulse")}function uoe(){Ds(),G7(),Pr("idle"),k("pstage").classList.remove("show"),k("presult").classList.remove("show"),k("pOver").classList.remove("show"),k("pHud").style.display="none",k("pstart").style.display="",k("pnum").textContent="",k("pinstr").textContent="",k("parfait").classList.remove("pdefi")}function Bb(){_t=K.active,Ha=[],Wl=_t?$t:3,rs=0,Qh=0,Db=Gt(toe),k("parfait").classList.toggle("pdefi",_t),IM(),qM()}let KA=!1;function foe(){KA||(KA=!0,k("pgoBtn").addEventListener("click",Bb),k("pnextBtn").addEventListener("click",()=>{Wl<=0?H7():qM()}),ic("pOverAgain",()=>{k("pOver").classList.remove("show"),Bb()}),Ho("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||XA()&&e.preventDefault()}),nr(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||Ar!=="ready"&&Ar!=="running"?!1:(e.preventDefault(),XA(),!0),{section:"parfait",allowWhileTyping:!0}),ix(()=>{Ar!=="idle"&&Ds()}))}function doe(){!_t||Ar==="idle"||Ar==="result"||(Ds(),Pr("result"),_M(bs*3))}function hoe(){!_t||Ar==="idle"||Ar==="result"||(Ds(),Pr("result"),_M(bs))}const poe={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:loe,stop:uoe,begin:Bb,passer:doe,reussir:hoe},moe=.995,Rb=e=>parseFloat(e)||0;function wp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){wp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&wp(n,t))}return t}function goe(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Rb(t.borderTopWidth),{bas:o}=wp(e,{haut:1/0,bas:n});return o>n?o-n+Rb(t.paddingBottom):0}function yoe(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Rb(getComputedStyle(n).paddingBottom):0)}function boe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=wp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function xoe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=yoe(e),o=goe(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=moe)return;const s=Math.round(boe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let ZA=!1;function voe(){if(ZA)return;ZA=!0;const e=Kn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=xoe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||WX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const Sn={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},Hi=1/240,e6=.25,Moe=12;class Y7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=Sn.longueur*o/Sn.segments;this.reprendre(Array.from({length:Sn.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>e6&&(this.t=t-e6);this.t+Hi<=t;)this.t+=Hi,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=Sn.segments,i=Sn.longueur*n/s,a=Math.max(0,1-Sn.air*Hi),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?Sn.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*Hi*Hi,f.y+=h+Sn.poids*n*Hi*Hi}for(let u=0;u<Moe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const _s=e=>Math.round(e*100)/100;function X7(e){if(e.length<2)return"";const t=e;let n=`M${_s(t[0].x)} ${_s(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${_s(t[r].x)} ${_s(t[r].y)} ${_s(s.x)} ${_s(s.y)}`}const o=t[t.length-1];return`${n}L${_s(o.x)} ${_s(o.y)}`}function woe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=Sn.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(X7(t))),e.beginPath(),e.arc(r.x,r.y,Sn.epais*Sn.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Yc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Gh={tenu:0,souplesse:.5,suit:1.4},l0=[12,18.5],Aoe=12-2.6,io={trait:1,tranche:.7,ecrit:.6},Ap=new WeakSet,Fb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return Ap.add(n),n},ah=([e,t])=>[24-e,t],OM=e=>{const t=[ah(e[0]),ah(e[1]),ah(e[2]),ah(e[3])];return Ap.has(e)&&Ap.add(t),t},Coe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],t6=[Coe,Fb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],Fb([12,20.8],[12,16.2])],n6=[Fb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],Cp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],o6=[OM(Cp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],koe=[[12,20.8],[12,22.4]],Loe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],K7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},Eoe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},Z7=e=>e*e*(3-2*e),r6=e=>Math.max(0,Math.min(1,e));function X2(e,t){const n=[];for(const o of e){const r=Ap.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(K7(o,s/r))}return t&&n.pop(),n}function eT(e){const t=r6(Math.abs(e-l0[0])/Aoe);return Z7(r6((t-Gh.tenu)/(1-Gh.tenu)))**Gh.souplesse}function tT([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-l0[0],s=t-l0[1],i=Math.cos(o),a=Math.sin(o);return[l0[0]+r*i-s*a,l0[1]+r*a+s*i]}const K2=(e,t)=>tT(e,t*eT(e[0]));function Soe(){const e=Cp[0],t=e[3],n=Eoe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Yc.descente];return[r,[r[0],r[1]+Yc.galbeCol],[t[0]+n[0]/o*Yc.galbeEcrit,t[1]+n[1]/o*Yc.galbeEcrit],t]}const nT=Soe(),Poe=OM(nT);function s6(e,t){const n=t*eT(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(tT(K7(e,s),n*s**Gh.suit))}return o}function oT(e,t){const n=(c,u,f=!1)=>({pts:X2(c,f).map(d=>K2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:X2(c.map(OM),f).map(d=>K2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:X2([c],!1).map(f=>K2(f,-t)),k:u,ferme:!1}),s=[n(t6,io.trait,!0),o(t6,io.trait,!0),...n6.map(c=>n([c],io.tranche)),...n6.map(c=>o([c],io.tranche)),...Cp.slice(1).map(c=>n([c],io.ecrit)),...o6.slice(1).map(c=>r(c,io.ecrit))],i=s6(nT,e),a=s6(Poe,-t);return{pages:s,ecrits:[n([Cp[0]],io.ecrit),r(o6[0],io.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function rT(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*Z7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const i6=e=>Math.round(e*1e3)/1e3;function Yr(e,t=!1){return"M"+e.map(n=>`${i6(n[0])} ${i6(n[1])}`).join("L")+(t?"Z":"")}const Ur={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},a6=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],c6=1.5*24/Ur.taille,l6=[12,22.4],Toe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Doe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function u6(e,t=!1){const n={dy:0,aile:0,reflets:a6.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/Ur.soufflePeriode)*Doe(0,.8,e);n.dy=-3*o,n.aile=Ur.pages*o;const r=e-Ur.premierReflet;if(r>=0){const s=r%Ur.periode;a6.forEach((i,a)=>{const c=(s-a*Ur.refletEcart)/Ur.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+Toe(c)*(i.a-i.de),long:Ur.refletLong*i.l})})}return n}let $b=!1,f6=0,ch=!1;const lh=new Y7;let zh=null;function Boe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/Ur.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),Roe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let d6=0;function Roe(e,t){if(t===d6)return;d6=t;const n=oT(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Yr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Yr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Yr(rT(i,c6,c6*io.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Yr(n.gomme,!0))}function Foe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:l6[0]+a.x*o,y:l6[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",X7(r)),s?.setAttribute("stroke-width",String(Sn.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(Sn.epais*Sn.noeud*o))}function $oe(e){zh=e}function Ioe(e,t){if(e&&!$b&&(f6=t,ch=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,zh&&!ch?lh.reprendre(zh,{x:0,y:0},0):lh.pendre({x:0,y:0},0),zh=null),$b=e,!e)return;const n=(t-f6)/1e3;Boe(u6(n,ch)),ch||lh.avancer(n,o=>({x:0,y:u6(o).dy})),Foe(lh.points())}function qoe(){$b=!1}const Jo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},sT="http://www.w3.org/2000/svg",_oe="retour",Ou="RETOUR",Ya=11,h6=1.3,Ooe=.2*11,Uoe=[3.7,13,22.1,32.1,42.5,52.5],Noe=56.2,iT=e=>e*e*(3-2*e),p6=e=>1-(1-e)**3,Xc=e=>Math.max(0,Math.min(1,e)),Ib=e=>e*Math.PI/180;function Qoe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function joe(){return Math.min(Jo.largeur,Jo.largeur*(1-Math.cos(Ib(Jo.ouverture))))}function m6(e,t){const n=Jo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ya+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*joe(),vy:a+n.fuiteY*n.hauteur}}function Goe(e,t){const n=Jo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ya};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ya};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function zoe(e,t,n,o){const r=Jo;if(o<0)return{x:e.lettres[t],y:Ya,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=Xc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-iT(Xc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function u0(e){return{angle:Jo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ya,sx:1,sy:1,opacite:1,dedans:!1}))}}function aT(e){return Math.max(...e.map((t,n)=>n*Jo.decalage+t.duree))}function Voe(e){const t=Jo;return aT(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Joe(e,t,n){const o=Jo,r=aT(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return u0(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>zoe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ya,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-Xc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*Xc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=Xc((n-a)/o.reouverture);return{angle:o.ouverture*p6(u),lettres:e.lettres.map(f=>({x:f,y:Ya-o.revient*(1-p6(u)),sx:1,sy:1,opacite:iT(Xc(u*1.4-.25)),dedans:!1}))}}function Co(e,t){const n=document.createElementNS(sT,e);return n.setAttribute("class",t),n}function Os(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Woe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Hoe(e){const t=Jo;ie(e),e.setAttribute("aria-label",_oe);const n=document.createElementNS(sT,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Co("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Co("rect","");o.append(s);const i=Co("rect","porte-embrasure"),a=Co("g","porte-lettres"),c=Co("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Ou].map(P=>{const S=Co("text","porte-lettre");return S.textContent=P,S}),f=Co("path","porte-trait"),d=Co("path","porte-trait"),h=Co("circle","porte-poignee"),p=Co("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=Uoe,g=Noe;function y(){const P=Co("text","porte-lettre porte-mesure");n.append(P);const S=F=>(P.textContent=F,P.getComputedTextLength?.()??0),T=S(Ou);if(T>0){const F=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(F)?F:Ooe;g=T-B,m=[...Ou].map(($,I)=>S(Ou.slice(0,I))+(S(Ou[I])-B)/2)}P.remove()}let b=m6(g,m),M=[],v=0;function A(){b=m6(g,m),M=b.lettres.map((T,F)=>Goe(b,F)),v=Voe(M);const P=t.perspective*t.largeur*Math.sin(Ib(t.ouverture)),S=b.yB+P+t.trait;Os(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*h6,height:S*h6})}function w(P){const{x0:S,xR:T,yT:F,yB:B}=b,$=Ib(P.angle),I=T-t.largeur*Math.cos($),R=t.perspective*t.largeur*Math.sin($),U=Math.max(0,Math.min(I,T)-S);Os(i,{x:S,y:F,width:U,height:t.hauteur}),Os(s,{x:S-30,y:F-3,width:U+30,height:t.hauteur+6}),Os(d,{d:`M${T} ${F}L${T} ${B}L${I} ${B+R}L${I} ${F-R}Z`}),Os(f,{d:Qoe(S,T,I,F,B)});const O=Math.abs(T-I)/t.largeur,J=.2,W=I+(T-I)*J,Z=F-R*(1-J),te=Z+(B+R*(1-J)-Z)*t.poigneeY,le=O>=.2;Os(h,{cx:W,cy:te,r:t.poigneeEpais*.75,opacity:le?1:0}),Os(p,{x1:W,y1:te,x2:W+(Math.sign(T-I)||1)*t.poignee*O,y2:te,"stroke-width":t.poigneeEpais,opacity:le?1:0}),u.forEach((G,N)=>{const X=P.lettres[N],Q=X.dedans?c:a;G.parentNode!==Q&&Q.append(G),Os(G,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let L=0,E=!1;const C=Ui({step(){L+=1},draw(){const P=L*1e3/Zn-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=v;T&&E||(E=T,w(T?u0(b):Joe(b,M,S)))}});return A(),w(u0(b)),{demarrer(){y(),A(),w(u0(b)),L=0,E=!0,!Woe()&&!C.running&&C.start()},arreter(){C.stop(),w(u0(b))}}}const kp="http://www.w3.org/2000/svg",Tf=" ",ss={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Yoe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},f0={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let wi=!1,Df=null,Hl="pixele",Vs=null,ba="",UM=null,cT=()=>{};function ue(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Uu(e,t,n){const o=document.createElementNS(kp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Fn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),qi=(e,t,n)=>`${Fn(e)} ${e>1?n:t}`;function Lp(e,t,n){const o=ue("p","carnet-legende");return o.append(ue("b","",t),n),e.append(o),o}const Xoe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Koe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ue("small","","min")),e.append(o,ue("small","","s"))}const Zoe=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function ere(){const e=ue("div","carnet-vol"),t={duree:h0(fP),score:h0("zephyr"),distance:h0(uP)},n=bt.dernierVol;for(const[o,r]of Xoe){const s=t[o],i=ue("div","carnet-vol-case");i.append(ue("div","carnet-etq",r));const a=ue("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Koe(a,s):o==="distance"?a.append(Fn(s),ue("small","","m")):a.textContent=Fn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ue("div",u?"carnet-suite battu":"carnet-suite"),d=ue("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ue("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?Zoe(c):o==="distance"?`${Fn(c)} m`:Fn(c);f.append(d,ue("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${Tf}: ${p}`)),i.append(f)}e.append(i)}return e}function tre(){const{n:e,nuls:t}=bt.vols;if(e===0)return null;const n=`sur${Tf}${Fn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Fn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ue("div","carnet-nuls",o)}function lT(e,t,n=!1){const o=ue("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ue("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ue("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&ba&&(ba="",Ep()),NM(e),k("carnetFermer").focus({preventScroll:!0})}),o}function uT(){const e=new Map(cr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:bt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function nre(e){if(e==="pixele"){const t=uT().titres.length;return["films",t>0?qi(t,"titre","titres"):"titres"]}if(e==="carte"){const t=bt.reconnus("carte").length;return["pays",t>0?qi(t,"pays","pays"):"pays"]}return null}const ore=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function rre(){const e=ue("div","carnet-liste");for(const t of vl){const n=bt.niveaux(t),o=ue("div",t===Hl?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ue("button","carnet-jeu-nom",Qy[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Hl));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Qy[t]}, ${qi(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ue("span","carnet-jeu-tete");i.append(r);const a=nre(t);a&&i.append(lT(a[0],a[1]));const c=ue("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ue("i",ore(u)));o.append(i,c),o.addEventListener("click",()=>are(t)),e.append(o)}return e}function sre(e,t){const{haut:n,rayon:o,bord:r}=f0,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*f0.pas],c=document.createElementNS(kp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Uu("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Uu("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/f0.grains-.1}`}));else{const m=u.gagnes>0;c.append(Uu("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Uu("circle","carnet-coeur",{cx:d,cy:h,r:f0.coeur}))}const p=Uu("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function fT(){const e=D("carnetMontee");e&&(ie(e),e.append(sre(bt.niveaux(Hl),e.clientWidth||f0.largeur)))}const Nu=e=>`moy. ${Fn(e/1e3,1)}${Tf}s`,ire={pixele:Nu,memoire:Nu,carte:Nu,compte:Nu,pansophie:Nu,code:e=>`${Fn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${Tf}${Fn(e/1e3,2)}${Tf}s`};function dT(){const e=k("carnetDetail");ie(e);const t=ue("div","carnet-anneaux");t.id="carnetMontee";const n=ue("div","carnet-chiffres");for(const o of bt.niveaux(Hl)){const r=ue("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ue("span","",qi(o.joues,"joué","joués")),ue("span","",qi(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ue("b","",ire[Hl](o.moyenne)))),n.append(r)}e.append(t,n),fT()}function are(e){Hl=e;for(const t of Kn(".carnet-jeu",k(ss.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}dT()}function cre(){const e=k(ss.stats);ie(e);const t=ue("div","carnet-sous-vol"),n=tre();n&&t.append(n),t.append(lT("jour","vol du jour",!0));const o=ue("div","carnet-tete-vol");o.append(ere(),t);const r=ue("div","carnet-jeux"),s=ue("div","carnet-detail");s.id="carnetDetail",r.append(rre(),s),e.append(o,r),dT()}function lre(){const e=k(ss.films);ie(e);const{titres:t,annees:n}=uT();if(t.length===0){Lp(e,"Aucun titre",` reconnu sur ${Fn(cr.length)}`),e.append(ue("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}Lp(e,qi(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Fn(cr.length)}`);const o=ue("div","carnet-films");for(const r of t.slice().reverse()){const s=ue("div","carnet-film");s.append(ue("span","carnet-titre",r),ue("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function ure(e){const t=HP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(kp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(kp,"path");return c.setAttribute("d",t.d),a.append(c),a}function Ep(){const e=k(ss.pays);ie(e);const t=new Set(bt.reconnus("carte")),n=Vs?Vs.filter(i=>t.has(i.fr)).length:t.size,o=Vs?` sur ${Fn(Vs.length)}`:"",r=n>0?Lp(e,qi(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):Lp(e,"Aucun pays",` reconnu${o}`);if(ba&&t.has(ba)&&r.append(` · ${ba}`),!Vs)return;const s=ue("div","carnet-pays carnet-corps");for(const i of Vs){if(!t.has(i.fr)){const c=ue("div","carnet-case");c.append(ue("span","carnet-point")),s.append(c);continue}const a=ue("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(ure(i)),a.addEventListener("click",()=>{ba=i.fr;const c=e.scrollTop;Ep(),e.scrollTop=c}),s.append(a)}e.append(s)}function fre(){const e=k(ss.jour);ie(e);const t=ue("div","carnet-jour"),n=fi.resultat(),o=ue("div","carnet-ligne");n.essais===0?o.append(ue("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Fn(n.meilleur)}`:"Aucun vol fini",ue("span","",` · ${qi(n.essais,"essai","essais")}`));const r=ue("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{Sp(),fi.armer(),cT()}),t.append(ue("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function NM(e,t=!0){const n=ss[e??"stats"],o=ss[Df??"stats"],r=k(n);if(!(n===o&&r.classList.contains("ouverte"))){k("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(ss)){const i=k(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Df=e,k("carnetTitre").textContent=Yoe[e??"stats"]}}function g6(){const e=Df;e&&(NM(null),k(ss.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function dre(){return wi}function QM(e){Ioe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function hre(){const e=D("carnet");wi||!e||(wi=!0,ba="",cre(),lre(),Ep(),fre(),Vs||WP().then(t=>{Vs=t,wi&&Ep()},()=>{}),NM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),UM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function Sp(e=!1){if(!wi)return;wi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),UM?.arreter(),qoe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function pre(e){cT=e;const t=k("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&hre()}),UM=Hoe(k("carnetFermer")),k("carnetFermer").addEventListener("click",()=>{Df?g6():Sp(!0)}),window.addEventListener("resize",()=>{wi&&fT()}),nr(n=>!wi||n.key!=="Escape"?!1:(Df?g6():Sp(!0),!0),{section:"home",priority:1})}const uh={fenetre:450,appui:120,lent:400};function y6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class mre{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>uh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/uh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-uh.fenetre&&r.t<=t-uh.appui);return o.length?y6(o):n.length?y6(n):null}}const Vh=3e3,hT=1.2,qb=60,Us=20,jr=.75,Bf=42*jr,pT=23*jr;function gre(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const yre=(()=>{const e=gre(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Vh-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=Bf/jr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*jr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*jr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*jr});else{const c=(25+e()*33)*jr,u=(9+e()*9)*jr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function bre(e,t){return((e.x-t)%Vh+Vh)%Vh-qb}function mT(e,t){const n=[];for(const o of yre){const r=bre(o,e);r<-qb||r>t+qb||n.push({...o,x:r})}return n}function b6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function x6(e,t,n,o){for(const r of mT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+pT;e.fillStyle=Xe;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+Bf,i+c*a),e.lineTo(s+Bf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=H,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")b6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*jr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&b6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const Mc=.5;class xre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Us)*Mc),u=Math.ceil((n+2*Us)*Mc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(Mc,0,0,Mc,Us*Mc,Us*Mc),a.globalAlpha=1,a.clearRect(-Us,-Us,t+2*Us,n+2*Us),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),x6(a,n,t,o)):x6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Oe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Yl=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Xl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},vre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function gT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const po={descente:56,remontee:38,pose:40},Td=(()=>{let e=0;const t={};for(const n of Object.keys(po))t[n]=e,e+=po[n];return t.fin=e,t})(),Mre=Td.fin,v6=440,M6=22,wre=.82;function yT(e,t){const n=Td,o=-t*wre;if(e<n.remontee){const r=e/po.descente;return v6+(o-v6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/po.remontee;return o+(M6-o)*Xl(r)}if(e<n.fin){const r=(e-n.pose)/po.pose;return M6*(1-Xl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function Are(e,t){const n=gT(),o=Td;if(n.saut=yT(e,t),e<o.remontee){const r=e/po.descente,s=Oe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/po.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Oe(r),n.sy=.96+.04*Oe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/po.pose,s=1-Oe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function Cre(e,t){const n=Td,o=[],r=yT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Oe(e/po.descente*1.6):1-Oe((e-n.remontee)/po.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(po.remontee+po.pose);o.push([0,1/(1+Math.max(0,r)/70),Oe((s-.4)/.6)])}return o}const wc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function kre(e){const t=(e%400+400)%400;let n=0;for(;n+1<wc.length&&wc[n+1][0]<=t;)n++;const o=wc[(n+wc.length-1)%wc.length][1],[r,s]=wc[n],i=Oe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function w6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const _b=170,bT=300,Jh=34;function Lre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(w6(e%197),w6(e%431-14)),peur:0,regard:kre(e),rieur:!1};if(t&&e>=_b){const r=(e-_b)%bT;if(r<10){const s=Oe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<Jh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<Jh+10){const s=Math.sin(Math.PI*(r-Jh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const kn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},jM=Math.PI/2;function Ere(e){return-jM*vre((e-kn.rotation)/kn.rotationDuree)}const Sre=!1;function xT(e,t){return 0}function Pre(e){const t=(n,o)=>({k:Yl(n/kn.flecheTrace),alpha:1-Oe((n-o)/14)});if(e>=kn.fleche&&e<kn.flecheFin+14)return t(e-kn.fleche,kn.flecheFin-kn.fleche);if(e>=kn.rappel){const n=(e-kn.rappel)%kn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function vT(e){return e===270||e===-90?1:-1}const ea={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function MT(e,t=Math.random){const n=()=>({tours:Math.min(ea.toursMax,Math.floor(t()*(ea.toursMax+1)))+.25,duree:Math.round(ea.dureeMin+t()*(ea.dureeMax-ea.dureeMin))});return{oiseau:{...n(),tours:ea.oiseau},lettres:Array.from({length:e},n)}}function Tre(e){return 1-(1-Math.max(0,Math.min(1,e)))**ea.freinage}function wT(e,t,n=.25){return t*n*4*jM*(1-Tre(e))}const AT={ecart:5};function Dre(e){return Math.max(0,...e.lettres.map((t,n)=>n*AT.ecart+t.duree))}function Bre(e,t,n,o){return wT((t-e*AT.ecart)/o.duree,n,o.tours)}const Ob=34;function Rre(e,t,n){return(e+t*jM)*(1-Xl(n/Ob))}const Fre=34;function $re(e,t,n){if(!(n||!(t>=0&&t<Fre))){if(t<7){const o=Yl(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const Pp=60;function Ire(e){return e===null||e<=0?1:1-2*Oe((e-10)/35)}function GM(e,t){return t.h>0?e.h/t.h:1}function qre(e,t,n,o){const r=GM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of mT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+Bf):d.x;f.push({t:"gate",x:i(p),w:Bf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+pT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function _re(e,t){return hT/GM(e,t)}function Ore(e,t,n){const o=GM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function Ure(e){return Xl(e/Pp)}function Nre(e){return Oe((e-Pp*.4)/(Pp*.6))}const St={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function CT(){const e=St.touche-St.entre,t=St.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:St.entre,plane:St.entre+e*.38,freine:St.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const kT=(22.4-12)/24,to=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function Z2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function fh(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function A6(e){const t=St.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+St.ecart+n:e.oiseau.gauche-St.ecart-n,a={x:e.cible.x+8*St.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Qre(e){return[[e.entre,St.battements],[e.plane-.06,St.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function jre(e){return[[e.entre,St.ailes],[e.plane-.06,St.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,St.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Gre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const Ac=1/240;class zre{constructor(t){this.scene=t}horaire=CT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new Y7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+kT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Qre(n),r=Math.ceil((n.fin-n.entre)/Ac)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*Ac;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*to(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*Ac,a+=2*Math.PI*Z2(o,g)*Ac}const u=i[Math.round((n.touche-n.entre)/Ac)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=A6(this.scene),d=[0];let h=fh(f,0);for(let m=1;m<=400;m++){const g=fh(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/Ac;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=A6(o),i=St.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=fh(r,c);const d=fh(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=Z2(jre(n),t);t>n.freine+.08&&t<n.touche&&(p=St.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=Z2(Gre(n),t)+p*Math.sin(h);const g=i*26*to(n.touche-.02,n.touche+.06,t)*(1-to(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,v=1;if(a<1){const A=.18-.1*to(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-to(n.freine-.1,n.freine+.1,t)),b+=-13*to(n.freine-.06,n.freine+.2,t)*(1-to(n.touche-.1,n.touche,t));const w=to(n.plane-.05,n.plane+.15,t)*(1-to(n.freine-.15,n.freine,t))*to(o.nom.bas+20,o.nom.bas+110,f),L=2*Math.PI*(t-n.plane)/1.4;u+=St.balance*Math.sin(L)*w,b+=7*Math.cos(L)*w,y+=5*Math.cos(L)*w,m-=5*Math.cos(L)*w}else{const A=(C,P)=>t>=C?P*Math.exp(-(t-C)/.08)*Math.cos((t-C)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);v=1-w,M=1+.6*w;const L=(C,P,S)=>t>=C?P*Math.exp(-(t-C)/.28)*Math.sin((t-C)*S):0;if(b=L(n.touche,-11*i,13)+L(n.reTouche,St.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const C=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*C*C*(3-2*C),f=o.cible.y-9*i*4*C*(1-C)}else u=o.cible.x,f=o.cible.y;const E=to(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),v=1+(v-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=to(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:b,ex:M,ey:v,aG:y,aD:m,fini:t>=n.fin}}}let C6=null;function Vre(){return typeof Path2D>"u"?null:(C6??=Loe.map(e=>new Path2D(e)),C6)}let Cc=null;function Jre(e){return Cc??=document.createElement("canvas"),(Cc.width!==e.width||Cc.height!==e.height)&&(Cc.width=e.width,Cc.height=e.height),Cc.getContext("2d")}function Wre(e,t,n,o,r){const s=Vre();if(!s||t.fini)return;const i=Jre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+kT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=oT(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Yr(A.pts,A.ferme)));i.lineWidth=c*io.tranche,i.stroke(new Path2D(Yr(koe))),i.globalCompositeOperation="destination-out";const v=new Path2D(Yr(M.gomme,!0));i.lineWidth=c+2*Yc.marge,i.fill(v),i.stroke(v),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*io.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Yr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Yr(rT(A,c,c*io.ecrit),!0)));e.translate(0,Yc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const co={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Hre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Yre=44,LT=30,ET=34,ST=9;(co.texte.length-1)*ST+LT+ET;function Xre(e,t){return`${e.poids} ${t}px ${Hre}`}function PT(e,t,n){e.font=Xre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function k6(e,t,n,o,r){const s=PT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function L6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=PT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*ST,p=Math.max(0,Math.min(1,h/Yre)),m=Math.max(0,Math.min(1,(h-LT)/ET)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,v=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=H,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=H,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(b),e.translate(-(u+y/2),-(n-A))}v(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const Xr=3,Rf=20,E6=Rf+Td.remontee,Kl=Rf+Mre,eg=CT().fin*60,TT=Kl-30,Kre=12,Zre=72,DT=60,ese=40,tse=90,Ne={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let Ai=null,Tr=null,Ub=null,BT=0,ce=0,Me="repos",Be=!1,Tp=0;const Ft=1/0;let Zl=Ft,eu=Ft,tr=Ft,I0=-1,Dp=0,RT=Math.random,Ta=MT([...co.texte].length,RT),Ff=0,Bp=0,tg=null,Wo=Ft,Gm=Ft,Dd=Ft,Bd=Ft,Rp=Ft,zm=!1,Fp=null,Qn=null,Ci=null,mo=null,qo={x:0,y:0},$f=!1,If=!1,Gn=null,q0=!1,go=!1,zM=Ft,Vm=0,Wh=1,Nb=0,_0=null,qf=!1,ki=null,_f=!1;function xs(){return typeof matchMedia=="function"&&matchMedia(Vf).matches}function nse(){if(!go)return null;if(ki)return ki.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const ose=56;function bn(){const e=Tr?.width??0,t=Tr?.height??0,n=t>e,o=t/2,r=nse();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+ose:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function FT(e){return e.h/2-11*Xr-(e.port?56:22)}function $T(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Tr||!t)return null;const n=Tr.ctx,o=co.taille*e.titreEch,r=k6(n,e.cx,co,o,0),s=k6(n,e.cx,co,o,[...co.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*Xr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function S6(e,t){if(!Be&&e<Rf)return null;let n=t.cx,o=t.cy,r=Xr,s;Be?s=gT():e<Kl?s=Are(e-Rf,FT(t)):s=Lre(e-Kl,Me==="repos"),n+=s.dx,Be||$re(s,e-Zl,xs());let i=0;if(e>=eu&&e<tr){const h=e-eu;i=xT();const p=(h-kn.rotation)/kn.rotationDuree;!Be&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-tr;if(a>=0&&!Be&&Sre){i=Rre(Dp,I0,a);const h=Math.abs(Dp+I0*(Math.PI/2));if(h>.1&&a<Ob){const p=a/Ob;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Oe(p*1.4)))}}else if(a>=0&&!Be&&a<Ta.oiseau.duree){const h=a/Ta.oiseau.duree;i=wT(h,I0,Ta.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Oe((h-.75)/.25))}Me==="calibre"&&e>=Wo&&(n+=qo.x,o+=qo.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot(qo.x,qo.y)/12)));const c=e-Dd;!Be&&c>=0&&c<DT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Bd;if(f>=0&&Qn)if(f<Ne.elan){const h=Oe(f/Ne.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ne.elan)/(Ne.pose-Ne.elan)),p=Xl(h);n=Qn.de.x+(Qn.vers.x-Qn.de.x)*p,o=Qn.de.y+(Qn.vers.y-Qn.de.y)*p,r=Xr+(1-Xr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Oe(h*2)}let d=o+s.dy*(r/Xr)-s.saut*(r/Xr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function rse(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=H,Jp(e,t.o.queue),e.fill(),t.o.rieur?TR(e):Wf(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function sse(e,t,n){if(t.ombre<=0)return;const o=ce-Rf;if(!Be&&o>=0&&ce<Kl){for(const[i,a,c]of Cre(o,FT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=H,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/Xr),3.6*s*(t.s/Xr),0,0,7),e.fill(),e.restore()}function ise(){const e=[],t=Math.min(Zl,ce);for(let n=Kl+_b+Jh;n<t;n+=bT)e.push([n,.45]);return xs()||e.push([Zl+24,.35]),e}function ase(e,t){const n=t.base+11*t.s+3;for(const[o,r]of ise()){const s=ce-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Xe;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Yl(i)*(.6+u*.3)),n-2-6*Yl(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function cse(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function lse(e,t){if(ce<eu)return;const n=(1-Ff)*(1-Math.min(1,Math.max(0,ce-tr)/10));if(n<=0)return;const o=ce-eu,r=Be?-Math.PI/2:Ere(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=H,e.lineWidth=1,e.lineCap="round";const a=Be?1:Math.min(1,o/kn.trace);if(e.setLineDash([a*640,9999]),cse(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(Be?1:Oe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ce>=tr)return;const c=Be?{k:1,alpha:1}:Pre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=H,e.fillStyle=H,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Oe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function use(e,t){if(Me==="calibre"&&ce>=Wo){const r=ce-Wo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=H,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Yl(a),0,7),e.stroke(),e.restore()}return}const o=ce-Dd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Oe(r),e.strokeStyle=H,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Yl(r),0,7),e.stroke(),e.restore()}}function fse(e,t){const n=Qn?.cadre;if(!n)return;const o=Oe(t/.5),r=Oe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=H,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Kc=0,P6=-1;function IT(e){Math.abs(e-P6)<.004||(P6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function T6(e,t,n){Kc=1-(1-Kc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function VM(){if(!Tr)return;const e=Tr.ctx,t=bn();e.clearRect(0,0,t.w,t.h),Kc=0;const n=ce-Bd;let o=n>=0?1-Oe((n-Ne.voile[0])/(Ne.voile[1]-Ne.voile[0])):1;if(go){o=Math.min(o,1-Oe((ce-Gm)/tse));const i=1-Oe((ce-zM)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Kc=1-(1-Kc)*(1-i*o),e.fillStyle=Ye,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&T6(e,t,o),Ub?.cacher()}else{const i=Be?1:Oe(ce/50);qf=t.port&&xs(),Ub?.dessiner(t.w,t.h,Vm,i*.85,o,qf?"couche":"droit"),o>0&&T6(e,t,o)}n>=0&&!go&&fse(e,(n-Ne.cadre[0])/(Ne.cadre[1]-Ne.cadre[0]));const r=Gn&&n<0?Gn.etat(ce/60):null;if(Be||ce>=E6){const i=co.taille*t.titreEch;if(n<Ne.titre[0]||!Qn?.titre)n<Ne.titre[0]&&L6(e,t.cx,t.titreY,co,i,Be?1/0:ce-E6,q0?0:1,dse());else{const a=Xl((n-Ne.titre[0])/(Ne.titre[1]-Ne.titre[0])),c=Qn.titre,u={...co,esp:co.esp+(c.esp-co.esp)*a};L6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,q0?0:1-Oe((a-.7)/.3))}}const s=S6(ce,t);if(s&&$f===!1){if(sse(e,s,t),n<0&&ase(e,s),lse(e,t),use(e,t),n>=Ne.elan&&n<Ne.pose+12){e.save(),e.fillStyle=Xe;for(let i=1;i<=5;i++){const a=S6(ce-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Oe((n-Ne.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}rse(e,s)}r&&Gn&&!r.fini&&!q0&&(woe(e,Gn.ficelle.points(),Gn.scene.taille/48,H),Wre(e,r,Gn.scene.taille,1.5,H)),IT(Kc)}function dse(){const e=ce-tr;if(!(Be||!(e>=0)||e>Dre(Ta)))return t=>Bre(t,e,I0,Ta.lettres[t])}let Qb="";function qT(e){const t=D("accueilMot");if(!t)return;let n="",o="";Me==="tourne"?n="Tourne ton téléphone":Me==="calibre"&&ce>=Wo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):Me==="note"&&(n="C’est noté"),t.classList.toggle("attend",Me==="calibre"&&!Be&&ce-Wo<ese);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Qb)return;Qb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function hse(){if(bn().port&&xs()){_T();return}OT()}function _T(){Me="tourne",eu=ce,Gm=Ft,tr=Ft,Ff=Bp=0,tg=null,_0=null,mo?.(),mo=zm?P9(e=>{if(Me!=="tourne")return;tg??=e.roll,_0=e.roll-tg;const t=Math.abs(_0);Bp=Math.max(0,Math.min(1,(t-12)/30))}):null}function OT(){if(!zm||_f){zb(B6());return}Me="calibre",Wo=ce+B6(),Gm=Wo,Ci=new mre,Rp=Ft,mo?.(),mo=P9((e,t)=>{Me!=="calibre"||!Ci||ce<Wo||(Ci.ajouter(e,t),Rp=ce)})}function UT(e){if(!Ai||!Tr||Me==="depart"||Me==="parti")return;const t=!Be&&xs()&&!e.port;if(t&&!go){const n=qf;qf=!1;const o=vT(VT());Ai.ouvrirApercu(n?(r,s)=>pse(e,o,r,s):void 0),go=!0,zM=n?-Ft:ce,D("taw")?.classList.add("apercu","entree-titre"),QT()}else!t&&go&&(Jm(),D("taw")?.classList.remove("apercu","entree-titre"),Ai.fermerApercu(),go=!1)}function D6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function pse(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=D6("#tawCanvas",s,i),u=D6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return ki={t:ce,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:qre(Vm,a,f,t),allure:_re(a,f)}}const JM=()=>document.querySelector("#taw .g-cadre"),NT=()=>document.querySelector("#taw .g-bande");function QT(){if(!ki)return;const e=ce-ki.t,t=JM(),n=NT();if(e>=Pp||!t){Jm();return}const{canevas:o,ecran:r,origine:s}=ki,i=Ure(e),a=Ore(i,r,o),c=Nre(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function Jm(){ki=null,D("taw")?.classList.remove("liaison");const e=JM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=NT();t&&(t.style.opacity="")}function mse(e){const t=JM();if(!ki||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function gse(){const e=Math.max(0,ce-Nb);if(Nb=ce,Be)return;const t=Me==="tourne"&&zm?Ire(_0):1;Wh+=(t-Wh)*.3,Vm+=hT*Wh*e}let jb=!1;function jT(e){const t=jb&&!e.port;jb=e.port,!(!t||!xs())&&(Me==="repos"||Me==="demande"||Me==="tourne")&&GT()}function GT(){Dp=Me==="tourne"?xT():0,tr=ce,I0=vT(VT()),Ta=MT([...co.texte].length,RT)}function B6(){return tr===Ft?0:Math.max(0,tr+Ta.oiseau.duree+Kre-ce)}function zT(e){q0=xs()&&!e.port&&Me!=="repos"&&Me!=="demande"}function Gb(){gse(),jT(bn()),UT(bn()),QT(),If&&Me==="repos"&&ce>=TT&&$p();const e=bn();if(Me==="demande")Fp!==null&&(Be||xs()||ce-Zl>=24)&&hse();else if(Me==="tourne")Ff+=(Bp-Ff)*.3,e.port||(tr===Ft&&GT(),mo?.(),mo=null,OT());else if(Me==="calibre"&&Ci){if(e.port&&xs()){_T();return}const t=Ci.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};qo={x:qo.x+(n.x-qo.x)*.3,y:qo.y+(n.y-qo.y)*.3},ce-Wo>Zre&&Rp===Ft&&(mo?.(),mo=null,zb())}else if(Me==="note")ce-Dd>=(Be?20:DT)&&zb();else if(Me==="depart"){const t=ce-Bd,n=D("taw");go&&t>=Ne.voile[0]&&n?.classList.remove("apercu"),t>=Ne.titreReel&&n?.classList.remove("entree-titre"),t>=Ne.bande&&n?.classList.remove("entree-bande"),t>=Ne.pose&&!$f&&($f=!0,go?Nt.finApercu({garderTenue:_f}):Nt.envol()),t>=Ne.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ne.fin&&JT()}}function VT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function yse(){if(Me!=="calibre"||!Ci||ce<Wo)return;const e=Ci.reference(performance.now());e&&wW(e),_f=!0,mo?.(),mo=null,Me="note",Dd=ce,qo={x:0,y:0}}function zb(e=0){if(!Ai)return;if(Me="depart",Bd=ce+e,go){Nt.choisirDepart(Ne.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Qn=mse(R6);return}if(Be){Ai.ouvrirVol(_f),Nt.envol(),$f=!0,JT();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),Ai.ouvrirVol(_f),Qn=R6()}function R6(){const e=bn(),t=Nt.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function JT(){Me="parti",IT(0),Jm(),go=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(Tp),mo?.(),mo=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),Ai?.fermerAccueil()}function WT(e){if(Me==="parti"||(ce=Be?ce+1:(e-BT)/1e3*60,Gb(),Me==="parti"))return;if(zT(bn()),Gn&&ce<eg&&(Gn.scene=$T(bn())??Gn.scene),Gn?.avancerFicelle(ce/60),Gn&&ce>=eg){const n=Gn.relaisFicelle();n&&$oe(n)}VM(),qT(bn());const t=D("accueilJouer");t&&(t.disabled=Me!=="repos"),QM(Me==="repos"&&!If&&(Be||ce>=Math.max(Kl,eg))),Tp=requestAnimationFrame(WT)}function $p(){if(!(Me!=="repos"||dre())){if(QM(!1),!Be&&ce<TT){If=!0,V1();return}If=!1,Zl=ce,Me="demande",Fp=null,V1().then(e=>{zm=e,Fp=e,Be&&Gb()}),Be&&Gb()}}function bse(){if(!Tr)return;Tr.measure(),jb=bn().port,cancelAnimationFrame(Tp),Be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,BT=performance.now(),ce=0,Me="repos",Zl=eu=tr=Wo=Gm=Dd=Bd=Ft,Ff=Bp=0,Dp=0,q0=!1,Rp=Ft,Fp=null,Qn=null,Ci=null,$f=!1,If=!1,go=!1,zM=Ft,Jm(),Vm=0,Wh=1,Nb=0,_0=null,qf=!1,D("taw")?.classList.remove("apercu"),qo={x:0,y:0},Qb="",D("accueilMot")?.classList.remove("on"),fi.quitter(),Sp();const e=Be?null:$T(bn());Gn=e?new zre(e):null,QM(Be),VM(),Tp=requestAnimationFrame(WT)}function xse(e){Ai=e,Ub=new xre(k("accueilFond")),Tr=sx(k("accueilCanvas"),()=>{Me!=="parti"&&(UT(bn()),zT(bn()),jT(bn()),VM(),qT(bn()))}),k("home").addEventListener("click",$p),k("home").addEventListener("pointerdown",yse),nr(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:($p(),!0),{section:"home"})}const vse=new Set(["parfait"]),Mse=8e3;let tu=null,O0=0,no=null;function HT(){return tu?D(tu.section):null}function YT(){return!!HT()?.querySelector(".g-over.show")}function wse(){no?.classList.remove("on")}function Ase(){if(O0=0,!tu||YT())return;const e=HT()?.querySelector(".g-cadre");e&&(no||(no=document.createElement("button"),no.type="button",no.className="link g-passe",no.textContent="Je passe",no.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),Cse()})),no.parentElement!==e&&e.appendChild(no),no.offsetWidth,no.classList.add("on"))}function Cse(){const e=tu;!e||YT()||e.passer()}function kse(e){WM(),!vse.has(e.key)&&(tu=e,O0=setTimeout(Ase,Mse))}function WM(){O0&&clearTimeout(O0),O0=0,wse(),no?.remove(),tu=null}const Ip=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Lse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=dt.vie[0]+(dt.vie[1]-dt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=dt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(dt.monte[0]+(dt.monte[1]-dt.monte[0])*a),M=dt.frein,v=dt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*dt.flotte*Ip(f*2),L=t/u;return{x:e.x+y*A/M+w,y:e.y+v*f+(b-v)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:L<.75?1:1-(L-.75)/.25}}const Ese=dt.effrite+dt.vie[1],Sse={cote:150,haut:140,bas:260};let Hh=null;function Vb(){Hh?.boucle.stop(),Hh?.cv.remove(),Hh=null}function Pse(){return t1.map(e=>Nx(e,1))}function Tse(e,t){return dt.effrite*Ip(e+(t-.5)*.25)}function Dse(e,t){const n=Ip(e/(t*dt.vert));return{vire:n*n*(3-2*n),installe:Ip(e/dt.installe)}}const Bse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Rse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Fse(e){if(Vb(),Rse())return!1;const t=PL(e,Sse);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=wS(s,r,t.ch,m,{forme:"papier",petite:dt.petit*o,grande:dt.grand*o,long:dt.long},Math.random),y=CS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=AS(g),v=Pse(),A=g.map((S,T)=>{const F=S.cx/o,B=S.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=v[Math.floor(Math.random()*v.length)]??"#16160F";return{p:{x:F,y:B,ox:h,oy:p,h:$},m:S,place:M.places[T]??{x:0,y:0},depart:Tse(Math.hypot(F-h,(B-p)*2)/b,Math.random()),teinte:I,papier:S.pixels.length>=o*o,parti:!1}}),w=Sy(s,r,g,M),L=Sy(s,r,g,M,S=>Bse(A[S]?.teinte??"#16160F"));if(!w||!L)return!1;let E=0;const C=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const T=Lse(S.p,E-S.depart);if(!T)continue;const F=dt.vie[0]+(dt.vie[1]-dt.vie[0])*S.p.h[2],{vire:B,installe:$}=Dse(E-S.depart,F),I=S.m,R=I.x1-I.x0+1,U=I.y1-I.y0+1,O=R/o,J=U/o,W=I.x0/o-S.p.x,Z=I.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*$),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,S.place.x,S.place.y,R,U,W,Z,O,J)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(L,S.place.x,S.place.y,R,U,W,Z,O,J),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const te=I.long?2:3,le=I.long?4.5:3,G=O+(te-O)*B,N=J+(le-J)*B;n.fillRect(-G/2,-N/2,G,N)}else n.globalAlpha=T.alpha*B,n.drawImage(L,S.place.x,S.place.y,R,U,W,Z,O,J)}n.globalAlpha=1},P=Ui({step(){E+=1e3/Zn;for(const S of A)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<Ese?!0:(Vb(),!1)},draw:C});return TL(t,"zconfettis"),C(),Hh={boucle:P,cv:t.cv},P.start(),!0}const $se=420,F6=280,Ise=50,Wm=380,HM=160,kc=560,XT=180,KT=HM+20+Wm,ng=KT+XT,Js=HM+20+Wm,Jb=$se,qse=380,og=170,Qu=1900,ZT="rgba(22,22,15,0.08)",eD="var(--slow)",tD="var(--bouclier)",ac=new Map,Wb=new Map;let vo=null,nD=null;function _se(e,t){for(const n of e)ac.set(n.key,n);nD=t}function Hb(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function YM(){D("defiBanner")?.classList.remove("on")}let Ks=null,nu=!1,U0=null,Ws=null,XM="0%",qp="0%",Yb=0;function Ose(){nu&&Hm();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),U0=e.parentElement,!U0))return;Ws=document.createElement("div"),Ws.dataset.zspacer="1",Ws.style.height=`${o.bottom-n.top}px`,Ws.style.width="100%",Ws.style.pointerEvents="none",U0.insertBefore(Ws,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=ZT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Yb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";XM=a(s),qp=a(i),s&&(s.style.height="100%",s.style.background=eD),i&&(i.style.height="100%",i.style.background=tD,i.style.marginLeft="auto"),document.body.append(e,t),Ks=e,nu=!0,Nt.holdGauges(!0)}function Hm(){if(nu){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",XM],["tawWipeFill",qp]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??U0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Ws?.remove()}D("zTimebar")?.remove(),Nt.holdGauges(!1),Ks=null,nu=!1,U0=null,Ws=null}let mt=null,zn=null,d0=null,bl=null;function Use(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Ym(),mt=document.createElement("div"),mt.id="zHud",mt.style.left=`${o.left}px`,mt.style.top=`${o.top}px`,mt.style.width=`${o.width}px`,mt.style.height=`${o.height}px`,zn=t.cloneNode(!0),zn.removeAttribute("id"),zn.removeAttribute("aria-live"),zn.style.left=`${r.left+r.width/2-o.left}px`,d0=n.cloneNode(!0),d0.removeAttribute("id"),d0.style.left=`${s.left+s.width/2-o.left}px`,mt.append(zn,d0),document.body.appendChild(mt),document.body.classList.add("zhud"),bl=e,e.style.visibility="hidden")}let KM=!1,N0=null;function Nse(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Of(){if(!KM||!mt||!zn)return;const e=parseFloat(mt.style.left)||0,t=parseFloat(mt.style.top)||0,n=e+(parseFloat(mt.style.width)||0)/2,o=zn.getBoundingClientRect().width,r=at.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Nse():0,a=s+i+o;zn.style.left=`${n+a/2-o/2-e}px`,r&&at.placer(n-a/2+s/2,t)}function Qse(){if(ZM(),!(!mt||!zn)){if(KM=!0,typeof ResizeObserver=="function"){N0=new ResizeObserver(()=>Of()),N0.observe(zn);const e=at.bloc();e&&N0.observe(e)}Of()}}function ZM(){N0?.disconnect(),N0=null,KM=!1}function jse(){const e=bl,t=mt;Zse(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${og}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${og}ms ease`,t.style.opacity="0"),bl=null,window.setTimeout(()=>{Ym(),e&&(e.style.transition="",e.style.opacity="")},og)}function Ym(){ZM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),bl&&(bl.style.visibility=""),bl=null,mt=null,zn=null,d0=null}function e3(){return vo?ac.get(vo)??null:null}function t3(){const e=e3();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Xb(e){if(!Ks||!vo||t3())return;const t=e3();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Ks.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Ks.offsetWidth):Ks.style.transition="none",Ks.style.top=`${r.top}px`)}function Kb(e){if(!mt||!vo||t3())return;const t=e3();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(mt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",mt.offsetWidth):mt.style.transition="none",mt.style.top=`${o.top}px`,Of())}function $6(){Xb(!1),Kb(!1)}function I6(e){return e.filter(t=>t==="plein").length}function q6(e,t){ie(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Gse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function zse(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Vse={diamonds(e){if(!zn)return;const t=zn;if(t.classList.contains("dia")){const n=I6(Gse(t));q6(t,e),I6(e)>n&&zse(t),Of();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),q6(t,e),t.style.opacity="1",Of()},170)},entame(e){at.entamer(e)},time(e){const t=Ks?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&at.acquire(),uie()}};function Jse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Wse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Hse(){const e=Nt.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Nt.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${kc}ms ${s}`,`top ${kc}ms ${s}`,`font-size ${kc}ms ${s}`,`letter-spacing ${kc}ms ${s}`,`text-indent ${kc}ms ${s}`,`font-weight ${kc}ms ${s}`].join(", "),r.style.left=`${Wse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Yse(){const e=D("tawLives");e&&Kn(".heart",e).forEach((t,n)=>{const o=90+n*Ise;t.style.transition=[`transform ${F6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${F6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Xse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=HM+20+Wm;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Kse(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Yb>0?Yb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Js}ms ease`,f.style.backgroundColor=ZT;n.style.transition=`background-color ${Js}ms ease, width ${Js}ms ${r}`,n.style.backgroundColor=eD,n.style.width=XM,o.style.transition=[`background-color ${Js*.6}ms ease`,`width ${Js}ms ${r}`,`margin-left ${Js}ms ${r}`].join(", "),o.style.backgroundColor=tD,o.style.width=qp,o.style.marginLeft=`calc(100% - ${qp})`}function Zse(){const e=D("tawLives");if(e)for(const t of Kn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function eie(){const e=D("tawLives");if(e)for(const t of Kn(".heart",e))t.style.transition=[`transform ${Jb}ms cubic-bezier(.42,0,.2,1)`,`opacity ${Jb*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function tie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${Wm}ms ease`,t.offsetWidth,t.style.opacity="0")}}function nie(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Js}ms ease`,t.style.opacity="1")}}function ou(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Kn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(nu&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Kn(".zmorph-title"))o.remove()}let Zb=null;function oD(e="taw"){Uf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Zb=o}function Uf(){Zb?.remove(),Zb=null}let ex=null;function oie(e,t,n){if(n3(),!e||!t||!(t.width>0))return;const o=rie(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),ex=o,n?Fse(o):LS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${qse}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function rie(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Kn("[id]",t))n.removeAttribute("id");for(const n of Kn("button",t))n.remove();return t.className="zover",$I(t),t}function n3(){ex?.remove(),ex=null}function sie(){Hm(),Ym(),Uf(),n3(),ou(),document.body.classList.remove("zdefi")}let Zc=null;const iie="(orientation: landscape) and (max-height: 500px)";function aie(e){const t=ac.get(e);if(!t)return;if(o3(),mt){Qse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;Zc=document.createElement("div"),Zc.className="zscore-slot",n.insertAdjacentElement("afterend",Zc);const o=Zc,r=at.origine();window.matchMedia(iie).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>at.toEl(o))}function o3(){ZM(),Zc?.remove(),Zc=null}function cie(e){if(Wb.has(e.key))return;const t=D(e.againButtonId);Wb.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function rD(e){const t=ac.get(e),n=Wb.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function lie(e,t=1){const n=ac.get(e),o=nD;if(!n||!o)return;vo=n.key,cie(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),s3()},r.style.display="none"),_i("defi"),K.begin(n.key,t),bt.ramasser(n.key,t),K.setPresenter(Vse),document.body.classList.add("zdefi"),YM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),kse(n);const u=D(n.section);u&&!Hb()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),aie(n.key),requestAnimationFrame(()=>{Xb(!0),Kb(!0)}),setTimeout(()=>{Xb(!1),Kb(!1)},430)};if(Hb()){i();return}Nf(!0),setTimeout(()=>Nf(!1),ng+480),Ose(),oD(),jV(),Jse();const a=Hse();Yse(),n.key==="parfait"?tie():Xse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{Use(),s&&(s.style.transition=`opacity ${XT}ms ease`,s.style.opacity="0")},KT),setTimeout(Uf,ng+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(ou,320)):setTimeout(ou,120)},ng)}let Q0=0;function r3(){Q0&&window.clearTimeout(Q0),Q0=0}function uie(){r3(),Q0=window.setTimeout(()=>{Q0=0,s3()},BI)}function Nf(e){document.body.classList.toggle("zbascule",e)}let _p=!1,tx=[];function fie(){for(const e of tx)clearTimeout(e);tx=[],_p=!1}function s3(){if(r3(),!vo||_p)return;const e=vo,t=ac.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;WM(),t?.stop(),rD(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(bt.clore(i&&r===0),K.setPresenter(null),YM(),Hb()||!nu){Uf(),_6(e,i,0,r,s),Hm(),Ym(),ou();return}_p=!0,Nf(!0),oD(t?.section),oie(n,o,i),_6(e,i,Qu,r,s),ou(),jse(),tx=[window.setTimeout(()=>{e==="parfait"?nie():Kse()},Qu-Js),window.setTimeout(eie,Qu-Jb),window.setTimeout(()=>die(),Qu),window.setTimeout(Uf,Qu+380)]}function _6(e,t,n,o=0,r=t){const s=ac.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(k("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-TS):0;a>0?window.setTimeout(()=>at.evaporate(),a):at.evaporate()}o3(),vo=null,Nt.resumeFromInjection(t,n,o,r)}function die(){_p=!1,Nf(!1),Hm(),n3(),ou()}function hie(){fie(),hV(),Vb(),Nt.arreterSpectateur(),r3(),Nf(!1),WM(),sie(),at.kill(),o3(),vo&&(rD(vo),vo=null),K.end(),bt.clore(!1),K.setPresenter(null),YM()}let O6=!1;function pie(){O6||(O6=!0,aN(),window.addEventListener("resize",$6),window.addEventListener("scroll",$6,{passive:!0}),nr(e=>e.key!=="Enter"||!vo||!t3()?!1:(e.preventDefault(),e.stopPropagation(),s3(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Xm=[kK,OK,AZ,IZ,Aee,poe,Qne],i3=["home","taw",...Xm.map(e=>e.section)],sD={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function mie(){for(const e of i3){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Km(){gie();for(const e of Xm)e.stop();K.injecting?Nt.suspend():(Nt.stop(),at.kill())}function iD(e){mie(),e==="home"?k("home").style.display="":k(e).classList.add("show"),document.title=sD[e]??"Déclic"}function Yh(){hie(),Km(),iD("home"),bse()}let j0=0;function gie(){j0&&window.clearTimeout(j0),j0=0,Ho("main").classList.remove("cede")}function yie(){if(j0)return;const e=Ho("main");if(K.injecting||document.body.classList.contains("zbascule"))return Yh();e.classList.remove("monte"),e.classList.add("cede");const t=rx(e);if(!(t>1))return Yh();j0=window.setTimeout(()=>{Yh(),e.classList.add("monte")},t)}function bie(e){Km();for(const t of i3)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Nt.preparer({garderTenue:e})}function xie(e){Km();for(const t of i3)t!=="home"&&D(t)?.classList.remove("show");k("taw").classList.add("show"),Nt.apercu(e)}function vie(){Nt.stop(),k("taw").classList.remove("show")}function Mie(){k("home").style.display="none",document.title=sD.taw??"Déclic"}function wie(e){const t=Xm.find(n=>n.key===e);t&&(Km(),iD(t.section),t.begin())}function Aie(){xse({ouvrirVol:bie,ouvrirApercu:xie,fermerApercu:vie,fermerAccueil:Mie}),_se(Xm,wie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",yie);const e=Ho("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let Gr=null,rg=null;function Cie(e){if(!wG()||KO())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();j.origine.x=n.left+t.clientLeft-o.left,j.origine.y=n.top+t.clientTop-o.top}function kie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function Lie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const aD=30,Eie=3;let U6=aD,N6="",Q6=null;function Sie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=Eie)}function Pie(e){if(++U6<aD)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...AG(),n,t.width,t.height];if(!Sie(Q6,o)||tF())return;U6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=Lie(t.height,n,i);r=kie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(Q6=o,r!==N6&&(N6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function sg(){if(Gr){Cie(Gr.ctx.canvas);const e=X6(),t=e?performance.now():0;PG(Gr.ctx,Gr.width,Gr.height),e?.("lavis",performance.now()-t),ZO(),Pie(Gr.ctx)}zI()}function Tie(){if(rg)return;const e=k("lavisFond");Gr=sx(e,(t,n)=>{j.largeur=t,j.hauteur=n,sg()}),j.largeur=Gr.width,j.hauteur=Gr.height,xy(),document.addEventListener("visibilitychange",()=>{document.hidden||xy()}),rg=Ui({step:uG,draw:sg}),rg.start(),sg()}const Die=8,Bie=90;function Rie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=Die&&n<=Bie?n:0}function Fie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function j6(e=Fie()){document.documentElement.classList.toggle("ampute",Rie(e)>0)}let G6=!1;function $ie(){G6||(G6=!0,j6(),window.addEventListener("resize",()=>j6()))}function Iie(){dD(),Nt.install(),wK(),IK(),vZ(),RZ(),vee(),Nne(),foe(),KC({onLaunch:lie}),Nt.features.relics=!0,pie(),voe(),Tie(),$ie(),Aie(),pre($p),Yh(),document.documentElement.classList.add("pret"),a7().catch(()=>{})}Iie();nx(()=>import("./essai-CDeO4me8.js"),[],import.meta.url).then(e=>e.installEssai());export{s5 as A,c5 as B,Ue as C,jG as D,c$ as E,GG as F,vl as G,R1 as H,qie as I,xx as J,gc as K,Pi as L,tc as M,Qy as N,vx as O,pP as P,_ie as Q,Hie as R,Zn as S,Vie as T,jie as U,lo as V,Nie as a,Qie as b,s$ as c,p1 as d,K as e,Jie as f,Kie as g,Wie as h,zie as i,ie as j,nj as k,Gie as l,Oie as m,a$ as n,wC as o,Uie as p,Xm as q,Yie as r,Xie as s,Oa as t,$p as u,D as v,l as w,zQ as x,Zie as y,s3 as z};
