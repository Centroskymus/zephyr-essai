(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const YT="modulepreload",XT=function(e,t){return new URL(e,t).href},XM={},Jb=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){let i=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=i(n.map(f=>{if(f=XT(f,o),f in XM)return;XM[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let g=a.length-1;g>=0;g--){const y=a[g];if(y.href===f&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":YT,d||(m.as="script"),m.crossOrigin="",m.href=f,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(i){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=i,window.dispatchEvent(a),!a.defaultPrevented)throw i}return r.then(i=>{for(const a of i||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Du=[];function KT(e){const t=document.getElementById(e);return t?e==="home"?t.style.display!=="none":t.classList.contains("show"):!1}function ZT(e){return e instanceof HTMLElement?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e.isContentEditable:!1}function er(e,{section:t,priority:n=0,allowWhileTyping:o=!1}){const s={section:t,handler:i=>!o&&ZT(i.target)?!1:e(i),priority:n};return Du.push(s),Du.sort((i,a)=>a.priority-i.priority),()=>{const i=Du.indexOf(s);i>=0&&Du.splice(i,1)}}let KM=!1;function eD(){KM||(KM=!0,document.addEventListener("keydown",e=>{for(const t of Du)if(!(t.section!==null&&!KT(t.section))&&t.handler(e)===!0)return},!0))}function No(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Pp(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}let ul=null,Nh=null;const B0=new Map;function Wb(e){ul=e,B0.clear(),Nh=e===null?null:No(Pp(`${e}:depart`))}function ZM(){return ul!==null}function Bi(e){if(ul===null)return;const t=B0.get(e)??0;B0.set(e,t+1),Nh=No(Pp(`${ul}:${e}:${t}`))}function Qh(e){if(ul===null)return Math.random;const t=B0.get(e)??0;return B0.set(e,t+1),No(Pp(`${ul}:${e}:${t}`))}function Fe(){return Nh?Nh():Math.random()}const R6="zephyr:",F6=new Map;function Wl(e){try{return localStorage.getItem(R6+e)}catch{return F6.get(e)??null}}function Hl(e,t){try{localStorage.setItem(R6+e,t)}catch{F6.set(e,t)}}function t0(e){const t=Wl(`best:${e}`);if(t===null)return 0;const n=Number.parseInt(t,10);return Number.isFinite(n)&&n>=0?n:0}function jm(e,t){const n=Math.max(0,Math.floor(t));return n<=t0(e)?!1:(Hl(`best:${e}`,String(n)),!0)}function $6(e){const t=Wl(e);if(t===null)return{};try{const n=JSON.parse(t);return n!==null&&typeof n=="object"?n:{}}catch{return{}}}function tD(){return $6("reussis")}function nD(e){Hl("reussis",JSON.stringify(e))}function oD(){return Wl("reussis")!==null}function rD(){return $6("bandes")}function sD(e){const t=Wl(`vus:${e}`);if(t===null)return[];try{const n=JSON.parse(t);return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function iD(e,t){Hl(`vus:${e}`,JSON.stringify(t))}function aD(){const e=Wl("carnet");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function cD(e){Hl("carnet",JSON.stringify(e))}function lD(){const e=Wl("jour");if(e===null)return{};try{const t=JSON.parse(e);return t!==null&&typeof t=="object"?t:{}}catch{return{}}}function e3(e){Hl("jour",JSON.stringify(e))}function uD(e){Hl("modeTube",e)}const fl=["pixele","memoire","carte","code","compte","parfait","pansophie"];function Bf(e){return Math.min(5,Math.max(1,Math.floor(e)||1))}const fD=.2,Ft=3;function I6(e,t){const n=Math.max(0,Ft-Math.max(0,Math.floor(t)));return Math.round(e*n/Ft)}const Ri=Ft;function za(e,t=Ri){const n=[];for(let o=0;o<t;o++){const r=e[o];n.push(r===void 0?"vide":r?"plein":"rate")}return n}function Va(e){return e.map(t=>t==="plein"?"◆":t==="rate"?"✕":"◇").join(" ")}function es(e){return e.length>=Ri}function Yl(e){return es(e)&&e.every(t=>t)}const fe={active:!1,injecting:!1,level:1,outcome:null,game:null,chronoBas:!1,erreurs:0,ecoule:!1};let cu=null;const X2=new Set;function Gm(e,t=null){if(fe.active)for(const n of X2)n({signal:e,cible:t})}const Lc=new Map;function t3(e,t){for(const[n,o]of Object.entries(e))typeof o!="number"||!fl.includes(n)||o-t<1||Lc.set(n,Bf(o-t))}oD()?t3(tD(),0):t3(rD(),1);function n3(){nD(Object.fromEntries(Lc))}let zm=!1;const K={get active(){return fe.active},get injecting(){return fe.injecting},get level(){return fe.level},meilleur(e){return Lc.get(e)??0},jour(e){zm=e},get duJour(){return zm},get game(){return fe.game},get erreurs(){return fe.erreurs},get ecoule(){return fe.ecoule},get miseGardee(){return fe.outcome!==null&&!fe.ecoule&&fe.erreurs<Ft},get outcome(){return fe.outcome},begin(e,t=1){fe.active=!0,fe.game=e,fe.outcome=null,fe.level=t,fe.chronoBas=!1,fe.erreurs=0,fe.ecoule=!1},setInjecting(e){fe.injecting=e},report(e){fe.outcome=e,fe.active&&cu?.verdict(e),Gm(e?"gagne":"perdu")},signaler(e,t=null,n=1){e==="manche-ratee"&&fe.active&&!fe.ecoule&&fe.outcome===null&&(fe.erreurs=Math.min(Ft,fe.erreurs+Math.max(1,Math.floor(n))),cu?.entame(fe.erreurs)),Gm(e,t)},ecouter(e){return X2.add(e),()=>X2.delete(e)},end(){const e=fe.outcome===!0;return e&&fe.erreurs===0&&fe.game&&!zm&&fe.level>(Lc.get(fe.game)??0)&&(Lc.set(fe.game,fe.level),n3()),fe.active=!1,fe.injecting=!1,fe.outcome=null,fe.game=null,fe.level=1,fe.erreurs=0,fe.ecoule=!1,e},oublierReussis(){Lc.clear(),n3()},setPresenter(e){cu=e},showDiamonds(e){fe.active&&cu?.diamonds(e)},showTime(e){if(!fe.active)return;cu?.time(e),e<=0&&(fe.ecoule=!0);const t=e<=fD;t!==fe.chronoBas&&(fe.chronoBas=t,Gm(t?"chrono-bas":"chrono-repris"))}},q6=["pixele","carte"],dD=5,K2=()=>({joues:0,gagnes:0,n:0,somme:0,meilleur:0}),Z2=()=>Array.from({length:dD},K2),Dr=new Map,Ec=new Map,Wi={pixele:[],carte:[]};let Vr=null,Js={n:0,nuls:0},Oi=null;function On(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function o3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:0}function hD(e){if(!Array.isArray(e))return K2();const t=On(e[0]);if(t===0)return K2();const n=On(e[2]),o=n>0?o3(e[3]):0;return{joues:t,gagnes:Math.min(t,On(e[1])),n,somme:o,meilleur:n>0?Math.min(o3(e[4]),o/n):0}}function pD(){const e=aD(),t=e.reliques;if(t!==null&&typeof t=="object")for(const[i,a]of Object.entries(t)){if(!fl.includes(i)||!Array.isArray(a))continue;const c=On(a[0]);c!==0&&Dr.set(i,{ramassees:c,gagnees:Math.min(c,On(a[1]))})}const n=e.niveaux;if(n!==null&&typeof n=="object")for(const[i,a]of Object.entries(n)){if(!fl.includes(i)||!Array.isArray(a))continue;const c=Z2().map((u,f)=>hD(a[f]));c.some(u=>u.joues>0)&&Ec.set(i,c)}const o=e.vol;Array.isArray(o)&&(Vr={duree:On(o[0]),score:On(o[1]),distance:On(o[2])});const r=e.vols;if(Array.isArray(r)){const i=On(r[0]);Js={n:i,nuls:Math.min(i,On(r[1]))}}const s=e.reconnus;if(s!==null&&typeof s=="object")for(const i of q6){const a=s[i];if(!Array.isArray(a))continue;const c=a.filter(u=>typeof u=="string");Wi[i]=[...new Set(c)].slice(-600)}}pD();function oc(){cD({reliques:Object.fromEntries([...Dr].map(([e,t])=>[e,[t.ramassees,t.gagnees]])),niveaux:Object.fromEntries([...Ec].map(([e,t])=>[e,t.map(n=>[n.joues,n.gagnes,n.n,n.somme,n.meilleur])])),...Vr?{vol:[Vr.duree,Vr.score,Vr.distance]}:{},...Js.n>0?{vols:[Js.n,Js.nuls]}:{},reconnus:Wi})}const bt={ramasser(e,t=1){const n=Dr.get(e)??{ramassees:0,gagnees:0};n.ramassees++,Dr.set(e,n);let o=null;if(!K.duJour){const r=Ec.get(e)??Z2();Ec.set(e,r),o=r[Bf(t)-1]??null,o&&o.joues++}Oi={jeu:e,cumul:o},oc()},clore(e){const t=Oi;if(Oi=null,!t||!e)return;const n=Dr.get(t.jeu);if(!n)return;n.gagnees=Math.min(n.ramassees,n.gagnees+1);const{cumul:o}=t;o&&(o.gagnes=Math.min(o.joues,o.gagnes+1)),oc()},mesurer(e,t){const n=Oi?.jeu===e?Oi.cumul:null;!n||!Number.isFinite(t)||t<0||(n.meilleur=n.n>0?Math.min(n.meilleur,t):t,n.n++,n.somme+=t,oc())},reconnaitre(e,t){Oi?.jeu!==e||Wi[e].includes(t)||(Wi[e]=[...Wi[e],t].slice(-600),oc())},compte(e){return Dr.get(e)??{ramassees:0,gagnees:0}},niveaux(e){return(Ec.get(e)??Z2()).map(t=>({joues:t.joues,gagnes:t.gagnes,moyenne:t.n>0?t.somme/t.n:null,meilleur:t.n>0?t.meilleur:null}))},rencontre(e){return(Dr.get(e)?.ramassees??0)>0},noterVol(e){Vr={duree:On(e.duree),score:On(e.score),distance:On(e.distance)},Js.n++,Vr.score===0&&Js.nuls++,oc()},get vols(){return{...Js}},get dernierVol(){return Vr},get ramassees(){let e=0;for(const t of Dr.values())e+=t.ramassees;return e},reconnus(e){return Wi[e]},oublier(){Dr.clear(),Ec.clear(),Vr=null,Js={n:0,nuls:0};for(const e of q6)Wi[e]=[];Oi=null,oc()}};function C(e){const t=document.getElementById(e);if(!t)throw new Error(`Element introuvable : #${e}`);return t}function D(e){return document.getElementById(e)}function Jo(e,t=document){const n=t.querySelector(e);if(!n)throw new Error(`Selecteur sans correspondance : ${e}`);return n}function Xn(e,t=document){return Array.from(t.querySelectorAll(e))}function ka(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}function Hb(e){const t=getComputedStyle(e).transitionDuration.split(",")[0]?.trim()??"",n=Number.parseFloat(t);return Number.isFinite(n)?t.endsWith("ms")?n:n*1e3:0}function ie(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function r3(e=new Date){const t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function mD(e){return Pp(`zephyr:${e}`)}function s3(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0}function Vm(e){const t=lD();return t.date!==e?{date:e,meilleur:0,essais:0}:{date:e,meilleur:s3(t.meilleur),essais:s3(t.essais)}}let Pr=null;const si={get actif(){return Pr!==null},armer(e=new Date){Pr=r3(e)},quitter(){Pr=null},commencer(){if(Pr===null)return null;const e=Vm(Pr);return e3({...e,essais:e.essais+1}),mD(Pr)},finir(e){if(Pr===null)return!1;const t=Vm(Pr),n=Math.max(0,Math.floor(e));return n<=t.meilleur?!1:(e3({...t,meilleur:n}),!0)},resultat(e=new Date){return Vm(Pr??r3(e))}},gD=.5;function yD(e,t,n,o){if(e.length===0)throw new Error("choisir : vivier vide");const r=new Map;n.forEach((a,c)=>r.set(a,c));let s=e.filter(a=>!r.has(t(a)));if(s.length===0){const a=Math.max(1,Math.floor(e.length*gD));s=e.slice().sort((c,u)=>(r.get(t(c))??0)-(r.get(t(u))??0)).slice(0,a)}const i=Math.min(s.length-1,Math.floor(o()*s.length));return s[i]}function bD(e,t){return[...e.filter(n=>n!==t),t].slice(-600)}function jh(e,t,n,o=Fe){const r=sD(e),s=yD(t,n,ZM()?i3(e):r,o);return ZM()&&i3(e).push(n(s)),iD(e,bD(r,n(s))),s}const eg=new Map;function i3(e){let t=eg.get(e);return t||eg.set(e,t=[]),t}function xD(){eg.clear()}const vD=520,MD=460;function Yb(e,t){const n=e.getContext("2d");if(!n)throw new Error(`Contexte 2D indisponible sur #${e.id}`);const o=n;let r=0,s=0;function i(){const f=e.clientWidth||vD,d=e.clientHeight||MD,h=window.devicePixelRatio||1,p=Math.round(f*h),m=Math.round(d*h),g=e.width!==p||e.height!==m;g&&(e.width=p,e.height=m),r=f,s=d,o.setTransform(h,0,0,h,0,0),g&&t?.(r,s)}i();const a=new ResizeObserver(()=>i());a.observe(e);const c=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),u=()=>i();return c.addEventListener("change",u),{ctx:o,get width(){return r},get height(){return s},measure:i,dispose(){a.disconnect(),c.removeEventListener("change",u)}}}let _6=null;function xie(e){_6=e}function O6(){return _6}const Kn=60,Sc=1e3/Kn,a3=5,wD=600,c3=.01,AD=1e-6;function CD(e){const t=[...e].sort((n,o)=>n-o);return t[t.length>>1]}function kD(e){const t=CD(e);let n=0,o=0;for(const u of e){const f=Math.max(1,Math.round(u/t));f>4||(n+=u,o+=f)}const r=o?n/o:t,s=Sc/r,i=Math.round(s);if(i>=1&&Math.abs(s-i)<c3*i)return Sc/i;const a=r/Sc,c=Math.round(a);return c>=2&&Math.abs(a-c)<c3*c?Sc*c:r}function Fi(e){let t=0,n=0,o=0;const r=[];let s=0,i=0;function a(f){t=requestAnimationFrame(a);const d=f-n;for(n=f,r.push(d),s+=d;r.length>2&&s-r[0]>=wD;)s-=r.shift();const h=kD(r),p=Math.round((f-i)/h),m=f-i-p*h;p>=1&&Math.abs(m)<h/4?(o+=p*h,i+=p*h+m/20):(o+=d,i=f);let g=Math.floor(o/Sc+AD);g>a3?(g=a3,o=0):o=Math.max(0,o-g*Sc);for(let y=0;y<g;y++)if(e.step()===!1){e.draw(),u();return}e.draw()}function c(){t||(n=performance.now(),i=n,o=0,r.length=0,s=0,t=requestAnimationFrame(a))}function u(){t&&(cancelAnimationFrame(t),t=0)}return{start:c,stop:u,get running(){return t!==0}}}function LD(e){let t=1,n=0;return{pas(){if(t>=1)return e();for(n+=t;n>=1;)if(n-=1,e()===!1)return!1},regler(o){t=Math.min(1,Math.max(.05,o)),n=0},get allure(){return t}}}const tg=new Set;let l3=!1;function u3(){for(const e of tg)e()}function Xb(e){return tg.add(e),ED(),()=>tg.delete(e)}function ED(){l3||(l3=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&u3()}),window.addEventListener("blur",u3))}const Pe=7,Lt=4,me=36,on=0,ii=3,U6=.7,R0={largeur:655,hauteur:323,min:.85,max:1.5},oa={mort:2,plein:7,courbe:.6,lissage:.35,prise:330},Kb={reaction:12,allure:.8},ng={garde:40},Xe={apres:4,declic:.72,garde:40,presage:24,recul:45,distMin:70,distMax:120,reculMin:40,declicFonce:.9,foncerMin:30,foncerMax:50,gardeFonce:110,libre:36,eclats:7,eclatVie:26},Gh={attente:300,descente:800,lecture:700},nt={ecart:39,rayon:2.6,largeur:56,repere:.5,fondu:.9,sensibilite:1,elan:220,raideur:320,amorti:.62,elastique:.35,molette:.8,badge:.7,cranEchelle:1.03,cranMs:400,vibre:6,bouton:76,boutonHaut:.5,boutonBord:22,lancer:180},N6=58,Zb=460,rn={force:2.5,fond:1.6,courbe:1.2,chase:.5,coeur:16,dessin:1.2,portee:410,vit:1.2,halo:3.6,pouss:1.2,rupture:198,frag:1.4},f3={pas:30,devant:40},d3=.35,SD=1.6,PD=6,nh=70,TD=55,DD=1.4,wd={ecartMin:40,ecartMax:70,premierMin:50,premierMax:70},Q6=6,dn={duree:900,repit:60,cadence:1,ecartHaut:70,intervalleMin:4,carrees:.7,gigognes:.4,muettes:.35,pres:90,loin:200,mecheMin:40},oe={blanc:0,arriveeMax:240,freinage:30,porte:30,sortie:{recadre:26,recadreFin:80,efface:54,effaceFin:72,revient:78,revientFin:96,crache:102,atterrit:116,mue:120,fin:168,portee:48,hauteur:16},effondre:24,hauteur:.86,largeur:.5,rapport:1.1,goulot:26,pente:.06,cases:[24,22,20],chrono:[20,22,24],prime:10,boule:5,mue:90,roulade:72,paniqueMonte:20,elan:.16,frottement:.035,vMax:4.2,rebond:.35,mouDebut:.15},Gt={bosses:.18,lobes:3,rapport:1.15,hauteur:.86,largeur:.62,desordre:.8,detente:2,portee:3.2,voronoi:1.25,passage:.45,ploieMin:2,suite:.75,porte:0,recolle:10},Ui={hauteur:.9,largeur:.62,coeur:1,premier:6,dedouble:1.8},Z={dur:360,r:30,swaySpeed:.17,push:7,debLife:90,endWin:150,vit:1.55,vitIn:40,vitOut:60,fisDur:6,ptsMur:10,ptsObjet:4,trophMur:3,trophObjet:1,trophMax:36,popR0:90,popParTroph:2.2,popRMax:170,popDetruit:.65,popRepit:45,chaleurR:120,ondeImplo:32,ondeExplo:46,pluie:7,penteMin:-.3,penteMax:.65},og=5,BD=1500,RD=2400,FD=1e3,$D=1300,ID=1.2,qD=.82,_D=1200,j6=1200,OD=60,UD=60,ND=8,QD=80,cn={trajet:42,etalement:36,elan:.6,depassement:.5,tache:2.4,diffusion:22,pigment:.5,bond:.5,bondPas:18},G6=26,zh=["#12649A","#008A8E","#44A766","#9468BF","#BB8D0C","#E583B7","#594AA1","#996B06","#0F6435","#962F11","#F4A354"],z6={devant:.55,teinte:.87},ze={ecart:110,effrite:380,petite:2.5,grande:7,encre:.35,eclat:[2.5,8],vie:[1e3,1600],montee:80,lancer:.28,balance:3.5,rythme:1.6,cerne:{gris:.55,faux:.5},reflet:.85},dt={effrite:320,petit:2,grand:5,long:.6,vert:.2,installe:180,force:110,frein:3.2,gravite:260,monte:[70,130],flotte:6,vie:[900,1500]},V6="500",jD=46,GD=.78,J6="0.022em",J="#16160F",et="#FBFBF9",zD="#0F6435",ex="#962F11",VD="#006467",xi="#9468BF",vi="#12649A",Xl="#008A8E",La="#44A766",Ea="#BB8D0C",Tp=1.9,Er={motes:5,motesOpacite:.85,motesTaille:2.1,portee:2.1,tremble:16,ampl:1.4,affoleVitesse:2.6,affoleEcart:1.25,arcs:3,fente:.32,ecart:.8,rotation:.2,eclats:4,onde:.5,ondeDepart:.6,ondeVie:22,ondePortee:2.2,rejet:2.5,rejetTrainee:.95,rejetVie:40,terniT:45,gris:.85,terniOpacite:.55},pr={...Er,ondeDepart:1,vrille:.25,eclats:6,rotation:.2},Kl="#AF484D",ai={large:.9,encre:.25,opacite:.6},Dp={lavis:{centre:.62,milieu:.82},cueilli:{centre:.92,milieu:1}},h3=14.4,JD=240,WD=2700,rg={jusqua:25,ecart:.15,voisins:2},HD=25,nn={part:1/6,taille:1.3,cadence:66,ampleur:.16,cerne:7,rayon:34,anneau:42,trait:1.5,encre:.75,second:.35},ir={detache:36,elan:12,gonfle:.25,relais:10,recadre:80,recadreFin:150,cadreRef:323,arret:92,tenue:80,accroche:130,hisse:152,coups:4,coup:37,pose:26,creux:5,depasse:4,cede:7,queue:92,pesanteur:.93,masse:3,raideur:.14,freinCoeur:1.1,raideurQueue:2.2,freinQueue:.12,freinBalance:.992,formation:48,efface:10,tient:10,retrait:28,reprise:14,fane:30,descend:10,feuille:160,coute:.28,largeur:26,pointe:260/24,chute:140,vaEtVient:1.8,balance:16,incline:.55,penche:.35,dessous:88,sous:30,flanche:68,tombeDernier:88,feuilleDernier:100,finPartie:188,repli:{remonte:112,mue:202,fin:250}},Vh={elan:8,gonfle:.25,hauteur:120,duree:78,poids:.6,balance:7,vaEtVient:1.5,incline:14,derive:.25,taille:1.3,encre:1,fondu:.35},zn={rayon:26,anneau:33,trait:1.5,encre:.35,rentre:6,yeuxApres:2,yeux:42},Ws={premier:.9,plafond:1,encre:.8,montee:12,retour:6,tenue:150,effacement:90},Se={portee:1.8,haut:.35,aller:6,tenue:30,taille:4,encre:.5,gonfle:.8,elan:1.6,monte:.5,vie:36,retard:4,emporte:.6},Jm={bouffees:3,ecart:6},We={portee:.8,loin:66,pres:8.4,maxi:3,duree:39,corps:11,grossit:.3,elan:36,eventail:120,penche:12,rebond:.25,papier:.95,yeux:.55,pressent:.5},$t={portee:180/655,videLoin:7200,videPres:600,plafond:.5,maxi:3,cadLoin:30,cadPres:4.8,chute:66,tours:.6,arrache:10,corps:11,grossit:.35,rougit:12},tx=22,Qn={portee:120/11.235,plein:36,monte:1.6,longueur:16,partie:3,pince:.6,courbe:.45,onde:.3,tension:12,retour:27,rebond:.35,yeux:.45,marge:4},Ye="#9A9A90",nx=360,n0={ralenti:.3,relique:.25,entree:.15,sortie:.075,seuil:.002},YD=1800,XD=2700,_t={dur:nx,rStart:7,rEnd:700,fillFrac:.275,seedRate:7,contre:.5,meandre:16,meandre2:6,meandre2T:1200,rive:50,veines:[.24,.56,.83],veineL:.065,lent:.7,vif:1.2,lumBord:.62,lumVeine:1.15,scint:.18,scintT:[150,300],ecluseAmont:220,ecluseAval:110,capte:.6,marge:5,voileAmont:24,voileAval:16,caillouPad:14,caillouAmont:3.5,caillouAval:2.8,caillouAcc:.7,caillouPousse:1.4,caillouPousseR:42,viteMax:1.7,fuiteMax:1,glisse:2,moteMax:320,seedSpeed:1.1,fadeIn:.06,fadeOut:.035,pushR:52,pushForce:1.4,spring:.008,damp:.9},He={ref:600,max:220,traineeDebit:2,traineePas:9,bris:14,fumee:.55,fumeeCote:.45,dedans:.4,grainAlpha:.85,coudeR:16.5,coudeCote:300,coudeTrait:1.6,coudeGomme:2.2,coudeTombe:1/8,coinBas:10,basLong:60,fonduDepuis:.5},ke={points:48,sous:8,iterations:12,raideur:.55,lisse:.2,g:1240,amorti:.993,amortiChute:.9995,bombe:660,pend:450,fouet:310,tord:220,tordY:120,decolle:.4,cedeBleue:.7125,cedeRouge:.7625,necrose:33,jonction:4,boutMin:15,boutMax:30,defaitMin:18,defaitMax:51,boutVieMin:27,boutVieMax:42,poussiereColle:6,poussiereTientMin:14,poussiereTientMax:28,grains:500},st={course:90,duree:90,montee:10,emission:36,debit:4,tombe:1/8,vieMin:40,vieMax:75,elanMin:.6,elanMax:1.6,frein:.965,errance:.04,erranceMax:.35,rMin:.8,rMax:2.2,grainAlpha:.75},Jn={coin:34,coinTel:30,tige:28,debut:24,arrivee:439,vitrail:{debut:25,duree:202,pose:[0,40],serre:[44,52],ferme:[48,56],monte:[62,124],arret:[124,140],elan:[130,142],touche:[142,148],casse:150,lance:[150,156],enroule:[156,164],raccord:[180,202],escortes:20,rayonLache:30},retour:56,suitGeste:150},KD={epaisseur:4,portee:26,prise:.45,amorti:.82,biais:.15,tour:.5,sortieMax:4,arcMin:.15},ZD={retrait:.88,nait:14,souffle:{periode:120,ampl:.04,entree:20},petale:{angle:0,pointe:0,effile:0,tremble:0,vite:[1.1,1.9],min:0},murmure:{vagues:[{amp:0,nombre:2.4,allure:.075,tour:.013,ph:0},{amp:0,nombre:3.3,allure:-.055,tour:-.009,ph:2}],serre:0,entree:30},chaos:{ecart:0,seuil:.35,entree:24},miette:{taille:[1.4,2.6],pese:.09,frein:.985,elan:.7,cadence:1/0,auSouffle:0},pese:.35,feuille:{pese:.14,frein:.955,freinX:.94},rond:{frottement:0,rotation:3,spin:.006,bascule:.012,amortiSpin:.94,amortiBascule:.92}},St={graine:63717,contraste:.25,brume:.3,flou:3.25,duree:300,heure0:.1,vols:1.5,passage:.8,freinDefi:.85,paliDefi:.25,paliDedale:.6,allureCalme:1.2,lissage:.04},mn={encre:1.25,portee:.55,debout:1,flou:2,brume:.65,brumeHaut:.3,respire:1,gouttes:90,encreGouttes:.55,chute:.8,glisse:.8,resserre:4,retombee:.9},Ot={part:.6,passage:.22,haut:.4,horizon:.14,monts:1.3,suit:1,teinte:.13,lueur:.5,lueurPortee:120,lunaison:8},Pt={graine:4111,force:.6,eclairs:10,traits:.8,eclats:4,lointains:29,grondement:1,charge:.7,pluie:.75,ecart:50,fonceHaut:.45,fonceBas:.18,nuee:.5,encreCiel:5.6,encreMin:4.6,defi:.7},fn={oiseaux:11,plan:1,encre:1.6,retard:30,traversee:250,etale:26,depuis:.24,cime:.24,battement:2,serre:.3},Hr={force:.25,bords:.15,encre:.1,monte:7,tient:6,retombe:54},de={gouttes:280,trait:{court:3.5,long:9},encre:.45,penche:.68,sautes:.45,lenteur:3,emport:.2,bleu:{point:1.4,remonte:.3,encre:.3},rouge:{couchee:4,encre:.1},pigment:.85,fondu:1,tour:.95,profondeur:1,plans:4,ecartPente:.35,ecartVitesse:.6,coups:{force:.3,tous:8,largeur:220,vitesse:4},flotte:{ampleur:.4,rythme:3},rideaux:{part:.3,largeur:300}},ne={montee:9,effondrement:1.5,entree:1,ecranRef:375,rMontee:32,accel:5,douceur:.3,seuil:{r:.35,duree:.4,ralenti:1,marge:.05,eteint:1.2},x:.62,y:.33},ft={sombre:.85,noircit:1,ondule:3,bandes:64,onduleFine:1,allonge:.14,echos:4,traineReduite:.5,traineGarde:.65,tours:0,tourDuree:2.6},W6={a:360,garde:40},Mt={duree:11,calme:3,entre:1,onde:{fin:3,creux:16,garde:.6,longueur:60,queue:2,couture:1.2},point:{coeur:6,contour:1.1,encre:.8,parait:.15,naissance:.3,grandit:.5,serre:.35,serreEn:.08,tenue:.33,coeurAcoup:1.6,monte:.05,retombe:.1}},p3={debut:1.85,echelon:.8,fondu:.3},xe={ciel:{debut:.15,duree:.9,ondulation:5,perle:6,traine:50},page:{lavage:.45,bavure:2,retardVrai:.15,masque:24},monts:{debut:.85,ecart:.35,traversee:.35,descente:.7,sechage:.65,ondulation:4,perle:.4,perleLarg:9,traine:28,mouille:.1,granulation:.3,douceur:3},zephyr:{naissanceDebut:.1,naissanceDuree:.3,naissanceRayon:7,voyage:1,arc:.25,deroule:.55,souffle:2,plane:.05,peur:.35},reserve:{lisere:1.6,filLarg:.6,filAlpha:.22,extinction:2.4},bandeau:p3,cadre:{debut:p3.debut,fondu:.6},rampe:1,pluie:1,stick:.3},dl={fil:0,filLargeur:1.2,anneau:1,lumiere:[255,255,255],pluie:[2,14]},ts={etire:2.2,mince:.55,echos:[[.08,.14],[.04,.28]],echoDes:.15},eB={irregulier:.45,lent:1.6},Ue={de:.6,fin:27,accelere:{fin:8.8,doublement:1.5},elan:{part:.1,duree:.3},pas:2,bloc:3,morceaux:.1,envolFin:.35,bouge:.6,proche:.9,envol:.3,densite:1,lisere:{force:.55,largeur:1,part:.35,min:.5},zephyr:1.5,echos:!1},o0={bouchee:.35,pouls:.012,poulsMax:1.2},ko={duree:1.1,obstacle:.5,loin:6,ecart:1.4,tourne:1.5,fonte:.8,grain:.7,opacite:.55,petit:.5,grandit:4.5},qe={bandeau:{de:.22,a:1,densite:.55},bordCoeur:.57,eclats:{n:320,de:.03,a:1,densite:2.2,marge:30,bout:6,taille:1,tailleEnPlus:1.5,mur:22},elan:1,fils:{bleue:.42,rouge:.56},fil:{points:26,mince:.9,minceEn:2,vide:2,effrite:{de:.2,duree:2.5,grain:2.5}},retraitEmbout:1,relais:2,palit:1,cadre:{pas:6,envol:.7,densite:1,avance:.25},efface:.9},Ie={bordNoir:.5,obstacles:{pres:20,bord:12,margeSphere:4,avale:.2},bandeau:{de:.02,fenetre:.06,hasard:.02},pas:7,bougeX:.72,bougeY:.5,anneauxMin:1,partsMin:{rond:5,carre:4,forme:4},pointsRond:20,pointsCoin:4,fleches:.25,zephyr:{peurDe:.5,peurMontee:.6,peurEn:1/3,rouleDe:.12,rouleEn:.12,spirale:.22,lisereDe:.5,lisereEn:.4,regardTube:.5,peurTube:.35,peurRetombe:.5,marge:13.5,borneDouce:14,borneEn:.3,fond:.35,retrecit:.35,tours:3,plat:.55,prise:.3}},Mr={duree:4.5,elan:2,elanEn:2.5,pesanteur:10.5,frottement:.82,amorti:.4,choc:.53,pas:1/120,guide:.9,reforme:.75},oh={braise:.25,fil:3,grainMin:1.5,grainMax:6},ot={actif:!1,pas:2.5,boite:{x0:-15,x1:15,y0:-12.5,y1:12.5},corps:{queue:-13,bec:11},hasard:.6,reforme:Mr.reforme*Mr.duree,lisere:.7,lisereA:.75,loin:140,plusLoin:160,oeil:5,oeilDe:.02,oeilEn:.96,detacheApres:.08,detacheEn:.12,chevauche:.45,rentre:.8},_={vitesse:4.8,rotation:.77,reponse:.12,roulis:.1,roulisMax:.5,cases:14,longueur:.45,boule:.17,profondeur:1.8,horizon:.4,bas:.84,proche:.25,loin:17,voile:.06,lisere:.22,paroi:{voile:1.5,joint:9,jointForce:.45,lignes:{n:6,force:.34,largeur:1.1,fine:.3,epaisse:1.6,fuite:.9,filet:{ecart:.045,force:.14,largeur:.55}}},verre:[222,230,242],clair:[205,214,224],sombre:[4,5,9],lumiere:[240,244,250],derive:2.4,densite:.6,ecart:2,bouge:.3,parts:{epars:.55,spirale:.15},epars:.55,immobile:2.2,prevenance:.5,entree:6,sansTrou:12.75,marge:.5,tolerance:.15,peur:5,chute:60,grace:72,eclair:21,graceImmortel:18,givre:10,brume:.6,filets:14,pointe:[215,228,240],pointeTrait:[230,240,250],cristal:[240,248,255],brumeTeinte:[232,238,244]},Kt={points:240,couture:{large:.04,force:1,forme:.68},flou:.4,volume:.8,bord:.6,reflet:.45,verre:.45,ecrase:.04,cahots:.025,tremble:.05},tB=42,go={evenements:3,pentes:.4,douceur:11,droit:tB,courbe:.5,glisse:.5,leve:.35,finSansTrou:4,retenir:{evenements:7,droit:14}},io={fond:20,bosse:5,bosseLong:4,plongeLong:4,bosses:.6,gravite:6,allureFond:1,plancher:1,plafond:1.5},ps={de:.2,vient:.3,tenue:2.7,disperse:1.6,ecart:.4,pas:.12,fuite:.6,eclat:{r:.95,halo:1.6,force:.2},etoile:{r:.7,force:.7}},ns={cote:.8,hauteur:.42,corps:.072,pas:.09,interligne:1.75,fuite:.25,allume:.5,entre:.45,ecart:.9,etoile:{r:.12,halo:.5,bat:1.4,force:.6,rayons:.35,long:.7},teinte:.35,cible:10,arret:.35,repart:.6,couleurs:{esquiver:"140,215,195",retenir:"240,205,125",deux:"200,175,245",meme:"240,205,125",non:"240,150,150"}},H6={fondu:.4,etiquette:{vient:.25,part:.6}},Mi={frein:2.2,tenue:.5,depart:{recul:{rayons:7,duree:1.5},efface:{de:.25,en:1.1}}},le={prime:240,parait:.95,ecrit:1.1,decale:.1,vient:.55,couche:.9,coucheEn:.6,carte:{dessus:6,pied:32,ratio:1.45,marge:120,espace:22,hMin:80,pile:{dy:8,s:.035,pale:.2,max:3},sortie:30,case:{cote:18,marge:12},numero:{corps:26,marge:10,force:.9},remplit:.82,seuil:.18,vite:1.5,bascule:.32,resiste:.3,rayon:10,fond:.92,bord:.3,bordPris:.95,arrivee:.4},couleurs:{trait:"#C4D4F0",juste:"#5FC98C",faux:"#E8795A"},ombre:.22,fils:.45,filsPas:3,filsLarge:1,trainee:.18,tour:{cote:90,parHauteur:.8},regard:40,zoomMin:1,zoomMax:5,haut:52,question:{verdictDe:.5,verdictEn:.4},encre:1.6,droit:14.5,relief:{long:9,angle:40}},_e={fond:"#0b0e16",fondRgb:[11,14,22],nebuleuses:["110,125,190","165,115,165"],lueurs:["225,222,210","200,190,230"],etoiles:["245,242,232","205,215,245"],poussiere:"8,10,16",planete:"#c9c4b6",lune:{terminateur:.5,flou:.16,cendree:.06,halo:{r:2.1,a:.12},lueur:"232,226,206",mer:"96,98,108",mers:[[-.38,-.32,.36],[.1,-.38,.24],[.3,-.02,.26],[.66,-.2,.15],[.5,.36,.2],[-.55,.12,.34],[-.12,.38,.22],[.12,.6,.14]],crateres:26},brillantes:{n:15,lueur:6,rais:9},filantes:{periode:6,duree:.75,course:.32,trainee:.45,largeur:1.6}};function Rf(e,t=Fe){for(let n=e.length-1;n>0;n--){const o=t()*(n+1)|0,r=e[n],s=e[o];e[n]=s,e[o]=r}return e}function jt(e){return Rf(e.slice())}function nB(e){if(e.length===0)throw new Error("pickOne : collection vide");return e[Fe()*e.length|0]}function Lo(e,t){return e+(Fe()*(t-e+1)|0)}function Wn(e,t){return e+Fe()*(t-e)}const oB=Math.PI*2,Y6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Jh=e=>{const t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function X6(){return new Float64Array([1,0,0,0,1,0,0,0,1])}function K6(e,t){const n=Math.hypot(e[0],e[1],e[2])*t;if(!(n>1e-12))return X6();const o=Jh(e),r=Math.cos(n),s=Math.sin(n),i=1-r;return new Float64Array([r+o[0]*o[0]*i,o[0]*o[1]*i-o[2]*s,o[0]*o[2]*i+o[1]*s,o[1]*o[0]*i+o[2]*s,r+o[1]*o[1]*i,o[1]*o[2]*i-o[0]*s,o[2]*o[0]*i-o[1]*s,o[2]*o[1]*i+o[0]*s,r+o[2]*o[2]*i])}function Z6(e,t,n){const o=new Float64Array(9);for(let r=0;r<3;r++)for(let s=0;s<3;s++)o[r*3+s]=e[r*3]*t[s]+e[r*3+1]*t[3+s]+e[r*3+2]*t[6+s];n.set(o)}function rB(e){const t=Jh([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]],o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],r=Jh([n[0]-o*t[0],n[1]-o*t[1],n[2]-o*t[2]]),s=Y6(t,r);e.set([t[0],r[0],s[0],t[1],r[1],s[1],t[2],r[2],s[2]])}function e8(e){const t=-Math.PI/2+e;return{dx:Math.cos(t),dy:-Math.sin(t)}}function Bp(e,t,n){const o=-Math.PI/2+n,r=[Math.cos(o),Math.sin(o),0],s=[-t*r[1],t*r[0],e],i=Y6(r,s);return[i[0]/_.boule,i[1]/_.boule,i[2]/_.boule]}function sg(e,t,n,o=0){Z6(K6(t,n),e,e),o%60===0&&rB(e)}function sB(e,t,n){const o=new Float64Array(9);return Z6(K6(t,-n),e,o),o}function m3(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}const Wm=(()=>{const e=Kt.couture.forme,t=1-e,n=[];for(let o=0;o<Kt.points;o++){const r=o/Kt.points*oB;n.push(Jh([e*Math.cos(r)+t*Math.cos(3*r),e*Math.sin(r)-t*Math.sin(3*r),2*Math.sqrt(e*t)*Math.sin(2*r)]))}return n})();function iB(e){return e<.25?0:e<.55?1:2}function aB(e,t){const n=[[],[],[]],o=Wm.length;let r=m3(e,Wm[o-1]);for(let s=0;s<o;s++){const i=m3(e,Wm[s]);i[2]>0&&r[2]>0&&n[iB(Math.min(i[2],r[2]))].push(r[0]*t,-r[1]*t,i[0]*t,-i[1]*t),r=i}return n}const cB=Mi,ox=1/60,g3=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function t8(e,t,n){const o=Math.max(.05,e-t),r=Math.max(.1,n);return{pas:0,s0:t,v0:r,a:r*r/(2*o),arret:2*o/r,ici:t+o}}function lB(e){return e.pas*ox-e.arret}function n8(e,t){return t>=e.arret?{s:e.ici,v:0}:{s:e.s0+e.v0*t-.5*e.a*t*t,v:e.v0-e.a*t}}function o8(e){return n8(e,e.pas*ox).s-_.profondeur}function rx(e,t=!1){if(e<0)return{recul:0,opacite:1};const n=e*ox,{recul:o,efface:r}=cB.depart,s=g3(n/o.duree);return{recul:t?0:o.rayons*s*s,opacite:1-g3((n-r.de)/r.en)}}const uB=Mi.depart.efface.de+Mi.depart.efface.en,y3=1,b3=5;function Ir(e,t,n,o){let r=(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791)^Math.imul(o,2654435761))>>>0;return r=Math.imul(r^r>>>13,1274126177)>>>0,((r^r>>>16)>>>0)/4294967296}const fB=[[0,0,1,0,-1,0],[1,1,0,1,1,0],[0,1,0,0,0,-1],[1,0,1,1,0,1]],dB=(e,t)=>(e%t+t)%t;function hB(e,t,n,o){const r=t.length,s=[],i=[],a=(c,u)=>{const f=c<0?n:c>0?o:t;return!!f&&f[dB(u,r)]===1};for(let c=0;c<r;c++)t[c]===1&&fB.forEach(([u,f,d,h,p,m],g)=>{if(a(p,c+m))return;const y=M=>c+u+(d-u)*M,b=M=>f+(h-f)*M;for(let M=0;M<y3;M++){const v=(M+.25+.5*Ir(e,c,g,M))/y3,A=.06+.05*Ir(e,c,g,M+7),w=.12+.2*Ir(e,c,g,M+3),L=y(v)+(c+.5-y(v))*w*2,E=b(v)+(.5-b(v))*w*2;s.push(y(v-A),b(v-A),L,E,y(v+A),b(v+A))}for(let M=0;M<b3;M++){const v=(M+Ir(e,c,g+30,M))/b3,A=y(v),w=b(v),L=c+.5-A,E=.5-w,k=Math.hypot(L,E)||1,P=(Ir(e,c,g+40,M)-.5)*1.1,S=Math.cos(P),T=Math.sin(P),F=(L*S-E*T)/k,B=(L*T+E*S)/k,$=.06+.12*Ir(e,c,g+50,M);i.push(A,w,A+F*$,w+B*$);for(const I of[.4,.7]){const R=A+F*$*I,N=w+B*$*I;for(const O of[-.7,.7]){const Y=Math.cos(O),W=Math.sin(O);i.push(R,N,R+(F*Y-B*W)*$*.35,N+(F*W+B*Y)*$*.35)}}}});return!s.length&&!i.length?null:{pointes:Float32Array.from(s),cristaux:Float32Array.from(i)}}const sx=Math.PI/2,ix=Math.PI/4,r8=e=>go.douceur*Math.abs(e)/sx;function pB(e){return e.k==="g"?r8(e.a):e.a>0?io.bosseLong:io.plongeLong}function s8(e){return(e.a>0?io.bosse+io.fond:-8)*Math.PI/180}const Ad=12;function i8(e,t=!1){const n=[];for(let o=0;o<=e.v.length;o++){const r=e.d[o]??0;n.push({len:t?r*le.droit/go.droit:r,dth:0,dps:0});const s=e.v[o];if(!s)break;if(s.k==="g"){const i=r8(s.a);n.push({len:i,dth:s.a/i,dps:0})}else{const i=le.relief,a=(t?i.long:pB(s))/Ad,c=t?Math.sign(s.a)*i.angle*Math.PI/180:s8(s);for(let u=0;u<Ad;u++){const f=c*(Math.sin(Math.PI*(u+1)/Ad)-Math.sin(Math.PI*u/Ad));n.push({len:a,dth:0,dps:f/a})}}}return n}function mB(e,t,n,o=!1){let r=0,s=0,i=0,a=0,c=0;for(const{len:u,dth:f,dps:d}of i8(e,o)){const h=Math.max(1,Math.ceil(u/t)),p=u/h;for(let m=0;m<h;m++){a+=f*p/2,c+=d*p/2;const g=Math.cos(c)*p;r+=Math.sin(a)*g,s-=Math.cos(a)*g,i+=Math.sin(c)*p,a+=f*p/2,c+=d*p/2,n(r,s,i,a,c)}}}function ax(e,t=.5,n=!1){const o=[{x:0,y:0,z:0}];return mB(e,t,(r,s,i)=>o.push({x:r,y:s,z:i}),n),o}function a8(e){const t=(o,r,s)=>(r.x-o.x)*(s.y-o.y)-(r.y-o.y)*(s.x-o.x),n=(o,r,s,i)=>t(o,r,s)*t(o,r,i)<0&&t(s,i,o)*t(s,i,r)<0;for(let o=0;o<e.length-1;o++)for(let r=o+3;r<e.length-1;r++)if(n(e[o],e[o+1],e[r],e[r+1]))return!0;return!1}const gB=()=>[ix,sx];function c8(e){const t=gB();return{k:"g",a:(e()<.5?-1:1)*t[Math.floor(e()*t.length)]}}function l8(e){const t={k:"p",a:e()<io.bosses?1:-1};return t.a=s8(t),t}const u8=e=>e()<go.pentes?l8(e):c8(e);function yB(e){let t=0;for(const n of e.v)n.k==="g"&&(n.a=(t<=0?1:-1)*Math.abs(n.a),t+=n.a)}function x3(e,t,n){const o=t?.evenements??go.evenements,r=i=>t&&i>0?t.droit:go.droit;let s={v:[],d:[]};for(let i=0;i<100;i++){s={v:[],d:[]};for(let a=0;a<o;a++)s.v.push(u8(e));o>=2&&!s.v.some(a=>a.k==="p")&&(s.v[Math.floor(e()*s.v.length)]=l8(e)),o>=2&&!s.v.some(a=>a.k==="g")&&(s.v[Math.floor(e()*s.v.length)]=c8(e));for(let a=0;a<=o;a++)s.d.push(r(a)*(.6+.8*e()));if(n?.v[0]&&(s.v[0]={...n.v[0]},s.d[0]=n.d[0]),!a8(ax(s,.5,!0)))return s}return yB(s),s}const ig=e=>e.k==="g"?`g${Math.round(e.a/ix)}`:e.a>0?"m":"d";function v3(e){return e.v.map(ig).join(",")}const lu=(e,t)=>[...e.v.keys()].filter(n=>e.v[n].k===t),rh=(e,t)=>e[Math.floor(t()*e.length)];function Hm(e,t){e.v.splice(t,1),e.d.splice(t,2,(e.d[t]+e.d[t+1])*.6)}function M3(e,t,n){e.v.splice(t,0,n),e.d.splice(t,1,e.d[t]*.6,e.d[t]*.6)}const w3=["miroir","echange","moins","plus","sens","quart","inverse","pentes","plat","deplacee"];function bB(e,t,n){switch(e){case"miroir":{const o=lu(t,"g");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"echange":{const o=[...t.v.keys()].slice(0,-1).filter(s=>ig(t.v[s])!==ig(t.v[s+1]));if(!o.length)return null;const r=rh(o,n);return[t.v[r],t.v[r+1]]=[t.v[r+1],t.v[r]],t}case"moins":return t.v.length<=2?null:(Hm(t,Math.floor(n()*t.v.length)),t);case"plus":return M3(t,Math.floor(n()*(t.v.length+1)),u8(n)),t;case"sens":{if(t.v.length<2)return null;const o=t.v[Math.floor(n()*t.v.length)];return o.a=-o.a,t}case"quart":{const o=lu(t,"g");if(!o.length)return null;const r=t.v[rh(o,n)];return r.a=Math.sign(r.a)*(Math.abs(r.a)>1?ix:sx),t}case"inverse":return t.v.reverse(),t.d.reverse(),t;case"pentes":{const o=lu(t,"p");if(!o.length)return null;for(const r of o)t.v[r].a=-t.v[r].a;return t}case"plat":{const o=lu(t,"p");if(!o.length||t.v.length-o.length<1)return null;for(const r of o.reverse())Hm(t,r);return t}case"deplacee":{const o=lu(t,"p");if(!o.length||t.v.length<2)return null;const r=rh(o,n),s=t.v[r];Hm(t,r);let i;do i=Math.floor(n()*(t.v.length+1));while(i===r&&t.v.length>0);return M3(t,i,s),t}}}const xB=e=>({v:e.v.map(t=>({...t})),d:e.d.slice()});function vB(e,t){const n=new Set([v3(e)]),o=[],r=Rf([...w3],t);for(let s=0;o.length<5&&s<400;s++){const i=s<r.length?r[s]:rh(w3,t),a=bB(i,xB(e),t);if(!a)continue;const c=v3(a);n.has(c)||a8(ax(a,.5,!0))||(n.add(c),o.push({chemin:a,par:i}))}return o}const Cd=.05;function MB(e){const t=i8(e),n=t.reduce((f,d)=>f+d.len,0),o=Math.floor(n/Cd)+2,r=new Float64Array(o),s=new Float64Array(o);let i=0,a=0,c=0,u=0;for(const{len:f,dth:d,dps:h}of t){for(;i<o&&i*Cd<=a+f;i++){const p=Math.max(0,i*Cd-a);r[i]=c+d*p,s[i]=u+h*p}a+=f,c+=d*f,u+=h*f}for(;i<o;i++)r[i]=c,s[i]=u;return{caps:r,pentes:s,ds:Cd,longueur:n}}function f8(e,t,n){if(n<=0)return 0;const o=n/t,r=Math.floor(o);return r>=e.length-1?e[e.length-1]:e[r]+(e[r+1]-e[r])*(o-r)}function ag(e,t){return f8(e.caps,e.ds,t)}function Wh(e,t){return f8(e.pentes,e.ds,t)}const d8=Math.PI/180,Ym=.05;function wB(e,t){return Wh(e,t)-io.fond*d8}function AB(e,t){const n=_.vitesse,o=io.allureFond*n,r=io.gravite*Math.sin(io.fond*d8)/(o*o);let s=-6*Math.sin(t)-r*e*e;const i=io.plancher*n,a=io.plafond*n;return s<0&&(s*=Math.max(0,Math.min(1,(e-i)/(.25*i)))),s>0&&(s*=Math.max(0,Math.min(1,(a-e)/(.15*a)))),s}function CB(e,t,n){const o=t-_.profondeur,r=Math.max(2,Math.ceil(o/Ym)+2),s=new Float64Array(r);let i=0,a=_.vitesse,c=0,u=0;for(s[0]=a;c<r-1;){const f=i+a*n,d=Math.max(1e-6,a+AB(a,wB(e,f+_.profondeur-_.entree))*n);for(;c+1<r&&(c+1)*Ym<=f;)s[++c]=d;i<o&&u++,i=f,a=d}return{v:s,ds:Ym,pas:u}}function hl(e,t){if(!(t>0))return e.v[0];const n=t/e.ds,o=Math.floor(n);return o>=e.v.length-1?e.v[e.v.length-1]:e.v[o]+(e.v[o+1]-e.v[o])*(n-o)}const q=1/60,Hh=Math.PI*2,Yr=(e,t)=>(e%t+t)%t,Rp=(e,t,n)=>Math.max(t,Math.min(n,e));function kB(e=_.vitesse){const t=e/_.longueur;return _.rotation*_.cases/t*_.marge}function A3(e,t=!1,n=0,o=null){const r=o?x3(e,go.retenir,o):x3(e),s=vB(r,e).map(h=>h.chemin),i=Rf([r,...s],e),a=MB(r),c=_.entree+a.longueur,u=CB(a,c,q);let f=_.sansTrou;for(let h=Math.round(n/q);h>0;h--)f+=hl(u,f-_.sansTrou)*q;const d={avance:0,vitesse:_.vitesse,tour:0,vitesseTour:0,roulis:0,balle:X6(),age:0,rangees:[],base:0,suivante:0,sure:0,sureCible:0,motifs:[],ouvertes:[],heure:0,alea:e,chute:-1,grace:0,eclair:0,chutes:0,peur:0,immortel:t,chemin:r,table:a,fin:c,allure:u,traces:i,iVrai:i.indexOf(r),arret:null,sortie:-1,sansTrou:f,elan:null,attend:!1,retenue:1,sansTrous:!1};return d.sure=d.sureCible=Math.floor(h8(d)),Ff(d),d}function da(e,t){return t<e.base||t>=e.suivante?null:e.rangees[t-e.base]??null}function rc(e,t,n){const o=da(e,t);return!!o&&o.trous[Yr(Math.floor(n),_.cases)]===1}function h8(e){return Yr(-Math.PI/2+e.roulis-e.tour,Hh)/(Hh/_.cases)}function p8(e){return(e.avance+_.profondeur)/_.longueur}function m8(e){return e.avance+_.profondeur-_.entree}function LB(e,t){const n=_.densite,o=TB(n),r=PB(n),s=RB(n),i=e.alea(),a=c=>{e.motifs.push({motif:c,i:0,parti:!1})};if(i<_.parts.epars)a({type:"calme",n:Math.ceil(o/2)}),a({type:"epars",n:Math.round(6+8*n),demi:1,p:r});else if(i<_.parts.epars+_.parts.spirale){a({type:"calme",n:Math.ceil(o/2)});const c=C3(e,e.alea()*2-1);a({type:"spirale",n:10,demi:s+1,pas:c*t*.8})}else{const c=Math.max(1,Math.floor(t*o*.8)),u=e.alea()*2-1,f=Math.max(_.ecart,Math.round(Math.abs(u)*c));a({type:"calme",n:o,cible:C3(e,u)*f});const d=SB(f,t)-o;d>0&&a({type:"epars",n:d,demi:1,p:r,suit:!0}),a({type:"rangee",n:2+Math.round(e.alea()*2*n),demi:s})}}const EB=.7;function SB(e,t){return Math.max(0,Math.ceil(e/Math.max(t*.8,.05)))}function PB(e){return(.08+.22*e)*_.epars}function TB(e){return Math.max(1,Math.round(3.5*(1.3-e)))}function DB(e,t){const n=e.motifs[0]?.motif;if(!n||n.type!=="epars"&&n.type!=="calme"||BB(n))return;const o=_.cases,r=Math.floor(o/2),s=1+_.ecart,i=Math.round(e.sure),a=Yr(i-t+r,o)-r,c=Yr(Math.round(e.sureCible)-t+r,o)-r;if(Math.abs(c)>=s&&(a===0||Math.sign(c)===Math.sign(a)))return;const u=a===0?e.alea()<.5?-1:1:Math.sign(a);e.sureCible=i+u*(s-Math.abs(a))}function C3(e,t){const n=e.ouvertes[0],o=_.cases,r=Math.floor(o/2),s=n?Yr(Math.round(e.sure)-n.c+r,o)-r:0;return s!==0?Math.sign(s):t<0?-1:1}function BB(e){return e.type==="calme"&&e.cible!==void 0||e.type==="epars"&&!!e.suit}function RB(e){return Rp(Math.round(1.6-1.2*(e-.5)),0,3)}function FB(e,t){const n=_.cases,o=new Uint8Array(n),r=t*_.longueur;if(e.sansTrous||r<Math.max(_.entree,e.sansTrou)||r>e.fin-go.finSansTrou)return e.ouvertes.length=0,{trous:o,sure:Math.round(e.sure),givre:null};const s=hl(e.allure,r-_.profondeur),i=kB(s);e.motifs.length||LB(e,i);const a=e.motifs[0];a.parti||(a.parti=!0,a.motif.type==="calme"&&a.motif.cible!==void 0&&(e.sureCible=e.sure+a.motif.cible));const c=Math.round(e.sure);a.motif.type==="spirale"&&(e.sureCible=e.sure+a.motif.pas),a.motif.type==="epars"&&!a.motif.suit&&e.alea()<_.bouge&&(e.sureCible=e.sure+(e.alea()*2-1)*i*3);const u=e.ouvertes[0];u&&e.heure-u.depuis>=_.immobile-_.prevenance&&DB(e,u.c);const f=a.motif.type==="epars"?i*EB:i;if(e.sure+=Rp(e.sureCible-e.sure,-f,f),a.motif.type==="epars")for(let b=0;b<n;b++)e.alea()<a.motif.p&&(o[b]=1);else(a.motif.type==="rangee"||a.motif.type==="spirale")&&o.fill(1);const d=Math.round(e.sure),h=Math.floor(n/2),p=Yr(d-c+h,n)-h,m=a.motif.type==="calme"?1:a.motif.demi,g=Math.min(0,p)-m,y=Math.max(0,p)+m;for(const b of e.ouvertes)e.heure-b.depuis>=_.immobile&&(o[b.c]=1);for(let b=g;b<=y;b++)o[Yr(c+b,n)]=0;e.ouvertes=e.ouvertes.filter(b=>o[b.c]!==1);for(let b=g;b<=y;b++){const M=Yr(c+b,n);e.ouvertes.some(v=>v.c===M)||e.ouvertes.push({c:M,depuis:e.heure})}return e.heure+=_.longueur/Math.max(s,.1),a.i++,a.i>=a.motif.n&&e.motifs.shift(),{trous:o,sure:d,givre:null}}function g8(e,t){const n=da(e,t);n&&(n.givre=hB(t,n.trous,da(e,t-1)?.trous??null,da(e,t+1)?.trous??null))}function Ff(e){const t=_.longueur;for(;e.suivante*t<e.avance+_.loin+t;)e.rangees.push(FB(e,e.suivante)),e.suivante++,g8(e,e.suivante-2);for(;e.rangees.length&&(e.base+3)*t<e.avance+_.proche;)e.rangees.shift(),e.base++}function $B(e,t){t.age=e.age,t.tour=e.tour,t.vitesseTour=e.vitesseTour,t.roulis=e.roulis,t.vitesse=e.vitesse,t.retenue=e.retenue,t.peur=e.peur,t.grace=e.grace,t.eclair=e.eclair,t.elan=e.elan,t.balle.set(e.balle),Fp(t,e.avance)}function cx(e){e.sansTrous=!0;for(const t of e.rangees)t.trous.fill(0),t.givre=null;e.ouvertes.length=0}function Fp(e,t){t>e.avance&&(e.avance=t,Ff(e))}function IB(e,t=_.roulis){return Math.max(-.5,Math.min(_.roulisMax,e*t))}const ar=1-_.boule,qB=Math.round(Mr.duree/q),_B=e=>{const t=Rp(e,0,1);return t*t*(3-2*t)};function OB(e,t){const n=-Math.PI/2+t*q;e.elan={x:ar*Math.cos(n),y:ar*Math.sin(n),vx:t*ar*Math.sin(n),vy:-t*ar*Math.cos(n),pas:0,w:[0,0,0]},e.roulis=n+Math.PI/2}function cg(e){const t=Mr,n=_B((e.pas*q-(t.duree-t.guide))/t.guide);return{x:e.x*(1-n),y:e.y+(-ar-e.y)*n}}function UB(e,t){const n=Mr;e.vy-=n.pesanteur*t,e.x+=e.vx*t,e.y+=e.vy*t;const o=Math.hypot(e.x,e.y)||1;if(o<ar)return;const r=e.x/o,s=e.y/o;e.x=r*ar,e.y=s*ar;const i=e.vx*r+e.vy*s;let a=e.vx-i*r,c=e.vy-i*s;const u=Math.hypot(a,c),f=u>0?Math.max(0,u-n.frottement*t-n.amorti*u*t)/u:0;a*=f,c*=f;const d=i>0?i>n.choc?-.35*i:0:i;e.vx=a+d*r,e.vy=c+d*s}const NB=.03;function QB(e,t){const n=cg(t),o=Math.max(1,Math.round(q/Mr.pas));for(let i=0;i<o;i++)UB(t,q/o);t.pas++;const r=cg(t),s=Math.hypot(r.x,r.y);if(e.roulis=Yr(Math.atan2(r.y,r.x)+Math.PI/2+Math.PI,Hh)-Math.PI,s>ar-NB){const i=(r.x*(r.y-n.y)-r.y*(r.x-n.x))/s/q;t.w=Bp(e.vitesse,-i,e.roulis)}t.pas>=qB&&(e.elan=null,e.roulis=0)}function jB(e){if(!e.elan)return ar;const t=cg(e.elan);return Math.hypot(t.x,t.y)}function GB(e){return e.elan?e.elan.w:Bp(e.vitesse,e.vitesseTour,e.roulis)}function zB(e,t){t.pas++;const n=n8(t,t.pas*q);e.avance=Math.max(e.avance,o8(t)),Ff(e),e.vitesse=n.v;const o=1-Math.exp(-q/.15);e.vitesseTour-=e.vitesseTour*o,e.tour+=e.vitesseTour*q,e.roulis-=e.roulis*o,e.peur-=e.peur*o,e.eclair>0&&e.eclair--,sg(e.balle,Bp(n.v,e.vitesseTour,e.roulis),q,e.age),e.sortie>=0?e.sortie++:lB(t)>=Mi.tenue&&(e.sortie=0)}function VB(e,t){if(e.arret||e.sortie>=0)return;let n=e.fin-Mi.frein-_.profondeur;const o=Math.round(t/q);for(let r=0;r<o;r++)n-=hl(e.allure,n)*q;cx(e),e.elan=null,e.chute=-1,e.grace=0,e.peur=0,e.attend=!1,e.retenue=1,e.age=Math.max(e.age,Math.round(n/_.vitesse/q)),Fp(e,n),e.vitesse=hl(e.allure,e.avance)}function JB(e){if(e.sortie>=0)return;const t=e.fin-Mi.frein,n=e.arret??t8(e.fin,Math.max(t,e.avance+_.profondeur),hl(e.allure,t-_.profondeur));n.pas=Math.max(n.pas,Math.ceil((n.arret+Mi.tenue)/q)-1),e.arret=n,e.elan=null,e.chute=-1,e.grace=0,e.avance=Math.max(e.avance,o8(n)),Ff(e)}const k3=Math.ceil(_.grace*_.vitesse*io.plafond*q/_.longueur)+2;function WB(e,t){for(let n=t-1;n<=t+k3;n++)da(e,n)?.trous.fill(0);for(let n=t-2;n<=t+k3+1;n++)g8(e,n)}function HB(e,t){const n=Rp(t,-1,1);if(e.age++,e.arret){zB(e,e.arret);return}const o=e.attend&&!e.elan?0:1;if(e.retenue!==o){const y=o<e.retenue?ns.arret:ns.repart;e.retenue+=(o-e.retenue)*(1-Math.exp(-q/y)),Math.abs(o-e.retenue)<1e-4&&(e.retenue=o)}if(e.vitesse=hl(e.allure,e.avance)*e.retenue,e.avance+=e.vitesse*q,Ff(e),!e.elan&&e.avance+_.profondeur>=e.fin-Mi.frein){e.arret=t8(e.fin,e.avance+_.profondeur,e.vitesse),e.chute=-1,e.grace=0;return}const r=e.elan,s=r||e.attend?0:-n*_.rotation*Hh,i=1-Math.exp(-q/_.reponse);e.vitesseTour+=(s-e.vitesseTour)*i,e.tour+=e.vitesseTour*q,r?(sg(e.balle,r.w,q,e.age),QB(e,r)):(e.roulis+=(IB(e.vitesseTour)-e.roulis)*(1-Math.exp(-q/.15)),sg(e.balle,Bp(e.vitesse,e.vitesseTour,e.roulis),q,e.age)),e.grace>0&&e.grace--,e.eclair>0&&e.eclair--;const a=p8(e),c=Math.floor(a),u=a-c,f=h8(e),d=Math.floor(f),h=f-d;let p=0;for(let y=1;y<=_.peur;y++)if(rc(e,c+y,d)){p=1;break}if(e.peur+=(p-e.peur)*(1-Math.exp(-q/.12)),e.elan)return;if(e.chute>=0){++e.chute>=_.chute&&(WB(e,c),e.chute=-1,e.grace=_.grace);return}if(e.grace>0||!rc(e,c,d))return;const m=_.tolerance;h<m&&!rc(e,c,d-1)||h>1-m&&!rc(e,c,d+1)||u<m&&!rc(e,c-1,d)||u>1-m&&!rc(e,c+1,d)||(e.chutes++,e.immortel?(e.eclair=_.eclair,e.grace=_.graceImmortel):e.chute=0)}function lx(){return{pieces:[],fils:[],heuresEclats:[],bandeau:[],aCacher:[],restes:[],chiffresNeufs:new Map,heuresCoeurs:new Map,heuresFils:{bleue:Yh(qe.fils.bleue),rouge:Yh(qe.fils.rouge)},coupe:{bleue:!1,rouge:!1},depart:{bleue:-1,rouge:-1},noirZephyr:new Map,noirYeux:new Map}}function Yh(e){return Math.round(e*ne.montee/q)}const Xh=Yh(1)-1;function y8(e){return Math.min(Xh,Yh(e))}function YB(e){const t=qe.eclats,n=[];for(let o=0;o<t.n;o++)n.push(y8(t.de+(t.a-t.de)*e()**(1/t.densite)));return n.sort((o,r)=>o-r)}function XB(e,t,n,o,r){const s=qe.bandeau,i=[],a=c=>{i.push({c,t:y8(s.de+(s.a-s.de)*r()**s.densite),fait:!1})};for(let c=0;c<e;c++)a({sorte:"lettre",rang:c});for(let c=0;c<t;c++)a({sorte:"chiffre",id:"tawScore",rang:c});for(let c=0;c<n;c++)a({sorte:"chiffre",id:"tawSouffle",rang:c});a({sorte:"ferveur"}),a({sorte:"pause"});for(let c=0;c<o;c++)a({sorte:"coeur"});return i}function b8(e,t){const n=[];for(let o=0;o<e;o++)t.has(o)||n.push(o);return n}const KB=["tn","dl","sv"];function ux(e){return e.tnPhase!=="none"||e.dlPhase!=="none"||e.svPhase!=="none"||e.gcPhase!=="none"||(e.gcOuverture??-1)>=0}function Kh(e){return e.gcPhase==="none"&&e.flightFrames>=e.gcA-W6.garde*Kn}function fx(e){return ux(e)||Kh(e)}function ZB(e,t){const n=KB.filter(r=>r!==e),o=Math.min(n.length-1,Math.floor(t()*n.length));return n[o]}function eR(e,t=!1){const[n,o]=t?[wd.premierMin,wd.premierMax]:[wd.ecartMin,wd.ecartMax],r=n+e()*(o-n);return Math.round(r*60)}function $f(e,t,n=Fe){Bi("evenement");const o=ZB(t,n),r=eR(n,t===null);return e.tnTimer=o==="tn"?r:1/0,e.dlTimer=o==="dl"?r:1/0,e.svTimer=o==="sv"?r:1/0,o}const If="(hover: none) and (pointer: coarse)";let Xm=null;function Zl(){return Xm===null&&(Xm=typeof matchMedia=="function"&&matchMedia(If).matches),Xm}function lg(e,t){const n=e/t;return Number.isFinite(n)&&n>0?Math.min(R0.max,Math.max(R0.min,n)):1}function x8(e){return Zl()?U6*lg(e,R0.largeur):1}function tR(e,t){return Zl()?U6*lg(e,R0.largeur)*lg(t,R0.hauteur):1}function nR(){return Zl()?$D:FD}function oR(e){return Zl()?1+2*e/ii:1}const co=3,dx=4,l=v8();function v8(){const e={width:0,height:0,birdX:0,birdY:0,lookX:0,lookY:0,obs:[],floats:[],coeursPerdus:[],sauveur:null,porteur:null,coups:0,coupsVus:0,coeurApres:0,defisGagnes:0,cueillette:null,peur:{effroi:0,crie:!1,charge:0,nees:0,bulles:[]},avale:{entree:0,aspire:!1,charge:0,dette:0,perdu:0,chiffres:[],rougit:0},happe:{e:0,ev:0,age:0},smoke:[],sillage:{queue:-1,pointe:null,filPointe:-1,fils:0},traineeMult:1,traineeDe:0,traineeAge:0,slowWave:0,slowMotes:[],slowGraine:0,bouParts:[],bouTroph:[],bouChocs:[],eclatsFente:[],score:0,progress:0,souffle:0,gatesPassed:0,couloirsPassed:0,dernierFendu:!1,flightFrames:0,dureePas:0,mult:1,lives:co,spawnTimer:14,smokeTimer:0,couloirCD:0,porteCD:0,serieCD:0,fuseTurn:0,mursDus:[],porteDue:null,fenteDue:null,currentSpeed:2.4,currentGap:130,targetSpeed:2.4,targetGap:130,cycleStep:0,cycleNum:0,inRushPhase:!1,intervalMul:1,slowGauge:0,slowActive:!1,slowTimer:0,slowMul:1,frein:1,wipeGauge:0,wipeFlash:0,invulnTimer:0,stunTimer:0,rebuildT:0,relic:null,relicTimer:_D,motesRejetees:[],ondes:[],braise:null,braiseTimer:BD,tn:null,tnPhase:"none",tnWarn:0,tnTimer:1/0,tnScroll:1,tnAffluxT:0,svPhase:"none",svTimer:1/0,svT:0,gcPhase:"none",gcOuverture:-1,gcT:0,gcTube:null,gcChoix:null,gcRetour:-1,gcA:W6.a*Kn,gcGarde:!1,gcEssais:null,gcQuestion:null,gcDefile:[],gcPremier:lx(),gcCadre:null,dlPhase:"none",dlTimer:1/0,dlT:0,dlCalmT:0,dlPeurT:0,dlLock:!1,dlCompte:0,dlForme:null,dlLab:null,dlPlan:null,dlS:0,dlXG:0,dlBoule:0,dlFils:[],dlGrains:[],dlFilT:0,dlFilD:1,dlRetrait:{bleue:!1,rouge:!1},dlEchelle:1,dlDebris:[],dlVx:0,dlVy:0,dlRot:[1,0,0,0,1,0,0,0,1],dlChrono:0,dlChronoMax:0,dlJeuT:0,nueeBleue:0,nueeRouge:0,nueeBleueT:-1,nueeRougeT:-1,nueeBleuePret:!1,nueeRougePret:!1,nueeBleueC:-1,nueeRougeC:-1,pretBleu:!1,pretRouge:!1,pretBleuAge:-1,pretRougeAge:-1,serieAge:-1,filetGrains:[],coudes:{bleue:{a:0,e:0,v:1},rouge:{a:0,e:0,v:1}},nueeGrains:[],bouOn:!1,bouT:0,bouPh:0,bouVit:1,bouFond:0,bouOnde:-1,bouPop:-1,bouPopX:0,bouPopY:0,bouPopR:0,gaugesHeld:!1,apercu:!1,spectateur:!1,agite:0,penche:0,injecting:!1,injPhase:"none",injT:0,injName:"",rouletteDone:!1,chosenKey:null,tapArm:!1,mise:0,shards:[],pulses:[],phase:"idle",live:!1};return $f(e,null),e}function $p(){l.birdX=l.width/3,l.birdY=l.height*.5}function rR(){const{width:e,height:t}=l;Object.assign(l,v8()),l.width=e,l.height=t,$p(),l.currentSpeed=l.targetSpeed=2.4*x8(e)}function z(e,t,n){return e<t?t:e>n?n:e}function Zh(e,t,n,o,r,s,i){const a=z(e,o,o+s),c=z(t,r,r+i),u=e-a,f=t-c;return u*u+f*f<n*n}function ug(e,t,n,o,r,s,i,a){const c=(e-r)*(o-s)-(n-r)*(t-s),u=(e-i)*(s-a)-(r-i)*(t-a),f=(e-n)*(a-o)-(i-n)*(t-o),d=c<0||u<0||f<0,h=c>0||u>0||f>0;return!(d&&h)}function hx(e){return e.t==="couloir"||e.t==="gate"?e.x+(e.w??me)/2:e.x}function px(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function M8(e,t,n){e.x+=t,e.t==="couloir"||e.t==="gate"?e.cy=(e.cy??0)+n:e.y=(e.y??0)+n}function ha(e){const t=e.tnS??1,n=e.tnR??0,o=Math.abs(Math.cos(n)),r=Math.abs(Math.sin(n));let s,i,a,c;if(e.t==="gate"){const d=e.w??me;s=e.x+d/2,i=e.cy??0,a=d/2*t,c=(e.half??0)*t}else s=e.x,i=e.y??0,a=(e.w??e.s??12)/2*t,c=(e.h??e.s??12)/2*t;const u=a*o+c*r,f=a*r+c*o;return[s-u,i-f,s+u,i+f]}function ms(e,t){const n=e.cy??0,o=e.gap??0,r=e.w??me,s=[];return e.pan!=="bas"&&s.push({cote:"haut",rect:[e.x,on,e.x+r,n-o/2]}),e.pan!=="haut"&&s.push({cote:"bas",rect:[e.x,n+o/2,e.x+r,t-on]}),s}function qf(e,t){return ms(e,t).map(n=>n.rect)}function w8(e){const t=(e.w??0)/2,n=(e.h??0)/2,o=e.dir??1,r=e.y??0,s=r-o*n,i=r+o*n;return[e.x-t,s,e.x+t,s,e.x,i]}const A8={couloir:14,coeurRare:60,serie:15,bombe:25,retour:30,fenteRecule:45,gigogne:60,muette:72,carree:85,fenteFonce:100,carreeGigogne:115,carreeMuette:130};function F0(){return l.flightFrames/Kn}function C8(e){return l.flightFrames>=A8[e]*Kn}const e1={paliers:[{a:59,vitesse:1.2},{a:151,vitesse:1.4},{a:238,vitesse:1.6}],montee:30},vie=Math.max(...Object.values(A8),...e1.paliers.map(e=>e.a+e1.montee))*Kn;function sR(e){let t=1;for(const n of e1.paliers){if(e<=n.a)break;const o=Math.min(1,(e-n.a)/e1.montee);t+=(n.vitesse-t)*o}return t}const wo=e=>e*Math.PI/180,fg=[[wo(-60),0,wo(60)],[0,wo(120),wo(240)],[wo(90),wo(180),wo(270)],[0,wo(75),wo(165)],[0,wo(100),wo(195)]],iR=Math.PI*(3-Math.sqrt(5)),aR=7,L3=4;function t1(e){const t=l.fuseTurn++,n=fg[t%fg.length],o=t%aR*iR,r=C8(e==="bomb"?"muette":"carreeMuette");return{dirs:n.map(s=>s+o),muet:r&&t%L3===L3-1}}function dg(e){return e.dirs??fg[0]}function cR(e,t){const n=t-e;return Math.abs(n)<n0.seuil?t:e+n*(n<0?n0.entree:n0.sortie)}function E3(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const lR=1.4;function uR(e,t,n){const o=Math.max(0,Math.min(1,t)),r=Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),s=Math.sin(e*2*Math.PI/80);return{queue:1.1*r*(1-.6*o)-lR*Math.max(-1,Math.min(1,n)),ouv:Math.min(E3(e%197),E3(e%431-14)),sx:1+.03*s,sy:1-.03*s,rot:.16*Math.max(-1,Math.min(1,n))}}function fR(e,t,n,o){return{agite:e+((n?1:0)-e)*.12,penche:t+((n?o:0)-t)*.15}}const Ip=.4;function S3(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function dR(e){if(e<=1)return 0;const t=Math.min(1,(e-2)/(og-2));return Ws.premier+(Ws.plafond-Ws.premier)*t}function P3(e,t,n){const o=dR(n),r=o>=e?Ws.montee:Ws.retour;return(e+(o-e)*(r<=0?1:S3(t/r)))*(1-S3((t-Ws.tenue)/Ws.effacement))}function hR(){return l.mult!==l.traineeMult?(l.traineeDe=P3(l.traineeDe,l.traineeAge,l.traineeMult),l.traineeMult=l.mult,l.traineeAge=0):l.traineeAge++,P3(l.traineeDe,l.traineeAge,l.traineeMult)}const k8=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),pR=k8(Ye),mR=k8(xi);function gR(e){return e<=0?Ye:`rgb(${mx(e).join(",")})`}function mx(e){const t=Math.max(0,Math.min(1,e));return pR.map((n,o)=>Math.round(n+((mR[o]??n)-n)*t))}function L8(e,t){return`rgba(${mx(e).join(",")},${Math.max(0,Math.min(1,t)).toFixed(3)})`}function E8(e,t){return e*(1+(Ws.encre/Ip-1)*Math.max(0,Math.min(1,t)))}function yR(e=0){return[-11,.75*e]}const bR={haut:[-3,-10],bas:[-3,10]};function qp(e,t=0){e.beginPath(),e.moveTo(-3,-10),e.ellipse(-3,0,14,10,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(-2,3,-9,2+t*.5),e.quadraticCurveTo(-13,t,-9,-2+t*.5),e.quadraticCurveTo(-2,-3,-3,-10),e.closePath()}function xR(e=0){const t=[];for(let o=0;o<=64;o++){const r=-Math.PI/2+o/64*Math.PI;t.push([-3+Math.cos(r)*14,Math.sin(r)*10])}const n=(o,r,s,i,a,c)=>{for(let u=1;u<=14;u++){const f=u/14,d=1-f;t.push([d*d*o+2*d*f*s+f*f*a,d*d*r+2*d*f*i+f*f*c])}};return n(-3,10,-2,3,-9,2+e*.5),n(-9,2+e*.5,-13,e,-9,-2+e*.5),n(-9,-2+e*.5,-2,-3,-3,-10),t}function _f(e,t,n,o,r){const s=1+.75*n,i=1.6*n,a=1.5*(1-.3*n),c=1+1.6*n;for(const u of[-1,1]){const f=2+.8*i,d=u*(5+i),[h,p]=r?r(f,d):[0,0],m=f+h,g=d+p;t>.15?(e.fillStyle=et,e.beginPath(),e.ellipse(m,g,3.5*s,3.5*s*t,0,0,7),e.fill(),n>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(m+o[0]*c,g+o[1]*c*t,a,a*t,0,0,7),e.fill()):(e.strokeStyle=et,e.lineWidth=1,e.beginPath(),e.moveTo(m-3*s,g),e.lineTo(m+3*s,g),e.stroke())}}function vR(e){e.strokeStyle=et,e.lineWidth=1.1,e.lineCap="round";for(const t of[-1,1]){const n=t*5;e.beginPath(),e.moveTo(-.8,n+1.2),e.lineTo(2,n-1.3),e.lineTo(4.8,n+1.2),e.stroke()}}const S8=800,MR=1.3,wR=8,AR=46,P8=54,T8=36;function T3(e){const t=z(e,0,1);return t*t*(3-2*t)}function Km(e,t){let n=(e-t)%6.2832;return n>3.1416&&(n-=6.2832),n<-3.1416&&(n+=6.2832),n}function ee(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function CR(){if(!l.bouOn||l.tnPhase!=="none")return 1;const e=Z.dur-l.bouT-Z.ondeImplo,t=T3(e/Z.vitIn),n=T3((l.bouT-(Z.endWin-Z.vitOut))/Z.vitOut);return 1+(Z.vit-1)*t*n}function gx(e,t){l.bouChocs.push({an:e,t:0,f:z(t,0,1)}),l.bouChocs.length>wR&&l.bouChocs.shift()}function kR(e,t,n){let o=0,r=0;for(const s of t){const i=s.an-n,a=s.t<3?s.t/3:Math.exp(-(s.t-3)/9),c=Km(e,i);o+=s.f*Math.exp(-c*c/.3)*a;const u=s.t*.14,f=s.f*.2*Math.exp(-s.t/16)*Math.min(1,s.t/3),d=Km(e,i+u),h=Km(e,i-u);r+=f*(Math.exp(-d*d/.08)+Math.exp(-h*h/.08))}return[Math.min(1,o),r]}function r0(e,t,n,o,r,s,i){l.bouParts.length>=S8||l.bouParts.push({k:e,x:t,y:n,vx:o,vy:r,life:s,max:s,s:i})}function $0(e,t,n,o,r){const s=Math.atan2(o,n),i=Math.round(10+16*r);for(let u=0;u<i;u++){const f=s+(Math.random()-.5)*2.4,d=1.2+Math.random()*3.8*(.6+r*.6);r0("braise",e,t,Math.cos(f)*d,Math.sin(f)*d,26+(Math.random()*30|0),1+Math.random()*1.8)}const a=Math.round(4+8*r);for(let u=0;u<a;u++){const f=s+(Math.random()-.5)*1.8,d=5+Math.random()*5;r0("etincelle",e,t,Math.cos(f)*d,Math.sin(f)*d,10+(Math.random()*8|0),1)}const c=Math.round(3+6*r);for(let u=0;u<c;u++){const f=s+(Math.random()-.5)*3,d=.3+Math.random()*.9;r0("cendre",e,t,Math.cos(f)*d,Math.sin(f)*d,60+(Math.random()*40|0),1.2+Math.random()*1.6)}}function D3(e,t){const n=Math.random()*6.2832,o=.6+Math.random()*1.8;r0("braise",e,t,Math.cos(n)*o,Math.sin(n)*o,20+(Math.random()*26|0),.8+Math.random()*1.4)}function LR(){const e=Math.random()<.45?2:1;for(let t=0;t<e;t++){const n=Math.PI+(Math.random()-.5)*1.9,o=Z.r*(1+Math.random()*.15);r0("braise",l.birdX+Math.cos(n)*o,l.birdY+Math.sin(n)*o,-.2-Math.random()*.6,(Math.random()-.5)*.5-.15,28+(Math.random()*26|0),.7+Math.random()*1.2)}}function D8(){return Z.dur-l.bouT}function B8(){const e=D8(),t=.6*Math.sin(e*.045)+.4*Math.sin(e*.11+1.3);return z(.5+.5*t,0,1)}function yx(){const e=D8(),t=.55*Math.sin(e*.021)+.3*Math.sin(e*.057+2)+.15*Math.sin(e*.13+.7);return Z.penteMin+(Z.penteMax-Z.penteMin)*z(.5+.5*t,0,1)}function ER(){if(l.bouOnde>=0&&l.bouOnde<Z.ondeImplo)return;const e=B8(),t=z((l.bouVit-1)/(Z.vit-1),0,1),n=Z.pluie*MR*l.bouFond*(.2+.8*e)*(.6+.4*t),o=Math.floor(n)+(Math.random()<n%1?1:0),r=Math.max(1,l.currentSpeed*l.slowMul),s=yx(),{width:i,height:a}=l;for(let c=0;c<o;c++){if(l.bouParts.length>=S8)return;const u=r*(2.2+e*2.4+Math.random()*1.6),f=30+(Math.random()*30|0),d=u*f;l.bouParts.push({k:"trait",x:Math.random()*(i+d),y:-30+Math.random()*(a+60),vx:-u,vy:u*(s+(Math.random()-.5)*.12),life:f,max:f,s:14+Math.random()*46+e*50,a:.1+Math.random()*.22,rouge:Math.random()<.25})}}function SR(){const e=l.currentSpeed*l.slowMul,t=yx();for(const n of l.bouParts){if(n.life--,n.k==="trait"){n.vy+=(-n.vx*t-n.vy)*.08,n.x+=n.vx,n.y+=n.vy,(n.x+n.s<0||n.y>l.height+40||n.y<-60)&&(n.life=0);continue}if(n.k==="etincelle"){n.x+=n.vx,n.y+=n.vy,n.vx*=.86,n.vy*=.86;continue}const o=n.k==="braise"?.85:.7;n.x+=n.vx-e*o,n.y+=n.vy,n.vx*=.93,n.vy*=.93,n.vy-=n.k==="braise"?.02:.012}l.bouParts=l.bouParts.filter(n=>n.life>0)}function bx(e,t,n){for(let o=0;o<n;o++){if(l.bouTroph.filter(r=>!r.lache).length>=Z.trophMax)return;l.bouTroph.push({x:e,y:t,a:Math.atan2(t-l.birdY,e-l.birdX)+(Math.random()-.5)*.8,r:Z.r*(1.25+Math.random()*.5),va:(Math.random()<.82?1:-1)*(.025+Math.random()*.03),rot:Math.random()*6.2832,om:(Math.random()-.5)*.2,s:1.8+Math.random()*2,forme:Math.random()*3|0,chaud:1,lache:!1,vx:0,vy:0,life:P8})}}function PR(){return l.bouTroph.filter(e=>!e.lache)}function xx(e){for(const t of l.bouTroph){if(t.lache)continue;const n=Math.atan2(t.y-l.birdY,t.x-l.birdX),o=e*(3.5+Math.random()*4);t.lache=!0,t.vx=Math.cos(n)*o,t.vy=Math.sin(n)*o,t.om*=3,t.chaud=Math.max(t.chaud,e),t.life=P8}}function TR(){const e=l.currentSpeed*l.slowMul;for(const t of l.bouTroph){if(t.rot+=t.om,t.lache){t.x+=t.vx-e*.5,t.y+=t.vy,t.vx*=.96,t.vy*=.96,t.chaud=Math.max(0,t.chaud-.025),t.life--;continue}t.a+=t.va;const n=l.birdX+Math.cos(t.a)*t.r,o=l.birdY+Math.sin(t.a)*t.r*.9;t.x+=(n-t.x)*.14,t.y+=(o-t.y)*.14,t.chaud=Math.max(.28,t.chaud-.02)}l.bouTroph=l.bouTroph.filter(t=>!t.lache||t.life>0)}function DR(){const e=CR();l.bouVit+=(e-l.bouVit)*.15,Math.abs(e-l.bouVit)<.002&&(l.bouVit=e),l.bouOn&&(LR(),ER()),SR(),TR();for(const n of l.bouChocs)n.t++;l.bouChocs=l.bouChocs.filter(n=>n.t<AR);const t=l.bouOn?1:0;l.bouFond+=(t-l.bouFond)*(l.bouOn?.08:.05),l.bouFond<.002&&(l.bouFond=0),l.bouOnde>=0&&++l.bouOnde>Z.ondeImplo+Z.ondeExplo&&(l.bouOnde=-1),l.bouPop>=0&&++l.bouPop>T8&&(l.bouPop=-1)}function BR(){l.bouParts=[],l.bouTroph=[],l.bouChocs=[],l.bouVit=1,l.bouFond=0,l.bouOnde=-1,l.bouPop=-1}const RR=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],pl=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${Math.max(0,Math.min(1,t))})`;function ci(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const vx=e=>Math.max(0,Math.min(1,e)),n1=(e,t)=>(e%t+t)%t,o1=[228,233,246],FR=[174,185,224],$R=[185,166,204],os=375,IR=[.05,.15],hg={retard:30,duree:300},Sa={alea:No(Pt.graine),presence:0,eclairs:[],calme:1/0,traits:[]};function qR(e){return ci((e-.3)/.6)}function Of(){return Sa.presence*Pt.charge}function _R(e,t){return e<0?0:e<t.monte?ci((e+1)/(t.monte+1)):Math.exp(-(e-t.monte)/t.tau)}function sh(e,t){let n=0;for(const o of e.eclats)(!t||t(o))&&(n+=o.a*_R(e.age-o.d,o));return n}function _p(e){e.fin=0;for(const t of e.eclats)e.fin=Math.max(e.fin,t.d+t.monte+t.tau*7);return e}function B3(e){let t=0;for(const n of e.eclats)t=Math.max(t,n.a);return e.eclats=[{d:0,a:t*.45,monte:14,tau:28}],e.canal=null,e.age=Math.max(e.age,0),_p(e)}function OR(e,t){const n=os*.27,o=os*(t?.82:.68),r=[],s=(i,a,c,u,f,d)=>{let h=i,p=a,m=c,g=f;const y=[[h,p]];for(;p<o&&g>0;){m=Math.max(-.9,Math.min(.9,m+(e()-.5)*.3)),u===0&&(m*=.97);const b=Math.max(-1.35,Math.min(1.35,m+(e()-.5)*1.5)),M=2.5+e()*6.5;if(h+=Math.sin(b)*M,p+=Math.cos(b)*M,g-=M,y.push([h,p]),u<2&&p<o-25&&e()<(u?.035:.075)){const v=e()<.5?-1:1,A=(u?25:45)+e()*(u?40:110);s(h,p,m+v*(.45+e()*.6),u+1,A,d*.5)}}r.push({pts:y,niveau:u,epais:d})};return s(0,n,(e()-.5)*.6,0,1/0,1),{brins:r,y0:n,y1:o}}function UR(e,t,n,o){const r=n==="trait",s={sorte:n,age:r?-6:0,x:t*(.1+.8*e()),y:os*.3,r:150+e()*110,dx:0,eclats:[],fin:0,prof:1,canal:null,defile0:o};!r&&e()<.3&&(s.dx=(e()<.5?-1:1)*(90+e()*170)),r&&(s.prof=e()<.45?0:1,s.canal=OR(e,s.prof),s.r*=s.prof?1.1:.85,s.eclats.push({d:-5,a:.1,monte:5,tau:1.2,meneur:!0}));const i=1+Math.floor(e()*Pt.eclats);let a=0;for(let c=0;c<i;c++){let u=c===0?1:.4+e()*.5;r||(u*=.5+e()*.4);let f=r?2.2+e()*2.5:4+e()*6;c>0&&e()<.2&&(f=9+e()*7);const d=r?0:1+Math.floor(e()*2);s.eclats.push({d:a,a:u,monte:d,tau:f,premier:c===0}),a+=d+(r?3+e()*5:5+e()*10)}if(r&&s.prof===0)for(const c of s.eclats)c.a*=.75;return _p(s)}function NR(e,t,n){const o={sorte:"loin",age:0,x:t*e(),y:os*(.5+e()*.08),r:120+e()*140,dx:0,eclats:[],fin:0,prof:0,canal:null,defile0:n},r=1+Math.floor(e()*2);let s=0;for(let i=0;i<r;i++){const a={d:s,a:.25+e()*.2,monte:1+Math.floor(e()*3),tau:6+e()*8};o.eclats.push(a),s+=a.monte+6+e()*12}return _p(o)}function QR(e,t,n){const o={d:0,a:(.05+e()*.1)*(.4+.6*Pt.grondement),monte:3+Math.floor(e()*6),tau:12+e()*16};return _p({sorte:"echo",age:Math.min(0,t.age)-15-Math.floor(e()*110),x:t.x+(e()-.5)*440*(n/667),y:os*.2,r:200+e()*120,dx:0,eclats:[o],fin:0,prof:1,canal:null,defile0:t.defile0})}function jR(e,t,n,o=!1){const r=Sa;r.presence=qR(e);for(const d of r.eclairs)d.age++;r.eclairs.length&&(r.eclairs=r.eclairs.filter(d=>d.age<=d.fin));for(let d=0;d<r.traits.length;d++)r.traits[d]++;r.traits.length&&(r.traits=r.traits.filter(d=>d<hg.retard+hg.duree)),r.calme++;const s=r.presence;if(s<=0)return;const i=r.alea,a=ee(),c=i(),u=i(),f=i();if(!o&&c<Pt.lointains/3600*s){const d=NR(i,t,n);r.eclairs.push(a?B3(d):d)}if(!o&&r.calme>Pt.ecart&&u<Pt.eclairs/3600*s*s*1.6){const d=UR(i,t,f<Pt.traits?"trait":"nuage",n);if(r.calme=0,d.sorte==="trait"&&r.traits.push(Math.min(0,d.age)),a)r.eclairs.push(B3(d));else{r.eclairs.push(d);const h=Math.round(Pt.grondement*5);for(let p=0;p<h;p++)r.eclairs.push(QR(i,d,t))}}}function GR(){let e=0;for(const t of Sa.traits){const n=(t-hg.retard)/60;n>0&&(e+=.6*ci(n/.8)*(1-ci((n-1.5)/3.5)))}return Pt.pluie*(.8*Sa.presence+Math.min(1,e))}function zR(){return Sa.eclairs.length>0}function VR(e,t){const n=[];if(e<=0)return n;for(const o of Sa.eclairs){const r=sh(o)*Pt.force*e;if(r<.002)continue;const s=o.x+o.dx*t*ci(o.age/Math.max(1,o.fin*.6));n.push({e:o,lum:r,x:s,y:o.y*t})}return n}function JR(e){let t=0;for(const n of e)n.e.sorte!=="echo"&&(t+=n.lum);return Math.min(1,t*.9)}const Mx=[{periode:1800,base:.24,bosse:.06,vit:.06,vent:4,graine:311,part:.7},{periode:2400,base:.33,bosse:.08,vit:.12,vent:9,graine:523,part:.92}];function WR(e){return 1-Mx.reduce((t,n)=>t*(1-Math.min(1,e*n.part)),1)}const Pc=3;function HR(e,t,n){const o=No(e),r=Math.max(1,Math.round(t/n)),s=t/r,i=Math.ceil(os/n)+2,a=new Float32Array(r*i);for(let c=0;c<a.length;c++)a[c]=o();return(c,u)=>{const f=c/s,d=u/n,h=Math.floor(f),p=Math.max(0,Math.min(i-2,Math.floor(d))),m=f-h,g=vx(d-p),y=m*m*(3-2*m),b=g*g*(3-2*g),M=n1(h,r),v=n1(h+1,r),A=a[p*r+M]+(a[p*r+v]-a[p*r+M])*y,w=a[(p+1)*r+M]+(a[(p+1)*r+v]-a[(p+1)*r+M])*y;return A+(w-A)*b}}function Zm(e,t,n,o){const r=[];let s=1,i=0;for(let a=0;a<o;a++)r.push([HR(e+a*97,t,n/Math.pow(2,a)),s]),i+=s,s*=.5;return(a,c)=>{let u=0;for(const[f,d]of r)u+=f(a,c)*d;return vx((u/i-.5)*2.4+.5)}}function YR(e,t,n,o){const r=t.corps(n,o),s=t.detail(n,o),i=os*(e.base+e.bosse*(t.bord(n,0)-.5)*2)+(s-.5)*34+(r-.5)*26,a=(i-o)/34,c=ci(a)*Math.min(1,.45+.75*r),u=1-ci((i-o)/120),f=ci(a*1.4)*(.2+.8*Math.pow(s,1.3))*(.4+.6*r)*(.5+.9*u);return{d:c,l:Math.min(1,f)}}function XR(e){return{corps:Zm(e.graine,e.periode,260,5),detail:Zm(e.graine+7,e.periode,70,4),bord:Zm(e.graine+13,e.periode,340,3)}}let kd=null,R3=!1;function KR(){if(kd||R3)return kd;const e=[];for(const t of Mx){const n=Math.ceil(os*(t.base+t.bosse+.12)),o=Math.ceil(t.periode/Pc),r=Math.ceil(n/Pc),s=()=>{const d=document.createElement("canvas");d.width=o,d.height=r;const h=d.getContext("2d");return h?[d,h]:null},i=s(),a=s();if(!i||!a)return R3=!0,null;const c=i[1].createImageData(o,r),u=a[1].createImageData(o,r),f=XR(t);for(let d=0;d<r;d++)for(let h=0;h<o;h++){const{d:p,l:m}=YR(t,f,h*Pc,d*Pc),g=(d*o+h)*4;c.data[g+3]=Math.round(255*p),u.data[g+3]=Math.round(255*m)}i[1].putImageData(c,0,0),a[1].putImageData(u,0,0),e.push({sombre:i[0],clair:a[0],haut:n})}return kd=e,kd}let sc=null;function R8(e,t){if(sc&&sc.W===e&&sc.H===t)return sc;const n=()=>{const a=document.createElement("canvas");a.width=Math.ceil(e/Pc),a.height=Math.ceil(t/Pc);const c=a.getContext("2d");return c?[a,c]:null},o=n(),r=n(),s=n(),i=n();return!o||!r||!s||!i?null:(sc={W:e,H:t,a:o[0],ax:o[1],b:r[0],bx:r[1],c:s[0],cx:s[1],d:i[0],dx:i[1]},sc)}function F8(e,t){return e?{x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)}:t}function $8(e,t,n,o,r,s=1){const i=t.width/n,a=t.height/o,c=Math.max(0,Math.floor(r.x0*i)-1),u=Math.max(0,Math.floor(r.y0*a)-1),f=Math.min(t.width,Math.ceil(r.x1*i)+1),d=Math.min(t.height,Math.ceil(r.y1*a)+1);f<=c||d<=u||(e.save(),e.globalCompositeOperation="screen",e.globalAlpha=s,e.drawImage(t,c,u,f-c,d-u,c/i,u/a,(f-c)/i,(d-u)/a),e.restore())}let F3=[];function ZR(e,t,n){const o=pl(n),r=F3[e];if(r&&r.cle===o)return r.toile;const s=r?.toile??document.createElement("canvas");s.width=t.width,s.height=t.height;const i=s.getContext("2d");return i?(i.drawImage(t,0,0),q8(i,t.width,t.height,n),F3[e]={cle:o,toile:s},s):null}let $3=null,uu=null,Ld=0;const eF=.5/255;function pg(e,t,n,o,r,s){if(!o.length)return;const i=R8(t,n);if(i){if($3!==o){$3=o,uu=null,Ld=0;const a=i.cx;a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over",a.fillStyle="#000",a.fillRect(0,0,i.c.width,i.c.height),a.globalCompositeOperation="screen";for(const{e:c,lum:u,x:f,y:d}of o){const h=c.sorte==="loin",p=u*(h?.75:c.sorte==="echo"?.5:.55);if(p<.003)continue;const m=h?$R:FR;Ld=Math.min(1,Ld+p*Math.max(...m)/255);const g=c.r*r*(h?1.3:1.7),y=d+(h?0:40*r),b=g*(h?.5:.8);uu=F8(uu,{x0:f-g,y0:y-b,x1:f+g,y1:y+b}),a.setTransform(i.c.width/t,0,0,i.c.height/n,0,0),a.translate(f,y),a.scale(1,h?.5:.8);const M=a.createRadialGradient(0,0,0,0,0,g);for(let v=0;v<=6;v++)M.addColorStop(v/6,pl(m,p*Math.pow(1-v/6,2)));a.fillStyle=M,a.fillRect(-g,-g,2*g,2*g)}}uu&&Ld*s>=eF&&$8(e,i.c,t,n,uu,s)}}function tF(e,t,n,o,r,s,i,a){e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height),I8(e,t,n,o,r,s,i,a)}function I8(e,t,n,o,r,s,i,a){e.setTransform(e.canvas.width/t,0,0,e.canvas.height/n,0,0);for(let c=-n1(i,r);c<t;c+=r)e.drawImage(o,c,a,r,s);e.setTransform(1,0,0,1,0,0)}function q8(e,t,n,o){e.globalCompositeOperation="source-in",e.fillStyle=pl(o),e.fillRect(0,0,t,n),e.globalCompositeOperation="source-over"}function nF(e,t,n,o,r,s,i,a){if(s<=.005)return;const c=KR(),u=R8(t,n);if(!c||!u)return;const f=n/os,d=-(1-Sa.presence)*n*.4;let h=null;const p=u.ax;for(const{e:y,lum:b,x:M,y:v}of o){if(y.sorte==="loin")continue;const A=b*(y.sorte==="echo"?.8:1);if(A<.003)continue;h||(p.setTransform(1,0,0,1,0,0),p.globalCompositeOperation="source-over",p.clearRect(0,0,u.a.width,u.a.height),p.setTransform(u.a.width/t,0,0,u.a.height/n,0,0),p.globalCompositeOperation="lighter");const w=v+d*.6,L=y.r*f;h=F8(h,{x0:M-L,y0:w-L,x1:M+L,y1:w+L});const E=p.createRadialGradient(M,w,0,M,w,L);for(let k=0;k<=6;k++)E.addColorStop(k/6,`rgba(255,255,255,${Math.min(1,A*Math.pow(1-k/6,1.6))})`);p.fillStyle=E,p.fillRect(M-L,w-L,2*L,2*L)}const m=d+Math.max(...c.map(y=>y.haut))*f;h&&(h={x0:Math.max(0,h.x0),y0:Math.max(0,h.y0),x1:Math.min(t,h.x1),y1:Math.min(n,m,h.y1)}),h&&(h.x1<=h.x0||h.y1<=h.y0)&&(h=null);const g=u.dx;h&&(g.setTransform(1,0,0,1,0,0),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.fillStyle="#000",g.fillRect(0,0,u.d.width,u.d.height)),Mx.forEach((y,b)=>{const M=c[b],v=y.periode*f,A=y.vit*i+y.vent*a*f/60,w=ZR(b,M.sombre,r);if(w){e.save(),e.globalAlpha=s*y.part;for(let E=-n1(A,v);E<t;E+=v)e.drawImage(w,E,d,v,M.haut*f);e.restore()}if(!h)return;b>0&&(g.globalCompositeOperation="source-over",g.globalAlpha=s*y.part,I8(g,t,n,M.sombre,v,M.haut*f,A,d),g.globalAlpha=1),tF(u.bx,t,n,M.clair,v,M.haut*f,A,d);const L=u.bx;L.globalCompositeOperation="source-in",L.drawImage(u.a,0,0),q8(L,u.b.width,u.b.height,o1),g.globalCompositeOperation="screen",g.drawImage(u.b,0,0),g.globalCompositeOperation="source-over"}),h&&$8(e,u.d,t,n,h)}function oF(e){const t=sh(e,n=>!!n.meneur);return{tronc:Math.min(1,1.5*sh(e,n=>!n.meneur)+3*t),branches:Math.min(1,1.3*sh(e,n=>!!n.premier)+3*t),avance:e.age<0?vx((e.age+5)/5):1}}const _8=[[9,.05],[4,.13],[1.5,.9]];function O8(e,t,n,o,r,s,i){e.lineCap="round",e.lineJoin="round";for(const[a,c]of _8)for(const u of n){const f=o(u);if(f<.01)continue;const d=e.createLinearGradient(0,t.y0,0,t.y0+45);d.addColorStop(0,pl(r,0)),d.addColorStop(1,pl(r,c*f)),e.strokeStyle=d,e.lineWidth=Math.max(.5,a*u.epais*s);const h=u.pts,p=u.niveau?4:1,m=Math.ceil(h.length/p);for(let g=0;g<p;g++){e.globalAlpha=1-g/p*.85,e.beginPath();let y=!1;for(let b=g*m;b<=Math.min(h.length-1,(g+1)*m);b++){const[M,v]=h[b];if(v>i)break;y?e.lineTo(M,v):(e.moveTo(M,v),y=!0)}e.stroke()}}}let I3=new WeakMap;function q3(e,t,n,o,r){if(!t.length)return null;let s=1/0,i=1/0,a=-1/0,c=-1/0,u=0;for(const p of t){u=Math.max(u,p.epais);for(const[m,g]of p.pts)s=Math.min(s,m),i=Math.min(i,g),a=Math.max(a,m),c=Math.max(c,g)}const f=_8[0][0]*u*o/2+2;s=Math.floor((s-f)*r)/r,i=Math.floor((i-f)*r)/r;const d=document.createElement("canvas");d.width=Math.max(1,Math.ceil((a+f-s)*r)),d.height=Math.max(1,Math.ceil((c+f-i)*r));const h=d.getContext("2d");return h?(h.setTransform(r,0,0,r,-s*r,-i*r),O8(h,e,t,()=>1,n,o,e.y1),{toile:d,x0:s,y0:i,k:r}):null}function U8(e,t,n,o,r,s,i){const a=Math.min(1,Pt.force/.6)*i;if(a<=0)return;const c=typeof e.getTransform=="function"?e.getTransform():null,u=c?Math.hypot(c.a,c.b):0;for(const{e:f}of t){if(f.prof!==o||!f.canal)continue;const d=oF(f),h=d.tronc*a,p=d.branches*a;if(h<.01)continue;const m=f.canal,g=o===0?.7:1,y=o===0?RR(o1,r,.25):o1;if(e.save(),e.translate(f.x-(s-f.defile0)*IR[o],0),e.scale(n,n),d.avance<1||!(u>0)){const b=m.y0+(m.y1-m.y0)*d.avance;O8(e,m,m.brins,M=>M.niveau===0?h:p,y,g,b)}else{const b=u*n,M=`${pl(y)}|${b}|${g}`;let v=I3.get(f);(!v||v.cle!==M)&&(v={cle:M,tronc:q3(m,m.brins.filter(w=>w.niveau===0),y,g,b),branches:q3(m,m.brins.filter(w=>w.niveau!==0),y,g,b)},I3.set(f,v));const A=e.getTransform();e.setTransform(1,0,0,1,0,0);for(const[w,L]of[[v.branches,p],[v.tronc,h]])!w||L<.01||(e.globalAlpha=L,e.drawImage(w.toile,Math.round(A.e+A.a*w.x0),Math.round(A.f+A.d*w.y0)))}e.restore()}}const r1={actif:!1};function N8(){return r1.actif&&l.lives<=1}const fu=.17,e2=.43,Ss=.83,s0=e=>Math.max(0,Math.min(1,e)),gt=e=>{const t=s0(e);return t*t*(3-2*t)},_3=e=>{const t=s0(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2};function rF(e){const t=gt(e/fu),n=s0((e-fu)/(Ss-fu)),o=.8*gt((e-fu)/(e2-fu))+.2*gt((e-Ss)/((1-Ss)*.7)),r=1-gt((e-Ss)/((1-Ss)*.6)),s=s0((e-e2)/(Ss-e2)),i=s0((e-Ss)/(1-Ss)),c=-.3*t*(1-_3(n*3))+3*Math.PI*_3(n),u=t*(1-o),f=1-.1*o*(1-s);return{tasse:t,tour:n,repli:o,yeux:r,saut:s,rond:i,bond:5*Math.sin(Math.PI*s),rot:c,sx:(1+.16*u)*f,sy:(1-.24*u)*f}}function wx(e,t,n,o=0){const r=(m,g)=>m+(g-m)*t,s=r(-3,0),i=r(14,n),a=r(10,n),c=(m,g,y,b)=>[r(m,y),r(g,b)],u=c(-2,3,-.5*n,n),f=c(-9,2+o*.5,-.92*n,.38*n),d=c(-13,o,-1.02*n,0),h=c(-9,-2+o*.5,-.92*n,-.38*n),p=c(-2,-3,-.5*n,-n);e.beginPath(),e.moveTo(s,-a),e.ellipse(s,0,i,a,0,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(u[0],u[1],f[0],f[1]),e.quadraticCurveTo(d[0],d[1],h[0],h[1]),e.quadraticCurveTo(p[0],p[1],s,-a),e.closePath()}function sF(e,t,n,o,r,s){if(r<=0||r>=1||ee())return;const i=6*r*(1-r),a=Math.sin(Math.PI*r),c=13-5.5*gt(r);e.save(),e.strokeStyle=Ye,e.lineCap="round",e.lineWidth=.8;for(let u=0;u<3;u++){const f=o+u*2*Math.PI/3,d=(.25+.5*i)*(1-.18*u),h=c+u*1.3,p=5;for(let m=0;m<p;m++){e.globalAlpha=.34*a*(1-m/p),e.beginPath();const g=f-s*d*(m+1)/p,y=f-s*d*m/p;e.arc(t,n,h,Math.min(g,y),Math.max(g,y)),e.stroke()}}e.restore()}const Q=ir,Eo=26,Qt=Eo,Jr=Q.detache+Q.elan,Tc=Q.hisse+Q.coups*Q.coup,wi=Tc+Q.pose,Q8=wi+Q.formation,Wo=Q8+Q.tient,j8=Wo+Q.retrait,Vc=j8,Hi=Vc+Q.fane,Hs={mue:wi,mueFin:Q8,lache:Wo,retraitFin:j8,vol:Wo+Q.reprise,feuille:Hi,fin:Hi+Q.feuille},iF=(()=>{const e=Array.from({length:Q.coups},(o,r)=>r===0?.55:r===Q.coups-1?.8:1),t=e.reduce((o,r)=>o+r,0),n=[0];return e.forEach((o,r)=>n.push(n[r]+o/t)),n})(),be=(e,t)=>e[t];function aF(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}function G8(e,t){const n=Math.max(0,e)/t;if(n>=1)return null;const o=Math.sqrt(n),r=2*Math.PI*Q.vaEtVient*n;return{dx:Q.balance*Math.sin(r)*o,dy:Q.chute*Math.pow(n,1.3),rot:Q.incline*Math.cos(r)*o,a:n<.5?1:1-gt((n-.5)/.5),u:n}}const cF=e=>gt((e-wi)/Q.efface);function lF(e){return e<Wo||e>=Hs.vol?0:-3*Math.sin(Math.PI*(e-Wo)/Q.reprise)}function O3(e,t,n,o,r,s){return{t:Q.detache-1,e:s/Q.cadreRef,x0:e,y0:t,large0:n,xBille:z(o,40,Math.max(40,r-40)),x:e,y:t,vx:0,vy:0,rot:0,vise:0,tire:0,sx:1,sy:1,largeur:n,a:1,terni:0,relais:-1,bx:o,by:s+60,bvx:0,bvy:0,vuX:o,vuY:s+60,tension:0,tensionAvant:0,vib:0,qx:new Float32Array(Qt),qy:new Float32Array(Qt),qxAvant:new Float32Array(Qt),qyAvant:new Float32Array(Qt),nee:!1,chute:null,glisse:0}}function z8(e,t){const n=Q.queue*e,o=Q.masse*Q.pesanteur*e,r=o/Q.raideur,s=t/2-n-Q.pointe-o/Q.raideurQueue-r;return{L:n,poids:o,bas0:t-Q.tenue*e,haut:s}}function uF(e,t,n,o){const{poids:r,bas0:s,haut:i}=z8(e.e,o),a=r/Q.raideur,c=L=>{const E=iF[L];return{x:e.xBille+(n/3-e.xBille)*E,y:s+a+(i-s)*E}};if(t<Q.hisse)return{x:e.xBille,y:s,k:Q.raideur,ecrase:0,effort:0};if(t>=Tc){const L=t>=Vc?i+Q.descend*gt((t-Vc)/Q.fane):i;return{x:n/3,y:L,k:Q.raideur,ecrase:0,effort:0}}const u=Math.min(Q.coups-1,Math.floor((t-Q.hisse)/Q.coup)),f=(t-Q.hisse-u*Q.coup)/Q.coup,d=c(u),h=c(u+1),p=L=>L>0&&L<Q.coups?Q.cede*e.e:0,m=d.y+p(u),g=Q.creux*e.e,y=h.y-Q.depasse*e.e;let b,M,v,A=0,w=0;if(f<.2)A=gt(f/.2),b=m+g*A,M=d.x,v=Q.raideur*.85;else if(f<.74){const L=(f-.2)/.54;w=Math.sin(Math.PI*L),A=1-gt(L/.3);const E=gt(L);b=m+g+(y-m-g)*E,M=d.x+(h.x-d.x)*E,v=Q.raideur*1.5}else b=y+(h.y+p(u+1)-y)*gt((f-.74)/.26),M=h.x,v=Q.raideur*.8;return{x:M,y:b-r/v,k:v,ecrase:A,effort:w}}function fF(e,t,n,o){const{L:r,poids:s}=z8(e.e,n),i=t>=Q.accroche&&t<Wo;e.tension=0;for(let a=0;a<4;a++){let u=o.k*(o.x-e.x)-Q.freinCoeur*e.vx,f=o.k*(o.y-e.y)-Q.freinCoeur*e.vy;if(i&&t<wi){const d=e.bx-(e.x-Math.sin(e.rot)*Q.pointe*e.sy),h=e.by-(e.y+Math.cos(e.rot)*Q.pointe*e.sy),p=Math.hypot(d,h)||1,m=d/p,g=h/p,y=(e.bvx-e.vx)*m+(e.bvy-e.vy)*g,b=p>r?Math.max(0,Q.raideurQueue*(p-r)+Q.freinQueue*y):0;u+=b*m,f+=b*g,e.tension=b,e.bvx=(e.bvx-b*m/Q.masse*.25)*Q.freinBalance,e.bvy=(e.bvy+(-(b*g)/Q.masse+Q.pesanteur*e.e)*.25)*.9994,e.bx+=e.bvx*.25,e.by+=e.bvy*.25}else i&&(f+=s,e.tension=s);e.vx+=u*.25,e.vy+=f*.25,e.x+=e.vx*.25,e.y+=e.vy*.25,e.y>n-14&&(e.y=n-14,e.vy=Math.min(0,e.vy)),e.y<14&&(e.y=14,e.vy=Math.max(0,e.vy))}}function dF(e,t){return e<Q.arret?t*gt((e-Jr)/(Q.arret-Jr)):e<Wo?t-7:Math.max(.01,(t-7)*(1-gt((e-Wo)/Q.retrait)))}function hF(e,t,n,o,r,s){if(t<Q.accroche||t>=Wo)return null;if(t<wi){const i=r-e.vuX,a=s-e.vuY,c=Math.hypot(i,a)||1;return[e.vuX+i/c*5,e.vuY+a/c*5]}return[n/3,o/2-5-3*gt((t-wi)/Q.formation)]}function pF(e,t,n,o,r,s){if(t<Jr)return;const{qx:i,qy:a,qxAvant:c,qyAvant:u}=e;e.nee||(i.fill(r),c.fill(r),a.fill(s),u.fill(s),e.nee=!0);const f=Q.queue*e.e,d=dF(t,f)/(Qt-1),h=hF(e,t,n,o,r,s);for(let p=1;p<Qt;p++){const m=(be(i,p)-be(c,p))*.985,g=(be(a,p)-be(u,p))*.985;c[p]=be(i,p),u[p]=be(a,p),i[p]=be(i,p)+m,a[p]=be(a,p)+g+.12}if(t>=Q.arret-4&&t<Q.accroche){const p=e.xBille+10*Math.sin(t/7),m=Math.max(s+f*.82,o+14*e.e);for(let g=Qt-7;g<Qt;g++){const y=(g-(Qt-8))/7;i[g]=be(i,g)+z((p-be(i,g))*.05,-3,3)*y,a[g]=be(a,g)+z((m-be(a,g))*.05,-3,3)*y}}if(i[0]=r,a[0]=s,h)i[Qt-1]=h[0],a[Qt-1]=h[1];else for(let p=1;p<Qt-1;p++)i[p]=be(i,p)+(be(i,p-1)+be(i,p+1)-2*be(i,p))*.3,a[p]=be(a,p)+(be(a,p-1)+be(a,p+1)-2*be(a,p))*.3;for(let p=0;p<24;p++)for(let m=0;m<Qt-1;m++){const g=be(i,m+1)-be(i,m),y=be(a,m+1)-be(a,m),b=Math.hypot(g,y)||1e-4,M=m===0?0:1,v=m+1===Qt-1&&h?0:1,A=M+v;if(!A)continue;const w=(b-d)/b/A;i[m]=be(i,m)+g*w*M,a[m]=be(a,m)+y*w*M,i[m+1]=be(i,m+1)-g*w*v,a[m+1]=be(a,m+1)-y*w*v}if(!(t<Wo))for(let p=1;p<Qt;p++){const m=be(i,p)-be(i,p-1),g=be(a,p)-be(a,p-1),y=Math.hypot(m,g)||1e-4;y<=d||(i[p]=be(i,p-1)+m/y*d,a[p]=be(a,p-1)+g/y*d)}}function U3(e,t,n){const o=z((t-Jr)/(Q.arret-Jr),0,1),r=n-Q.tenue*e.e;return aF([e.x0,e.y0-6*Q.gonfle],[e.x0-20,e.y0+110*e.e],[e.xBille+40,r-110*e.e],[e.xBille,r],1-(1-o**1.8)**2.2)}function V8(e,t,n){e.t++;const o=e.t;let r=0,s=0;o===Q.accroche&&(e.bx=be(e.qx,Qt-1),e.by=be(e.qy,Qt-1),e.bvx=0,e.bvy=3*e.e);let i=null;if(o<Jr){const g=gt((o-Q.detache)/Q.elan);e.y=e.y0-6*Q.gonfle*g,e.largeur=e.large0*(1+Q.gonfle*g)}else if(o<Q.arret-6){const[g,y]=U3(e,o,n),[b,M]=U3(e,o-1,n);e.vx=g-b,e.vy=y-M,e.x=g,e.y=y,e.vise=z(Math.atan2(e.vx,Math.max(.01,e.vy))*-.6,-.5,.5);const v=e.large0*(1+Q.gonfle);e.largeur=v+(Q.largeur-v)*gt((o-Jr)/(Q.arret-Jr))}else if(o<Hi){const g=uF(e,o,t,n);r=g.ecrase,s=g.effort,fF(e,o,n,g),e.largeur=Q.largeur}else e.chute??={x:e.x,y:e.y,rot:e.rot},i=G8(o-Hi,Q.feuille),e.x=e.chute.x+(i?.dx??0)-e.glisse,e.y=e.chute.y+(i?.dy??0),e.a=i?.a??0;const a=Q.masse*Q.pesanteur*e.e,c=o>=Q.accroche&&o<Wo,u=c?z((e.tension/a-1)*.12,-.1,.2):0;e.tire+=(u-e.tire)*.35;const f=gt((o-Vc)/Q.fane);e.sy=(1+e.tire+.16*s-.14*r)*(1+.04*s),e.sx=(1-.6*e.tire-.1*s+.14*r)*(1+.08*s)*(1-.1*f),o>=Vc&&o<Hi&&(e.largeur=Q.largeur*(1-.12*f));const d=z((o-Q.hisse)/(Tc-Q.hisse),0,1)*Q.coute;if(o<Vc?e.terni=d:o<Hi?e.terni=d+(.7-d)*f:e.terni=.7+.3*(i?.u??1),e.nee&&o>=Q.arret-6&&o<Hi){const g=-Math.atan2(be(e.qx,4)-be(e.qx,0),Math.max(1,be(e.qy,4)-be(e.qy,0)))*.7;e.vise+=(z(g,-.32,.32)-e.vise)*.2}e.rot=e.chute?e.chute.rot+(i?.rot??0):e.vise+Q.penche*f;const h=o>=Tc?gt((o-Tc)/(wi-Tc)):0;e.vuX=e.bx+(t/3-e.bx)*h,e.vuY=e.by+(n/2-e.by)*h;const p=e.largeur/Q.largeur;pF(e,o,t,n,e.x-Math.sin(e.rot)*Q.pointe*e.sy*p,e.y+Math.cos(e.rot)*Q.pointe*e.sy*p);const m=Math.abs(e.tension-e.tensionAvant)/e.e;e.tensionAvant=e.tension,e.vib=c?Math.max(e.vib*.92,Math.min(3.5,m*.9)):e.vib*.8,e.relais<0&&o>=Jr&&e.y>=Q.largeur*.75&&(e.relais=o)}function mF(e,t,n){return e.t<wi?[e.vuX,e.vuY]:[t/3,n/2+lF(e.t)]}const ht=ir;function mg(e,t,n){return Math.max(t,Math.min(n,e))}function gg(e){const t=mg(e,0,1);return t*t*(3-2*t)}function N3(e,t,n,o,r){const s=1-r,i=s*s*s,a=3*s*s*r,c=3*s*r*r,u=r*r*r;return[i*e[0]+a*t[0]+c*n[0]+u*o[0],i*e[1]+a*t[1]+c*n[1]+u*o[1]]}const gF=ht.dessous-ht.detache-ht.elan;function t2(e,t,n,o){const r=mg((e-ht.elan)/gF,0,1),s=r*r,i=[0,-6*ht.gonfle],a=[-20,110],c=[t+40,n-180],u=[t,n],[f,d]=N3(i,a,c,u,s),[h,p]=N3(i,a,c,u,Math.max(0,s-.03)),m=mg(Math.atan2(f-h,Math.max(.01,d-p))*-.6,-.5,.5),g=1+ht.gonfle+(o-1-ht.gonfle)*gg(r);return{dx:f,dy:d,rot:m,sx:g*(1-.08*r),sy:g*(1+.12*r),a:1,terni:0}}function yF(e,t,n,o){if(e<ht.elan){const m=gg(e/ht.elan),g=1+ht.gonfle*m;return{dx:0,dy:-6*ht.gonfle*m,rot:0,sx:g,sy:g,a:1,terni:0}}const r=ht.flanche-ht.detache;if(e<r)return t2(e,t,n,o);const s=t2(r,t,n,o),i=t2(r-1,t,n,o),a=m=>(1-.85**m)/.15,c=ht.tombeDernier-ht.detache,u=Math.min(e,c)-r,f=gg(u/(c-r)),d=(s.sx+s.sy)/2,h={dx:s.dx+(s.dx-i.dx)*a(u),dy:s.dy+(s.dy-i.dy)*a(u),rot:s.rot+ht.penche*f,sx:d*(1-.12*f)*(1-.1*f),sy:d*(1-.12*f),a:1,terni:.6*f};if(e<c)return h;const p=G8(e-c,ht.feuilleDernier);return p?{...h,dx:h.dx+p.dx,dy:h.dy+p.dy,rot:h.rot+p.rot,a:p.a,terni:.6+.4*p.u}:null}function bF(e){const t=l.porteur;if(!t)return null;const n=t.relais<0?0:(t.t-t.relais)/ht.relais;if(n>=1)return null;const o=t.largeur/e.large;return{dx:e.ox+t.x,dy:e.oy+t.y,rot:t.rot,sx:o*t.sx,sy:o*t.sy,a:1-n,terni:0}}function xF(e,t){if(ee())return;const n=D("tawLives")?.querySelectorAll(".heart"),o=D("tawCanvas"),r=n?.[n.length-l.lives-1],s=r?.getBoundingClientRect();if(!o||!r||!s||!(s.width>0)){e||(l.porteur=O3(l.width-30,-20,ht.largeur,t,l.width,l.height));return}const i=o.getBoundingClientRect(),a=s.left+s.width/2,c=s.top+s.height/2,u=r.classList.contains("rare");l.sauveur={x:s.left,y:s.top,cx:i.left+t-a,cy:i.bottom+ht.sous-c,bas:i.bottom,porte:ht.largeur/s.width,ox:i.left-a,oy:i.top-c,large:s.width,age:0,dernier:e,...u?{rare:u}:{}},e||(l.porteur=O3(a-i.left,c-i.top,s.width,t,l.width,l.height))}let Mc=null;function vF(){const e=document.createElement("div");e.className="sauveur-cadre",e.setAttribute("aria-hidden","true");const t=document.createElement("span");t.className="g-lives coeur-sauveur";const n=document.createElement("span");return n.className="heart on",t.appendChild(n),e.appendChild(t),document.body.appendChild(e),e}function J8(e){return e.dernier?yF(e.age,e.cx,e.cy,e.porte):bF(e)}function W8(){const e=l.sauveur,t=e?J8(e):null;if(!e||!t){Mc?.remove(),Mc=null;return}Mc??=vF(),Mc.style.height=`${e.bas}px`;const n=Mc.firstElementChild,o=n.firstElementChild;o.classList.toggle("rare",e.rare===!0),o.style.filter=t.terni>0?`grayscale(${(.85*t.terni).toFixed(3)})`:"",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.opacity=t.a.toFixed(3),n.style.transform=`translate(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px) rotate(${t.rot.toFixed(4)}rad) scale(${t.sx.toFixed(3)}, ${t.sy.toFixed(3)})`}function MF(){const e=l.sauveur;e&&(e.age++,J8(e)||(l.sauveur=null));const t=l.porteur;t&&(l.dlLock||V8(t,l.width,l.height),t.t>Hs.feuille&&(t.glisse+=Vh.derive*l.currentSpeed*l.slowMul*l.tnScroll),t.t>=Hs.fin&&(l.porteur=null)),(Mc||l.sauveur)&&W8()}function wF(){l.sauveur=null,l.porteur=null,W8()}const I0=["flottant","porte","couloir","serie","bombe","retour","fenteRecule","gigogne","muette","carree","fenteFonce","carreeGigogne","carreeMuette"],Q3=[{a:0,parts:{flottant:90.95,porte:9.05}},{a:14,parts:{flottant:77.43,couloir:13.52,porte:9.05}},{a:15,parts:{flottant:73.43,couloir:15.36,porte:10.21,serie:1}},{a:25,parts:{flottant:60.76,couloir:14.87,porte:9.93,serie:1,bombe:13.44}},{a:30,parts:{flottant:42.78,retour:19.53,couloir:14.38,porte:9.75,serie:1,bombe:12.56}},{a:45,parts:{flottant:33.89,retour:19.12,couloir:14.01,fenteRecule:10.44,porte:9.63,serie:1,bombe:11.91}},{a:60,parts:{flottant:27.3,retour:18.8,couloir:13.6,fenteRecule:8.4,porte:9.55,serie:1,bombe:11.11,gigogne:10.24}},{a:72,parts:{flottant:26.79,retour:17.98,couloir:13.31,fenteRecule:7.86,porte:9.49,serie:1,bombe:10.56,gigogne:9.69,muette:3.32}},{a:85,parts:{flottant:26.28,retour:17.05,couloir:12.97,fenteRecule:7.26,porte:9.44,serie:1,bombe:9.95,gigogne:9.08,muette:3.31,carree:3.66}},{a:100,parts:{flottant:25.7,retour:16.12,couloir:12.62,fenteRecule:6.64,fenteFonce:3.77,porte:9.4,serie:1,bombe:9.32,gigogne:8.47,muette:3.31,carree:3.65}},{a:115,parts:{flottant:24.88,retour:14.76,couloir:12.11,fenteRecule:5.73,fenteFonce:3.76,porte:9.37,serie:1,bombe:8.42,gigogne:7.55,muette:3.3,carree:3.65,carreeGigogne:5.47}},{a:130,parts:{flottant:25.55,retour:13.08,couloir:11.49,fenteRecule:4.63,fenteFonce:3.61,porte:9.29,serie:.94,bombe:7.31,gigogne:6.44,muette:3.16,carree:3.5,carreeGigogne:5.32,carreeMuette:5.68}}];function AF(e){let t=Q3[0]?.parts??{};for(const n of Q3)e>=n.a&&(t=n.parts);return t}function CF(e,t){const n=I0.reduce((r,s)=>r+(t[s]??0),0);let o=0;for(const r of I0){const s=t[r]??0;if(r===e)return[o/n,(o+s)/n];o+=s}return[1,1]}function j3(e,t){const n=I0.reduce((s,i)=>s+(t[i]??0),0);if(n<=0)return"flottant";let o=0,r="flottant";for(const s of I0){const i=t[s]??0;if(!(i<=0)&&(o+=i/n,r=s,e<o))return s}return r}const n2=e=>e==="couloir"||e==="fenteRecule"||e==="fenteFonce",G3=e=>e==="porte"||e==="serie";function Op(){return Math.max(l.currentSpeed,l.targetSpeed,.5)*l.bouVit}function H8(e){return Math.max(0,e-Lt)/2}function kF(e,t){return Math.max(0,e)*ii*Kb.allure+H8(t)}function LF(e,t){return Math.max(0,e-H8(t))/(ii*Kb.allure)}function EF(e){return e==="haut"?"bas":"haut"}function yg(e){const t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}function SF(e,t){const n=l.dernierFendu;if(l.dernierFendu=!1,t===null||l.couloirsPassed<Xe.apres||n)return!1;l.dernierFendu=!0;const o=Fe()<.5?"haut":"bas",r=t===1?Wn(Xe.distMin,Xe.distMax):Wn(Xe.foncerMin,Xe.foncerMax);return e.fente={etat:"attente",t:0,cote:o,dist:r,sens:t},!0}function PF(e,t){if(e.x-t.dist<=l.birdX+Lt+Xe.gardeFonce)return!1;const n=e.x-t.dist-Xe.libre;for(const o of l.obs){if(o===e||o.dead||o.t!=="couloir")continue;const r=o.w??me;if(o.x<e.x&&o.x+r>n)return!1}return!0}function TF(e,t){const n=e.x+(e.w??me),o=e.cy??0;let r=1/0;for(const s of l.obs){if(s===e||s.dead||s.t!=="couloir"&&s.t!=="gate"||s.x<=e.x)continue;const i=s.x-n;r=Math.min(r,i-Xe.libre);const a=(s.cy??0)-o;if(t.cote==="haut"?a>=0:a<=0)continue;const c=LF(Math.abs(a),(s.gap??0)/2);r=Math.min(r,i-2*Lt-c*Op())}return r}function z3(e,t){return t.sens===-1&&!PF(e,t)&&(t.sens=1,t.dist=Wn(Xe.distMin,Xe.distMax)),t.sens===-1?!0:(t.dist=Math.min(t.dist,TF(e,t)),t.dist>=Xe.reculMin)}function DF(e){const t=e.fente;return t?.etat!=="recul"||t.sens===-1?e.x:e.x+(1-yg(t.t/Xe.recul))*t.dist}function V3(e){return e.x>l.birdX+Lt+Xe.garde}function J3(){return!l.injecting&&l.tnPhase==="none"}function BF(e,t){const n=e.w??me,o=(e.cy??0)+(t==="haut"?-1:1)*(e.gap??0)/2;for(let r=0;r<Xe.eclats;r++){const s=Math.random()*Math.PI*2,i=.6+Math.random()*1.6;l.eclatsFente.push({x:e.x+Math.random()*n,y:o,vx:Math.cos(s)*i,vy:Math.sin(s)*i,life:Xe.eclatVie})}}function RF(e,t,n){n.push({t:"couloir",x:e.x,w:e.w??me,cy:e.cy??0,gap:e.gap??0,pan:t.cote,passe:!0,pvx:e.x,pvy:e.cy??0,fente:{...t,etat:"recul",t:0}}),e.pan=EF(t.cote),t.etat="fini",BF(e,t.cote)}function FF(){const e=[];for(const t of l.obs){const n=t.fente;if(!(!n||t.dead||t.t!=="couloir"||n.etat==="fini"))if(n.etat==="attente"){const o=t.w??me,r=n.sens===-1?Xe.declicFonce:Xe.declic;if(t.x+o/2>l.width*r)continue;J3()&&V3(t)&&z3(t,n)?(n.etat="presage",n.t=0):n.etat="fini"}else if(n.etat==="presage"){if(n.t+=l.slowMul,n.t<Xe.presage)continue;J3()&&V3(t)&&z3(t,n)?RF(t,n,e):n.etat="fini"}else{const o=yg(n.t/Xe.recul);n.t=Math.min(Xe.recul,n.t+l.slowMul),t.x+=(yg(n.t/Xe.recul)-o)*n.dist*(n.sens??1),n.t>=Xe.recul&&(n.etat="fini")}}for(const t of e)l.obs.push(t);for(const t of l.eclatsFente)t.x+=t.vx*l.slowMul-l.currentSpeed*l.slowMul,t.y+=t.vy*l.slowMul,t.vx*=.94,t.vy*=.94,t.life-=l.slowMul;l.eclatsFente=l.eclatsFente.filter(t=>t.life>0)}const bg=["dot","square","diamond","bar"];function Y8(e,t){const n=bg[Fe()*bg.length|0];if(n==="bar"){const o=Wn(22,50),r=Wn(8,16);return Fe()<.5?{t:n,x:l.width,y:e,w:o,h:r}:{t:n,x:l.width,y:e,w:r,h:o}}return{t:n,x:l.width,y:e,s:t}}function $F(e=!1){const t=8+Math.min(8,l.progress*.015)+Fe()*12,n=22,o=Y8(n+Fe()*(l.height-2*n),t);_F(o,n),e&&(o.ar=!0,o.phase="forward",o.vy=0,o.stuckFrames=0,o.lastX=l.width,o.pauseLeft=0),l.obs.push(o)}function IF(e,t){const{width:n,height:o}=l,r=Op();let s=null,i=0;for(const g of l.obs){if(g.dead||g.t!=="couloir"&&g.t!=="gate"||g.x+(g.w??me)<=l.birdX-Lt)continue;const y=DF(g);(!s||y>i)&&(s=g,i=y)}const a=Math.max(0,n-(l.birdX+Lt))/r,c=s?Math.max(0,i+(s.w??me)-(l.birdX-Lt))/r:0,u=a-Math.max(Kb.reaction,c),f=s?s.cy??o/2:l.birdY,d=kF(u,e),h=Math.max(t,f-d),p=Math.min(o-t,f+d);if(h<=p)return[h,p];const m=z(f,t,o-t);return[m,m]}function xg(e,t,n,o){let r=[[t,n]];for(const[c,u]of o){const f=[];for(const[d,h]of r){if(u<=d||c>=h){f.push([d,h]);continue}c>=d&&f.push([d,c]),u<=h&&f.push([u,h])}r=f}if(!r.length)return null;const s=r.reduce((c,[u,f])=>c+(f-u),0);let i=e*s;for(const[c,u]of r){if(i<=u-c)return c+i;i-=u-c}const a=r[r.length-1];return a?a[1]:null}function X8(e){return!e.dead&&!e.bouncy&&bg.includes(e.t)}function qF(e,t,n){const o=ng.garde;return n>e.x-o&&t<e.x+(e.w??me)+o}function _F(e,t){const[n,o,r,s]=ha(e),i=(s-o)/2,a=[];for(const m of l.obs){if(m.dead||m.t!=="couloir"&&m.t!=="gate"||!qF(m,n,r))continue;const g=m.cy??0,y=m.gap??0;a.push([g-y/2-i-Lt,g+y/2+i+Lt])}const c=F0()<rg.jusqua?OF():[];if(!a.length&&!c.length)return;const u=l.height,f=rg.ecart*u,d=((e.y??0)-t)/(u-2*t),h=c.map(m=>[m-f,m+f]),p=xg(d,t,u-t,[...a,...h])??xg(d,t,u-t,a);p!==null&&(e.y=p)}function OF(){const e=[];for(let t=l.obs.length-1;t>=0&&e.length<rg.voisins;t--){const n=l.obs[t];!n||!X8(n)||n.x<=l.birdX||e.push(n.y??0)}return e}function vg(e,t){const[n,o]=IF(e,t),r=Fe(),s=l.width,i=l.obs.filter(u=>{if(!X8(u))return!1;const[f,,d]=ha(u);return d>s-ng.garde&&f<s+me+ng.garde}),a=i.map(u=>{const[,f,,d]=ha(u);return[f-e-Lt,d+e+Lt]}),c=xg(r,n,o,a)??n+r*(o-n);for(const u of i){const[,f,,d]=ha(u);if(d<=c-e-Lt||f>=c+e+Lt)continue;const h=c-e-Lt-d,p=c+e+Lt-f,m=f+h>=0,g=d+p<=l.height;u.y=(u.y??0)+(m&&(!g||-h<=p)?h:p)}return c}function UF(e=null){const t=z(l.currentGap+(Fe()-.5)*20,60,180),o=vg(t/2,t/2+8),r={t:"couloir",x:l.width,w:me,cy:o,gap:t},s=SF(r,e);return l.obs.push(r),s}function NF(e=!1){const{width:t,height:n}=l,o=8;if(e){const c={ok:0,total:3},u=110;let f=null;for(let d=0;d<3;d++){const h=Wn(50,100),m=h/2+20,g=f===null?vg(h/2,m+o):z(f+(Fe()<.5?-1:1)*Wn(30,60),m+o,n-m-o);f=g,l.obs.push({t:"gate",x:t+d*u,w:me,cy:g,gap:h,half:m,scored:!1,flash:0,series:c,sLast:d===2})}l.porteCD=JD,l.serieCD=WD;return}let r=130-Math.min(70,l.progress*.05)-Fe()*55;r=z(r,40,130);const i=r/2+20,a=vg(r/2,i+o);l.obs.push({t:"gate",x:t,w:me,cy:a,gap:r,half:i,scored:!1,flash:0})}const K8=2;function Z8(){const e=z(eC(40),50,110),t=Math.max(40,e-60);return Wn(t,e)}function eC(e){return(l.width-(l.birdX+e))/Op()-K8}function W3(e,t){return Math.max(1,Math.min(Wn(45,90),tC(e,t)))}function tC(e,t){const n=Op()+Math.max(0,-t);return(e-(l.birdX+40))/n-K8}function nC(e){const t=Math.max(1,tC(e.x,e.vx0??0));e.fuse=Math.min(e.fuse??0,(e.life??0)+t)}function oC(e,t){const n=e+Fe()*(l.height-2*e);return t?t.hauteur(n,e):n}function ih(e="simple",t){const{dirs:o}=t1("bomb");l.obs.push({t:"bomb",x:l.width,y:oC(22,t),life:0,fuse:t?t.meche():Z8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function ah(e="simple",t){const{dirs:o}=t1("bombsq");l.obs.push({t:"bombsq",x:l.width,y:oC(30,t),life:0,fuse:t?t.meche():Z8(),nested:e==="gigogne",dirs:o,muet:e==="muette"})}function H3(e=!1){l.obs.push({t:"heart",x:l.width,y:22+Fe()*(l.height-44),s:e?h3*nn.taille:h3,...e?{rare:!0,battu:0}:{}})}function QF(){const e=me+10,{relic:t,braise:n,width:o}=l;if(t&&t.x>o-t.s-e||n&&n.x>o-n.s-e)return!0;for(const r of l.obs)if(!(r.dead||r.t!=="couloir"&&r.t!=="gate")&&r.x>o-e)return!0;return!1}const o2=.02,jF=.03*nn.part;function GF(){return l.coups!==l.coupsVus&&(l.coupsVus=l.coups,l.coeurApres=F0()+HD),F0()<l.coeurApres}function zF(){Bi("decor");const e=Fe(),t=GF();if(e<o2)return l.lives<co&&!t?H3():l.lives===co&&e<jF&&C8("coeurRare")?H3(!0):K3(X3(e/o2));K3(X3(rC(e,o2,1)))}function rC(e,t,n){return n>t?Math.min(.999999,Math.max(0,(e-t)/(n-t))):0}const Y3=3;function X3(e){const t=AF(F0()),n=j3(e,t),o=l.couloirCD<=0?l.mursDus.shift():void 0;if(o)return n2(n)&&l.mursDus.length<Y3&&l.mursDus.push(n),o;const r=u=>u==="serie"&&l.serieCD>0;if(l.porteDue&&l.porteCD<=0){const u=l.porteDue;return l.porteDue=G3(n)&&!r(n)?n:null,u}const s=u=>n2(u)&&l.couloirCD>0||G3(u)&&l.porteCD>0||r(u);if(!s(n))return n;n2(n)?l.mursDus.length<Y3&&l.mursDus.push(n):r(n)||(l.porteDue??=n);const i={};for(const u of I0)!s(u)&&t[u]&&(i[u]=t[u]);const[a,c]=CF(n,t);return j3(rC(e,a,c),i)}function K3(e){switch(e){case"flottant":case"retour":return $F(e==="retour");case"porte":case"serie":return NF(e==="serie");case"couloir":case"fenteRecule":case"fenteFonce":{let t=e==="fenteRecule"?1:e==="fenteFonce"?-1:null;t===null&&(t=l.fenteDue);const n=UF(t);t!==null&&(l.fenteDue=n?null:t),l.couloirCD=70;return}case"bombe":return ih("simple");case"gigogne":return ih("gigogne");case"muette":return ih("muette");case"carree":return ah("simple");case"carreeGigogne":return ah("gigogne");case"carreeMuette":return ah("muette")}}function VF(e){const{tn:t}=l;if(!t)return;Bi("afflux");const n=26,o=n+Fe()*(l.height-2*n),r=Y8(o,e*Wn(.31,.69));r.x=l.width+e*.8,r.bouncy=!0,r.amort=.995,r.tnAff=1;const s=t.x-r.x,i=t.y-(r.y??o),a=(Fe()<.5?-1:1)*Wn(.42,.84),c=Math.atan2(i,s)+a,u=Wn(1.9,3.6);r.vx0=Math.cos(c)*u,r.vy0=Math.sin(c)*u,l.obs.push(r)}function Mg(e){return e.trem!==void 0}function Ax(e,t=Er){const n=Mg(e),o=n?t.affoleVitesse:1,r=n?t.affoleEcart:1,s=e.s*.75,i=e.s*t.portee,a=[];for(let c=0;c<t.motes;c++){const u=(e.bob*.1*o+c/t.motes)%1,f=s+(i-s)*(1-u)*r,d=e.bob*.35*o+u*1.4+c*Math.PI*2/t.motes;a.push({x:e.x+Math.cos(d)*f,y:e.y+Math.sin(d)*f,a:Math.sin(u*Math.PI)*t.motesOpacite,d:t.motesTaille*(.55+.45*(1-u))})}return a}function sC(e,t=Er){const n=t.ampl*(.5+.5*e/Math.max(1,t.tremble));return{dx:n*Math.sin(e*2.9),dy:n*Math.cos(e*3.7+1)}}function ch(e,t=Ea,n=Er){const o=Math.min(1,Math.max(0,e)/n.terniT),r=n.gris*o,s=i=>{const a=parseInt(t.slice(i,i+2),16),c=parseInt(Ye.slice(i,i+2),16);return Math.round(a+(c-a)*r).toString(16).toUpperCase().padStart(2,"0")};return{couleur:`#${s(1)}${s(3)}${s(5)}`,alpha:1-(1-n.terniOpacite)*o}}function iC(e,t=Er,n=Ea){for(const o of Ax(e,t)){const r=o.x-e.x,s=o.y-e.y,i=Math.hypot(r,s)||1,a=t.rejet*(.8+Math.random()*.4);l.motesRejetees.push({x:o.x,y:o.y,vx:r/i*a,vy:s/i*a,a:Math.max(o.a,t.motesOpacite*.6),d:o.d,teinte:n,trainee:t.rejetTrainee,vie:t.rejetVie,age:0})}t.onde>0&&l.ondes.push({x:e.x,y:e.y,r0:e.s*t.ondeDepart,s:e.s,teinte:n,a:t.onde,portee:t.ondePortee,vie:t.ondeVie,age:0})}const JF=Math.max(Er.terniT,pr.terniT);function WF(){const e=l.currentSpeed*l.slowMul*l.tnScroll;if(l.motesRejetees.length){for(const t of l.motesRejetees)t.x+=t.vx-e,t.y+=t.vy,t.vx*=t.trainee,t.vy*=t.trainee,t.age++;l.motesRejetees=l.motesRejetees.filter(t=>t.age<t.vie)}if(l.ondes.length){for(const t of l.ondes)t.x-=e,t.age++;l.ondes=l.ondes.filter(t=>t.age<t.vie)}for(const t of l.obs)t.terni!==void 0&&t.terni<JF&&t.terni++}const HF=[1,1.5,2];let Up=1;function Mie(){return Up}function wie(e){HF.includes(e)&&(Up=e)}function aC(e){return e*Up}function YF(e){return e/Math.sqrt(Up)}let cC=Ue.echos;function XF(){return cC}function Aie(e){cC=e}const KF={onde:!1,traine:!1,tour:!0,surLeVol:!0,desLaMontee:!0};let wg={...KF};function lC(){return wg}function Cie(e){wg={...wg,...e}}function Re(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const uC=4,Jc=512,oo=96,fC=1.5,Z3=[[2,1],[3,.7],[5,.45],[8,.3],[13,.2]],ZF=7,e$=9.4,dC=.9,hC=1.6,e5=Math.PI*2,Np=eB;function t$(e,t){const n=Math.abs(e)+Math.abs(t);if(n===0)return 0;const o=e/n,r=t>=0?1-o:3+o;return r>=4?0:r}function n$(e){const t=e<2?1-e:e-3,n=(e<2?1:-1)*(1-Math.abs(t));return Math.atan2(n,t)}const o$=1+Np.irregulier*(dC+hC),t5=new Map;function r$(e){let t=t5.get(e);if(t)return t;t=new Float32Array(Jc*oo);const n=Z3.map(([s,i],a)=>({m:s,a:i,p:Re(7,e,a,0)*e5,w:(Re(7,e,a,1)-.5)*e$})),o=Z3.reduce((s,[,i])=>s+i,0),r=Array.from({length:ZF},(s,i)=>({th:Re(7,e,10+i,0)*e5,l:.12+Re(7,e,10+i,1)*.25,u0:Re(7,e,10+i,2),ul:.25+Re(7,e,10+i,3)*.4}));for(let s=0;s<Jc;s++){const i=n$(s/Jc*4);for(let a=0;a<oo;a++){const c=a/(oo-1)*fC;let u=0;for(const d of n)u+=d.a*Math.sin(d.m*i+d.p+d.w*c);let f=0;for(const d of r){const h=Math.atan2(Math.sin(i-d.th),Math.cos(i-d.th));f=Math.max(f,Math.exp(-((h/d.l)**2))*Math.exp(-(((c-d.u0)/d.ul)**2)))}t[s*oo+a]=1+Np.irregulier*(dC*u/o+hC*f)}}return t5.set(e,t),t}function s$(e,t,n,o){const r=r$(e),s=t$(t,n)/4*Jc,i=Math.min(oo-1.001,Math.max(0,o/fC*(oo-1))),a=Math.floor(s)%Jc,c=(a+1)%Jc,u=Math.floor(i),f=s-Math.floor(s),d=i-u,h=r[a*oo+u]+(r[c*oo+u]-r[a*oo+u])*f,p=r[a*oo+u+1]+(r[c*oo+u+1]-r[a*oo+u+1])*f;return h+(p-h)*d}function i$(e,t,n,o){return Math.min(1,pC(e,t,n,o))**(1/Np.lent)}function pC(e,t,n,o){const r=Math.sqrt(e*e+t*t);return r<=0?0:r/(s$(o,e,t,r/n)*n)}function a$(e,t){return Math.min(1,Math.max(0,e)/(o$*t))**(1/Np.lent)}const c$=32,q0=4,Ge=Math.round(Ue.de/q),l$=Math.round(Ue.fin/q)-Ge,Ys=(()=>{const e=Ue.accelere,t=Math.max(q,e.fin-Ge*q),n=l$*q,o=Math.LN2/e.doublement,r=c=>Ue.elan.part*-Math.expm1(-c/Ue.elan.duree),s=Math.max(0,(n*(1-r(t))-t)/(Math.expm1(o*t)/o-t)),i=c=>(c+s*(Math.expm1(o*c)/o-c))/n+r(c),a=[0];for(let c=1;;c++){const u=i(c*q);if(a.push(Math.min(1,u)),u>=1)break}return Float64Array.from(a)})();function mC(e){const t=Math.min(1,Math.max(0,e));let n=0,o=Ys.length-1;for(;o-n>1;){const i=n+o>>1;Ys[i]<=t?n=i:o=i}const r=Ys[n],s=Ys[o];return n+(s>r?Math.min(1,(t-r)/(s-r)):0)}function u$(e){const t=e-Ge;if(t<=0)return 0;const n=Ys.length-1;if(t>=n)return 1;const o=Math.floor(t);return Ys[o]+(Ys[o+1]-Ys[o])*(t-o)}function gC(e){return Ge+Math.round(mC(e))}function f$(e){return Ge+Math.floor(mC(e)-1e-6)}function mr(){return gC(1)}const yC=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function bC(e){return Ue.pas*e/375}function xC(e,t,n,o,r){const s=e>0&&e<n?(Re(q0,e,t,0)-.5)*Ue.bouge*r:0,i=t>0&&t<o?(Re(q0,e,t,1)-.5)*Ue.bouge*r:0;return[e*r+s,t*r+i]}function d$(e,t,n){return Math.max(Math.hypot(n.x,n.y),Math.hypot(e-n.x,n.y),Math.hypot(n.x,t-n.y),Math.hypot(e-n.x,t-n.y),1)}const du=new Map;function Cx(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=du.get(o);if(r!==void 0)return r;let s=d$(e,t,n);for(let i=0;i<3;i++){let a=0;const c=(u,f)=>{a=Math.max(a,pC(u-n.x,f-n.y,s,uC))};for(let u=0;u<=120;u++){const f=u/120;c(f*e,0),c(f*e,t),c(0,f*t),c(e,f*t)}for(let u=1;u<40;u++)for(let f=1;f<24;f++)c(u/40*e,f/24*t);a>0&&(s*=a)}return du.size>=4&&du.delete(du.keys().next().value),du.set(o,s),s}function n5(e,t,n){const o=Math.min(1,e/Ue.elan.part),r=Ue.proche*e+(1-Ue.proche)*o*Re(q0,t,n,2);return gC(r)}function kx(e){return Mt.point.coeur*e/ne.ecranRef}function o5(e,t,n,o,r,s,i,a){const c=e.ny,u=Math.min(t,n+r),f=Math.min(c,o+r),d=n*(c+1)+o,h=u*(c+1)+o,p=(e.sx[d]+e.sx[h]+e.sx[h+f-o]+e.sx[d+f-o])/4,m=(e.sy[d]+e.sy[h]+e.sy[h+f-o]+e.sy[d+f-o])/4,g=p-s.x,y=m-s.y,b=Math.hypot(g,y),M=b>a?(b-a)/b:0;return i$(g*M,y*M,i,uC)}function*vC(e,t,n,o,r,s,i=1/0){const a=e.ny,c=Ue.bloc;for(let u=0;u<t;u+=c){u&&u/c%i===0&&(yield);for(let f=0;f<a;f+=c){const d=o5(e,t,u,f,c,n,o,r);if(d>=Ue.morceaux){const h=n5(d,u,f);for(let p=u;p<Math.min(t,u+c);p++)for(let m=f;m<Math.min(a,f+c);m++)s(p,m,h,p===u&&m===f?c:0);continue}for(let h=u;h<Math.min(t,u+c);h++)for(let p=f;p<Math.min(a,f+c);p++)s(h,p,n5(o5(e,t,h,p,1,n,o,r),h,p),1)}}}function h$(e){for(;;){const t=e.next();if(t.done)return t.value}}const hu=new Map,p$=4;function m$(e,t,n){const o=`${e}|${t}|${n.x}|${n.y}`,r=hu.get(o);if(r)return r;const s=bC(t),i=Math.max(1,Math.ceil(e/s)),a=Math.max(1,Math.ceil(t/s)),c=Cx(e,t,n),u=new Float64Array((i+1)*(a+1)),f=new Float64Array((i+1)*(a+1));for(let p=0;p<=i;p++)for(let m=0;m<=a;m++){const[g,y]=xC(p,m,i,a,s);u[p*(a+1)+m]=g,f[p*(a+1)+m]=y}const d=new Int32Array(i*a);h$(vC({ny:a,sx:u,sy:f},i,n,c,kx(t),(p,m,g)=>{d[m*i+p]=g}));const h={pas:s,nx:i,ny:a,tb:d};return hu.size>=p$&&hu.delete(hu.keys().next().value),hu.set(o,h),h}function g$(e,t,n){const o=Math.max(0,Math.min(e.nx-1,Math.floor(t/e.pas)));return Math.max(0,Math.min(e.ny-1,Math.floor(n/e.pas)))*e.nx+o}function y$(e,t,n,o,r,s=!1){const i=m$(n,o,r),a=g$(i,e,t);if(!s)return i.tb[a];const c=a%i.nx,u=(a-c)/i.nx;let f=1/0;for(let d=Math.max(0,c-1);d<=Math.min(i.nx-1,c+1);d++)for(let h=Math.max(0,u-1);h<=Math.min(i.ny-1,u+1);h++)f=Math.min(f,i.tb[h*i.nx+d]);return f}function*b$(e,t,n,o,r,s=2e3){const i=bC(t),a=Math.max(1,Math.ceil(e/i)),c=Math.max(1,Math.ceil(t/i)),u=a*c,f=new Float32Array((a+1)*(c+1)),d=new Float32Array((a+1)*(c+1)),h=Math.max(1,Math.floor(s/(c+1)));for(let k=0;k<=a;k++){k&&k%h===0&&(yield);for(let P=0;P<=c;P++){const[S,T]=xC(k,P,a,c,i);f[k*(c+1)+P]=S,d[k*(c+1)+P]=T}}const p=Ge,m=mr()-p,g=Cx(e,t,n),y=new Int32Array(u),b=new Uint8Array(u);yield*vC({ny:c,sx:f,sy:d},a,n,g,kx(t),(k,P,S,T)=>{y[k*c+P]=S,b[k*c+P]=T},Math.max(1,Math.floor(s/(Ue.bloc*c))));const M=new Uint8Array(u),v=Math.min(1,r);let A=p;for(let k=0;k<u;k++){k&&k%s===0&&(yield);const P=Math.floor(k/c),S=k-P*c,T=P*(c+1)+S,F=(P+1)*(c+1)+S,B=(f[T]+f[F]+f[F+1]+f[T+1])/4;(d[T]+d[F]+d[F+1]+d[T+1])/4;const $=y[k];if(b[k]){const I=b[k]===1?v*Ue.envolFin:v;M[k]=Re(q0,P,S,3)<I?1:0}S===c-1&&Math.abs(B-e/2)<c$+i&&(A=Math.max(A,$))}const w=new Int32Array(m+2);for(let k=0;k<u;k++)w[y[k]-p+1]++;for(let k=1;k<w.length;k++)w[k]+=w[k-1];const L=w.slice(0,m+1),E=new Uint32Array(u);for(let k=0;k<u;k++)E[L[y[k]-p]++]=k;return{W:e,H:t,pas:i,nx:a,ny:c,sx:f,sy:d,tb:y,envol:M,bloc:b,ordre:E,debut:w,basFini:A}}function MC(e,t,n){const o=Math.floor(t/e.ny),r=t-o*e.ny,s=o*(e.ny+1)+r,i=(o+1)*(e.ny+1)+r;n[0]=e.sx[s],n[1]=e.sy[s],n[2]=e.sx[i],n[3]=e.sy[i],n[4]=e.sx[i+1],n[5]=e.sy[i+1],n[6]=e.sx[s+1],n[7]=e.sy[s+1]}function x$(e,t,n){const o=e.bloc[t]||1,r=Math.floor(t/e.ny),s=t-r*e.ny,i=Math.min(e.nx,r+o),a=Math.min(e.ny,s+o),c=r*(e.ny+1)+s,u=i*(e.ny+1)+s,f=a-s;n[0]=e.sx[c],n[1]=e.sy[c],n[2]=e.sx[u],n[3]=e.sy[u],n[4]=e.sx[u+f],n[5]=e.sy[u+f],n[6]=e.sx[c+f],n[7]=e.sy[c+f]}function v$(e,t,n){const o=e.debut.length-2,r=s=>Math.max(0,Math.min(o+1,Math.floor(s)-Ge+1));return{i0:e.debut[r(t)],i1:e.debut[r(n)]}}function M$(e,t){const n=Math.floor(t/e.ny);return Math.floor(Re(q0,n,t-n*e.ny,4)*4294967296)}function w$(e){if(e<Ge)return 0;const t=Math.max(Ue.lisere.min/q,Ue.lisere.part*(mr()-Ge));return yC((e-Ge)/t)}function wC(e){return e<Ge?0:yC((e-Ge)/(Ue.zephyr/q))}function A$(e,t){return t>=e.basFini}function C$(e,t){if(t.rs<=0&&t.rl<=0)return;const n=new Float32Array(8);for(let o=0;o<e.tb.length;o++){if(e.envol[o]||!e.bloc[o])continue;MC(e,o,n);const r=(n[0]+n[2]+n[4]+n[6])/4,s=(n[1]+n[3]+n[5]+n[7])/4,i=t.rs>0&&Math.hypot(r-t.sx,s-t.sy)<t.rs,a=t.rl>0&&Math.hypot(r-t.mx,s-t.my)<t.rl;(i||a)&&(e.envol[o]=1)}}const Wc=(e,t,n)=>Math.max(t,Math.min(n,e)),pu=(e,t,n)=>e+(t-e)*n,s1=e=>{const t=Wc(e,0,1);return t*t*(3-2*t)},gs=Math.round(ne.montee/q),AC=Math.round((ne.montee+ne.effondrement)/q);function k$(e){const t=1-ne.douceur,n=r=>r<t?r:r-(r-t)**2/(2*(1-t)),o=n(e)/n(1);return(Math.exp(ne.accel*o)-1)/(Math.exp(ne.accel)-1)}const r5=(()=>{const t=1-(1-(1-ne.douceur))/2;return ne.accel/(Math.expm1(ne.accel)*t)})(),L$=Math.round(Ue.de/q)*q/ne.montee,CC=1.3;function kC(e,t){const o=CC*(1-t)/((1-L$)*ne.montee)*Pa/Math.max(1e-6,e);return Wc((o-r5)/(1-r5),0,1)}function LC(e,t){return t*e+(1-t)*k$(e)}function E$(e,t){let n=0,o=1;for(let r=0;r<50;r++){const s=(n+o)/2;LC(s,t)<e?n=s:o=s}return(n+o)/2}const Pa=ne.effondrement+ne.entree;function S$(){const e=ne.seuil,t=ne.ecranRef,n=Uf({x:0,y:0,w:t*667/375,h:t}),o=Math.log(n/ne.rMontee),r=Math.log(e.r*n/ne.rMontee)/o,s=ne.montee+Pa,i=kC(o,Mt.point.coeur/ne.rMontee),a=Math.min(ne.montee+E$(r,i)*Pa,s-e.duree/2-e.marge),c=Math.round((e.duree/Math.sqrt(e.ralenti)-e.duree)/q);return{a:a-e.duree/2,milieu:a,duree:e.duree,horloge:e.duree+c*q,ajout:c}}const Ct=S$(),Sr=Math.round((ne.montee+Pa)/q)+Ct.ajout;function xt(e){const t=e*q;if(t<=Ct.a)return e;const n=t-Ct.a;if(n>=Ct.horloge)return e-Ct.ajout;const o=Ct.duree/Ct.horloge,r=Math.PI*n/Ct.horloge,s=Math.PI/2,i=r===s?s:r<s?Math.atan(Math.tan(r)/o):Math.PI+Math.atan(Math.tan(r)/o);return(Ct.a+Ct.duree*i/Math.PI)/q}const ic={milieu:Ct.milieu,b:Ct.a+Ct.duree};function P$(e){const t=xt(e)*q-Ct.a;return t>0&&t<Ct.duree?Math.sin(Math.PI*t/Ct.duree)**2:0}const Ja=Math.round((Ct.a+Ct.horloge/2)/q);function EC(e){const t=xt(e)*q;return 1-s1((t-(Ct.milieu-ne.seuil.eteint))/ne.seuil.eteint)}const Ag=Math.round(Ue.de/q);function SC(e){return s1((xt(e)*q-ne.montee)/Pa)}function T$(e){const t=xt(e)*q;if(t<ne.montee)return{phase:"montee",part:Math.max(0,t/ne.montee)};const n=t-ne.montee;if(n<ne.effondrement)return{phase:"effondrement",part:n/ne.effondrement};const o=n-ne.effondrement;return o<ne.entree?{phase:"entree",part:o/ne.entree}:{phase:"tube",part:0}}function Ho(e){const t=xt(e)*q;return{montee:Wc(t/ne.montee,0,1),effondrement:Wc((t-ne.montee)/ne.effondrement,0,1),entree:Wc((t-ne.montee-ne.effondrement)/ne.entree,0,1)}}function Uf(e,t={x:e.x+e.w/2,y:e.y+e.h/2}){const n=Math.max(Math.hypot(e.x-t.x,e.y-t.y),Math.hypot(e.x+e.w-t.x,e.y-t.y),Math.hypot(e.x-t.x,e.y+e.h-t.y),Math.hypot(e.x+e.w-t.x,e.y+e.h-t.y));return Math.max(Math.hypot(e.w,e.h)/2*1.1,n*1.02)}function D$(e,t,n){const o=Ho(e).montee,r=t.h/ne.ecranRef,s=ne.rMontee*r,i=Uf(t,n),a=Ho(Ag).montee;let c=e>=Ag?pu(Mt.point.coeur*r,s,((o-a)/(1-a))**CC):0;const u=Wc((xt(e)*q-ne.montee)/Pa,0,1);if(u>0){const g=Math.log(i/s);c=s*Math.exp(g*LC(u,kC(g,Mt.point.coeur/ne.rMontee)))}const f=s1(u$(e))**2,d=pu(t.x+t.w*ne.x,t.x+t.w/2,f),h=pu(t.y+t.h*ne.y,t.y+t.h/2,f),p=mr()*q,m=s1((xt(e)*q-p)/Math.max(q,ne.montee+Pa-p));return{x:pu(d,n.x,m),y:pu(h,n.y,m),r:c}}const Cg=qe.cadre,B$=(e,t,n)=>Math.max(t,Math.min(n,e)),Ed=(e,t,n)=>e+(t-e)*n,Hc=Ge,PC=Sr-Math.round(Cg.avance/q),TC=Sr-1,R$=1.5;function F$(e,t,n){const{x:o,y:r,w:s,h:i}=e,a=B$(t,0,Math.min(s,i)/2),c=[],u=(d,h,p,m)=>{const g=Math.max(1,Math.round(Math.hypot(p-d,m-h)/n));for(let y=0;y<g;y++)c.push({x0:Ed(d,p,y/g),y0:Ed(h,m,y/g),x1:Ed(d,p,(y+1)/g),y1:Ed(h,m,(y+1)/g),arc:null})},f=(d,h,p)=>{if(a<=0)return;const m=Math.max(1,Math.round(Math.PI*a/2/n));for(let g=0;g<m;g++){const y=p+g/m*Math.PI/2,b=p+(g+1)/m*Math.PI/2;c.push({x0:d+a*Math.cos(y),y0:h+a*Math.sin(y),x1:d+a*Math.cos(b),y1:h+a*Math.sin(b),arc:{cx:d,cy:h,r:a,a0:y,a1:b}})}};return u(o+a,r,o+s-a,r),f(o+s-a,r+a,-Math.PI/2),u(o+s,r+a,o+s,r+i-a),f(o+s-a,r+i-a,0),u(o+s-a,r+i,o+a,r+i),f(o+a,r+i-a,Math.PI/2),u(o,r+i-a,o,r+a),f(o+a,r+a,Math.PI),c}function $$(e){return{x:(e.x0+e.x1)/2,y:(e.y0+e.y1)/2}}function I$(e,t,n,o){return e.map((r,s)=>{const i=$$(r);return{...r,tb:Math.min(TC,o,Math.max(n,Math.round(t(i.x,i.y)))),vole:Re(5,s,0,1)<Math.min(1,Cg.envol*aC(Cg.densite))}})}function q$(e,t,n){if(!e.length)return t.slice();const o=i=>{const a=i.map(d=>Math.hypot(d.x1-d.x0,d.y1-d.y0)),c=a.reduce((d,h)=>d+h,0)||1,u=[];let f=0;for(const d of a)u.push((f+=d)/c);return u},r=o(e),s=o(t);return t.map((i,a)=>{const u=((a?s[a-1]:0)+s[a])/2;let f=0,d=r.length-1;for(;f<d;){const p=f+d>>1;r[p]<u?f=p+1:d=p}const h=e[f];return h.tb<n?{...i,tb:h.tb}:{...i,tb:Math.min(TC,Math.max(i.tb,n))}})}function _$(e,t){const n=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2,o=Math.atan2(e.y1-e.y0,e.x1-e.x0),r=Math.cos(o),s=Math.sin(o),i=t/2;return[-r*n-s*i,-s*n+r*i,r*n-s*i,s*n+r*i,r*n+s*i,s*n-r*i,-r*n+s*i,-s*n-r*i]}const $i=(e,t,n)=>Math.max(t,Math.min(n,e)),O$=(e,t,n)=>e+(t-e)*n,Vt=e=>{const t=$i(e,0,1);return t*t*(3-2*t)};function U$(e,t,n,o){const r=(s,i,a)=>3*s*a*(1-a)*(1-a)+3*i*a*a*(1-a)+a*a*a;return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,a=1;for(let c=0;c<28;c++){const u=(i+a)/2;r(e,n,u)<s?i=u:a=u}return r(t,o,(i+a)/2)}}const N$=U$(.2,.7,.3,1),li=xe.monts,_n=xe.zephyr,kg=li.traversee+li.descente,Lx=[0,1,2,3].map(e=>li.debut+e*li.ecart),Lg=_n.naissanceDebut,Eg=Lg+_n.naissanceDuree,Sg=Eg+_n.voyage,DC=Sg+_n.deroule,eu=DC+_n.plane,Q$=xe.ciel.debut+xe.ciel.duree,cr=Math.max(Lx[3]+kg+li.sechage,xe.bandeau.debut+xe.bandeau.echelon+xe.bandeau.fondu,xe.cadre.debut+xe.cadre.fondu,eu+.3,Q$+xe.page.lavage+xe.page.retardVrai),j$=$i(xe.reserve.extinction,eu,cr-.3),BC={main:eu},G$=Math.round(cr*60);function i1(e,t){const n=xe.ciel,o=t/375,r=-Math.max(24*o,n.ondulation*o+2),s=t+Math.max(24*o,(n.ondulation+n.perle+n.traine)*o+2),i=$i((e-n.debut)/n.duree,0,1),a=.7*i+.3*Vt(i);return{y:r+(s-r)*a,e:a}}function z$(e,t){const n=xe.ciel;let o=n.debut,r=n.debut+n.duree;if(i1(r,t).y<=e)return r;for(let s=0;s<40;s++){const i=(o+r)/2;i1(i,t).y<e?o=i:r=i}return r}function Ex(e,t,n,o){let r=Math.imul(e^739982445,695872825);return r=Math.imul(r^t+1663821227,2246822507),r=Math.imul(r^n+668265263,3266489909),r=Math.imul(r^o+374761393,2654435761),r^=r>>>16,r=Math.imul(r,2146121005),r^=r>>>15,r=Math.imul(r,2221713035),r^=r>>>16,(r>>>0)/4294967296}const a1=Math.PI*2,V$=a1*Ex(5,1,2,3),J$=a1*Ex(5,4,5,6);function W$(e,t){return xe.ciel.ondulation*t*(1/3*Math.sin(a1*e/(60*t)+V$)+2/3*Math.sin(a1*e/(220*t)+J$))}function RC(e){return Vt((e-xe.ciel.debut)/xe.ciel.duree)}function FC(e){return 1-RC(e)}function H$(e,t,n,o,r){const s=Lx[e];if(t<s)return null;const i=(t-s-kg)/li.sechage;if(i>=1-1e-9)return{sec:!0};const a=o-r+10*(o/375),c=$i((t-s)/kg,0,1),u=a*li.traversee/li.descente,f={D:(a+u)*(1-Math.pow(1-c,1.6)),K:u/n};return i<0?{sec:!1,front:f,mouille:1,brume:0,seche:!1}:{sec:!1,front:f,mouille:(1-i)*(1-i),brume:Vt(i),seche:!0}}function Y$(e,t){return $i((t-Lx[e])/.5,0,1)}function s5(e,t,n,o){const r=z$(t,n)+(o?xe.page.retardVrai:0);return $i((e-r)/xe.page.lavage,0,1)}function Pg(e){return 1-Vt((e-.15)/.4)}const X$=10.5;function K$(e){if(e>=cr)return null;const t=j$,n=1-Vt((e-t)/(.6*(cr-t))),o=1-Vt((e-(t+.3*(cr-t)))/(.7*(cr-t))),r=xe.reserve;return{lisere:r.lisere*o,liseA:o,fil:r.filAlpha*n}}function Z$(e,t,n,o,r=1){if(e<Lg)return null;const s=_n.naissanceRayon/X$,i=K$(e),a=n,c=Math.hypot(a.x-t.x,a.y-t.y),u={x:(t.x+a.x)/2,y:(t.y+a.y)/2-(_n.arc*c+20*r)},f=(p,m)=>{const g=a.x-p+.3*(a.x-u.x),y=a.y-m+.3*(a.y-u.y),b=Math.hypot(g,y)||1;return[g/b,y/b]},d={vol:!1,g:0,roule:1,alpha:1,reserve:i};if(e<Eg){const p=Vt((e-Lg)/_n.naissanceDuree),m=s*p;if(m<=.001)return null;const g=Vt(p);return{...d,x:t.x,y:t.y,echelle:m,peur:_n.peur,regard:f(t.x,t.y),reserve:i&&{lisere:i.lisere,liseA:i.liseA*g,fil:i.fil*g}}}if(e<Sg){const p=Vt((e-Eg)/_n.voyage),m=1-p,g=m*m*t.x+2*m*p*u.x+p*p*a.x,y=m*m*t.y+2*m*p*u.y+p*p*a.y;return{...d,x:g,y,echelle:O$(s,1,p),peur:_n.peur*(1-p),regard:f(g,y)}}if(e<DC){const p=(e-Sg)/_n.deroule,m=Vt(p),g=f(a.x,a.y);return{...d,x:a.x,y:a.y-_n.souffle*r*Math.sin(Math.PI*$i(p,0,1)),echelle:1,roule:1-m,g:m,peur:0,regard:[g[0]*(1-m),g[1]*(1-m)]}}const h=e<eu?a:o;return{...d,vol:!0,x:h.x,y:h.y,echelle:1,roule:0,g:1,peur:0,regard:[0,0]}}function eI(e,t,n){const o=Vt((e-.6)/.4);if(o<=0)return null;const r=1-Vt((e-(cr-.3))/.3),s=xe.reserve,i=e<eu?t:n;return{x:i.x,y:i.y,vol:!0,echelle:1,roule:0,g:1,peur:0,regard:[0,0],alpha:o,reserve:e>=cr?null:{lisere:s.lisere,liseA:r,fil:s.filAlpha*r}}}function tI(e,t,n,o=!1){const r=xe.bandeau;return o?n>=r.debut?1:0:N$((n-(r.debut+e*r.echelon/Math.max(1,t-1)))/r.fondu)}function $C(e,t=!1){const n=xe.cadre;return t?e>=n.debut?1:0:Vt((e-n.debut)/n.fondu)}function nI(e){return $i((e-eu)/xe.stick,0,1)}function oI(e){return e<xe.rampe?0:Vt((e-xe.rampe)/(cr-xe.rampe))}function rI(e){return 1-Vt((e-(cr-xe.pluie))/xe.pluie)}function ys(e=l){return e.gcPhase!=="none"}function ra(e=l){return e.gcPhase!=="none"&&e.gcPhase!=="montee"}function sI(e=l){return e.gcPhase==="montee"&&e.gcT>=Ag||e.gcPhase==="effondrement"||e.gcPhase==="entree"}function wr(e,t=l){const n=e.gc;return!!n&&(n.palitDes>=0&&t.gcT>=n.palitDes||n.avale>=0||n.cache>=0||n.eclats.length>0)}function bs(e=l){return e.gcPhase==="retour"?Math.max(0,e.gcRetour??0)*q:0}function Tg(e=l){return e.gcPhase==="retour"&&bs(e)>=BC.main}const r2=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function _0(e){const t=Ho(e),n=Ie.zephyr,o=Math.max(r2((t.montee-n.peurDe)/(1-n.peurDe))*n.peurMontee,r2(t.effondrement/n.peurEn));return o+(n.peurTube-o)*r2((t.entree-n.peurRetombe)/(1-n.peurRetombe))}function iI(e=l){switch(e.gcPhase){case"none":case"montee":return 1;case"retour":return oI(bs(e));case"effondrement":return 1-Ho(e.gcT).effondrement;default:return 0}}function rs(e=l){return e.gcPhase==="retour"?RC(bs(e)):e.gcPhase!=="effondrement"&&e.gcPhase!=="entree"?1:1-SC(e.gcT)}function aI(e=l,t=!1){switch(e.gcPhase){case"none":return!1;case"montee":return e.gcT>=Hc+qe.relais;case"retour":return $C(bs(e),t)<1;default:return!0}}function ml(e,t=l){return ra(t)||ys(t)&&t.gcPremier.coupe[e]}function cI(e,t=l){const n=t.gcPremier.depart[e];if(!ys(t)||n<0)return null;const o=(t.gcT-n)*q/qe.retraitEmbout;return Math.max(0,Math.min(1,1-o))}function gl(e,t){const n=Math.max(0,Math.min(1,t)),o=[1,3,5].map(s=>parseInt(et.slice(s,s+2),16)),r=e.map((s,i)=>Math.round(o[i]+(s-o[i])*n));return`rgb(${r[0]},${r[1]},${r[2]})`}function Qp(){return Math.min(l.width,l.height)}function zt(){return Qp()*rn.coeur/Zb}function lI(){return Qp()*.174}function Sx(){return Qp()*rn.portee/Zb}function i5(){return Qp()*rn.rupture/Zb}function uI(){return l.currentSpeed*(rn.vit/2.4)}function yl(e){const{tn:t,tnScroll:n}=l;if(!t)return n;const o=z((e-t.x)/lI(),0,1);return n+(1-n)*o}function ss(e){return!!e.ar&&!e.tnFree&&e.phase==="gone"}function fI(e,t,n){M8(e,t,n)}function IC(e,t,n){const o=Math.random()*6.2832,r=.7+Math.random()*1.8;return{t:Math.random()<.5?"dot":"square",x:e,y:t,s:n,bouncy:!0,amort:.96,vx0:Math.cos(o)*r,vy0:Math.sin(o)*r,tnDeb:1,tnTouche:1}}function Dg(e,t){const n=e.w??me,o=qf(e,l.height).map(([,i,,a])=>({y0:i,y1:a}));let r=0;for(const i of o)r+=Math.max(0,i.y1-i.y0);const s=11+(Math.random()*5|0);for(const i of o){const a=i.y1-i.y0;if(a<6)continue;const c=Math.max(1,Math.round(s*a/Math.max(1,r)));for(let u=0;u<c;u++)t.push(IC(e.x+n*(.28+Math.random()*.44),i.y0+(u+.15+Math.random()*.7)*(a/c),n*(.2+Math.random()*.2)))}}function is(e){return e.libre=!0,e.vx0=e.vx0??0,e.vy0=e.vy0??0,e.om=e.om??0,e.sens=Math.random()<.5?-1:1,e.tnR=e.tnR??0,e}function a5(e,t,n,o,r,s){const i=e.tnR??0,a=e.tnS??1,c=e.x+(e.w??me)/2,u=e.cy??0,f=Math.cos(i),d=Math.sin(i),h=(t-c)*a,p=(n-u)*a,m=Math.max(.05,l.slowMul);let g=(e.x-(e.pvx??e.x))/m+l.currentSpeed*yl(e.x),y=(u-(e.pvy??u))/m;const b=7;g=Math.max(-b,Math.min(b,g)),y=Math.max(-b,Math.min(b,y));const M=1+Math.random()*.35,v={t:"batt",dir:s,w:o*a,h:r*a,x:c+h*f-p*d,y:u+h*d+p*f,tnR:i,vx0:g+s*d*M+(Math.random()-.5)*.3,vy0:y-s*f*M+(Math.random()-.5)*.3,om:(e.omCur??0)/m+(Math.random()-.5)*.035};return e.tnS!==void 0&&(v.tnS=e.tnS),is(v)}function dI(e,t){const n=e.x+(e.w??me)/2,o=e.cy??0,r=e.half??0,s=e.gap??0,i=o-r,a=o-s/2,c=o+s/2,u=o+r;a-i>3&&t.push(a5(e,n,(i+a)/2,e.w??me,a-i,1)),u-c>3&&t.push(a5(e,n,(c+u)/2,e.w??me,u-c,-1))}function jp(){const{braise:e}=l;e&&(pr.tremble>0?e.trem=0:qC())}function qC(){const{braise:e}=l;if(!e)return;const t=pr,n=Math.random()*6.2832,o=Math.cos(n),r=Math.sin(n);for(let s=0;s<4;s++){const i=e.rot+s*Math.PI/2-Math.PI/2,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"betoile",x:e.x,y:e.y,s:e.s*.92*2,rot0:e.rot,branche:s,terni:0,inerte:!0,vx0:Math.cos(i)*a-o*t.ecart*.3,vy0:Math.sin(i)*a-r*t.ecart*.3,om:(Math.random()-.5)*2*t.rotation}))}for(let s=0;s<t.eclats;s++){const i=Math.random()*6.2832,a=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"bcercle",grain:!0,x:e.x+Math.cos(i)*2,y:e.y+Math.sin(i)*2,s:1.4+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a}))}iC(e,t,xi),l.braise=null}function hI(e,t){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5,r=.9;t.push(is({t:"betoile",x:e.x-n,y:(e.y??0)-o,s:(e.rB??0)*2,inerte:!0,rot0:e.rotB??0,vx0:(e.vx0??0)-(e.ax??0)*r,vy0:(e.vy0??0)-(e.ay??0)*r,om:e.omB??0}))}function Wa(){const{relic:e}=l;e&&(Er.tremble>0?e.trem=0:_C())}function _C(){const{relic:e}=l;if(!e)return;const t=Er,n=e.s*.6-Tp/2,o=6.2832/t.arcs,r=Math.random()*6.2832;for(let s=0;s<t.arcs;s++){const i=r+(s+.5)*o,a=t.ecart*(.8+Math.random()*.5);l.obs.push(is({t:"mote",x:e.x,y:e.y,s:n*2,arcA:i-(o-t.fente)/2+(Math.random()-.5)*.1,arcL:o-t.fente,terni:0,inerte:!0,vx0:Math.cos(i)*a,vy0:Math.sin(i)*a,om:(Math.random()-.5)*2*t.rotation}));const c=r+s*o;for(let u=0;u<t.eclats;u++){const f=c+(Math.random()-.5)*.5,d=t.ecart*(1.1+Math.random()*.9);l.obs.push(is({t:"mote",x:e.x+Math.cos(f)*n,y:e.y+Math.sin(f)*n,s:1.5+Math.random()*.8,terni:0,inerte:!0,vx0:Math.cos(f)*d,vy0:Math.sin(f)*d}))}}iC(e),l.relic=null}function pI(){const{width:e,height:t}=l;if(l.tnPhase==="none"){!l.injecting&&!fx(l)&&(l.tnTimer--,l.tnTimer<=0&&(l.tnPhase="warn",l.tnWarn=0,Wa(),jp())),l.tnScroll+=(1-l.tnScroll)*.03;return}if(l.tnPhase==="warn"){l.tnWarn+=l.slowMul;const r=Math.min(1,l.tnWarn/nh),s=e+zt()+40,i=t*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||.001,f=rn.fond*r*l.slowMul;l.birdX=Math.min(e-Pe,l.birdX+a/u*f),l.birdY=z(l.birdY+c/u*f,on+Pe,t-on-Pe);const d=Math.min(1,l.tnWarn/nh);l.tnScroll=1-(1-d3)*(1-(1-d)*(1-d)),l.tnWarn>=nh&&(l.tn={x:e+zt()+40,y:t*.5,ring:0,fade:1},l.tnPhase="active");return}const n=l.tn;if(!n)return;n.x-=uI()*l.slowMul;const o=(l.birdY-n.y)*.04;n.y+=z(o,-.5,rn.chase)*l.slowMul,n.y=z(n.y,zt(),t-zt()),n.ring+=.05*l.slowMul,n.x<-zt()*.5&&(n.fade=Math.max(0,n.fade-l.slowMul/TD)),l.tnScroll=1-(1-d3)*n.fade,n.fade<=0&&(l.tn=null,l.tnPhase="none",$f(l,"tn"))}function mI(e){const{tn:t,width:n,height:o}=l;if(!t)return!1;const r=t.x-l.birdX,s=t.y-l.birdY,i=Math.hypot(r,s)||.001,a=Math.max(0,1-i/Sx()),c=Math.max(0,rn.force-rn.fond),u=(rn.fond+c*Math.pow(a,rn.courbe))*t.fade*l.slowMul;return l.birdX+=r/i*u,l.birdY+=s/i*u,l.birdX=z(l.birdX,Pe,n-Pe),l.birdY=z(l.birdY,on+Pe,o-on-Pe),i<zt()?l.invulnTimer>0||r1.actif?(l.birdX=z(l.birdX-r/i*(zt()+6),Pe,n-Pe),l.birdY=z(l.birdY-s/i*(zt()+6),on+Pe,o-on-Pe),!1):(e(),!0):!1}function c5(e,t,n){M8(e,t,n)}function gI(){const{obs:e,height:t}=l;for(const n of e){if(n.dead||n.t==="couloir"||wr(n)||!(n.libre||n.bouncy||n.tnPris||n.tnTouche||n.t==="batt"||n.t==="gate"))continue;const o=!!n.bouncy&&!n.tnPris,r=n.t==="gate"?n.cy??0:n.y??0,s=n.x-(n.pvx??n.x),i=r-(n.pvy??r);let a=ha(n);for(let c=0;c<2;c++)for(const u of e){if(u.dead||u.t!=="couloir"||wr(u))continue;const f=s-(u.x-(u.pvx??u.x)),d=u.cy??0,h=i-(d-(u.pvy??d));for(const p of qf(u,t)){if(p[3]-p[1]<=0||a[2]<=p[0]||a[0]>=p[2]||a[3]<=p[1]||a[1]>=p[3])continue;const m=a[2]-p[0],g=p[2]-a[0],y=a[3]-p[1],b=p[3]-a[1];let M,v,A,w;f>.001?(M=m,v=-1):f<-.001?(M=g,v=1):m<g?(M=m,v=-1):(M=g,v=1),h>.001?(A=y,w=-1):h<-.001?(A=b,w=1):y<b?(A=y,w=-1):(A=b,w=1),M<=A?(c5(n,v*M,0),o?((n.vx0??0)*v<0&&(n.vx0=-(n.vx0??0)),(n.t==="bomb"||n.t==="bombsq")&&nC(n)):(n.vx0=0,n.plaqX=v,n.plaqY=0,n.plaqT=3)):(c5(n,0,w*A),o?(n.vy0??0)*w<0&&(n.vy0=-(n.vy0??0)):(n.vy0=0,n.plaqX=0,n.plaqY=w,n.plaqT=3)),a=ha(n)}}n.tnPris=0,n.plaqT&&n.plaqT--}}function yI(){const{tn:e}=l;if(!e)return;const t=Sx()*1.1,n=zt(),o=[];for(const r of l.obs){if(r.dead||ss(r))continue;const s=e.x-hx(r),i=e.y-px(r),a=Math.hypot(s,i)||.001;if(r.t==="couloir"&&a>=t){l5(r)&&(Dg(r,o),r.dead=!0);continue}if(a>=t)continue;if(r.ar&&!r.tnFree&&(r.tnFree=!0),r.t==="couloir"){r.fat=(r.fat??0)+(1-a/t)*rn.frag*.06*l.slowMul,(a<i5()||r.fat>=1||l5(r))&&(Dg(r,o),r.dead=!0);continue}const c=1-a/t,u=6*Math.pow(c,2.2)*e.fade;r.tnPris=1,r.tnTouche=1;let f=s/a,d=i/a;if((r.plaqT??0)>0){const h=f*(r.plaqX??0)+d*(r.plaqY??0);if(h<0){f-=h*(r.plaqX??0),d-=h*(r.plaqY??0);const p=Math.hypot(f,d);p>1e-4?(f/=p,d/=p):(f=0,d=0)}}if(r.libre){const h=Math.min(1,.13*l.slowMul);if(r.vx0=(r.vx0??0)+(f*u-(r.vx0??0))*h,r.vy0=(r.vy0??0)+(d*u-(r.vy0??0))*h,r.om=(r.om??0)+.0017*c*(r.sens??1)*l.slowMul,r.t==="dislo"){const p=r.ec0??0,m=r.ecMax??0,g=p+(m-p)*Math.pow(c,1.4);if(r.ec=(r.ec??0)+(g-(r.ec??0))*.06*l.slowMul,r.s=(r.rA??0)*2+r.ec,r.ec>=m*.94){hI(r,o),r.dead=!0;continue}}}else fI(r,f*u*l.slowMul,d*u*l.slowMul);if(r.t==="gate"&&a<i5()){dI(r,o),r.dead=!0;continue}r.omCur=.1*(1-a/t)*l.slowMul,r.tnR=(r.tnR??0)+r.omCur,a<n*2.2&&(r.tnS=(r.tnS??1)*Math.pow(.82,l.slowMul),r.tnS<.06&&(r.dead=!0))}for(const r of o)l.obs.push(r)}function l5(e){const t=e.w??me;return e.x+t>l.width||e.x<l.birdX+f3.devant?!1:(e.lez=(e.lez??0)+l.slowMul,e.lez>=f3.pas)}function bI(){const{tn:e}=l;l.tnPhase==="active"&&e&&e.fade>=1&&e.x>l.width*.42&&!l.injecting?--l.tnAffluxT<=0&&(VF(zt()),l.tnAffluxT=PD):l.tnAffluxT=0}const Sd=()=>{},Ha={onDeath:Sd,onLaunch:Sd,onRelicCaptured:Sd,onStake:Sd};function OC(e){Object.assign(Ha,e)}const UC={relics:!1};function i0(e){return`Niveau ${e}`}const NC=[1,1.5,2,2.5,3];function O0(e){return NC[e-1]??1}function bl(e){return`×${e.toLocaleString("fr-FR",{maximumFractionDigits:2})}`}const xI=120,QC=xI+350,vI=600,MI=1e3,wI=QC+vI+MI,Pd=new WeakMap;function AI(e,t,n){if(typeof requestAnimationFrame!="function")return;const o=Date.now(),r=()=>{!t()||Date.now()-o>2e4||(e.getClientRects().length>0?n():requestAnimationFrame(r))};requestAnimationFrame(r)}function CI(e,t,n){let o=e.querySelector(":scope > .g-over-niveau");if(e.classList.remove("teinte"),e instanceof HTMLElement&&Pd.set(e,(Pd.get(e)??0)+1),t===null){o?.remove(),e.removeAttribute("data-verdict");return}if(!o){o=document.createElement("div"),o.className="g-over-niveau";const c=e.querySelector(":scope > .g-over-title");e.insertBefore(o,c??e.firstChild)}for(;o.firstChild;)o.removeChild(o.firstChild);o.toggleAttribute("data-reussi",n),e.setAttribute("data-verdict",n?"juste":"faux");const r=document.createElement("span");if(r.className="nv-libelle",r.setAttribute("aria-hidden","true"),r.textContent=i0(t),o.append(r),o.setAttribute("aria-label",n?`${i0(t)} réussi`:i0(t)),!(e instanceof HTMLElement))return;const s=e,i=Pd.get(s)??0,a=()=>Pd.get(s)===i&&s.isConnected;AI(s,a,()=>{setTimeout(()=>{a()&&s.classList.add("teinte")},QC)})}function kI(e){const t=Array.from(e.querySelectorAll("[data-verdict]"));e instanceof HTMLElement&&e.hasAttribute("data-verdict")&&t.push(e);for(const n of t)n.classList.add("teinte")}function xs(e,t,n,o=0){const r=D(e);if(!r)return;const s=Math.max(0,Math.min(n,Math.floor(t))),i=n-s;let a="";for(let c=0;c<n;c++)a+=`<span class="heart${c<i?" off":" on"}${c<o?" rare":""}" aria-hidden="true">♥</span>`;r.innerHTML=a,r.setAttribute("role","img"),r.setAttribute("aria-label",`${s} vie${s>1?"s":""} sur ${n}`)}function Ya(e,t){const n=document.querySelector(`#${e} .g-over-title`);if(!n)return;n.textContent=K.active?t?"Défi réussi":"Défi manqué":"Partie terminée";const o=n.parentElement;o&&CI(o,K.active?K.level:null,t)}let Bg=-1,c1=-1,U0=-1,Rg=null,Dc=co;const Le={coeurs:new Set,lettres:new Set,chiffres:new Map,cases:new Set,nom:!1};let lo=null;const Ta=()=>D("taw")?.querySelector(".g-head h2")??null;function gr(e,t){const n=D(e);if(!n)return;const o=String(t),r=Le.chiffres.get(e);if(r?.size){ie(n);for(let s=0;s<o.length;s++){const i=document.createElement("span");i.textContent=o[s],r.has(o.length-1-s)&&(i.className="parti"),n.append(i)}}else n.textContent=o;n.style.setProperty("--taw-n",String(o.length))}function LI(){Bg=-1,c1=-1,U0=-1,Rg=null,Dc=co,Tx()}function Gp(){const e=Math.floor(l.score);e!==Bg&&(Bg=e,gr("tawScore",e));const t=Math.floor(l.souffle);t!==c1&&(c1=t,gr("tawSouffle",t));const n=l.avale.rougit>0;n!==Rg&&(Rg=n,D("tawSouffle")?.classList.toggle("avale",n));const o=Math.max(0,l.lives);o!==U0&&(U0=o,Ai())}function Ai(){const e=Math.max(0,l.lives);e>co&&(Dc=dx),xs("tawLives",e,Dc,Dc-co),Px(),Dc>co&&e<=co&&TI()}function Px(){const e=D("tawLives");if(!e||!Le.coeurs.size&&!e.querySelector(".parti"))return;const t=e.querySelectorAll(".heart");t.forEach((n,o)=>n.classList.toggle("parti",Le.coeurs.has(t.length-1-o)))}function jC(){const e=Ta();if(!e)return[];if(lo===null){lo=e.textContent??"",e.setAttribute("aria-label",lo),ie(e);for(const t of lo){const n=document.createElement("span");n.textContent=t,e.append(n)}}return[...e.children]}function Fg(e){switch(e.sorte){case"coeur":Le.coeurs.add(e.rang),Px();return;case"lettre":{Le.lettres.add(e.rang),jC()[e.rang]?.classList.add("parti");return}case"chiffre":{const t=Le.chiffres.get(e.id)??new Set;t.add(e.rang),Le.chiffres.set(e.id,t);const n=D(e.id);n&&gr(e.id,n.textContent??"");return}case"case":Le.cases.add(e.id),D(e.id)?.classList.add("parti");return;case"nom":Le.nom=!0,Ta()?.classList.add("parti");return}}function GC(){return[...lo??Ta()?.textContent??""].length}function EI(e){switch(e.sorte){case"coeur":return Le.coeurs.has(e.rang);case"lettre":return Le.nom||Le.lettres.has(e.rang);case"chiffre":return Le.cases.has(e.id)||!!Le.chiffres.get(e.id)?.has(e.rang);case"case":return Le.cases.has(e.id);case"nom":return Le.nom}}function SI(){return Le.coeurs}function Nf(e){const t=D("tawLives")?.querySelectorAll(".heart");return!t||e<0||e>=t.length?null:t[t.length-1-e]??null}function Qf(e){if(e.sorte==="lettre"){const t=Ta();if(!t||e.rang<0)return null;if(lo!==null){const s=t.children[e.rang]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const n=t.firstChild;if(!(n instanceof Text))return null;const o=[...n.data];if(e.rang>=o.length)return null;const r=o.slice(0,e.rang).reduce((s,i)=>s+i.length,0);return{n,i:r}}if(e.sorte==="chiffre"){const t=D(e.id),o=(t?.textContent??"").length-1-e.rang;if(!t||o<0)return null;if(Le.chiffres.get(e.id)?.size){const s=t.children[o]?.firstChild;return s instanceof Text?{n:s,i:0}:null}const r=t.firstChild;return r instanceof Text?{n:r,i:o}:null}return null}function PI(e,t=!0){if(!Le.coeurs.delete(e)||(U0=Math.max(0,l.lives),Ai(),!t))return;const n=Nf(e);n&&(n.classList.add("rendu"),n.addEventListener("animationend",()=>n.classList.remove("rendu"),{once:!0}))}function u5(e){e&&(e.classList.remove("parti"),e.classList.length||e.removeAttribute("class"))}function zC(){return Le.coeurs.size>0||Le.lettres.size>0||Le.chiffres.size>0||Le.cases.size>0||Le.nom}function Tx(){if(!zC())return;const e=Le.coeurs.size>0,t=[...Le.chiffres.keys()];if(Le.coeurs.clear(),Le.lettres.clear(),Le.chiffres.clear(),e&&Px(),lo!==null){const n=Ta();n&&(n.textContent=lo,n.removeAttribute("aria-label")),lo=null}for(const n of t){const o=D(n);o&&gr(n,o.textContent??"")}for(const n of Le.cases)u5(D(n));Le.cases.clear(),Le.nom&&u5(Ta()),Le.nom=!1}const s2=["tawSlowBar","tawSouffle","tawFerveur","tawScore","tawWipeBar","tawLives","tawPauseBtn"];let i2=!1;function VC(e){if(e===null){if(!i2)return;i2=!1;for(const s of s2)D(s)?.style.removeProperty("opacity");const r=Ta();r&&lo!==null&&!zC()&&(r.textContent=lo,r.removeAttribute("aria-label"),lo=null);return}i2=!0;const t=jC(),n=t.length+s2.length,o=(r,s)=>{if(!r)return;const i=Math.max(0,Math.min(1,e(s,n)));i>=1?r.style.removeProperty("opacity"):r.style.opacity=i.toFixed(3)};t.forEach((r,s)=>o(r,s)),s2.forEach((r,s)=>o(D(r),t.length+s))}function TI(){const e=D("tawLives")?.querySelector(".heart");e&&(e.classList.add("ferme"),e.addEventListener("animationend",()=>{Dc=co,Ai()},{once:!0}))}function DI(){U0=Math.max(0,l.lives),Ai();const e=D("tawLives")?.querySelectorAll(".heart"),t=e?.[e.length-l.lives];if(!t)return;const n=l.lives>co?"ouvre":"rendu";t.classList.add(n),t.addEventListener("animationend",()=>t.classList.remove(n),{once:!0})}function Bu(e){c1=e,gr("tawSouffle",e)}function BI(){const e=D("tawSouffle");e&&(ka(e,"serie"),e.addEventListener("animationend",()=>e.classList.remove("serie"),{once:!0}))}function jf(e){const t=D("tawFerveur");t&&(t.textContent=`×${l.mult}`,t.classList.toggle("on",l.mult>1),e&&ka(t,"bump"))}function JC(){if(l.gaugesHeld)return;const e=l.dlPhase!=="none"||ra(),t=D("tawSlowFill");t&&(t.style.width=`${l.slowGauge*100}%`);const n=l.slowGauge>=1&&!l.slowActive&&!e&&!ml("bleue");D("tawSlowBar")?.classList.toggle("ready",n);const r=D("tawWipeFill");r&&(r.style.width=`${l.wipeGauge*100}%`);const s=l.wipeGauge>=1&&!l.bouOn&&!e&&!ml("rouge");D("tawWipeBar")?.classList.toggle("ready",s)}const RI=60;function FI(){const e=Of(),t=gE(El(U.heure,{trou:0,defi:U.etats.defi},0,e),e);return{jour:cy(t,yE),gris:cy(t,Fj),nuit:t.nuit,teinte:bE(t.nuit)}}let N0=1;function vs(){return N0}function Dx(e,t=1){const n=e.canvas;N0>=1||t<=0||!n||(e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-atop",e.globalAlpha=(1-N0)*t,e.fillStyle="#000",e.fillRect(0,0,n.width,n.height),e.restore())}let f5=-1;function $I(e=document.documentElement){const t=FI(),n=["--jour","--jour-gris","--papier-nuit","--teinte-nuit"],o=Math.round((1-t.jour)*RI),r=t.nuit>0;if(o===f5&&r===e.classList.contains("nuit"))return;if(f5=o,e.classList.toggle("nuit",r),o<=0){for(const i of n)e.style.removeProperty(i);N0=1;return}const s=El(U.heure,{trou:0,defi:U.etats.defi},0,Of()).bas;e.style.setProperty("--papier-nuit",`rgb(${s.map(i=>Math.round(i)).join(" ")})`),e.style.setProperty("--jour",`${(t.jour*100).toFixed(1)}%`),e.style.setProperty("--jour-gris",`${(t.gris*100).toFixed(1)}%`),e.style.setProperty("--teinte-nuit",`${(t.teinte*100).toFixed(1)}%`),N0=Number((t.teinte*100).toFixed(1))/100}const l1=new Map;function Bx(e,t=vs()){const n=Math.min(1,z6.teinte/(t||1)),o=`${e}|${n.toFixed(3)}`;let r=l1.get(o);return r||(r=`#${[1,3,5].map(i=>Math.round(parseInt(e.slice(i,i+2),16)*n)).map(i=>i.toString(16).padStart(2,"0")).join("")}`,l1.set(o,r)),r}function zp(e,t=vs()){const n=1/(t||1);return e.map(o=>Math.min(255,Math.round(o*n)))}function hn(e,t=vs()){const n=`fixe|${e}|${t.toFixed(3)}`;let o=l1.get(n);return o||(o=`#${zp([1,3,5].map(s=>parseInt(e.slice(s,s+2),16)),t).map(s=>s.toString(16).padStart(2,"0")).join("")}`,l1.set(n,o)),o}function Rx(){return l.live&&!l.injecting&&l.slowGauge>=1&&!l.slowActive&&l.dlPhase==="none"&&!ml("bleue")}function Fx(){return l.live&&!l.injecting&&l.wipeGauge>=1&&!l.bouOn&&l.tnPhase==="none"&&l.dlPhase==="none"&&!ml("rouge")}function u1(e,t,n){return e&&l.live&&!l.injecting&&!l.dlLock&&t>=1&&!n}function Td(e,t){return e+Math.random()*(t-e)}function II(e){if(e<0||e>=st.duree)return 0;if(e<st.montee)return e/st.montee;const t=(e-st.montee)/(st.duree-st.montee);return 1-t*t*(3-2*t)}function qI(e){const t=Math.round(Td(st.vieMin,st.vieMax)),n=Td(st.elanMin,st.elanMax),o=Math.random()*6;return{x:e==="bleue"?o:l.width-o,y:Math.random()*l.height,vx:e==="bleue"?n:-n,vy:Td(-.15,.15),vie:t,vieMax:t,r:Td(st.rMin,st.rMax),cote:e}}function Yc(e){if(e<0)return 0;const t=Math.min(1,e/st.course);return(1-Math.cos(Math.PI*t))/2}function d5(e,t){let{presence:n,t:o,c:r}=e;return t&&!e.pret&&(r=0,o=-1),t?r>=0?(r++,r>=st.course&&(r=-1,o=0)):o>=0&&(o++,n=II(o),o>=st.duree&&(o=-1)):(o=-1,r=-1,n=Math.max(0,n-st.tombe)),{presence:n,t:o,pret:t,c:r}}function h5(e,t){if(!(t<0||t>=st.emission))for(let n=0;n<st.debit;n++)l.nueeGrains.push(qI(e))}function _I(){const e=Zl(),t=d5({presence:l.nueeBleue,t:l.nueeBleueT,pret:l.nueeBleuePret,c:l.nueeBleueC},e&&(Rx()||u1(l.nueeBleuePret,l.slowGauge,l.slowActive))),n=d5({presence:l.nueeRouge,t:l.nueeRougeT,pret:l.nueeRougePret,c:l.nueeRougeC},e&&(Fx()||u1(l.nueeRougePret,l.wipeGauge,l.bouOn)));l.nueeBleue=t.presence,l.nueeBleueT=t.t,l.nueeBleuePret=t.pret,l.nueeRouge=n.presence,l.nueeRougeT=n.t,l.nueeRougePret=n.pret,l.nueeBleueC=t.c,l.nueeRougeC=n.c,h5("bleue",l.nueeBleueT),h5("rouge",l.nueeRougeT);const o=l.nueeGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];s.x+=s.vx,s.y+=s.vy,s.vx*=st.frein,s.vy=Math.max(-.35,Math.min(st.erranceMax,s.vy+(Math.random()-.5)*st.errance)),s.vie--,s.vie<=0&&o.splice(r,1)}}const p5=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],OI={bleue:p5(vi),rouge:p5(Xl)};function Yi(e,t=1){const[n,o,r]=zp(OI[e]);return`rgba(${n},${o},${r},${Math.min(1,Math.max(0,t)).toFixed(3)})`}const $g=He.coudeTrait,mu=$g*.9;function a2(e,t,n,o){t.length<2||(e.strokeStyle=n,e.lineWidth=o,e.beginPath(),t.forEach(([r,s],i)=>i===0?e.moveTo(r,s):e.lineTo(r,s)),e.stroke())}function m5(e,t,n,o){const r=[];if(n<=t)return r;const s=Math.max(1,Math.ceil((n-t)/2));for(let i=0;i<=s;i++)r.push(Da(e,t+(n-t)*i/s,o));return r}function UI(e,t,n){const o=$x(t),r=i=>t.pts[i],s=t.pts.length-1;if(t.lache<0&&(a2(e,m5(t,Math.max(0,t.sHaut),Math.min(t.sBas,t.long),o),Yi(t.cote),$g),t.cote==="rouge")){let i=-1;for(let a=t.iM+1;a<=s;a++)n<r(a).chute&&(i=Math.max(i,r(a).s));a2(e,m5(t,t.sBas,i,o),Yi(t.cote),$g)}for(let i=0;i<s;i++){const a=r(i);if(a.coupe<=n||a.mort<=n)continue;const c=Bc(t,i,n),u=Bc(t,i+1,n);if(c&&u)continue;const f=r(i+1),d=c?Da(t,t.sBas,o):[a.x,a.y],h=u?Da(t,t.sHaut,o):[f.x,f.y];let p=Yi(t.cote),m=mu;if(n>=a.chute){const g=Number.isFinite(a.mort)?(n-a.chute)/Math.max(1,a.mort-a.chute):0;p=Yi(t.cote,1-.75*Math.min(1,g)),m=mu+(.5-mu)*Math.min(1,g)}else{const g=ZC(t,i,n);g>0&&(p=Yi(t.cote,1-.5*g),m=mu+(.6-mu)*g)}a2(e,[d,h],p,m)}}function NI(e,t,n){if(l.dlFils.length===0&&l.dlGrains.length===0)return;const o=l.dlFilT;e.save(),e.translate(t,n),e.lineCap="round",e.lineJoin="round";for(const r of l.dlFils)UI(e,r,o);for(const r of l.dlGrains){const s=r.vie/r.vieMax;r.k==="fibre"?(e.strokeStyle=Yi(r.cote),e.globalAlpha=.85*s,e.lineWidth=.8,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-Math.sign(r.vx||1)*r.r,r.y+.8),e.stroke()):(e.fillStyle=Yi(r.cote),e.globalAlpha=r.k==="miette"?.85*s:.6*s,e.beginPath(),e.arc(r.x,r.y,r.r*(r.k==="cendre"?.5+.5*s:1),0,6.2832),e.fill())}e.globalAlpha=1,e.restore()}function rt(e,t){return e+Math.random()*(t-e)}const Ke={w:He.ref,bord:0,r:He.coudeR,cote:He.coudeCote,rb:He.coinBas,bas:He.basLong};function QI(e){Object.assign(Ke,e)}function Gf(e){const t=Math.max(0,e.w/2-e.bord-e.r),n=Math.PI/2*e.r,o=Math.max(0,e.cote),r=Math.PI/2*Math.max(0,e.rb),s=Math.max(0,e.bas);return{droit:t,arc:n,cote:o,coin:r,bas:s,total:t+n+o+r+s}}function WC(e=Ke){const t=Gf(e);return t.total>0?t.droit/t.total:1}function jI(e=Ke){const t=Gf(e);return t.total>0?(t.droit+t.arc)/t.total:1}function GI(e,t=Ke){const n=Gf(t),o=n.droit+n.arc+n.cote*He.fonduDepuis;if(n.total<=o)return e>=1?1:0;const r=(Math.max(0,Math.min(1,e))*n.total-o)/(n.total-o);return Math.max(0,Math.min(1,r))}function pa(e,t,n=Ke){const o=Gf(n);let r=Math.max(0,Math.min(1,t))*o.total,s,i;if(r<=o.droit)s=n.w/2-r,i=0;else if((r-=o.droit)<=o.arc){const a=n.r>0?r/n.r:0;s=n.bord+n.r-n.r*Math.sin(a),i=n.r-n.r*Math.cos(a)}else if((r-=o.arc)<=o.cote)s=n.bord,i=n.r+r;else if((r-=o.cote)<=o.coin){const a=n.rb>0?r/n.rb:0;s=n.bord+n.rb-n.rb*Math.cos(a),i=n.r+o.cote+n.rb*Math.sin(a)}else s=n.bord+n.rb+Math.min(r-o.coin,o.bas),i=n.r+o.cote+n.rb;return{x:e==="bleue"?s:n.w-s,y:i}}function zI(e,t){return pa(e,Yc(t)).x/Ke.w}function VI(e,t){return pa(e,Yc(t)).y}function Vp(e){l.filetGrains.length<He.max&&l.filetGrains.push(e)}function JI(e,t){const n=zI(e,t),o=VI(e,t),r=e==="bleue"?1:-1;for(let s=0;s<He.traineeDebit;s++){const i=Math.round(rt(22,46));Vp({cote:e,u:n,y:o+rt(-1,1),vx:r*rt(0,.35),vy:rt(-.25,.45),vie:i,vieMax:i,r:rt(.6,1.5)})}}function WI(e){const t=pa(e,1),n=t.x/Ke.w,o=e==="bleue"?1:-1;for(let r=0;r<He.bris;r++){const s=Math.round(rt(20,40));Vp({cote:e,u:n,y:t.y,vx:o*rt(.2,1.4),vy:rt(-.8,1.4),vie:s,vieMax:s,r:rt(.8,1.8)})}}function HI(e){if(XI(e),Math.random()>He.fumee)return;const t=Math.round(rt(50,95)),n=rt(.01,.49);Vp({cote:e,u:e==="bleue"?n:1-n,y:rt(-1,1),vx:rt(-.12,.12),vy:rt(-.22,.22),vie:t,vieMax:t,r:rt(.6,1.7)})}function YI(e,t){const n=Ke.bord+t;return{u:(e==="bleue"?n:Ke.w-n)/Ke.w,y:Ke.r+Math.random()*Ke.cote}}function XI(e){if(Ke.cote<=0||Math.random()>He.fumeeCote)return;const t=Math.random()<.5,n=YI(e,t?-rt(1,3):rt(1,4)),o=Math.round(rt(50,95)),r=e==="bleue"?1:-1;Vp({cote:e,u:n.u,y:n.y,vx:r*(t?-rt(.02,.1):rt(.05,.3)),vy:rt(-.15,.15),vie:o,vieMax:o,r:rt(.6,1.7),pale:t?1:He.dedans})}function KI(e,t,n,o){const r=l.coudes[e];n?(r.a=1,r.v=1,r.e=t>=0?Math.max(r.e,Yc(t)):r.e>0?1:0):o!==null&&r.e>0&&r.a>=1?(r.v=Math.max(0,Math.min(r.v,o)),r.v<=0&&(r.a=0,r.e=0)):(r.a=Math.max(0,r.a-He.coudeTombe),r.a===0&&(r.e=0))}function ZI(e){if(l.injecting)return null;const t=cI(e);return t!==null?t:e==="bleue"?l.slowActive?l.slowGauge:null:l.bouOn?l.wipeGauge:null}function eq(){const e=ee();for(const n of["bleue","rouge"]){const o=n==="bleue"?l.nueeBleueC:l.nueeRougeC,r=n==="bleue"?l.nueeBleuePret:l.nueeRougePret;if(KI(n,o,r,ZI(n)),e)continue;o>0&&JI(n,o);const s=n==="bleue"?l.nueeBleueT:l.nueeRougeT;o<0&&s===0&&WI(n),r&&o<0&&HI(n)}const t=l.filetGrains;for(let n=t.length-1;n>=0;n--){const o=t[n];o.u+=o.vx/He.ref,o.y+=o.vy,o.vx*=.96,o.vy=o.vy*.97+(Math.random()-.5)*.05,o.vie--,o.vie<=0&&t.splice(n,1)}}const g5=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),tq={bleue:g5(vi),rouge:g5(Xl)};function sa(e,t){const[n,o,r]=zp(tq[e]);return`rgba(${n},${o},${r},${t.toFixed(3)})`}let y5=null,HC=0,Or=null,f1=!1;function nq(){if(!Or)return null;const e=Or.y0-Or.oy;return{yF:e,r:Ke.r,haut:e+Ke.r,bas:e+Ke.r+Ke.cote,xG:Ke.bord-Or.ox,xD:Ke.w-Ke.bord-Or.ox}}let Dd=null;function oq(e,t,n){const o=e.closest("#taw")?.querySelector(".g-cadre"),r=D("tawSlowBar");if(!o||!r)return n/2;const s=e.getBoundingClientRect(),i=o.getBoundingClientRect(),a=r.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.borderLeftWidth)||0,f=parseFloat(c.borderTopLeftRadius)||0,d=a.top+a.height/2-s.top,h=i.top-s.top+f;HC=a.left-s.left;const p=D("tawCanvas")?.getBoundingClientRect();p&&(Or={y0:d,ox:p.left-s.left,oy:p.top-s.top});const m=i.left-s.left+u/2;return QI({w:t,bord:m,r:Math.max(0,h-d),cote:Math.max(0,i.height-2*f),rb:f,bas:Math.max(0,Math.min(He.basLong,(t/2-m-f)/2))}),d}function rq(){const e=D("tawFiletFx");if(!(e instanceof HTMLCanvasElement))return null;const t=e.clientWidth,n=e.clientHeight;if(!(t>0&&n>0))return null;const o=oq(e,t,n);if(e!==y5&&(y5=e,Dd=e.getContext("2d"),f1=!1),!Dd)return null;const r=window.devicePixelRatio||1,s=Math.round(t*r),i=Math.round(n*r);return(e.width!==s||e.height!==i)&&(e.width=s,e.height=i,f1=!1),Dd.setTransform(r,0,0,r,0,0),{c:Dd,w:t,h:n,y0:o}}function b5(e,t,n,o){const r=pa(t,Yc(n)),s=r.x,i=o+r.y,a=Yc(n),c=Yc(Math.max(0,n-He.traineePas)),u=10;e.lineCap="round",e.lineWidth=2.6;for(let y=0;y<u;y++){const b=pa(t,c+(a-c)*y/u),M=pa(t,c+(a-c)*(y+1)/u),v=(y+1)/u;e.strokeStyle=sa(t,v<.6?.45*v/.6:.45+(v-.6)/.4*.5),e.beginPath(),e.moveTo(b.x,o+b.y),e.lineTo(M.x,o+M.y),e.stroke()}const d=6.5*(1+.28*Math.sin(n*.55)+.12*Math.sin(n*1.7)),h=e.createRadialGradient(s,i,0,s,i,d),[p,m,g]=Ar();h.addColorStop(0,`rgba(${p},${m},${g},0.95)`),h.addColorStop(.16,sa(t,1)),h.addColorStop(.45,sa(t,.55)),h.addColorStop(1,sa(t,0)),e.fillStyle=h,e.beginPath(),e.arc(s,i,d,0,6.2832),e.fill()}function d1(e){const t=l.coudes[e];return t.a>0&&t.e>WC()}function sq(){return!d1("bleue")&&!d1("rouge")&&l.filetGrains.length===0&&l.nueeBleueC<0&&l.nueeRougeC<0&&l.dlFils.length===0&&l.dlGrains.length===0}function x5(e,t,n){const o=l.coudes[t],r=WC();if(!d1(t))return;const s=o.a,i=Math.min(o.e,r+(1-r)*o.v);if(i<=r)return;const a=jI(),c=Gf(Ke),u=(c.droit+c.arc+c.cote*He.fonduDepuis)/c.total,f=(A,w,L)=>{const E=Math.max(2,Math.ceil((w-A)*c.total/L)),k=[];for(let P=0;P<=E;P++){const S=pa(t,A+(w-A)*P/E);k.push({x:S.x,y:n+S.y})}return k},d=A=>{e.beginPath(),A.forEach((w,L)=>L===0?e.moveTo(w.x,w.y):e.lineTo(w.x,w.y))},[h,p,m]=Ar(),g=A=>`rgba(${h},${p},${m},${A.toFixed(3)})`,y=Math.min(i,u),b=f(r,Math.min(y,a),1.5),M=y>a?f(a,y,1.5):[];if(M.length&&(e.lineCap="butt",e.strokeStyle=g(o.a),e.lineWidth=He.coudeGomme,d(M),e.stroke()),e.lineCap="round",e.lineJoin="round",e.strokeStyle=sa(t,s),e.lineWidth=He.coudeTrait,d(b.concat(M.slice(1))),e.stroke(),i<=u)return;const v=f(u,i,3);e.lineCap="butt";for(let A=0;A+1<v.length;A++){const w=u+(i-u)*(A+.5)/(v.length-1),L=1-GI(w),E=[v[A],v[A+1]];e.strokeStyle=g(o.a*L),e.lineWidth=He.coudeGomme,d(E),e.stroke(),e.strokeStyle=sa(t,s*L),e.lineWidth=He.coudeTrait,d(E),e.stroke()}}function v5(e,t){if(!e)return;const n=d1(t)||l.dlRetrait[t];n&&e.style.setProperty("--coude",`${(Ke.bord+Ke.r-HC).toFixed(2)}px`),e.classList.contains("coude")!==n&&e.classList.toggle("coude",n)}function M5(){const e=rq();if(!e)return;const{c:t,w:n,h:o,y0:r}=e,s=D("tawSlowBar"),i=D("tawWipeBar");v5(s,"bleue"),v5(i,"rouge");const a=sq()||ra();if(!(a&&!f1)&&(t.clearRect(0,0,n,o),f1=!a,!a)){x5(t,"bleue",r),x5(t,"rouge",r);for(const c of l.filetGrains){const u=c.u*n,f=r+c.y,d=c.vie/c.vieMax,h=Math.min(1,(1-d)*6)*d*He.grainAlpha*(c.pale??1);t.fillStyle=sa(c.cote,h),t.beginPath(),t.arc(u,f,c.r,0,6.2832),t.fill()}l.nueeBleueC>=0&&b5(t,"bleue",l.nueeBleueC,r),l.nueeRougeC>=0&&b5(t,"rouge",l.nueeRougeC,r),Or&&NI(t,Or.ox,Or.oy),Dx(t)}}function iq(e){const{cols:t,rows:n,cote:o,x0:r,y0:s}=e,i=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const d=u*t+f,h=r+f*o,p=s+u*o;i.push({x:r+(f+.5)*o,y:s+(u+.5)*o,poly:[[h,p],[h+o,p],[h+o,p+o],[h,p+o]],nb:[u>0?d-t:-1,f<t-1?d+1:-1,u<n-1?d+t:-1,f>0?d-1:-1]})}const a=r+t*o,c=s+n*o;return{cases:i,cote:o,entree:(n-1)/2*t,xEntree:e.xEntree,fixes:[],bouche:[[r,e.milieu-e.g],[r,e.milieu+e.g]],contour:[{base:[[r,s],[a,s]],graine:.31,chute:.2,rebours:!1},{base:[[a,s],[a,c]],graine:.83,chute:.37,rebours:!1},{base:[[r,c],[a,c]],graine:.71,chute:.54,rebours:!0},{base:[[r,s],[r,c]],graine:.18,chute:.71,rebours:!0}],grille:{cols:t,rows:n,x0:r,y0:s}}}function Ig(e,t){const n=e.length-1,[o,r]=t,s=(o[0]+r[0])/2,i=(o[1]+r[1])/2;let a=0,c=1/0;for(let b=0;b<n;b++){const[M,v]=e[b],[A,w]=e[b+1],[L,E]=zf(M,v,A,w,s,i),k=Math.hypot(L-s,E-i);k<c&&(c=k,a=b)}const[u,f]=e[a],[d,h]=e[a+1],p=([b,M])=>(b-u)*(d-u)+(M-f)*(h-f),m=p(o)>=p(r);let g=0;for(let b=1;b<n;b++){const[M,v]=e[b],[A,w]=e[g];(M>A+1e-6||M>A-1e-6&&Math.abs(v-i)<Math.abs(w-i))&&(g=b)}const y=(b,M)=>{const v=[b];let A=M>0?(a+1)%n:a;for(let w=0;w<n;w++){const L=e[A],E=v[v.length-1];if((L[0]!==E[0]||L[1]!==E[1])&&v.push(L),A===g)break;A=(A+M+n)%n}return v};return{haut:y(o,m?1:-1),bas:y(r,m?-1:1)}}function Jp(e){let t=0;for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t+=Math.hypot(s-o,i-r)}return t}function qg(e,t){const n=[];return e.forEach((o,r)=>{const s=t[r]?[...o].reverse():[...o];n.push(...n.length?s.slice(1):s)}),n}function Q0(e,t,n){let o=!1;for(let r=0,s=e.length-1;r<e.length;s=r++){const[i,a]=e[r],[c,u]=e[s];a>n!=u>n&&t<(c-i)*(n-a)/(u-a)+i&&(o=!o)}return o}function zf(e,t,n,o,r,s){if(e===n)return[e,Math.min(Math.max(s,Math.min(t,o)),Math.max(t,o))];if(t===o)return[Math.min(Math.max(r,Math.min(e,n)),Math.max(e,n)),t];const i=n-e,a=o-t,c=Math.min(1,Math.max(0,((r-e)*i+(s-t)*a)/(i*i+a*a)));return[e+c*i,t+c*a]}function c2(e,t,n,o){const r=t.x0-o,s=t.y0-o,i=Math.max(1,Math.ceil((t.x1+o-r)/n)),a=Math.max(1,Math.ceil((t.y1+o-s)/n)),c=Array.from({length:i*a},()=>[]),u=(f,d)=>Math.min(d-1,Math.max(0,f));return e.forEach(([f,d,h,p],m)=>{const g=u(Math.floor((f-o-r)/n),i),y=u(Math.floor((h+o-r)/n),i),b=u(Math.floor((d-o-s)/n),a),M=u(Math.floor((p+o-s)/n),a);for(let v=b;v<=M;v++)for(let A=g;A<=y;A++)c[v*i+A].push(m)}),{x0:r,y0:s,pas:n,cols:i,rows:a,listes:c}}const aq=[];function YC(e,t,n){const o=Math.floor((t-e.x0)/e.pas),r=Math.floor((n-e.y0)/e.pas);return o>=0&&r>=0&&o<e.cols&&r<e.rows?e.listes[r*e.cols+o]:aq}function a0(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(const[s,i]of e)t=Math.min(t,s),n=Math.min(n,i),o=Math.max(o,s),r=Math.max(r,i);return[t,n,o,r]}function cq(e,t,n){const o=e/2,r=t/2;let s=t*Gt.hauteur/2,i=s*Gt.rapport;i>e*Gt.largeur/2&&(i=e*Gt.largeur/2,s=i/Gt.rapport);const a=[];for(let p=2;p<=Gt.lobes+1;p++)a.push({k:p,p:n()*Math.PI*2,w:n()*.6+.4/(p-1)});const c=a.reduce((p,m)=>p+m.w,0)||1,u=p=>1+Gt.bosses*a.reduce((m,g)=>m+g.w*Math.sin(g.k*p+g.p),0)/c;let f=1;for(let p=0;p<360;p++)f=Math.max(f,u(p/360*Math.PI*2));const d=i/f,h=s/f;return{dedans:(p,m)=>{const g=(p-o)/d,y=(m-r)/h;return Math.hypot(g,y)<u(Math.atan2(y,g))},x0:o-i*1.05,x1:o+i*1.05,y0:r-s*1.05,y1:r+s*1.05}}function lq(e,t,n,o){const r=Math.floor((e.x1-e.x0)/o),s=Math.floor((e.y1-e.y0)/o),i=Math.round(t/2-r*o/2),a=Math.round(n/2-s*o/2),c=[];for(let u=0;u<s;u++)for(let f=0;f<r;f++){const d=i+f*o,h=a+u*o,p=u*r+f;c.push({x:d+o/2,y:h+o/2,poly:[[d,h],[d+o,h],[d+o,h+o],[d,h+o]],nb:[u>0?p-r:-1,f<r-1?p+1:-1,u<s-1?p+r:-1,f>0?p-1:-1]})}return c}function uq(e,t,n,o,r){const s=(n[0]+o[0])/2,i=(n[1]+o[1])/2,a=o[0]-n[0],c=o[1]-n[1],u=[],f=[],d=e.length;let h=e[0],p=(h[0]-s)*a+(h[1]-i)*c;const m=p;for(let g=0;g<d;g++){const y=e[g+1<d?g+1:0],b=g+1<d?(y[0]-s)*a+(y[1]-i)*c:m,M=t[g];if(p<=0&&b<=0)u.push(h),f.push(M);else if(p<=0){const v=p/(p-b);u.push(h,[h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M,r)}else if(b<=0){const v=p/(p-b);u.push([h[0]+(y[0]-h[0])*v,h[1]+(y[1]-h[1])*v]),f.push(M)}h=y,p=b}return[u,f]}function w5(e,t){let n=0;for(const o of e){const r=o[0]-t[0],s=o[1]-t[1];n=Math.max(n,r*r+s*s)}return n}const A5=(e,t)=>(e+1048576)*2097152+(t+1048576);function fq(e){let t=0,n=0,o=0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],u=s*c-a*i;t+=u,n+=(s+a)*u,o+=(i+c)*u}return t?[n/(3*t),o/(3*t)]:e[0]}function dq(e,t,n){const o=2*t,r=e.x0-o,s=e.x1+o,i=e.y0-o,a=e.y1+o,c=Math.ceil((s-r)/t),u=Math.ceil((a-i)/t);let f=[];for(let y=0;y<u;y++)for(let b=0;b<c;b++){const M=y%2?.5:0;f.push([r+(b+.5+M+(n()-.5)*Gt.desordre)*t,i+(y+.5+(n()-.5)*Gt.desordre)*t])}const d=Gt.portee*t,h=()=>{let y=1/0,b=1/0,M=-1/0,v=-1/0;for(const[k,P]of f)y=Math.min(y,Math.floor(k/d)),b=Math.min(b,Math.floor(P/d)),M=Math.max(M,Math.floor(k/d)),v=Math.max(v,Math.floor(P/d));const A=M-y+1,w=v-b+1,L=Array.from({length:A*w},()=>[]);f.forEach(([k,P],S)=>{L[(Math.floor(P/d)-b)*A+Math.floor(k/d)-y].push(S)});const E=[];return f.map((k,P)=>{let S=[[r,i],[s,i],[s,a],[r,a]],T=[-1,-1,-1,-1];const F=Math.floor(k[0]/d),B=Math.floor(k[1]/d);E.length=0;for(let I=-1;I<=1;I++)for(let R=-1;R<=1;R++){const N=F+I-y,O=B+R-b;if(N<0||O<0||N>=A||O>=w)continue;const Y=L[O*A+N];for(const W of Y){const te=f[W];W!==P&&Math.abs(te[0]-k[0])<=d&&Math.abs(te[1]-k[1])<=d&&E.push(W)}}E.sort((I,R)=>I-R);let $=w5(S,k);for(const I of E){const R=f[I];if(S.length<3||Math.hypot(R[0]-k[0],R[1]-k[1])<1e-6)continue;const N=R[0]-k[0],O=R[1]-k[1];N*N+O*O>4*$*(1+1e-9)+1e-6||([S,T]=uq(S,T,k,R,I),$=w5(S,k))}return{x:k[0],y:k[1],poly:S,nb:T}})};let p=h();for(let y=0;y<Gt.detente;y++)f=p.map((b,M)=>b.poly.length>=3?fq(b.poly):f[M]),p=h();const m=new Map,g=([y,b])=>{const M=Math.round(y*100),v=Math.round(b*100);for(let w=-1;w<=1;w++)for(let L=-1;L<=1;L++){const E=m.get(A5(M+w,v+L));if(E&&Math.hypot(E[0]-y,E[1]-b)<.01)return E}const A=[y,b];return m.set(A5(M,v),A),A};for(const y of p){const b=[],M=[];for(y.poly.forEach((v,A)=>{const w=g(v);if(b.length&&b[b.length-1]===w){M[M.length-1]=y.nb[A];return}b.push(w),M.push(y.nb[A])});b.length>1&&b[0]===b[b.length-1];)b.pop(),M.pop();y.poly=b,y.nb=M}return p}function hq(e,t){const[n,o]=e.poly[t],[r,s]=e.poly[(t+1)%e.poly.length];return Math.hypot(r-n,s-o)}function XC(e,t){return Math.max(Gt.passage*e,2*t+1+2*Gt.ploieMin)}const KC=e=>e/2-1,Bd=3;function C5(e,t,n,o,r){let s=0,i=1;const a=t[0]-e[0],c=t[1]-e[1],u=(f,d)=>{if(Math.abs(f)<1e-12)return d>=0;const h=d/f;return f<0?s=Math.max(s,h):i=Math.min(i,h),s<=i};return u(a,n-e[0])&&u(-c,e[1]-o)&&u(c,r-e[1])}function pq(e,t,n,o,r,s,i,a=Gt.voronoi){const c=cq(e,t,r),u=o==="voronoi"?dq(c,n*a,r):lq(c,e,t,n),f=u.map(V=>V.poly.length>=3&&c.dedans(V.x,V.y)),d=XC(o==="voronoi"?n*a:n,s),h=(V,j)=>{const X=u[V],G=X.nb[j];return G>=0&&!!f[G]&&hq(X,j)>=d},p=(V,j)=>{const X=u[V].nb[j];return X<0||!f[X]},m=new Int32Array(u.length).fill(-1),g=[];u.forEach((V,j)=>{if(!f[j]||m[j]>=0)return;const X=g.length;let G=0;m[j]=X;for(const H=[j];H.length;G++){const re=H.pop();u[re].nb.forEach((ye,Me)=>{h(re,Me)&&m[ye]<0&&(m[ye]=X,H.push(ye))})}g.push(G)});const y=g.indexOf(Math.max(...g));let b=-1,M=-1,v=-1,A=1/0,w=[[0,0],[0,0]],L=0;if(u.forEach((V,j)=>{if(!f[j]||m[j]!==y)return;const X=V.poly.length,G=H=>{const[re,ye]=V.poly[H],[Me,Wt]=V.poly[(H+1)%X];return p(j,H)&&ye-Wt>=Math.abs(Me-re)&&ye>Wt};for(let H=0;H<X;H++){if(!G(H)||G((H-1+X)%X))continue;let re=H;for(;G((re+1)%X)&&(re+1)%X!==H;)re=(re+1)%X;const ye=V.poly[H],Me=V.poly[(re+1)%X],Wt=ye[1]-Me[1],Ee=KC(n);if(Ee<i+2||Wt<2*Ee+2||Math.abs(Me[0]-ye[0])>.6*Wt)continue;const bn=Math.min(Math.max(V.y,Me[1]+Ee+1),ye[1]-Ee-1),Ls=(ye[0]+Me[0])/2+Math.abs(bn-t/2)*3;if(Ls>=A)continue;const Ht=_i=>[ye[0]+(Me[0]-ye[0])*(ye[1]-_i)/Wt,_i],xn=Ht(bn-Ee),Ce=Ht(bn+Ee),Es=Math.max(xn[0],Ce[0])+Ee+1;T(V.poly,Es,xn[1],Ce[1])&&S(j,H,re,Math.min(xn[0],Ce[0])-.5,bn-Ee-Bd,bn+Ee+Bd)&&(A=Ls,b=j,M=H,v=re,w=[xn,Ce],L=Es)}}),b<0)return null;{const V=u[b],j=V.poly.length;if(v!==M){const X=[];for(let re=0;re<j;re++)(M<=v?re>M&&re<=v:re>M||re<=v)||X.push(re);const G=X.map(re=>V.poly[re]),H=X.map(re=>re===M?-1:V.nb[re]);M=X.indexOf(M),V.poly=G,V.nb=H}}const E=new Uint8Array(u.length);E[b]=1;for(const V=[b];V.length;){const j=V.pop();u[j].nb.forEach((G,H)=>{h(j,H)&&!E[G]&&(E[G]=1,V.push(G))})}u.forEach((V,j)=>{E[j]||(f[j]=!1)});const k=new Int32Array(u.length).fill(-1),P=[];u.forEach((V,j)=>{f[j]&&(k[j]=P.length,P.push({x:V.x,y:V.y,poly:V.poly,nb:[]}))});function S(V,j,X,G,H,re){for(let ye=0;ye<u.length;ye++){if(!f[ye]||m[ye]!==y)continue;const Me=u[ye],Wt=Me.poly.length;for(let Ee=0;Ee<Wt;Ee++)if(!h(ye,Ee)&&!(ye===V&&(j<=X?Ee>=j&&Ee<=X:Ee>=j||Ee<=X))&&C5(Me.poly[Ee],Me.poly[(Ee+1)%Wt],G,H,re))return!1}return!0}function T(V,j,X,G){return[X+s,(X+G)/2,G-s].every(H=>Q0(V,j,H)&&gq(V,j,H)>=s)}const F=[];u.forEach((V,j)=>{if(!f[j])return;const X=k[j];P[X].nb=V.nb.map((G,H)=>h(j,H)?k[G]:(G>=0&&f[G]&&G>j&&F.push({base:[V.poly[H],V.poly[(H+1)%V.poly.length]],cases:[X,k[G]]}),-1))});const B=[],$=u[b],I=$.poly[M],R=$.poly[(M+1)%$.poly.length];u.forEach((V,j)=>{f[j]&&V.poly.forEach((X,G)=>{!p(j,G)||j===b&&G===M||B.push({a:X,b:V.poly[(G+1)%V.poly.length],i:k[j],pris:!1})})});const N=(V,j)=>Math.abs(V[0]-j[0])<.01&&Math.abs(V[1]-j[1])<.01,O=[I,R];let Y=R,W=[R[0]-I[0],R[1]-I[1]];for(let V=0;V<=B.length&&!N(Y,I);V++){let j=null,X=1/0;for(const G of B){if(G.pris||!N(G.a,Y))continue;const H=[G.b[0]-G.a[0],G.b[1]-G.a[1]],re=Math.atan2(W[0]*H[1]-W[1]*H[0],W[0]*H[0]+W[1]*H[1]);re<X&&(X=re,j=G)}if(!j)return null;j.pris=!0,O.push(j.b),Y=j.b,W=[j.b[0]-j.a[0],j.b[1]-j.a[1]]}if(!N(Y,I))return null;O[O.length-1]=I;for(const V of B)V.pris||F.push({base:[V.a,V.b],cases:[V.i,V.i]});const{haut:te,bas:se}=Ig(O,w),ge=[te,se].map(V=>{const[j,X,G]=V,H=Math.hypot(X[0]-j[0],X[1]-j[1])<Gt.recolle,[re,ye]=H?[X,G]:[j,X];return ye&&ye[0]-re[0]<-.5*Math.abs(ye[1]-re[1])?null:re});if(!ge[0]||!ge[1]||(w=[ge[0],ge[1]],!T($.poly,L,w[0][1],w[1][1])))return null;{const V=Math.min(w[0][0],w[1][0])-.5,j=w[0][1]-Bd,X=w[1][1]+Bd;for(let G=1;G<O.length;G++)if(C5(O[G-1],O[G],V,j,X))return null}return{cases:P,cote:n,entree:k[b],contour:yq(O,r),bouche:w,xEntree:L,fixes:F,grille:null,creusage:{suite:Gt.suite,porte:Gt.porte}}}function mq(e,t,n,o,r,s){const i=n,a=KC(n);if(a<r+2)return null;const c=XC(n,o),u=Math.min(t*Ui.hauteur/2,e*Ui.largeur/2),f=Math.max(2,Math.floor(u/i-Ui.coeur)),d=R=>(Ui.coeur+R-1)*i,h=[1,Ui.premier];for(let R=2;R<=f;R++){const N=h[R-1],O=2*Math.PI*(d(R)+i/2)/N,Y=2*d(R)*Math.sin(Math.PI/(2*N));h.push(O>Ui.dedouble*i&&Y>=c?N*2:N)}const p=[0];for(let R=1;R<=f;R++)p.push(p[R-1]+h[R-1]);const m=h[f],g=(R,N)=>{const O=h[R];return p[R]+(N%O+O)%O},y=R=>m/h[R],b=e/2,M=t/2,v=2*Math.PI/m,A=Math.PI-v/2,w=R=>A+(R%m+m)%m*v,L=(R,N)=>{const O=w(N);return[b+R*Math.cos(O),M+R*Math.sin(O)]},E=(R,N)=>[b+R*Math.cos(N),M+R*Math.sin(N)],k=(R,N,O)=>{const Y=Math.max(2,Math.ceil((O-N)*v*R/4)),W=w(N),te=[L(R,N)];for(let se=1;se<Y;se++)te.push(E(R,W+(O-N)*v*se/Y));return te.push(L(R,O)),te},P=d(f+1),S=Math.asin(a/P),T=E(P,Math.PI-S),F=E(P,Math.PI+S),B=()=>{const R=Math.max(1,Math.ceil((v/2-S)*P/4)),N=w(0),O=w(1),Y=[L(P,0)];for(let W=1;W<R;W++)Y.push(E(P,N+(Math.PI-S-N)*W/R));Y.push(T,F);for(let W=1;W<R;W++)Y.push(E(P,Math.PI+S+(O-Math.PI-S)*W/R));return Y.push(L(P,1)),Y},$=[];{const R=d(1),N=y(1),O=Array.from({length:Ui.premier},(Y,W)=>k(R,W*N,(W+1)*N));$.push({x:b,y:M,poly:O.map(Y=>Y[0]),nb:O.map((Y,W)=>g(1,W)),arcs:O,fin:O.flatMap(Y=>Y.slice(0,-1))})}for(let R=1;R<=f;R++){const N=h[R],O=y(R),Y=d(R),W=d(R+1);for(let te=0;te<N;te++){const se=te*O,ge=se+O,V=[],j=[],X=[];if(R===f){const Me=R===f&&te===0?B():k(W,se,ge);V.push(Me[0]),j.push(-1),X.push(Me)}else{const Me=h[R+1]/N,Wt=y(R+1);for(let Ee=0;Ee<Me;Ee++){const bn=k(W,se+Ee*Wt,se+(Ee+1)*Wt);V.push(bn[0]),j.push(g(R+1,te*Me+Ee)),X.push(bn)}}V.push(L(W,ge)),j.push(g(R,te+1)),X.push(null),V.push(L(Y,ge)),j.push(R===1?0:g(R-1,Math.floor(te*h[R-1]/N))),X.push(k(Y,se,ge).reverse()),V.push(L(Y,se)),j.push(g(R,te-1)),X.push(null);const G=[];V.forEach((Me,Wt)=>{const Ee=X[Wt];Ee?G.push(...Ee.slice(0,-1)):G.push(Me)});const H=w(se)+O*v/2,[re,ye]=E((Y+W)/2,H);$.push({x:re,y:ye,poly:V,nb:j,arcs:X,fin:G})}}const I=[];for(let R=0;R<m;R++){const N=$[g(f,R)].arcs?.[0];I.push({base:N,graine:s(),chute:s(),rebours:!1})}return{cases:$,cote:n,entree:g(f,0),contour:I,bouche:[F,T],xEntree:Math.max(F[0],T[0])+a+1,fixes:[],grille:null}}function gq(e,t,n){let o=1/0;for(let r=0;r<e.length;r++){const[s,i]=e[r],[a,c]=e[(r+1)%e.length],[u,f]=zf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function yq(e,t){const n=e.length-1,o=a=>{const c=e[(a-1+n)%n],u=e[a],f=e[(a+1)%n],d=(u[0]-c[0])*(f[1]-u[1])-(u[1]-c[1])*(f[0]-u[0]),h=(u[0]-c[0])*(f[0]-u[0])+(u[1]-c[1])*(f[1]-u[1]);return Math.abs(d)<1e-6*Math.hypot(u[0]-c[0],u[1]-c[1])*Math.hypot(f[0]-u[0],f[1]-u[1])&&h>0};let r=0;for(;r<n&&o(r);)r++;const s=[];let i=[e[r%n]];for(let a=1;a<=n;a++){const c=(r+a)%n;i.push(e[c]),(a===n||!o(c))&&(s.push({base:[i[0],i[i.length-1]],graine:t(),chute:t(),rebours:!1}),i=[e[c]])}return s}function bq(){const e=nq();if(e)return e;const t=l.width,n=l.height,o=He.coudeR;return{yF:6-o,r:o,haut:6,bas:n-6,xG:-je,xD:t+je}}let h1=0;const _g=(e,t,n)=>e+(t-e)*n,xq=(e,t,n)=>{const o=z((n-e)/(t-e),0,1);return o*o*(3-2*o)},yt=(e,t)=>e+Math.random()*(t-e),pe=(e,t)=>e.pts[t],xl=e=>e.cote==="bleue"?-1:1;function vq(e){const t=z(e,0,1);return z(t+.012*Math.sin(2*Math.PI*10*t),0,1)}function Mq(e){let t=vl(e);const n=_x(t,l.currentSpeed);let o=0;for(;t>0&&o<4e3;)t=Ox(t,n),o++;return Math.max(1,o)}function $x(e){if(e.cote==="bleue")return e.bord0+l.dlXG+je;const t=l.dlLab,n=l.width+je;return t?e.bord0-Math.max(0,n-Math.min(n,t.boite.x1+l.dlS)):e.bord0}function Da(e,t,n){if(t<e.arc){const o=-Math.PI/2+xl(e)*Math.PI*t/(2*e.arc);return[e.ax+e.r*Math.cos(o)+(n-e.bord0),e.yF+e.r+e.r*Math.sin(o)]}return[n,e.haut+t-e.arc]}function Bc(e,t,n){const o=pe(e,t);return e.cote==="rouge"&&t>e.iM?n<o.chute:e.lache<0&&o.s>e.sHaut&&o.s<e.sBas}function wq(e,t){return xq(e.necrose,e.cede,t)}function ZC(e,t,n){return t>=ke.jonction||n>=e.cede?0:wq(e,n)*(1-t/ke.jonction*.6)}function Aq(e,t,n){const o=e==="bleue"?-1:1,r=o<0?t.xG:t.xD,s=Math.PI/2*t.r,i=s+Math.max(0,t.bas-t.haut),a=ke.points,c=l.dlFilD,u=Math.round((o<0?ke.cedeBleue:ke.cedeRouge)*c),f={cote:e,pts:[],long:i,arc:s,ax:r-o*t.r,ay:t.yF,bord0:r,haut:t.haut,r:t.r,yF:t.yF,sHaut:0,sBas:1/0,iM:a,fin:a,lache:-1,necrose:u-ke.necrose,cede:u,bouts:[]};for(let d=0;d<=a;d++){const h=d*i/a,[p,m]=Da(f,h,r);f.pts.push({x:p,y:m,px:p,py:m,s:h,chute:1/0,mort:1/0,coupe:1/0,ph:[d*.4+Math.random(),d*.27+2*Math.random(),6*Math.random()]})}if(e==="rouge"){const d=s+(n.milieu-t.haut);f.iM=z(Math.round(d/i*a),2,a-2),f.fin=f.iM;const h=i/a;let p=a;for(;p>f.iM+1;){const m=Math.max(1,Math.round(yt(ke.boutMin,ke.boutMax)/h)),g=p-m<=f.iM+2?f.iM+1:p-m;f.bouts.push([g,p]),g-1>f.iM&&(pe(f,g-1).coupe=0),p=g-1}}return f}function Cq(e){if(l.dlFils=[],l.dlGrains=[],l.dlFilT=0,l.dlFilD=Mq(e),l.dlRetrait={bleue:!1,rouge:!1},h1=l.dlS,ee())return;const t=bq();for(const n of["bleue","rouge"]){const o=l.coudes[n];o.a<1||o.e<1||(l.dlFils.push(Aq(n,t,e)),l.dlRetrait[n]=!0,l.coudes[n]={a:0,e:0,v:1})}}function kq(){l.dlFils=[],l.dlGrains=[],l.dlRetrait={bleue:!1,rouge:!1}}function Wp(e){l.dlGrains.length<ke.grains&&l.dlGrains.push(e)}function k5(e,t,n){Wp({k:"fibre",cote:e.cote,x:t-xl(e),y:n,vx:-xl(e)*yt(15,65)/60,vy:yt(-50,22)/60,g:.07,vie:27,vieMax:27,r:2.2})}function ek(e,t,n,o,r){const s=Math.round(yt(30,42));Wp({k:"miette",cote:e.cote,x:t,y:n,vx:o,vy:r,g:.21,vie:s,vieMax:s,r:yt(.6,1.3)})}function Og(e,t,n,o){Wp({k:"cendre",cote:e.cote,x:t,y:n,vx:yt(o?-30:-18,o?30:18)/60,vy:(yt(o?-30:-22,o?0:7)+130)/60,g:.024,vie:48,vieMax:48,r:yt(.45,1)})}function Lq(e,t,n,o){const r=Math.round(yt(ke.poussiereTientMin,ke.poussiereTientMax)),s=r+36;Wp({k:"cendre",cote:e.cote,x:t,y:n,vx:yt(-6,6)/60,vy:(yt(-10,5)+110)/60,g:.024,vie:s,vieMax:s,r:yt(.5,1.1),tient:r,suit:o})}function Ug(e,t){if(e.lache>=0)return;e.lache=t;for(const[r,s]of e.bouts)tk(e,r,s,t);e.cote==="rouge"&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,t));const n=1/(60*ke.sous),o=pe(e,e.iM).s;for(let r=1;r<=e.iM;r++){const s=pe(e,r),i=(s.s/o)**2,a=e.cote==="bleue"?xl(e):-xl(e);s.px=s.x-a*ke.fouet*i*n}}function tk(e,t,n,o){if(pe(e,t).chute===1/0){for(let r=t;r<=n;r++)pe(e,r).chute=o;for(let r=t;r<n;r++)pe(e,r).mort=o+yt(ke.boutVieMin,ke.boutVieMax);t-1===e.iM&&(pe(e,e.iM).coupe=Math.min(pe(e,e.iM).coupe,o))}}function Eq(e,t,n){const o=l.height,r=l.dlS,s=$x(e),i=t.xPente-Wf(t)+r;if(i>s){e.sHaut=Math.max(e.sHaut,e.arc*z(1-(i-s)/(2*e.r),0,1));return}const a=s-r,c=z((a-t.xGoulot)/Math.max(1,t.xBouche-t.xGoulot),0,1),u=a>=t.xBouche?t.milieu:_g(Vf(t,o,a)??t.milieu,t.milieu,c),f=a>=t.xBouche?t.milieu:_g(Jf(t,o,a)??t.milieu,t.milieu,c),d=1.8*Math.sin(n*1.05);e.sHaut=Math.max(e.sHaut,z(e.arc+u-e.haut+d,0,e.long)),e.sBas=Math.min(e.sBas,z(e.arc+f-e.haut,0,e.long));for(const[h,p]of e.bouts)e.sBas<=pe(e,h).s&&tk(e,h,p,n);e.sHaut>=e.sBas-.5&&(e.sHaut=e.sBas=pe(e,e.iM).s,Ug(e,n))}function Sq(e,t){for(let s=0;s<=e.fin;s++)pe(e,s).chute=Math.min(pe(e,s).chute,t);const n=[],o=2+Math.floor(Math.random()*2);for(let s=0;s<o&&e.fin>8;s++){const i=Math.floor(yt(3,e.fin-3));pe(e,i).coupe=Math.min(pe(e,i).coupe,t+Math.round(yt(6,24))),n.push(i)}const r=[0,e.fin,...n,...n.map(s=>s+1)];for(let s=0;s<e.fin;s++){const i=Math.min(...r.map(a=>Math.abs(s+.5-a)))/7;pe(e,s).mort=t+_g(ke.defaitMin,ke.defaitMax,z(i,0,1))*yt(.85,1)}}function Pq(e,t){const n=l.dlS,o=l.dlXG,r=l.width+je,s=[],i=[];if(t){const{haut:u,bas:f}=t.enroule;for(const p of[u,f])for(let m=1;m<p.length;m++)i.push([p[m-1],p[m]]);const d=u[u.length-1],h=f[f.length-1];(d[0]!==h[0]||d[1]!==h[1])&&i.push([d,h])}const a=l.height,c=e.xPente-Wf(e)-4;for(let u=c;u<e.xBouche;u+=4){const f=Math.min(u+4,e.xBouche);for(const d of[Vf,Jf]){const h=d(e,a,u),p=d(e,a,f);h!==null&&p!==null&&i.push([[u,h],[f,p]])}}for(const[u,f]of i){let[d,h]=[u[0]+n,u[1]],[p,m]=[f[0]+n,f[1]];if(!(Math.max(d,p)<o||Math.min(d,p)>r)){if(d!==p){const g=(Math.max(o,Math.min(d,p))-d)/(p-d),y=(Math.min(r,Math.max(d,p))-d)/(p-d);[d,h,p,m]=[d+(p-d)*g,h+(m-h)*g,d+(p-d)*y,h+(m-h)*y]}s.push([[d,h],[p,m],!0])}}return s}function Tq(e,t,n,o){const r=t[0]-e[0],s=t[1]-e[1],i=o[0]-n[0],a=o[1]-n[1],c=r*a-s*i;if(Math.abs(c)<1e-9)return-1;const u=((n[0]-e[0])*a-(n[1]-e[1])*i)/c,f=((n[0]-e[0])*s-(n[1]-e[1])*r)/c;return u>=0&&u<=1&&f>=0&&f<=1?u:-1}function Dq(e,t,n,o){if(e.lache<0||o<=e.lache||o>=e.cede||e.fin<=3)return;const r=h1-l.dlS;let s=-1,i=[0,0],a=!0;const c=l.dlLab,u=l.width+je;for(let f=3;c&&f<=e.fin;f++){const d=pe(e,f);if(d.x<u&&Q0(c.tour,d.x-l.dlS,d.y)){s=f,i=[d.x,d.y];break}}for(const[f,d,h]of Pq(t,c))for(let p=3;p<=e.fin;p++){const m=pe(e,p),g=n[p];if(Tq([g[0]-(h?r:0),g[1]],[m.x,m.y],f,d)>=0){(s<0||p<s)&&(s=p,i=[m.x,m.y],a=h);break}}if(!(s<0)){pe(e,s-1).coupe=o;for(let f=s;f<=e.fin;f++)pe(e,f).chute=o;for(let f=s-1;f<e.fin;f++){const d=pe(e,f),h=pe(e,f+1);f>=s&&(d.mort=o);const p=f-s<ke.poussiereColle-1;for(let m=0;m<(p?3:2);m++){const g=Math.random(),y=d.x+(h.x-d.x)*g,b=d.y+(h.y-d.y)*g;p?Lq(e,y+yt(-1.2,1.2),b+yt(-1.2,1.2),a):Og(e,y,b,!0)}}for(let f=Math.max(1,s-8);f<s;f++){const d=pe(e,f);d.px=d.x+(d.x-d.px)*.5,d.py=d.y+(d.y-d.py)*.5}for(let f=0;f<14;f++){const d=Math.random()*2*Math.PI,h=yt(10,50)/60;ek(e,i[0],i[1],Math.cos(d)*h,Math.sin(d)*h-.3)}e.fin=s-1}}function Bq(e,t,n){const o=e.pts.length-1,r=xl(e),s=1/(60*ke.sous),i=s*s,a=t<e.cede,c=e.long/o,u=t/60;for(let f=0;f<ke.sous;f++){for(let d=0;d<=o;d++){if(Bc(e,d,t))continue;const h=pe(e,d),p=t>=h.chute,m=e.cote==="bleue"?r*ke.bombe:-r*ke.pend;let g=e.lache<0&&!p&&d<=e.iM?m:0,y=0;if(p){const[A,w,L]=h.ph;g+=ke.tord*(Math.sin(7.3*u+A)+.7*Math.sin(12.9*u+w)),y+=ke.tordY*Math.sin(9.1*u+L)}const b=p?ke.amortiChute:ke.amorti,M=(h.x-h.px)*b,v=(h.y-h.py)*b;h.px=h.x,h.py=h.y,h.x+=M+g*i,h.y+=v+(ke.g+y)*i}for(let d=0;d<ke.iterations;d++){if(a){const h=pe(e,0);h.x=e.ax,h.y=e.ay}for(let h=0;h<o;h++){const p=pe(e,h);if(p.coupe<=t)continue;const m=pe(e,h+1),g=c*(1+.9*ZC(e,h,t)),y=m.x-p.x,b=m.y-p.y,M=Math.hypot(y,b)||1e-6,v=(M-g)/M*ke.raideur;h===0&&a?(m.x-=y*v,m.y-=b*v):(p.x+=y*v/2,p.y+=b*v/2,m.x-=y*v/2,m.y-=b*v/2)}for(let h=1;h<=o;h++){const p=pe(e,h);Bc(e,h,t)?[p.x,p.y]=Da(e,p.s,n):r<0&&t<p.chute&&p.x>n-1.5&&p.y>e.haut&&p.y<e.haut+e.long&&(p.x=n-1.5)}}}for(let f=1;f<o;f++){if(Bc(e,f,t)||pe(e,f-1).coupe<=t||pe(e,f).coupe<=t)continue;const d=pe(e,f-1),h=pe(e,f),p=pe(e,f+1),m=((d.x+p.x)/2-h.x)*ke.lisse,g=((d.y+p.y)/2-h.y)*ke.lisse;h.x+=m,h.y+=g,h.px+=m,h.py+=g}for(let f=0;f<=o;f++){const d=pe(e,f);Bc(e,f,t)&&(d.px=d.x,d.py=d.y)}if(a){const f=pe(e,0);f.x=f.px=e.ax,f.y=f.py=e.ay}}function Rq(e,t,n){const o=$x(e);if(e.lache<0&&(e.cote==="bleue"?(e.sHaut=e.long*vq(t/Math.max(1,ke.decolle*l.dlFilD)),e.sHaut>=e.long&&Ug(e,t)):n?Eq(e,n,t):Ug(e,t),e.lache<0)){const[s,i]=Da(e,e.sHaut,o);if(e.sHaut>0&&k5(e,s,i),e.sBas<e.long){const[a,c]=Da(e,e.sBas,o);k5(e,a,c)}}t>=e.cede&&pe(e,0).chute===1/0&&Sq(e,t);const r=e.pts.map(s=>[s.x,s.y]);if(Bq(e,t,o),e.cote==="rouge"&&n&&Dq(e,n,r,t),t>=e.necrose&&t<e.cede+7&&t%3===0){const s=pe(e,Math.floor(Math.random()*ke.jonction));ek(e,s.x,s.y,yt(-18,18)/60,yt(-7,22)/60)}for(let s=0;s<e.pts.length-1;s++){const i=pe(e,s);if(t<i.chute||i.coupe<=t)continue;const a=pe(e,s+1),c=(i.x+a.x)/2,u=(i.y+a.y)/2;if(t<i.mort&&Math.random()<.19&&Og(e,c,u,!1),t===Math.ceil(i.mort))for(let f=0;f<3;f++)Og(e,c,u,!0)}}function Fq(e,t){for(let n=0;n<e.pts.length-1;n++){const o=pe(e,n);if(t<o.chute||o.coupe>t&&o.mort>t)return!1}return!0}function $q(){if(l.dlFils.length===0&&l.dlGrains.length===0)return;l.dlFilT++;const e=l.dlFilT,t=l.dlPlan;for(const r of l.dlFils)Rq(r,e,t);l.dlFils=l.dlFils.filter(r=>!Fq(r,e));const n=l.dlS-h1;h1=l.dlS;const o=l.dlGrains;for(let r=o.length-1;r>=0;r--){const s=o[r];if(s.tient!==void 0&&s.tient>0){s.tient--,s.suit&&(s.x+=n),s.vie--;continue}s.x+=s.vx,s.y+=s.vy,s.vy+=s.g,s.vx*=.985,s.vie--,s.vie<=0&&o.splice(r,1)}}const Hp=6,nk=Math.PI/6,L5=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<=1e-6;function lh(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function E5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function S5(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const[r,s]=e[o-1],[i,a]=e[o],c=Math.hypot(i-r,a-s)||1;return[(i-r)/c,(a-s)/c]}function ok(e,t,n,o,r){const s=E5(e,t,n),i=E5(e,t,o),a=S5(e,t,n),c=S5(e,t,o),u=a[0]*c[1]-a[1]*c[0],f=i[0]-s[0],d=i[1]-s[1],h=(f*c[1]-d*c[0])/u,p=(f*a[1]-d*a[0])/u,m=3*(o-n),g=Math.abs(u)>1e-6&&h>0&&p>0&&h<m&&p<m?[s[0]+a[0]*h,s[1]+a[1]*h]:r,y=Math.abs(Math.atan2(u,a[0]*c[0]+a[1]*c[1])),b=2*Math.max(4,Math.ceil(y/(Math.PI/36)/2)),M=[];for(let v=0;v<=b;v++){const A=v/b,w=1-A;M.push([w*w*s[0]+2*w*A*g[0]+A*A*i[0],w*w*s[1]+2*w*A*g[1]+A*A*i[1]])}return M}function Ix(e,t,n){const o=t[0]-e[0],r=t[1]-e[1],s=n[0]-t[0],i=n[1]-t[1];return Math.abs(Math.atan2(o*i-r*s,o*s+r*i))}const Iq=Math.PI/9;function p1(e,t,n,o){let r=0,s=0;for(let i=t;;i+=n){const a=i+n;if(a<0||a>=e.length)break;const[c,u]=e[i],[f,d]=e[a];if(r+=Math.hypot(f-c,d-u),a===0||a===e.length-1||o.has(a)||(s+=Ix(e[a-n],e[a],e[a+n]),s>Iq))break}return r}function P5(e,t,n,o,r){const s=[],i=[];for(let h=1;h<e.length-1;h++){const p=Ix(e[h-1],e[h],e[h+1])>n&&!o(e[h]);p&&s.push(h),(p||r(e[h]))&&i.push(h)}if(!s.length)return[...e];const a=lh(e),c=a[a.length-1],u=[];let f=0;const d=new Set(i);for(s.forEach(h=>{const p=i.indexOf(h),m=a[h],g=Math.min(p1(e,h,-1,d),p>0?(m-a[i[p-1]])/2:m),y=Math.min(p1(e,h,1,d),p<i.length-1?(a[i[p+1]]-m)/2:c-m),b=Math.min(t,g,y);for(;f<e.length&&a[f]<m-b;)u.push(e[f++]);for(u.push(...ok(e,a,m-b,m+b,e[h]));f<e.length&&a[f]<=m+b;)f++});f<e.length;)u.push(e[f++]);return u}function T5(e,t,n=Hp){const o=lh(e),r=lh(t),s=o[o.length-1],i=r[r.length-1],a=[...e,...t.slice(1)],c=e.length-1,u=new Set([c]),f=Math.min(n,s/2,i/2,p1(a,c,-1,u),p1(a,c,1,u));if(!(f>0))return[[...e],[...t]];const d=lh(a),h=ok(a,d,s-f,s+f,e[e.length-1]),p=(h.length-1)/2,m=e.filter((y,b)=>o[b]<s-f),g=t.filter((y,b)=>r[b]>f);return[[...m,...h.slice(0,p+1)],[...h.slice(p),...g]]}const D5=()=>!1;function qq(e,t=Hp,n=!1,o=nk,r=D5,s=D5){const i=[];for(const a of e){const c=i[i.length-1];(!c||!L5(c,a))&&i.push(a)}if(n){for(;i.length>2&&L5(i[0],i[i.length-1]);)i.pop();if(i.length<3)return[...e];let a=0,c=-1;for(let p=0;p<i.length;p++){const[m,g]=i[p],[y,b]=i[(p+1)%i.length],M=Math.hypot(y-m,b-g);M>c&&(c=M,a=p)}const u=i[a],f=i[(a+1)%i.length],d=[(u[0]+f[0])/2,(u[1]+f[1])/2],h=[...i.slice(a+1),...i.slice(0,a+1)];return P5([d,...h,d],t,o,r,s)}return i.length<3?i:P5(i,t,o,r,s)}const _q=.12,B5=.14;function R5(e,t){const n=e.reduce((i,a)=>i+a[0],0)/e.length,o=e.reduce((i,a)=>i+a[1],0)/e.length,r=e.map(([i,a])=>[i-n,a-o]),s=r.reduce((i,[a,c])=>i+a*a+c*c,0)/r.length||1;return{forme:r,x:n,y:o,a:0,vx:(t-.5)*1.4,vy:0,va:(t-.5)*.05,pesanteur:.3*(.75+.5*t),inertie:s,g:t}}function rk(e){const t=Math.cos(e.a),n=Math.sin(e.a);return e.forme.map(([o,r])=>[e.x+o*t-r*n,e.y+o*n+r*t])}function Oq(e,t,n){let o=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[i,a]=e[s],[c,u]=e[s+1],f=c-i,d=u-a,h=f*f+d*d||1,p=Math.max(0,Math.min(1,((t-i)*f+(n-a)*d)/h)),m=i+f*p,g=a+d*p,y=Math.hypot(m-t,g-n);y<r&&(r=y,o=[m,g])}return[o,r]}function Uq(e,t){if(e.vy+=e.pesanteur,e.x+=e.vx,e.y+=e.vy,e.a+=e.va,!(!t||t.r<=0))for(let n=0;n<3;n++){const[[o,r],s]=Oq(rk(e),t.x,t.y);if(s>=t.r)return;let i=0,a=-1;s>1e-6&&(i=(o-t.x)/s,a=(r-t.y)/s);const c=t.r-s;e.x+=i*c,e.y+=a*c;const u=o+i*c-e.x,f=r+a*c-e.y,d=e.vx-e.va*f,h=e.vy+e.va*u,p=d*i+h*a;if(p<0){const m=u*a-f*i,g=-1.2*p/(1+m*m/e.inertie);e.vx+=g*i,e.vy+=g*a,e.va=Math.max(-B5,Math.min(B5,e.va+g*m/e.inertie))}if(a<-.8){const m=Math.sign(e.x-t.x)||(e.g<.5?-1:1);e.vx+=m*_q}}}const je=.75,Yo=e=>{const t=z(e,0,1);return t*t*(3-2*t)};function Ba(){return oe.boule+.75}function Nq(e){return Math.max(0,(e-2*Ba()-1)/2)}function Qq(e,t,n){let o=Math.max(5,Math.floor(t*oe.hauteur/n));o%2===0&&o--;const r=o*n,s=Math.max(5,Math.floor(Math.min(e*oe.largeur,r*oe.rapport)/n)),i=s*n,a=Math.round((e-i)/2),c=Math.round((t-r)/2),u=a-oe.goulot;return{cote:n,cols:s,rows:o,x0:a,y0:c,x1:a+i,y1:c+r,milieu:c+r/2,demi:t/2+je,xPente:Math.min(u-n,Math.max(n,e*oe.pente)),xGoulot:u,g:n/2-1,xBouche:a,xEntree:a+n*.5}}function F5(e,t,n){const[o,r]=n.bouche,[s,i,a,c]=a0(n.contour.flatMap(d=>d.base)),u=Math.min(o[0],r[0]),f=Math.min(u,s)-oe.goulot;return{cote:n.cote,cols:0,rows:0,x0:s,y0:i,x1:a,y1:c,milieu:(o[1]+r[1])/2,demi:t/2+je,xPente:Math.min(f-n.cote,Math.max(n.cote,e*oe.pente)),xGoulot:f,g:(r[1]-o[1])/2,xBouche:u,xEntree:n.xEntree}}const jq=["rectangle","grille","voronoi","rond"];function Gq(e,t=Fe){const n=jq.filter(o=>o!==e);return n[Math.min(n.length-1,Math.floor(t()*n.length))]}function*zq(e,t,n,o,r){if(o==="rond"){const i=mq(e,t,n,Ba(),Pe,r);if(i)return{plan:F5(e,t,i),forme:i}}else if(o!=="rectangle")for(let i=0;i<20;i++){const a=pq(e,t,n,o,r,Ba(),Pe);if(a)return{plan:F5(e,t,a),forme:a};yield}const s=Qq(e,t,n);return{plan:s,forme:iq(s)}}let sk=null;function kie(e){sk=e}function Vf(e,t,n){return n>=e.xBouche?null:ik(e,n,t/2-e.demi,e.milieu-e.g)}function Jf(e,t,n){return n>=e.xBouche?null:ik(e,n,t/2+e.demi,e.milieu+e.g)}function Wf(e){return Math.min(14,(e.xGoulot-e.xPente)/3)}function ik(e,t,n,o){const r=Wf(e),s=(o-n)/(e.xGoulot-e.xPente),i=(a,c,u,f)=>c+u*(t-a)+(f-u)*(t-a+r)**2/(4*r);return t<=e.xPente-r?n:t<e.xPente+r?i(e.xPente,n,0,s):t<=e.xGoulot-r?n+s*(t-e.xPente):t<e.xGoulot+r?i(e.xGoulot,o,s,0):o}const Xc=e=>1<<e;function qx(e,t){const n=[];return e.cases[t].nb.forEach((o,r)=>{o>=0&&n.push([o,r])}),n}function $5(e,t){const n=new Int16Array(e.cases.length).fill(-1);n[t]=0;const o=[t];for(let r=0;r<o.length;r++){const s=o[r];for(const[i,a]of qx(e,s))e.ouvert[s]&Xc(a)&&n[i]===-1&&(n[i]=n[s]+1,o.push(i))}return n}function Ra(e,t){const n=e.cases[t];return[n.x,n.y]}function Vq(e,t){return qx(e,t).filter(([,n])=>e.ouvert[t]&Xc(n)).length}function Jq(e,t=Math.random,n={}){const o=n.suite??e.creusage?.suite??.5,r=n.porte??e.creusage?.porte??1/6,{cases:s,entree:i}=e,a=s.length,c=new Uint32Array(a),u=new Uint8Array(a),f=[i];for(u[i]=1;f.length;){const k=t()<o?f.length-1:Math.floor(t()*f.length),P=f[k],S=qx(e,P).filter(([B])=>!u[B]);if(!S.length){f.splice(k,1);continue}const[T,F]=S[Math.floor(t()*S.length)];c[P]=c[P]|Xc(F),c[T]=c[T]|Xc(s[T].nb.indexOf(P)),u[T]=1,f.push(T)}const d=$5({cases:s,ouvert:c},i),h=Array.from({length:a},(k,P)=>P).filter(k=>k!==i&&Vq({cases:s,ouvert:c},k)===1).sort((k,P)=>d[P]-d[k]),p=h[Math.floor(h.length*r)]??a-1,m=$5({cases:s,ouvert:c},p),g=qg(e.contour.map(k=>k.base),e.contour.map(k=>k.rebours)),[y,b,M,v]=a0(g),A={x0:y,y0:b,x1:M,y1:v},w=Ig(g,e.bouche);let L=e.cote;s.forEach((k,P)=>{k.poly.forEach((S,T)=>{if(!(c[P]&Xc(T)))return;const F=k.poly[(T+1)%k.poly.length];L=Math.min(L,Math.hypot(F[0]-S[0],F[1]-S[1]))})});const E={cases:s,cote:e.cote,ploie:Nq(L),ouvert:c,dist:d,distSortie:m,entree:i,sortie:p,murs:[],contour:e.contour,tour:g,boite:A,enroule:w,seauxCases:c2(s.map(k=>a0(k.fin??k.poly)),A,e.cote,0),seauxMurs:c2([],A,e.cote,0),grille:e.grille,joints:[]};return E.murs=Xq(E,e.fixes,t),E.joints=Wq(E.murs,g),e.grille||(E.contour=Yq(e.contour,E.joints),E.enroule=Ig(qg(E.contour.map(k=>k.base),E.contour.map(k=>k.rebours)),e.bouche)),E.seauxMurs=c2(E.murs.map(k=>a0(k.base)),A,e.cote,2*Ba()+E.ploie),E}function Wq(e,t){const n=[];for(const o of e)for(const r of[o.base[0],o.base[o.base.length-1]])if(!n.some(([s,i])=>s===r[0]&&i===r[1]))for(let s=1;s<t.length;s++){const[i,a]=t[s-1],[c,u]=t[s],[f,d]=zf(i,a,c,u,r[0],r[1]);if(Math.hypot(f-r[0],d-r[1])<1e-6){n.push(r);break}}return n}function Hq(e,t,n){for(const o of e.contour)for(const[r,s]of[o.base[0],o.base[o.base.length-1]])if(Math.abs(r-t)<1e-6&&Math.abs(s-n)<1e-6)return!0;return!1}function ak(e,t,n){for(const[o,r]of e.joints)if(Math.abs(o-t)<1e-6&&Math.abs(r-n)<1e-6)return!0;return!1}function Yq(e,t){const n=[];for(const o of e){if(o.base.length!==2){n.push(o);continue}const[r,s]=o.base,i=s[0]-r[0],a=s[1]-r[1],c=i*i+a*a||1,u=[];for(const h of t){const p=((h[0]-r[0])*i+(h[1]-r[1])*a)/c;Math.hypot(r[0]+i*p-h[0],r[1]+a*p-h[1])<1e-6&&p>1e-9&&p<1-1e-9&&u.push([p,h])}if(!u.length){n.push(o);continue}u.sort((h,p)=>h[0]-p[0]);const f=[r,...u.map(([,h])=>h),s],d=[];for(let h=1;h<f.length;h++){const p=h-1;d.push({base:[f[h-1],f[h]],graine:p?(o.graine+.618034*p)%1:o.graine,chute:p?(o.chute+.381966*p)%1:o.chute,rebours:o.rebours})}n.push(...o.rebours?d.reverse():d)}return n}function Xq(e,t,n){const{cases:o,ouvert:r,dist:s,distSortie:i}=e;let a=1,c=1;for(let g=0;g<s.length;g++)a=Math.max(a,s[g]),c=Math.max(c,i[g]);const[u,f]=Ra(e,e.entree),[d,h]=Ra(e,e.sortie),p=[],m=(g,y,b)=>{const[M,v]=b[0],[A,w]=b[b.length-1],E=Math.hypot(M-u,v-f)<=Math.hypot(A-u,w-f)?b:[...b].reverse(),[k,P]=E[0],[S,T]=E[E.length-1];p.push({base:E,rang:Math.min(s[g],s[y])/a,rangSortie:Math.min(i[g],i[y])/c,versSortie:Math.hypot(k-d,P-h)<=Math.hypot(S-d,T-h)?1:2,graine:n()})};o.forEach((g,y)=>{g.nb.forEach((b,M)=>{if(b<=y||r[y]&Xc(M))return;const v=g.poly[M],A=g.poly[(M+1)%g.poly.length],w=g.arcs?.[M]??[v,A];m(y,b,v[0]<A[0]||v[0]===A[0]&&v[1]<=A[1]?[...w]:[...w].reverse())})});for(const{base:g,cases:[y,b]}of t)m(y,b,[...g]);return p}function Fa(e,t,n,o,r,s=8){const[i,a]=e[0],[c,u]=e[e.length-1],f=c-i,d=u-a,h=Math.hypot(f,d)||1,p=-d/h,m=f/h,g=Math.abs(d)<1e-6,y=(i+c)/2,b=(a+u)/2,M=Math.sin(.018*y+.011*b+o*.006),v=g?(Math.sign(m)||1)*(.65+.35*M):(Math.sign(p)||1)*M,A=P=>{const S=Math.pow(Math.sin(Math.PI*P),1.3),T=Math.sin(Math.PI*P+o*.03+t*6);return r*n*S*(.8*v+.2*T)},w=[];if(e.length===2){for(let P=0;P<=s;P++){const S=P/s,T=A(S);w.push([i+f*S+p*T,a+d*S+m*T])}return w}const L=[0];for(let P=1;P<e.length;P++){const[S,T]=e[P-1],[F,B]=e[P];L.push(L[P-1]+Math.hypot(F-S,B-T))}const E=L[L.length-1];let k=1;for(let P=0;P<=s;P++){const S=P/s,T=S*E;for(;k<e.length-1&&L[k]<T;)k++;const[F,B]=e[k-1],[$,I]=e[k],R=Math.hypot($-F,I-B)||1,N=P===s?1:(T-L[k-1])/R,O=A(S);w.push([F+($-F)*N-(I-B)/R*O,B+(I-B)*N+($-F)/R*O])}return w}function Hf(){if(l.dlChronoMax<=0)return 0;const e=1-l.dlChrono/l.dlChronoMax;return Math.pow(z((e-oe.mouDebut)/(1-oe.mouDebut),0,1),1.2)}function ck(e,t,n,o,r,s){const i=r-n,a=s-o,c=i*i+a*a||1,u=z(((e.x-n)*i+(e.y-o)*a)/c,0,1),f=n+u*i,d=o+u*a,h=e.x-f,p=e.y-d,m=Math.hypot(h,p);if(m>=t)return null;let g,y;if(m>1e-6)g=h/m,y=p/m;else{const b=Math.hypot(i,a)||1;g=-a/b,y=i/b}return e.x=f+g*t,e.y=d+y*t,[g,y]}function I5(e,t,n,o){for(let r=0;r+1<n.length;r++){const[s,i]=n[r],[a,c]=n[r+1],u=ck(e,t,s,i,a,c);u&&o(u)}}function lk(e){return Math.ceil(Jp(e)/4)}function Kq(e,t,n,o,r){const s=Ba(),i=e.ploie,a=YC(e.seauxMurs,t.x,t.y);for(const c of e.contour)I5(t,s,Fa(c.base,c.graine,n,o,i,lk(c.base)),r);for(const c of a){const u=e.murs[c];I5(t,s,Fa(u.base,u.graine,n,o,i),r)}Zq(e,t,s)}function Zq(e,t,n){const o=e.tour;for(let r=0;r<2;r++){let s=o[0],i=1/0,a=[0,0];for(let d=0;d+1<o.length;d++){const[h,p]=o[d],[m,g]=o[d+1],y=zf(h,p,m,g,t.x,t.y),b=Math.hypot(t.x-y[0],t.y-y[1]);if(b<i){i=b,s=y;const M=Math.hypot(m-h,g-p)||1;a=[-(g-p)/M,(m-h)/M]}}const c=Q0(o,t.x,t.y);if(c&&i>=n)return;const[u,f]=c&&i>1e-9?[(t.x-s[0])/i,(t.y-s[1])/i]:a;t.x=s[0]+u*n,t.y=s[1]+f*n}}function e_(e,t,n,o,r=0,s=0){const i={...t};i.vx=(i.vx+n*oe.elan)*(1-oe.frottement),i.vy=(i.vy+o*oe.elan)*(1-oe.frottement);const a=Math.hypot(i.vx,i.vy);a>oe.vMax&&(i.vx*=oe.vMax/a,i.vy*=oe.vMax/a);for(let c=0;c<2;c++)i.x+=i.vx/2,i.y+=i.vy/2,Kq(e,i,r,s,([u,f])=>{const d=i.vx*u+i.vy*f;d>=0||(i.vx-=(1+oe.rebond)*d*u,i.vy-=(1+oe.rebond)*d*f)});return i}function ma(e){return e.cote*.42}function t_(e,t,n){const[o,r]=Ra(e,e.sortie);return Math.hypot(t-o,n-r)<ma(e)}function m1(e,t,n){const o=e.ploie,r=e.contour,s=r.map(u=>Fa(u.base,u.graine,t,n,o,lk(u.base))),i=s.length,a=(u,f)=>f?[...u].reverse():u,c=u=>u.rebours?[...u.base].reverse():u.base;for(let u=0;i>1&&u<i;u++){const f=(u+1)%i,d=r[u],h=r[f],p=c(d),m=c(h),g=p[p.length-1];if(ak(e,g[0],g[1])||Ix(p[p.length-2],g,m[1])<=nk)continue;if(d.rebours&&h.rebours){[s[f],s[u]]=T5(s[f],s[u]);continue}const[y,b]=T5(a(s[u],d.rebours),a([...s[f]],h.rebours));s[u]=a(y,d.rebours),s[f]=a(b,h.rebours)}return s}function uk(e,t,n){return qg(m1(e,t,n),e.contour.map(o=>o.rebours))}function fk(e,t,n){const o=oe.sortie,r=ma(e);if(n<o.effaceFin){const[a,c]=Ra(e,e.sortie),u=z((n-o.efface)/(o.effaceFin-o.efface),0,1);return{x:a,y:c,r:r*(1-u*u*u),tourne:n*.06+u*u*u*9,ici:!0}}if(n<o.revient)return null;let s;if(n<o.revientFin){const a=z((n-o.revient)/(o.revientFin-o.revient),0,1)-1;s=r*(1+2.4*a*a*a+1.4*a*a)}else if(n<o.crache)s=r*(1-.14*Yo((n-o.revientFin)/(o.crache-o.revientFin)));else if(n<o.crache+6){const a=z((n-o.crache)/6,0,1);s=r*(.86+.32*(1-(1-a)**3))}else{const a=z((n-o.crache-6)/20,0,1);s=r*1.18*(1-a*a*a)}if(s<=.01)return null;const i=z((n-o.crache)/12,0,1);return{x:r+6,y:t/2,r:Math.max(0,s),tourne:n*.09+(1-(1-i)**3)*4,ici:!1}}function Yp(e,t,n,o){const r=Math.hypot(t,n);if(r<1e-9)return e;const s=r/o,i=-n/r,a=t/r,c=Math.cos(s),u=Math.sin(s),f=1-c,d=[f*i*i+c,f*i*a,u*a,f*i*a,f*a*a+c,-u*i,-u*a,u*i,c],h=new Array(9);for(let p=0;p<3;p++)for(let m=0;m<3;m++){let g=0;for(let y=0;y<3;y++)g+=d[p*3+y]*e[y*3+m];h[p*3+m]=g}return n_(h)}function n_(e){const t=u=>e[u],n=Math.hypot(t(0),t(3),t(6))||1,o=[t(0)/n,t(3)/n,t(6)/n],r=o[0]*t(1)+o[1]*t(4)+o[2]*t(7),s=[t(1)-r*o[0],t(4)-r*o[1],t(7)-r*o[2]],i=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/i,s[1]/i,s[2]/i],c=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];return[o[0],a[0],c[0],o[1],a[1],c[1],o[2],a[2],c[2]]}function o_(e,t,n){return t+n>=e.xGoulot}function r_(){if(l.dlPhase==="calme"||l.dlPhase==="arrivee"){const e=l.dlCalmT+(l.dlPhase==="arrivee"?l.dlT:0);return Yo(Math.min(1,e/oe.paniqueMonte))}return 0}function s_(e){return e.xEntree-Ba()+.5}function dk(e,t,n,o,r,s,i){const c=(Math.abs(s-e.milieu)<=e.g-i+.01?e.xEntree:e.xBouche-i)+n,u=Math.max(Math.min(r,c),o+i),f=u-n;let d=-1/0,h=1/0;for(const m of[-i,0,i]){const g=Vf(e,t,f+m),y=Jf(e,t,f+m);f+m>=e.xBouche?(d=Math.max(d,e.milieu-e.g),h=Math.min(h,e.milieu+e.g)):g!==null&&y!==null&&(d=Math.max(d,g),h=Math.min(h,y))}const p=z(s,d+i,Math.max(d+i,h-i));return[u,p]}function _x(e,t){const n=e/(oe.arriveeMax-oe.freinage/2);return Math.max(.5,t,n)}function Ox(e,t){const n=Math.max(.5,t),o=n*oe.freinage/2,r=e>o?n:n*Math.sqrt(e/o);return Math.max(0,e-Math.max(r,.05))}function Yf(e){const t=1-l.dlS/vl(e);return z((t-.45)/.5,0,1)}function hk(e,t){return Yo((e-.1-.6*t)/.3)}function i_(){l.dlPhase="calme",l.dlT=0,l.dlCalmT=0,un=null,Wa(),jp()}let un=null;function a_(){const e=l.width,t=l.height;if(un&&(un.W!==e||un.H!==t)&&(un=null),!un){const n=Qh("formeDedale"),o=sk??Gq(l.dlForme,n),r=Qh("dedale");un={W:e,H:t,forme:o,rng:r,essais:zq(e,t,pk(oe.cases),o,r),trace:null}}if(!un.trace){const n=un.essais.next();return n.done&&(un.trace=n.value),!1}return!0}function pk(e){return e[Math.min(l.dlCompte,e.length-1)]}function c_(){const e=a_(),t=l.width;let n=!!l.relic||!!l.braise||l.slowActive||l.bouOn||l.bouPop>=0||l.rebuildT>0;for(const s of l.obs)s.ar&&(s.x<-30||s.x>t+30)?s.dead=!0:n=!0;if(n){l.dlCalmT=0;return}if(l.dlCalmT++,l.dlCalmT<oe.blanc||!e||!un?.trace)return;const{plan:o,forme:r}=un.trace;l.dlForme=un.forme,l.dlPlan=o,l.dlLab=Jq(r,un.rng),un=null,l.dlPhase="arrivee",l.dlT=0,l.dlLock=!0,l.dlS=vl(o),l.dlXG=-je,l.dlBoule=0,l.dlEchelle=1,l.dlVx=0,l.dlVy=0,l.dlJeuT=0,l.dlChronoMax=Math.round(pk(oe.chrono)*60),l.dlChrono=l.dlChronoMax,Cq(o)}function vl(e){return l.width+je-e.xPente+Wf(e)+10}function Xf(e){const t=l.dlLab;l.dlPhase="none",l.dlLock=!1,l.dlLab=null,kq(),l.dlPlan=null,l.dlBoule=0,l.dlEchelle=1,l.dlDebris=[],l.dlVx=0,l.dlVy=0,l.dlChrono=0,l.dlChronoMax=0,l.dlCompte++,$f(l,"dl"),l.spawnTimer=Math.max(l.spawnTimer,60),l.lookX=1,l.lookY=0,(!e||!t)&&(l.birdX=l.width/3,l.birdY=l.height/2,l.rebuildT=N6,l.invulnTimer=90)}function l_(e){(l.dlBoule>0||u_(l.dlS,_x(vl(e),l.currentSpeed))<=oe.mue+oe.roulade||o_(e,l.birdX-l.dlS,Pe))&&mk()}function u_(e,t){let n=0;for(;e>0&&n<1e4;)e=Ox(e,t),n++;return n}function mk(){const e=l.dlBoule+1/oe.mue;l.dlBoule=e>1-1e-9?1:e}function f_(){return Pe+(Ba()-Pe)*l.dlBoule}function d_(e,t,n,o,r,s){const i=[],a=Math.max(o-n,r-n-3*s),c=Math.min(e.xEntree+e.cote*.5,r-n+3*s),u=d=>d>=e.xBouche?e.milieu-e.g:Vf(e,t,d),f=d=>d>=e.xBouche?e.milieu+e.g:Jf(e,t,d);for(let d=a;d<c;d+=2){const h=Math.min(d+2,c);i.push([d+n,u(d),h+n,u(h)]),i.push([d+n,f(d),h+n,f(h)])}return i.push([o,-t,o,2*t]),i}function h_(e,t,n,o,r,s,i,a){const c={...r};c.vx=(c.vx+s*oe.elan)*(1-oe.frottement),c.vy=(c.vy+i*oe.elan)*(1-oe.frottement);const u=Math.hypot(c.vx,c.vy);u>oe.vMax&&(c.vx*=oe.vMax/u,c.vy*=oe.vMax/u);const f=([d,h])=>{const p=c.vx*d+c.vy*h;p>=0||(c.vx-=(1+oe.rebond)*p*d,c.vy-=(1+oe.rebond)*p*h)};for(let d=0;d<2;d++){c.x+=c.vx/2,c.y+=c.vy/2;for(const[b,M,v,A]of d_(e,t,n,o,c.x,a)){const w=ck(c,a,b,M,v,A);w&&f(w)}const[h,p]=dk(e,t,n,o,c.x,c.y,a),m=h-c.x,g=p-c.y,y=Math.hypot(m,g);y>1e-9&&f([m/y,g/y]),c.x=h,c.y=p}return c}function p_(e,t,n,o){const r=l.birdX,s=l.birdY;l_(e);const i=f_();if(l.dlBoule>0){const a=o>1?1/o:1,c=h_(e,l.height,l.dlS,l.dlXG,{x:r,y:s,vx:l.dlVx,vy:l.dlVy},t*a,n*a,i);l.birdX=c.x,l.birdY=c.y,l.dlVx=c.vx,l.dlVy=c.vy,l.dlRot=Yp(l.dlRot,c.x-r,c.y-s,oe.boule);return}if(o>.001){const a=ii*Math.min(1,o);l.birdX+=t/o*a,l.birdY+=n/o*a}[l.birdX,l.birdY]=dk(e,l.height,l.dlS,l.dlXG,l.birdX,l.birdY,i),l.dlVx=l.birdX-r,l.dlVy=l.birdY-s}function m_(e,t,n){if(l.dlPhase==="none"){!l.injecting&&!fx(l)&&(l.dlTimer--,l.dlTimer<=0&&i_());return}if(l.dlPeurT++,l.dlPhase==="calme"){c_();return}const o=l.dlPlan,r=l.dlLab;if(!o||!r){Xf(!1);return}l.dlT++;const s=l.dlT;if(l.dlPhase==="arrivee"){l.dlS=Ox(l.dlS,_x(vl(o),l.currentSpeed));const i=1-l.dlS/vl(o);l.dlXG=-je+(s_(o)+je)*i,p_(o,e,t,n),l.dlS<=0&&(l.birdX=Math.max(l.birdX,o.xEntree),l.dlPhase="jeu",l.dlT=0,l.dlJeuT=0,l.dlBoule=Math.max(l.dlBoule,1/oe.mue));return}if(l.dlJeuT++,l.dlPhase==="jeu"){mk(),l.dlChrono=Math.max(0,l.dlChrono-1);const i=n>1?1/n:1,a=l.birdX,c=l.birdY,u=e_(r,{x:a,y:c,vx:l.dlVx,vy:l.dlVy},e*i,t*i,Hf(),l.dlJeuT);if(l.birdX=u.x,l.birdY=u.y,l.dlVx=u.vx,l.dlVy=u.vy,l.dlRot=Yp(l.dlRot,u.x-a,u.y-c,oe.boule),t_(r,l.birdX,l.birdY)){const d=Math.ceil(l.dlChrono/60)*oe.prime;l.souffle+=d,d>0&&l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${d}`,life:60,col:""}),l.dlPhase="porte",l.dlT=0,l.dlVx=0,l.dlVy=0}else l.dlChrono<=0&&(l.dlPhase="effondre",l.dlT=0,l.dlVx=0,l.dlVy=0);return}if(l.dlPhase==="porte"){const[i,a]=Ra(r,r.sortie);l.birdX+=(i-l.birdX)*.25,l.birdY+=(a-l.birdY)*.25,l.dlEchelle=1-Yo((s/oe.porte-.05)/.4),s>=oe.porte&&(l.dlPhase="teleporte",l.dlT=0,l.dlBoule=1,l.dlEchelle=0,l.birdX=i,l.birdY=a,x_(r));return}if(l.dlPhase==="teleporte"){v_(r,s);return}g_(s)}function g_(e){const t=ir;if(e===t.detache&&(N8()||(l.lives--,l.lives>0&&l.coups++),xF(l.lives<=0,l.birdX)),!(e<t.detache||l.lives>0)){Ux(e),e>=t.finPartie&&(l.lives=0,Ai(),Xf(!1),Ha.onDeath());return}e>=t.detache&&!ee()&&l.porteur?y_(e):b_(e)}function y_(e){const t=ir,n=l.porteur;if(!n)return;const{width:o,height:r}=l;for(;n.t<e;)V8(n,o,r);if(e<t.accroche){Ux(e);return}const[s,i]=mF(n,o,r);e>t.accroche&&(l.dlRot=Yp(l.dlRot,s-l.birdX,i-l.birdY,oe.boule)),l.birdX=s,l.birdY=i,l.dlVy=0,l.dlEchelle=i>r+oe.boule*3?0:1,e>=Hs.mue&&(l.dlBoule=Math.max(0,1-(e-Hs.mue)/t.formation)),e>=Hs.mueFin&&(l.lookX=0,l.lookY=-1),e>=Hs.vol&&Xf(!0)}function b_(e){const t=ir.repli;if(e<t.remonte){Ux(e);return}l.dlEchelle=1,$p(),e>=t.mue&&(l.dlBoule=Math.max(0,1-(e-t.mue)/(t.fin-t.mue))),e>=t.fin&&Xf(!0)}function Ux(e){e<=oe.effondre||l.dlEchelle===0||(l.dlVy+=.28,l.birdY+=l.dlVy,l.birdY>l.height+oe.boule*3&&(l.dlEchelle=0,l.dlVy=0))}function x_(e){const t=Hf(),n=l.dlJeuT,o=e.ploie;l.dlDebris=[...m1(e,t,n).map((r,s)=>R5(r,e.contour[s].chute)),...e.murs.map(r=>R5(Fa(r.base,r.graine,t,n,o,10),r.graine))]}function v_(e,t){const n=oe.sortie,o=fk(e,l.height,t),r=o?.ici?{x:o.x,y:o.y,r:o.r+je+.5}:null;for(const a of l.dlDebris)Uq(a,r);l.dlDebris=l.dlDebris.filter(a=>a.y<l.height+400);const s=ma(e)+6,i=l.height/2;if(t<n.crache)l.dlEchelle=0,t>=n.revient&&(l.birdX=s,l.birdY=i);else if(t<n.mue){const a=z((t-n.crache)/(n.atterrit-n.crache),0,1),c=s+n.portee*(1-(1-a)**3);let u=i-n.hauteur*Math.sin(Math.PI*a);t>=n.atterrit&&(u-=4*Math.sin(Math.PI*(t-n.atterrit)/(n.mue-n.atterrit))),l.dlRot=Yp(l.dlRot,c-l.birdX,0,oe.boule),l.birdX=c,l.birdY=u,l.dlEchelle=.35+.65*(1-(1-z(a/.35,0,1))**3)}else l.birdX=s+n.portee,l.birdY=i,l.dlEchelle=1,l.dlBoule=Math.max(0,1-(t-n.mue)/(n.fin-n.mue));t>=n.fin&&Xf(!0)}const Xp=-1,gk=-2,q5=new WeakMap;function Ci(e,t){return e.arcs?.[t]??[e.poly[t],e.poly[(t+1)%e.poly.length]]}function M_(e){if(e.length>2)return e[Math.floor(e.length/2)];const[t,n]=e;return[(t[0]+n[0])/2,(t[1]+n[1])/2]}const Rd=(e,t)=>Math.abs(e[0]-t[0])<.01&&Math.abs(e[1]-t[1])<.01;function w_(e,[t,n]){let o=1/0;for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r],[u,f]=zf(s,i,a,c,t,n);o=Math.min(o,Math.hypot(u-t,f-n))}return o}function A_(e,t){const n=t[0],o=t[t.length-1],r=M_(t);for(const a of YC(e.seauxMurs,r[0],r[1])){const c=e.murs[a].base,u=c[0],f=c[c.length-1];if(Rd(u,n)&&Rd(f,o)||Rd(u,o)&&Rd(f,n))return a}let s=gk,i=.05;return e.contour.forEach((a,c)=>{const u=w_(a.base,r);u<i&&(i=u,s=e.murs.length+c)}),s}function C_(e,t){const n=Jp(e),o=Math.min(t,n/4),r=a=>{let c=a;for(let u=1;u<e.length;u++){const[f,d]=e[u-1],[h,p]=e[u],m=Math.hypot(h-f,p-d);if(c<=m||u===e.length-1){const g=m>0?c/m:0;return[f+(h-f)*g,d+(p-d)*g]}c-=m}return e[0]},s=[r(o)];let i=0;for(let a=1;a<e.length-1;a++){const[c,u]=e[a-1],[f,d]=e[a];i+=Math.hypot(f-c,d-u),i>o&&i<n-o&&s.push(e[a])}return s.push(r(n-o)),s}function yk(e,t){const n=[];for(let o=0;o<e.poly.length;o++){const r=Ci(e,o);for(let s=1;s<r.length;s++){const[i,a]=r[s-1],[c,u]=r[s];i<=t!=c<=t&&n.push({k:o,y:a+(u-a)*(t-i)/(c-i)})}}return n.sort((o,r)=>o.y-r.y)}function bk(e,t,n,o){const r=yk(e,t);let s=null;for(let i=0;i+1<r.length&&(s=[r[i],r[i+1]],!(n<=s[1].y+o));i+=2);return s}function xk(e,t){for(let r=1;r<e.length;r++){const[s,i]=e[r-1],[a,c]=e[r];if(s<=t!=a<=t)return i+(c-i)*(t-s)/(a-s)}const n=e[0],o=e[e.length-1];return Math.abs(n[0]-t)<=Math.abs(o[0]-t)?n[1]:o[1]}function vk(e){let t=1/0,n=-1/0;for(const[o]of e)t=Math.min(t,o),n=Math.max(n,o);return[t,n]}function _5(e,t,n){const o=Ci(e,t);return n*(o[o.length-1][0]-o[0][0])<-1e-9}const k_=.7;function O5(e,t,n){const o=Ci(e,t),[r,s]=o[0],[i,a]=o[o.length-1];return((n<0?r<i:r>i)?a-s:s-a)>k_*Math.abs(i-r)}function Kf(e){const t=q5.get(e);if(t)return t;const{cases:n,ouvert:o}=e,r=n.length,s=e.murs.map(u=>({base:u.base,graine:u.graine,rang:u.rang,bord:!1,n:10}));for(const u of e.contour)s.push({base:u.base,graine:u.graine,rang:0,bord:!0,n:Math.ceil(Jp(u.base)/4)});const i=e.boite,a={traits:s,bords:[],sens:new Int8Array(r),gauche:new Float64Array(r),droite:new Float64Array(r),couches:[],debout:[],impasses:[],droit:e.tour.every(([u,f])=>(u===i.x0||u===i.x1)&&(f===i.y0||f===i.y1))};n.forEach((u,f)=>{const d=u.poly.length,h=new Int32Array(d);for(let b=0;b<d;b++)h[b]=o[f]&1<<b?Xp:A_(e,Ci(u,b));a.bords.push(h);const p=u.fin??u.poly;let m=0;p.forEach(([b,M],v)=>{const[A,w]=p[(v+1)%p.length];m+=b*w-A*M}),a.sens[f]=m>=0?1:-1;const[g,,y]=a0(p);a.gauche[f]=g,a.droite[f]=y});const c=u=>{const[f,d]=u[0],[h,p]=u[u.length-1];return Math.abs(p-d)<=Math.abs(h-f)};return e.murs.forEach((u,f)=>(c(u.base)?a.couches:a.debout).push(s[f])),e.contour.forEach((u,f)=>{const d=s[e.murs.length+f],[h,p]=u.base[0],[m,g]=u.base[u.base.length-1],y=u.rebours?h-m:m-h,b=u.rebours?p-g:g-p;Math.abs(b)<=Math.abs(y)?y>0&&a.couches.push(d):b>0&&a.debout.push(d)}),n.forEach((u,f)=>{const d=o[f];if(!d||d&d-1||f===e.entree||f===e.sortie)return;const h=bk(u,u.x,u.y,0);if(!h)return;const p=a.bords[f]?.[h[1].k];p<0||a.impasses.push({i:f,t:s[p],sol:C_(Ci(u,h[1].k),1.5),yc:h[1].y})}),q5.set(e,a),a}function Zf(){return l.dlPhase==="teleporte"?l.dlT:l.dlPhase==="effondre"?Math.max(0,l.dlT-oe.effondre):0}function U5(){const e=l.dlPlan;if(!e||!l.dlLab)return!1;switch(l.dlPhase){case"arrivee":return Yf(e)>0;case"jeu":case"porte":return!0;case"effondre":return Zf()===0;default:return!1}}function Kp(){const e=l.dlPlan;if(!e||!l.dlLab)return 0;switch(l.dlPhase){case"arrivee":return Yo(Yf(e));case"jeu":case"porte":return 1;case"teleporte":case"effondre":return 1-Yo(Zf()/(mn.retombee*60));default:return 0}}function L_(){const e=l.dlLab,t=Kp();if(!e||t<=0)return null;const n=l.dlPhase==="arrivee"?l.dlS:0,o=e.boite,r=o.x0+n,s=o.x1+n,{y0:i,y1:a}=o,{droit:c}=Kf(e),u=e.tour;return{x0:r,y0:i,x1:s,y1:a,k:t,dedans:(f,d,h)=>f>r&&f<s&&d>i&&d<a+h&&(c||Q0(u,f-n,d)||Q0(u,f-n,d-h))}}const Fd=0,Ng=1,Ru=2,Kc=3,nr=mn.gouttes*2,E_=169,N5=1.2,S_=.035;function Mk(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const wk=(()=>{const e=Mk(53);return Array.from({length:nr},()=>({l:4+e()*5,v:e()}))})();function P_(){return{lab:null,alea:Mk(4321),x:new Float32Array(nr),y:new Float32Array(nr),al:new Float32Array(nr),mode:new Uint8Array(nr).fill(Kc),dir:new Int8Array(nr),cible:new Float32Array(nr),ici:new Int16Array(nr),bord:new Int16Array(nr)}}function Ak(e){return Math.min(nr,Math.round(mn.gouttes*e.cases.length/E_))}function Ck(e,t,n,o){return Fa(e.base,e.graine,t,n,o,e.n)}function kk(e,t,n,o,r,s,i){const[a,c]=e.base[0],[u,f]=e.base[e.base.length-1],d=e.base.length===2&&c===f;if(o<=0)return d?c:n;let h=i.get(e);if(h||(h=Ck(e,o,r,s),i.set(e,h)),d){const g=h.length-1,y=Math.max(0,Math.min(1,(t-a)/(u-a)))*g,b=Math.min(g-1,Math.floor(y)),M=h[b][1],v=h[b+1][1];return M+(v-M)*(y-b)}let p=NaN,m=1/0;for(let g=1;g<h.length;g++){const[y,b]=h[g-1],[M,v]=h[g];if(y<=t==M<=t)continue;const A=b+(v-b)*(t-y)/(M-y);Math.abs(A-n)<m&&(m=Math.abs(A-n),p=A)}return m<1/0?p:xk(h,t)}function Lk(e,t,n,o,r){const s=e.cases[n],i=t.sens[n],a=s.poly.length,c=(o+(r<0?i:-i)+a)%a;if(_5(s,c,i))return{i:n,k:c,passe:!1};if(t.bords[n]?.[c]!==Xp)return null;const u=s.nb[c],f=e.cases[u],d=t.sens[u],h=f.poly.length,p=(f.nb.indexOf(n)+(r<0?d:-d)+h)%h;return _5(f,p,d)?{i:u,k:p,passe:!0}:null}function T_(e,t,n,o,r){const s=e.cases.length*4+8,i=g=>{if(O5(e.cases[n],o,g))return null;let y={i:n,k:o},b=0;for(let M=0;M<s;M++){const v=Lk(e,t,y.i,y.k,g);if(!v)return null;const A=e.cases[v.i];if(O5(A,v.k,g))return null;v.passe&&b++;const w=t.bords[v.i]?.[v.k];if(w===Xp)return{d:b,ligne:Ci(A,v.k)};if(w===gk)return null;y=v}return null},a=i(-1),c=i(1);if(!a&&!c)return null;const u=!!a&&(!c||a.d<c.d||a.d===c.d&&r()<.5),f=u?a:c,[d,h]=D_(f.ligne,u?-1:1),p=h-d,m=Math.min(4,p/4);return{dir:u?-1:1,x:d+m+r()*(p-2*m)}}const Q5=1.5;function D_(e,t){const[n,o]=vk(e),r=e[0][0]<e[e.length-1][0]==t>0?e:[...e].reverse(),[s,i]=r[0];let a=s;for(let c=1;c<r.length;c++){const[u,f]=r[c-1],[d,h]=r[c];if(h>=i-Q5){a=d;continue}a=f===h?u:u+(d-u)*(i-Q5-f)/(h-f);break}return t>0?[s,Math.min(o,Math.max(s,a))]:[Math.max(n,Math.min(s,a)),s]}function j5(e){e.lab=null,e.mode.fill(Kc),e.al.fill(0)}function B_(e){const t=l.dlLab;if(!t){e.lab&&j5(e);return}e.lab!==t&&(j5(e),e.lab=t);const n=Kp(),o=Zf()>0,r=Kf(t),{cases:s}=t,i=Ak(t),a=Hf(),c=l.dlJeuT,u=t.ploie,f=u+2,d=new Map,h=(p,m,g)=>kk(r.traits[p],m,g,a,c,u,d);for(let p=0;p<i;p++){const m=e.mode[p],y=(1+wk[p].v*.8)*mn.chute;if(m===Kc){if(n<=0||o||e.alea()>S_)continue;const M=Math.floor(e.alea()*s.length),v=r.gauche[M],A=r.droite[M]-v,w=Math.min(3,A/4),L=v+w+e.alea()*(A-2*w),E=yk(s[M],L)[0];if(!E)continue;const k=r.bords[M]?.[E.k];e.ici[p]=M,e.x[p]=L,e.y[p]=(k>=0?h(k,L,E.y):E.y)+2,e.mode[p]=Fd,e.al[p]=0;continue}const b=e.ici[p];if(o){const M=e.al[p]-.03;e.y[p]=e.y[p]+y,e.al[p]=Math.max(0,M),e.mode[p]=M<=0?Kc:Fd;continue}if(m===Fd){const M=e.x[p];let v=e.y[p]+y;const A=bk(s[b],M,e.y[p],f)?.[1];if(!A)e.mode[p]=Ru;else{const w=r.bords[b]?.[A.k];if(w>=0){const L=h(w,M,A.y)-N5;if(v>=L){v=L;const E=T_(t,r,b,A.k,e.alea);E?(e.mode[p]=Ng,e.dir[p]=E.dir,e.cible[p]=E.x,e.bord[p]=A.k):e.mode[p]=Ru}}else v>=A.y&&(w===Xp?e.ici[p]=s[b].nb[A.k]:e.mode[p]=Ru)}e.y[p]=v,e.al[p]=Math.min(1,e.al[p]+.08)}else if(m===Ng){const M=e.dir[p],v=e.x[p]+M*mn.glisse;let A=b,w=e.bord[p],L=!1;for(let E=0;E<32;E++){const[k,P]=vk(Ci(s[A],w));if(M<0?v>=k:v<P)break;const S=Lk(t,r,A,w,M);if(!S){L=!0;break}A=S.i,w=S.k}if(e.ici[p]=A,e.bord[p]=w,e.x[p]=v,L)e.mode[p]=Ru;else{const E=r.bords[A]?.[w];E>=0&&(e.y[p]=h(E,v,xk(Ci(s[A],w),v))-N5);const k=e.cible[p];(M>0?v>=k:v<=k)&&(e.mode[p]=Fd)}e.al[p]=Math.min(1,e.al[p]+.08)}else{const M=e.al[p]-.05;e.al[p]=Math.max(0,M),M<=0&&(e.mode[p]=Kc)}}}function R_(e){const t=l.dlPhase==="arrivee";return{arrive:t,f:t?Yf(e):1,s:t?l.dlS:0,tau:Zf(),mol:Hf(),q:l.dlJeuT,reduit:ee()}}const G5=14;function F_(e,t){const[n,o]=e[0];if(e.length===2){const[i,a]=e[1];return[[n,o],[n+(i-n)*t,o+(a-o)*t]]}if(t>=1)return[...e];let r=t*Jp(e);const s=[[n,o]];for(let i=1;i<e.length;i++){const[a,c]=e[i-1],[u,f]=e[i],d=Math.hypot(u-a,f-c);if(r<=d){const h=d>0?r/d:0;return s.push([a+(u-a)*h,c+(f-c)*h]),s}s.push([u,f]),r-=d}return s}function $_(e,t){const n=Kf(e),o=e.ploie,r=s=>{const i=[];for(const a of s){if(t.arrive){const d=a.bord||t.reduit?1:hk(t.f,a.rang);d>.001&&i.push(F_(a.base,d));continue}const c=Ck(a,t.mol,t.q,o);if(t.tau<=0){i.push(c);continue}const u=.5*.3*(.75+.5*a.graine)*t.tau*t.tau,f=G5*(1-Math.exp(-u/G5));i.push(c.map(([d,h])=>[d,h+f]))}return i};return{couches:r(n.couches),debout:r(n.debout)}}const Ek=5;function I_(e,t,n,o){const r=Kf(e),s=new Map;return r.impasses.map(({i,t:a,sol:c,yc:u})=>{const f=e.cases[i],d=t.tau>0?u:kk(a,f.x,u,t.mol,t.q,e.ploie,s),h=t.reduit?1:1+mn.respire*.35*Math.sin(n*.021+i*1.7),p=mn.brumeHaut*e.cote*h*(1-o/Ek),m=d-u;return[...c.map(([g,y])=>[g,y+m]),...[...c].reverse().map(([g,y])=>[g,y+m-p])]})}function q_(e,t){if(t.tau>0){const n=e.boite,o=(n.x0+n.x1)/2,r=(n.y0+n.y1)/2,s=n.x1-n.x0,i=n.y1-n.y0;return[-7,-2.5,2.5,7].map(a=>{const c=(s-2*a)/s,u=(i-2*a)/i;return e.tour.map(([f,d])=>[o+(f-o)*c,r+(d-r)*u])})}return t.arrive?[e.tour.map(([n,o])=>[n+t.s,o])]:[uk(e,t.mol,t.q)]}const vn=16,l2=8,u2=4;let Br=null;function __(e,t){if(!Br){const n=document.createElement("canvas"),o=n.getContext("2d");if(!o)return null;Br={c:n,x:o}}return(Br.c.width!==e||Br.c.height!==t)&&(Br.c.width=e,Br.c.height=t),Br.x}function gu(e,t,n=0,o=0){e.beginPath();for(const r of t){const[s,i]=r[0];e.moveTo(s+n,i+o);for(let a=1;a<r.length;a++){const[c,u]=r[a];e.lineTo(c+n,u+o)}}}function O_(e,t){const n=l.dlLab,o=l.dlPlan,r=Kp();if(!n||!o||r<=.001)return;const s=Kf(n),i=R_(o),{arrive:a,tau:c,reduit:u}=i,{x0:f,y0:d}=n.boite,h=n.boite.x1-f,p=n.boite.y1-d,{ox:m,oy:g}=t,y=!a&&c<=0?uk(n,i.mol,i.q):null;e.fillStyle=t.ciel,e.globalAlpha=c>0?1-Math.pow(1-r,.25):r;for(const B of y?[y]:q_(n,i))gu(e,[B],m,g),e.fill();e.globalAlpha=1;const b=c>0?Yo(c/(mn.retombee*60)):0,M=u?1:1+(mn.resserre-1)*(1-r),v=mn.portee*n.cote*(a?M:1)*(1+1.2*b),A=a?.35+.65*r:1-b,w=2/mn.flou,L=Math.ceil((h+2*vn)*w),E=Math.ceil((p+2*vn)*w),k=__(L,E);if(!k||!Br)return;k.setTransform(1,0,0,1,0,0),k.globalCompositeOperation="source-over",k.globalAlpha=1,k.clearRect(0,0,L,E),k.setTransform(w,0,0,w,(vn-f)*w,(vn-d)*w);const P=s.droit||c>0?null:y??n.tour;P&&(k.save(),gu(k,[P]),k.clip()),k.strokeStyle="#000",k.fillStyle="#000",k.lineCap="butt",k.lineJoin="round";const{couches:S,debout:T}=$_(n,i);for(let B=0;B<l2;B++){const $=(B+1)*v/l2;k.globalAlpha=.04+.42*(1-B/l2),k.lineWidth=$,gu(k,S,0,$/2),k.stroke()}for(let B=0;B<u2;B++){const $=(B+1)*v*.5/u2;k.globalAlpha=(.06+.5*(1-B/u2))*mn.debout,k.lineWidth=$,gu(k,T,-$/2,0),k.stroke()}for(let B=0;B<Ek;B++)k.globalAlpha=mn.brume*.24*(a?r:1),gu(k,I_(n,i,t.image,B)),k.fill();P&&k.restore();const F=k.createLinearGradient(0,d,0,d+p);t.teintes.forEach((B,$)=>F.addColorStop($/Math.max(1,t.teintes.length-1),B)),k.globalCompositeOperation="source-in",k.globalAlpha=1,k.fillStyle=F,k.fillRect(f-vn,d-vn,h+2*vn,p+2*vn),e.globalAlpha=A,e.drawImage(Br.c,0,0,(h+2*vn)*w,(p+2*vn)*w,m+f-vn+i.s,g+d-vn,h+2*vn,p+2*vn),e.globalAlpha=1}function U_(e,t,n,o,r){const s=t.lab;if(!s)return;const a=Zf()>0?1:Kp();if(a<=0)return;const c=Ak(s),u=n+(l.dlPhase==="arrivee"?l.dlS:0);e.lineCap="round",e.lineWidth=.7;const f=10;for(let d=1;d<=f;d++){let h=!0;e.beginPath();for(let p=0;p<c;p++){const m=t.al[p];if(t.mode[p]===Kc||m<=.01||Math.ceil(m*f)!==d)continue;const g=t.x[p]+u,y=t.y[p]+o,b=wk[p].l;e.moveTo(g,y),t.mode[p]===Ng?e.lineTo(g-t.dir[p]*b*.8,y):t.mode[p]===Ru?e.lineTo(g+.5,y):e.lineTo(g,y-b),h=!1}h||(e.strokeStyle=r(mn.encreGouttes*a*d/f),e.stroke())}}const f2=2026,N_=7e3,Q_=2200,$d=1500,z5=10,Zc=.4,j_=2,G_=8e6;function z_(e,t,n){return n*Zc+n*.45+Math.sin(e/t*Math.PI*2)*n*.35}function V_(e,t,n){const o=e*2*t*(1+2*Zc),r=Math.min(j_,Math.max(1,n));return o>0?Math.min(r,Math.sqrt(G_/o)):r}function*J_(e,t,n,o){const r=Math.max(1,t*2),s=n*(1+2*Zc),i=V_(t,n,o),a=document.createElement("canvas");a.width=Math.max(1,Math.round(r*i)),a.height=Math.max(1,Math.round(s*i));const c=a.getContext("2d");if(!c)return null;c.scale(i,i);const u=No(f2),f=()=>(u()+u()+u()+u()-2)/2;c.fillStyle=_e.fond,c.fillRect(0,0,r,s);const d=(b,M,v,A,w)=>{for(const L of[0,-s,s])if(!(L&&(M+L+v<=0||M+L-v>=s)))for(const E of[-r,0,r]){const k=c.createRadialGradient(b+E,M+L,0,b+E,M+L,v);k.addColorStop(0,`rgba(${A},${w})`),k.addColorStop(1,`rgba(${A},0)`),c.fillStyle=k,c.fillRect(b+E-v,M+L-v,2*v,2*v)}},h=b=>z_(b,r,n);for(let b=0;b<6;b++)d(u()*r,u()*s,(.2+u()*.3)*n,u()<.5?_e.nebuleuses[0]:_e.nebuleuses[1],.12);yield;for(let b=0;b<90;b++){const M=u()*r;d(M,h(M)+f()*n*.12,(.1+u()*.2)*n,u()<.7?_e.lueurs[0]:_e.lueurs[1],.07),b%z5===z5-1&&(yield)}for(let b=0;b<N_;b++){const M=u()*r,v=h(M)+f()*n*.16;c.fillStyle=`rgba(${u()<.8?_e.etoiles[0]:_e.etoiles[1]},${.25+u()*.6})`,c.fillRect(M,v,u()<.94?.8:1.5,u()<.94?.8:1.5),b%$d===$d-1&&(yield)}for(let b=0;b<40;b++){const M=u()*r;d(M,h(M)+f()*n*.04,(.04+u()*.08)*n,_e.poussiere,.5)}yield;for(let b=0;b<Q_;b++){c.fillStyle=`rgba(${_e.etoiles[0]},${.2+u()*.55})`;const M=u()<.92?.8:1.6;c.fillRect(u()*r,u()*s,M,M),b%$d===$d-1&&(yield)}const p=r*.3,m=n*Zc+n*.22,g=n*.07;W_(c,r,s,{x:p,y:m,r:g},No(f2+1)),yield,H_(c,p,m,g,i,No(f2+2));const y=e.createPattern(a,"repeat");return y?{motif:y,periode:r,marge:n*Zc,densite:i}:null}function W_(e,t,n,o,r){const s=_e.brillantes;for(let i=0;i<s.n;i++){let a=r()*t,c=n*(.1+r()*.8);Math.hypot(a-o.x,c-o.y)<o.r*4&&(a=(a+t*.5)%t,c=n-c);const u=.55+r()*.45,f=r()<.7?_e.etoiles[0]:_e.etoiles[1],d=s.lueur*(.6+u*.6),h=u>.8?s.rais*u:0;for(const p of[-t,0,t]){const m=a+p;if(m+d+h<0||m-d-h>t)continue;const g=e.createRadialGradient(m,c,0,m,c,d);if(g.addColorStop(0,`rgba(${f},${.55*u})`),g.addColorStop(.25,`rgba(${f},${.18*u})`),g.addColorStop(1,`rgba(${f},0)`),e.fillStyle=g,e.fillRect(m-d,c-d,2*d,2*d),h>0)for(const[y,b]of[[1,0],[0,1]]){const M=e.createLinearGradient(m-y*h,c-b*h,m+y*h,c+b*h);M.addColorStop(0,`rgba(${f},0)`),M.addColorStop(.5,`rgba(${f},${.5*u})`),M.addColorStop(1,`rgba(${f},0)`),e.strokeStyle=M,e.lineWidth=.7,e.beginPath(),e.moveTo(m-y*h,c-b*h),e.lineTo(m+y*h,c+b*h),e.stroke()}e.beginPath(),e.arc(m,c,.9+u*.7,0,Math.PI*2),e.fillStyle=`rgba(${f},1)`,e.fill()}}}function H_(e,t,n,o,r,s){const i=_e.lune,a=Math.PI*2,c=o*i.halo.r,u=e.createRadialGradient(t+o*.35,n,o*.7,t+o*.2,n,c);u.addColorStop(0,`rgba(${i.lueur},${i.halo.a})`),u.addColorStop(1,`rgba(${i.lueur},0)`),e.fillStyle=u,e.fillRect(t-c,n-c,2*c,2*c),e.beginPath(),e.arc(t,n,o,0,a),e.fillStyle=_e.fond,e.fill();const f=Math.max(2,Math.ceil(2*o*r)+2),d=document.createElement("canvas");d.width=f,d.height=f;const h=d.getContext("2d");if(!h)return;h.scale(r,r),h.translate(f/r/2,f/r/2),h.beginPath(),h.arc(0,0,o,0,a),h.fillStyle=_e.planete,h.fill(),h.globalCompositeOperation="source-atop";for(const[A,w,L]of i.mers){const E=h.createRadialGradient(A*o,w*o,0,A*o,w*o,L*o);E.addColorStop(0,`rgba(${i.mer},0.55)`),E.addColorStop(.6,`rgba(${i.mer},0.4)`),E.addColorStop(1,`rgba(${i.mer},0)`),h.fillStyle=E,h.fillRect((A-L)*o,(w-L)*o,2*L*o,2*L*o)}for(let A=0;A<i.crateres;A++){const w=s()*a,L=Math.sqrt(s())*.9,E=Math.cos(w)*L*o,k=Math.sin(w)*L*o,P=o*(.035+s()*s()*.11);h.beginPath(),h.arc(E,k,P,0,a),h.fillStyle="rgba(70,70,78,0.22)",h.fill(),h.lineWidth=Math.max(.4,P*.35),h.beginPath(),h.arc(E,k,P*.8,-Math.PI/2.4,Math.PI/2.4),h.strokeStyle="rgba(40,40,48,0.35)",h.stroke(),h.beginPath(),h.arc(E,k,P*.8,Math.PI-Math.PI/2.4,Math.PI+Math.PI/2.4),h.strokeStyle=`rgba(${i.lueur},0.4)`,h.stroke()}const p=h.createRadialGradient(0,0,o*.55,0,0,o);p.addColorStop(0,"rgba(20,20,26,0)"),p.addColorStop(1,"rgba(20,20,26,0.35)"),h.fillStyle=p,h.fillRect(-o,-o,2*o,2*o);const m=t-f/r/2,g=n-f/r/2,y=A=>{const w=e.globalAlpha;e.globalAlpha=w*A,e.drawImage(d,m,g,f/r,f/r),e.globalAlpha=w};y(i.cendree),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in";const b=document.createElement("canvas");b.width=f,b.height=f;const M=b.getContext("2d");if(!M)return;M.scale(r,r),M.translate(f/r/2,f/r/2);const v=10;M.fillStyle="#000",M.globalAlpha=1/v;for(let A=0;A<v;A++){const w=i.terminateur+i.flou*(A/(v-1)-.5);M.beginPath(),M.arc(0,0,o,-Math.PI/2,Math.PI/2),w>=0?M.ellipse(0,0,Math.max(.001,w*o),o,0,Math.PI/2,-Math.PI/2,!0):M.ellipse(0,0,Math.max(.001,-w*o),o,0,Math.PI/2,3*Math.PI/2,!1),M.fill()}h.drawImage(b,0,0),y(1)}const Rr=_e.filantes;function Y_(e,t,n){if(!(e>=0)||t<=0||n<=0)return null;const o=Math.floor(e/Rr.periode),r=Math.max(0,Rr.periode-Rr.duree),s=o*Rr.periode+Re(8,o,0,0)*r,i=(e-s)/Rr.duree;if(i<0||i>1)return null;const a=Re(8,o,1,0)<.5?-1:1,c=.25+Re(8,o,2,0)*.45,u=a/Math.hypot(1,c),f=c/Math.hypot(1,c),d=Rr.course*t,h=a>0?t*(.08+Re(8,o,3,0)*.55):t*(.37+Re(8,o,3,0)*.55),p=n*(.06+Re(8,o,4,0)*.4),m=1-(1-i)*(1-i),g=h+u*d*m,y=p+f*d*m,b=Rr.trainee*d*Math.min(1,i*3);return{x:g,y,qx:g-u*b,qy:y-f*b,eclat:Math.sin(Math.PI*i)}}function X_(e,t,n,o,r,s){const i=Y_(t,r,s);if(!i||i.eclat<=.01)return;const a=_e.etoiles[0],c=n+i.x,u=o+i.y,f=e.createLinearGradient(n+i.qx,o+i.qy,c,u);f.addColorStop(0,`rgba(${a},0)`),f.addColorStop(1,`rgba(${a},${.9*i.eclat})`),e.save(),e.lineCap="round",e.lineWidth=Rr.largeur,e.strokeStyle=f,e.beginPath(),e.moveTo(n+i.qx,o+i.qy),e.lineTo(c,u),e.stroke();const d=Rr.largeur*3,h=e.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(${a},${i.eclat})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,u-d,2*d,2*d),e.restore()}const Qg=375,K_=(e,t,n)=>e+(t-e)*n,Z_=(e,t)=>(e%t+t)%t,g1=4;function Sk(){return{debut:Ge,fin:mr()}}const eO=Array.from({length:g1},Sk);function Nx(e){return eO[e]??Sk()}function tO(e,t){const{debut:n,fin:o}=Nx(e);return Math.max(0,Math.min(1,(t-n)/(o-n)))}function nO(e,t){return t>=Nx(e).fin}function Pk(e,t){if(!e.length)return 0;const n=Math.max(0,Math.min(e.length-1,Math.floor(t)));return e[n]}function oO(e,t,n,o,r){return r.vit[e]*(n.d0+Pk(o,t))/n.s0}function rO(e,t,n){const o=e.cretes[t],r=Z_(n,e.periode[t])/2,s=Math.min(o.length-2,Math.floor(r));return K_(o[s],o[s+1],r-s)}function sO(e,t){let n=1/0;for(const o of e.cretes[t])n=Math.min(n,o);return n}function Xa(e){const t=e.y+e.h*_.horizon,n=e.y+e.h*_.bas,o=_.profondeur;return{cx:e.x+e.w/2,cy:t,f:(n-t)*o/(1-_.boule),zb:o}}function d2(e,t){const n=(t-e.za)/_.longueur;return[e.xa+(e.xb-e.xa)*n,e.ya+(e.yb-e.ya)*n]}function iO(e,t){const n=_.longueur,o=Math.floor((e+_.proche)/n-1)+1,r=Math.ceil((e+_.loin)/n),s=new Float64Array(r-o+2),i=new Float64Array(r-o+2);if(t){const{table:c}=t,u=e+_.profondeur,f=m8({avance:e}),d=ag(c,f),h=Wh(c,f),p=Math.max(o,Math.min(r,Math.floor(u/n))),m=M=>M*n+n/2-_.entree,g=M=>go.courbe*(ag(c,m(M))-d),y=M=>go.courbe*(Wh(c,m(M))-h),b=M=>M-o;s[b(p)]=-g(p)*(u-p*n),i[b(p)]=-y(p)*(u-p*n);for(let M=p+1;M<=r+1;M++)s[b(M)]=s[b(M-1)]+g(M-1)*n,i[b(M)]=i[b(M-1)]+y(M-1)*n;for(let M=p-1;M>=o;M--)s[b(M)]=s[b(M+1)]-g(M)*n,i[b(M)]=i[b(M+1)]-y(M)*n}const a=[];for(let c=r;c>=o;c--){const u=c*n-e,f=Math.max(_.proche,u),d=Math.min(_.loin,u+n);if(d<=f)continue;const h=Math.pow(Math.max(0,1-(f+d)/2/_.loin),1.2),p=c-o;a.push({k:c,z0:f,z1:d,fondu:h,za:u,xa:s[p],xb:s[p+1],ya:i[p],yb:i[p+1]})}return a}function Qx(e,t){const n=m8(e),o=-(ag(e.table,n)/(Math.PI/2)*t.w*go.glisse),r=Wh(e.table,n)/(Math.PI/4)*t.h*go.leve*go.glisse,s=Zc*t.h;return{x:o,y:Math.max(-s,Math.min(s,r))}}function Tk(e,t){const n=-Math.PI/2+e.roulis,o=e.chute>=0?e.chute*q:0,r=jB(e)+2.4*o*o,s=t.zb+rx(e.sortie??-1,ee()).recul;return{x:t.cx+t.f*r*Math.cos(n)/s,y:t.cy-t.f*r*Math.sin(n)/s,r:t.f*_.boule/s}}function aO(e,t=!1){return e.chute>=0?Math.max(0,1-1.8*e.chute*q):e.grace>0&&!e.immortel?t?.5:Math.floor(e.grace/6)%2?.3:1:1}const ut=(e,t)=>`rgba(${e.join(",")},${t})`,V5=4,J5=.03,yu=3,cO=.012,Fu=(e,t)=>(e%t+t)%t,as=10.5,jx=.4,Dk=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Gx=Dk(J),Xi=Dk(et),lO=Gx.map((e,t)=>Math.round(e+(Xi[t]-e)*.42)),uO=Gx.map((e,t)=>Math.round(e+(Xi[t]-e)*.21));function Bk(e,t,n,o,r){const s=ee(),{dx:i,dy:a}=r.contact;e.save(),e.translate(t,n);{const y=Math.atan2(a,i);e.translate(i*o,a*o),e.rotate(y),e.scale(1-Kt.ecrase,1+Kt.ecrase*.5),e.rotate(-y),e.translate(-i*o,-a*o)}const c=y=>{e.fillStyle=y,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill()};c(J);let u=e.createRadialGradient(-.38*o,-.42*o,0,-.2*o,-.2*o,o*1.25);u.addColorStop(0,ut(lO,.85*Kt.volume)),u.addColorStop(.45,ut(uO,.5*Kt.volume)),u.addColorStop(1,ut(Gx,0)),c(u);const f=s?1:3;e.lineCap="round";for(let y=0;y<f;y++){const b=y?sB(r.balle,r.w,q*Kt.flou*y):r.balle,M=Kt.couture.force*(y?.4:1)/(f>1?1.25:1);aB(b,o).forEach((v,A)=>{if(v.length){e.lineWidth=Kt.couture.large*o*[.55,.8,1][A],e.strokeStyle=ut(Xi,M*[.35,.7,1][A]),e.beginPath();for(let w=0;w+3<v.length;w+=4)e.moveTo(v[w],v[w+1]),e.lineTo(v[w+2],v[w+3]);e.stroke()}})}u=e.createRadialGradient(-.12*o,-.14*o,o*.45,0,0,o*1.02),u.addColorStop(0,ut(_.sombre,0)),u.addColorStop(1,ut(_.sombre,.85*Kt.bord)),c(u);const d=i*o*1.55,h=a*o*1.55;u=e.createRadialGradient(d,h,o*.62,d,h,o*1.05),u.addColorStop(0,ut(_.lumiere,.55*Kt.verre)),u.addColorStop(1,ut(_.lumiere,0)),c(u);const p=-.4*o,m=-.45*o;u=e.createRadialGradient(p,m,0,p,m,.42*o),u.addColorStop(0,ut(Xi,.35*Kt.reflet)),u.addColorStop(1,ut(Xi,0)),c(u),u=e.createRadialGradient(p,m,0,p,m,.12*o),u.addColorStop(0,ut(Xi,.9*Kt.reflet)),u.addColorStop(1,ut(Xi,0)),c(u);const g=r.liseA??1;if(g>.004){const y=e.globalAlpha;e.globalAlpha=y*g,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.lineWidth=jx,e.strokeStyle=r.lisere,e.stroke(),e.globalAlpha=y}e.restore()}function fO(e,t,n=!1){if(n)return{x:0,y:0};const{dx:o,dy:r}=e8(e.roulis),s=p8(e)%1*_.longueur/e.vitesse,i=Math.max(0,1-9*s),a=Kt.cahots*t*Math.sin(Math.PI*i),c=Kt.tremble*t*e.peur;return{x:-o*a+c*Math.sin(e.age*1.9),y:-r*a+c*Math.cos(e.age*2.3)}}function dO(e,t,n){return new DOMMatrix().translateSelf(t.x+Fu(n.x,e.periode),t.y-e.marge+n.y).scaleSelf(1/e.densite,1/e.densite)}function hO(){return _.voile*_.paroi.voile}function jg(e,t,n,o){const r=rx(t.sortie,ee());if(r.opacite<=0)return;const s=r.recul>0?{...t,avance:t.avance-r.recul}:t,i=Xa(n),{cx:a,cy:c,f:u}=i,f=_.cases,d=_.longueur,h=Math.PI*2/f,p=o?.rogne??n,m=_.paroi,g=m.lignes;e.save(),e.globalAlpha*=r.opacite,e.beginPath(),e.rect(p.x,p.y,p.w,p.h),e.clip();const y=(E,k,P,S=1)=>a+u*(S*Math.cos(E)+P)/k,b=(E,k,P,S=1)=>c-u*(S*Math.sin(E)+P)/k,M=[],v=iO(s.avance,s);for(const E of v){const{k,z0:P,z1:S,fondu:T}=E;if(o&&u/S>o.rayonMax)continue;const[F,B]=d2(E,P),[$,I]=d2(E,S),R=da(s,k),N=da(s,k-1),O=G=>!!R&&R.trous[Fu(G,f)]===1,Y=G=>!!N&&N.trous[Fu(G,f)]===1,W=G=>{const H=G*h+s.tour,re=H+h;e.moveTo(y(H,P,F),b(H,P,B)),e.lineTo(y(re,P,F),b(re,P,B)),e.lineTo(y(re,S,$),b(re,S,I)),e.lineTo(y(H,S,$),b(H,S,I)),e.closePath()};e.beginPath();for(let G=0;G<f;G++)O(G)||W(G);e.fillStyle=ut(_.verre,hO()*T),e.fill();const te=Math.pow(Math.max(0,1-P/_.loin),g.fuite)*T;if(te>.01){const G=re=>{e.beginPath();for(let ye=0;ye<g.n;ye++){const Me=s.tour+(ye+.5)*Math.PI*2/g.n+re;O(Math.floor(Fu(Me-s.tour,Math.PI*2)/h))||(e.moveTo(y(Me,P,F),b(Me,P,B)),e.lineTo(y(Me,S,$),b(Me,S,I)))}},H=Math.max(g.fine,Math.min(g.epaisse,g.largeur/P));G(0),e.lineWidth=H,e.strokeStyle=ut(_.clair,g.force*te),e.stroke(),G(g.filet.ecart),e.lineWidth=Math.max(g.fine*.7,H*g.filet.largeur),e.strokeStyle=ut(_.clair,g.filet.force*te),e.stroke()}const se=k*d-s.avance,ge=(P+S)/2;if(R?.givre&&se>_.proche&&ge<_.givre){const G=Math.min(1,(_.givre-ge)/2)*T,H=1/se,re=1/(se+d),ye=(E.xb-E.xa)/d,Me=(E.yb-E.ya)/d,Wt=E.xa-ye*E.za,Ee=E.ya-Me*E.za,bn=(Ce,Es)=>a+u*ye+u*(Math.cos(Ce*h+s.tour)+Wt)*(H+(re-H)*Es),Ls=(Ce,Es)=>c-u*Me-u*(Math.sin(Ce*h+s.tour)+Ee)*(H+(re-H)*Es),{pointes:Ht,cristaux:xn}=R.givre;e.beginPath();for(let Ce=0;Ce+5<Ht.length;Ce+=6)e.moveTo(bn(Ht[Ce],Ht[Ce+1]),Ls(Ht[Ce],Ht[Ce+1])),e.lineTo(bn(Ht[Ce+2],Ht[Ce+3]),Ls(Ht[Ce+2],Ht[Ce+3])),e.lineTo(bn(Ht[Ce+4],Ht[Ce+5]),Ls(Ht[Ce+4],Ht[Ce+5])),e.closePath();e.fillStyle=ut(_.pointe,.18*G),e.fill(),e.lineWidth=.8,e.strokeStyle=ut(_.pointeTrait,.6*G),e.stroke(),e.beginPath();for(let Ce=0;Ce+3<xn.length;Ce+=4)e.moveTo(bn(xn[Ce],xn[Ce+1]),Ls(xn[Ce],xn[Ce+1])),e.lineTo(bn(xn[Ce+2],xn[Ce+3]),Ls(xn[Ce+2],xn[Ce+3]));if(e.strokeStyle=ut(_.cristal,.85*G),e.stroke(),ge>.5){const[Ce,Es]=d2(E,ge);for(let _i=0;_i<f;_i++)O(_i)&&M.push([k,_i,ge,Ce,Es])}}const V=Fu(k,m.joint)===0,j=G=>{e.beginPath();for(let H=0;H<f;H++){const re=H*h+s.tour;!G&&O(H)!==O(H-1)&&(e.moveTo(y(re,P,F),b(re,P,B)),e.lineTo(y(re,S,$),b(re,S,I))),(G?!(O(H)&&Y(H)):O(H)!==Y(H))&&(e.moveTo(y(re,P,F),b(re,P,B)),e.lineTo(y(re+h,P,F),b(re+h,P,B)))}},X=Math.max(.3,Math.min(2.4,1.4/P));for(const G of V?[!1,!0]:[!1]){const H=G?m.jointForce:1;j(G),e.lineWidth=(G?X*.6:X)+1.4,e.strokeStyle=ut(_.clair,_.lisere*H*T),e.stroke(),e.lineWidth=G?X*.6:X,e.strokeStyle=ut(_.sombre,.95*H*T),e.stroke()}}if(M.length&&!ee()){const E=s.age*q,k=Array.from({length:V5*yu},()=>[]);let P=0,S=0;const T=(B,$,I,R)=>{const N=Math.max(_.proche,$);R.push(y(B,N,P,I),b(B,N,S,I))};for(const[B,$,I,R,N]of M){P=R,S=N;const O=($+.5)*h+s.tour,Y=Math.pow(Math.max(0,1-I/_.loin),1.2)*.45*_.brume;for(let W=0;W<_.filets;W++){const te=Ir(B,$,20,W),se=Ir(B,$,21,W),ge=Ir(B,$,22,W),V=(E*.42+W/_.filets+ge)%1,j=.42*Math.sin(Math.PI*V)*Y*Math.min(1,I/3);if(j<cO)continue;const X=Math.max(.8,Math.min(3.5,5/I))*(.6+se),G=[];for(const ye of[Math.max(0,V-.05),V])if(ye<.72){const Me=gt(ye/.72);T(O+(te-.5)*h*5*(1-Me),I+(se*1.6-.3)*d*5*(1-Me),.97,G)}else{const Me=(ye-.72)/.28;T(O+(ge-.5)*h*.8*Me,I+(ge-.5)*d*Me,1+Me*.9,G)}if(Math.hypot(G[2]-G[0],G[3]-G[1])<1)continue;const H=Math.min(V5-1,Math.floor(j/J5)),re=Math.min(yu-1,Math.floor(X/1.4));k[H*yu+re].push(...G)}}e.lineCap="round",e.strokeStyle=ut(_.brumeTeinte,1);const F=e.globalAlpha;k.forEach((B,$)=>{if(B.length){e.globalAlpha=F*(Math.floor($/yu)+.5)*J5,e.lineWidth=($%yu+.5)*1.4,e.beginPath();for(let I=0;I+3<B.length;I+=4)e.moveTo(B[I],B[I+1]),e.lineTo(B[I+2],B[I+3]);e.stroke()}}),e.globalAlpha=F,e.lineCap="butt"}const A=Tk(s,i),w=aO(s,ee()),L=e.globalAlpha;if(e.globalAlpha=L*w,w>0&&(o?.zephyr??!0)){const E=ee(),k=fO(s,A.r,E||s.chute>=0||!!s.arret),P=A.x+k.x,S=A.y+k.y,T=A.r,F=()=>Bk(e,P,S,T,{balle:s.balle,w:s.sortie>=0?[0,0,0]:GB(s),contact:e8(s.roulis),lisere:s.eclair>0?ex:et});o?.balle?o.balle(e,P,S,T,F):F()}e.globalAlpha=L,e.restore()}const j0=Math.PI*2,Rk=(e,t,n)=>Math.max(t,Math.min(n,e)),Gg=e=>{const t=Rk(e,0,1);return t*t*(3-2*t)};function pO(e,t){return Math.max(Math.hypot(t.x-e.x,t.y-e.y),Math.hypot(t.x+t.w-e.x,t.y-e.y),Math.hypot(t.x-e.x,t.y+t.h-e.y),Math.hypot(t.x+t.w-e.x,t.y+t.h-e.y))<=e.r-1}function Fk(e,t,n,o=!1){const r=Xa(n);return D$(o?Math.min(e,AC):e,t,{x:r.cx,y:r.cy})}function mO(e,t,n,o,r=0){if(e.gcPhase==="none")return null;const s=Xa(n),i={x:s.cx,y:s.cy},a={sphere:null,fond:i,echelle:1,couvre:!1,fondu:0,anneau:0,largeur:0,fil:0,decal:{x:0,y:0},ciel:-1};switch(e.gcPhase){case"tube":case"choix":{const c=o?-1:Math.max(0,e.gcT-Sr)*q;return{...a,couvre:!0,decal:W5(e,n,o),ciel:c}}case"retour":return{...a,decal:W5(e,n,o)};default:{const c=Ho(e.gcT),u=Fk(e.gcT,t,n,o),f=o?c.entree:0,d=Math.hypot(t.w,t.h)/2,h=u.r>0?(1-Gg((u.r-.85*d)/(.25*d)))*EC(e.gcT)*(1-c.entree):0;return{...a,sphere:u.r>0?u:null,echelle:u.r/Uf(t,i),couvre:f>=1||u.r>0&&pO(u,t),fondu:f,anneau:Math.min(1,dl.anneau*h*(1+r)),largeur:Mt.point.contour*t.h/ne.ecranRef,fil:dl.fil*(1-Gg(c.entree/.6))}}}}function W5(e,t,n){const o=e.gcTube,r=o?Qx(o,t):{x:0,y:0};return{x:(n?0:-Math.max(0,e.gcT-Sr)*q*_.derive)+r.x,y:r.y}}function $k(e=l){switch(e.gcPhase){case"none":return 0;case"montee":{const[t,n]=dl.pluie;return Gg((e.gcT*q-t)/(n-t))}case"retour":return rI(Math.max(0,e.gcRetour)*q);default:return 1}}function zx(e=l){return e.gcPhase!=="none"}const bu=3;function gO(e=l,t=null){const n=o=>Math.round(Rk(o,0,1)*8)*bu;switch(e.gcPhase){case"montee":case"effondrement":case"entree":return t?[4*bu]:nO(g1-1,e.gcT)?[3*bu]:[];case"tube":case"choix":return[bu];case"retour":return[2*bu,n(FC(Math.max(0,e.gcRetour)*q))];default:return[]}}const Ik=[1024,512,256,128,64];let yr=null,$u=null,y1="",Ml=[],uh="",wc=null;function Vx(e,t,n,o,r){e.motif.setTransform(new DOMMatrix().translateSelf(t.x,t.y).scaleSelf(n,n).translateSelf(-o.x,-o.y).multiplySelf(dO(e,{x:0,y:0},r)))}function*yO(e,t,n){const o=[];let r=null;for(const s of Ik){const i=document.createElement("canvas");i.width=s,i.height=s;const a=i.getContext("2d");if(!a)return;if(r)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(r,0,0,s,s);else{const c=s/(2*n);Vx(e,{x:s/2,y:s/2},c,t,{x:0,y:0}),a.fillStyle=e.motif,a.fillRect(0,0,s,s)}a.globalCompositeOperation="destination-in",a.beginPath(),a.arc(s/2,s/2,s/2,0,j0),a.fill(),r=i,o.unshift(i),yield}qk(Ml),Ml=o}function qk(e){for(const t of e)t.width=0}function bO(e,t,n){const o=window.devicePixelRatio||1,r=`${t.w}x${t.h}x${o}`;if(r!==y1&&(y1=r,uh="",wc=null,$u=J_(e,t.w,t.h,o)),$u){const a=$u.next();a.done&&(yr=a.value,$u=null);return}if(!yr||!n.sphere)return;const s=Uf(t,n.fond),i=`${Math.round(n.fond.x)},${Math.round(n.fond.y)},${Math.round(s)}`;i!==uh&&(uh=i,wc=yO(yr,n.fond,s)),wc&&wc.next().done&&(wc=null)}function xO(){yr=null,$u=null,y1="",qk(Ml),Ml=[],uh="",wc=null}function vO(e,t,n,o,r=0){if(l.gcPhase==="none")return y1&&xO(),null;const s={x:0,y:0,w:t,h:n},i={x:o.x,y:o.y,w:l.width,h:l.height},a=mO(l,s,i,ee(),r);return a&&bO(e,s,a),a}function Jx(e,t,n,o,r,s,i,a){yr?(Vx(yr,n,o,t.fond,t.decal),e.fillStyle=yr.motif):e.fillStyle=_e.fond,e.fillRect(r,s,i,a)}function MO(e,t,n){e.fillStyle=_e.fond,e.fillRect(0,0,t,n)}function wO(e,t,n,o){const r=t.sphere;Jx(e,t,r??t.fond,r?t.echelle:1,0,0,n,o),t.ciel>=0&&X_(e,t.ciel,0,0,n,o)}function AO(e,t,n,o){Jx(e,t,t.fond,1,0,0,n,o)}function CO(e,t,n,o,r){const s=t.sphere;if(s){const i=2*s.r*(window.devicePixelRatio||1),a=Ml.find(c=>c.width>=i);if(a)e.drawImage(a,s.x-s.r,s.y-s.r,2*s.r,2*s.r);else{const c=i<=Ik[0]&&!Ml.length;e.beginPath(),e.arc(s.x,s.y,s.r,0,j0),yr&&!c?(Vx(yr,s,t.echelle,t.fond,t.decal),e.fillStyle=yr.motif):e.fillStyle=_e.fond,e.fill()}if(t.anneau>.004&&kO(e,s,t.anneau,t.largeur),t.fil>.004){const c=t.anneau>.004?t.largeur+dl.filLargeur/2:0;e.beginPath(),e.arc(s.x,s.y,Math.max(.5,s.r+c),0,j0),e.lineWidth=dl.filLargeur,e.strokeStyle=r;const u=e.globalAlpha;e.globalAlpha=u*t.fil,e.stroke(),e.globalAlpha=u}}if(t.fondu>0){const i=e.globalAlpha;e.globalAlpha=i*t.fondu,Jx(e,t,t.fond,1,0,0,n,o),e.globalAlpha=i}}function kO(e,t,n,o){const[r,s,i]=dl.lumiere;e.beginPath(),e.arc(t.x,t.y,t.r+o,0,j0),e.arc(t.x,t.y,t.r,0,j0,!0),e.fillStyle=`rgba(${r},${s},${i},${Math.min(1,n).toFixed(4)})`,e.fill()}const H5=Math.PI*2,fh=(e,t,n)=>Math.max(t,Math.min(n,e)),Y5=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],dh=(e,t=1)=>`rgba(${Math.round(fh(e[0],0,255))},${Math.round(fh(e[1],0,255))},${Math.round(fh(e[2],0,255))},${t})`,en=4,h2=3;function LO(e,t,n,o){let r=0;return[[150,.5],[70,.33],[33,.17]].forEach(([i,a],c)=>{const u=H5*Math.max(1,Math.round(n/(i*o)))/n;r+=a*Math.sin(u*t+H5*Ex(e,c,31,7))}),r*xe.monts.ondulation*o}function EO(e,t,n,o,r){const s=n/375,{D:i,K:a}=r.front,c=[];for(let f=-en;f<=t+en;f+=en){const d=f+o.dec;c.push(o.crete(d)+LO(o.i,d,o.per,s)+i-a*f)}const u=(f,d)=>{e.beginPath(),d&&e.moveTo(-en,n+20),c.forEach((h,p)=>e.lineTo(-en+p*en,h+f)),d&&(e.lineTo(t+en,n+20),e.closePath())};if(e.setTransform(1,0,0,1,0,0),!r.seche){const f=xe.monts.douceur*s;e.globalCompositeOperation="destination-out",e.fillStyle="#000";let d=1;for(let h=0;h<h2;h++){const p=1-(h+1)/h2;e.globalAlpha=d>0?1-p/d:1,d=p,u(f*(h/(h2-1)-.5),!0),e.fill()}e.globalAlpha=1}if(r.mouille>.004){const f=xe.monts.perleLarg*s,d=xe.monts.traine*s;e.globalCompositeOperation="source-atop",e.strokeStyle=dh(o.perle),e.lineJoin="round";for(const[h,p,m]of[[-f/2,f,1],[-f-d/4,d/2,.5],[-f-d/2,d,.25]])e.globalAlpha=r.mouille*m,e.lineWidth=p,u(h,!1),e.stroke();o.grain&&xe.monts.granulation>0&&(e.globalAlpha=xe.monts.granulation*r.mouille,e.fillStyle=o.grain,e.fillRect(0,0,t,n)),e.globalAlpha=1}e.globalCompositeOperation="source-over"}function SO(e,t,n,o,r,s,i,a,c){const u=e.globalAlpha;if(a){const L=FC(o);if(L<=0)return;e.globalAlpha=u*L,c(e),e.globalAlpha=u;return}const f=n/375,d=i1(o,n),h=xe.ciel,p=h.perle*f,m=h.traine*f;if(d.y-(p+m+h.ondulation*f)>=n)return;const g=L=>{const E=[];for(let k=-en;k<=t+en;k+=en)E.push(d.y+W$(k,f)+L);return E},y=(L,E)=>{if(e.beginPath(),L.forEach((k,P)=>e.lineTo(-en+P*en,k)),E)for(let k=E.length-1;k>=0;k--)e.lineTo(-en+k*en,E[k]);else e.lineTo(t+en,n+2),e.lineTo(-en,n+2);e.closePath()},b=Y5(r,s,fh(d.y/n,0,1)),M=Y5(b,i,-.6),v=g(-p),A=e.createLinearGradient(0,d.y-p-m,0,d.y-p);A.addColorStop(0,dh(M,0)),A.addColorStop(1,dh(M,1)),e.fillStyle=A,y(g(-p-m),v),e.fill();const w=g(0);e.fillStyle=dh(M),y(v,w),e.fill(),e.save(),y(w,null),e.clip(),c(e),e.restore()}const X5=Math.PI*2,PO=(e,t,n)=>Math.max(t,Math.min(n,e)),ac=e=>{const t=PO(e,0,1);return t*t*(3-2*t)},Id=ne.montee+ne.effondrement+ne.entree;function TO(e,t=!1){const n=xt(e)*q,o=ne.montee,r=Ho(e).montee,s=P$(e),i=n>=0&&n<Id,a=1-ac((n-ic.b)/Math.max(.05,Id-ic.b)),c=ac((n-o)/Math.max(.1,ic.milieu-o)),u=(.25*ac((r-.3)/.7)+.75*c)*a,f=i?ft.noircit*(1-EC(e)):0,d=i?ft.sombre*c:0;if(t||!i)return{t:n,sombre:d,noir:f,ondule:0,tire:0,tourne:0,allonge:0,angle:0,vit:0};const h=Math.min(1,ft.ondule/3),p=Id-ft.tourDuree,m=(n-p)/ft.tourDuree,g=m>0&&m<1&&ft.tours>0,y=ne.seuil.eteint;return{t:n,sombre:d,noir:f,ondule:ft.ondule*(.12*r**2+.88*u+.8*s)*a,tire:.02*(u+s)*a*h,tourne:.012*Math.sin(n*2.3)*(u+s)*a*h,allonge:ft.allonge*ac((n-(ic.milieu-y))/y)*(1-ac((n-ic.milieu)/Math.max(.1,Id-ic.milieu))),angle:g?ft.tours*X5*ac(m):0,vit:g?ft.tours*X5*6*m*(1-m)/ft.tourDuree:0}}function DO(e,t,n,o,r=ft.bandes){const s=e/r,i=new Float64Array(r);for(let a=0;a<r;a++){const c=a*s,u=1-Math.min(1,Math.abs(c+s/2-t)/(e*.8));i[a]=n*(.35+.65*u)*Math.sin(c*.05+o*9)+n*.4*Math.sin(c*.13-o*5)}return i}function BO(e,t,n,o,r){const s=Math.cos(-e),i=Math.sin(-e),a=f=>[[0,0],[o,0],[0,r],[o,r]].every(([d,h])=>{const p=d-t,m=h-n,g=t+(p*s-m*i)/f,y=n+(p*i+m*s)/f;return g>=-1e-6&&g<=o+1e-6&&y>=-1e-6&&y<=r+1e-6});if(a(1))return 1;let c=1,u=4;for(let f=0;f<24;f++){const d=(c+u)/2;a(d)?u=d:c=d}return u}function RO(){return{x:0,y:0,w:U.largeur,h:U.hauteur}}function FO(){return{x:U.origine.x,y:U.origine.y,w:l.width,h:l.height}}function tu(e=l.gcT,t=ee()){const n=U.origine,o=`${e}|${+t}|${U.largeur}|${U.hauteur}|${n.x}|${n.y}|${l.width}|${l.height}`,r=xu.get(o);if(r)return r;const s=Fk(e,RO(),FO(),t);return xu.size>=$O&&xu.delete(xu.keys().next().value),xu.set(o,s),s}const $O=8,xu=new Map;function wl(e=l.gcT,t=ee()){const n=tu(e,t);return{x:n.x-U.origine.x,y:n.y-U.origine.y,r:n.r}}const IO=2;function G0(){return{x:-U.origine.x,y:-U.origine.y,w:U.largeur,h:U.hauteur}}function _k(){const e=Xa({x:0,y:0,w:l.width,h:l.height});return Uf(G0(),{x:e.cx,y:e.cy})}function Wx(e=ee()){return{sphere:t=>wl(t,e),rFin:_k(),cadre:{x:0,y:0,w:l.width,h:l.height}}}function qO(){const e=U.origine;return`${U.largeur}|${U.hauteur}|${e.x}|${e.y}|${l.width}|${l.height}`}const _O=Math.PI*2,cc=_e.fondRgb.join(","),OO=e=>e.gcPhase==="montee"||e.gcPhase==="effondrement"||e.gcPhase==="entree";function Hx(e=l,t=ee()){if(!OO(e))return null;const n=TO(e.gcT,t),o=lC(),r=Math.max(0,Math.min(1,(n.t-ne.montee)/.5)),s=o.desLaMontee?1:r*r*(3-2*r);return{...n,ondule:o.onde?n.ondule*s:0,tire:o.onde?n.tire*s:0,tourne:o.onde?n.tourne*s:0,allonge:o.traine?n.allonge:0,angle:o.tour?n.angle:0,vit:o.tour?n.vit:0}}const b1={copie:0,pose:0,appels:0};function Zp(e,t,n){b1.pose+=Math.min(e.width*e.height,Math.max(0,t)*Math.max(0,n)),b1.appels++}const K5=new WeakMap;function Ok(e){const t=e.canvas;if(!t||!t.width||!t.height)return null;let n=K5.get(t);n||(n=document.createElement("canvas"),K5.set(t,n)),(n.width!==t.width||n.height!==t.height)&&(n.width=t.width,n.height=t.height);const o=n.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.drawImage(t,0,0),b1.copie+=n.width*n.height,n):null}function Uk(e,t,n,o,r){e.translate(t,n),e.rotate(o),e.scale(r,r),e.translate(-t,-n)}const Nk=()=>(U.hauteur||375)/ne.ecranRef;function Qk(e,t,n,o,r,s,i){const a=Nk();if(s.ondule*a<.1&&s.tire<5e-4)return;const c=Ok(e);if(!c)return;const u=c.height/n,f=U.hauteur||n,d=s.ondule*a,h=DO(f,o.y+r,d,s.t,d<ft.onduleFine?ft.bandes/2:ft.bandes),p=f/h.length;e.save(),i&&e.clearRect(0,0,t,n),Uk(e,o.x,o.y,s.tourne,1+s.tire);for(let m=0;m<h.length;m++){const g=Math.max(0,m*p-r),y=Math.min(n,(m+1)*p-r);if(y<=g)continue;const b=g*u,M=Math.min(c.height-b,(y-g)*u+1);M<=0||(e.drawImage(c,0,b,c.width,M,h[m],g,t,M/u),Zp(e.canvas,c.width,M))}e.restore()}const Z5=new WeakMap;function jk(e,t,n,o,r){const s=e.canvas;if(!s||!s.width||!s.height)return;let i=Z5.get(s);if(r.allonge<.002){i&&(i.vive=!1);return}i||(i={a:document.createElement("canvas"),b:document.createElement("canvas"),vive:!1},Z5.set(s,i));const a=Math.max(1,Math.round(s.width*ft.traineReduite)),c=Math.max(1,Math.round(s.height*ft.traineReduite));for(const f of[i.a,i.b])(f.width!==a||f.height!==c)&&(f.width=a,f.height=c,i.vive=!1);const u=i.a.getContext("2d");u&&(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,a,c),u.setTransform(a/t,0,0,c/n,0,0),Uk(u,o.x,o.y,-r.vit*.025,1+r.allonge/ft.echos),u.globalAlpha=.24*(1-1/(ft.echos+1)),u.drawImage(s,0,0,s.width,s.height,0,0,t,n),i.vive&&(u.globalAlpha=ft.traineGarde,u.drawImage(i.b,0,0,a,c,0,0,t,n)),b1.copie+=2*a*c,e.save(),e.globalAlpha=1,e.drawImage(i.a,0,0,a,c,0,0,t,n),Zp(s,s.width,s.height),e.restore(),[i.a,i.b]=[i.b,i.a],i.vive=!0)}function e4(e,t,n,o,r){const s=Math.max(0,o.x-r),i=Math.max(0,o.y-r),a=Math.min(t,o.x+r),c=Math.min(n,o.y+r);a>s&&c>i&&e.fillRect(s,i,a-s,c-i)}function UO(e,t,n,o,r){if(!o||!r||o.r<=0)return;const s=Nk();if(r.sombre>.01&&o.r>=1){const i=o.r+Math.hypot(t,n)*.9*r.sombre+30*s,a=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,i);a.addColorStop(0,`rgba(${cc},${.6*r.sombre})`),a.addColorStop(.45,`rgba(${cc},${.25*r.sombre*r.sombre})`),a.addColorStop(1,`rgba(${cc},0)`),e.fillStyle=a,e4(e,t,n,o,i)}if(r.noir>.01){const i=r.noir,a=o.r*(1.15+.9*i)+30*i*s,c=e.createRadialGradient(o.x,o.y,o.r,o.x,o.y,a);c.addColorStop(0,`rgba(${cc},${i})`),c.addColorStop(.6,`rgba(${cc},${.6*i})`),c.addColorStop(1,`rgba(${cc},0)`),e.fillStyle=c,e4(e,t,n,o,a)}}function NO(e,t,n,o,r){!o||!r||o.r<=0||(Qk(e,t,n,o,0,r,!1),jk(e,t,n,o,r))}function QO(e,t,n){const o=Hx();if(!o||!lC().surLeVol)return;const r=tu();if(r.r<=0)return;const s=U.origine,i={x:r.x-s.x,y:r.y-s.y,r:r.r};e.save(),e.globalAlpha=1,Qk(e,t,n,i,s.y,o,!0),jk(e,t,n,i,o),e.restore()}let Iu=!1;function jO(){return Iu}function GO(e=document.body){const t=Hx(),n=t?.angle??0;if(!e)return;if(!t||Math.abs(n)<1e-4||Math.abs(n-_O*ft.tours)<1e-4){Iu&&(e.style.removeProperty("transform"),e.style.removeProperty("transform-origin"),e.style.removeProperty("will-change"),Iu=!1);return}const o=tu(),r=U.largeur,s=U.hauteur,i=BO(n,o.x,o.y,r,s);Iu||(e.style.willChange="transform"),e.style.transformOrigin="0 0",e.style.transform=`translate(${o.x}px, ${o.y}px) rotate(${n}rad) scale(${i}) translate(${-o.x}px, ${-o.y}px)`,Iu=!0}let zg=null,hh=null;function t4(){zg=null,hh=null}const zO=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function VO(e,t,n,o){const r=l.gcPhase;if(r!=="montee"&&r!=="effondrement"&&r!=="entree")return hh&&t4(),null;const s=l.gcDefile;hh!==s&&(t4(),hh=s);const i=l.gcT,a=n();zg??={d0:t-Pk(s,i),s0:e/Qg};const c=zg,u=e/Qg,f=Array.from({length:g1},(h,p)=>oO(p,i,c,s,a)*u),d=i>=Nx(g1-1).fin;return{dec:f,parti:f.map(()=>d),opacite:f.map((h,p)=>o?1-zO(tO(p,i)):1)}}const JO="nom-juste",cs=1200,Al=1e3,Gk=Math.round(Ue.de*Kn),zk=Math.round(Mt.duree*Kn)-Gk,js=[0,1,2].map(e=>Mt.calme+e*(Mt.onde.fin+Mt.entre)-(e===2?Mt.point.monte:0));function Vk(e){for(let t=0;t<js.length-1;t++)if(e<js[t]+Mt.onde.fin)return js[t];return js[js.length-1]}function WO(e){if(e.gcOuverture<0)return-1;const t=e.gcOuverture*q;return t-Vk(t)}const n4=Math.atan(Math.PI)/Math.PI,HO=1/(Math.sin(Math.PI*n4)*Math.exp(-n4));function YO(e,t,n){const o=Mt.onde;if(!(e>=0)||e>=o.fin||t<=0)return null;const r=o.longueur*n,s=e/o.fin,i=(t+o.queue*r)*s,a=Math.min(1,e/.08),c=o.creux*n*a*(1-(1-o.garde)*s);return{R:i,creux:c,longueur:r}}function ph(e,t){const n=(e.R-t)/e.longueur;if(n<=0||n>=Mt.onde.queue||t<=0)return 0;const o=e.creux*HO*Math.sin(Math.PI*n)*Math.exp(-n);return Math.max(-.45*t,Math.min(.45*t,o))}function XO(e,t,n=Mt.onde.couture){const o=[],r=Math.max(0,e.R-Mt.onde.queue*e.longueur),s=Math.min(e.R,t);if(s<=r)return o;const i=.5;let a=r,c=ph(e,r),u=c,f=r;const d=g=>{g>a&&o.push({a,b:g,d:(c+u)/2})};for(let g=r+i;;g+=i){const y=Math.min(g,s),b=ph(e,y);if(Math.max(u,b)-Math.min(c,b)>n&&f>a){d(f),a=f;const M=ph(e,f);c=Math.min(M,b),u=Math.max(M,b)}else c=Math.min(c,b),u=Math.max(u,b);if(f=y,y>=s)break}d(s);const h=g=>Math.abs(g.d)>=.1,p=o.findIndex(h);if(p<0)return[];let m=o.length-1;for(;!h(o[m]);)m--;return o.slice(p,m+1)}const c0=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};js[1]+Mt.onde.fin;function KO(e,t=Mt.point.coeurAcoup){const n=Mt.point,o=-e;return o>n.tenue+n.serreEn?1:o>n.tenue?1+(n.serre-1)*c0((n.tenue+n.serreEn-o)/n.serreEn):e<0?n.serre:e<n.monte?n.serre+(t-n.serre)*c0(e/n.monte):t+(1-t)*c0((e-n.monte)/n.retombe)}function ZO(e,t,n=!1){const o=Mt.point,r=e.gcOuverture>=0?e.gcOuverture:e.gcPhase==="montee"&&(e.gcT??1/0)<Gk?zk+(e.gcT??0):-1;if(r<0)return null;const s=r*q,i=c0(s/o.parait);if(i<=.002)return null;if(n)return{force:i,coeur:o.coeur*t};const a=o.naissance+(1-o.naissance)*c0(s/o.grandit),c=Vk(s),u=c===js[js.length-1]?1:o.coeurAcoup;return{force:i,coeur:o.coeur*t*a*KO(s-c,u)}}function Jk(e,t){const n=e.textContent??"",o=e.getBoundingClientRect();if(!n||o.width<=0||o.height<=0)return null;const r=t.getBoundingClientRect(),s=getComputedStyle(e),i=parseFloat(s.fontSize)||16;return{texte:n,police:`${s.fontStyle||"normal"} ${s.fontWeight||"400"} ${i}px ${s.fontFamily||"sans-serif"}`,corps:i,x:o.left+o.width/2-r.left-t.clientLeft,y:o.top+o.height/2-r.top-t.clientTop}}const eU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function tU(e,t,n=!1,o=!1){if(t<0||n)return{part:0,eclat:1,alpha:0};const r=ps,s=r.disperse*(1-r.ecart),i=eU((t-e.depart*r.disperse*r.ecart)/s);return{part:i,eclat:1-i,alpha:o?1-i:1}}const nU="Esquive et retiens le chemin.";function Wk(e){return e.map(([t,n],o)=>({tx:t,ty:n,u:Re(11,o,1,0),v:Re(11,o,2,0),allume:Re(11,o,3,0),depart:Re(11,o,4,0),phase:Re(11,o,5,0)*Math.PI*2,taille:Re(11,o,6,0)}))}function Yx(){const e=ps,t=e.de+e.vient,n=t+e.tenue;return{paru:t,lu:n,fin:n+e.disperse}}function oU(e,t=!1){const n=ps,o=e*q,r=Yx();return o<n.de?0:t?o<r.lu?1:Math.max(0,1-(o-r.lu)/n.disperse):o>=r.lu?0:Math.min(1,(o-n.de)/n.vient)}function p2(e,t,n,o,r,s,i=ps.fuite){const a=r<n?1:-1,c=Math.max(0,Math.min(1,((n-e)*a+o)/(2*o||1))),u=1/(1+i*c);return{x:r+(e-r)*u,y:s+(t-s)*u,s:u}}function rU(e){const t=document.createElement("div");t.className="tube-tete";const n=document.createElement("p");n.className="tube-annonce",n.setAttribute("role","status");const o=document.createElement("p");o.className="tube-essai",o.setAttribute("role","status"),t.append(n,o),e.append(t);const r=new WeakMap,s=(i,a,c,u=!0)=>{const f=Math.round(Math.max(0,Math.min(1,c))*100)/100,d=f>0?a:u&&i.textContent||"",h=`${d}|${f}`;r.get(i)!==h&&(r.set(i,h),i.textContent!==d&&(i.textContent=d),i.style.opacity=String(f),i.style.visibility=f>0?"":"hidden")};return{annonce(i){s(n,nU,i??0,i!==null)},etiquette(i,a){s(o,i,a)},mesurerAnnonce(i){return Jk(n,i)},retirer(){t.remove()}}}function Hk(e){return{graine:e,chutes:0,refaits:0,depuis:-1,apresUnFaux:!1}}function o4(e,t){return t(No(e.graine))}function Yk(e){return 1+e.chutes+e.refaits}function sU(e,t){const n=Yk(t);if(n<=1)return e;const o=Rf(e.traces.map((r,s)=>s),No((t.graine^Math.imul(n,2654435761))>>>0));return{traces:o.map(r=>e.traces[r]),iVrai:o.indexOf(e.iVrai)}}function Xk(e,t){return e.depuis<0?1/0:Math.max(0,t-e.depuis)*q}function iU(e,t,n=!1){return!e||n?1:Math.min(1,Xk(e,t)/H6.fondu)}function Kk(e){return!e||e.depuis<0}function aU(e,t,n=!1){if(!e||e.depuis<0)return{texte:"",alpha:0};const o=Xk(e,t),{vient:r,part:s}=H6.etiquette,i=Yx().lu,a=`Essai ${Yk(e)}`;if(o>=i+s)return{texte:a,alpha:0};if(n)return{texte:a,alpha:1};const c=o<r?o/r:o<=i?1:1-(o-i)/s;return{texte:a,alpha:Math.max(0,Math.min(1,c))}}const r4=e=>`${e} fois`;function cU(e){return e.chutes===0&&e.refaits===0?"Trouvé du premier coup.":`Tombé ${r4(e.chutes)} · Tube refait ${r4(e.refaits)}`}const lU=[{texte:"Tu veux",reponse:null},{texte:"Esquiver seulement",reponse:"esquiver"},{texte:"Retenir seulement",reponse:"retenir"},{texte:"Les deux",reponse:"deux"}],uU=[{texte:"Quel choix :",reponse:null},{texte:"le même",reponse:"meme"},{texte:"Non",reponse:"non"}];function Xx(e){return e.etape==="meme"?uU:lU}function s4(e,t){const n=ns.couleurs;return e==="meme"&&t?n[t]:n[e]}function fU(e,t,n){if(e.mode)return e;if(t==="non")return{...e,etape:"trois",debut:n};const o=t==="meme"?e.precedent:t;return o?{...e,mode:o,repondu:n}:e}function Zk(e){return e!=="retenir"}function Kx(e){return e!=="esquiver"}const dU=1/60,hU=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function pU(e,t,n,o=!1){const r=ns,s=((n-e.debut)*dU-t*r.entre)/r.allume;return o?s>=0?1:0:hU(s)}const em=(e,t,n)=>Math.max(t,Math.min(n,e)),Ki=(e,t,n)=>e+(t-e)*n,z0=e=>{const t=em(e,0,1);return t*t*(3-2*t)},m2=Math.PI*2,mU=(e,t)=>(e%t+t)%t,$a=gs+Math.round(Ie.zephyr.spirale*ne.effondrement/q);function eL(e){return 1-(1-em((xt(e)-$a)/(xt(Sr)-$a),0,1))**2}function gU(e){const t=Ho(e).effondrement,n=Ie.zephyr;return z0((t-n.rouleDe)/n.rouleEn)}function g2(e,t,n,o){if(n<=t)return e;if(o<=0)return Math.max(t,Math.min(n,e));const r=Math.min(o,(n-t)/2);return e<t+r?t+r+r*Math.tanh((e-t-r)/r):e>n-r?n-r+r*Math.tanh((e-n+r)/r):e}function tL(e){const t=Xa(e);return{...Tk({roulis:0,chute:-1},t),fond:{x:t.cx,y:t.cy}}}function yU(e,t){const n=t.sphere(e),o=tL(t.cadre),r=n.r/t.rFin;return{x:n.x+(o.x-o.fond.x)*r,y:n.y+(o.y-o.fond.y)*r,echelle:o.r*r/as,s:n}}function bU(e,t,n){const o=Ie.zephyr,r=tL(n.cadre).r/as,s=z0((xt(e)-$a)*q/o.retrecit),i=n.sphere(gs).r,a=i>0&&n.rFin>i&&t.r>0?em(Math.log(t.r/i)/Math.log(n.rFin/i),0,1):0;return Ki(Ki(1,o.fond,s),r,z0((a-.25)/.75))}function nL(e,t){const n=Ie.zephyr,o=t.sphere($a),r=e.x-o.x,s=(e.y-o.y)/n.plat,i=Math.atan2(s,r),a=Math.hypot(r,s),c=mU(Math.PI/2-i,m2)+m2*n.tours,u=xU,f=Math.min(n.prise,u),[d,h]=oL(f,u,u);let p=2*m2*Mr.elan/Mr.elanEn,m=(c-p*h)/d;return m<0&&(m=0,p=c/h),{a0:i,d0:a,angle:c,duree:u,w0:m,we:p}}const xU=Math.max(.1,(xt(Sr)-xt($a))*q);function oL(e,t,n){const o=Math.min(n,e),r=o*o/2/e,s=o*o*o/3/e/t;let i=r-s,a=s;if(n>e){const c=n-e,u=(n*n-e*e)/2/t;i+=c-u,a+=u}return[i,a]}function vU(e,t){const n=em((xt(t)-xt($a))*q,0,e.duree),[o,r]=oL(Math.min(Ie.zephyr.prise,e.duree),e.duree,n);return e.w0*o+e.we*r}function i4(e,t,n,o,r,s,i){if(!(e.x>o&&e.x<r&&e.y>s&&e.y<i))return 1/0;const a=t>0?t/(r-e.x):t/(e.x-o),c=n>0?n/(i-e.y):n/(e.y-s),u=Math.hypot(a,c);return u>0?1/u:1/0}function Zx(e,t,n,o=!1){const r=Ho(e);if(e<gs||r.entree>=1)return null;const s=Ie.zephyr,i=gU(e);if(o){const $=n.sphere(e);return{x:t.x,y:t.y,echelle:1,roule:i,lisere:wC(e),regard:1,alpha:1-r.entree,croise:!0,sx:$.x,sy:$.y}}const a=eL(e),c=n.sphere(e),u=z0((a-s.lisereDe)/s.lisereEn);if(a<=0)return{x:t.x,y:t.y,echelle:1,roule:i,lisere:u,regard:1,alpha:1,croise:!1,sx:c.x,sy:c.y};const f=nL(t,n),d=yU(e,n),h=Ki(s.plat,1,a),p=Ki(f.d0,Math.hypot(d.x-c.x,d.y-c.y),a),m=f.a0+vU(f,e),g=Math.cos(m),y=Math.sin(m)*h,b=bU(e,c,n),M=z0(a/s.borneEn),v=s.marge*b+1,A=n.cadre,w=$=>Ki(Math.min(Math.max(0,$),v),v,M),L=A.x+w(t.x-A.x),E=A.x+A.w-w(A.x+A.w-t.x),k=A.y+w(t.y-A.y),P=A.y+A.h-w(A.y+A.h-t.y);let S=p;if(c.x>L&&c.x<E&&c.y>k&&c.y<P){const $=i4(c,g,y,L,E,k,P),I=n.sphere($a),R=Math.min(Math.max(0,t.x-A.x),v),N=Math.min(Math.max(0,A.x+A.w-t.x),v),O=Math.min(Math.max(0,t.y-A.y),v),Y=Math.min(Math.max(0,A.y+A.h-t.y),v),W=i4(I,Math.cos(f.a0),Math.sin(f.a0),A.x+R,A.x+A.w-N,A.y+O,A.y+A.h-Y),te=Ki(Math.max(1,f.d0/W),1,M);S=Math.max(0,g2(p,-1e9,$*te,s.borneDouce*M))}const T=g2(c.x+g*S,L,E,s.borneDouce*M),F=g2(c.y+y*S,k,P,s.borneDouce*M),B=Ki(1,s.regardTube,r.entree);return{x:T,y:F,echelle:b,roule:i,lisere:u,regard:B,alpha:1,croise:!1,sx:c.x,sy:c.y}}const MU={beta:0,el:le.regard};function rL(e){return{beta:le.tour.cote*e,el:le.regard*(1-e)}}const tm=(e,t,n)=>Math.max(t,Math.min(n,e)),x1=e=>{const t=tm(e,0,1);return t*t*(3-2*t)};function wU(e,t=!1){const n=e.traces.map(o=>ax(o,.5,!0));return{pts:n,sols:n.map(o=>Math.min(...o.map(r=>r.z))),iVrai:e.iVrai,cache:t,tours:n.map(()=>0),ici:0,de:0,bascule:-1,glisse:0,zoom:1,pan:{x:0,y:0},coche:-1,choisi:-1,verdict:-1}}const ev=e=>e.sortie<0?-1/0:e.sortie*q,tv=le.parait+le.couche+le.coucheEn;function AU(e,t=!1){const n=ev(e);return t?n>=tv?1:0:x1((n-le.parait-le.couche)/le.coucheEn)}function CU(e,t,n=!1){const o=ev(e);if(n)return o>=tv?{part:1,alpha:1}:{part:0,alpha:0};const r=o-le.parait-t*le.decale;return{part:x1((r-le.vient*.6)/le.ecrit),alpha:x1(r/le.vient)}}function kU(e){return ev(e)>=tv}function a4(e,t,n,o=MU){return sL(o)(e,t,n)}function sL(e){const t=e.beta*Math.PI/180,n=e.el*Math.PI/180,[o,r,s,i]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n)];return(a,c,u)=>{const f=-a.y,d=a.x*o+f*r,h=-a.x*r+f*o;return[d,-(h*i+(c-u)*s)]}}function qu(e){const t=le.carte,n=e.y+le.haut+t.dessus,o=Math.max(t.hMin,e.h-le.haut-t.dessus-t.pied),r=Math.max(t.hMin,Math.min(e.w-t.marge,o*t.ratio));return{x:e.x+(e.w-r)/2,y:n,w:r,h:o,ecart:r+t.espace}}const c4=new WeakMap,LU=24;function EU(e,t,n,o=0){let r=c4.get(e);r||c4.set(e,r=new Map);const s=`${t}|${n}|${o}`,i=r.get(s);if(i)return i;const a=rL(o);let c=1/0;const u=e.pts.map((d,h)=>{const p=e.sols[h],m=a4(d[0],d[0].z,p,a);let[g,y,b,M]=[1/0,-1/0,1/0,-1/0];for(const v of d)for(const A of[v.z,p]){const w=a4(v,A,p,a);g=Math.min(g,w[0]-m[0]),y=Math.max(y,w[0]-m[0]),b=Math.min(b,w[1]-m[1]),M=Math.max(M,w[1]-m[1])}return c=Math.min(c,t*le.carte.remplit/Math.max(y-g,1),n*le.carte.remplit/Math.max(M-b,1)),[(g+y)/2,(b+M)/2]}),f={e:c,milieux:u};return r.size>=LU&&r.clear(),r.set(s,f),f}function iL(e){return(e.bascule<0?e.ici:e.de+(e.ici-e.de)*x1(e.bascule*q/le.carte.bascule))-e.glisse}function nm(e,t,n){const o=le.carte,r=qu(n),s=t-iL(e);let i=r.x+r.w/2,a=r.y+r.h/2,c=1,u=1,f=0,d=1;if(s<0){const w=Math.min(1,-s);i-=w*(n.w/2+r.w/2+o.sortie),f=-8*w*Math.PI/180}else{const w=Math.min(s,o.pile.max+1);c=1-o.pile.s*w,a+=w*(o.pile.dy+r.h*o.pile.s/2),u=s>o.pile.max?Math.max(0,1-(s-o.pile.max))*(1-o.pile.pale*o.pile.max):1-o.pile.pale*w,d=Math.max(0,1-s)}const{e:h,milieux:p}=EU(e,r.w,r.h,e.tours[t]),m=t===e.ici&&e.bascule<0,g=m?e.zoom:1,y=m?e.pan.x:0,b=m?e.pan.y:0,M=h*c*g,[v,A]=p[t];return{cx:i,cy:a,caseY:a-r.h*c/2,boite:{x:i-r.w*c/2,y:a-r.h*c/2,w:r.w*c,h:r.h*c},alpha:u,angle:f,trace:d,s:c,ax:i+y-v*M,ay:a+b-A*M,e:M}}function aL(e){const t=le.carte.case,n=t.cote*e.s;return{x:e.boite.x+e.boite.w-(t.marge*e.s+n),y:e.boite.y+t.marge*e.s,w:n,h:n}}function cL(e,t,n){const o=e.pts[t],r=e.sols[t],s=sL(rL(e.tours[t])),i=s(o[0],o[0].z,r);return(a,c)=>{const u=s(a,c,r);return[n.ax+(u[0]-i[0])*n.e,n.ay+(u[1]-i[1])*n.e]}}function SU(e,t,n,o){const r=nm(e,e.ici,t).boite;return n>=r.x&&n<=r.x+r.w&&o>=r.y&&o<=r.y+r.h}const nv=e=>e.pts.length;function ov(e,t){const n=tm(Math.round(t),0,nv(e)-1);e.de=iL(e),e.glisse=0,e.ici=n,e.bascule=0,e.zoom=1,e.pan={x:0,y:0}}function l4(e,t){if(e.zoom>1.01)return;const n=e.ici===0&&t>0||e.ici===nv(e)-1&&t<0;e.glisse=n?t*le.carte.resiste:t}function PU(e,t=0){const n=e.glisse;if(n===0)return;const o=Math.abs(n)>le.carte.seuil||Math.abs(t)>le.carte.vite?n<0?1:-1:0;ov(e,e.ici+o)}function v1(e,t,n=e.pan){e.zoom=tm(t,le.zoomMin,le.zoomMax),e.pan=e.zoom<=1.001?{x:0,y:0}:{...n}}function TU(e,t){const n=tm(e.zoom*t,le.zoomMin,le.zoomMax),o=n/e.zoom;v1(e,n,{x:e.pan.x*o,y:e.pan.y*o})}function DU(e,t){const n=e.ici;e.tours[n]=Math.max(0,Math.min(1,e.tours[n]+t))}function BU(e){v1(e,1)}function lL(e,t=e.ici){e.verdict>=0||t<0||t>=nv(e)||(e.coche=e.coche===t?-1:t)}function uL(e){return e.verdict<0&&e.coche>=0}function fL(e){return uL(e)?(e.choisi=e.coche,e.verdict=0,e.ici!==e.choisi&&ov(e,e.choisi),!0):!1}const RU="Quel tunnel as-tu parcouru ?",FU="Juste, c’était celui-là.",$U="Non : c’était celui en vert.";function IU(e){return e.verdict<0?"":Ms(e)?FU:e.cache?"":$U}function Ms(e){return e.choisi>=0&&e.choisi===e.iVrai}function qU(e,t){ov(e,e.ici+t)}function _U(e){e.verdict>=0||(e.coche>=0?fL(e):lL(e))}function OU(e){e.verdict>=0&&e.verdict++,e.bascule>=0&&++e.bascule*q>=le.carte.bascule&&(e.bascule=-1)}function UU(e,t=!1){return e.verdict<0?0:t?1:Math.min(1,e.verdict*q/le.encre)}function dL(e){return e.verdict>=0&&(!e.cache||Ms(e))}function NU(e,t){return e.verdict>=0?{alpha:t===e.choisi||t===e.iVrai&&dL(e)?1:.45,faux:t===e.choisi&&!Ms(e),tenu:t===e.choisi}:{alpha:1,faux:!1,tenu:e.coche===t}}const Ro={seuil:.02,memoire:260,trainee:26,halo:6,max:48,debit:1.6,vieMin:9,vieMax:22};function QU(e,t,n){const o=e-t<Ro.memoire,r=e-n<Ro.memoire;return o&&(!r||t>=n)?"monte":r?"meche":null}const jU=[{id:"tawSlowFill",bout:"droite",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0},{id:"tawWipeFill",bout:"gauche",largeur:null,haut:-1e9,bas:-1e9,point:0,meche:0}],Ur=[];let tr=null,u4=!1;function GU(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function zU(){tr||(tr=document.createElement("canvas"),tr.className="etincelles",tr.setAttribute("aria-hidden","true"),document.body.appendChild(tr));const e=window.devicePixelRatio||1,t=window.innerWidth,n=window.innerHeight;(tr.width!==Math.round(t*e)||tr.height!==Math.round(n*e))&&(tr.width=Math.round(t*e),tr.height=Math.round(n*e));const o=tr.getContext("2d");return o?.setTransform(e,0,0,e,0,0),o?.clearRect(0,0,t,n),o}function VU(e,t){if(!(t.height>0))return!1;for(let n=e;n;n=n.parentElement){const o=getComputedStyle(n);if(o.display==="none"||o.visibility==="hidden"||parseFloat(o.opacity)<.05)return!1;if(n===document.body)break}return!0}function Zt(e,t){return e+Math.random()*(t-e)}function pn(e,t){const[n,o,r]=hL(e)??[22,22,15];return`rgba(${n}, ${o}, ${r}, ${t.toFixed(3)})`}function hL(e){const t=/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(e),n=t?t.slice(1,4).map(o=>Math.round(Number(o)*255)):/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/.exec(e)?.slice(1,4).map(Number);return n?[n[0],n[1],n[2]]:null}function JU(e,t,n,o,r,s,i){const a=.82+.18*Math.sin(s/260),c=Ro.trainee*a,u=e.createLinearGradient(t,n,t+i*c,n);u.addColorStop(0,pn(o,.85*r)),u.addColorStop(.35,pn(o,.35*r)),u.addColorStop(1,pn(o,0)),e.fillStyle=u;const f=2.4;e.fillRect(Math.min(t,t+i*c),n-f/2,c,f);const d=Ro.halo*a,h=e.createRadialGradient(t,n,0,t,n,d);h.addColorStop(0,pn(o,.45*r)),h.addColorStop(1,pn(o,0)),e.fillStyle=h,e.beginPath(),e.arc(t,n,d,0,6.2832),e.fill();const p=e.createRadialGradient(t,n,0,t,n,2.2);p.addColorStop(0,`rgba(255, 255, 255, ${(.95*r).toFixed(3)})`),p.addColorStop(.55,pn(o,.9*r)),p.addColorStop(1,pn(o,0)),e.fillStyle=p,e.beginPath(),e.arc(t,n,2.2,0,6.2832),e.fill()}function WU(e,t,n,o){const r=.7+.3*Math.random(),s=8.5*r,i=e.createRadialGradient(t,n,0,t,n,s);i.addColorStop(0,`rgba(242, 190, 140, ${(.75*o).toFixed(3)})`),i.addColorStop(.45,`rgba(226, 140, 98, ${(.32*o).toFixed(3)})`),i.addColorStop(1,"rgba(210, 120, 80, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,s,0,6.2832),e.fill(),e.globalAlpha=o,e.fillStyle="#fcf2e4",e.beginPath(),e.arc(t+Zt(-.4,.4),n+Zt(-.4,.4),1.5+.7*r,0,6.2832),e.fill(),e.globalAlpha=1}function f4(e){return e>.75?"#fbead6":e>.5?"#f2c29c":e>.25?"#de9a72":"#b8664a"}function HU(e,t,n,o){const r=n?1:-1,s=Math.floor(Ro.debit*o+Math.random());for(let i=0;i<s&&Ur.length<Ro.max;i++){const a=Math.random(),c=a<.12?"braise":a<.3?"gerbe":"trait",u=Math.round(c==="braise"?Zt(30,48):c==="gerbe"?Zt(16,26):Zt(Ro.vieMin,Ro.vieMax)),f=c==="gerbe"?1.5:c==="braise"?.55:1,d=Math.random()<.2,h=Math.random()<.5?-1:1;Ur.push({x:e,y:t,vx:d?Zt(-.4,.9)*r:Zt(1.2,3.4)*r*f,vy:d?h*Zt(1.1,2.3)*f:Zt(-1.1,1.1)*f,vie:u,vieMax:u,genre:c})}if(Math.random()<.35*o&&Ur.length<Ro.max+8){const i=Math.round(Zt(34,56));Ur.push({x:e,y:t-1,vx:Zt(.15,.35)*r,vy:Zt(-.12,-.04),vie:i,vieMax:i,genre:"fumee"})}}function YU(e){e.lineCap="round";const t=[];for(let n=Ur.length-1;n>=0;n--){const o=Ur[n],r=o.x,s=o.y;if(o.x+=o.vx,o.y+=o.vy,o.genre==="fumee"?o.vx+=Zt(-.03,.03):(o.vy+=o.genre==="braise"?.03:.05,o.vx*=.97),o.vie--,o.vie<=0){Ur.splice(n,1);continue}const i=o.vie/o.vieMax;if(o.genre==="fumee"){const a=1.5+(1-i)*4;e.globalAlpha=.07*Math.sin(Math.PI*i),e.fillStyle="#717166",e.beginPath(),e.arc(o.x,o.y,a,0,6.2832),e.fill();continue}if(o.genre==="braise"){e.globalAlpha=.9*i*(.75+.25*Math.random()),e.fillStyle=f4(i*.8),e.beginPath(),e.arc(o.x,o.y,.9,0,6.2832),e.fill();continue}if(o.genre==="gerbe"&&o.vie===Math.round(o.vieMax/2)){const a=2+Math.floor(Math.random()*2);for(let c=0;c<a;c++){const u=Math.round(Zt(6,12));t.push({x:o.x,y:o.y,vx:o.vx*.7+Zt(-.5,.5),vy:o.vy*.5+Zt(-.5,.5),vie:u,vieMax:u,genre:"trait"})}}e.globalAlpha=Math.min(1,1.1*i),e.strokeStyle=f4(i),e.lineWidth=o.genre==="gerbe"?1.1:.85,e.beginPath(),e.moveTo(r-o.vx*.6,s-o.vy*.6),e.lineTo(o.x,o.y),e.stroke()}for(const n of t)Ur.length<Ro.max+12&&Ur.push(n);e.globalAlpha=1}function pL(e){requestAnimationFrame(pL);const t=zU();if(!t)return;const n=document.body.classList.contains("zbascule");for(const o of jU){const r=D(o.id),s=r?.getBoundingClientRect(),i=!!r&&!!s&&VU(r,s);if(!r||!s||!i||n){o.largeur=null,o.point=Math.max(0,o.point-.2),o.meche=Math.max(0,o.meche-.2);continue}if(o.largeur!==null){const d=s.width-o.largeur;d>Ro.seuil?o.haut=e:d<-.02&&(o.bas=e)}o.largeur=s.width;const a=QU(e,o.haut,o.bas),c=s.width<.5;o.point+=((a==="monte"&&!c?1:0)-o.point)*.18,o.meche+=((a==="meche"&&!c?1:0)-o.meche)*.25;const u=o.bout==="droite"?s.right:s.left,f=s.top+s.height/2;if(o.point>.02){const d=o.bout==="droite"?-1:1;JU(t,u,f,getComputedStyle(r).backgroundColor,o.point,e,d)}o.meche>.02&&(WU(t,u,f,o.meche),HU(u,f,o.bout==="droite",o.meche))}YU(t)}function XU(){u4||GU()||typeof requestAnimationFrame!="function"||(u4=!0,requestAnimationFrame(pL))}function KU(e){const t=[];for(const n of[...e].sort((o,r)=>o.haut-r.haut)){const o=t[t.length-1];o&&n.haut<o.bas?o.bas=Math.max(o.bas,n.bas):t.push({haut:n.haut,bas:n.bas})}return t}function mL(e,t){const n=t.textTransform;return n==="uppercase"?e.toUpperCase():n==="lowercase"?e.toLowerCase():e}function rv(e){return`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`}function ZU(e){return e.letterSpacing==="normal"?"0px":e.letterSpacing}function gL(e,t,n,o){const r=e.fontBoundingBoxAscent||t*.8,s=e.fontBoundingBoxDescent||t*.2;return n+(o-r-s)/2+r}function eN(e){const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=n.nextNode();o;o=n.nextNode()){const r=o.textContent??"",s=o.parentElement;if(!r.trim()||!s)continue;const i=getComputedStyle(s);if(i.visibility==="hidden"||i.display==="none"||Number(i.opacity)===0)continue;const a=document.createRange();if(a.selectNodeContents(o),typeof a.getBoundingClientRect!="function")continue;const c=a.getBoundingClientRect();c.width>0&&t.push({mot:mL(r,i).trim(),boite:c,st:i})}return t}function om(e,t){const n=e.data.slice(t,t+1),o=e.parentElement;if(!n||!o)return null;const r=document.createRange();if(r.setStart(e,t),r.setEnd(e,t+1),typeof r.getBoundingClientRect!="function")return null;const s=r.getBoundingClientRect();if(!(s.width>0)||!(s.height>0))return null;const i=getComputedStyle(o);return{ch:mL(n,i),boite:s,st:i}}function yL(e,t){if(typeof requestAnimationFrame!="function")return null;const n=eN(e);if(!n.length)return null;const o=Math.min(...n.map(T=>T.boite.left)),r=Math.max(...n.map(T=>T.boite.right)),s=Math.min(...n.map(T=>T.boite.top)),i=Math.max(...n.map(T=>T.boite.bottom)),a=Math.min(3,window.devicePixelRatio||1),c=Math.floor((o-t.cote)*a),u=Math.floor((s-t.haut)*a),f=Math.ceil((r+t.cote)*a)-c,d=Math.ceil((i+t.bas)*a)-u,h=c/a,p=u/a,m=f/a,g=d/a,y=document.createElement("canvas"),b=y.getContext("2d"),M=document.createElement("canvas").getContext("2d");if(!b||!M||typeof M.getImageData!="function")return null;for(const T of[y,M.canvas])T.width=f,T.height=d;M.setTransform(a,0,0,a,-h*a,-p*a),M.textBaseline="alphabetic";for(const{mot:T,boite:F,st:B}of n){M.font=rv(B),"letterSpacing"in M&&(M.letterSpacing=ZU(B)),M.fillStyle=B.color;const $=M.measureText(T),I=parseFloat(B.fontSize)||16;M.fillText(T,F.left,gL($,I,F.top,F.height))}const v=M.getImageData(0,0,f,d).data,A=[],w=[];let L=1/0,E=-1/0,k=1/0,P=-1/0;for(let T=0;T<d;T++)for(let F=0;F<f;F++)(v[(T*f+F)*4+3]??0)<=8||(A.push(F),w.push(T),T<L&&(L=T),T>E&&(E=T),F<k&&(k=F),F>P&&(P=F));if(!A.length)return null;const S=KU(n.map(({boite:T})=>({haut:(T.top-p)*a,bas:(T.bottom-p)*a})));return{cv:y,c:b,textes:M.canvas,dpr:a,cw:f,ch:d,ox:h,oy:p,L:m,H:g,lu:v,xs:A,ys:w,haut:L,bas:E,gauche:k,droite:P,lignes:S}}function bL(e,t){e.cv.className=t,e.cv.setAttribute("aria-hidden","true"),Object.assign(e.cv.style,{position:"fixed",left:`${e.ox}px`,top:`${e.oy}px`,width:`${e.L}px`,height:`${e.H}px`,zIndex:"9996",pointerEvents:"none"}),document.body.appendChild(e.cv)}const Cl=qe.fil;function tN(e,t,n,o,r,s,i,a,c,u){const f=Cl.points,d=[];for(let g=0;g<f;g++)d.push(t+(n-t)*g/(f-1),o);const h=Math.hypot(t-i.x,o-i.y),p=Math.hypot(n-i.x,o-i.y),m=Array.from({length:f},(g,y)=>p<h?f-1-y:y);return{cote:e,tb:s,couleur:c,larg:r,s:a,L0:Math.abs(n-t)/(f-1),repos:d,pts:[...d],prev:[...d],rang:m,heures:u?Array.from({length:f},(g,y)=>Math.max(s,u(d[2*y],o))):[],manges:new Array(f).fill(!1)}}function nN(e){const t=Cl.effrite;return t.de+e/Math.max(1,Cl.points-1)*t.duree}function oN(e,t){const n=(t-1-e.tb)*q;if(n<0)return[];const o=[];for(let r=0;r<Cl.points;r++)e.manges[r]||(e.heures.length?t-1<e.heures[r]:n<nN(e.rang[r]))||(e.manges[r]=!0,o.push(r));return o}function d4(e){return e.manges.every(Boolean)}function xL(e,t){const n=Math.min(1,Math.max(0,(t-e.tb)*q/Cl.minceEn));return e.larg*(1+(Cl.mince-1)*n)}const vL=Math.PI*2;function sv(e){let t=0;const n=e.length/2;for(let o=0;o<n;o++){const r=(o+1)%n;t+=e[2*o]*e[2*r+1]-e[2*r]*e[2*o+1]}return t/2}function Ii(e){return Math.abs(sv(e))}function Ka(e){if(sv(e)>=0)return e;const t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function iv(e){return Math.max(Ie.pointsRond,Math.ceil(Math.PI/Math.acos(1-.1/Math.max(.2,e))))}function av(e){let t=0,n=0,o=0;const r=e.length/2;for(let s=0;s<r;s++){const i=(s+1)%r,a=e[2*s],c=e[2*s+1],u=e[2*i],f=e[2*i+1],d=a*f-u*c;t+=d,n+=(a+u)*d,o+=(c+f)*d}if(Math.abs(t)<1e-9){let s=0,i=0;for(let a=0;a<r;a++)s+=e[2*a],i+=e[2*a+1];return[s/r,i/r]}return[n/(3*t),o/(3*t)]}function rN(e,t,n,o,r){let s=e;const i=[[a=>a-t],[a=>o-a],[(a,c)=>c-n],[(a,c)=>r-c]];for(const[a]of i){const c=s.length/2;if(!c)break;const u=[];for(let f=0;f<c;f++){const d=s[2*f],h=s[2*f+1],p=(f+1)%c,m=s[2*p],g=s[2*p+1],y=a(d,h),b=a(m,g);if(y>=0&&u.push(d,h),y>=0!=b>=0){const M=y/(y-b);u.push(d+(m-d)*M,h+(g-h)*M)}}s=u}return s.length>=6?s:[]}function ML(e){let t=1/0,n=1/0,o=-1/0,r=-1/0;for(let s=0;s<e.length;s+=2)t=Math.min(t,e[s]),o=Math.max(o,e[s]),n=Math.min(n,e[s+1]),r=Math.max(r,e[s+1]);return[t,n,o,r]}function cv(e,t,n,o,r=0){const s=[];for(let i=0;i<o;i++){const a=r+i/o*vL;s.push(e+Math.cos(a)*n,t+Math.sin(a)*n)}return s}function M1(e,t,n,o,r,s){const i=Math.max(0,Math.min(r,n/2,o/2)),a=[[e+n-i,t+i,-Math.PI/2],[e+n-i,t+o-i,0],[e+i,t+o-i,Math.PI/2],[e+i,t+i,Math.PI]],c=[];for(const[u,f,d]of a)for(let h=0;h<=s;h++){const p=d+h/s*(Math.PI/2);c.push(u+Math.cos(p)*i,f+Math.sin(p)*i)}return c}function sN(e){return YF(Ie.pas)*e}function wL(e,t){return{parts:Math.max(Ie.partsMin.rond,Math.round(vL*e/t)),anneaux:Math.max(Ie.anneauxMin,Math.round(e/t))}}function iN(e,t,n,o){const{parts:r}=wL(n,o);return cv(e,t,n,Math.max(iv(n),3*r))}function AL(e,t,n,o,r,s,i){const a=(n-e)/r,c=(o-t)/s,u=[];for(let d=0;d<=r;d++){u[d]=[];for(let h=0;h<=s;h++){const p=d%r?(i()-.5)*Ie.bougeX*a:0,m=h%s?(i()-.5)*Ie.bougeY*c:0;u[d][h]=[e+d*a+p,t+h*c+m]}}const f=[];for(let d=0;d<r;d++)for(let h=0;h<s;h++){const p=u[d][h],m=u[d+1][h],g=u[d+1][h+1],y=u[d][h+1];f.push([p[0],p[1],m[0],m[1],g[0],g[1],y[0],y[1]])}return f}function CL(e,t,n,o,r,s){const i=n.length/2,a=Math.max(1,Math.min(o,i)),c=Math.floor(s()*i),u=(d,h,p)=>{const m=(d+c)%i;p.push(e+(n[2*m]-e)*h,t+(n[2*m+1]-t)*h)},f=[];for(let d=0;d<a;d++){const h=Math.round(d*i/a),p=Math.round((d+1)*i/a);for(let m=0;m<r;m++){const g=[];for(let y=h;y<=p;y++)u(y,(m+1)/r,g);if(m===0)g.push(e,t);else for(let y=p;y>=h;y--)u(y,m/r,g);f.push(g)}}return f}function aN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t,s=(o+2)%t,i=(e[2*r]-e[2*o])*(e[2*s+1]-e[2*r+1])-(e[2*r+1]-e[2*o+1])*(e[2*s]-e[2*r]);if(!(Math.abs(i)<1e-9)){if(n===0)n=Math.sign(i);else if(Math.sign(i)!==n)return!1}}return!0}const cN=1e-6;function lN(e,t){const n=t.length/2,o=sv(t)>=0?1:-1;let r=e;for(let s=0;s<n&&r.length;s++){const i=t[2*s],a=t[2*s+1],c=t[2*((s+1)%n)]-i,u=t[2*((s+1)%n)+1]-a;if(Math.hypot(c,u)<cN)continue;const f=(p,m)=>o*(c*(m-a)-u*(p-i)),d=r.length/2,h=[];for(let p=0;p<d;p++){const m=r[2*p],g=r[2*p+1],y=(p+1)%d,b=r[2*y],M=r[2*y+1],v=f(m,g),A=f(b,M);if(v>=0&&h.push(m,g),v>=0!=A>=0){const w=v/(v-A);h.push(m+(b-m)*w,g+(M-g)*w)}}r=h}return r.length>=6?r:[]}const uN=1e-6,fN=64;function Vg(e,t,n,o){const[r,s,i,a]=ML(e);let c=Math.max(2,Math.round((i-r)/t)),u=Math.max(2,Math.round((a-s)/t));for(;;){const f=[];for(const d of AL(r,s,i,a,c,u,o)){const h=lN(d,e);h.length&&Ii(h)>uN&&f.push(h)}if(f.length>=n||c*u>=fN)return f;c++,u++}}function dN(e){const t=e.length/2;let n=0;for(let o=0;o<t;o++){const r=(o+1)%t;n+=Math.hypot(e[2*r]-e[2*o],e[2*r+1]-e[2*o+1])}return n}function h4(e,t,n,o){if(aN(e))return Vg(e,t,n,o);const[r,s]=av(e),i=Math.max(n,Math.round(dN(e)/t)),a=Math.max(Ie.anneauxMin,Math.round(Math.sqrt(Ii(e)/Math.PI)/t));return CL(r,s,e,i,a,o)}function p4(e,t,n,o,r){const{parts:s,anneaux:i}=wL(n,o);return CL(e,t,iN(e,t,n,o),s,i,r)}function rm(e){return e.t==="dot"||e.t==="square"||e.t==="diamond"||e.t==="bar"}function hN(e){return e.t==="couloir"||e.t==="gate"||e.t==="bomb"||e.t==="bombsq"||rm(e)&&!e.ar}function pN(e){return rm(e)&&!!e.ar||e.t==="heart"}const lv=2;function w1(e){const t=e.life??0;return Math.floor(t/(e.t==="bombsq"?4:6))%2===1}function ed(e){const t=e.life??0;return e.nested?7+2*Math.sin(t*.26):7}function td(e){const t=e.life??0;return e.nested?8+2*Math.sin(t*.26):8}function mN(e,t,n,o){return gN(e,t,sN(n),o).map(Ka)}function gN(e,t,n,o){const r=e.y??0,s=Ie.partsMin;if(e.t==="dot"&&!e.ar)return p4(e.x,r,(e.s??0)*.5,n,o);if(rm(e)&&!e.ar)return h4(kL(e),n,s.forme,o);switch(e.t){case"couloir":{const i=[];for(const{rect:a}of ms(e,t)){const[c,u,f,d]=a;if(!(d-u>.5)||!(f-c>.5))continue;const h=Math.max(2,Math.round((f-c)/n)),p=Math.max(2,Math.round((d-u)/n));i.push(...AL(c,u,f,d,h,p,o))}return i}case"gate":{const i=e.cy??0,a=e.half??0,c=e.gap??0,u=e.w??me,f=[e.x,i-a,e.x+u,i-a,e.x+u/2,i-c/2],d=[e.x,i+a,e.x+u,i+a,e.x+u/2,i+c/2];return[...Vg(f,n,s.forme,o),...Vg(d,n,s.forme,o)]}case"bomb":return p4(e.x,r,ed(e),n,o);case"bombsq":{const i=td(e),a=M1(e.x-i,r-i,2*i,2*i,3,Ie.pointsCoin);return h4(a,n,s.carre,o)}default:return[]}}function kL(e){return Ka(LL(e))}function LL(e){const t=e.y??0,n=e.s??0;switch(e.t){case"dot":return cv(e.x,t,n*.5,iv(n*.5));case"square":return M1(e.x-n/2,t-n/2,n,n,4,Ie.pointsCoin);case"diamond":{const o=n*.62;return[e.x,t-o,e.x+o,t,e.x,t+o,e.x-o,t]}case"bar":{const o=e.w??0,r=e.h??0;return M1(e.x-o/2,t-r/2,o,r,Math.min(o,r)/2,Ie.pointsCoin)}default:return[]}}function yN(e,t){const n=e.y??0;if(rm(e))return[LL(e)];switch(e.t){case"couloir":{const o=[];for(const{cote:r,rect:s}of ms(e,t)){const[i,a,c,u]=s;if(!(u-a>.5)||!(c-i>.5))continue;const f=EL(e,r);o.push([i+f,a,c+f,a,c+f,u,i+f,u])}return o}case"gate":{const o=e.cy??0,r=e.half??0,s=e.gap??0,i=e.w??me;return[[e.x,o-r,e.x+i,o-r,e.x+i/2,o-s/2],[e.x,o+r,e.x+i,o+r,e.x+i/2,o+s/2]]}case"bomb":{const o=ed(e);return[cv(e.x,n,o,iv(o))]}case"bombsq":{const o=td(e);return[M1(e.x-o,n-o,2*o,2*o,3,Ie.pointsCoin)]}default:return[]}}function EL(e,t){const n=e.fente,o=n?.etat==="presage"?Math.sin(n.t*1.9)*1.4:0,r=e.bouFis?Math.sin(e.bouFis.t*2.7)*1.1:0;return(n&&t===n.cote?o:0)+r}const m4=24,bN=22,Jg=[12,21],SL=[[[7.5,16.5],[1.5,12.6],[1.5,7.4]],[[1.5,4.3],[3.9,2],[6.8,2]],[[9.6,2],[11.6,5.2],[12,8.6]],[[12.4,5.2],[14.4,2],[17.2,2]],[[20.1,2],[22.5,4.3],[22.5,7.4]],[[22.5,12.6],[16.5,16.5],[12,21]]];`${Jg.join(" ")}${SL.map(e=>`C${e.map(t=>t.join(" ")).join(" ")}`).join("")}`;function PL(e,t,n,o){const r=o/m4,s=a=>t+(a[0]-m4/2)*r,i=a=>n+(a[1]-bN/2)*r;e.moveTo(s(Jg),i(Jg));for(const[a,c,u]of SL)e.bezierCurveTo(s(a),i(a),s(c),i(c),s(u),i(u));e.closePath()}const uv=1.2;function V0(e,t){const n=parseInt(e.slice(1,3),16),o=parseInt(e.slice(3,5),16),r=parseInt(e.slice(5,7),16);return`rgba(${n},${o},${r},${t})`}function nd(e,t){const n=o=>{const r=parseInt(e.slice(o,o+2),16),s=parseInt(J.slice(o,o+2),16);return Math.round(r+(s-r)*t)};return`rgb(${n(1)},${n(3)},${n(5)})`}function TL(e,t,n,o,r,s,i=Dp.lavis,a=ai.large){const c=o/24,u=e.globalAlpha,f=e.createRadialGradient(t,n-2*c,0,t,n-1.5*c,13*c);f.addColorStop(0,V0(r,i.centre)),f.addColorStop(.75,V0(r,i.milieu)),f.addColorStop(1,r),e.globalAlpha=u*s,e.fillStyle=f,e.beginPath(),PL(e,t,n,o),e.fill(),e.globalAlpha=u*s*ai.opacite,e.strokeStyle=nd(r,ai.encre),e.lineWidth=a,e.stroke(),e.globalAlpha=u}const xN=(e,t,n)=>e+(t-e)*n,vN=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Mo(e,t,n,o,r,s,i){const a=ko.duree/q*(.7+.6*r())*(o.sorte==="obstacle"?ko.obstacle:1),c=(r()-.5)*2*ko.ecart,u=ko.loin*s*(.4+.6*r()),f=(r()-.5)*2*ko.tourne,d=n*q/ko.grandit,h=i===void 0?1:ko.grain*xN(ko.petit,1,vN(d)),p={x:e,y:t,tb:n,T:a,rot:f,eclat:{dev:c,loin:u,e0:h},aire:i??1/0,poids:0};return o.sorte==="montagne"?{...p,couche:o.couche}:p}function DL(e){return!1}function BL(e,t,n,o,r){const s=(t-e.tb)/e.T;if(!(s>=0&&s<1))return null;const i=e.eclat,a=Math.atan2(e.y-o,e.x-n)+i.dev,c=i.loin*(1-(1-s)**2),u=r??{x:0,y:0,e:0,rot:0,u:0,vers:0};return u.x=e.x+Math.cos(a)*c,u.y=e.y+Math.sin(a)*c,u.e=i.e0*(1-s)**ko.fonte,u.rot=e.rot*s,u.u=0,u.vers=0,u}function MN(e,t){return 0}function g4(e,t){return 0}function Zn(e){return e/ne.ecranRef}const Xs=Ie.obstacles;function ui(e){return e.t==="couloir"||e.t==="gate"?e.cy??0:e.y??0}function nu(e,t){if(e.t==="couloir")return ms(e,t).map(r=>r.rect);if(e.t==="gate"){const r=e.cy??0,s=e.half??0,i=e.gap??0,a=e.w??me;return[[e.x,r-s,e.x+a,r-i/2],[e.x,r+i/2,e.x+a,r+s]]}const n=e.y??0,o=Math.max(e.s??0,e.w??0,e.h??0,18)/2+2;return[[e.x-o,n-o,e.x+o,n+o]]}function RL(e,t,n){return nu(e,n).some(([o,r,s,i])=>s>0&&o<t&&i>0&&r<n)}function wN(e,t){let n=1/0;for(const[o,r,s,i]of nu(e,t)){const a=Math.max(o-l.birdX,0,l.birdX-s),c=Math.max(r-l.birdY,0,l.birdY-i);n=Math.min(n,Math.hypot(a,c))}return n}function y4(e,t,n){let o=n?1/0:-1/0;for(const r of nu(e,t))o=n?Math.min(o,r[0]):Math.max(o,r[2]);return o}function AN(e,t,n){return nu(e,n).every(o=>o[2]<=t)}function ws(){const e=wl(Ge,!1),t=U.origine,n=U.largeur||l.width,o=U.hauteur||l.height;return{ox:t.x,oy:t.y,W:n,H:o,x:e.x,y:e.y,dmax:Cx(n,o,{x:e.x+t.x,y:e.y+t.y})}}function od(e,t,n){return Ia(e,t+e.ox,n+e.oy)}function Ia(e,t,n){return y$(t,n,e.W,e.H,{x:e.x+e.ox,y:e.y+e.oy})}const Wg=3;let qd=null;function CN(e,t=l.width,n=l.height){const o=`${e.ox}|${e.oy}|${e.W}|${e.H}|${e.x}|${e.y}|${t}|${n}`;if(qd&&qd.cle===o)return qd.t;const r=Math.max(1,Math.ceil(n/Wg)),s=[];for(let a=0;a<=r;a++)s.push(od(e,t-1,Math.min(n-1,n*a/r)));s.sort((a,c)=>a-c);const i=s[Math.min(s.length-1,Math.ceil(Ie.bordNoir*s.length)-1)];return qd={cle:o,t:i},i}function b4(){return l.gcPhase!=="montee"||l.gcT<Ge?!1:l.gcT>=CN(ws())}function kN(e,t,n){const o=[];for(const[r,s,i,a]of nu(e,n)){const c=Math.max(0,r),u=Math.max(0,s),f=Math.min(t,i),d=Math.min(n,a);if(f<c||d<u)continue;const h=Math.max(1,Math.ceil((f-c)/Wg)),p=Math.max(1,Math.ceil((d-u)/Wg));for(let m=0;m<=h;m++){const g=c+(f-c)*m/h;o.push(g,u,g,d)}for(let m=1;m<p;m++){const g=u+(d-u)*m/p;o.push(c,g,f,g)}}return o}function LN(e,t){let n=1/0;for(const[r,s,i,a]of nu(e,l.height)){const c=Math.max(r-t.x,0,t.x-i),u=Math.max(s-t.y,0,t.y-a);n=Math.min(n,Math.hypot(c,u))}const o=Ue.proche*a$(n-kx(t.H),t.dmax);return f$(o)}function EN(e,t,n=l.gcT,o=!1,r=0){const s=LN(e,t);if(s>n+r)return s;const i=kN(e,l.width,l.height);let a=1/0;for(let c=0;c<i.length;c+=2){const u=od(t,i[c],i[c+1]);if(u<a&&(a=u,o&&a<=n))return a}return a}function Rc(e,t,n,o=-1,r=!1){return{sorte:t,tb:n,tb0:n,des:l.gcT,x0:e.x,y0:ui(e),px:r?e.pvx??e.x:e.x,py:r?e.pvy??ui(e):ui(e),eclats:[],cache:-1,palitDes:o,avale:-1}}function FL(e,t,n){e.fente&&(e.fente.etat==="attente"||e.fente.etat==="presage")&&(e.fente.etat="fini"),delete e.bouFis;let o=1/0;return(e.t==="bomb"||e.t==="bombsq")&&(o=Math.max(t+1,t+(e.fuse??0)-(e.life??0)-1)),ee()?Rc(e,"palit",o,o,n):hN(e)?Rc(e,"fendu",o,-1,n):pN(e)&&!(e.t==="heart"&&e.rare)?Rc(e,"entier",o,-1,n):Rc(e,"palit",o,o,n)}function $L(e){if((e.t==="bomb"||e.t==="bombsq")&&w1(e)){const t=e.t==="bombsq"?4:6;e.life=(e.life??0)+t-(e.life??0)%t}}function SN(){const e=l.width,t=l.height,n=l.gcT;for(const o of l.obs)if(!o.dead&&(o.gc?.eclats.length||$L(o),!o.gc)){if(!RL(o,e,t)){o.dead=!0;continue}o.gc=FL(o,n,!1)}}function PN(e,t,n){$L(e),t.x0=e.x,t.y0=ui(e);for(const o of mN(e,l.height,Zn(l.height),n))t.eclats.push({poly:o,tb:1/0,h:0,cache:-1,avale:-1})}function IL(){return 1-(1-vs())*rs()}function Hg(e,t){return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)*t)}function TN(e){return e.t==="gate"?(e.flash??0)>0?La:Ye:J}function Yg(e,t){const n=wl(l.gcT,!1);return n.r>Xs.margeSphere&&Math.hypot(e-n.x,t-n.y)<n.r-Xs.margeSphere}function qL(e,t,n,o,r,s,i=0){const a=l.height,c=_L(t,-o,-r),u=i?c:rN(c,0,0,l.width,a);if(!u.length)return!1;const[f,d]=av(u),h=IL();return l.gcPremier.pieces.push({sorte:"eclat",p:Mo(f+U.origine.x,d+U.origine.y,n,{sorte:"obstacle"},s,Zn(a),Ii(u)),poly:u.map((p,m)=>p-(m%2?d:f)),v:qe.elan*o,encre:Hg(TN(e),h),terne:Hg(Ye,h),trait:i}),!0}function DN(e,t,n,o,r){const s=IL(),i=Hg(Kl,s).map(a=>Math.max(0,Math.min(255,Math.round(a))));l.gcPremier.pieces.push({sorte:"coeur",p:Mo(n+U.origine.x,o+U.origine.y,t,{sorte:"obstacle"},r,Zn(l.height)),rang:-1,larg:(e.s??0)*uv,couleur:`#${i.map(a=>a.toString(16).padStart(2,"0")).join("")}`,bord:ai.large})}function BN(e){const[t,n,o,r]=ML(e);return t>=0&&n>=0&&o<=l.width&&r<=l.height}function _L(e,t,n){return e.map((o,r)=>o+(r%2?n:t))}function RN(e=Math.random){const t=l.gcT,n=l.width,o=l.height,r=l.gcPhase==="montee",s=l.gcPhase==="effondrement",i=r||s,a=ws();for(const c of l.obs){if(c.dead)continue;if(!c.gc)if(!r)c.gc=Rc(c,"palit",t,t);else if(RL(c,n,o)&&AN(c,n,o))c.gc=FL(c,t,!0);else continue;const u=c.gc,f=u.px-c.x,d=u.py-ui(c);if(u.px=c.x,u.py=ui(c),r&&(c.t==="bomb"||c.t==="bombsq")&&u.des<t&&!wr(c)&&t<u.tb){const m=Math.max(t,t+(c.fuse??0)-(c.life??0)-1);m<u.tb&&(u.palitDes===u.tb&&(u.palitDes=m),u.tb=m,u.tb0=Math.min(u.tb0,m))}if(c.ar&&c.phase==="gone"){c.dead=!0;continue}if(i&&t<u.tb){const m=c.t==="bomb"||c.t==="bombsq",g=EN(c,a,t,!m,m?Ie.fleches/q:0);m?g-t<=Ie.fleches/q&&(u.tb0=Math.min(u.tb0,Math.max(g,t+Math.round(Ie.fleches/q)))):u.tb0=Math.min(u.tb0,g),(m?t>=u.tb0:t>=g)&&(u.tb=t)}const h=y4(c,o,u.sorte==="entier"),p=s&&(wN(c,o)<Xs.pres||f>0&&h<Xs.bord);if(p&&t<u.tb&&(u.tb=t),u.palitDes>t&&t>=u.tb&&(u.palitDes=t),u.palitDes>=0){(t-u.palitDes)*q>=qe.palit&&(c.dead=!0);continue}if(u.avale>=0){(t-u.avale)*q>=Xs.avale&&(c.dead=!0);continue}if(u.sorte==="fendu"){i&&!u.eclats.length&&t>=u.tb&&PN(c,u,e);const m=c.x-u.x0,g=ui(c)-u.y0;let y=0;const b=!r||p||c.t==="bomb"||c.t==="bombsq";for(const M of u.eclats){if(i&&M.cache<0&&M.avale<0){const A=_L(M.poly,m,g),[w,L]=av(A);if(M.tb===1/0&&t>=u.tb&&(b||od(a,w,L)<=t)&&(M.tb=t),t<M.tb){(M.cache<0||M.cache>t)&&y++;continue}if(Yg(w,L))M.avale=t;else{const E=qL(c,A,t,f,d,e);M.cache=E?t+qe.relais:t}}!(M.avale>=0&&(t-M.avale)*q>=Xs.avale)&&(M.cache<0||M.cache>t)&&y++}u.eclats.length&&!y&&(c.dead=!0)}else u.sorte==="entier"&&(i&&u.cache<0&&t>=u.tb&&!FN(c,u,t,f,d,e)&&f>0&&y4(c,o,!0)<0&&(u.palitDes=t),u.cache>=0&&t>=u.cache&&(c.dead=!0))}for(const c of l.obs)!c.dead&&(c.flash??0)>0&&(!r||wr(c))&&(c.flash=(c.flash??0)-1)}function FN(e,t,n,o,r,s){const i=e.y??0;if(e.t==="heart"){const c=(e.s??0)*uv/2+2;return e.x-c<0||e.x+c>l.width||i-c<0||i+c>l.height?!1:(Yg(e.x,i)?t.avale=n:(DN(e,n,e.x-o,i-r,s),t.cache=n+qe.relais),!0)}const a=kL(e);return BN(a)?(Yg(e.x,i)?t.avale=n:(qL(e,a,n,o,r,s,e.ar?lv:0),t.cache=n+qe.relais),!0):!1}function $N(){const e=l.gcT;for(const t of l.obs){if(t.dead)continue;const n=t.gc??(t.gc=Rc(t,"palit",e));n.sorte==="entier"&&n.cache>=0||(n.palitDes<0||n.palitDes>e)&&n.avale<0&&(n.palitDes=e)}}function IN(){for(const e of l.obs)e.gc&&(wr(e)?e.dead=!0:delete e.gc)}function qN(){l.obs=[],l.eclatsFente=[],l.floats=[],l.braise=null}function fv(e,t=l.gcT){const n=e.gc;return n?n.avale>=0?Math.max(0,Math.min(1,1-(t-n.avale)*q/Xs.avale)):n.palitDes<0?1:Math.max(0,Math.min(1,1-(t-n.palitDes)*q/qe.palit)):1}function _N(e,t=l.gcT){return e.avale<0?1:Math.max(0,Math.min(1,1-(t-e.avale)*q/Xs.avale))}function OL(e,t=l.gcT){const n=e.gc;if(!n)return 1;if(t>=n.tb)return 0;const o=Math.max(1,Math.min(Ie.fleches/q,n.tb0-n.des));return Math.max(0,Math.min(1,(n.tb0-t)/o))}const J0=(e,t,n)=>Math.max(t,Math.min(n,e)),Fc=(e,t,n)=>e+(t-e)*n,dv=e=>{const t=J0(e,0,1);return t*t*(3-2*t)},ON=Math.PI*2,mh=6,ga=.001,W0=.999,UN=Ge,el=xt(Ja),UL=xt(Sr)+ot.reforme/q,NN=Math.ceil(Sr+ot.reforme/q);function Xg(e,t=!1){return 0}function QN(e){const t=xt(e);return t<el?t>=mr()?1:0:(1-J0((t-el)/(UL-el),0,1))**2}function x4(e,t=!1){return t?0:e>=Ja?1:0}function NL(e,t,n){let o=e,r=t;if(n(o))return o;for(;r-o>1;){const s=o+r>>1;n(s)?r=s:o=s}return r}const QL=(()=>{const{x0:e,x1:t,y0:n,y1:o}=ot.boite,r=ot.pas,{queue:s,bec:i}=ot.corps,a=[];let c=0;for(let u=0;e+u*r<t;u++)for(let f=0;n+f*r<o;f++){const d=e+(u+.5)*r,h=n+(f+.5)*r,p=J0((d-s)/(i-s),0,1),m=J0(ot.hasard*Re(mh,u,f,0)+(1-ot.hasard)*p,.001,.999),g=NL(UN,Ja,b=>QN(b)>=m),y=el+(1-Math.sqrt(m))*(UL-el);a.push({i:c++,x:d,y:h,s:r,h:m,tb:g,boule:Math.hypot(d,h)<=as,tr:y,an:ON*Re(mh,u,f,1),loin:ot.loin+ot.plusLoin*Re(mh,u,f,2)})}return a})();(()=>{const e=new Map;for(const t of QL){const n=e.get(t.tb);n?n.push(t):e.set(t.tb,[t])}return e})();function jN(e){return[]}const jL=[0,1].map(e=>{const t=ot.oeil,n=[];for(let o=0;o<t;o++)for(let r=0;r<t;r++)n.push({u:-1+(o+.5)*2/t,v:-1+(r+.5)*2/t,h:ot.oeilDe+ot.oeilEn*Re(mh,100+e,o,r)});return n});function hv(e){const t=1.6*e,n=2+.8*t;return[[n,-(5+t)],[n,5+t]]}const Ks=2/ot.oeil;function GN(e,t=0){const n=(m,g)=>m+(g-m)*e,o=as,r=n(-3,0),s=n(14,o),i=n(10,o),a=[];for(let m=0;m<=32;m++){const g=-Math.PI/2+m/32*Math.PI;a.push([r+Math.cos(g)*s,Math.sin(g)*i])}const c=[n(-2,-.5*o),n(3,o)],u=[n(-9,-.92*o),n(2+t*.5,.38*o)],f=[n(-13,-1.02*o),n(t,0)],d=[n(-9,-.92*o),n(-2+t*.5,-.38*o)],h=[n(-2,-.5*o),n(-3,-o)],p=(m,g,y)=>{for(let b=1;b<=8;b++){const M=b/8,v=1-M;a.push([v*v*m[0]+2*v*M*g[0]+M*M*y[0],v*v*m[1]+2*v*M*g[1]+M*M*y[1]])}};return p([r,i],c,u),p(u,f,d),p(d,h,[r,-i]),a}function zN(e,t,n){let o=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const[i,a]=n[r],[c,u]=n[s];a>t!=u>t&&e<(c-i)*(t-a)/(u-a)+i&&(o=!o)}return o}function VN(e,t=!1){return[]}function pv(e){const t=Ho(e).effondrement;return dv((t-Ie.zephyr.rouleDe-ot.detacheApres)/ot.detacheEn)}function JN(e){const t=ot.rentre/q;return dv((xt(e)-(el-t))/t)}const Kg=NL(gs,Ja,e=>pv(e)>0);function WN(e,t){const n=Ja-Kg+1,o=new Float64Array(n),r=new Float64Array(n),s=new Float64Array(n);for(let i=0;i<n;i++){const a=Zx(Kg+i,e,t);o[i]=a?a.x:i?o[i-1]:e.x,r[i]=a?a.y:i?r[i-1]:e.y,s[i]=i?s[i-1]+Math.hypot(o[i]-o[i-1],r[i]-r[i-1]):0}return{xs:o,ys:r,long:s}}function HN(e,t){const n=J0(t-Kg,0,e.long.length-1);return e.long[Math.floor(n)]}function YN(e,t){const n=e.long,o=n.length-1;if(t<=0||o<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=n[o])return{x:e.xs[o],y:e.ys[o]};let r=0,s=o;for(;s-r>1;){const a=r+s>>1;n[a]<t?r=a:s=a}const i=(t-n[r])/Math.max(1e-6,n[s]-n[r]);return{x:Fc(e.xs[r],e.xs[s],i),y:Fc(e.ys[r],e.ys[s],i)}}const sm=e=>3.5*(1+.75*e);function XN(e,t,n,o){const r=pv(e),s=JN(e);if(r<=.01||s>=W0)return null;const i=HN(o,e),a=as*t.echelle,c=sm(t.peur)*t.echelle,u=ot.chevauche,f=1-dv(r*1.5),d=h=>{const p=(a+c)*(1-u)+h*2*c*(1-.5*u),m=i-p*r*(1-s),g=YN(o,m),[y,b]=n[h];return{x:Fc(Fc(g.x,y,f),t.x,s),y:Fc(Fc(g.y,b,f),t.y,s),echelle:t.echelle*(1-s),tour:m/Math.max(1e-6,c)+h}};return[d(0),d(1)]}function v4(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const GL=2*Se.aller+Se.tenue,KN=Math.max(GL,Se.retard+1);function ZN(e){return e<0||e>=GL?0:e<Se.aller?v4(e/Se.aller):e<Se.aller+Se.tenue?1:1-v4((e-Se.aller-Se.tenue)/Se.aller)}function eQ(e){const t=Math.hypot(1,Se.haut);return[e*Se.portee/t,-.35*Se.portee/t]}function A1(e,t){const n=l.pretBleuAge,o=l.pretRougeAge;let r,s;if(o>=0&&(n<0||o<=n))r=1,s=o;else if(n>=0)r=-1,s=n;else return[e,t];const i=ZN(s),[a,c]=eQ(r);return[e+(a-e)*i,t+(c-t)*i]}function zL(e){return e<0?vi:Xl}const tQ=9;function nQ(e){l.smoke.push({x:l.birdX+e*tQ,y:l.birdY-2,vx:e*Se.elan,vy:-1.6*Se.monte,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,pouvoir:e})}function M4(e,t){return e<0?-1:(e===Se.retard&&nQ(t),e+1>=KN?-1:e+1)}function oQ(){if(l.apercu)return;const e=Rx()||u1(l.pretBleu,l.slowGauge,l.slowActive),t=Fx()||u1(l.pretRouge,l.wipeGauge,l.bouOn);l.pretBleuAge=e&&!l.pretBleu?0:M4(l.pretBleuAge,-1),l.pretRougeAge=t&&!l.pretRouge?0:M4(l.pretRougeAge,1),l.pretBleu=e,l.pretRouge=t}function mv(){return l.gcPhase==="montee"&&l.gcT>=Ge}const H0=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Zg=(e,t)=>[(e[0]??0)*t,(e[1]??0)*t,(e[2]??0)*t];function VL(){return 1-(1-vs())*rs()}function JL(e,t,n,o,r,s,i,a){const c=o/2,u=Ka([-c,-c,c,-c,c,c,-c,c]);e.pieces.push({sorte:"eclat",p:Mo(t+U.origine.x,n+U.origine.y,r,{sorte:"vol"},a,Zn(l.height),Ii(u)),poly:u,v:0,encre:s,terne:i})}function w4(e,t,n,o=0){for(let r=0;r<8;r++){const s=r<4,i=s?r*Math.PI/2-Math.PI/2:(r-4)*Math.PI/2-Math.PI/4,a=Math.cos(i),c=Math.sin(i),u=(s?1.1:.5)*n,f=e*a+t*c;if(f<-o||f>u+o)continue;const d=Math.max(0,Math.min(1,f/u)),h=-e*c+t*a-(s?Math.sin(d*3)*1.2:0),p=s?(n*.38*Math.pow(1-d,.8)+.4)/2:(n*.14*(1-d)+.3)/2;if(Math.abs(h)<=p+o)return!0}return!1}const A4=new Map;function WL(e){const t=A4.get(e);if(t)return t;const n=oh.braise*e,o=Math.ceil(1.15*e/n),r=[];for(let i=-o;i<o;i++)for(let a=-o;a<o;a++){const c=(i+.5)*n,u=(a+.5)*n;w4(c,u,e,n*.75)&&r.push({x:c,y:u,encre:w4(c,u,e)})}const s={pas:n,c:r};return A4.set(e,s),s}function rQ(e,t,n=l.gcT,o=ws(),r=Math.random){const{pas:s,c:i}=WL(e.s),a=Math.cos(e.rot),c=Math.sin(e.rot),u=ee(),f=H0(xi),d=Zg(H0(Ye),VL());for(let h=0;h<i.length;h++){if(e.noir&&e.noir[h]>=0)continue;const p=i[h],m=e.x+p.x*a-p.y*c,g=e.y+p.x*c+p.y*a;od(o,m,g)>n||(e.noir||(e.noir=new Int32Array(i.length).fill(-1)),e.noir[h]=n,p.encre&&!u&&JL(l.gcPremier,m-t,g,s,n,f,d,r))}return!!e.noir}function HL(e,t,n=l.gcT){const o=e.noir?.[t]??-1;return o>=0&&n-o>=qe.relais}function sQ(e,t=l.gcT){if(!e.noir)return!1;for(let n=0;n<e.noir.length;n++)if(!HL(e,n,t))return!1;return!0}function iQ(e){return e.porte?H0(La):e.pouvoir!==void 0?H0(zL(e.pouvoir)):mx(e.glycine??0)}function aQ(e,t,n,o,r){if(t.maxLife-t.life<=1||t.fil!==void 0&&(t.ne??0)%oh.fil!==0)return;const s=t.fil!==void 0?Pv(t):2*((t.r0??3)+(1-t.life/t.maxLife)*(t.gonfle??2)),i=iQ(t),a=t.pouvoir!==void 0||!!t.porte;JL(e,t.x,t.y,Math.max(oh.grainMin,Math.min(oh.grainMax,s)),n,a?i:Zg(i,o),Zg(H0(Ye),o),r)}let vu=new Uint8Array(64);function cQ(e,t=l.gcT,n=ws(),o=Math.random){const r=l.smoke;if(!r.length)return;vu.length<r.length&&(vu=new Uint8Array(r.length*2));let s=0;for(let f=0;f<r.length;f++){const d=r[f],h=od(n,d.x,d.y)<=t?1:0;vu[f]=h,s+=h}if(!s)return;const i=ee(),a=VL(),c=l.sillage,u=new Map;for(let f=r.length-1;f>=0;f--){const d=r[f],h=vu[f]===1;if(h&&!i&&aQ(e,d,t,a,o),d.fil===void 0)continue;let p=u.get(d.fil);if(p||u.set(d.fil,p={vu:!1,trou:!1,neuf:d.fil}),h){p.vu&&(p.trou=!0);continue}p.trou&&(p.neuf=++c.fils,p.trou=!1),p.vu=!0,d.fil=p.neuf}l.smoke=r.filter((f,d)=>vu[d]!==1)}const lQ=o0.bouchee/q;function uQ(e=Math.random){l.gcPremier=lx(),l.gcPremier.heuresEclats=YB(e),l.gcPremier.bandeau=XB(GC(),String(Math.floor(l.score)).length,String(Math.floor(l.souffle)).length,dx,e),fQ(l.gcPremier)}function fQ(e){const t=ws(),n=As(),o=s=>{if(!s||!(s.width>0)||!(s.height>0))return null;const i=Ia(t,s.left-n.x+s.width/2,s.top-n.y+s.height/2);return i>Xh?1/0:i};for(const s of e.bandeau){const i=s.c;let a=null;if(i.sorte==="lettre"||i.sorte==="chiffre"){const c=Qf(i.sorte==="lettre"?{sorte:"lettre",rang:i.rang}:{sorte:"chiffre",id:i.id,rang:i.rang});a=c?o(om(c.n,c.i)?.boite):null}else i.sorte==="ferveur"?a=o(D("tawFerveur")?.getBoundingClientRect()):i.sorte==="pause"&&(a=o(D("tawPauseBtn")?.getBoundingClientRect()));a!==null&&(s.t=a)}const r=D("tawLives")?.querySelectorAll(".heart").length??0;for(let s=0;s<r;s++){const i=o(Nf(s)?.getBoundingClientRect());i!==null&&e.heuresCoeurs.set(s,i)}if(e.heuresCoeurs.size)for(const s of e.bandeau)s.c.sorte==="coeur"&&(s.fait=!0);for(const s of["bleue","rouge"]){const i=D(s==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();if(!i||!(i.width>0))continue;const a=i.top-n.y+i.height/2,c=Math.max(1,Math.ceil(i.width/3));let u=1/0;for(let f=0;f<=c;f++)u=Math.min(u,Ia(t,i.left-n.x+i.width*f/c,a));e.heuresFils[s]=u>Xh?1/0:u}}function YL(){l.gcPremier=lx()}function dQ(e=Math.random){const t=l.gcPremier,n=l.gcT;if(l.gcPhase==="montee"?hQ(t,n,e):l.gcPhase==="effondrement"&&EQ(t,n,e),l.gcPhase==="montee"&&TQ(t),MQ(t,n),mv()&&cQ(t,n),PQ(t,n),wQ(t,n,e),t.fils.length){for(const s of t.fils){const i=[...s.pts];for(const a of oN(s,n))xQ(t,s,a,i,n,e)}t.fils.some(d4)&&(t.fils=t.fils.filter(s=>!d4(s)))}const o=t.pieces;let r=0;for(let s=0;s<o.length;s++){const i=o[s];i.p.tb+i.p.T+lQ>=n&&(o[r++]=i)}o.length=r}function hQ(e,t,n){for(const o of e.bandeau){if(o.fait)continue;const r=o.c;if(r.sorte==="coeur"){t>=o.t&&(o.fait=yQ(e,t,n));continue}if(o.t===t)if(o.fait=!0,r.sorte==="lettre"){const s={sorte:"lettre",rang:r.rang};kl(e,s)||ey(e,t,n,s)}else if(r.sorte==="chiffre"){const s={sorte:"chiffre",id:r.id,rang:r.rang};!kl(e,s)&&Qf(s)&&ey(e,t,n,s)}else if(r.sorte==="ferveur"){const s=D("tawFerveur");s&&s.classList.contains("on")&&!s.classList.contains("cedee")&&C4(e,t,n,"tawFerveur")}else C4(e,t,n,"tawPauseBtn")}pQ(e,t,n),mQ(e,t,n);for(const o of["bleue","rouge"])e.heuresFils[o]===t&&KL(e,t,o);for(const o of e.heuresEclats)o===t&&vQ(e,t,n)}function pQ(e,t,n){for(const o of["tawScore","tawSouffle"]){const r=(D(o)?.textContent??"").length;for(let s=0;s<r;s++){if(e.bandeau.some(u=>u.c.sorte==="chiffre"&&u.c.id===o&&u.c.rang===s))continue;const i={sorte:"chiffre",id:o,rang:s},a=`${o}:${s}`;let c=e.chiffresNeufs.get(a);if(c===void 0){const u=Qf(i),f=u?om(u.n,u.i)?.boite:null,d=As();c=f&&f.width>0?Ia(ws(),f.left-d.x+f.width/2,f.top-d.y+f.height/2):1/0,e.chiffresNeufs.set(a,c)}c<=t&&!kl(e,i)&&ey(e,t,n,i)}}}function mQ(e,t,n){if(e.heuresCoeurs.size)for(const o of b8(Math.max(0,l.lives),gv(e))){let r=e.heuresCoeurs.get(o);if(r===void 0){const s=Nf(o)?.getBoundingClientRect(),i=As();r=s&&s.width>0?Ia(ws(),s.left-i.x+s.width/2,s.top-i.y+s.height/2):1/0,e.heuresCoeurs.set(o,r)}r<=t&&XL(e,t,n,o)}}function C4(e,t,n,o){const r={sorte:"case",id:o};if(!kl(e,r)){e.aCacher.push({piece:r,des:t});for(const s of eE(r,As())){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Mo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}function As(){const e=D("lavisFond")?.getBoundingClientRect();return{x:e?.left??0,y:e?.top??0}}function gQ(){return tu(l.gcT,!1)}function gv(e){const t=new Set(SI());for(const n of e.aCacher)n.piece.sorte==="coeur"&&t.add(n.piece.rang);return t}function yQ(e,t,n){const o=b8(Math.max(0,l.lives),gv(e));return o.length?(XL(e,t,n,o[0]),!0):!1}function XL(e,t,n,o){e.aCacher.push({piece:{sorte:"coeur",rang:o},des:t});const r=Nf(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=As();e.pieces.push({sorte:"coeur",p:Mo(s.left-i.x+s.width/2,s.top-i.y+s.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),rang:o,larg:s.width,couleur:tE(getComputedStyle(r).color)??Kl})}function ey(e,t,n,o){const r=Qf(o);e.aCacher.push({piece:o,des:t});const s=r?om(r.n,r.i):null;if(!s)return;const i=As(),a=parseFloat(s.st.letterSpacing)||0;e.pieces.push({sorte:"texte",p:Mo(s.boite.left-i.x+(s.boite.width-a)/2,s.boite.top-i.y+s.boite.height/2,t,{sorte:"bandeau"},n,Zn(l.height)),ch:s.ch,police:rv(s.st),couleur:Y0(ki(s.st.color)??Hn(J)),corps:parseFloat(s.st.fontSize)||16,h:s.boite.height,efface:o.sorte==="chiffre"})}function KL(e,t,n){const o=n==="bleue"?"tawSlowBar":"tawWipeBar";e.coupe[n]=!0,e.depart[n]=t,n==="bleue"?(l.nueeBleuePret=!1,l.pretBleu=!1,l.nueeBleueC=-1):(l.nueeRougePret=!1,l.pretRouge=!1,l.nueeRougeC=-1),l.filetGrains.some(p=>p.cote===n)&&(l.filetGrains=l.filetGrains.filter(p=>p.cote!==n)),e.aCacher.push({piece:{sorte:"case",id:o},des:t});const r=D(o),s=r?.getBoundingClientRect();if(!r||!s||!(s.width>0))return;const i=Math.max(0,Math.min(1,n==="bleue"?l.slowGauge:l.wipeGauge)),a=D(n==="bleue"?"tawSlowFill":"tawWipeFill")?.getBoundingClientRect(),c=r.classList.contains("coude")&&parseFloat(r.style.getPropertyValue("--coude"))||0,u=Math.min(s.width,a&&a.height>0?a.width:s.width*i);if(u-c<qe.fil.vide)return;const f=As(),[d,h]=n==="bleue"?[s.left+c,s.left+u]:[s.right-u,s.right-c];e.fils.push(tN(n,d-f.x,h-f.x,s.top-f.y+s.height/2,Math.min(3,Math.max(1,s.height)),t,gQ(),Zn(U.hauteur),n==="bleue"?vi:Xl,U.largeur>0?bQ(ws()):void 0))}const bQ=e=>(t,n)=>Math.min(Xh,Ia(e,t,n));function xQ(e,t,n,o,r,s){const i=o.length/2,a=o[2*n],c=o[2*n+1],u=n+1<i?n+1:n-1,f=o[2*u]-a,d=o[2*u+1]-c,h=Math.hypot(f,d)||1,p=f/h,m=d/h,g=t.L0/2,y=xL(t,r)*qe.fil.effrite.grain/2,b=[-p*g-m*y,-m*g+p*y,p*g-m*y,m*g+p*y,p*g+m*y,m*g-p*y,-p*g+m*y,-m*g-p*y];e.pieces.push({sorte:"eclat",p:Mo(a,c,r,{sorte:"cadre"},s,t.s,Ii(b)),poly:Ka(b),v:0,encre:ki(t.couleur)??Hn(t.couleur),terne:Hn(Ye)})}function k4(e,t){return wr(e)||!!e.gc&&t>=e.gc.tb}function vQ(e,t,n){const o=qe.eclats,r=me/o.mur,s=o.bout*r,i=Zn(l.height),a=[],c=v=>v>o.marge&&v<l.width-o.marge;for(const v of l.obs)if(!(v.t!=="couloir"||v.dead||ss(v)||k4(v,t)))for(const A of ms(v,l.height)){const[w,L,E,k]=A.rect;(c(w)||c(E))&&k-L>=2*s&&a.push({sorte:"pan",o:v,r:A.rect})}for(const v of l.obs)v.t!=="bomb"&&v.t!=="bombsq"||v.dead||ss(v)||v.bouncy||v.libre||k4(v,t)||!c(v.x)||a.push({sorte:"bombe",o:v});if(!a.length)return;const u=a[Math.floor(n()*a.length)],f=u.o;let d,h,p,m;if(u.sorte==="pan"){const[v,A,w,L]=u.r;m=(l.currentSpeed*l.tnScroll-(f.vx0??0))*l.slowMul;const E=n()<.5;d=(c(v)&&(E||!c(w))?v:w)-m,h=A+s+n()*Math.max(1,L-A-2*s),p=(o.taille+o.tailleEnPlus*n())*r*i}else{m=(l.currentSpeed*yl(f.x)-(f.vx0??0))*l.slowMul;const v=f.y??0;if(f.t==="bomb"){const A=n()*2*Math.PI,w=ed(f);d=f.x+Math.cos(A)*w-m,h=v+Math.sin(A)*w}else{const A=td(f),w=Math.floor(n()*4),L=(2*n()-1)*A;d=f.x-m+(w===0?-A:w===1?A:L),h=v+(w===2?-A:w===3?A:L)}p=(o.taille+o.tailleEnPlus*n())*i}const g=Ka([d,h,d+(n()-.5)*p*2,h+p,d+(n()-.5)*p*2,h-p]),y=(g[0]+g[2]+g[4])/3,b=(g[1]+g[3]+g[5])/3,M=vs();e.pieces.push({sorte:"eclat",p:Mo(y+U.origine.x,b+U.origine.y,t,{sorte:"bordDeMur"},n,i,Ii(g)),poly:g.map((v,A)=>v-(A%2?b:y)),v:qe.elan*m,encre:tl(Hn(J),M),terne:tl(Hn(Ye),M)})}function MQ(e,t){const n=jN();if(mv()&&ot.actif,!n.length||ee())return;const o=l.gcPhase;if(o!=="montee"&&o!=="effondrement"&&o!=="entree")return;let r=l.birdX,s=l.birdY,i=1,a=0;if(o!=="montee"){const k=Zx(t,{x:l.birdX,y:l.birdY},Wx(!1));if(!k)return;r=k.x,s=k.y,i=k.echelle,a=k.roule}const c=ou(),u=1-a,f=Math.cos(c.rot*u),d=Math.sin(c.rot*u),h=(1+(c.sx-1)*u)*i,p=(1+(c.sy-1)*u)*i,m=GN(a,c.queue),g=rs(),y=1-(1-vs())*g,b=tl(Hn(J),y),M=tl(Hn(Ye),y),v=ki(gl(Ar(),g))??Hn(J),A=Y0(tl(v,y)),w=Zn(l.height),L=(k,P)=>{const S=k*h,T=P*p;return[r+S*f-T*d,s+S*d+T*f]},E=k=>{if(!zN(k.x,k.y,m))return;const[P,S]=L(k.x,k.y),T=P+U.origine.x,F=S+U.origine.y,B=k.s*i/2,$=Ka([-B,-B,B,-B,B,B,-B,B]);let I=0;const R=()=>Re(6,k.i,50,I++);e.pieces.push({sorte:"miette",p:Mo(T,F,t,{sorte:"zephyr"},R,w,Ii($)),poly:$,encre:b,terne:M,lisere:A})};for(const k of n)e.noirZephyr.has(k.i)||E(k)}function wQ(e,t,n){const o=ZL(t);if(!(!o||ee()))for(const r of o.segs)r.vole&&r.tb===t&&CQ(e,t,n,r,o)}function ZL(e=l.gcT){const t=l.gcPhase;if(t!=="montee"&&t!=="effondrement"&&t!=="entree"||e<Hc-1)return null;const n=l.gcCadre,o=U.origine;return n&&n.taille.W===l.width&&n.taille.H===l.height&&n.taille.coinX===o.x&&n.taille.coinY===o.y?n:l.gcCadre=AQ(n,e)}function AQ(e,t){const n=U.origine,o={W:l.width,H:l.height,coinX:n.x,coinY:n.y},r=D("taw")?.querySelector(".g-cadre")??null,s=r?getComputedStyle(r):null,i=parseFloat(s?.borderTopWidth??""),a=e?.largeur??(i>0?i:R$),c=e?.encre??(s&&ki(s.borderTopColor))??Hn(J),u=tl(Hn(Ye),vs()),f=r?.getBoundingClientRect();let d=[];if(f&&f.width>a&&f.height>a){const h=As(),p=parseFloat(s?.borderTopLeftRadius??"")||0,m={x:f.left-h.x+a/2,y:f.top-h.y+a/2,w:f.width-a,h:f.height-a},g=F$(m,Math.max(0,p-a/2),qe.cadre.pas),y=ws();d=I$(g,(b,M)=>Ia(y,b,M),Hc,PC),e&&(d=q$(e.segs,d,t))}return{segs:d,largeur:a,encre:c,terne:u,taille:o}}function CQ(e,t,n,o,r){const s=Ka(_$(o,r.largeur));e.pieces.push({sorte:"eclat",p:Mo((o.x0+o.x1)/2,(o.y0+o.y1)/2,t,{sorte:"cadre"},n,Zn(l.height),Ii(s)),poly:s,v:0,encre:r.encre,terne:r.terne})}function kQ(e,t){switch(e.sorte){case"coeur":case"lettre":return t.sorte===e.sorte&&t.rang===e.rang;case"chiffre":return t.sorte==="chiffre"&&t.id===e.id&&t.rang===e.rang;case"case":return t.sorte==="case"&&t.id===e.id;case"nom":return t.sorte==="nom"}}function kl(e,t){return EI(t)||e.aCacher.some(n=>kQ(n.piece,t))}function L4(e,t){return{x:e.left-t.x+e.width/2,y:e.top-t.y+e.height/2}}function E4(e,t,n){const o=om(e,t);if(!o||!o.ch.trim())return null;const r=parseFloat(o.st.letterSpacing)||0;return{sorte:"texte",x:o.boite.left-n.x+(o.boite.width-r)/2,y:o.boite.top-n.y+o.boite.height/2,ch:o.ch,police:rv(o.st),couleur:Y0(ki(o.st.color)??Hn(J)),corps:parseFloat(o.st.fontSize)||16,h:o.boite.height}}function eE(e,t){switch(e.sorte){case"lettre":case"chiffre":{const n=Qf(e),o=n?E4(n.n,n.i,t):null;return o?[o]:[]}case"coeur":{const n=Nf(e.rang),o=n?.getBoundingClientRect();return!n||!o||!(o.width>0)?[]:[{sorte:"coeur",...L4(o,t),rang:e.rang,larg:o.width,couleur:tE(getComputedStyle(n).color)??Kl}]}case"case":{const n=D(e.id);if(!n)return[];if(e.id==="tawFerveur"){const s=n.firstChild;if(!(s instanceof Text))return[];const i=[];for(let a=0;a<s.data.length;a++){const c=E4(s,a,t);c&&i.push(c)}return i}const o=n.getBoundingClientRect();if(!(o.width>0))return[];const r=getComputedStyle(n);return[{sorte:"pause",...L4(o,t),l:o.width,h:o.height,rayon:parseFloat(r.borderTopLeftRadius)||0,bord:Y0(ki(r.borderTopColor)??Hn(J)),barres:Y0(ki(r.color)??Hn(J))}]}default:return[]}}function LQ(e=Math.random){Gp();const t=l.gcPremier,n=As(),o=[],r=d=>{if(kl(t,d))return;const h=eE(d,n),p=h.length?h.reduce((m,g)=>m+g.x,0)/h.length:1/0;o.push({r:{sorte:"piece",cacher:d,copies:h},x:p})},s=GC();for(let d=0;d<s;d++)r({sorte:"lettre",rang:d});const i=Math.max(0,l.lives),a=D("tawLives")?.querySelectorAll(".heart").length??0;for(let d=0;d<Math.min(a,i);d++)r({sorte:"coeur",rang:d});for(const d of["tawScore","tawSouffle"]){const h=(D(d)?.textContent??"").length;for(let p=0;p<h;p++)r({sorte:"chiffre",id:d,rang:p})}const c=D("tawFerveur");c&&c.classList.contains("on")&&!c.classList.contains("cedee")&&r({sorte:"case",id:"tawFerveur"}),r({sorte:"case",id:"tawPauseBtn"});for(const d of["bleue","rouge"]){if(t.coupe[d])continue;const h=D(d==="bleue"?"tawSlowBar":"tawWipeBar")?.getBoundingClientRect();o.push({r:{sorte:"jauge",cote:d},x:h?h.left-n.x+h.width/2:1/0})}o.sort((d,h)=>d.x-h.x);const u=Ie.bandeau,f=o.length;t.restes=o.map(({r:d},h)=>({r:d,tb:gs+Math.round((u.de+(f>1?u.fenetre*h/(f-1):0)+u.hasard*e())*ne.effondrement/q),fait:!1}))}function EQ(e,t,n){for(const o of e.restes){if(o.fait||t<o.tb)continue;o.fait=!0;const r=o.r;if(r.sorte==="jauge"){e.coupe[r.cote]||KL(e,t,r.cote);continue}if(!kl(e,r.cacher)){e.aCacher.push({piece:r.cacher,des:t});for(const s of r.copies){const{x:i,y:a,...c}=s;e.pieces.push({...c,p:Mo(i,a,t,{sorte:"bandeau"},n,Zn(l.height))})}}}}function SQ(){for(const e of l.gcPremier.restes)e.fait=!0}function PQ(e,t){if(!e.aCacher.length)return;const n=e.aCacher.filter(o=>t<o.des+qe.relais?!0:(Fg(o.piece),!1));n.length!==e.aCacher.length&&(e.aCacher=n)}function TQ(e){const t=Math.max(0,l.lives);for(const n of gv(e))n>=t&&DQ(e,n,!1)}function DQ(e,t,n){const o=e.aCacher.findIndex(r=>r.piece.sorte==="coeur"&&r.piece.rang===t);o>=0?e.aCacher.splice(o,1):PI(t,n),e.pieces=e.pieces.filter(r=>!(r.sorte==="coeur"&&r.rang===t))}function ki(e){return hL(e)}function tE(e){const t=ki(e);return t?`#${t.map(n=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,"0")).join("")}`:null}function Hn(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function tl(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Y0(e){return`rgb(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])})`}const nE=["montee","effondrement","entree","tube","choix","retour"],Io=e=>nE.indexOf(e),BQ=["tawSouffle","tawFerveur","tawScore","tawLives","tawPauseBtn","tawSlowBar","tawWipeBar"];function RQ(){if(!ys()){if(l.gcOuverture>=0){++l.gcOuverture>=zk&&$Q();return}!l.gcGarde&&Kh(l)&&(l.gcGarde=!0,l.relic&&l.relic.trem===void 0&&Wa()),l.flightFrames>=l.gcA&&!ux(l)&&FQ()}}function FQ(){ys()||l.gcOuverture>=0||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=0,l.relic&&l.relic.trem===void 0&&Wa())}function $Q(){ys()||(l.gcA=1/0,l.gcGarde=!0,l.gcOuverture=-1,l.gcPhase="montee",l.gcT=0,l.gcEssais=Hk(Math.floor(Qh("tube")()*2**32)),l.gcTube=im(),l.gcTube.avance=sE(gs),l.gcChoix=null,l.gcRetour=-1,l.gcDefile=[0],l.gcCadre=null,uQ(),Wa())}function im(){const e=l.gcEssais??(l.gcEssais=Hk(Math.floor(Qh("tube")()*4294967296)));let n=o4(e,o=>A3(o,r1.actif,Mr.duree));if(X0()==="retenir"){const o=n.chemin;n=o4({graine:(e.graine^1540483477)>>>0},r=>A3(r,r1.actif,Mr.duree,o))}return Zk(X0())||cx(n),n}function X0(){return l.gcQuestion?.mode??null}function yv(e,t=!0){const n=l.gcTube,o=l.gcQuestion;if(l.gcPhase!=="tube"||!n||!o||o.mode)return;const r=fU(o,e,l.gcT);if(l.gcQuestion=r,!!r.mode)if(t&&uD(r.mode),n.attend=!1,r.mode==="retenir"){const s=im();$B(n,s),s.attend=!1,l.gcTube=s}else Zk(r.mode)||cx(n)}const IQ={effondrement:gs,entree:AC,tube:Sr};function qQ(e){l.gcPhase=e;const t=IQ[e];switch(t!==void 0&&(l.gcT=Math.max(l.gcT,t)),e){case"effondrement":{SN(),LQ(),l.braise&&l.braise.trem===void 0&&!l.braise.noir&&jp(),l.relic&&l.relic.trem===void 0&&Wa(),l.slowActive&&(l.slowActive=!1,l.slowTimer=0),l.bouOn&&(l.bouOn=!1,l.bouT=0,xx(.4));break}case"entree":$N(),SQ();for(const n of BQ)Fg({sorte:"case",id:n});Fg({sorte:"nom"});break;case"tube":{YL(),qN();const n=l.gcTube??(l.gcTube=im());if(Fp(n,0),n.peur=Ie.zephyr.peurTube,l.gcQuestion=null,!ee()){const o={x:l.birdX,y:l.birdY};OB(n,nL(o,Wx(!1)).we)}break}case"choix":l.gcTube&&l.gcEssais&&Kx(X0())&&(l.gcChoix=wU(sU(l.gcTube,l.gcEssais),!0)),D("tawStick")?.classList.remove("on");break;case"retour":l.gcRetour=0,$p(),Tx(),D("tawStick")?.classList.add("on");break}}function oE(e){D("taw")?.classList.toggle("cadre-casse",e)}function rE(){return D("taw")?.querySelector(".g-cadre")??null}let $c=-1;function _Q(e){const t=rE();if(e>=1){$c>=0&&t?.style.removeProperty("border-color"),$c=-1;return}const n=Math.round(Math.max(0,e)*100);n!==$c&&($c=n,t?.style.setProperty("border-color",`color-mix(in srgb, var(--ink) ${n}%, transparent)`))}function ty(){const e=ee();l.gcPhase==="retour"&&_Q($C(bs(),e)),oE(aI(l,e))}function OQ(){oE(!1),$c>=0&&rE()?.style.removeProperty("border-color"),$c=-1}function Ic(e){for(;Io(l.gcPhase)<Io(e);)qQ(nE[Io(l.gcPhase)+1])}function UQ(){const e=l.gcChoix;if(!e||e.verdict<0)return!1;const t=e.verdict*q;return Ms(e)?t>=le.encre+cs/1e3:t>=ps.disperse}function S4(e){const t=l.gcEssais;t&&(e?t.refaits++:t.chutes++,t.depuis=l.gcT,t.apresUnFaux=e,l.gcChoix=null,l.gcPhase="tube",l.gcTube=im(),D("tawStick")?.classList.add("on"))}function NQ(){am();const e=Q6*60;l.tnTimer=Math.max(l.tnTimer,e),l.dlTimer=Math.max(l.dlTimer,e),l.svTimer=Math.max(l.svTimer,e),l.spawnTimer=Math.max(l.spawnTimer,60),l.invulnTimer=Math.max(l.invulnTimer,60)}const QQ=gs;function sE(e){return(xt(e)+1-xt(Sr))*_.vitesse*q}function jQ(){const e=l.gcDefile;l.gcT!==e.length||l.gcT>QQ||e.push(e[e.length-1]+l.currentSpeed*l.slowMul*l.tnScroll)}function GQ(){const e=l.gcChoix;if(Kx(X0())&&(!e||!Ms(e)))return;const t=le.prime;l.souffle+=t,l.floats.push({x:l.birdX,y:l.birdY-16,t:`◇ +${t}`,life:60,col:""})}function zQ(e){if(!ys())return;l.gcT++,jQ(),Io(l.gcPhase)<Io("tube")&&(Ic(T$(l.gcT).phase),dQ(),l.gcTube&&(l.gcPhase==="effondrement"||l.gcPhase==="entree")&&(Fp(l.gcTube,sE(l.gcT)),l.gcTube.peur=_0(l.gcT)));const t=l.gcTube;if(t&&(l.gcPhase==="tube"||l.gcPhase==="choix")&&(t.chute>=0&&t.chute+1>=_.chute?S4(!1):(HB(t,e),t.sortie>=0&&Ic("choix"),!Kx(X0())&&t.sortie*q>=uB&&Ic("retour"),l.gcChoix&&OU(l.gcChoix),UQ()&&(Ms(l.gcChoix)?Ic("retour"):S4(!0)))),l.gcPhase==="retour"){const n=Tg();if(++l.gcRetour,!n&&Tg()&&GQ(),l.gcRetour>=G$){NQ();return}}ty()}function VQ(e){if(!(!ys()||Io(l.gcPhase)>=Io(e))){if(e==="choix"){Ic("tube"),ty(),yv("deux",!1),JB(l.gcTube);return}Ic(e),ZL(),ty()}}const JQ=3;function Lie(){!ys()||Io(l.gcPhase)>Io("tube")||(Io(l.gcPhase)<Io("tube")&&VQ("tube"),yv("deux",!1),VB(l.gcTube,JQ))}function am(){IN(),l.braise?.noir&&(l.braise=null),l.gcPhase="none",l.gcOuverture=-1,l.gcT=0,l.gcTube=null,l.gcChoix=null,l.gcRetour=-1,l.gcEssais=null,l.gcQuestion=null,l.gcDefile=[],l.gcCadre=null,YL(),Tx(),VC(null),D("tawStick")?.style.removeProperty("opacity"),OQ();for(const e of ny)e()}const ny=[];function rd(e){ny.includes(e)||ny.push(e)}const oy=Math.PI*2,gh=()=>(U.hauteur||ne.ecranRef)/ne.ecranRef;function iE(e){const t=tu(0,e);return{x:t.x,y:t.y}}function WQ(e,t){const n=U.largeur,o=U.hauteur;return Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t))}function bv(e){if(e)return null;const t=WO(l);if(t<0||!U.largeur||!U.hauteur)return null;const n=iE(e),o=WQ(n.x,n.y),r=YO(t,o,gh());return r?{o:r,x:n.x,y:n.y,anneaux:XO(r,o)}:null}function y2(e,t,n,o,r,s){const i=Math.max(0,n*Math.SQRT1_2-1),a=i<2?[[e-o,t-o,e+o,t+o]]:[[e-o,t-o,e+o,t-i],[e-o,t+i,e+o,t+o],[e-o,t-i,e-i,t+i],[e+i,t-i,e+o,t+i]],c=[];for(const[u,f,d,h]of a){const p=[Math.max(0,u),Math.max(0,f),Math.min(r,d),Math.min(s,h)];p[2]-p[0]>=.5&&p[3]-p[1]>=.5&&c.push(p)}return c}const P4=new WeakMap;function HQ(e){let t=P4.get(e);return t||(t=document.createElement("canvas"),P4.set(e,t)),(t.width!==e.width||t.height!==e.height)&&(t.width=e.width,t.height=e.height),t.getContext("2d")}function aE(e,t,n,o,r){e.beginPath(),e.arc(t,n,r,0,oy),o>0&&e.arc(t,n,o,0,oy,!0)}function T4(e,t,n,o,r,s,i,a,c){const{b:u,d:f}=i,d=(i.a+u)/2;if(d-f<=0||!c.length)return;const h=d/(d-f),p=t.width/n,m=t.height/o,g=r-r*h,y=s-s*h,b=r+(n-r)*h,M=s+(o-s)*h;e.save(),aE(e,r,s,a,u),e.clip();for(const[v,A,w,L]of c){const E=Math.max(v,g),k=Math.max(A,y),P=Math.min(w,b),S=Math.min(L,M);if(P-E<.5||S-k<.5)continue;const T=r+(E-r)/h,F=s+(k-s)/h;e.drawImage(t,T*p,F*m,(P-E)/h*p,(S-k)/h*m,E,k,P-E,S-k),Zp(e.canvas,(P-E)*p,(S-k)*m)}e.restore()}function cE(e,t,n,o,r,s,i){if(!s.length)return;const a=Ok(e);if(!a)return;if(e.save(),e.globalAlpha=1,e.globalCompositeOperation="source-over",!i){for(let m=s.length-1;m>=0;m--){const g=s[m];T4(e,a,t,n,o,r,g,0,y2(o,r,g.a,g.b,t,n))}e.restore();return}const c=HQ(e.canvas);if(!c){e.restore();return}const u=s[0].a,f=s[s.length-1].b,d=y2(o,r,u,f,t,n);c.setTransform(e.getTransform()),c.globalAlpha=1,c.globalCompositeOperation="source-over";for(const[m,g,y,b]of d)c.clearRect(m,g,y-m,b-g);c.globalCompositeOperation="lighter";for(const m of s)T4(c,a,t,n,o,r,m,m.a,y2(o,r,m.a,m.b,t,n));e.globalCompositeOperation="destination-out",aE(e,o,r,u,f),e.fill(),e.globalCompositeOperation="lighter";const h=a.width/t,p=a.height/n;for(const[m,g,y,b]of d)e.drawImage(c.canvas,m*h,g*p,(y-m)*h,(b-g)*p,m,g,y-m,b-g),Zp(e.canvas,(y-m)*h,(b-g)*p);e.restore()}function YQ(e,t,n,o){const r=Mt.point,s=ZO(l,gh(),o);if(!s)return;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=s.force,e.beginPath(),e.arc(t,n,s.coeur,0,oy);const i=Math.min(1,s.coeur/(r.coeur*gh()));e.lineWidth=2*r.contour*gh()*i,e.strokeStyle=`rgba(20,22,28,${r.encre})`,e.stroke(),e.fillStyle="#fff",e.fill(),e.restore()}function XQ(e,t,n,o=ee()){if(l.gcOuverture<0)return;const r=bv(o);r&&cE(e,t,n,r.x,r.y,r.anneaux,!1)}function KQ(e,t,n){if(l.gcOuverture<0)return;const o=bv(ee());if(!o)return;const r=U.origine;cE(e,t,n,o.x-r.x,o.y-r.y,o.anneaux,!0)}const ZQ="#taw .g-head h2, #tawSouffle, #tawFerveur, #tawScore, #tawLives .heart, #tawPauseBtn",l0=new Map;function D4(){for(const e of l0.keys())e.style.removeProperty("translate");l0.clear()}function ej(){const e=l.gcOuverture>=0?bv(ee()):null,t=e?D("lavisFond"):null;if(!e||!t){l0.size&&D4();return}const n=t.getBoundingClientRect();for(const o of Xn(ZQ)){let r=l0.get(o);if(!r){const f=o.getBoundingClientRect();if(!f.width&&!f.height)continue;r={x:f.left+f.width/2-n.left,y:f.top+f.height/2-n.top,ecrit:""},l0.set(o,r),rd(D4)}const s=r.x-e.x,i=r.y-e.y,a=Math.hypot(s,i),c=a>0?ph(e.o,a):0,u=Math.abs(c)<.05?"":`${(s/a*c).toFixed(2)}px ${(i/a*c).toFixed(2)}px`;u!==r.ecrit&&(r.ecrit=u,u?o.style.setProperty("translate",u):o.style.removeProperty("translate"))}}function tj(e){if(l.gcOuverture<0&&l.gcPhase!=="montee")return;const t=ee(),n=iE(t);YQ(e,n.x-U.origine.x,n.y-U.origine.y,t)}const nj=60,oj=5e3;let xv="",ry=null,Ac=null,lr=null,Ze=null,vv=null,K0=null,Mv="",Ll=-1/0,sy=-1/0,ya=null,Z0=!1,B4=0,R4=0,F4=!1;const uo=[],qc=[];function iy(){Ze&&(Ze.width=0),Ze=null,vv=null,K0=null,Mv="",lr=null,Ac=null,xv="",ry=null,Ll=-1/0,sy=-1/0,ya=null,uo.length=0,qc.length=0}const rj=()=>l.gcPhase==="montee"||l.gcPhase==="effondrement"||l.gcPhase==="entree";function sj(){return rj()&&l.gcT>=Ge-nj?!0:(xv&&iy(),!1)}const ij=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function lE(e){const t=n=>Math.min(255,Math.round(n/4)*4);return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`}function $4(e,t,n){Ze||(Ze=document.createElement("canvas"));const o=Math.min(window.devicePixelRatio||1,2);Ze.width=Math.max(1,Math.ceil(e*o)),Ze.height=Math.max(1,Math.ceil(t*o));const r=Ze.getContext("2d");if(!r){Ze=null;return}r.setTransform(o,0,0,o,0,0),vv=n.peindre(r),K0=n.teinte,Mv=lE(K0(e/2,t/2)),lr&&C$(lr,n.astres),Ll=Ge-1,uo.length=0,qc.length=0}const Yt=new Float32Array(8),aj={};function cj(e,t){const n=lr,{i0:o,i1:r}=v$(n,Ll,e);if(Ll=e,r<=o||!Ze)return;const s=Ze.getContext("2d");if(!s)return;s.save(),s.globalAlpha=1,s.fillStyle="#000",s.strokeStyle="#000",s.globalCompositeOperation="destination-out",s.beginPath();const i=Zn(t);for(let a=o;a<r;a++){const c=n.ordre[a];MC(n,c,Yt),s.moveTo(Yt[0],Yt[1]);for(let y=2;y<8;y+=2)s.lineTo(Yt[y],Yt[y+1]);if(s.closePath(),!n.envol[c])continue;x$(n,c,Yt);const u=(Yt[0]+Yt[2]+Yt[4]+Yt[6])/4,f=(Yt[1]+Yt[3]+Yt[5]+Yt[7])/4,d=n.tb[c],h=new Float32Array(8);let p=0;for(let y=0;y<8;y+=2)h[y]=Yt[y]-u,h[y+1]=Yt[y+1]-f;for(let y=0;y<8;y+=2){const b=(y+2)%8;p+=h[y]*h[b+1]-h[b]*h[y+1]}const m=Mo(u,f,d,{sorte:"ciel"},No(M$(n,c)),i,Math.abs(p)/2),g=d+m.T;g<=e||uo.push({p:m,poly:h,couleur:lE(K0?K0(u,f):[0,0,0]),fin:g})}s.fill(),s.lineWidth=1,s.stroke(),s.restore()}function lj(e){let t=0;for(const r of uo)r.fin>e?uo[t++]=r:qc.push(r.p);uo.length=t;const n=o0.bouchee/q;let o=0;for(const r of qc)r.tb+r.T>e-n&&(qc[o++]=r);qc.length=o}function uj(e,t,n,o){F4||(rd(iy),F4=!0);const r=l.gcT;if((ry!==l.gcDefile||e!==B4||t!==R4)&&(iy(),ry=l.gcDefile,B4=e,R4=t,xv=`${e}x${t}`),!lr){if(Ac||(Ac=b$(e,t,tu(Ge),aj,aC(Ue.envol*Ue.densite),oj)),r>=Ge){for(let i=Ac.next();;i=Ac.next())if(i.done){lr=i.value;break}}else if(r!==sy){sy=r;const i=Ac.next();i.done&&(lr=i.value)}}return ya=r,Z0=o,r<Ge||!lr?{pouls:0,peint:!1}:r>mr()&&!uo.length?(Ze&&(Ze.width=0),Ze=null,{pouls:g4(),peint:!0}):((!Ze&&r<=mr()||Ze&&r<Ll)&&$4(e,t,n()),!o&&Ze&&r>Ll&&cj(Math.min(r,mr()),t),lj(r),{pouls:g4(),peint:!0})}const fj=[...ts.echos,[0,ko.opacite]],dj={x:0,y:0,e:0,rot:0,u:0,vers:0},lc=new Map;function hj(e,t,n,o,r){const s=o.e*(1+ts.etire*o.u*o.u)*n,i=o.e*(1-ts.mince*o.u)*n,a=Math.cos(o.vers),c=Math.sin(o.vers),u=Math.cos(o.rot-o.vers),f=Math.sin(o.rot-o.vers),d=o.x+r;for(let h=0;h<t.length;h+=2){const p=t[h],m=t[h+1],g=(p*u-m*f)*s,y=(p*f+m*u)*i,b=d+g*a-y*c,M=o.y+g*c+y*a;h?e.lineTo(b,M):e.moveTo(b,M)}e.closePath()}function I4(e,t,n,o){const r=ya;let s=0;for(const i of t){if(o&&(r-i.p.tb<ts.echoDes*i.p.T||!DL(i.p)))continue;const a=BL(i.p,r-o*i.p.T,n.x,n.y,dj);a&&(s||e.beginPath(),hj(e,i.poly,1,a,0),s++)}return s>0}function q4(){return!Z0&&Ze?Ze:null}function pj(e,t,n,o){const r=ya??l.gcT;if(MO(e,t,n),Ze){const s=e.globalAlpha;Z0&&(e.globalAlpha=s*(1-ij((r-Ge)/(mr()-Ge)))),e.drawImage(Ze,0,0,Ze.width,Ze.height,0,0,t,n),e.globalAlpha=s}return o&&!Z0&&uo.length&&mj(e,o),vv}function mj(e,t){for(const s of lc.values())s.length=0;for(const s of uo){let i=lc.get(s.couleur);i||(i=[],lc.set(s.couleur,i)),i.push(s)}for(const[s,i]of lc)i.length||lc.delete(s);const n=Mv||uo[uo.length>>1].couleur,o=e.globalAlpha,r=XF();for(const[s,i]of fj)if(!(s&&!r)){if(e.globalAlpha=o*i,s){I4(e,uo,t,s)&&(e.fillStyle=n,e.fill());continue}for(const[a,c]of lc)I4(e,c,t,0)&&(e.fillStyle=a,e.fill())}e.globalAlpha=o}function gj(){return!lr||ya===null?null:Z0?ya>=mr():A$(lr,ya)}const yj={x:0,y:0,e:0,rot:0,u:0,vers:0},ef=[...ts.echos,[0,ko.opacite]],_4=new WeakMap;function bj(e,t){const n=l.gcPremier.pieces;if(t||l.gcPhase==="none"||!n.length)return Math.min(o0.poulsMax,e);l.gcT;let o=0;for(let r=0;r<n.length;r++){const s=n[r];s.sorte==="texte"&&s.efface||(o+=MN(s.p))}return Math.min(o0.poulsMax,e+o*o0.pouls)}function xj(e,t,n){const o=l.gcPremier;if(!o.fils.length&&!o.pieces.length)return;const r=l.gcT;e.save();for(const s of o.fils)Ej(e,s,r,n);if(n)for(const s of o.pieces){if(s.sorte==="eclat"||s.sorte==="miette")continue;const i=1-(r-s.p.tb)*q/qe.palit;i<=0||(e.globalAlpha=i,b2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0))}else if(t){Mj();for(const s of o.pieces){if(s.sorte==="texte"&&s.efface){const i=1-Vt((r-s.p.tb)*q/qe.efface);if(i<=0)continue;e.globalAlpha=i,b2(e,s,{x:s.p.x,y:s.p.y,e:1,rot:0,u:0,vers:0},0);continue}DL(s.p);for(let i=0;i<ef.length;i++){const[a,c]=ef[i];if(a)continue;const u=BL(s.p,r-a*s.p.T,t.x,t.y,yj);if(!u)continue;let f=0;if(s.sorte==="eclat"&&s.v&&(f=-s.v*(r-a*s.p.T-s.p.tb)),s.sorte==="eclat"||s.sorte==="miette"){wj(i,a>0,s,u,f);continue}e.globalAlpha=c,b2(e,s,u,f)}}Aj(e)}e.restore()}function vj(e,t){const n=l.gcCadre,o=l.gcT,r=l.gcPhase;if(!n||!n.segs.length||o<Hc||r!=="montee"&&r!=="effondrement"&&r!=="entree")return;const s=t?1-Vt((o-Hc)/(PC-Hc)):1;if(s<=0)return;let i=0,a=!1;for(const c of n.segs){if(!t&&c.tb<=o){a=!1;continue}i||e.beginPath(),a||e.moveTo(c.x0,c.y0),c.arc?e.arc(c.arc.cx,c.arc.cy,c.arc.r,c.arc.a0,c.arc.a1):e.lineTo(c.x1,c.y1),a=!0,i++}i&&(e.save(),e.globalAlpha=s,e.lineCap="butt",e.lineJoin="round",e.lineWidth=n.largeur,e.strokeStyle=`rgb(${n.encre.map(Math.round).join(",")})`,e.stroke(),e.restore())}const wv=ef.map(()=>[new Map,new Map,new Map]),uE=new WeakMap;function Mj(){for(const e of wv)for(const t of e)for(const[n,o]of t)o.pts.length?(o.pts.length=0,o.teintes.length=0):t.delete(n)}function wj(e,t,n,o,r){const s=kj(n),i=Lj(n,s,Math.min(1,Math.max(0,(l.gcT-n.p.tb)/n.p.T))),a=t?s.encre:i,c=wv[e][n.sorte==="miette"?2:n.trait?1:0];let u=c.get(a);u||(u={teinte:t?"":i,pts:[],teintes:[]},c.set(a,u)),n.sorte==="miette"&&!u.pts.length&&uE.set(u,n.lisere),t&&u.teintes.push(i);const f=o.e*(1+ts.etire*o.u*o.u),d=o.e*(1-ts.mince*o.u),h=Math.cos(o.rot-o.vers),p=Math.sin(o.rot-o.vers),m=Math.cos(o.vers),g=Math.sin(o.vers),y=n.poly;u.pts.push(y.length/2);for(let b=0;b<y.length;b+=2){const M=(y[b]*h-y[b+1]*p)*f,v=(y[b]*p+y[b+1]*h)*d;u.pts.push(M*m-v*g+o.x+r,M*g+v*m+o.y)}}function Aj(e){for(let t=0;t<ef.length;t++){const n=ef[t][1],o=wv[t];for(let r=0;r<o.length;r++)for(const s of o[r].values()){const i=s.pts;if(!i.length)continue;const a=s.teinte||s.teintes[s.teintes.length>>1];e.globalAlpha=n,e.beginPath();let c=0;for(;c<i.length;){const u=i[c];e.moveTo(i[c+1],i[c+2]);for(let f=1;f<u;f++)e.lineTo(i[c+1+2*f],i[c+2+2*f]);e.closePath(),c+=1+2*u}if(r===1)e.lineWidth=lv,e.strokeStyle=a,e.stroke();else{e.fillStyle=a,e.fill();const u=r===2?uE.get(s):void 0;u&&(e.globalAlpha=n*ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=u,e.stroke())}}}}function b2(e,t,n,o){const r=n.e*(1+ts.etire*n.u*n.u),s=n.e*(1-ts.mince*n.u);switch(e.save(),t.sorte==="pause"||t.sorte,e.translate(n.x+o,n.y),e.rotate(n.vers),e.scale(r,s),e.rotate(n.rot-n.vers),t.sorte){case"texte":{e.font=t.police,"letterSpacing"in e&&(e.letterSpacing="0px"),e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=t.couleur;let i=_4.get(t);i===void 0&&(i=gL(e.measureText(t.ch),t.corps,-t.h/2,t.h),_4.set(t,i)),e.fillText(t.ch,0,i);break}case"coeur":TL(e,0,0,t.larg,t.couleur,1,Dp.cueilli,t.bord??qe.bordCoeur);break;case"pause":{const i=-t.l/2+.5,a=-t.h/2+.5,c=t.l-1,u=t.h-1,f=Math.max(0,Math.min(t.rayon-.5,c/2,u/2));e.beginPath(),e.moveTo(i+f,a),e.arcTo(i+c,a,i+c,a+u,f),e.arcTo(i+c,a+u,i,a+u,f),e.arcTo(i,a+u,i,a,f),e.arcTo(i,a,i+c,a,f),e.closePath(),e.lineWidth=1,e.strokeStyle=t.bord,e.stroke(),e.fillStyle=t.barres,e.fillRect(-3,-4,2,8),e.fillRect(1,-4,2,8);break}}e.restore()}const x2=8,O4=new WeakMap,_d=new Map,Cj=512;function kj(e){let t=O4.get(e);return t||(t={encre:`${e.encre.join(",")}|${e.terne.join(",")}`,crans:[]},O4.set(e,t)),t}function Lj(e,t,n){const o=Math.max(0,Math.min(x2-1,Math.floor(n*x2)));let r=t.crans[o];if(r===void 0){const s=`${t.encre}|${o}`;if(r=_d.get(s),r===void 0){const i=o/(x2-1),a=e.encre.map((c,u)=>Math.round(c+(e.terne[u]-c)*i));r=`rgb(${a[0]},${a[1]},${a[2]})`,_d.size>=Cj&&_d.clear(),_d.set(s,r)}t.crans[o]=r}return r}function Ej(e,t,n,o){const r=o?t.repos:t.pts;if(o){const a=1-(n-t.tb)*q/qe.palit;if(a<=0)return;e.globalAlpha=a}else e.globalAlpha=1;e.lineCap="butt",e.lineJoin="round",e.strokeStyle=t.couleur,e.lineWidth=xL(t,n),e.beginPath();const s=t.manges.length;let i=0;for(;i<s;){if(!o&&t.manges[i]){i++;continue}let a=i;for(;a+1<s&&(o||!t.manges[a+1]);)a++;e.moveTo(r[2*i],r[2*i+1]);for(let c=i+1;c<a;c++){const u=(r[2*c]+r[2*c+2])/2,f=(r[2*c+1]+r[2*c+3])/2;e.quadraticCurveTo(r[2*c],r[2*c+1],u,f)}a>i&&e.lineTo(r[2*a],r[2*a+1]),i=a+1}e.stroke()}const vt=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],he=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],kt=(e,t=1)=>`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`;function Qo(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Li(e){let t=e|0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const nl=1-Ot.part,U4=Math.min(Ot.passage,Ot.part/2),C1={midi:nl/2,crepuscule:nl,minuit:nl+Ot.part/2},Od=[{h:0,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"},{h:C1.midi,haut:"#F6F6F2",bas:"#FBFBF9",encre:"#16160F",soleil:"#E9E5D8"},{h:C1.crepuscule,haut:"#F1E2CF",bas:"#FAF0E2",encre:"#3A2717",soleil:"#E39A62"},{h:1,haut:"#EFE6E6",bas:"#F8EFE6",encre:"#3A2F42",soleil:"#E7B3A0"}].map(e=>({h:e.h,haut:vt(e.haut),bas:vt(e.bas),encre:vt(e.encre),soleil:vt(e.soleil)}));function fE(e){let t=0;for(;t<Od.length-2&&e>Od[t+1].h;)t++;const n=Od[t],o=Od[t+1],r=Qo((e-n.h)/(o.h-n.h));return{haut:he(n.haut,o.haut,r),bas:he(n.bas,o.bas,r),encre:he(n.encre,o.encre,r),soleil:he(n.soleil,o.soleil,r)}}function sd(e){return e<=nl?0:Math.min(Qo((e-nl)/U4),Qo((1-e)/U4))}const dE=vt("#EEF1F5"),hE=vt("#1E2947"),Sj=he(dE,hE,Ot.haut),Pj=he(dE,hE,Ot.horizon),pE=vt("#141A33");function El(e,t,n,o=0){const r=Bj(e,t,n);return o<=0||r.nuit<=0?r:{...r,haut:ay(r.haut,Tj,Pt.fonceHaut*o,Pt.encreCiel),bas:ay(r.bas,Dj,Pt.fonceBas*o,Pt.encreCiel),contraste:r.contraste*(1+.15*o)}}const Tj=vt("#0F1426"),Dj=vt("#232B45"),N4=vt(J);function ay(e,t,n,o){if(Q4(N4,he(e,t,n))>=o)return he(e,t,n);let r=0,s=n;for(let i=0;i<16;i++){const a=(r+s)/2;Q4(N4,he(e,t,a))>=o?r=a:s=a}return he(e,t,r)}function mE(e){return ay(e,pE,Pt.nuee,Pt.encreMin)}function gE(e,t){return t<=0||e.nuit<=0?e:{...e,haut:he(e.haut,mE(e.haut),WR(t))}}function Bj(e,t,n){const o=fE(e),{trou:r}=t;let s=he(o.haut,vt("#F2D6CC"),n*Hr.force),i=he(o.bas,vt("#F7E4DC"),n*Hr.force*.8),a=he(o.encre,vt("#5C1A10"),n*Hr.encre);s=he(s,vt("#D9D7CF"),r*.9),i=he(i,vt("#E6E4DD"),r*.7),a=he(a,vt("#0B0B07"),r);const c=sd(e),u=St.contraste*(1+.6*r)*(1-Av(t))*(1+(Ot.monts-1)*c);if(c<=0)return{nuit:0,haut:s,bas:i,encre:a,soleil:o.soleil,contraste:u,hautJour:s};const f=(d,h,p)=>{const m=he(d,p,c),g=y=>Math.min(255,m[y]*h[y]/Math.max(1,d[y]));return[g(0),g(1),g(2)]};return{nuit:c,haut:f(o.haut,s,Sj),bas:f(o.bas,i,Pj),encre:f(o.encre,a,pE),soleil:o.soleil,contraste:u,hautJour:s}}function k1(e){const t=n=>{const o=Math.max(0,Math.min(255,n))/255;return o<=.03928?o/12.92:Math.pow((o+.055)/1.055,2.4)};return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function Q4(e,t){const n=k1(e),o=k1(t);return(Math.max(n,o)+.05)/(Math.min(n,o)+.05)}const Rj=fE(C1.midi).haut;function cy(e,t){const n=(k1(e.haut)+.05)/(k1(Rj)+.05);if(n>=1)return 1;const o=Math.max(0,n*(t+.05)-.05);return 1-Ot.suit*(1-j4(o)/j4(t))}function j4(e){return e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055}const yE=.28,Fj=.163;function bE(e){return 1-Ot.teinte*Math.min(1,Math.max(0,e))}function Ar(){const e=Of(),t=gE(El(U.heure,{trou:0,defi:U.etats.defi},0,e),e),n=cy(t,yE)/bE(t.nuit);return vt(et).map(o=>Math.min(255,Math.round(o*n)))}function $j(e,t){const n=((e+t)/Ot.lunaison%1+1)%1;return{part:.1+.9*(.5-.5*Math.cos(2*Math.PI*n)),decroit:n>.5}}const yo=[{pied:.62,amp:.36,vit:.05,prof:.38,periode:1500,aigu:1.7,flouMul:1.6},{pied:.72,amp:.3,vit:.15,prof:.58,periode:1700,aigu:1.5,flouMul:1},{pied:.84,amp:.24,vit:.3,prof:.8,periode:1900,aigu:1.35,flouMul:.5},{pied:1.02,amp:.15,vit:.55,prof:1,periode:2100,aigu:1.2,flouMul:2.2}];function Ij(e,t,n){const r=[],s=[];for(let u=1;u<=44;u++)r.push((.4+t())*Math.pow(u,-1.15)),s.push(t()*Math.PI*2);const i=[];let a=1/0,c=-1/0;for(let u=0;u<=e.periode;u+=2){let f=0;for(let d=0;d<44;d++)f+=r[d]*Math.sin(2*Math.PI*(d+1)*u/e.periode+s[d]);i.push(f),a=Math.min(a,f),c=Math.max(c,f)}return i.map((u,f)=>({x:f*2,y:n*(e.pied-e.amp*Math.pow((u-a)/(c-a),e.aigu))}))}function Av(e){const{paliDefi:t,paliDedale:n}=St;return e.defi*(t+(n-t)*(e.dedale??0))}const Cv=667,id=375,xE=16,ia=Math.ceil(Math.max(xE,de.trait.long)*de.rouge.couchee*1.3)+4,vE=4,qj=Math.max(xE,de.trait.long*1.5)+4;function _j(e){return 1+de.profondeur*(e-.5)}const Oj=Math.ceil(de.gouttes*2*(1+de.rideaux.part)),ly=10,L1=31,ro=(()=>{const e=Li(L1),t=Li(L1+2);return Array.from({length:Oj},()=>{const n=de.trait.court+e()*(de.trait.long-de.trait.court),o=e(),r=e(),s=Math.pow(t(),1.5);return{l:n,v:o,tour:r,z:s,plan:Math.min(de.plans-1,Math.floor(s*de.plans)),kz:_j(s),dp:t()*2-1,phi:t()*Math.PI*2,om:.7+t()*.6}})})();function Uj(){const e=ro.length,t=Li(L1+1),n=Li(L1+3),o={x:new Float32Array(e),y:new Float32Array(e),bleu:new Float32Array(e),rouge:new Float32Array(e),couche:new Float32Array(e).fill(-.68),vis:new Float32Array(e),coups:[],prochainCoup:ME(n),rideau:0,alea:n};for(let r=0;r<e;r++)o.x[r]=t(),o.y[r]=t();return o}function ME(e){return de.coups.tous*60*(.5+e())}const U={defile:0,image:0,heure:St.heure0,jours:0,etats:{trou:0,defi:0,dedale:0},vols:[],alea:Li(St.graine+1),allure:St.allureCalme,largeur:Cv,hauteur:id,pouvoirs:{bleu:0,rouge:0},pluie:Uj(),couloirs:P_(),origine:{x:0,y:0},coupsVus:0,coupAge:-1,defisVus:0,feteAttente:0,fete:null};function uy(e=Date.now()){const t=e/1e3/St.duree;fy=dy!==void 0?dy:Nj()?C1.minuit:null,U.heure=fy??t%1,U.jours=Math.floor(t)%Ot.lunaison}let fy=null,dy;function Eie(e,t=Date.now()){dy=e,uy(t)}function Nj(){try{return new URLSearchParams(location.search).has("nuit")}catch{return!1}}function wE(e){const{monte:t,tient:n,retombe:o}=Hr;return e<0?0:e<t?Qo(e/t):e<t+n?1:1-Qo((e-t-n)/o)}function Qj(){return{trou:l.phase==="play"&&l.tnPhase!=="none"?1:0,defi:K.active||K.injecting||l.injecting||U5()?1:0,dedale:U5()?1:0}}function jj(){const e=U.alea,t=[1,1,2,3,3,5,7,9,13,20],n=t[Math.floor(e()*t.length)],o=n<4?"ligne":["v","v","nuee","ligne"][Math.floor(e()*4)],r=e(),s=r<.45?0:r<.85?1:2,i=[.7,1,1.4][s],a=.11+e()*.24,c=Array.from({length:n},(u,f)=>{const d=Math.ceil(f/2),h=f%2?1:-1;if(o==="v")return{dx:d*12*i,dy:h*d*7*i,ph:e()*6};if(o==="ligne")return{dx:f*(16+e()*10)*i,dy:(e()-.5)*8,ph:e()*6};const p=Math.sqrt(n)*14*i;return{dx:e()*p*1.6,dy:(e()-.5)*p,ph:e()*6}});U.vols.push({x:U.largeur+30,y:a,plan:s,k:i,oiseaux:c})}function Gj(e,t){const n=U.hauteur,o=yo[e],r=Lv(n)[e].pts,s=PE(t+U.defile*o.vit,Ev(e,n))/(n/id);return r[Math.min(r.length-1,Math.round(s/2))].y}function zj(){const e=U,t=Li(St.graine+2+l.defisGagnes),n=fn.plan,o=[.7,1,1.4][n],r=e.largeur*fn.depuis,s=Math.ceil((fn.oiseaux-1)/2)*12*o,i=Array.from({length:fn.oiseaux},(f,d)=>{const h=Math.ceil(d/2),p=d%2?1:-1,m=h*12*o;return{dx:m,dy:p*h*7*o,ph:t()*6,rang:m/s,y0:Gj(n+1,r-m*fn.serre)+4}}),a=e.largeur+40+s,c=(a-r)/(Cv*(1-fn.depuis)+40+s),u=Math.round(fn.traversee*Math.max(1,Math.min(2,c)));e.fete={age:0,plan:n,k:o,x0:r,xFin:a,yFin:e.hauteur*fn.cime,duree:u,oiseaux:i}}function Vj(e,t,n){const o=n-t.rang*fn.etale;if(o<0||o>e.duree)return null;const r=o/e.duree,s=e.x0+(e.xFin-e.x0)*(.5*r+.5*r*r),i=t.y0+(e.yFin-t.y0)*(1-(1-r)*(1-r)),a=Qo(r*3),c=fn.serre+(1-fn.serre)*a,u=40;return{x:s-t.dx*c,y:i+t.dy*a+Math.sin(o/40+t.ph)*2*a,aile:t.ph+o/6+(fn.battement-1)*u*(1-Math.exp(-o/u))/6,encre:Qo(o/14)*Qo((e.duree-o)/10)}}function Jj(){const e=U;l.defisGagnes!==e.defisVus&&(l.defisGagnes>e.defisVus&&!ee()&&(e.feteAttente=fn.retard),e.defisVus=l.defisGagnes),e.feteAttente>0&&--e.feteAttente===0&&!zx()?zj():e.fete&&++e.fete.age>fn.etale+e.fete.duree&&(e.fete=null)}function Wj(){return l.phase==="play"?l.currentSpeed*l.slowMul*l.tnScroll:l.phase==="paused"?0:St.allureCalme}function Hj(){const e=l.phase==="play"||l.phase==="paused";return{bleu:e&&l.slowActive?1:0,rouge:e&&l.bouOn?1:0}}function AE(e,t){return{lx:e+2*ia,ly:t+vE+qj}}function CE(){const e=Math.min(2,U.largeur*U.hauteur/(Cv*id));return Math.min(ro.length,Math.round(de.gouttes*e*(1+GR())))}function Yj(e){const t=e/de.lenteur,n=.55*Math.sin(t*.0041)+.3*Math.sin(t*.0113+2)+.15*Math.sin(t*.027+.7);return de.penche+de.sautes*n}function hy(e,t){return Qo((e-t*de.tour)/(1-de.tour))}function Xj(){const e=U.pluie,t=de.coups.largeur*(.7+.6*e.alea());e.coups.push({x:U.largeur+ia+t*.5,w:t,a:de.coups.force*(.6+.4*e.alea()),v:de.coups.vitesse*(.8+.4*e.alea())})}function kE(e){let t=0;for(const n of U.pluie.coups){const o=e-n.x,r=o<0?o/(.35*n.w):o/n.w;t+=n.a*Math.exp(-r*r)}return Math.min(1.2,t)}function LE(e){const t=de.rideaux.largeur,n=(e+U.pluie.rideau)/t*Math.PI*2;return .6*Math.sin(n)+.4*Math.sin(n*2.13+1.7+U.image*7e-4)}function Kj(e,t){let o=0;for(let r=0;r<48;r++)o+=LE(e+(r+.5)/48*t);return o/48}function v2(e){const t=(e+.5)/de.plans,n=de.profondeur;return{encre:Math.min(.95,de.encre*(1+n*(t-.55))),epaisseur:.7*(1+n*(.8*t-.4))}}function EE(){return Math.min(ro.length,Math.ceil(CE()*(1+de.rideaux.part))+ly)}function Zj(e){const t=U,n=t.pluie,o=1/(de.fondu*60),r=Hj();for(const b of["bleu","rouge"])t.pouvoirs[b]+=Math.max(-o,Math.min(o,r[b]-t.pouvoirs[b]));const s=Yj(t.image),i=.55+.45*B8(),a=(yx()-Z.penteMin)/(Z.penteMax-Z.penteMin),c=de.rouge.couchee*(1.3-.6*a),{lx:u,ly:f}=AE(t.largeur,t.hauteur),d=ee();!d&&--n.prochainCoup<=0&&(Xj(),n.prochainCoup=ME(n.alea));for(const b of n.coups)b.x-=b.v;n.coups.length&&(n.coups=n.coups.filter(b=>b.x+2.5*b.w>-ia)),d&&(n.coups=[]),n.rideau+=s*1.7+de.emport*e;const h=CE(),p=Kj(-ia,u),m=d?0:de.flotte.ampleur*.55,g=Math.PI*2/(de.flotte.rythme*60),y=EE();for(let b=0;b<y;b++){const M=ro[b],v=hy(t.pouvoirs.bleu,M.tour),A=hy(t.pouvoirs.rouge,M.tour)*(1-v),w=1-v-A,L=n.x[b]*u-ia,E=n.coups.length?kE(L):0,k=1.7*(1+2*de.ecartVitesse*(M.v-.5))*M.kz*(1+.45*E),P=s+de.ecartPente*.3*M.dp+.9*E,S=m*(1.25-.6*M.z)*Math.sin(t.image*g*M.om+M.phi),T=1.2+M.v,F=w*k+A*i*T,B=w*(S-P*k)-A*i*c*T,$=w*(1+de.profondeur*(1.2*M.z-.6))+A,I=B+(v*de.bleu.remonte-$*de.emport)*e,R=n.x[b]+I/u,N=n.y[b]+F/f;n.x[b]=R-Math.floor(R),n.y[b]=N-Math.floor(N),n.bleu[b]=v,n.rouge[b]=A,n.couche[b]=F>.01?B/F:0;const O=de.rideaux.part*(LE(n.x[b]*u-ia)-p);n.vis[b]=Math.max(0,Math.min(1,(h*(1+O)+ly/2-b)/ly))}}function eG(){const e=U;e.image++;const t=1/(St.passage*60),n=Qj();for(const s of["trou","defi","dedale"])e.etats[s]+=Math.max(-t,Math.min(t,(n[s]??0)-e.etats[s]));l.coups!==e.coupsVus?(l.coups>e.coupsVus&&(e.coupAge=0),e.coupsVus=l.coups):e.coupAge>=0&&(e.coupAge++,e.coupAge>=Hr.monte+Hr.tient+Hr.retombe&&(e.coupAge=-1)),e.allure+=(Wj()-e.allure)*St.lissage;const o=e.allure*(1-St.freinDefi*e.etats.defi);e.defile+=o,e.heure=fy??e.heure+1/(St.duree*60),e.heure>=1&&(e.heure-=1,e.jours=(e.jours+1)%Ot.lunaison);const r=zx();jR(sd(e.heure),e.largeur,e.defile,r),!ee()&&e.alea()<St.vols/3600&&!r&&jj();for(const s of e.vols)s.x-=.35+o*yo[s.plan].vit*2;e.vols=e.vols.filter(s=>s.x>-400),Jj(),Zj(o),B_(e.couloirs)}let Tr=null;function kv(e,t){const n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(e)),n.height=Math.max(1,Math.ceil(t));const o=n.getContext("2d");return o?[n,o]:null}function G4(e,t,n,o,r){e.beginPath(),e.moveTo(t[0].x+n,r+40);for(const s of t)e.lineTo(s.x+n,s.y+o);e.lineTo(t[t.length-1].x+n,r+40),e.closePath()}let Ud=null;function Lv(e){if(Ud&&Ud.H===e)return Ud.plans;const t=Li(St.graine),n=yo.map((o,r)=>{const s=Ij(o,t,e);if(r===2)for(let a=0;a<3;a++)t();const i=Array.from({length:10},()=>({y:e*(o.pied-o.amp*.5)+t()*e*o.amp*.6,x:t()*o.periode,l:80+t()*260,a:.18+t()*.2,h:1+t()*2.5}));return{pts:s,traits:i}});return Ud={H:e,plans:n},n}const tG=14,nG=e=>(30+150*(1-St.brume))*(e/375),oG=()=>.06+.3*(1-St.brume);function rG(e){return 1+St.flou*e.flouMul*.5}function sG(e,t,n){const o=rG(e),r=kv(e.periode/o,n/o);if(!r)return null;const[s,i]=r;i.scale(1/o,1/o);const{pts:a}=t;i.fillStyle="#000",i.strokeStyle="#000";for(const h of[-e.periode,0,e.periode])G4(i,a,h,0,n),i.fill();const c=tG,u=nG(n),f=oG(),d=1-Math.pow(f,1/c);i.globalCompositeOperation="destination-out",i.fillStyle=`rgba(0,0,0,${d})`;for(let h=1;h<=c;h++)for(const p of[-e.periode,0,e.periode])G4(i,a,p,h*u/c,n),i.fill();for(const{y:h,x:p,l:m,a:g,h:y}of t.traits){const b=i.createLinearGradient(p,0,p+m,0);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(.5,`rgba(0,0,0,${g})`),b.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=b,i.fillRect(p,h,m,y)}return i.globalCompositeOperation="source-over",s}function iG(e,t){if(Tr&&Tr.W===e&&Tr.H===t)return Tr;const n=kv(e,t);if(!n)return null;let o=Tr&&Tr.H===t?Tr.masques:null;if(!o){const r=Lv(t);o=[];for(let s=0;s<yo.length;s++){const i=sG(yo[s],r[s],t);if(!i)return null;o.push(i)}}return Tr={W:e,H:t,masques:o,brouillon:n[0],bx:n[1]},Tr}let Nd=null;function SE(e){if(Nd&&Nd.H===e)return Nd.m;const t=e/id,n=Lv(e),o={vit:yo.map(r=>r.vit),periode:yo.map(r=>r.periode),cretes:n.map(r=>r.pts.map(s=>s.y/t))};return Nd={H:e,m:o},o}function Ev(e,t){return yo[e].periode*(t/id)}const PE=(e,t)=>(e%t+t)%t;function ol(e,t,n,o,r,s=0,i=1,a=null,c=null){const{W:u,H:f,bx:d}=t,h=Ev(n,f),p=t.masques[n];d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,u,f),s&&d.setTransform(1,0,0,-1,0,s);for(let m=-PE(o,h);m<u;m+=h)d.drawImage(p,m,0,h,f);if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-in",d.fillStyle=kt(r),d.fillRect(0,0,u,f),c&&(d.globalCompositeOperation="destination-in",d.drawImage(c,0,0,c.width,c.height,0,0,u,f)),a&&a(d),d.globalCompositeOperation="source-over",i<1){const m=e.globalAlpha;e.globalAlpha=m*i,e.drawImage(t.brouillon,0,0,u,f),e.globalAlpha=m}else e.drawImage(t.brouillon,0,0,u,f)}let M2=null;const w2=new WeakMap;function TE(e){if(!w2.has(e)){if(!M2){const t=kv(160,160);if(!t)return null;const n=Li(99);for(let o=0;o<2600;o++)t[1].fillStyle=`rgba(22,22,15,${.015+n()*.035})`,t[1].fillRect(n()*160,n()*160,1,1);M2=t[0]}w2.set(e,e.createPattern(M2,"repeat"))}return w2.get(e)??null}const aG=vt(vi),cG=vt(Xl);function DE(e,t,n,o){const r=U.pluie,s=EE(),{lx:i,ly:a}=AE(t,n),c=w=>r.x[w]*i-ia,u=w=>r.y[w]*a-vE,f=(w,L,E=1)=>{const k=c(w),P=u(w);e.moveTo(k,P),e.lineTo(k-r.couche[w]*L*E,P-L)},d=L_(),{x:h,y:p}=U.origine,m=w=>!!d?.dedans(c(w)-h,u(w)-p,ro[w].l*ro[w].kz),g=w=>r.bleu[w]===0&&r.rouge[w]===0,y=$k();if(y>=1)return;const b=y>0?w=>r.vis[w]*(1-hy(y,ro[w].tour)):w=>r.vis[w];e.lineCap="round";for(let w=0;w<de.plans;w++){const{encre:L,epaisseur:E}=v2(w);e.lineWidth=E,e.strokeStyle=kt(o,L),e.beginPath();for(let k=0;k<s;k++){const P=ro[k];P.plan===w&&b(k)===1&&g(k)&&!m(k)&&f(k,P.l*P.kz)}if(e.stroke(),d&&d.k<1){e.strokeStyle=kt(o,L*(1-d.k)),e.beginPath();for(let k=0;k<s;k++){const P=ro[k];P.plan===w&&b(k)===1&&g(k)&&m(k)&&f(k,P.l*P.kz,1-d.k)}e.stroke()}}for(let w=0;w<s;w++){const L=b(w);if(L<=0||L>=1||!g(w))continue;const E=ro[w],{encre:k,epaisseur:P}=v2(E.plan),S=m(w)?1-(d?.k??0):1;S<=0||(e.lineWidth=P,e.strokeStyle=kt(o,k*L*S),e.beginPath(),f(w,E.l*E.kz,S),e.stroke())}if(U.pouvoirs.bleu<=0&&U.pouvoirs.rouge<=0)return;const M=he(o,aG,de.pigment),v=he(o,cG,de.pigment),A=de.bleu.point;e.strokeStyle=kt(v,de.rouge.encre),e.lineWidth=.9,e.beginPath();for(let w=0;w<s;w++)r.rouge[w]===1&&b(w)===1&&f(w,ro[w].l);e.stroke(),e.fillStyle=kt(M,de.bleu.encre),e.beginPath();for(let w=0;w<s;w++){if(r.bleu[w]!==1||b(w)!==1)continue;const L=c(w),E=u(w);e.moveTo(L+A,E),e.arc(L,E,A,0,7)}e.fill();for(let w=0;w<s;w++){const L=r.bleu[w],E=r.rouge[w],k=b(w);if(k<=0||L===0&&E===0||(L===1||E===1)&&k===1)continue;const P=ro[w],S=v2(P.plan),T=1-L-E,F=he(he(o,M,L),v,L<1?E/(1-L):0),B=k*(T*S.encre+L*de.bleu.encre+E*de.rouge.encre),$=P.l*(T*P.kz+E);$>.3&&(e.strokeStyle=kt(F,B),e.lineWidth=T*S.epaisseur+L*.7+E*.9,e.beginPath(),f(w,$),e.stroke()),L>0&&(e.fillStyle=kt(F,B),e.beginPath(),e.arc(c(w),u(w),Math.max(.35,A*L),0,7),e.fill())}}function lG(e,t,n,o){const r=t.k;e.strokeStyle=kt(o),e.lineWidth=1.2*r,e.lineCap="round";const s=U.image;e.beginPath();for(const i of t.oiseaux){const a=t.x+i.dx,c=t.y*n+i.dy+Math.sin(s/40+i.ph)*2,u=(3+2*Math.sin(s/6+i.ph))*r;e.moveTo(a-4*r,c-u),e.quadraticCurveTo(a-1.5*r,c-.5,a,c),e.quadraticCurveTo(a+1.5*r,c-.5,a+4*r,c-u)}e.stroke()}function uG(e,t,n){const o=t.k;e.lineWidth=1.2*o,e.lineCap="round";for(const r of t.oiseaux){const s=Vj(t,r,t.age);if(!s)continue;const i=(3+2*Math.sin(s.aile))*o;e.strokeStyle=kt(n,s.encre),e.beginPath(),e.moveTo(s.x-4*o,s.y-i),e.quadraticCurveTo(s.x-1.5*o,s.y-.5,s.x,s.y),e.quadraticCurveTo(s.x+1.5*o,s.y-.5,s.x+4*o,s.y-i),e.stroke()}}function BE(e,t,n){const o=Math.sin(Math.PI*Math.min(1,n/nl));return{sx:e*.72,sy:t*(.42-.22*o+.3*sd(n)),mx:e*.2,my:t*.2}}function fG(e,t,n,o,r){const s=Math.cos(2.6)*o,i=Math.sin(2.6)*o,a=r.decroit?-1:1,c=(h,p)=>[t+s*a*h-i*p,n+i*a*h+s*p],u=Math.abs(1-2*r.part),f=r.part<.5?1:-1;e.beginPath();const d=24;for(let h=0;h<=d;h++){const p=-Math.PI/2+Math.PI*h/d,[m,g]=c(Math.cos(p),Math.sin(p));h===0?e.moveTo(m,g):e.lineTo(m,g)}for(let h=1;h<d;h++){const p=Math.PI/2-Math.PI*h/d,[m,g]=c(Math.cos(p)*u*f,Math.sin(p));e.lineTo(m,g)}e.closePath()}function dG(){return!!l.dlLab||zx()||l.gcOuverture>=0}function hG(){const e=ee()?0:wE(U.coupAge),t=El(U.heure,U.etats,e,Of());return[...t.bas,...t.encre,255*Av(U.etats),...gO(l,gj())]}function pG(e){return e<.7?Qo(e/.7):Qo((1-e)/.3)}function RE(e,t){const n=t/375,o=t*(e.pied-e.amp*.15);return{y:o-40*n,bas:o+60*n,h:100*n}}function rl(e,t,n,o,r,s=1){const{y:i,bas:a,h:c}=RE(t,o),u=e.createLinearGradient(0,i,0,a);for(let f=0;f<=10;f++){const d=f/10;u.addColorStop(d,kt(r,.55*St.brume*pG(d)*s))}e.fillStyle=u,e.fillRect(0,i,n,c)}function mG(e,t,n,o){const{W:r,H:s,bx:i}=t;i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1,i.clearRect(0,0,r,s),DE(i,r,s,n),i.globalCompositeOperation="destination-in",i.drawImage(o,0,0,o.width,o.height,0,0,r,s),i.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,0,r,s)}function gG(e,t,n,o,r,s){const{W:i,H:a,bx:c}=t,{y:u,h:f}=RE(n,a),d=Math.max(0,Math.floor(u)),h=Math.min(a,Math.ceil(u+f));if(h<=d)return;c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.clearRect(0,d,i,h-d),rl(c,n,i,a,o,r);const p=s.height/a;c.globalCompositeOperation="destination-in",c.drawImage(s,0,d*p,s.width,(h-d)*p,0,d,i,h-d),c.globalCompositeOperation="source-over",e.drawImage(t.brouillon,0,d,i,h-d,0,d,i,h-d)}function yG(e,t,n,o,r,s,i,a){const{W:c,H:u}=t,f=yo[n],d=U.defile*f.vit,h=he(r,s,Math.min(1,i*f.prof));if(a){const A=Y$(n,o);if(A<=0)return;ol(e,t,n,d,h,0,A),rl(e,f,c,u,r,A);return}const p=SE(u),m=u/Qg,g=H$(n,o,c,u,sO(p,n)*m);if(!g)return;if(g.sec){ol(e,t,n,d,h),rl(e,f,c,u,r);return}const y=xe.monts,b=he(r,s,Math.min(1,i*f.prof*(1+y.mouille*g.mouille))),M=he(r,s,Math.min(1,i*f.prof*(1+y.perle))),v={i:n,dec:d,per:Ev(n,u),crete:A=>rO(p,n,A/m)*m,perle:M,grain:null};ol(e,t,n,d,b,0,1,A=>EO(A,c,u,{...v,grain:TE(A)},g)),rl(e,f,c,u,r,g.brume)}function FE(e,t,n,o,r,s,i,a){const c=U,{lueurs:u,attenue:f}=s,{ef:d,et:h}=i,p=o/375,{nuit:m,haut:g,bas:y,encre:b,soleil:M,contraste:v}=r,A=e.createLinearGradient(0,0,0,o);A.addColorStop(0,kt(g)),A.addColorStop(1,kt(y)),e.fillStyle=A,e.fillRect(0,0,n,o);const w=sd(c.heure),{sx:L,sy:E,mx:k,my:P}=BE(n,o,c.heure);if(w<.99&&(e.fillStyle=kt(he(y,M,(1-d*.7)*(1-h*.6)),.7*(1-w)),e.beginPath(),e.arc(L,E,46*p,0,Math.PI*2),e.fill()),m>.01&&Ot.lueur>0){const T=Ot.lueurPortee*p,F=e.createRadialGradient(k,P,6*p,k,P,T);for(let B=0;B<=8;B++)F.addColorStop(B/8,kt(tf,.55*Ot.lueur*m*Math.pow(1-B/8,2)));e.fillStyle=F,e.fillRect(k-T,P-T,T*2,T*2)}const S=he(y,b,Math.min(1,v*1.7)*(1-d*.7));return e.fillStyle=kt(he(S,tf,m)),fG(e,k,P,16*p,$j(c.jours,c.heure)),e.fill(),pg(e,n,o,u,p,1),ol(e,t,1,c.defile*.04,he(y,b,Math.min(1,v*.35)),o*.7),nF(e,n,o,u,mE(g),a,c.defile,c.image),U8(e,u,p,0,y,c.defile,f),A}const A2=8;function bG(e,t,n,o,r,s,i){const a=U,{nuit:c,haut:u,bas:f,encre:d,soleil:h,contraste:p}=o,m=n/375,g=sd(a.heure),{sx:y,sy:b,mx:M,my:v}=BE(t,n,a.heure),A=g<.99?46*m:0,w=c>.01?16*m:0,L=he(f,h,(1-r*.7)*(1-s*.6)),E=.7*(1-g),k=he(he(f,d,Math.min(1,p*1.7)*(1-r*.7)),tf,c),P=Ot.lueurPortee*m;return{peindre:S=>FE(S,e,t,n,o,{lueurs:[],attenue:0},{ef:r,et:s},i),teinte:(S,T)=>{const F=(Math.min(A2-1,Math.floor(Math.max(0,T/n)*A2))+.5)/A2;let B=he(u,f,F);A>0&&Math.hypot(S-y,T-b)<A&&(B=he(B,L,E));const $=Math.hypot(S-M,T-v);return c>.01&&Ot.lueur>0&&$<P&&(B=he(B,tf,.55*Ot.lueur*c*Math.pow(1-$/P,2))),$<16*m&&(B=k),B},astres:{sx:y,sy:b,rs:A,mx:M,my:v,rl:w}}}function xG(e,t,n){if(t<1||n<1)return;const o=iG(t,n);if(!o)return;const r=U,s=ee(),{trou:i}=r.etats,a=Av(r.etats),c=a/St.paliDedale,u=s?0:wE(r.coupAge),f=Of(),d=El(r.heure,r.etats,u,f),{nuit:h,haut:p,bas:m,encre:g,contraste:y}=d,b=VO(n,r.defile,()=>SE(n),s),M=sj()?uj(t,n,()=>bG(o,t,n,u?El(r.heure,r.etats,0,f):d,c,i,f),s):null,v=vO(e,t,n,r.origine,bj(M?.pouls??0,s));if(v?.couvre){e.save(),wO(e,v,t,n),e.restore();return}e.save();const A=n/375,w=h*(1-Pt.defi*r.etats.defi),L=VR(w,A),E=M?.peint?pj(e,t,n,v?.sphere??null)??e.createLinearGradient(0,0,0,n):FE(e,o,t,n,d,{lueurs:L,attenue:w},{ef:c,et:i},f),k=l.gcPhase==="retour"?bs():null;for(let T=0;T<yo.length;T++){const F=yo[T];if(k!==null)yG(e,o,T,k,m,g,y,s);else if(!b)ol(e,o,T,r.defile*F.vit,he(m,g,Math.min(1,y*F.prof))),rl(e,F,t,n,m);else if(!b.parti[T]){const $=he(m,g,Math.min(1,y*F.prof)),{dec:I,opacite:R}=b,N=q4();ol(e,o,T,I[T],$,0,R[T],null,N),N?gG(e,o,F,m,R[T],N):rl(e,F,t,n,m,R[T])}const B=he(m,g,Math.min(1,y*(F.prof+.25)));for(const $ of r.vols)$.plan===T&&lG(e,$,n,B);r.fete&&r.fete.plan===T&&uG(e,r.fete,he(m,g,Math.min(1,y*(F.prof+.25)*fn.encre))),T===0?(pg(e,t,n,L,A,.35),U8(e,L,A,1,m,r.defile,w)):T===1&&pg(e,t,n,L,A,.12)}const P=y/(1-a)*mn.encre;if(O_(e,{ox:r.origine.x,oy:r.origine.y,ciel:E,teintes:yo.map(T=>kt(he(m,g,Math.min(1,P*T.prof)))),image:r.image}),!s){const T=he(he(m,g,Math.min(1,y*1.8)),o1,.5*JR(L)),F=b?q4():null;F?$k()<1&&mG(e,o,T,F):DE(e,t,n,T);const B=he(m,g,Math.min(1,y/(1-a)*1.8));U_(e,r.couloirs,r.origine.x,r.origine.y,$=>kt(B,$))}const S=TE(e);if(S&&(e.fillStyle=S,e.fillRect(0,0,t,n)),v){vj(e,s),xj(e,v.sphere,s);const T=Hx(l,s);UO(e,t,n,v.sphere,T),CO(e,v,t,n,kt(g)),NO(e,t,n,v.sphere,T)}if(XQ(e,t,n,s),i>.01){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(1,`rgba(0,0,0,${(.22*i).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}if(u*Hr.bords>.005){const T=e.createRadialGradient(t/2,n/2,n*.35,t/2,n/2,Math.hypot(t,n)*.54);T.addColorStop(0,"rgba(150,30,20,0)"),T.addColorStop(1,`rgba(150,30,20,${(.18*u*Hr.bords).toFixed(3)})`),e.fillStyle=T,e.fillRect(0,0,t,n)}k!==null&&v&&SO(e,t,n,k,p,m,tf,s,T=>AO(T,v,t,n)),e.restore()}const tf=vt(et),Te={trait:2.9,recul:1.6,eventail:5,courbe:1.2,vie:22,derive:2.5,pointe:{min:.12,vieMin:5,vie:20,largeMin:.3,large:.5,bouffees:.5,trait:2},flotte:{ampleur:.35,onde:90,rythme:2.6,depart:.5},perles:{ampleur:.53,nette:4,ecart:24,irreg:1.5,depart:.65},coup:{etire:1.6,agite:3},bascule:{debut:.3,fondu:.1,dechire:.3,lambeau:30,amincit:1},bouffees:{chance:1,densite:.61,r1:3.5,col:.6,vie:4,ecartY:.2,ecartX:.25,flou:.75}};function ou(){return uR(l.smokeTimer,l.agite,l.penche)}function vG(e){const t=Math.abs(e),{min:n}=Te.pointe;return t<=n?null:{de:e<0?"bas":"haut",force:Math.min(1,(t-n)/(1-n))}}function MG(e){const[t,n]=yR(e);return[t+Te.recul,n*(1-Te.recul/4)]}function wG(e){const t=ou(),[n,o]=e==="queue"?MG(t.queue):bR[e],r=n*t.sx,s=o*t.sy,i=t.rot,a=Math.cos(i),c=Math.sin(i);return[l.birdX+r*a-s*c,l.birdY+r*c+s*a]}function z4(e,t,n,o,r){const[s,i]=wG(e),a={x:s,y:i,life:n,maxLife:n,glycine:r,fil:t,large:o,ne:l.smokeTimer};e!=="queue"&&(a.dePointe=!0),l.smoke.push(a)}function AG(e,t,n){const o=l.sillage;if(!e){o.queue=-1,o.pointe=null;return}o.queue<0&&(o.queue=++o.fils),z4("queue",o.queue,Te.vie,Te.eventail,n);const r=vG(t);if(!r){o.pointe=null;return}r.de!==o.pointe&&(o.pointe=r.de,o.filPointe=++o.fils);const s=Te.pointe,i=Math.round(s.vieMin+(s.vie-s.vieMin)*r.force),a=s.trait+(Te.eventail-s.trait)*s.large*(s.largeMin+(1-s.largeMin)*r.force);z4(r.de,o.filPointe,i,a,n)}function Sl(e){return Math.max(0,Math.min(1,1-e.life/e.maxLife))}function Sv(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function $E(e){const t=Te.bascule,n=e.ne??0,o=2*Math.PI/t.lambeau,r=.6*Math.sin(n*o+.4)+.4*Math.sin(n*o*2.71+2.1);return t.debut+t.dechire*(r+1)/2}function IE(e){return 1-Sv((Sl(e)-$E(e))/Te.bascule.fondu)}function qE(e){return(e.avance??0)+(e.maxLife-e.life)/Math.max(1,e.fondu??1)}function CG(e){return Sv(qE(e))}function kG(){const e=Te.bouffees,t=[];for(const n of l.smoke){if(n.fil===void 0||n.defait)continue;const o=$E(n);if(Sl(n)<o)continue;n.defait=!0;const r=n.large??Te.eventail,s=e.chance*(r/Te.eventail)*(n.dePointe?Te.pointe.bouffees:1);if(Math.random()>=s)continue;const i=Pv(n)/2,a=n.life+e.vie;t.push({x:n.x,y:n.y,vx:0,vy:0,elanX:(Math.random()-.5)*2*e.ecartX,elanY:(Math.random()-.5)*2*e.ecartY,derive:Te.derive,life:a,maxLife:a,r0:i,gonfle:Math.max(0,e.r1*(r/Te.eventail)*Math.max(e.col,_E(n))-i),a:Ip*(n.life/n.maxLife)*e.densite,fondu:Te.bascule.fondu*n.maxLife,avance:(Sl(n)-o)/Te.bascule.fondu,debut:o,mere:n.maxLife,glycine:n.glycine??0,bulle:!0})}l.smoke.push(...t)}function LG(e){return Math.min(1,(e.debut??Te.bascule.debut)+(e.avance??0)*Te.bascule.fondu+(e.maxLife-e.life)/Math.max(1,e.mere??e.maxLife))}function EG(e){return U.pluie.coups.length?kE(e+(U.largeur-l.width)/2):0}function SG(){if(ee())return;const e=Te.flotte,t=l.smokeTimer*Math.PI*2/(e.rythme*60);for(const n of l.smoke){if(n.fil===void 0&&!n.bulle)continue;const o=Math.pow(n.bulle?LG(n):Sl(n),e.depart),r=EG(n.x),s=n.x/e.onde*Math.PI*2,i=.65*Math.sin(s+t)+.35*Math.sin(s*2.3-t*1.7+1.1);if(n.y+=e.ampleur*(1+Te.coup.agite*r)*i*o,n.x-=Te.coup.etire*r*o,n.bulle){const a=Sv(qE(n));n.x+=(n.elanX??0)*a,n.y+=(n.elanY??0)*a}}}function Pv(e){const t=e.large??Te.eventail,n=e.dePointe?Te.pointe.trait:Te.trait;return(n+(t-n)*Math.pow(Sl(e),Te.courbe))*_E(e)*(1-Te.bascule.amincit*(1-IE(e)))}function PG(e,t){const n=Te.bouffees.flou,o=e*(1+.4*n);return{rayon:t*(1+.6*n),arrets:[[0,o],[1-n,o*(1-.5*n)],[1,0]]}}function _E(e){const t=Te.perles,n=e.ne??0,o=n*2*Math.PI/t.ecart+t.irreg*1.8*Math.sin(n*.137+.6),r=Math.pow((1+Math.sin(o))/2,t.nette);return 1+t.ampleur*Math.pow(Sl(e),t.depart)*(2*r-1)}function TG(e){const t=new Map;for(const o of e){if(o.fil===void 0)continue;const r=t.get(o.fil);r?r.push(o):t.set(o.fil,[o])}const n=[];for(const o of t.values()){if(o.length<2)continue;const r=o.slice().reverse(),s=[],i=[];for(let m=0;m<r.length;m++){const g=r[Math.max(0,m-1)],y=r[Math.min(r.length-1,m+1)];let b=y.x-g.x,M=y.y-g.y;const v=Math.hypot(b,M);v<1e-6?(b=-1,M=0):(b/=v,M/=v);const A=r[m],w=Pv(A)/2;s.push([A.x-M*w,A.y+b*w]),i.push([A.x+M*w,A.y-b*w])}const a=r[0],c=r[r.length-1],u=c.x-a.x,f=c.y-a.y,d=u*u+f*f,h=[];let p=0;for(const m of r){const g=d>1e-6?((m.x-a.x)*u+(m.y-a.y)*f)/d:0;p=Math.max(p,Math.min(1,g)),h.push({t:p,s:m})}n.push({bord:[...s,...i.reverse()],de:[a.x,a.y],a:[c.x,c.y],arrets:h})}return n}let Tt=Lt;function OE(e,t){const n=Tt;Tt=e;const o=t();return Tt=n,o}function or(e,t){const n=e.tnS??1;if(n>=1&&!e.tnR)return t();const o=-(e.tnR??0),r=hx(e),s=px(e),i=l.birdX-r,a=l.birdY-s,c=Math.cos(o),u=Math.sin(o),f=l.birdX,d=l.birdY,h=Tt;l.birdX=r+(i*c-a*u)/n,l.birdY=s+(i*u+a*c)/n,Tt=h/n;const p=t();return l.birdX=f,l.birdY=d,Tt=h,p}function UE(e){if(e.t==="bar"){const s=e.w??0,i=e.h??0;return Zh(l.birdX,l.birdY,Tt,e.x-s/2,(e.y??0)-i/2,s,i)}if(e.t==="square"){const s=e.s??0;return Zh(l.birdX,l.birdY,Tt,e.x-s/2,(e.y??0)-s/2,s,s)}const t=e.s??0,n=e.t==="diamond"?t*.6:t*.5,o=l.birdX-e.x,r=l.birdY-(e.y??0);return o*o+r*r<(Tt+n)*(Tt+n)}function NE(){const{birdX:e,birdY:t}=l,n=Tt*.7;return[[e,t],[e-Tt,t],[e+Tt,t],[e,t-Tt],[e,t+Tt],[e-n,t-n],[e+n,t-n],[e-n,t+n],[e+n,t+n]]}function Tv(e){const t=e.cy??0,n=e.half??0,o=e.gap??0,r=e.w??me,s=t-n,i=t-o/2,a=t+o/2,c=t+n;for(const[u,f]of NE())if(ug(u,f,e.x,s,e.x+r,s,e.x+r/2,i)||ug(u,f,e.x,c,e.x+r,c,e.x+r/2,a))return!0;return!1}function DG(e){const t=w8(e);for(const[n,o]of NE())if(ug(n,o,t[0],t[1],t[2],t[3],t[4],t[5]))return!0;return!1}function Dv(e){return qf(e,l.height).some(([t,n,o,r])=>Zh(l.birdX,l.birdY,Tt,t,n,o-t,r-n))}function V4(e,t){const n=l.birdX-e.x,o=l.birdY-(e.y??0);return n*n+o*o<(Tt+t)*(Tt+t)}function BG(e,t){return Zh(l.birdX,l.birdY,Tt,e.x-t,(e.y??0)-t,t*2,t*2)}function QE(e,t){const o=l.height;let r=46,s=o-46;for(const u of l.obs){if(u.dead||u.t!=="couloir"&&u.t!=="gate")continue;const f=u.w??me;if(e+t<u.x||e-t>u.x+f)continue;const d=u.cy??0,h=u.gap??0;u.pan!=="bas"&&(r=Math.max(r,d-h/2+t)),u.pan!=="haut"&&(s=Math.min(s,d+h/2-t))}const i=u=>{let f=0;for(const d of l.obs){if(d.dead||d.t==="couloir"||d.t==="gate")continue;const h=d.y??d.cy;if(h===void 0)continue;const p=d.s??12;if(e+t<d.x-p||e-t>d.x+p)continue;const m=e-d.x,g=u-h,y=t+p-Math.sqrt(m*m+g*g);y>f&&(f=y)}return f};if(r>s)return(r+s)/2;let a=r+Fe()*(s-r),c=i(a);for(let u=0;u<12&&c>0;u++){const f=r+Fe()*(s-r),d=i(f);d<c&&(c=d,a=f)}return a}function RG(){Bi("ramassable");const e=l.width+22;l.relic={x:e,y:QE(e,13),s:13,bob:0,rot:0}}function FG(){Bi("ramassable");const e=l.width+22;l.braise={x:e,y:QE(e,11),s:11,bob:0,rot:0}}const py={taille:15,pousse:2.4};function $G(e){return e.bouLife!==void 0||!e.tnDeb&&!e.tnTouche&&!e.tnAff?!1:(e.s??0)*(e.tnS??1)<py.taille}function IG(e){if(!or(e,()=>UE(e)))return;const t=e.x-l.birdX,n=(e.y??0)-l.birdY,o=Math.hypot(t,n)||.001,r=o>.001?t/o:1,s=o>.001?n/o:0,i=(e.s??0)*(e.tnS??1)*(e.t==="square"?.71:.5),a=Lt+i+1-o;a>0&&(e.x+=r*a,e.y=(e.y??0)+s*a),e.bouncy||is(e),e.vx0=r*py.pousse,e.vy0=s*py.pousse,e.om=(e.om??0)+(Math.random()-.5)*.08}function qG(){if(l.svPhase==="none"){fx(l)||(l.svTimer--,l.svTimer<=0&&_G());return}l.svT++,l.svPhase==="salve"&&l.svT>=dn.duree?(l.svPhase="repit",l.svT=0):l.svPhase==="repit"&&l.svT>=dn.repit&&(l.svPhase="none",l.svT=0,$f(l,"sv"))}function _G(){l.svPhase="salve",l.svT=0,l.spawnTimer=0,Wa(),jp()}function OG(){return l.svPhase==="repit"}function UG(e){return Math.max(dn.intervalleMin,Math.round(e/dn.cadence))}function NG(){return Math.max(dn.mecheMin,eC(Wn(dn.pres,dn.loin)))}function QG(e){const t=e<dn.carrees,n=t?e/dn.carrees:(e-dn.carrees)/(1-dn.carrees),o=n<dn.gigognes?"gigogne":n<dn.gigognes+dn.muettes?"muette":"simple";return{carree:t,variante:o}}function jG(e,t,n,o,r=dn.ecartHaut){if(t===null||Math.abs(e-t)>=r)return e;const s=e>=t?1:-1,i=t+s*r;if(i>=n&&i<=o)return i;const a=t-s*r;return a>=n&&a<=o?a:Math.abs(n-t)>Math.abs(o-t)?n:o}function GG(){let e=-1/0,t=null;for(const n of l.obs)n.t!=="bomb"&&n.t!=="bombsq"||n.bouncy||n.x<=e||(e=n.x,t=n.y??null);return t}const J4={meche:NG,hauteur:(e,t)=>jG(e,GG(),t,l.height-t)};function zG(){Bi("decor");const{carree:e,variante:t}=QG(Fe());e?ah(t,J4):ih(t,J4)}function VG(){l.bouOn=!1,l.bouT=0,l.bouPh=0,BR()}function JG(){!l.live||l.injecting||(l.bouOn=!0,l.bouT=Z.dur,l.bouPh=0,l.bouOnde=0,l.bouPop=-1,l.bouChocs=[],l.bouTroph=[])}function jE(){Fx()&&JG()}function my(e){return e.s!==void 0?e.s*.5:e.w!==void 0?Math.max(e.w,e.h??0)*.5:8}function WG(e){return OE(Z.r,()=>or(e,()=>e.t==="gate"?Tv(e):Dv(e)))}function GE(e){const t=e.w??me,n=z(l.birdX,e.x,e.x+t),o=e.t==="couloir"?qf(e,l.height).map(([,i,,a])=>[i,a]):[[(e.cy??0)-(e.half??0),(e.cy??0)-(e.gap??0)/2],[(e.cy??0)+(e.gap??0)/2,(e.cy??0)+(e.half??0)]];let r=l.birdY,s=1/0;for(const[i,a]of o){if(a<=i)continue;const c=z(l.birdY,i,a),u=Math.abs(c-l.birdY);u<s&&(s=u,r=c)}return[n,r]}function Bv(e,t,n){l.progress+=e,l.souffle+=e,l.floats.push({x:t,y:n-8,t:`+${e}`,life:42,col:VD})}function HG(e){const[t,n]=GE(e);e.bouFis={t:0,y:n,seed:Math.random()*1e9|0},gx(Math.atan2(n-l.birdY,t-l.birdX),.75),$0(t,n,Math.sign(t-l.birdX)||1,0,.35)}function YG(e,t){const n=e.w??me,o=e.cy??0,r=e.gap??0,s=e.half??0,i=[{y0:o-s,y1:o-r/2},{y0:o+r/2,y1:o+s}];for(const a of i){const c=a.y1-a.y0;if(c<6)continue;const u=5+(Math.random()*3|0);for(let f=0;f<u;f++)t.push(IC(e.x+n*(.15+Math.random()*.7),a.y0+(f+.15+Math.random()*.7)*(c/u),n*(.25+Math.random()*.25)))}}function zE(e,t){const[n,o]=GE(e),r=t.length;e.t==="couloir"?Dg(e,t):YG(e,t);for(let i=r;i<t.length;i++){const a=t[i];a.bouLife=Math.min(Z.debLife,Math.max(20,l.bouT-12)),a.bouChaud=1,l.bouOn||(a.inerte=!0),D3(a.x,a.y??0),D3(a.x,a.y??0)}e.dead=!0,delete e.bouFis;const s=Math.sign(n-l.birdX)||1;$0(n,o,s,0,1),gx(Math.atan2(o-l.birdY,n-l.birdX),1),bx(n,o,Z.trophMur),Bv(Z.ptsMur,n,o)}function XG(e,t,n,o){e.ar&&!e.tnFree&&(e.tnFree=!0),e.bouncy||is(e),e.tnTouche=1,e.vx0=t*Z.push,e.vy0=n*Z.push,e.om=(e.om??0)+(Math.random()-.5)*.06,e.x+=t*o,e.y=(e.y??0)+n*o;const r=l.birdX+t*Z.r,s=l.birdY+n*Z.r,i=!e.bouCompte&&e.bouLife===void 0;gx(Math.atan2(n,t),i?.6:.25),$0(r,s,t,n,i?.55:.15),i&&(e.bouCompte=!0,bx(r,s,Z.trophObjet),Bv(Z.ptsObjet,r,s))}function KG(){const e=[];for(const t of l.obs){if(t.dead||t.inerte||ss(t)||wr(t)||t.t==="heart")continue;if(t.t==="couloir"||t.t==="gate"){!t.bouFis&&WG(t)&&HG(t);continue}const n=t.x-l.birdX,o=(t.y??0)-l.birdY,r=Math.hypot(n,o)||.001,s=Z.r+my(t);r>=s||XG(t,n/r,o/r,s-r)}for(const t of e)l.obs.push(t)}function ZG(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function ez(){const e=PR().length,t=Math.min(Z.popRMax,Z.popR0+Z.popParTroph*e),n=[];for(const o of l.obs){if(o.dead||o.inerte||ss(o)||wr(o)||!ZG(o))continue;if(o.t==="couloir"||o.t==="gate"){OE(t,()=>or(o,()=>o.t==="gate"?Tv(o):Dv(o)))&&zE(o,n);continue}const r=o.x-l.birdX,s=(o.y??0)-l.birdY,i=Math.hypot(r,s)||.001;if(i>=t+my(o))continue;if(i<t*Z.popDetruit){o.dead=!0,$0(o.x,o.y??0,r/i,s/i,.5),o.bouLife===void 0&&!o.bouCompte&&(bx(o.x,o.y??0,Z.trophObjet),Bv(Z.ptsObjet,o.x,o.y??0));continue}o.ar&&!o.tnFree&&(o.tnFree=!0),o.bouncy||is(o),o.tnTouche=1;const a=1-i/(t+my(o));o.vx0=r/i*Z.push*(.8+.9*a),o.vy0=s/i*Z.push*(.8+.9*a)}for(const o of n)l.obs.push(o);l.invulnTimer=Math.max(l.invulnTimer,Z.popRepit),xx(1);for(let o=0;o<8;o++){const r=o/8*6.2832+Math.random()*.5;$0(l.birdX+Math.cos(r)*Z.r,l.birdY+Math.sin(r)*Z.r,Math.cos(r),Math.sin(r),.6+Math.min(.4,e/Z.trophMax))}l.bouPop=0,l.bouPopX=l.birdX,l.bouPopY=l.birdY,l.bouPopR=t}function tz(){l.bouOn&&(l.injecting?(l.bouOn=!1,l.bouT=0,xx(.4)):(l.bouPh+=Z.swaySpeed,l.bouT--,l.wipeGauge=Math.max(0,l.bouT/Z.dur),KG(),l.bouT<=0&&(l.bouOn=!1,ez())));const e=[];for(const t of l.obs)!t.bouFis||t.dead||++t.bouFis.t>=Z.fisDur&&zE(t,e);for(const t of e)l.obs.push(t);for(const t of l.obs)t.bouChaud!==void 0&&t.bouChaud>0&&(t.bouChaud=Math.max(0,t.bouChaud-1/45)),!(t.bouLife===void 0||t.dead)&&(t.bouLife--,t.bouLife<=20&&t.s!==void 0&&(t.s*=.9),t.bouLife<=0&&(t.dead=!0));DR()}function nz(){l.slowWave=_t.dur,l.slowGraine=Math.random()}function Pl(e){const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function E1(e,t,n){const{meandre:o,meandre2:r,meandre2T:s,rive:i}=_t,a=l.height,c=Pl(e/i)*Pl((a-e)/i),u=2*Math.PI/l.width,f=l.slowGraine*2*Math.PI;return c*(o*Math.sin(u*t+f)+r*Math.sin(2*u*t+2*Math.PI*n/s+f*2.3))}function VE(e){const{veines:t,veineL:n}=_t,o=(l.slowGraine-.5)*.08,r=e/l.height-o;let s=0;for(const i of t){const a=(r-i)/n;s+=Math.exp(-a*a)}return Math.min(1,s)}function JE(){return _t.dur-l.slowWave}const oz=new Set(["mote","dislo","bcercle","betoile","batt"]);function WE(e,t,n,o){return Pl((l.width-e)/n)*Pl(t/o)}function rz(){const e=l.height,t=[],n=[];for(const o of l.obs)if(!(o.dead||o.libre||oz.has(o.t)))if(o.t==="couloir"){let r=0,s=e;for(const c of ms(o,e))c.cote==="haut"?r=c.rect[3]:s=c.rect[1];const i=o.x+(o.w??me),a=WE(o.x,i,_t.ecluseAmont,_t.ecluseAval);t.push({x0:o.x,x1:i,lo:r,hi:s,force:a})}else if(o.t==="gate"){const r=o.w??me,s=o.cy??0,i=(o.gap??0)/2,c=((o.half??0)-i)/2,u=o.x+r/2,f=W4(o.x,o.x+r,c);n.push({cx:u,cy:s-i-c,hw:r/2,hh:c,force:f}),n.push({cx:u,cy:s+i+c,hw:r/2,hh:c,force:f})}else{const[r,s,i,a]=ha(o),c=(a-s)/2;n.push({cx:(r+i)/2,cy:(s+a)/2,hw:(i-r)/2,hh:c,force:W4(r,i,c)})}return{ecluses:t,cailloux:n}}function W4(e,t,n){const o=n+_t.caillouPad;return WE(e,t,o*_t.caillouAmont,o*_t.caillouAval)}function gy(e,t,n,o,r){return e<t?Pl(1-(t-e)/o):e>n?Pl(1-(e-n)/r):1}function yy(e,t,n){const o=_t;let r=e,s=1,i=1;for(const c of n.cailloux){const u=c.hh+o.caillouPad,f=c.force*gy(t,c.cx-c.hw,c.cx+c.hw,u*o.caillouAmont,u*o.caillouAval);if(f<=0)continue;const d=r-c.cy,h=u*u/4;r=c.cy+d*Math.sqrt(1+u*u*f/(d*d+h)),s*=1+o.caillouAcc*f*Math.exp(-(d*d)/(u*u))}const a=n.ecluses.map(c=>({e:c,k:c.force*gy(t,c.x0,c.x1,o.ecluseAmont,o.ecluseAval)})).filter(c=>c.k>0).sort((c,u)=>c.k-u.k);for(const{e:c,k:u}of a){const f=c.hi-c.lo,d=Math.max(0,c.lo-o.capte*f),h=Math.min(l.height,c.hi+o.capte*f),p=c.lo+o.marge,m=c.hi-o.marge;let g,y;r<d?(y=d>0?p/d:1,g=r*y):r>h?(y=h<l.height?(l.height-m)/(l.height-h):1,g=m+(r-h)*y):(y=(m-p)/(h-d),g=p+(r-d)*y),r+=u*(g-r),i*=1-u+u*y}return{y:r,vite:Math.min(o.viteMax,s),serre:i,voile:Rv(t,r,n)}}function sz(e,t,n){const o=(e+t)/n-t,r=Math.min(o,_t.fuiteMax*Math.max(t,e));return{u:r,tasse:e+t>0?(o+t)/(r+t):1}}function Rv(e,t,n){const o=_t;let r=1;for(const s of n.ecluses)t>=s.lo&&t<=s.hi||(r*=1-gy(e,s.x0,s.x1,o.voileAmont,o.voileAval));for(const s of n.cailloux)if(Math.abs(e-s.cx)<s.hw&&Math.abs(t-s.cy)<s.hh)return 0;return r}function HE(e,t,n){const{lumBord:o,lumVeine:r,scint:s,scintT:i}=_t,a=i[0]+(i[1]-i[0])*(t*7.13%1);return(o+(r-o)*e)*(1+s*Math.sin(2*Math.PI*(n/a+t)))}function iz(e){const{dur:t,rStart:n,rEnd:o,fillFrac:r}=_t,s=1-e/t,i=Math.min(1,s/r),a=1-(1-i)*(1-i);return n+(o-n)*a}function az(e){const{seedRate:t,moteMax:n,seedSpeed:o}=_t,r=iz(l.slowWave),s=Math.round(t*(r/100));for(let i=0;i<s;i++){if(l.slowMotes.length>=n)return;const a=Math.random()*6.283,c=r*(.88+Math.random()*.24),u=l.birdX+Math.cos(a)*c,f=l.birdY+Math.sin(a)*c;if(u<0||u>l.width||f<0||f>l.height)continue;const d=o*(.4+Math.random()*.9),h=JE();let p=f;for(let b=0;b<3;b++)p=f-E1(p,u,h);p=Math.min(l.height,Math.max(0,p));const m=Math.random(),g=p+E1(p,u,h),y=yy(g,u,e);l.slowMotes.push({x:u,y:f+y.y-g,hx:u,hy:y.y,vx:Math.cos(a)*d,vy:Math.sin(a)*d,fade:0,ligne:p,ph:m,lum:HE(VE(p),m,h)*Rv(u,f+y.y-g,e)})}}function cz(e,t){const{caillouPousse:n,caillouPousseR:o}=_t;for(const r of t.cailloux){const s=Math.max(r.hw,r.hh)+o,i=e.x-r.cx;if(i>s||i<-s)continue;const a=e.y-r.cy,c=i*i+a*a;if(c>=s*s||c<.01)continue;const u=Math.sqrt(c),f=(1-u/s)*n*r.force;let d=e.hx-r.cx,h=e.hy-r.cy,p=Math.hypot(d,h);p<.01&&(d=i,h=a,p=u),e.vx+=d/p*f,e.vy+=h/p*f}}function lz(e,t){const{fadeIn:n,fadeOut:o,pushR:r,pushForce:s,spring:i,damp:a,contre:c,lent:u,vif:f}=_t,d=r*r,h=e?c*l.currentSpeed*l.slowMul:0,p=e?l.currentSpeed*l.slowMul:0,m=JE();for(const g of l.slowMotes){g.fade=e?Math.min(1,g.fade+n):g.fade-o;const y=VE(g.ligne),b=yy(g.ligne+E1(g.ligne,g.hx,m),g.hx,t),M=sz(h*(u+(f-u)*y)*b.vite,p,b.serre),v=M.u;let A=g.hx+v,w=g.x+v;const L=A>l.width;L&&(A-=l.width,w-=l.width);const k=yy(g.ligne+E1(g.ligne,A,m),A,t).y-g.hy,P=L?k:Math.max(-2,Math.min(_t.glisse,k));g.y+=P,g.x=w,g.hx=A,g.hy+=P,g.lum=HE(y,g.ph,m)/M.tasse;const S=g.x-l.birdX,T=g.y-l.birdY,F=S*S+T*T;if(e&&F<d&&F>.01){const B=Math.sqrt(F),$=(1-B/r)*s;g.vx+=S/B*$,g.vy+=T/B*$}e&&cz(g,t),g.vx+=(g.hx-g.x)*i,g.vy+=(g.hy-g.y)*i,g.vx*=a,g.vy*=a,g.x+=g.vx,g.y+=g.vy}for(const g of l.slowMotes)g.lum*=Rv(g.x,g.y,t);l.slowMotes=l.slowMotes.filter(g=>g.fade>0)}function uz(){const e=l.slowWave>0;if(!e&&l.slowMotes.length===0)return;const t=rz();e&&(az(t),l.slowWave--),lz(e,t)}const YE=Math.PI/180;function qo(e,t=0,n=1){return e<t?t:e>n?n:e}function H4(e){const t=qo(e);return t*t*(3-2*t)}function cm(e=We.portee){const{tn:t}=l;if(!t||l.tnPhase!=="active"||l.apercu)return 0;const n=zt(),o=Math.hypot(t.x-l.birdX,t.y-l.birdY),r=e*l.width;return qo(1-(o-n)/Math.max(1,r-n))*t.fade}function fz(e){return We.loin*Math.pow(We.pres/We.loin,qo(e))}function XE(){if(l.apercu)return 0;if(l.tnPhase==="warn")return We.pressent*Math.min(1,l.tnWarn/nh);const{tn:e}=l;return l.tnPhase!=="active"||!e?0:e.fade*(We.pressent+(1-We.pressent)*cm())}function KE(e=!1){return e?XE():l.peur.effroi}function dz(e,t,n=!1){const o=KE(n);if(o<=.01)return[e,t];const{tn:r}=l,s=r?r.x:l.width+zt()+40,i=r?r.y:l.height*.5,a=s-l.birdX,c=i-l.birdY,u=Math.hypot(a,c)||1;return ZE(e,t,a/u,c/u,o)}function ZE(e,t,n,o,r){const s=Math.min(1,r*2.5);return[e+(n-e)*s,t+(o-t)*s]}const u0=["Non","!"],S1=.3,eS=5,tS=3.5,nS=tx,ur=3,Y4=56,X4=20;function by(e,t,n,o){return e*(t+n+o*S1)+Math.max(0,e-1)*2*o*S1}function hz(e,t,n,o){const r=[];let s=0;for(let i=0;i<e;i++)r.push({x:s,i:0},{x:s+t+o*S1,i:1}),s+=t+n+3*o*S1;return r}function oS(e,t,n){return Math.min(t/2/Math.max(.001,Math.abs(Math.cos(e))),n/2/Math.max(.001,Math.abs(Math.sin(e))))}function K4(e){if(Math.cos(e)<-.9)return!1;const t=nS+oS(e,Y4,X4)+We.elan,n=l.birdX+Math.cos(e)*t,o=l.birdY+Math.sin(e)*t,r=ur+Y4/2,s=ur+X4/2;return n>r&&n<l.width-r&&o>s&&o<l.height-s}function pz(e,t=Math.random){const{tn:n,peur:o}=l;if(!n)return;const r=o.nees++,s=Math.atan2(l.birdY-n.y,l.birdX-n.x),i=(r*.618034+.5)%1-.5,a=s+i*We.eventail*YE;let c=a;if(!K4(c)){const u=i<0?-1:1;for(let f=1;f<=12;f++){const d=a+(f%2?1:-1)*Math.ceil(f/2)*.35*u;if(Math.cos(d-s)>-.35&&K4(d)){c=d;break}}}o.bulles.push({age:0,k:r,x:l.birdX,y:l.birdY,p:e,a:c,loin:.75+.5*t(),penche:(t()-.5)*2})}function mz(e=Math.random){const{peur:t}=l;t.effroi+=(XE()-t.effroi)*.15,t.effroi<.004&&(t.effroi=0);const n=cm();if(n>0?(t.crie?t.charge=Math.min(2,t.charge+1/fz(n)):(t.crie=!0,t.charge=1),t.charge>=1&&(t.charge-=1,t.bulles.length<We.maxi&&pz(n,e))):(t.crie=!1,t.charge=0,l.tnPhase==="none"&&(t.nees=0)),t.bulles.length!==0){for(const o of t.bulles)o.age++;t.bulles=t.bulles.filter(o=>o.age<We.duree)}}function gz(e,t,n,o){const r=qo(e.age/We.duree),s=1+We.grossit*e.p,i=We.corps*s,a=t*s+2*eS,c=i+2*tS,u=1-Math.pow(1-r,3),f=H4(e.age/5),d=nS+oS(e.a,a,c)*f+We.elan*e.loin*u;return{x:qo(e.x+Math.cos(e.a)*d,ur+a/2,n-ur-a/2),y:qo(e.y+Math.sin(e.a)*d,ur+c/2,o-ur-c/2),l:a,h:c,corps:i,echelle:f*(1+We.rebond*Math.sin(Math.PI*qo(e.age/11))),rot:e.penche*We.penche*YE*(.5+.5*u),encre:Math.min(1,e.age/2)*(1-H4((r-.6)/.4))}}function yz(e){return e<=0?0:e<.34?1:e<.67?2:3}function rS(e,t,n,o){const r=We.corps+2*tS,s=t-18-r<ur,i=e+12+n>o-ur;return{x:qo(i?e-12-n/2:e+12+n/2,ur+n/2,o-ur-n/2),y:s?t+18+r/2:t-18-r/2,h:r,tx:e+(i?-4:4),ty:t}}const bz=eS;function xz(e,t,n,o){const r=Math.hypot(n,o);if(r<1)return null;const s=n/r,i=o/r,a=Math.abs(i)*(e/2)>Math.abs(s)*(t/2),c=a?t/2/Math.abs(i):e/2/Math.abs(s),u=qo(r-c-5,0,7);if(u<1.5)return null;const f=a?qo(s*c,-e/2+8,e/2-8):s*c,d=a?i*c:qo(i*c,-t/2+6,t/2-6);return{bx:f,by:d,ex:a?3.5:0,ey:a?0:3,px:f+s*u,py:d+i*u,rx:a?0:0-Math.sign(s),ry:a?0-Math.sign(i):0}}function nf(e,t=0,n=1){return e<t?t:e>n?n:e}function C2(e){const t=nf(e);return t*t*(3-2*t)}function vz(){return l.injecting||l.dlLock?0:cm($t.portee)}function Mz(e){return $t.videLoin*Math.pow($t.videPres/$t.videLoin,nf(e))}function wz(e){return $t.cadLoin*Math.pow($t.cadPres/$t.cadLoin,nf(e))}function Az(e,t){const{tn:n,avale:o}=l;if(!n)return;const r=Math.hypot(l.birdX-n.x,l.birdY-n.y);o.chiffres.push({age:0,v:o.dette,q:e,hx:n.x,hy:n.y,r0:Math.max(zt()*1.5,r-tx),a0:Math.atan2(l.birdY-n.y,l.birdX-n.x)+(t()-.5)*.35}),o.dette=0}function Cz(){return Math.floor($t.plafond*l.avale.entree)}function kz(e=!1,t=Math.random){const{avale:n}=l;l.tnPhase==="none"&&(n.entree=0,n.perdu=0);const o=vz();o>0&&n.entree===0&&(n.entree=l.souffle);const r=Cz(),s=o>0&&l.souffle>0&&n.perdu<r;if(s){const a=Math.floor(l.souffle),c=Math.max(l.souffle-n.entree/Mz(o),a-(r-n.perdu));l.souffle=Math.max(0,c);const u=a-Math.floor(l.souffle);n.dette+=u,n.perdu+=u,u>0&&(n.rougit=$t.rougit),n.aspire?n.charge=Math.min(2,n.charge+1/wz(o)):(n.aspire=!0,n.charge=1)}else n.aspire=!1,n.charge=0,n.rougit>0&&n.rougit--;if(n.dette>0&&(n.charge>=1||!s)&&(e||!l.tn?n.dette=0:n.chiffres.length<$t.maxi&&(n.charge=Math.max(0,n.charge-1),Az(o,t))),n.chiffres.length===0)return;const{tn:i}=l;for(const a of n.chiffres)a.age++,i&&(a.hx=i.x,a.hy=i.y);n.chiffres=n.chiffres.filter(a=>a.age<$t.chute)}function Lz(e){const t=nf(e.age/$t.chute),n=zt()*rn.dessin*.7,o=$t.arrache*Math.sin(Math.PI*Math.min(1,t/.35))*(1-t),r=Math.pow(t,2.2),s=n+(e.r0-n)*(1-r)+o,i=e.a0+$t.tours*2*Math.PI*Math.pow(r,1.2),a=C2(e.age/5)*(1+.3*Math.sin(Math.PI*nf(e.age/11)));let c=e.hx+Math.cos(i)*s,u=e.hy+Math.sin(i)*s;const f=c-l.birdX,d=u-l.birdY,h=Math.hypot(f,d),p=tx+6;if(h<p){const m=p/Math.max(.001,h);c=l.birdX+f*m,u=l.birdY+d*m}return{x:c,y:u,corps:$t.corps*(1+$t.grossit*e.q),echelle:a*(1-.85*C2((t-.5)/.5)),rot:.7*(i-e.a0),encre:1-C2((t-.82)/.18)}}function sS(e){return`−${e}`}function Ez(e){const{avale:t}=l;if(l.apercu||!l.tn||t.perdu<=0)return null;const o=l.birdY-18-e<3?l.birdY+18+e+12:l.birdY+20;return{x:l.birdX,y:Math.min(l.height-$t.corps,o),texte:sS(t.perdu)}}function Fv(e,t=0,n=1){return e<t?t:e>n?n:e}function iS(){return zt()*rn.dessin*1.3}function Sz(){const{tn:e}=l;if(!e||l.tnPhase!=="active"||l.apercu)return 0;const t=Math.hypot(e.x-l.birdX,e.y-l.birdY),n=iS()+Qn.plein,o=Math.max(n+1,Qn.portee*zt());return Math.pow(Fv(1-(t-n)/(o-n)),Qn.monte)*e.fade}function Pz(e){const t=l.happe;t.age++;const n=Sz(),o=n>t.e,r=o?Qn.tension:Qn.retour;if(e)t.e+=(n-t.e)*Math.min(1,3/r),t.ev=0;else{const s=2*Math.PI/Math.max(4,r*1.2),i=o?2*s:2*s*(1-Qn.rebond)**1.4;t.ev+=s*s*(n-t.e)-i*t.ev,t.e+=t.ev}t.e=Fv(t.e,-.3,1.2),n===0&&Math.abs(t.e)<.001&&Math.abs(t.ev)<.001&&(t.e=0,t.ev=0)}const Tz=-3;function Dz(e){const{ux:t,uy:n,e:o,d:r,bord:s,age:i,reduit:a}=e,c=-n,u=t,f=Math.max(0,o);return([d,h],p=1)=>{const m=d-Tz,g=h,y=Math.hypot(m,g)||.001,b=p*Math.pow(Math.max(0,(m*t+g*n)/y),Qn.partie)*Math.min(1,y/8);let M=o*Qn.longueur*b;if(M>0){const w=Math.max(0,r-s-Qn.marge-(d*t+h*n));M=w*(1-Math.exp(-M/Math.max(.1,w)))}let A=-(m*c+g*u)*Qn.pince*f*b*(.4+.6*Fv(M/10));return A-=Qn.courbe*M*M/28,a||(A+=Qn.onde*f*b*2.2*Math.sin(M*.45-i*.32)),[d+t*M+c*A,h+n*M+u*A]}}function Bz(e,t){const{tn:n}=l,o=l.happe;if(!n||l.apercu||Math.abs(o.e)<.002)return null;const r=n.x-l.birdX,s=n.y-l.birdY,i=Math.hypot(r,s);if(i<.001)return null;const a=Math.cos(-e),c=Math.sin(-e);return Dz({ux:(r*a-s*c)/i,uy:(r*c+s*a)/i,e:o.e,d:i,bord:iS(),age:o.age,reduit:t})}const Rz=9;function Fz(){l.serieAge=0,BI()}function $z(){l.smoke.push({x:l.birdX-Rz,y:l.birdY,vx:-1.6,vy:0,life:Se.vie,maxLife:Se.vie,r0:Se.taille,a:Se.encre,derive:Se.emporte,gonfle:Se.taille*Se.gonfle,porte:!0})}function Iz(){const e=l.serieAge;e<0||(e%Jm.ecart===0&&$z(),l.serieAge=e+1>(Jm.bouffees-1)*Jm.ecart?-1:e+1)}function qz(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function _z(e){const t=(e%nn.cadence+nn.cadence)%nn.cadence/nn.cadence,n=(o,r)=>{const s=(t-o)/r;return s>0&&s<1?Math.sin(Math.PI*s):0};return Math.max(.55*n(0,.12),n(.14,.18))}function Oz(e){return 1+nn.ampleur*_z(e)}const Z4=8;function Uz(e){const t=[];for(const n of[0,nn.anneau*nn.second]){const o=(e-n)/nn.anneau;if(o<0||o>=1)continue;const r=1-(1-o)*(1-o);t.push({r:Z4+(nn.rayon-Z4)*r,encre:nn.encre*(1-qz(o)),trait:nn.trait*(1-.6*o)})}return t}const Nz=Math.ceil(nn.anneau*(1+nn.second));function aS(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}const ew=8;function Qz(e){const t=e/zn.anneau;if(t<0||t>=1)return null;const n=1-(1-t)*(1-t);return{r:ew+(zn.rayon-ew)*n,encre:zn.encre*(1-aS(t)),trait:zn.trait*(1-.6*t)}}function jz(e){return e<0||e>=zn.rentre?null:aS(e/zn.rentre)}function Gz(e){return e>=zn.yeuxApres&&e<zn.yeuxApres+zn.yeux}const zz=Math.max(zn.anneau,Nz,zn.rentre,zn.yeuxApres+zn.yeux);function k2(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function cS(e){const{elan:t,gonfle:n,hauteur:o,duree:r,poids:s,balance:i,vaEtVient:a,incline:c,taille:u,encre:f,fondu:d}=Vh;if(e<t){const g=k2(e/t);return{dx:0,dy:-1.5*g,rot:0,s:1+n*g,a:1}}const h=(e-t)/r;if(h>=1)return null;const p=Math.sqrt(h),m=2*Math.PI*a*h;return{dx:i*Math.sin(m)*p,dy:-1.5+o*Math.pow(h,1+s),rot:c*Math.PI/180*Math.cos(m)*p,s:1+n+(u-1-n)*k2(h),a:f*(h<d?1:1-k2((h-d)/(1-d)))}}function Vz(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Jz(){if(Vz())return;const e=D("tawLives")?.querySelectorAll(".heart");if(!e)return;const t=e.length-l.lives-1,n=e[t],o=n?.getBoundingClientRect();if(!o||!(o.width>0))return;const r=n?.classList.contains("rare")===!0;l.coeursPerdus.push({x:o.left,y:o.top,age:0,glisse:0,...r?{rare:r}:{}})}const Cc=[];function Wz(){const e=document.createElement("span");e.className="g-lives coeur-perdu",e.setAttribute("aria-hidden","true");const t=document.createElement("span");return t.className="heart on",e.appendChild(t),document.body.appendChild(e),e}function lS(){const e=l.coeursPerdus;for(;Cc.length>e.length;)Cc.shift()?.remove();for(;Cc.length<e.length;)Cc.push(Wz());e.forEach((t,n)=>{const o=cS(t.age),r=Cc[n];!o||!r||(r.firstElementChild?.classList.toggle("rare",t.rare===!0),r.style.left=`${t.x}px`,r.style.top=`${t.y}px`,r.style.opacity=o.a.toFixed(3),r.style.transform=`translate(${(o.dx-t.glisse).toFixed(2)}px, ${o.dy.toFixed(2)}px) rotate(${o.rot.toFixed(4)}rad) scale(${o.s.toFixed(3)})`)})}function Hz(){if(l.coeursPerdus.length){const e=l.currentSpeed*l.slowMul*l.tnScroll;for(const t of l.coeursPerdus)t.age++,t.age>Vh.elan&&(t.glisse+=Vh.derive*e);l.coeursPerdus=l.coeursPerdus.filter(t=>cS(t.age)!==null)}(Cc.length||l.coeursPerdus.length)&&lS()}function $v(){l.coeursPerdus=[],lS(),wF()}const Yz=8;function uS(e,t,n,o,r,s){const i=o.slice();for(let h=i.length-1;h>0;h--){const p=Math.floor(s()*(h+1)),m=i[h];i[h]=i[p],i[p]=m}const a=new Int32Array(t*n).fill(-1),c=h=>a[h]===-1&&(e[h*4+3]??0)>Yz,u=[],f=[];for(const h of i){if(a[h]!==-1)continue;const p=r.petite+Math.pow(s(),1.6)*Math.max(0,r.grande-r.petite),m=h%t,g=Math.floor(h/t),y=u.length,b=[];let M=!1;if(r.forme==="rond"){const v=p/2,A=v*v;for(let w=Math.max(0,Math.floor(g-v));w<=Math.min(n-1,Math.ceil(g+v));w++)for(let L=Math.max(0,Math.floor(m-v));L<=Math.min(t-1,Math.ceil(m+v));L++){const E=w*t+L;(L-m)**2+(w-g)**2>A||!c(E)||(a[E]=y,b.push(E))}}else{M=s()<(r.long??.6);const v=Math.max(1,Math.round(M?p*.45:p*.75)),A=Math.max(1,Math.round(M?p:p*.75)),w=m-Math.floor(v/2),L=g-Math.floor(A/2);for(let E=Math.max(0,L);E<Math.min(n,L+A);E++)for(let k=Math.max(0,w);k<Math.min(t,w+v);k++){const P=E*t+k;c(P)&&(a[P]=y,b.push(P))}}u.push(b),f.push(M)}const d=u.map((h,p)=>{let m=0,g=0,y=1/0,b=1/0,M=-1/0,v=-1/0;for(const k of h){const P=k%t,S=Math.floor(k/t);m+=P,g+=S,P<y&&(y=P),S<b&&(b=S),P>M&&(M=P),S>v&&(v=S)}const A=h.length||1,w=m/A+.5,L=g/A+.5;let E=0;for(const k of h){const P=Math.hypot(k%t+.5-w,Math.floor(k/t)+.5-L);P>E&&(E=P)}return{pixels:h,cx:w,cy:L,rayon:E+.5,x0:y,y0:b,x1:M,y1:v,long:f[p]??!1}});return{proprio:a,morceaux:d}}function Xz(e,t){let n=0,o=1/0;return t.forEach((r,s)=>{const i=Math.abs(e-(r.haut+r.bas)/2);i<o&&(o=i,n=s)}),n}const Kz=2;function fS(e,t=1024){const n=Kz,o=Math.max(t,...e.map(c=>c.x1-c.x0+1+2*n)),r=[];let s=n,i=n,a=0;for(const c of e){const u=c.x1-c.x0+1,f=c.y1-c.y0+1;s+u+n>o&&(s=n,i+=a+n,a=0),r.push({x:s,y:i}),s+=u+n,a=Math.max(a,f)}return{places:r,l:o,h:i+a+n}}function Zz(e,t,n,o,r){const s=new Uint8ClampedArray(o.l*o.h*4);return n.forEach((i,a)=>{const c=o.places[a];if(!c)return;const u=r?.(a);for(const f of i.pixels){const d=((c.y+Math.floor(f/t)-i.y0)*o.l+(c.x+f%t-i.x0))*4,h=f*4;s[d]=u?u[0]:e[h]??0,s[d+1]=u?u[1]:e[h+1]??0,s[d+2]=u?u[2]:e[h+2]??0,s[d+3]=e[h+3]??0}}),s}function xy(e,t,n,o,r){const s=document.createElement("canvas");s.width=o.l,s.height=o.h;const i=s.getContext("2d");if(!i)return null;const a=i.createImageData(o.l,o.h);return a.data.set(Zz(e,t,n,o,r)),i.putImageData(a,0,0),s}function dS(e,t,n,o){const r=document.createElement("canvas"),s=o.droite-o.gauche+1,i=o.bas-o.haut+1;r.width=s,r.height=i;const a=r.getContext("2d");if(!a)return null;const c=a.createImageData(s,i),u=f=>((Math.floor(f/t)-o.haut)*s+(f%t-o.gauche))*4;for(const f of n){const d=u(f),h=f*4;c.data[d]=e[h]??0,c.data[d+1]=e[h+1]??0,c.data[d+2]=e[h+2]??0,c.data[d+3]=e[h+3]??0}return a.putImageData(c,0,0),{cv:r,x:o.gauche,y:o.haut,retirer(f){for(const d of f.pixels)c.data[u(d)+3]=0;a.putImageData(c,0,0,f.x0-o.gauche,f.y0-o.haut,f.x1-f.x0+1,f.y1-f.y0+1)}}}const yh=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function eV(e,t){const n=t-e.depart;if(n<0||n>e.vie)return null;const o=n/e.vie,r=n/1e3,s=e.vitesse*(r-ze.lancer*(1-Math.exp(-r/ze.lancer))),i=1-Math.exp(-r/.12),a=1-Math.exp(-r/.25),c=2*Math.PI*e.rythme*r+e.phase,u=yh(1-o/ze.encre);return{x:e.x+e.ex*i+e.balance*a*(Math.sin(c)-Math.sin(e.phase)),y:e.y+e.ey*i-s,s:1+.12*o,encre:u*u*(3-2*u),cerne:Math.min(yh(o/.14),yh((1-o)/.45))}}function hS(e){return e*ze.ecart}function tV(e){return hS(Math.max(0,e-1))+ze.effrite+ze.vie[1]}const nV={cote:40,haut:220,bas:20};function L2(e){const t=document.createElement("span");t.style.color=`var(${e})`,t.style.display="none",document.body.appendChild(t);const n=getComputedStyle(t).color;return t.remove(),n}const P1=new Set;function oV(){for(const e of P1)e.boucle.stop(),e.cv.remove();P1.clear()}function rV(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function pS(e,t,n){if(rV())return!1;const o=yL(e,nV);if(!o)return!1;const{c:r,dpr:s,cw:i,lu:a,xs:c,ys:u}=o,f=[];for(let S=0;S<c.length;S++)f.push(u[S]*i+c[S]);const{morceaux:d}=uS(a,i,o.ch,f,{forme:"rond",petite:ze.petite*s,grande:ze.grande*s},Math.random),h=dS(a,i,f,o);if(!h||!d.length)return!1;const p=fS(d),m=xy(a,i,d,p);if(!m)return!1;const g=[];d.forEach((S,T)=>{const F=S.cx/s,B=S.cy/s,$=Xz(S.cy,o.lignes),I=o.lignes[$],R=I?(I.haut+I.bas)/2/s:B,N=(o.gauche+o.droite)/2/s,O=Math.atan2(B-R,F-N)+(Math.random()-.5)*.8,Y=ze.eclat[0]+Math.random()*(ze.eclat[1]-ze.eclat[0]),W=Math.max(1.2,2*S.rayon/s),te=yh((W-ze.petite)/Math.max(.5,ze.grande-ze.petite));g.push({b:{x:F,y:B,d:W,depart:hS($)+Math.random()*ze.effrite,vie:ze.vie[0]+Math.random()*(ze.vie[1]-ze.vie[0]),ex:Math.cos(O)*Y,ey:Math.sin(O)*Y,vitesse:ze.montee*(.7+.6*te)*(.85+.3*Math.random()),balance:ze.balance*(.5+.5*te)*(.7+.6*Math.random()),rythme:ze.rythme*(.8+.4*Math.random()),phase:Math.random()*Math.PI*2},m:S,place:p.places[T]??{x:0,y:0},faux:t==="meles"&&Math.random()<.5,parti:!1})});const y=S=>S.pixels.length<s*s,b=pn(L2("--muted"),ze.cerne.gris),M=pn(L2("--bad"),ze.cerne.faux),v=L2("--surface"),A=pn(v,ze.reflet),w=pn(v,0),L=tV(o.lignes.length);let E=0;const k=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,i,o.ch),r.drawImage(h.cv,h.x,h.y),r.setTransform(s,0,0,s,0,0);for(const{b:S,m:T,place:F,faux:B}of g){const $=eV(S,E);if(!$)continue;const I=S.d*$.s/2;if($.encre>0){r.globalAlpha=$.encre;const Y=T.x1-T.x0+1,W=T.y1-T.y0+1,te=Y/s*$.s,se=W/s*$.s;r.drawImage(m,F.x,F.y,Y,W,$.x+(T.x0/s-S.x)*$.s,$.y+(T.y0/s-S.y)*$.s,te,se)}if(y(T)||$.cerne<=0)continue;r.globalAlpha=.9*$.cerne;const R=$.x-.36*I,N=$.y-.4*I,O=r.createRadialGradient(R,N,0,R,N,I*.6);O.addColorStop(0,A),O.addColorStop(.6,A),O.addColorStop(1,w),r.fillStyle=O,r.beginPath(),r.arc($.x,$.y,I,0,Math.PI*2),r.fill(),r.strokeStyle=B?M:b,r.lineWidth=.75,r.beginPath(),r.arc($.x,$.y,Math.max(.1,I-.375),0,Math.PI*2),r.stroke()}r.globalAlpha=1},P={boucle:null,cv:o.cv};return P.boucle=Fi({step(){E+=1e3/Kn;for(const S of g)S.parti||E<S.b.depart||(S.parti=!0,h.retirer(S.m));return E<L?!0:(P.boucle.stop(),P.cv.remove(),P1.delete(P),!1)},draw:k}),bL(o,n),k(),P1.add(P),P.boucle.start(),!0}let we=null,mS=null,lm=0,Gs=0,um=!1,T1=1,vy=[],bh=0;const gS=560,yS=320,sV=gS+yS,bS=1e3;function of(e,t,n){e.style.left=`${t}px`,e.style.top=`${n}px`}function iV(e,t){AS(),lm=Math.floor(e);const n=D("tawSouffle");if(!n)return;const o=n.getBoundingClientRect();mS=o,we=document.createElement("div"),we.id="zscoreFly";const r=document.createElement("b");r.textContent=String(e);const s=document.createElement("span");s.className="zmult",s.textContent=bl(t),s.style.setProperty("--mult-l",`${lV(t)}ch`),we.append(r,s),we.classList.add("descente"),t>1&&we.classList.add("withmult","porte");const i=we;setTimeout(()=>i.classList.remove("descente"),Gh.descente+100),document.body.appendChild(we);const a=we.getBoundingClientRect().width;of(we,o.left+(a>0?a:o.width)/2,o.top),n.style.visibility="hidden";const c=D("tawFerveur");c&&(c.style.visibility="hidden",c.classList.add("cedee"))}function aV(){return we}function xS(e,t){we&&(we.classList.add("en-paire"),of(we,e,t))}function cV(e){if(!we)return;const t=e.getBoundingClientRect();t.width>0&&xS(t.left+t.width/2,t.top)}function lV(e){return Math.max(bl(Math.max(1,e)).length,...NC.map(t=>bl(t).length))}function uV(e){if(!we)return;const t=typeof e=="string"?D(e):e;if(!t)return;const n=t.getBoundingClientRect();we.offsetWidth,of(we,n.left+n.width/2,n.top)}function fV(){return mS}function dV(){we?.classList.add("withmult")}function vS(e){if(um){T1=e;return}const t=we,n=t?.querySelector(".zmult");if(!t||!n||t.classList.contains("fusion")||t.classList.contains("fondu"))return;const o=bl(e),r=e>1&&t.classList.contains("withmult")&&n.textContent!==o;e>1&&(n.textContent=o),t.classList.toggle("withmult",e>1),n.classList.remove("saut"),r&&!fm()&&(n.offsetWidth,n.classList.add("saut"))}const MS=840;function fm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function hV(e){Iv(),we&&(um=!0,vy=[setTimeout(()=>qv(e,!0),Gh.descente+Gh.lecture)])}function Iv(){for(const e of vy)clearTimeout(e);vy=[],um=!1,T1=1}function pV(e){wS(e),Iv();const t=we,n=t?.querySelector("b");return!t||!n?!1:!(t.classList.contains("withmult")||t.classList.contains("fusion"))&&parseInt(n.textContent??"",10)===e?(t.classList.add("fondu"),!1):(qv(e),!0)}function qv(e,t=!1){const n=we,o=n?.querySelector("b");if(!n||!o||n.classList.contains("fondu"))return;n.classList.remove("porte");const r=++bh,s=parseInt(o.textContent??"",10)||0,i=n.querySelector(".zmult"),a=()=>{if(we!==n||r!==bh)return;if(o.textContent=String(e),!t){n.classList.remove("withmult","fusion"),n.classList.add("fondu");return}i&&(i.style.transition="none"),n.classList.remove("withmult","fusion"),i&&(i.style.maxWidth="",i.offsetWidth,i.style.transition=""),um=!1;const f=T1;T1=1,f>1&&vS(f)};if(fm()||typeof requestAnimationFrame!="function"){a();return}i&&(i.style.maxWidth=`${i.getBoundingClientRect().width}px`,i.offsetWidth),n.classList.add("fusion"),i&&(i.offsetWidth,i.style.maxWidth="0px");const c=performance.now(),u=()=>{if(we!==n||r!==bh)return;const f=Math.min(1,(performance.now()-c)/MS),d=1-Math.pow(1-f,3);o.textContent=String(Math.round(s+(e-s)*d)),f<1?requestAnimationFrame(u):a()};requestAnimationFrame(u)}function mV(){we?.classList.add("acquis")}function wS(e){lm=Math.max(0,Math.floor(e))}const gV=620;function yV(e){const t=we,n=t?.querySelector("b");if(!t||!n)return;const o=I6(lm,e),r=parseInt(n.textContent??"",10)||0;if(Gs&&cancelAnimationFrame(Gs),Gs=0,fm()||typeof requestAnimationFrame!="function"||r<=o){n.textContent=String(o);return}t.classList.remove("fond"),t.offsetWidth,t.classList.add("fond"),tw(n,{nombre:5,retard:80,teinte:"faux"}),tw(n,{nombre:6,retard:320});const s=performance.now(),i=()=>{if(we!==t)return;const a=Math.min(1,(performance.now()-s)/gV),c=1-Math.pow(1-a,3);n.textContent=String(Math.round(r+(o-r)*c)),Gs=a<1?requestAnimationFrame(i):0};Gs=requestAnimationFrame(i)}function bV(e){const t=we?.querySelector("b");t&&(t.textContent=String(e))}const $n={nombre:24,min:1.5,max:6,eclatMin:5,eclatMax:16,monteeMin:40,monteeMax:110,derive:14,etalement:90};function tw(e,t={}){if(fm())return;const n=e.getBoundingClientRect();if(!(n.width>0))return;const o=n.left+n.width/2,r=n.top+n.height/2,s=t.retard??0;for(let i=0;i<(t.nombre??$n.nombre);i++){const a=document.createElement("span");a.className=t.teinte==="faux"?"zbulle faux":"zbulle";const c=$n.min+Math.pow(Math.random(),1.6)*($n.max-$n.min),u=900+Math.random()*600,f=n.left+Math.random()*n.width,d=n.top+n.height*(.2+Math.random()*.6),h=Math.atan2(d-r,f-o)+(Math.random()-.5)*.8,p=$n.eclatMin+Math.random()*($n.eclatMax-$n.eclatMin);a.style.left=`${f}px`,a.style.top=`${d}px`,a.style.setProperty("--ex",`${(Math.cos(h)*p).toFixed(1)}px`),a.style.setProperty("--ey",`${(Math.sin(h)*p).toFixed(1)}px`),a.style.setProperty("--d",`${c.toFixed(1)}px`),a.style.setProperty("--monte",`${(-($n.monteeMin+Math.random()*($n.monteeMax-$n.monteeMin))).toFixed(0)}px`),a.style.setProperty("--derive",`${((Math.random()-.5)*2*$n.derive).toFixed(1)}px`),a.style.animationDuration=`${u.toFixed(0)}ms`,a.style.animationDelay=`${(s+Math.random()*$n.etalement).toFixed(0)}ms`,document.body.appendChild(a),setTimeout(()=>a.remove(),s+u+$n.etalement+50)}}function xV(){if(!we)return;const e=we;we=null,pS(e,"gris","zbulles")?e.style.visibility="hidden":(e.offsetWidth,e.classList.add("evap")),setTimeout(()=>{const t=D("tawSouffle");t&&(t.style.visibility="");const n=D("tawFerveur");n&&(n.style.visibility="",n.classList.remove("cedee")),e.remove()},bS)}function AS(){Gs&&cancelAnimationFrame(Gs),Gs=0,Iv(),bh++,lm=0,we&&(we.remove(),we=null),D("zmultFly")?.remove();const e=D("tawSouffle");e&&(e.style.visibility="");const t=D("tawFerveur");t&&(t.style.visibility="",t.classList.remove("cedee"))}function vV(e){if(!we){e();return}const t=we;we=null;const n=D("tawSouffle"),o=D("tawFerveur"),r=t.querySelector(".zmult");let s=null;const i=t.classList.contains("fondu");if(r&&t.classList.contains("withmult")&&o?.classList.contains("on")){const a=r.getBoundingClientRect();s=document.createElement("div"),s.id="zmultFly",s.textContent=`✦ ${r.textContent??""}`,s.style.left=`${a.left+a.width/2}px`,s.style.top=`${a.top}px`,document.body.appendChild(s)}if(t.classList.remove("withmult"),r&&(r.style.display="none"),n){const a=n.getBoundingClientRect();t.offsetWidth,of(t,a.left+a.width/2,a.top)}if(s&&o){const a=o.getBoundingClientRect();s.offsetWidth,of(s,a.left+a.width/2,a.top)}setTimeout(()=>{n&&(n.style.opacity="0",n.style.visibility="",requestAnimationFrame(()=>{n.style.transition="opacity .3s ease",n.style.opacity="1"})),t.style.opacity="0",s&&(s.style.opacity="0"),setTimeout(()=>{t.remove(),s?.remove(),n&&(n.style.transition="",n.style.opacity=""),o&&(o.style.visibility="",o.classList.remove("cedee"),(s||i)&&o.classList.contains("on")&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))),e()},yS)},gS)}const at={setMult:vS,start:iV,toEl:uV,origine:fV,showMult:dV,porterFerveur:hV,valider:pV,fondre:qv,miser:wS,entamer:yV,acquire:mV,setValue:bV,bloc:aV,placer:xS,suivre:cV,evaporate:xV,kill:AS,home:vV};function CS(e=1){return{p:e,v:0,cible:e,mode:"repos"}}function nw(e,t){const n=o=>t*o/(o+t);return e<1?1-n(1-e):e>5?5+n(e-5):e}const kS=e=>Math.min(5,Math.max(1,e));function LS(e){return Bf(Math.round(kS(e.p)))}function ES(e){return e.mode==="ressort"?e.cible:LS(e)}function MV(e,t,n){e.v=t,e.cible=Bf(Math.round(kS(e.p+t*n/1e3))),(e.p>5&&e.v>0||e.p<1&&e.v<0)&&(e.v*=.3),e.mode="ressort"}function wV(e,t){e.v=0,e.cible=t,e.mode="ressort"}function dm(e,t){e.p=t,e.v=0,e.cible=t,e.mode="repos"}const ow=4;function AV(e,t,n,o){if(e.mode!=="ressort")return e.mode==="tire";const r=2*o*Math.sqrt(n),s=t/ow;for(let i=0;i<ow;i++)e.v+=(-n*(e.p-e.cible)-r*e.v)*s,e.p+=e.v*s;return Math.abs(e.p-e.cible)<.0015&&Math.abs(e.v)<.02?(dm(e,e.cible),!1):!0}function CV(e,t,n){const o=(e-t)/n;return Math.abs(o)>=Math.PI/2?null:{angle:o,y:n*Math.sin(o)}}const kV=1/60;let Qe=CS(),My=null,f0=!1,rf=!1,wy=1,hm=0,Ay=[],SS=()=>{},_c=null,E2=0,rw=0,uc=1,Ps=[],fr=0;function _v(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}const Ov=()=>hm*nt.repere,d0=()=>nt.ecart;function LV(e){ie(e),Ay=[];for(let t=1;t<=5;t++){const n=document.createElement("div");n.className="ti-grad";const o=document.createElement("i"),r=document.createElement("span");r.className="ti-chiffre",r.textContent=String(t),n.append(o,r),e.append(n),Ay.push({el:n,u:t})}}function EV(){const e=D("tiLuCorps");e&&!_v()&&(e.classList.remove("cran"),e.offsetWidth,e.classList.add("cran"));try{navigator.vibrate?.(nt.vibre)}catch{}}function PS(e){const t=D("tiLuNiv"),n=D("tiLuMult");t&&(t.textContent=i0(e)),n&&(n.textContent=bl(O0(e))),D("tiRoulette")?.setAttribute("aria-valuenow",String(e)),D("tiRoulette")?.setAttribute("aria-valuetext",`${i0(e)}, mise ${bl(O0(e))}`)}function sf(){const e=Ov();for(const n of Ay){const o=CV(n.u,Qe.p,nt.rayon);if(!o){n.el.style.opacity="0";continue}const r=1-Math.abs(o.angle)/(Math.PI/2),s=Math.min(1,r/nt.fondu),i=e-o.y*d0();n.el.style.transform=`translateY(${i.toFixed(2)}px) scaleY(${Math.cos(o.angle).toFixed(3)})`,n.el.style.opacity=s.toFixed(3)}const t=LS(Qe);t!==wy&&(wy=t,PS(t),EV(),SS(t))}function xh(){My??=Fi({step:()=>AV(Qe,kV,nt.raideur,nt.amorti),draw:sf}),My.start()}function Cy(e){if(MV(Qe,e,nt.elan),_v()){dm(Qe,Qe.cible),sf();return}xh()}function SV(e,t){const n=e-t.getBoundingClientRect().top,o=nt.rayon,r=Math.max(-1,Math.min(1,(Ov()-n)/(o*d0())));return Bf(Math.round(Math.min(5,Math.max(1,Qe.p+o*Math.asin(r)))))}function PV(e){e.addEventListener("pointerdown",n=>{if(!(!f0||rf)){n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}_c=n.pointerId,Qe.mode="tire",Qe.v=0,uc=Qe.p,E2=rw=n.clientY,Ps=[{t:n.timeStamp,y:n.clientY}],xh()}}),e.addEventListener("pointermove",n=>{if(n.pointerId!==_c||Qe.mode!=="tire")return;const o=n.clientY-E2;for(E2=n.clientY,uc+=o*nt.sensibilite/d0(),Qe.p=nw(uc,nt.elastique),Ps.push({t:n.timeStamp,y:n.clientY});Ps.length>2&&n.timeStamp-(Ps[0]?.t??0)>100;)Ps.shift()});const t=n=>{if(n.pointerId!==_c||(_c=null,Qe.mode!=="tire"))return;if(Math.abs(n.clientY-rw)<4){wV(Qe,SV(n.clientY,e)),_v()?(dm(Qe,Qe.cible),sf()):xh();return}const o=Ps[0],r=Ps[Ps.length-1];let s=0;o&&r&&n.timeStamp-r.t<60&&(s=(r.y-o.y)/Math.max(1,r.t-o.t)*1e3),Cy(s*nt.sensibilite/d0())};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),window.addEventListener("resize",()=>{f0&&(hm=e.clientHeight,TS(),sf())}),e.addEventListener("wheel",n=>{if(n.preventDefault(),!f0||rf)return;Qe.mode!=="tire"&&(uc=Qe.p),Qe.mode="tire";const o=n.deltaMode===1?n.deltaY*16:n.deltaY;uc-=o*nt.molette/d0(),Qe.p=nw(uc,nt.elastique),xh(),fr&&clearTimeout(fr),fr=setTimeout(()=>{fr=0,Cy(0)},130)},{passive:!1})}let sw=!1;function TS(){const e=D("tawInject");if(!e)return;const t=(n,o)=>e.style.setProperty(n,o);t("--roulette-l",`${nt.largeur}px`),t("--repere",`${Ov()}px`),t("--lu-echelle",String(nt.badge)),t("--cran-echelle",String(nt.cranEchelle)),t("--cran-ms",`${nt.cranMs}ms`),t("--jouer-d",`${nt.bouton}px`),t("--jouer-y",`${hm*nt.boutonHaut}px`),t("--jouer-bord",`${nt.boutonBord}px`)}function TV(e){const t=D("tiRoulette"),n=D("tiGraduee");!t||!n||(sw||(sw=!0,PV(t)),SS=e,hm=t.clientHeight,TS(),LV(n),Qe=CS(1),wy=1,rf=!1,f0=!0,PS(1),sf(),t.classList.remove("fold"),D("tiJouer")?.classList.remove("fold"),t.classList.add("on"),D("tiJouer")?.classList.add("on"))}function DV(){fr&&(clearTimeout(fr),fr=0),Qe.mode==="tire"&&Cy(0),rf=!0,_c=null;const e=ES(Qe);return D("tiRoulette")?.classList.add("valide"),e}function BV(){return ES(Qe)}function RV(){D("tiRoulette")?.classList.add("fold"),D("tiJouer")?.classList.add("fold")}function DS(){f0=!1,rf=!1,_c=null,fr&&clearTimeout(fr),fr=0,My?.stop(),dm(Qe,1);for(const e of["tiRoulette","tiJouer"])D(e)?.classList.remove("on","fold","valide")}const ue=Jn.vitrail,$e=ZD,Ei=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),So=(e,[t,n])=>Ei((e-t)/(n-t)),jo=e=>{const t=Ei(e);return t*t*(3-2*t)},D1=e=>{const t=Ei(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},ky=e=>1-(1-Ei(e))**3;function S2(e,t){let n=(t-e)%(2*Math.PI);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}function FV(e,t,n){const o=a=>[1,3,5].map(c=>parseInt(a.slice(c,c+2),16)),r=o(e),s=o(t),i=Ei(n);return`#${[0,1,2].map(a=>Math.round((r[a]??0)+((s[a]??0)-(r[a]??0))*i).toString(16).padStart(2,"0")).join("")}`}const aa=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function $V(e,t,n,o){const r=Math.cos(o),s=Math.sin(o),i=[];for(const[a,c]of[[0,-n],[n,0],[0,n],[-n,0]])i.push(e+a*r-c*s,t+a*s+c*r);return i}const iw=(1+Math.sqrt(5))/2,IV=(()=>{const e=[];for(const t of[-1,1])for(const n of[-iw,iw])e.push([0,t,n],[t,n,0],[n,0,t]);return e.map(([t,n,o])=>{const r=Math.hypot(t,n,o);return[t/r,n/r,o/r]})})(),fi=e=>IV[e],Uv=(()=>{const e=(r,s)=>{const i=fi(r),a=fi(s);return Math.hypot(i[0]-a[0],i[1]-a[1],i[2]-a[2])};let t=1/0;for(let r=1;r<12;r++)t=Math.min(t,e(0,r));const n=(r,s)=>Math.abs(e(r,s)-t)<1e-6,o=[];for(let r=0;r<12;r++)for(let s=r+1;s<12;s++)for(let i=s+1;i<12;i++)n(r,s)&&n(s,i)&&n(r,i)&&o.push([r,s,i]);return o})();function BS(e,t){const[n,o,r]=e,s=Math.cos(t)*n+Math.sin(t)*r,i=-Math.sin(t)*n+Math.cos(t)*r,a=.5;return[s,Math.cos(a)*o-Math.sin(a)*i,Math.sin(a)*o+Math.cos(a)*i]}const kc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Bo=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Nr=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],B1=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],RS=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],h0=e=>Nr(e,1/(Math.hypot(...e)||1));function aw(e,t,n,o){const r=kc(e,t),s=Math.cos(o),i=Math.sin(o);return Bo(t,Bo(Bo(Nr(r,s),Nr(RS(n,r),i)),Nr(n,B1(n,r)*(1-s))))}function Ly(e,t){const[n,o,r]=Uv[e],s=[fi(n),fi(o),fi(r)].map(c=>BS(c,t.a)),i=h0(Bo(Bo(s[0],s[1]),s[2])),a=c=>[t.cx+c[0]*t.r*t.sx,t.cy+c[1]*t.r*t.sy];return{pts:s.map(a),n:i,c:a(i)}}function qV(e,t,n,o,r,s){const i=$e.petale,[a,c,u]=Uv[e],[f,d,h]=[fi(a),fi(c),fi(u)].map(O=>BS(O,t.a)),p=(O,Y)=>{const W=Nr(Bo(O,Y),.5);return Nr(W,1+(1/Math.hypot(...W)-1)*n)},m=p(f,d),g=p(d,h),y=p(h,f),b=O=>[t.cx+O[0]*t.r*t.sx,t.cy+O[1]*t.r*t.sy],M=(O,Y,W)=>{const te=h0(RS(kc(Y,O),kc(W,O)));return B1(te,Bo(Bo(O,Y),W))<0?Nr(te,-1):te},v=Math.floor(aa(e+.5)*3)%3,[A,w,L]=v===0?[f,d,h]:v===1?[d,h,f]:[h,f,d],E=h0(kc(w,A)),k=i.tremble*o*(.6*Math.sin(r*i.vite[0]+6.28*aa(e+.2))+.4*Math.sin(r*i.vite[1]+6.28*aa(e+.8)));let P=i.angle*o+k;Math.hypot(...aw(L,A,E,.1))<Math.hypot(...L)&&(P=-P);const S=O=>{const Y=kc(O,A),W=kc(Y,Nr(E,B1(Y,E)));return aw(Bo(O,Nr(W,i.pointe*s+i.effile*o)),A,E,P)},[T,F,B,$,I,R]=[f,d,h,m,g,y].map(S),N=(O,Y,W)=>({pts:[b(O),b(Y),b(W)],n:M(O,Y,W)});return{faces:[N(T,$,R),N($,F,I),N(R,I,B),N($,I,R)],bord:[T,$,F,I,B,R].map(b),bord0:[f,m,d,g,h,y].map(b),n:h0(Bo(Bo(f,d),h))}}function FS(e,t,n){const o=Math.max(12,n[1]-e.K0[1]),r=[n[0],e.K0[1]+o],s=[Math.max(r[0],Math.min(t[0]-30,(t[0]+r[0])/2+30)),Math.min(t[1],r[1]+90)],i=e.K0[0]-r[0],a=e.K0[1]-r[1],c=Math.hypot(i,a)||1,u=[i/c,a/c];return{p0:t,haut:r,ctl:s,rayon:o,dir:u,touche:[r[0]+u[0]*o,r[1]+u[1]*o],thTouche:Math.atan2(r[1]-e.K0[1],r[0]-e.K0[0])}}function cw(e){return 1-(1-jo(So(Math.min(e,ue.monte[1]),ue.monte)))**1.65}function ru(e,t){const n=cw(t),o=1-n,r=Math.min(t,ue.touche[1]);return{cx:o*o*e.p0[0]+2*o*n*e.ctl[0]+n*n*e.haut[0],cy:o*o*e.p0[1]+2*o*n*e.ctl[1]+n*n*e.haut[1],r:ue.rayonLache+(e.rayon-ue.rayonLache)*D1(So(t,ue.serre)),sx:1,sy:1,a:.03*r+2.4*cw(r)}}function lw(e,t){if(t<0||t>=ue.casse)return null;const n=ru(e,t);return{x:n.cx,y:n.cy,r:n.r}}function uw(e,t){const n=ru(e,t);return[n.cx,n.cy]}const pm=e=>e-ue.pose[0];function Ey(e){const t=pm(e);if(t<=0)return 0;const n=e-(ue.casse-2*$e.souffle.periode);return jo(t/$e.souffle.entree)*.5*(1-Math.cos(2*Math.PI*n/$e.souffle.periode))}function _V(e,t){const n=pm(t),o=n<=0?0:jo(n/$e.murmure.entree);let r=0,s=0,i=0;for(const a of $e.murmure.vagues){const c=a.tour*n+a.ph,u=h0([Math.cos(c),.7*Math.sin(c),.6*Math.sin(c*.7+1)]),f=B1(e,u),d=a.nombre*f-a.allure*n;r+=a.amp*Math.sin(d);const h=$e.murmure.serre*(a.amp/.08)*Math.cos(d);s+=h*(u[0]-f*e[0]),i+=h*(u[1]-f*e[1])}return[r*o,s*o,i*o]}function OV(){return{escortes:[],feuilles:[],miettes:[],choisi:!1,rond:null}}function UV(e,t){const n=zh,o=n.slice(0,e);for(;o.length<e;)o.push(n[t()*n.length|0]);for(let r=o.length-1;r>0;r--){const s=t()*(r+1)|0;[o[r],o[s]]=[o[s],o[r]]}return o}function NV(e,t){const n=ue.escortes,[o,r]=e.p0,s=UV(n,t),i={...ru(e,ue.pose[1]),cx:o,cy:r,r:ue.rayonLache},a=c=>{const u=Ly(c,i).c;return(Math.atan2(u[1]-r,u[0]-o)+Math.PI/2+4*Math.PI)%(2*Math.PI)};return Uv.map((c,u)=>u).sort((c,u)=>a(c)-a(u)).map((c,u)=>({f:c,arrivee:ue.pose[0]+(ue.pose[1]-ue.pose[0])*u/(n-1),col:s[u]}))}function $S(e,t,n,o){const r=pm(o),s=jo((o-t.arrivee)/12),i=.42+.58*D1(So(o,ue.ferme)),a=ky((o-t.arrivee)/$e.nait),c=($e.petale.min+(1-$e.petale.min)*Ey(o))*s,u=qV(t.f,n,s,c,r,s),f=u.bord0.reduce((y,b)=>[y[0]+b[0]/6,y[1]+b[1]/6],[0,0]),[d,h,p]=_V(u.n,o),m=1+($e.souffle.ampl*Ey(o)+d)*s,g=y=>[n.cx+(f[0]-n.cx)*m+(y[0]-f[0])*$e.retrait*i*a+h*s*n.r*n.sx,n.cy+(f[1]-n.cy)*m+(y[1]-f[1])*$e.retrait*i*a+p*s*n.r*n.sy];if(e){const y=jo(r/$e.chaos.entree)*s;u.faces.forEach((b,M)=>{const v=b.n[2]<0,A=t.f*4+M,w=.6*Math.sin(r*(.05+.04*aa(A))+6.28*aa(A+.3))+.4*Math.sin(r*(.11+.05*aa(A+.7))+6.28*aa(A+.9)),L=Math.max(0,w-$e.chaos.seuil)/(1-$e.chaos.seuil)*y*$e.chaos.ecart,E=[(b.pts[0][0]+b.pts[1][0]+b.pts[2][0])/3,(b.pts[0][1]+b.pts[1][1]+b.pts[2][1])/3];let k=E[0]-f[0],P=E[1]-f[1];(M===3||Math.hypot(k,P)<.5)&&(k=f[0]-n.cx,P=f[1]-n.cy);const S=Math.hypot(k,P)||1,T=k/S*L,F=P/S*L;(v?e.dos:e.devant).push({pts:b.pts.flatMap(B=>{const $=g(B);return[$[0]+T,$[1]+F]}),col:t.col,a:Ei(2*a),dos:v})})}return[u.bord[0],u.bord[2],u.bord[4]].map(g)}function QV(e,t,n){const o={dos:[],devant:[]};if(n>=ue.casse||!e.escortes.length)return o;const r=ru(t,n);for(const s of e.escortes)n>=s.arrivee&&$S(o,s,r,n);return o}function jV(e,t,n){const o=ue.casse-1,r=ru(t,o),s=t.touche;e.feuilles=e.escortes.map(i=>{const a=$S(null,i,r,o),c=[(a[0][0]+a[1][0]+a[2][0])/3,(a[0][1]+a[1][1]+a[2][1])/3],u=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(u,f)||1,h=.8+2.2*Math.exp(-d/16),p=Math.hypot(c[0]-r.cx,c[1]-r.cy)||1;return{x:c[0],y:c[1],vx:u/d*h+(c[0]-r.cx)/p*.9+.6+n()*1.4,vy:Math.max(.3,f/d*h+(c[1]-r.cy)/p*.9),loc:a.map(m=>[m[0]-c[0],m[1]-c[1]]),rot:0,vrot:(n()-.5)*.3,flip:0,vflip:(.05+n()*.06)*(n()<.5?-1:1),ampl:10+n()*14,puls:.05+n()*.035,ph:n()*Math.PI*2,vent:.25+n()*.75,col:i.col,teinte:i.col,t:0,spin:0,bascule:0,touche:!1}})}function GV(e){const t=$e.feuille;e.t++;const n=jo(e.t/45),o=e.puls*e.t+e.ph;e.vx*=t.freinX,e.vy=e.vy*t.frein+t.pese,e.x+=e.vx+e.ampl*e.puls*Math.cos(o)*n+e.vent*n,e.y+=e.vy*(1-.35*n*Math.abs(Math.cos(o))),e.rot+=e.vrot*(1-n)+.035*Math.cos(o)*n,e.vrot*=.97,e.flip+=e.vflip;const r=$e.rond;e.rot+=e.spin,e.flip+=e.bascule,e.spin*=r.amortiSpin,e.bascule*=r.amortiBascule}function IS(e){const t=Math.cos(e.flip),n=Math.sign(t||1)*Math.max(.06,Math.abs(t)),o=Math.cos(e.rot),r=Math.sin(e.rot);return e.loc.map(([s,i])=>[e.x+s*n*o-i*r,e.y+s*n*r+i*o])}function zV(e,t){const n=$e.rond;e.touche&&(e.x-=e.vent*jo(e.t/45));const o=IS(e),r=o.length;for(let A=0;A<r;A++){const w=o[A],L=o[(A+1)%r];o.push([(w[0]+L[0])/2,(w[1]+L[1])/2])}let s=0,i=null;for(const A of o){const w=t.r-Math.hypot(A[0]-t.x,A[1]-t.y);w>s&&(s=w,i=A)}if(e.touche=i!==null,!i)return;const a=Math.hypot(i[0]-t.x,i[1]-t.y)||1,c=(i[0]-t.x)/a,u=(i[1]-t.y)/a;e.x+=c*s,e.y+=u*s;const f=e.vx*c+e.vy*u;let d=0;f<0&&(d=-f,e.vx+=d*c,e.vy+=d*u);const h=-u,p=c,m=e.vx*h+e.vy*p,g=-Math.sign(m)*Math.min(Math.abs(m),n.frottement*d);e.vx+=g*h,e.vy+=g*p;const y=i[0]-e.x,b=i[1]-e.y,M=d*c+g*h,v=d*u+g*p;e.spin+=n.rotation*n.spin*(y*v-b*M),e.bascule+=n.rotation*n.bascule*d*(e.vflip<0?-1:1)}function VV(e,t,n,o){const r=pm(n);if(n>=ue.casse||r<=10)return;const s=$e.miette,i=n-(ue.casse-2*$e.souffle.periode);let a=r%s.cadence===0?1:0;if(i%$e.souffle.periode===$e.souffle.periode/2&&(a+=s.auSouffle),!a)return;const c=ru(t,n),u=1+$e.souffle.ampl*Ey(n),f=e.escortes.filter(d=>n>=d.arrivee&&Ly(d.f,c).n[2]>.2);for(let d=0;d<a&&f.length;d++){const h=f[Math.floor(o()*f.length)],p=Ly(h.f,c).pts[Math.floor(o()*3)],m=p[0]-c.cx,g=p[1]-c.cy,y=Math.hypot(m,g)||1;e.miettes.push({x:c.cx+m*u,y:c.cy+g*u,vx:m/y*s.elan*(.5+o()),vy:Math.max(0,g/y*s.elan),s:s.taille[0]+o()*(s.taille[1]-s.taille[0]),rot:o()*Math.PI,spin:(o()-.5)*.2,col:h.col})}}function JV(e,t,n,o,r){Number.isFinite(o)&&VV(e,n,o,r),o===ue.casse&&e.escortes.length&&jV(e,n,r);for(const i of e.feuilles)GV(i),e.rond&&zV(i,e.rond);e.feuilles=e.feuilles.filter(i=>i.y<t.hauteur+12);const s=$e.miette;for(const i of e.miettes)i.vx*=s.frein,i.vy=i.vy*s.frein+s.pese,i.x+=i.vx,i.y+=i.vy,i.rot+=i.spin;e.miettes=e.miettes.filter(i=>i.y<t.hauteur+6)}function WV(e,t){const n=[];for(const o of e.feuilles){const r=IS(o).flat(),s=FV(o.teinte,o.col,jo(o.t/20));n.push({pts:r,col:s,a:Ei((t.hauteur-6-o.y)/40)})}for(const o of e.miettes)n.push({pts:$V(o.x,o.y,o.s,o.rot),col:o.col,a:Ei((t.hauteur-6-o.y)/40)});return n}function HV(e,t,n,o){const r=FS(e,[n.cx,n.cy],[o.cx,o.cy]),s={...n,q:null,peur:0,rieur:0,doute:0,douteY:0};if(t<ue.casse){if([s.cx,s.cy]=uw(r,t),s.queue=.6*Math.sin(t*.2),s.reg=t<ue.ferme[0]?[Math.cos(t*.11)*.8,-.5+.3*Math.sin(t*.07)]:t<ue.monte[0]?[0,0]:[-.3,-.9],s.peur=t<ue.monte[0]?.35*So(t,[0,ue.ferme[1]]):0,t>=ue.monte[0]&&t<ue.arret[0]&&(s.rieur=.6*Math.sin(Math.PI*So(t,[ue.monte[0],ue.arret[0]]))),t>=ue.arret[0]&&(s.reg=[0,-1],s.queue=0),t>=ue.elan[0]){const b=D1(So(t,ue.elan));s.th=n.th+S2(n.th,r.thTouche)*b,s.reg=[r.dir[0]*.6,r.dir[1]*.6];const M=Math.cos(s.th),v=Math.sin(s.th),A=[s.cx-8*M,s.cy-8*v],w=[A[0]-M*4*b-v*6*b,A[1]-v*4*b+M*6*b];let L=w;if(t>=ue.touche[0]){const E=ky(So(t+1,ue.touche));L=[w[0]+(r.touche[0]-w[0])*E,w[1]+(r.touche[1]-w[1])*E],s.reg=[r.dir[0],r.dir[1]]}t>=ue.touche[1]&&(s.peur=.6*jo(So(t,[ue.touche[1],ue.casse]))),s.q={libre:!0,K:L,R:2.6,pas:3.2,tours:2.5,ext:1,extTours:0,ondule:0,ph:0}}return s}const{K0:i}=e,a=Math.hypot(o.cx-i[0],o.cy-i[1]),c=Math.atan2(o.cx-i[0],o.cy-i[1]),u=uw(r,ue.casse),f=ue.lance[1]-ue.casse,d=ue.casse+f,h=[u[0],u[1]+$e.pese/2*f*f],p=b=>r.thTouche+S2(r.thTouche,Math.PI/2)*(1-.88**b),m={...o,q:null,doute:0,douteY:0,tete:0};if(t<d){const b=t-ue.casse;m.cx=u[0],m.cy=u[1]+$e.pese/2*b*b,m.th=p(b),m.sx=1,m.sy=1}else{const b=t-d,M=Math.hypot(h[0]-i[0],h[1]-i[1]),v=Math.max(1,M-a),A=(M-a)*Math.cos(.45*b)*Math.exp(-b/7),w=Math.atan2(h[0]-i[0],h[1]-i[1]),L=Math.exp(-b/14);let E=c+L*((w-c)*Math.cos(.24*b)+.22*Math.sin(.24*b));const k=D1(So(t,ue.raccord));E+=(c-E)*k;const P=a+A*(1-k);m.cx=i[0]+P*Math.sin(E),m.cy=i[1]+P*Math.cos(E);const S=Math.PI/2-E;m.th=S+S2(S,p(f))*.65**b;const T=A*(1-k)/v;m.sx=1+.1*Math.max(0,T)-.05*Math.max(0,-T),m.sy=1-.06*Math.max(0,T)+.04*Math.max(0,-T)}const g={...o.q};if(t<ue.lance[1]){const b=ky(So(t+1,ue.lance));g.libre=!0,g.K=[r.touche[0]+(i[0]-r.touche[0])*b,r.touche[1]+(i[1]-r.touche[1])*b],g.ondule=1.5}else g.K=i,g.libre=!1,g.extTours=jo(So(t,ue.enroule)),g.ondule=t>=d?0:1.2;g.ext=1,m.q=g;const y=t>=d?t-d:-1;return m.peur=y<0?1:1-jo(y/16),m.reg=y<0?[0,-1]:y<18?[0,0]:o.reg,m.rieur=y>=6&&y<30?.6*Math.sin(Math.PI*(y-6)/24):0,m.oG=1,m.oD=1,m}const af=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),it=(e,t,n)=>e+(t-e)*n,pt=e=>{const t=af(e);return t*t*(3-2*t)},At=(e,t,n)=>e<=t||e>=n?0:Math.sin(Math.PI*(e-t)/(n-t)),Oc=(e,t,n=10)=>e<=0||e>=t?0:Math.min(pt(e/n),pt((t-e)/n)),fw=e=>e>=0&&e<9?Math.abs(e-4.5)/4.5:1,YV=e=>Math.min(fw((e%197+197)%197),fw((e%431+431)%431-14)),mm=(e,t)=>{const n=Math.hypot(e,t)||1;return[e/n,t/n]};function qS(e,t,n,o,r){const s=1-r;return[s*s*s*e[0]+3*s*s*r*t[0]+3*s*r*r*n[0]+r*r*r*o[0],s*s*s*e[1]+3*s*s*r*t[1]+3*s*r*r*n[1]+r*r*r*o[1]]}function _S(e,t,n,o,r){const s=1-r;return[3*s*s*(t[0]-e[0])+6*s*r*(n[0]-t[0])+3*r*r*(o[0]-n[0]),3*s*s*(t[1]-e[1])+6*s*r*(n[1]-t[1])+3*r*r*(o[1]-n[1])]}function dw(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const Mu=3,wu=20,R1=3.5,XV=Jn.debut,KV=Jn.arrivee,ls=Jn.vitrail.debut,cf=ls+Jn.vitrail.duree,ZV=128,OS=e=>e>=cf?e-(cf-ZV):e,Nv=e=>e>=ls&&e<cf;function gm(){return{cx:0,cy:0,th:0,sx:1,sy:1,queue:0,oG:1,oD:1,peur:0,rieur:0,reg:[1,0],tete:0,q:null,doute:0,douteY:0}}function Do(e,t={}){return{libre:!1,K:e,R:2.1,pas:3.2,tours:R1,ext:1,extTours:1,ondule:0,ph:0,...t}}function $s(e,t,n,o,r=0){e.cx=t[0]+o*Math.sin(n),e.cy=t[1]+o*Math.cos(n),e.th=Math.PI/2-n+r}function lf(e,t){if(Nv(t))return HV(e,t-ls,lf(e,ls-1),lf(e,cf));const n=OS(t),o=gm(),{F:r,K0:s,tige:i}=e;if(n<56)return o.cx=r[0],o.cy=r[1],o.queue=1.5*Math.sin(n*.5),o;if(n<180){const f=n-128,d=.5*Math.exp(-f/24)*Math.cos(.17*f),h=At(f,0,10);return $s(o,s,d,it(24,i,pt(f/30))-3*h),o.sx=1-.16*h,o.sy=1+.1*h,o.q=Do(s,{tours:2.5,R:2.6-.5*At(f,0,12)}),o.peur=.3*(1-pt(f/30)),o.reg=mm(-Math.sin(d)*3+1,.6),o}if(n<200){const f=n-180,d=Oc(f,20,6);return $s(o,s,.5*Math.exp(-52/24)*Math.cos(.17*52)*(1-pt(f/10)),i),o.sx=1+.04*d,o.sy=1+.03*d,o.q=Do(s,{tours:2.5,R:2.6}),o.reg=f<6?[.97,.25]:[0,0],o.rieur=f>=7&&f<18?1:0,o}if(n<214){const f=n-200,d=pt(f/14);return $s(o,s,.05*Math.sin(f*1.3)*d,i+3*d),o.q=Do(s,{tours:it(2.5,.6,d),R:2.6+2.2*d,ondule:.8*d}),o.peur=f<5?0:.85*pt((f-5)/4),o.reg=f<5?[0,0]:[0,-1],o}const a=[s[0],s[1]+i+3],c=i+3+31;if(n<228){const f=n-214;o.cx=a[0]+1.5*Math.sin(f*.6),o.cy=a[1]+.5*.32*f*f,o.th=Math.PI/2+.15*Math.sin(f*.7),o.peur=.9,o.reg=[0,-1];const d=[o.cx-8*Math.cos(o.th),o.cy-8*Math.sin(o.th)],h=[d[0]+6*Math.sin(f*.9),d[1]-22+3*Math.cos(f*1.3)],p=pt((f-9)/5);return o.q={...Do([it(h[0],s[0],p),it(h[1],s[1],p)]),libre:!0,ondule:2*(1-p)},o}if(n<266){const f=n-228;let d;if(f<5)d=c+8*Math.sin(Math.PI/2*(f/5));else{const p=f-5;d=c-4+12*Math.exp(-p/9)*Math.cos(.33*p)}$s(o,s,.1*Math.sin(f*.2)*Math.exp(-f/20),d);const h=f>=5?Math.max(0,Math.cos(.33*(f-5)))*Math.exp(-(f-5)/9):0;return o.sx=1+.08*h,o.sy=1-.05*h,o.q=Do(s,{tours:1.5,extTours:pt(f/6),R:2.4}),o.peur=it(.9,.2,pt(f/22)),o.reg=[0,-1],o.oG=1-.95*At(f,26,33),o.oD=1-.95*At(f,29,36),o}if(n<266+Mu*wu){const f=n-266,d=Math.floor(f/wu),h=f%wu/wu,p=d%2?1:-1,m=c-4,g=(m-i)/Mu,y=(R1-1.5)/Mu,b=pt(h/.6),M=m-g*(d+b);$s(o,s,p*.12*Math.sin(Math.PI*h),M,p*.08*Math.sin(Math.PI*h));const v=At(h,.6,1);return o.sx=1-.06*v,o.sy=1+.04*v,o.q=Do(s,{tours:1.5+y*(d+b),R:it(2.4,2.1,(d+b)/Mu)}),o.tete=-p*2.2*Math.sin(Math.PI*h),o.reg=[0,-1],o}const u=n-(266+Mu*wu);return $s(o,s,0,i),o.sx=1+.04*At(u,0,6)-.05*At(u,6,14),o.sy=o.sx,o.oG=o.oD=1-.95*At(u,1,14),o.q=Do(s),o.reg=[0,0],o}function eJ(e,{reduit:t=!1,graine:n=Math.random()*2**31|0}={}){const o=dw(n),r={geo:e,reduit:t,mode:t?"vie":"arrivee",t:XV,v:0,pose:gm(),fumee:[],rnd:o,vitrail:OV(),chemin:null,rndVerre:dw(n^625341585),reactions:[],decisif:0,decisifOn:!1,decisifDepuis:0,content:!1,desserres:[],inclins:[],coupsDOeil:[],prochainDesserre:600+o()*500,prochainIncline:200+o()*200,prochainCoupDOeil:360+o()*360,geste:null,gesteDepuis:-1/0,regard:[0,0],attente:-1,retourU:0,retourF:e.F,retourDepart:{cx:0,cy:0,th:0,K:null}};return r.pose=Uc(r),r}function tJ(e){for(let t=e.reactions.length-1;t>=0;t--){const n=e.reactions[t],o=e.v-n.v0;if(n.type==="victoire"&&o<110)return e.geo.centre;if(n.type==="echec"&&o<120)return o>=24&&o<112?"joueur":e.geo.centre;if(n.cible&&o<80)return n.cible}return e.coupsDOeil.some(t=>e.v-t>=0&&e.v-t<20)?"joueur":!e.decisifOn&&e.geste&&e.v-e.gesteDepuis<Jn.suitGeste?e.geste:e.geo.centre}function nJ(e){let t=0;for(const n of e.inclins)t+=n.a*Oc(e.v-n.v0,n.d,10);return t}function US(e){return{bond:52,petards:56,sursaut:90,penche:80,victoire:110,echec:120}[e]}function oJ(e){const t=gm(),{v:n,geo:o}=e,r=o.K0;if(t.oG=t.oD=YV(n),t.reg=e.regard,e.reduit)return $s(t,r,0,o.tige),t.q=Do(r,{tours:R1}),t.rieur=e.content||e.reactions.some(g=>rJ(g,n))?1:0,t;const s=Math.sin(n*2*Math.PI/80);let i=.035*Math.sin(n*.045),a=nJ(e),c=o.tige,u=2.1,f=R1,d=0;t.sx=1+.03*s,t.sy=1-.03*s;let h=0,p=0;for(const g of e.desserres){const y=At(n-g.v0,0,16);i+=.04*g.cote*y,c+=2*y,u+=.5*y}for(const g of e.reactions){const y=n-g.v0;if(!(y<0)){if(g.type==="bond"&&y<52){if(y<6){const b=pt(y/6);c+=2.5*b,t.sx*=1+.06*b}else if(y<28){const b=(y-6)/22;c+=-12*Math.sin(Math.PI*b)+2.5*(1-pt(b*4)),t.sx*=1+.07*Math.sin(Math.PI*b)}else if(y<38){const b=At(y,28,38);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b}y>=6&&y<46&&(t.rieur=1),d+=1.2*Math.sin(y*.5)*(1-y/52)}else if(g.type==="petards"&&y<56){const b=Math.abs(Math.sin(y*.33));i+=.12*Math.sin(y*.33)*(1-y/56),t.sy*=1+.05*b,y<50&&(t.rieur=1)}else if(g.type==="sursaut"&&y<90){y<50&&(i-=.5*Math.sin(y*.17)*Math.exp(-y/16)*af(y/2)),c+=2*At(y,0,8),t.peur=Math.max(t.peur,.75*af(y/2)*(1-pt((y-4)/18))),u-=.3*At(y,2,22);const b=Oc(y-22,66,14);a-=.26*b,t.oD=Math.min(t.oD,it(1,.58,b));const M=y-26;M>=0&&M<50&&(t.doute=.55*Oc(M,50,8),t.douteY=2*pt(M/12))}else if(g.type==="penche"&&y<80){const b=Oc(y,76,16);a+=.22*b;const M=At(y,32,54);t.oG=Math.min(t.oG,1-.95*M),t.oD=Math.min(t.oD,1-.95*M)}else if(g.type==="victoire"&&y<110){y>=10&&y<34&&(c-=12*Math.sin(Math.PI*(y-10)/24)),y>=40&&y<68&&(c-=16*Math.sin(Math.PI*(y-40)/28));const b=At(y,34,42)+At(y,68,76);c+=3*b,t.sx*=1+.08*b,t.sy*=1-.05*b,i+=.1*Math.sin(y*.2)*(1-y/110),y>=10&&(t.rieur=1),t.sy*=1+.07*Oc(y-76,30,8),d+=1.5*Math.sin(y*.5)}else if(g.type==="echec"&&y<120){const b=At(y,0,26);c+=2*b,t.sy*=1-.04*b,t.oG=Math.min(t.oG,1-.35*b),t.oD=Math.min(t.oD,1-.35*b),a+=.12*(At(y,34,52)+At(y,56,74)),y>=78&&y<114&&(t.rieur=1)}}}const m=pt(e.decisif);if(m>0){i+=.18*m,c-=5*m,u=it(u,1.8,m),f+=.8*m,t.sx=it(t.sx,.965,m),t.sy=it(t.sy,1.02,m),t.oG=it(t.oG,.72,m),t.oD=it(t.oD,.72,m);const g=n-e.decisifDepuis;e.decisifOn&&g>60&&(h+=.35*Math.sin(g*2.1)*m,p+=.25*Math.sin(g*2.7)*m)}return e.content&&t.rieur===0&&!e.reactions.some(g=>n-g.v0<US(g.type))&&(t.rieur=1),$s(t,r,i,c,a),t.cx+=h,t.cy+=p,t.q=Do(r,{R:u,tours:f,ondule:d,ph:n*.25}),t}function rJ(e,t){const n=t-e.v0;return e.type==="bond"?n>=6&&n<46:e.type==="petards"?n>=0&&n<50:e.type==="victoire"?n>=10:e.type==="echec"?n>=78&&n<114:!1}function sJ(e){const t=gm(),n=e.retourU,o=e.retourF,r=e.retourDepart,s=r.K,i=[r.cx,r.cy-4];if(n<8){const a=pt(n/8);return t.cx=it(r.cx,i[0],a),t.cy=it(r.cy,i[1],a),t.th=it(r.th,Math.PI/2,a),t.sx=1-.1*a,t.sy=1+.05*a,s&&(t.q=Do(s)),t.reg=mm(o[0]-t.cx,o[1]-t.cy),t}if(n<Jn.retour){const a=[i[0]+28,i[1]+24],c=[o[0]-50,o[1]-30],u=pt((n-8)/48),f=qS(i,a,c,o,u),d=_S(i,a,c,o,Math.min(.999,Math.max(.001,u))),h=Math.atan2(d[1],d[0]);t.cx=f[0],t.cy=f[1],t.th=it(it(Math.PI/2,h,pt((n-8)/10)),0,pt((u-.75)/.25));const p=At(n,8,16);t.sx=1+.1*p,t.sy=1-.05*p;const m=1-pt((n-10)/16);return s&&m>0&&(t.q=Do(s,{ext:m,ondule:2})),t.queue=.8*Math.sin(n*.4),t.reg=[Math.cos(h),Math.sin(h)],t}return t.cx=o[0],t.cy=o[1],t.reg=[1,0],t}function Uc(e){if(e.mode==="arrivee"){const t=lf(e.geo,e.t);return t.q&&(t.q.ph=e.t*.25),t}return e.mode==="retour"||e.mode==="fini"?sJ(e):oJ(e)}function di(e,[t,n],o,r,s={}){e.reduit||e.fumee.push({x:t,y:n,vx:o,vy:r,u:0,vie:s.vie??30,r0:s.r0??3,a:s.a??.4,g:s.g??2})}const Sy=e=>[e.cx-12*Math.cos(e.th),e.cy-12*Math.sin(e.th)];function ba(e,t=.3){return(e.rnd()-.5)*2*t}function vh(e,t,n,o){di(e,[t.cx+ba(e,3),t.cy+12],n+ba(e),o+ba(e),{vie:20,r0:2.2,a:.32})}function hw(e,t,n,o){for(let r=0;r<n;r++){const s=r/n*2*Math.PI+e.rnd();di(e,[t.cx+Math.cos(s)*11,t.cy+Math.sin(s)*11],Math.cos(s)*1.3,Math.sin(s)*1.3,o)}}function iJ(e,t){if(e.t<ls&&e.t%3===0){const o=Sy(t);di(e,[o[0],o[1]+ba(e,1.5)],-.5,0)}if(Nv(e.t))return;const n=OS(e.t);n===150&&di(e,[t.cx+10,t.cy],1,.1,{vie:18,r0:1.8,a:.28}),n>=215&&n<230&&(n-215)%3===0&&vh(e,t,0,1.3),(n===328||n===332||n===336)&&di(e,[t.cx+1,t.cy+12],.25,.45,{vie:22,r0:1.2,a:.3,g:1.5})}function aJ(e,t){for(const n of e.reactions){const o=e.v-n.v0;n.type==="bond"&&o>=7&&o<10?vh(e,t,.2,1):n.type==="petards"&&(o===2||o===13||o===24)?hw(e,t,6,{vie:16,r0:1.6,a:.32,g:1.6}):n.type==="sursaut"&&o>=0&&o<2?vh(e,t,.5,1):n.type==="victoire"?((o>=11&&o<14||o>=41&&o<44)&&vh(e,t,.2,1),o===76&&hw(e,t,8,{vie:22,r0:1.8,a:.32})):n.type==="echec"&&(o===44||o===80)&&di(e,[t.cx+9,t.cy+2],.12,-.3,{vie:56,r0:2.2,a:.28,g:3})}}function cJ(e,t){const n=e.retourU;if(n>=9&&n<13&&di(e,Sy(t),-1.3*Math.cos(t.th)+ba(e),-1.3*Math.sin(t.th)+ba(e),{vie:22,r0:2.4,a:.34}),n>=15&&(n-15)%3===0){const o=Sy(t);di(e,[o[0],o[1]+ba(e,1.5)],-.6,0)}}function pw(e){if(e.reduit)return;const t=e.mode==="arrivee"?e.t-ls:1/0;if(t===0&&!e.vitrail.choisi){const n=lf(e.geo,ls-1),o=lf(e.geo,cf);e.chemin=FS(e.geo,[n.cx,n.cy],[o.cx,o.cy]),e.vitrail.escortes=NV(e.chemin,e.rndVerre),e.vitrail.choisi=!0}!e.vitrail.choisi||!e.chemin||JV(e.vitrail,e.geo,e.chemin,t,e.rndVerre)}function lJ(e){e.v++;const t=e.v;e.reduit||(t>=e.prochainDesserre&&(e.desserres.push({v0:t,cote:e.rnd()<.5?-1:1}),e.prochainDesserre=t+600+e.rnd()*500),t>=e.prochainIncline&&(e.inclins.push({v0:t,d:30+e.rnd()*30,a:(e.rnd()<.5?-1:1)*(.06+e.rnd()*.08)}),e.prochainIncline=t+240+e.rnd()*300)),t>=e.prochainCoupDOeil&&(e.coupsDOeil.push(t),e.prochainCoupDOeil=t+360+e.rnd()*360),e.desserres=e.desserres.filter(s=>t-s.v0<16),e.inclins=e.inclins.filter(s=>t-s.v0<s.d),e.coupsDOeil=e.coupsDOeil.filter(s=>t-s<20),e.reactions=e.reactions.filter(s=>t-s.v0<US(s.type)),e.decisif=e.decisifOn?Math.min(1,e.decisif+1/24):Math.max(0,e.decisif-1/10);const n=tJ(e),o=e.pose,r=n==="joueur"?[0,0]:mm(n[0]-o.cx,n[1]-o.cy);e.regard=[it(e.regard[0],r[0],.3),it(e.regard[1],r[1],.3)]}function uJ(e){if(e.reduit||e.mode!=="arrivee"||!e.chemin)return null;const t=e.t-ls;if(t<Jn.vitrail.ferme[1])return null;const n=lw(e.chemin,t);if(!n)return null;const o=lw(e.chemin,t-1)??n;return{...n,vx:n.x-o.x,vy:n.y-o.y,dr:n.r-o.r}}function fJ(e){for(const t of e.fumee)t.u++;e.fumee=e.fumee.filter(t=>t.u<t.vie),e.mode!=="arrivee"&&pw(e),e.mode!=="fini"&&(e.mode==="arrivee"?(e.t++,e.t>=KV?(e.mode="vie",e.regard=[0,0],e.pose=Uc(e)):(e.pose=Uc(e),iJ(e,e.pose)),pw(e)):e.mode==="vie"?(lJ(e),e.pose=Uc(e),aJ(e,e.pose)):(e.retourU++,e.retourU>=Jn.retour&&(e.mode="fini"),e.pose=Uc(e),e.mode==="retour"&&cJ(e,e.pose)),(e.mode==="vie"||e.mode==="arrivee")&&e.attente>=0&&(e.attente===0?(e.attente=-1,NS(e)):e.attente--))}function NS(e){const t=e.pose;e.retourDepart={cx:t.cx,cy:t.cy,th:t.th,K:t.q&&!t.q.libre?t.q.K:null},e.mode=e.reduit?"fini":"retour",e.retourU=0,e.pose=Uc(e)}function dJ(e,t,n=null){if(e.mode==="retour"||e.mode==="fini")return;const o=e.v+(e.mode==="arrivee"?0:1);if(t==="chrono-bas"){e.decisifOn||(e.decisifDepuis=o),e.decisifOn=!0;return}if(t==="chrono-repris"){e.decisifOn=!1;return}if(e.mode==="arrivee"&&t!=="gagne"&&t!=="perdu")return;if(t==="gagne"||t==="perdu"){e.decisifOn=!1,e.reactions=[],e.content=t==="gagne",e.reactions.push({type:t==="gagne"?"victoire":"echec",v0:o,cible:null});return}const r=t==="manche-gagnee"?e.rnd()<.5?"bond":"petards":e.rnd()<.5?"sursaut":"penche";e.reactions.push({type:r,v0:o,cible:n})}function QS(e,t){e.geste=t,e.gesteDepuis=e.v}function hJ(e,t,n){if(e.mode==="retour"||e.mode==="fini")return;e.retourF=t;const o=Math.round(n)-Jn.retour-1;o<0?NS(e):e.attente=o}function pJ(e,t){const n=1+.75*t.peur,o=1.6*t.peur,r=1.5*(1-.3*t.peur),s=1+1.6*t.peur;for(const i of[-1,1]){const a=i<0?t.oG:t.oD;e.save(),e.translate(2+.8*o,i*(5+o)),e.scale(1/t.sx,1/t.sy),e.rotate(-t.th),e.translate(t.tete,0),t.rieur>.5?(e.strokeStyle=et,e.lineWidth=1.1,e.lineCap="round",e.beginPath(),e.moveTo(-2.8,1.2),e.lineTo(0,-1.3),e.lineTo(2.8,1.2),e.stroke()):a>.15?(e.fillStyle=et,e.beginPath(),e.ellipse(0,0,3.5*n,3.5*n*a,0,0,7),e.fill(),t.peur>.05&&(e.strokeStyle=J,e.lineWidth=.4,e.stroke()),e.fillStyle=J,e.beginPath(),e.ellipse(t.reg[0]*s,t.reg[1]*s*a,r,r*a,0,0,7),e.fill()):(e.strokeStyle=et,e.lineWidth=1,e.beginPath(),e.moveTo(-3*n,0),e.lineTo(3*n,0),e.stroke()),e.restore()}}function mJ(e,t){e.save(),e.translate(t.cx,t.cy),e.rotate(t.th),e.scale(t.sx,t.sy),e.fillStyle=J,qp(e,t.queue),e.fill(),pJ(e,t),e.restore()}function gJ(e,t,n){const o=t.q;if(!o)return;const r=Math.cos(t.th),s=Math.sin(t.th),i=[t.cx-8*r*t.sx,t.cy-8*s*t.sx],a=o.K,c=Math.hypot(a[0]-i[0],a[1]-i[1]),u=[i[0]-r*c*.45,i[1]-s*c*.45],f=o.libre?[a[0],a[1]+c*.3]:[a[0],a[1]+c*.45],d=[],h=18;for(let M=0;M<=h;M++){const v=M/h,A=qS(i,u,f,a,v),w=_S(i,u,f,a,Math.min(.999,Math.max(.001,v))),L=mm(-w[1],w[0]),E=o.ondule*Math.sin(Math.PI*v)*Math.sin(v*7-o.ph);d.push({x:A[0]+L[0]*E,y:A[1]+L[1]*E,devant:!0,helice:!1})}if(!o.libre){const M=Math.round(o.tours*24*o.extTours);for(let v=1;v<=M;v++){const A=v/24;d.push({x:a[0]+o.pas*A,y:a[1]+o.R*Math.sin(2*Math.PI*A),devant:Math.cos(2*Math.PI*A)>=0,helice:!0})}}const p=Math.max(2,Math.round(o.ext*d.length)),m=o.libre?h+1:h+1+Math.round(o.tours*24),g=af(1-(c-13)/60,.55,1),y=M=>d[M].helice?it(1.3,2.4,af((m-1-M)/10)):it(3,2.4,M/h)*it(1,g,Math.sin(Math.PI*M/h)),b=(M,v,A)=>{const w=d[M-1],L=d[M];e.strokeStyle=A,e.lineWidth=v,e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(L.x,L.y),e.stroke()};e.lineCap="round";for(let M=1;M<p;M++){const v=d[M];v.helice&&v.devant||b(M,y(M),J)}if(p>h+1){const M=d[p-1].x+2;e.lineCap="butt";const v=`rgb(${Ar().join(",")})`;e.strokeStyle=v,e.lineWidth=3.6,e.beginPath(),e.moveTo(a[0]+1.5,n),e.lineTo(M,n),e.stroke(),e.strokeStyle=J,e.lineWidth=1.5,e.beginPath(),e.moveTo(a[0],n),e.lineTo(M+4,n),e.stroke(),e.lineCap="round";for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A)+1,v);for(let A=h+1;A<p;A++)d[A].devant&&b(A,y(A),J)}}function yJ(e,t){e.fillStyle=Ye;for(const n of t.fumee){const o=n.u/n.vie;e.globalAlpha=(1-o)*n.a,e.beginPath(),e.arc(n.x+n.vx*n.u*(1-.4*o),n.y+n.vy*n.u*(1-.4*o),n.r0+o*n.g,0,7),e.fill()}e.globalAlpha=1}function bJ(e,t){t.doute<=0||(e.globalAlpha=t.doute,e.fillStyle=J,e.font="600 9px ui-monospace, SFMono-Regular, Menlo, monospace",e.textBaseline="middle",e.textAlign="left",e.fillText("?",t.cx+12,t.cy-4-t.douteY),e.globalAlpha=1)}function P2(e,t,n=1){if(!(t.a<=0||t.pts.length<6)){e.beginPath(),e.moveTo(t.pts[0],t.pts[1]);for(let o=2;o<t.pts.length;o+=2)e.lineTo(t.pts[o],t.pts[o+1]);e.closePath(),e.globalAlpha=Math.min(1,t.a)*n,e.fillStyle=Bx(t.col),e.fill(),e.globalAlpha=1}}function xJ(e,t){const n=t.pose;yJ(e,t);const o=t.mode==="arrivee"&&Nv(t.t)&&t.chemin?QV(t.vitrail,t.chemin,t.t-ls):null;if(o)for(const r of o.dos)P2(e,r);if(gJ(e,n,t.geo.K0[1]),mJ(e,n),bJ(e,n),o)for(const r of o.devant)P2(e,r,z6.devant);for(const r of WV(t.vitrail,t.geo))P2(e,r)}const Zs=16,vJ=30,jS=e=>Math.max(Zs,Math.min(vJ,Math.floor(e)));let Jt=null,wt=null,ei=null,Py=null,Ty=[0,0];function MJ(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ad(){for(const e of Array.from(document.querySelectorAll(".g-cadre"))){const t=e.getBoundingClientRect();if(t.width>0&&t.height>0)return{cadre:e,r:t}}return null}function GS(){const e=D("tawCanvas"),t=e?.closest(".g-cadre");if(e&&t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(n.width>0&&o.width>0)return[n.left-o.left,n.top-o.top]}return[1.5,1.5]}function wJ(){const e=ad();return e?{w:e.r.width,h:e.r.height}:{w:l.width+3,h:l.height+3}}function zS(e,t){const n=ad();if(!n)return null;const{r:o}=n;return e<o.left||e>o.right||t<o.top||t>o.bottom?null:[e-o.left,t-o.top]}function VS(e){if(!e)return null;const t=e.getBoundingClientRect();return t.width>0?zS(t.left+t.width/2,t.top+t.height/2):null}function F1(e){if(!Jt||e.type==="pointermove"&&e.pointerType!=="mouse")return;const t=zS(e.clientX,e.clientY);t&&QS(Jt,t)}function JS(){if(!Jt)return;const e=VS(document.activeElement);e&&QS(Jt,e)}function AJ(e){Jt&&dJ(Jt,e.signal,VS(e.cible))}function CJ(e){if(!wt||!ei)return;const t=Math.max(1,Math.min(3,window.devicePixelRatio||1)),n=jS(e.top),o=Math.round(e.width+2*Zs),r=Math.round(e.height+Zs+n),s=`${e.left-Zs}px`,i=`${e.top-n}px`;wt.style.left!==s&&(wt.style.left=s),wt.style.top!==i&&(wt.style.top=i),(wt.width!==Math.round(o*t)||wt.height!==Math.round(r*t))&&(wt.width=Math.round(o*t),wt.height=Math.round(r*t),wt.style.width=`${o}px`,wt.style.height=`${r}px`),ei.setTransform(t,0,0,t,t*Zs,t*n)}function kJ(){const e=Jt;if(!e)return;const t=ad();if(e.mode==="fini"&&(l.spectateur=!1,l.phase==="play")){su();return}if(ei&&wt){const n=t?.r??{left:0,top:0,width:l.width+3,height:l.height+3};CJ(n);const o=jS(n.top);ei.clearRect(-Zs,-o,n.width+2*Zs,n.height+Zs+o),xJ(ei,e),Dx(ei)}}function LJ(){const e=D("tiJouer");if(!e?.classList.contains("on")||e.classList.contains("fold"))return null;const t=ad(),n=e.getBoundingClientRect();return!t||!(n.width>0)?null:{x:n.left+n.width/2-t.r.left,y:n.top+n.height/2-t.r.top,r:n.width/2}}const WS=Fi({step(){Jt&&(Jt.vitrail.rond=Jt.vitrail.feuilles.length?LJ():null,fJ(Jt))},draw:kJ});function EJ(){const e=Jt?uJ(Jt):null;return e?{...e,x:e.x-Ty[0],y:e.y-Ty[1]}:null}function SJ(e,t){su();const[n,o]=GS();Ty=[n,o];const{w:r,h:s}=wJ(),i=Zl()?Jn.coinTel:Jn.coin,a=ad()?.r.top??125;Jt=eJ({F:[e+n,t+o],K0:[i,.75],tige:Jn.tige,centre:[r/2,s/2],largeur:r,hauteur:s,haut:a},{reduit:MJ()}),l.spectateur=!0,wt=document.createElement("canvas"),wt.className="zspectateur",wt.setAttribute("aria-hidden","true"),document.body.appendChild(wt),ei=wt.getContext("2d"),Py=K.ecouter(AJ),document.addEventListener("pointerdown",F1,{capture:!0,passive:!0}),document.addEventListener("pointermove",F1,{capture:!0,passive:!0}),document.addEventListener("keydown",JS,{capture:!0}),WS.start()}function PJ(e,t,n){if(!Jt)return;if(!(n>0)){su();return}const[o,r]=GS();hJ(Jt,[e+o,t+r],n/1e3*60)}function su(){WS.stop(),Py?.(),Py=null,document.removeEventListener("pointerdown",F1,{capture:!0}),document.removeEventListener("pointermove",F1,{capture:!0}),document.removeEventListener("keydown",JS,{capture:!0}),wt?.remove(),wt=null,ei=null,Jt=null,l.spectateur=!1}const tn=KD;function mw(e){return e.detour??={ox:0,oy:0,or:0,bx:0,by:0,bs:0},e.detour}const T2=e=>Math.abs(e)<.001?0:e;function D2(e){const t=e.detour;t&&(e.x+=t.bx,e.y+=t.by,e.rot+=t.bs,t.bx=T2(t.bx*tn.amorti),t.by=T2(t.by*tn.amorti),t.bs=T2(t.bs*tn.amorti))}function TJ(e,t){const n=e.detour;n&&(n.ox+=n.bx,n.oy+=n.by,n.or+=n.bs,n.bx*=tn.amorti,n.by*=tn.amorti,n.bs*=tn.amorti,e.x+=n.ox*t,e.y+=n.oy*t,e.rot+=n.or*t)}function DJ(e,t,n,o,r,s){const i=Math.min(1,s*s/(r*r)),a=n*n-o*o,c=2*n*o;let u=-i*(e*a+t*c),f=-i*(e*c-t*a);const d=-o,h=n,p=e*d+t*h,m=e*n+t*o,g=p===0?1:Math.sign(p);return u+=d*g*tn.biais*Math.abs(m)*i,f+=h*g*tn.biais*Math.abs(m)*i,[u,f]}function BJ(e,t,n){for(const o of e){if((o.a??1)<.05)continue;const r=n(o);if(r!==null&&r<tn.arcMin)continue;const s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i)||.001,c=t.r+tn.epaisseur+o.s*.5;if(a>=c+tn.portee)continue;const u=s/a,f=i/a,d=(o.px===void 0?0:o.x-o.px)-t.vx-u*t.dr,h=(o.py===void 0?0:o.y-o.py)-t.vy-f*t.dr;if(d*u+h*f<0){const[p,m]=DJ(d,h,u,f,a,c),g=mw(o);g.bx+=p*tn.prise,g.by+=m*tn.prise,g.bs+=z((p*-f+m*u)*tn.prise*tn.tour*.02,-.08,.08)}if(a<c){const p=Math.min(tn.sortieMax,c-a);if(r!==null){const m=mw(o);m.ox+=u*p/r,m.oy+=f*p/r}o.x+=u*p,o.y+=f*p}}}const uf=e=>{const t=z(e,0,1);return t*t*(3-2*t)},Dy=e=>1-(1-z(e,0,1))**3;function RJ(e,t){const n=z(e,0,1)-1;return 1+(t+1)*n*n*n+t*n*n}const HS=2.5*cn.depassement;function FJ(e,t,n){const o=Math.abs(e)/Math.max(1,t)+(n-.5)*.12;return Math.round(cn.etalement*z(o,0,1))}function $J(e){const t=cn.elan*cn.trajet/(3+HS),n=e.x+e.vx*t,o=e.y+e.vy*t,r=e.tx??e.x,s=e.ty??e.y;e.arc={x0:e.x,y0:e.y,c1x:n,c1y:o,c2x:n+(r-n)*.6,c2y:o+(s-o)*.6,r0:e.rot,s0:e.s}}function IJ(e,t,n){const o=e.arc;if(!o)return;const r=z(t/cn.trajet,0,1),s=RJ(r,HS),i=1-s,a=e.tx??o.x0,c=e.ty??o.y0;e.x=i*i*i*o.x0+3*i*i*s*o.c1x+3*i*s*s*o.c2x+s*s*s*a,e.y=i*i*i*o.y0+3*i*i*s*o.c1y+3*i*s*s*o.c2y+s*s*s*c,e.s=o.s0+(n-o.s0)*Dy(r);const u=o.r0+(e.spin??.08)*cn.trajet*.6*Dy(r),f=Math.round(u/(Math.PI/2))*(Math.PI/2);e.rot=u+(f-u)*uf((r-.6)/.4)}function YS(e){return 1-uf(e/cn.trajet)}function By(e){const t=(e+3)/cn.diffusion;return t<=0?{rayon:0,pigment:0,eclat:1}:{rayon:cn.tache*Dy(t),pigment:cn.pigment*.32*(1-uf(t*.9-.1)),eclat:1-uf(t*1.5)}}const XS=e=>e+cn.diffusion;function qJ(e,t){const n=cn.diffusion*.35;return uf((e-(t-n))/n)}function _J(e){const t=e/cn.bondPas;return t<=0||t>=1?1:1+cn.bond*.07*Math.sin(Math.PI*t)*(1-t*.3)}let An=[],Zi=null,p0=null;function OJ(){const e=new URLSearchParams(location.search).get("defi");return fl.find(t=>t===e)??null}function Sie(e){p0=e}function KS(){An=[],Zi=null,p0=OJ()}function UJ(){Bi("sac"),An=jt(fl);const e=An[An.length-1];if(An.length>1&&e===Zi){const t=Fe()*(An.length-1)|0;An[An.length-1]=An[t],An[t]=e}}function NJ(){return An.length||UJ(),p0?(Zi=p0,p0=null,An=An.filter(e=>e!==Zi),Zi):(Zi=An.pop(),Zi)}const Ry={pixele:"Oracle",memoire:"Réminiscence",carte:"Méridien",code:"Arcane",compte:"Abaque",parfait:"Clepsydre",pansophie:"Pansophie"};let no=null,Sn=null,Un=null,qn=null,Fo=null,Xt=null;const ZS=1.2,e9=1.4;let $1=2.4,Fy=0,t9=0,$y=!1,n9={x:0,y:0};function QJ(){Sn=null}function jJ(){try{return getComputedStyle(document.documentElement).getPropertyValue("--sans").trim()||"system-ui,sans-serif"}catch{return"system-ui,sans-serif"}}function Mh(e,t){return`${V6} ${e}px ${t}`}function Iy(e){try{e.letterSpacing=J6}catch{}}function GJ(e,t,n,o){try{const r=jJ(),s=document.createElement("canvas");let i=s.getContext("2d");if(!i)return null;let a=Math.round(Math.min(n*.72,jD));Iy(i),i.font=Mh(a,r);let c=i.measureText(e).width||1;const u=Math.max(60,t*GD);c>u&&(a=Math.max(17,Math.floor(a*u/c)),i.font=Mh(a,r),c=i.measureText(e).width||1);const f=Math.ceil(c)+12,d=Math.ceil(a*1.6)+12;if(s.width=f,s.height=d,i=s.getContext("2d"),!i)return null;Iy(i),i.font=Mh(a,r),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#000",i.fillText(e,f/2,d/2);const h=i.getImageData(0,0,f,d).data;let p=null,m=4,g=1e9;for(let y=2;y<=6;y++){const b=[];for(let v=1;v<d;v+=y)for(let A=1;A<f;A+=y)h[(v*f+A)*4+3]>120&&b.push([A-f/2,v-d/2]);if(!b.length)continue;const M=Math.abs(b.length-o);M<g&&(g=M,p=b,m=y)}return p?{points:p,step:m,fs:a,pw:f,ph:d,fam:r}:null}catch{return null}}function o9(){return zh[Math.random()*zh.length|0]}function zJ(){if(l.injecting)return;const{relic:e}=l;e&&(l.injecting=!0,l.injPhase="blink",l.injT=0,l.invulnTimer=0,e.s0=e.s,e.rot=0,n9={x:e.x,y:e.y},l.shards=[])}function VJ(){const{height:e}=l;l.shards=[];const t=[];for(const o of l.obs){if(o.dead)continue;const r=o.x+(o.w??0)/2,s=o.cy??0,i=o.gap??0;if(o.t==="couloir")for(const[,a,,c]of qf(o,e))t.push([r,a,c,o.w??me]);else if(o.t==="gate"){const a=o.half??0;t.push([r,s-a,s-i/2,o.w??me]),t.push([r,s+i/2,s+a,o.w??me])}else{const a=o.y??o.cy??e/2;t.push([o.x,a-8,a+8,16])}}const n=(o,r,s,i,a)=>{const c=Math.random()*Math.PI*2,u=s+Math.random()*i;l.shards.push({x:o,y:r,s:a,s0:a,rot:Math.random()*Math.PI,vx:Math.cos(c)*u,vy:Math.sin(c)*u,spin:(Math.random()-.5)*.26,col:o9()})};for(const[o,r,s,i]of t){const a=Math.max(4,s-r),c=Math.max(6,Math.min(26,Math.round(a/11)));for(let u=0;u<c;u++)n(o+(Math.random()-.5)*i,r+Math.random()*a,2,7.2,3+Math.random()*6)}l.obs=[],l.floats=[]}function JJ(e,t,n,o,r,s=Math.random){const i=e.length;for(;e.length<t;){const a=i?e[s()*i|0]:null,c=a?Math.max(3,a.s*(.7+s()*.3)):3+s()*4,u=a?Math.hypot(a.vx,a.vy):0,f=a&&u>.01?Math.atan2(a.vy,a.vx)+(s()-.5)*1.2:s()*Math.PI*2,d=Math.max(.8,u)*(.7+s()*.6)+(a?0:1.6*s()),h=(a?a.s:6)*s(),p=s()*Math.PI*2,m=(a?a.x:r.x)+Math.cos(p)*h,g=(a?a.y:r.y)+Math.sin(p)*h;e.push({x:z(m,c,n-c),y:z(g,c,o-c),s:c,s0:c,rot:s()*Math.PI,vx:Math.cos(f)*d,vy:Math.sin(f)*d,spin:(s()-.5)*.2,col:a?.col??o9()})}}function WJ(){if(!no)return;const e=z(l.shards.length,170,460),t=GJ(l.injName,no.w,no.h,e);if(!t||!t.points.length){l.shards=[];return}$1=Math.max(1.6,t.step*.68),Sn={cx:no.cx,cy:no.cy,fs:t.fs,pw:t.pw,ph:t.ph,fam:t.fam,txt:l.injName};const n=window.devicePixelRatio||1;try{Un=document.createElement("canvas"),Un.width=Math.round(t.pw*ZS*n),Un.height=Math.round(t.ph*e9*n),qn=Un.getContext("2d"),Fo=document.createElement("canvas"),Fo.width=Un.width,Fo.height=Un.height,Xt=Fo.getContext("2d")}catch{Un=null,qn=null,Fo=null,Xt=null}JJ(l.shards,t.points.length,l.width,l.height,n9);const o=l.shards.slice().sort((f,d)=>f.x-d.x||f.y-d.y),r=t.points.slice().sort((f,d)=>f[0]-d[0]||f[1]-d[1]),s=o.length,i=r.length,a=new Array(s).fill(!1),c=r.reduce((f,d)=>Math.max(f,Math.abs(d[0])),1);for(let f=0;f<i;f++){const d=Math.min(s-1,Math.floor(f*s/i));let h=d;for(;h<s&&a[h];)h++;if(h>=s)for(h=d;h>=0&&a[h];)h--;if(h<0||h>=s)continue;a[h]=!0;const p=o[h],m=r[f];p.tx=no.cx+m[0],p.ty=no.cy+m[1],p.keep=!0,p.cf=p.col??J,p.depart=FJ(m[0],c,Math.random()),p.pose=p.depart+cn.trajet,p.a=1}const u=[];for(let f=0;f<s;f++){const d=o[f];if(a[f]){u.push(d);continue}const h=Math.atan2(d.y-no.cy,d.x-no.cx);delete d.tx,d.keep=!1,d.nx=Math.cos(h),d.ny=Math.sin(h),d.dly=Math.random(),d.a=1}Fy=u.reduce((f,d)=>Math.max(f,d.pose??0),0),$y=c9(),t9=XS(Fy)+($y?0:cn.bondPas)}const B2=new Map;function gw(e,t){const n=`${e}${t?"+":""}`;if(B2.has(n))return B2.get(n)??null;let o=null;try{o=document.createElement("canvas"),o.width=64,o.height=64;const r=o.getContext("2d");if(!r)throw new Error("2d");const[s,i,a]=[1,3,5].map(f=>parseInt(e.slice(f,f+2),16)),c=f=>`rgba(${s},${i},${a},${f})`,u=r.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,c(1)),t&&u.addColorStop(.55,c(.85)),u.addColorStop(1,c(0)),r.fillStyle=u,r.fillRect(0,0,64,64)}catch{o=null}return B2.set(n,o),o}function r9(e,t,n,o){Iy(e),e.font=Mh(t.fs,t.fam),e.textAlign="center",e.textBaseline="middle",e.fillStyle=J,e.fillText(t.txt,n,o)}function HJ(e){if(Sn){if(l.injPhase==="mot"){YJ(e,Sn);return}l.injPhase==="tirage"&&(e.save(),r9(e,Sn,Sn.cx,Sn.cy),e.restore())}}function YJ(e,t){const n=l.injT;for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=By(n-h.pose);if(p.pigment<=.005)continue;const m=gw(h.cf??J,!1);if(!m)continue;const g=$1*p.rayon*1.7;e.globalAlpha=p.pigment,e.drawImage(m,(h.tx??0)-g,(h.ty??0)-g,2*g,2*g)}e.globalAlpha=1;const o=gw("#000000",!0);if(!Xt||!Fo||!qn||!Un||!o)return;const r=window.devicePixelRatio||1,s=t.pw*ZS,i=t.ph*e9,a=t.cx-s/2,c=t.cy-i/2,u=XS(Fy);qn.setTransform(1,0,0,1,0,0),qn.clearRect(0,0,Un.width,Un.height),qn.setTransform(r,0,0,r,0,0);for(const h of l.shards){if(!h.keep||h.pose===void 0)continue;const p=$1*By(n-h.pose).rayon;p<=0||qn.drawImage(o,(h.tx??0)-a-p,(h.ty??0)-c-p,2*p,2*p)}const f=qJ(n,u);f>0&&(qn.globalAlpha=f,qn.fillStyle="#000",qn.fillRect(0,0,s,i),qn.globalAlpha=1),Xt.setTransform(1,0,0,1,0,0),Xt.globalCompositeOperation="source-over",Xt.clearRect(0,0,Fo.width,Fo.height),Xt.setTransform(r,0,0,r,0,0);const d=$y?1:_J(n-u);Xt.translate(s/2,i/2),Xt.scale(d,d),r9(Xt,t,0,0),Xt.globalCompositeOperation="destination-in",Xt.setTransform(1,0,0,1,0,0),Xt.drawImage(Un,0,0),Xt.globalCompositeOperation="source-over",e.drawImage(Fo,a,c,s,i)}function s9(){D("tiScoreSlot")?.classList.remove("on"),DS(),l.tapArm=!1}function XJ(){D("tawInject")?.classList.add("on")}function KJ(){const e=D("tawInject");e&&(e.classList.remove("on"),l.tapArm=!1)}function ZJ(){s9();const{width:e,height:t}=l;let n=Math.max(120,e*.9),o=78,r=e/2,s=t*.42;try{const i=D("tawInject"),a=D("tiBand"),c=D("tawCanvas");if(i&&a&&c){i.style.visibility="hidden",i.style.display="flex";const u=a.getBoundingClientRect(),f=c.getBoundingClientRect();u.width>40&&(n=u.width,o=u.height,r=u.left+u.width/2-f.left,s=u.top+u.height/2-f.top),i.style.display="",i.style.visibility=""}}catch{}no={cx:r,cy:s,w:n,h:o}}let xa=0,sl=0,ff=!1;const eW=Gh.attente;function i9(e,t){return Math.floor(Math.floor(e)*Math.max(1,t))}function tW(e,t,n){return Math.floor(i9(e,t)*O0(n))}function a9(){xa&&clearTimeout(xa),sl&&clearTimeout(sl),xa=0,sl=0}function c9(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function l9(){xa&&clearTimeout(xa),xa=0,!(ff||!l.injecting)&&(ff=!0,D("tiScoreSlot")?.classList.add("on"),Ha.onStake(Math.floor(l.souffle),Math.max(1,l.mult),O0(BV())))}function nW(e){ff&&at.setMult(O0(e))}function oW(){l.injPhase="tirage",l.rouletteDone=!0,l.chosenKey&&(TV(nW),a9(),ff=!1,l.tapArm=!0,xa=setTimeout(l9,eW))}function yw(e,t,n,o){e.x+=e.vx,e.y+=e.vy,e.vx*=t,e.vy*=t,e.rot+=e.spin??.08;const r=e.s*Math.max(Math.abs(Math.cos(e.rot)),Math.abs(Math.sin(e.rot)));e.y<r?(e.y=r,e.vy=-e.vy*.72):e.y>o-r&&(e.y=o-r,e.vy=-e.vy*.72),e.x<r?(e.x=r,e.vx=-e.vx*.72):e.x>n-r&&(e.x=n-r,e.vx=-e.vx*.72)}function rW(e,t){e.vx*=.9,e.vy*=.9,e.x+=e.vx,e.y+=e.vy;const n=z((t-4-(e.dly??0)*12)/18,0,1);e.a=1-n,e.x+=(e.nx??0)*2.4*n,e.y+=(e.ny??0)*2.4*n}function bw(e){const t=EJ();t&&BJ(l.shards,t,n=>e!==null&&n.keep&&e>=(n.depart??0)?YS(e-(n.depart??0)):null);for(const n of l.shards)n.px=n.x,n.py=n.y}function sW(){const{width:e,height:t}=l;if(l.injPhase==="blink"){l.injT++;const{relic:n}=l;if(n){const o=Math.min(1,l.injT/ND);n.s=(n.s0??n.s)*(1-o),n.rot+=.06+.5*o,o>=1&&(l.relic=null)}l.injT>=UD&&(l.relic=null,VJ(),SJ(l.birdX,l.birdY),l.injPhase="burst",l.injT=0)}else if(l.injPhase==="burst"){l.injT++;for(const n of l.shards)yw(n,.994,e,t),D2(n);if(bw(null),l.injT>=QD){ZJ();const n=NJ();l.chosenKey=n,l.injName=Ry[n].toUpperCase(),WJ(),s9(),XJ(),l.injPhase="mot",l.injT=0}}else if(l.injPhase==="mot"){l.injT++;const n=l.injT;for(const o of l.shards){if(!o.keep){rW(o,n),D2(o);continue}const r=o.depart??0;if(n<r){yw(o,.95,e,t),D2(o);continue}o.arc||$J(o),IJ(o,n-r,$1),TJ(o,YS(n-r)),o.a=By(n-(o.pose??0)).eclat}bw(n),n>=t9&&(l.shards=[],Un=null,qn=null,Fo=null,Xt=null,no=null,oW())}for(const n of l.pulses)n.life++;return l.pulses=l.pulses.filter(n=>n.life<G6),l.injPhase!=="tirage"}function iW(){if(!l.tapArm||!l.injecting||l.injPhase!=="tirage"||!l.chosenKey)return!1;l.tapArm=!1;const e=DV();l9(),l.mise=tW(l.souffle,l.mult,e);const t=at.valider(l.mise),n=l.chosenKey,o=()=>{if(sl=0,!(!l.injecting||l.chosenKey!==n)){if(l.phase==="paused"){sl=setTimeout(o,400);return}Ha.onLaunch(n,e)}},r=c9()?0:nt.lancer+(t?MS:0);return r>0?sl=setTimeout(o,r):o(),!0}function u9(){a9(),DS(),ff=!1,l.injecting=!1,l.injPhase="none",l.rouletteDone=!1,l.chosenKey=null,l.shards=[],l.pulses=[],l.injT=0,l.injName="",l.tapArm=!1,no=null,Sn=null,Un=null,qn=null,Fo=null,Xt=null}function aW(){const e=D("tawCanvas");if(!Sn||!e)return null;try{const t=e.getBoundingClientRect();return{txt:Sn.txt,fs:Sn.fs,fam:Sn.fam,weight:V6,track:J6,x:t.left+Sn.cx,y:t.top+Sn.cy}}catch{return null}}const Ve={active:!1,dx:0,dy:0,cote:0},df=Math.PI/180;function f9(e,t){const n=e*df,o=t*df;return{x:-Math.sin(o)*Math.cos(n),y:Math.sin(n),z:Math.cos(n)*Math.cos(o)}}function d9(e,t){const n=t*df,o=Math.cos(n),r=Math.sin(n);return{x:e.x*o-e.y*r,y:e.x*r+e.y*o,z:e.z}}function h9(e){return{pitch:Math.atan2(e.y,e.z)/df,roll:Math.asin(Math.max(-1,Math.min(1,-e.x)))/df}}function qy(e,t){let n=e-t;for(;n>180;)n-=360;for(;n<=-180;)n+=360;return n}function _y(e){const t=(Math.abs(e)-oa.mort)/oa.plein;return t<=0?0:Math.sign(e)*Math.pow(Math.min(1,t),oa.courbe)}function cW(e,t){let n=_y(qy(e.roll,t.roll)),o=_y(qy(e.pitch,t.pitch));const r=Math.hypot(n,o);return r>1&&(n/=r,o/=r),{dx:n,dy:o}}function p9(){const e=screen.orientation?.angle;return typeof e=="number"?e:window.orientation??0}function m9(){return(Math.round(p9())%360+360)%360}const Tl=new Map;let xw=null,ea=[],vw=0;function g9(){Tl.clear(),ea=[],Ve.dx=0,Ve.dy=0,Ve.cote=0}function lW(e){let t=0,n=0;for(const o of e)t+=o.pitch,n+=o.roll;return{pitch:t/e.length,roll:n/e.length}}function wh(e){D("taw")?.classList.toggle("prise",e)}function uW(e,t,n=performance.now()){if(e===null||t===null)return;const o=m9(),r=h9(d9(f9(e,t),o));o!==xw&&(xw=o,ea=[],Ve.dx=0,Ve.dy=0,Ve.cote=0,wh(!1));let s=Tl.get(o);if(!s){if(ea.length||(vw=n,wh(!0)),ea.push(r),n-vw<oa.prise){Mw();return}s=lW(ea),Tl.set(o,s),ea=[],wh(!1)}const i=cW(r,s);Ve.dx+=(i.dx-Ve.dx)*oa.lissage,Ve.dy+=(i.dy-Ve.dy)*oa.lissage,Ve.cote+=(_y(qy(r.roll,s.roll))-Ve.cote)*oa.lissage,Math.abs(Ve.dx)<.02&&(Ve.dx=0),Math.abs(Ve.dy)<.02&&(Ve.dy=0),Math.abs(Ve.cote)<.02&&(Ve.cote=0),Mw()}function Mw(){Ve.active||(Ve.active=!0,D("taw")?.classList.add("tilt"))}let ww=!1,Aw=!1,Ni=null;const I1=new Set;function Cw(){Aw||(Aw=!0,window.addEventListener("deviceorientation",fW))}function fW(e){if(e.beta===null||e.gamma===null)return;const t=performance.now();if(I1.size){const n=h9(d9(f9(e.beta,e.gamma),p9()));for(const o of I1)o(n,t)}uW(e.beta,e.gamma,t)}function q1(){if(Ni)return Ni;if(typeof matchMedia!="function"||!matchMedia(If).matches)return Promise.resolve(!1);const e=window.DeviceOrientationEvent;if(!e)return Promise.resolve(!1);const t=e.requestPermission;return typeof t!="function"?(Cw(),Ni=Promise.resolve(!0),Ni):(Ni=t.call(e).then(n=>(n==="granted"&&Cw(),n==="granted")).catch(()=>(Ni=null,!1)),Ni)}function y9(e){return I1.add(e),()=>I1.delete(e)}function dW(e){Tl.clear(),Tl.set(m9(),{...e}),ea=[],wh(!1)}function b9(){return Tl.size>0}function hW(){if(ww||(ww=!0,!matchMedia(If).matches))return;const e=window.DeviceOrientationEvent;if(!e)return;if(typeof e.requestPermission!="function"){q1();return}const t=n=>{n.target instanceof Element&&n.target.closest("[data-sans-capteur]")||q1().then(o=>{o&&document.removeEventListener("click",t,!0)})};document.addEventListener("click",t,!0)}const kn={u:!1,d:!1,l:!1,r:!1},Ln={active:!1,dx:0,dy:0};function pW(){let e=0,t=0,n=0;const o=kn.l||kn.r||kn.u||kn.d;return Ln.active?(e=Ln.dx,t=Ln.dy,n=e):o||!Ve.active?(kn.l&&(e-=1),kn.r&&(e+=1),kn.u&&(t-=1),kn.d&&(t+=1),n=e):(e=Ve.dx,t=Ve.dy,n=Ve.cote),{dx:e,dy:t,mag:Math.hypot(e,t),cote:n}}function ym(){kn.u=!1,kn.d=!1,kn.l=!1,kn.r=!1,Ln.active=!1,Ln.dx=0,Ln.dy=0}function kw(e){switch(e.key){case"ArrowUp":case"w":case"W":case"z":case"Z":return"u";case"ArrowDown":case"s":case"S":return"d";case"ArrowLeft":case"a":case"A":case"q":case"Q":return"l";case"ArrowRight":case"d":case"D":return"r";default:return null}}let Lw=!1;function mW(e){Lw||(Lw=!0,er(t=>{if(l.phase==="suspended"||l.phase==="cashing")return!1;if(t.key==="p"||t.key==="P")return l.phase==="play"||l.phase==="paused"?(e.togglePause(),t.preventDefault(),!0):!1;if((t.key==="Enter"||t.key===" ")&&!t.repeat&&e.fireTirage()||l.injecting)return t.preventDefault(),!0;if(!l.live||l.phase==="paused")return!1;if(t.key===" "||t.code==="Space")return e.activateSlow(),t.preventDefault(),!0;if(t.key==="Shift")return jE(),t.preventDefault(),!0;const n=kw(t);return n?(kn[n]=!0,t.preventDefault(),!0):!1},{section:"taw"}),document.addEventListener("keyup",t=>{const n=kw(t);n&&(kn[n]=!1)}),Xb(ym),hW(),yW(),gW(e),bW(e))}function gW(e){const t=D("tiJouer");if(!t)return;const n=o=>{l.tapArm&&e.fireTirage()&&(o.preventDefault(),o.stopPropagation())};t.addEventListener("pointerdown",n),t.addEventListener("click",n)}function yW(){const e=D("tawStick"),t=D("tawKnob");if(!e||!t)return;const n=32,o=4;let r=null,s=0,i=0;function a(u,f){const d=Math.hypot(u,f),h=d>n?n/d:1;t.style.transform=`translate(calc(-50% + ${u*h}px),calc(-50% + ${f*h}px))`,d<o?(Ln.dx=0,Ln.dy=0):(Ln.dx=u/d,Ln.dy=f/d)}e.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation();const f=e.getBoundingClientRect();s=f.left+f.width/2,i=f.top+f.height/2,r=u.pointerId;try{e.setPointerCapture(r)}catch{}Ln.active=!0,a(u.clientX-s,u.clientY-i)}),e.addEventListener("pointermove",u=>{u.pointerId===r&&(u.preventDefault(),a(u.clientX-s,u.clientY-i))});const c=u=>{u.pointerId===r&&(r=null,Ln.active=!1,Ln.dx=0,Ln.dy=0,t.style.transform="translate(-50%,-50%)")};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}function bW(e){const t=D("tawCanvas");t&&t.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch")return;const o=t.getBoundingClientRect();n.preventDefault(),n.clientX-o.left<o.width/2?e.activateSlow():jE()})}function fc(){return l.invulnTimer>0||l.apercu||l.bouOn?!1:N8()?(l.invulnTimer=90,l.stunTimer=90,!1):(l.lives--,l.lives>0&&(Jz(),l.coups++),l.invulnTimer=90,l.stunTimer=90,l.rebuildT=0,l.mult>1&&(l.mult=1,jf(!1),l.floats.push({x:l.birdX,y:l.birdY-42,t:"✦ ×1",life:60,col:ex})),l.lives<=0?(Ha.onDeath(),!0):!1)}function xW(){const e=Math.floor(l.souffle);l.souffle=0,Bu(0),e>0&&l.floats.push({x:l.birdX,y:l.birdY-24,t:`◇ −${e}`,life:60,col:ex}),l.mult>1&&(l.mult=1,jf(!1)),l.lives=0,l.invulnTimer=0,l.stunTimer=0,Ha.onDeath()}function vW(){l.cycleStep=l.gatesPassed%6,l.cycleNum=Math.floor(l.gatesPassed/6),l.inRushPhase=l.cycleStep<3,l.targetSpeed=2.4*sR(F0())*x8(l.width)*iI(),l.targetGap=z(130-Math.min(45,l.progress*.025),65,170),l.intervalMul=l.inRushPhase?.65:Math.max(1,1.4-l.cycleNum*.06)}function MW(e){if(e.phase==="forward"){e.x-=l.currentSpeed*l.slowMul*yl(e.x),e.x<-40&&(e.phase="gone",e.pauseLeft=30);return}if(e.phase==="gone"){e.pauseLeft=(e.pauseLeft??0)-1,e.pauseLeft<=0&&(e.phase="returning",e.x=-40);return}const t=e.phase==="returning"?1:-1;e.x+=t*1.3*l.slowMul,e.phase==="returning"&&e.x>=l.width/4?e.phase="inward":e.phase==="inward"&&e.x<-40&&(e.phase="done")}function wW(e){const{height:t}=l,n=e.amort??.96;let o=e.vx0??0,r=e.vy0??0;const s=(e.s??12)*.5;let i=e.x+(o-l.currentSpeed*yl(e.x))*l.slowMul,a=(e.y??0)+r*l.slowMul,c=!1;a<on+s?(a=2*(on+s)-a,r<0&&(r=-r)):a>t-on-s&&(a=2*(t-on-s)-a,r>0&&(r=-r));for(const u of l.obs){if(u===e||u.dead||u.t==="heart"||ss(u)||wr(u)||u.vx0||u.vy0||u.t==="couloir")continue;const f=[];if(u.t==="gate"){const d=u.cy??0,h=u.half??0,p=u.gap??0,m=u.w??me;f.push([u.x,d-h,u.x+m,d-p/2]),f.push([u.x,d+p/2,u.x+m,d+h])}else if(u.t==="bomb")f.push([u.x-7,(u.y??0)-7,u.x+7,(u.y??0)+7]);else if(u.t==="bombsq")f.push([u.x-8,(u.y??0)-8,u.x+8,(u.y??0)+8]);else{const d=u.w?u.w/2:u.s?u.s/2:8,h=u.h?u.h/2:u.s?u.s/2:8;f.push([u.x-d,(u.y??0)-h,u.x+d,(u.y??0)+h])}for(const d of f){const h=z(i,d[0],d[2]),p=z(a,d[1],d[3]),m=i-h,g=a-p,y=m*m+g*g;if(y>=s*s)continue;c=!0;let b,M;if(y>1e-4){const A=Math.sqrt(y);b=m/A,M=g/A;const w=s-A;i+=b*w,a+=M*w}else{const A=i-d[0],w=d[2]-i,L=a-d[1],E=d[3]-a,k=Math.min(A,w,L,E);k===A?(b=-1,M=0,i=d[0]-s):k===w?(b=1,M=0,i=d[2]+s):k===L?(b=0,M=-1,a=d[1]-s):(b=0,M=1,a=d[3]+s)}const v=o*b+r*M;v<0&&(o-=2*v*b,r-=2*v*M)}}o*=n,r*=n,Math.abs(o)<.05&&(o=0),Math.abs(r)<.05&&(r=0),e.x=i,e.y=a,e.vx0=o,e.vy0=r,c&&(e.t==="bomb"||e.t==="bombsq")&&nC(e)}const Is={tous:5,ecart:7,elan:.9,derive:1.2,vie:20};function AW(e,t,n){const o=(Math.random()-.5)*4;l.smoke.push({x:l.birdX+e*Is.ecart+0,y:l.birdY+t*Is.ecart+o,vx:e*Is.elan,vy:t*Is.elan,life:Is.vie,maxLife:Is.vie,r0:2,a:.26,glycine:n})}function Ew(){if(l.phase!=="play")return!1;const{dx:e,dy:t,mag:n,cote:o}=pW();m_(e,t,n);const r=!l.apercu&&!l.dlLock&&(!ra()||Tg())&&(!l.injecting||l.injPhase==="blink");let s=0,i=0;if(n>.001&&r){const v=e/n,A=t/n,w=ii*(l.injecting?.45:1)*Math.min(1,n),L=v<0?oR(l.currentSpeed*l.slowMul):1,E=l.birdX,k=l.birdY;l.birdX=z(l.birdX+v*w*L,Pe,l.width-Pe),l.birdY=z(l.birdY+A*w,on+Pe,l.height-on-Pe),s=(l.birdX-E)/(ii*L),i=(l.birdY-k)/ii}n>.001?(l.lookX=e/n,l.lookY=t/n):(l.lookX*=.85,l.lookY*=.85,Math.abs(l.lookX)<.05&&(l.lookX=0),Math.abs(l.lookY)<.05&&(l.lookY=0));const a=fR(l.agite,l.penche,r&&Math.hypot(s,i)>.05,Math.max(-1,Math.min(1,i*1.4)));l.agite=a.agite,l.penche=a.penche,l.smokeTimer++;const c=hR();r&&l.smokeTimer%Is.tous===0&&s<-.35&&AW(1,0,c),SG(),kG();for(const v of l.smoke)v.vx===void 0?v.x-=Te.derive:(v.x+=v.vx-(v.derive??Is.derive),v.y+=v.vy??0,v.vx*=.9,v.vy=(v.vy??0)*.9),v.life--;l.smoke=l.smoke.filter(v=>v.life>0),AG(r,i,c),uz(),l.slowActive&&(l.slowTimer--,l.slowGauge=Math.max(0,l.slowTimer/nx),l.slowTimer<=0&&(l.slowActive=!1)),l.invulnTimer>0&&l.invulnTimer--,l.stunTimer>0&&l.stunTimer--,l.rebuildT>0&&l.rebuildT--,!l.injecting&&!l.slowActive&&!l.dlLock&&!ml("bleue")&&l.slowGauge<1&&(l.slowGauge=Math.min(1,l.slowGauge+1/YD)),!l.injecting&&!l.dlLock&&!ml("rouge")&&!l.bouOn&&l.wipeGauge<1&&(l.wipeGauge=Math.min(1,l.wipeGauge+1/XD)),l.wipeFlash>0&&l.wipeFlash--;const u=l.injPhase==="blink"?n0.relique:l.slowActive?n0.ralenti:1;if(l.frein=cR(l.frein,u),l.slowMul=l.frein*l.bouVit,vW(),l.currentSpeed+=(l.targetSpeed-l.currentSpeed)*.05,l.currentGap+=(l.targetGap-l.currentGap)*.05,!l.injecting){if(pI(),mI(xW))return!1;qG(),RQ(),zQ(o)}Gp(),JC();let f=l.tnPhase==="warn"?0:1;if(l.tnPhase==="active"&&l.tn){const v=z((l.tn.x-l.width*.55)/(l.width*.3),0,1);f=1+(SD-1)*v*l.tn.fade}const d=f*l.bouVit*tR(l.width,l.height)*(l.apercu?qD:1);l.spawnTimer-=d,l.couloirCD>0&&(l.couloirCD-=d),l.porteCD>0&&(l.porteCD-=d),l.serieCD>0&&(l.serieCD-=d),bI();const h=l.progress+nR(),p=h<300?Math.max(40,Math.round(100-h*.04)):Math.max(28,Math.round(88-(h-300)*.05)),m=Math.round(Math.max(18,Math.round(p*l.intervalMul))*ID),g=!l.injecting&&!ux(l),y=g||!l.injecting&&(l.gcOuverture>=0||l.gcPhase==="montee"&&!b4());g&&!Kh(l)&&UC.relics&&(l.relicTimer--,l.relicTimer<=0&&!l.relic&&l.souffle>=OD&&(RG(),l.relicTimer=j6)),y&&l.mult<og&&(l.braiseTimer--,l.braiseTimer<=0&&!l.braise&&(FG(),l.braiseTimer=RD)),l.spawnTimer<=0&&(!l.injecting&&QF()?l.spawnTimer=4:(!l.injecting&&l.dlPhase==="none"&&!OG()&&!ra()&&!b4()&&(l.svPhase==="salve"?zG():zF()),l.spawnTimer=l.svPhase==="salve"?UG(m):m));for(const v of l.obs)if(v.pvx=v.x,v.pvy=v.t==="couloir"||v.t==="gate"?v.cy??0:v.y??0,v.ar&&!v.tnFree)MW(v);else if(v.bouncy)wW(v);else if(v.libre){const A=(v.plaqT??0)>0?l.tnScroll:yl(v.x);v.x+=((v.vx0??0)-l.currentSpeed*A)*l.slowMul,v.y=(v.y??0)+(v.vy0??0)*l.slowMul,v.vx0=(v.vx0??0)*.988,v.vy0=(v.vy0??0)*.988,v.tnR=(v.tnR??0)+(v.om??0)*l.slowMul,v.om=(v.om??0)*.995,v.t==="dislo"&&(v.rotA=(v.rotA??0)+(v.omA??0)*l.slowMul,v.rotB=(v.rotB??0)+(v.omB??0)*l.slowMul)}else{let A=-l.currentSpeed*(v.t==="couloir"?l.tnScroll:yl(v.x)),w=0;v.vx0&&(A+=v.vx0,v.vx0*=.93,Math.abs(v.vx0)<.05&&(v.vx0=0)),v.vy0&&(w=v.vy0,v.vy0*=.93,Math.abs(v.vy0)<.05&&(v.vy0=0)),v.x+=A*l.slowMul,v.y=(v.y??0)+w*l.slowMul}if(FF(),yI(),gI(),tz(),sI()&&RN(),l.obs=l.obs.filter(v=>v.dead?!1:v.ar&&!v.tnFree?v.phase!=="done":v.x>-80&&v.x<l.width+80),!l.injecting&&!ra()){for(const v of l.obs)if(!(v.dead||v.inerte||ss(v)||wr(v))){if(v.t==="gate"){if(or(v,()=>Tv(v))&&fc())return!1;const A=v.cy??0,w=v.gap??0,L=v.w??me;if((v.flash??0)>0&&(v.flash=(v.flash??0)-1),!v.scored&&v.x+L/2<=l.birdX)if(v.scored=!0,l.gatesPassed++,!l.apercu&&l.birdY>A-w/2&&l.birdY<A+w/2){const E=w<=80?40:w<=120?15:5;l.progress+=E,l.souffle+=E,v.flash=16,l.floats.push({x:v.x+L/2,y:A,t:`+${E}`,life:42,col:La}),v.series&&(v.series.ok>=0&&v.series.ok++,v.sLast&&v.series.ok===v.series.total&&(l.progress+=50,l.souffle+=50,l.floats.push({x:v.x+L/2,y:A-22,t:"+50",life:60,col:La}),Fz()))}else v.series&&(v.series.ok=-1)}else if(v.t==="batt"){if(or(v,()=>DG(v))&&fc())return!1}else if(v.t==="couloir"){if(or(v,()=>Dv(v))&&fc())return!1;!v.passe&&v.x+(v.w??me)<=l.birdX&&(v.passe=!0,l.couloirsPassed++)}else if(v.t==="bomb"){if(v.life=(v.life??0)+1,or(v,()=>V4(v,7))&&fc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[4,3,4];dg(v).map((L,E)=>[(A[E]??4)*Math.cos(L),(A[E]??4)*Math.sin(L)]).forEach((L,E)=>{v.nested&&E===1?l.obs.push({t:"bomb",x:v.x,y:v.y??0,life:0,fuse:W3(v.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,...t1("bomb")}):l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0})})}}else if(v.t==="bombsq"){if(v.life=(v.life??0)+1,or(v,()=>BG(v,8))&&fc())return!1;if(v.life>=(v.fuse??0)){v.dead=!0;const A=[8.5,6,8.5];dg(v).map((L,E)=>[(A[E]??8.5)*Math.cos(L),(A[E]??8.5)*Math.sin(L)]).forEach((L,E)=>{if(v.nested&&E===1){l.obs.push({t:"bombsq",x:v.x,y:v.y??0,life:0,fuse:W3(v.x,L[0]),nested:!1,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97,...t1("bombsq")});return}l.obs.push({t:"dot",x:v.x,y:v.y??0,s:12,vx0:L[0],vy0:L[1],bouncy:!0,amort:.97})})}}else if(v.t==="heart"){if(v.rare&&(v.battu=(v.battu??0)+1),or(v,()=>V4(v,(v.s??0)*.5))){v.dead=!0;const A=l.lives<(v.rare?dx:co);A&&l.lives++,l.apercu||(l.cueillette={x:v.x,y:v.y??0,s:v.s??0,age:0,...v.rare?{rare:!0}:{}},A&&DI())}}else if($G(v))IG(v);else if(or(v,()=>UE(v))&&fc())return!1}}for(const v of l.floats)v.y-=.6,v.life--;l.floats=l.floats.filter(v=>v.life>0),Hz(),MF(),l.cueillette&&++l.cueillette.age>=zz&&(l.cueillette=null),!l.injecting&&!l.dlLock&&!ra()&&(l.progress+=.5*l.bouVit,l.avale.aspire||(l.souffle+=.5*l.bouVit),l.flightFrames++),!l.injecting&&l.gcPhase!=="choix"&&l.dureePas++;const{braise:b}=l;if(b&&!l.injecting){const v=l.currentSpeed*l.slowMul*l.tnScroll;if(b.x-=v,b.bob+=.11,b.rot+=.03,b.x<-30)l.braise=null;else if(mv()&&rQ(b,v)||b.noir)sQ(b)&&(l.braise=null);else if(Mg(b))b.trem=(b.trem??0)+1,b.rot+=pr.vrille*b.trem/Math.max(1,pr.tremble),b.trem>=pr.tremble&&qC();else{const A=l.birdX-b.x,w=l.birdY-b.y,L=Lt+b.s*.7;A*A+w*w<L*L&&(l.braise=null,l.mult=Math.min(og,l.mult+1),jf(!0),l.floats.push({x:l.birdX,y:l.birdY-26,t:`✦ ×${l.mult}`,life:66,col:xi}))}}else b&&l.injecting&&(l.braise=null);const{relic:M}=l;if(M&&!l.injecting)if(M.x-=l.currentSpeed*l.slowMul*l.tnScroll,M.bob+=.09,M.x<-30)l.relic=null;else if(Mg(M))M.trem=(M.trem??0)+1,M.trem>=Er.tremble&&_C();else{const v=l.birdX-M.x,A=l.birdY-M.y,w=Lt+M.s*.7;v*v+A*A<w*w&&l.dlPhase==="none"&&!ys()&&!Kh(l)&&Ha.onRelicCaptured()}return WF(),_I(),oQ(),Iz(),mz(),kz(ee()),Pz(ee()),eq(),$q(),sW()}let Sw=null,ta=null,Pw=!1;function Tw(e,t){t!==Pw&&(Pw=t,e?.classList.toggle("plie",t))}function CW(e,t){const n=e.offsetParent;if(!n)return null;const o=t.getBoundingClientRect(),r=n.getBoundingClientRect();if(!(o.width>0&&o.height>0))return null;e.style.left=`${o.left-r.left-n.clientLeft}px`,e.style.top=`${o.top-r.top-n.clientTop}px`,e.style.width=`${o.width}px`,e.style.height=`${o.height}px`;const s=window.devicePixelRatio||1,i=Math.round(o.width*s),a=Math.round(o.height*s);if((e.width!==i||e.height!==a)&&(e.width=i,e.height=a),e!==Sw&&(Sw=e,ta=e.getContext("2d")),!ta)return null;const c=getComputedStyle(t),u=parseFloat(c.borderLeftWidth)||1.5;return ta.setTransform(s,0,0,s,0,0),ta.clearRect(0,0,o.width,o.height),ta.translate(u,u),{trait:u,rayon:parseFloat(c.borderTopLeftRadius)||0}}function qs(e,t){t.length<2||(e.beginPath(),t.forEach(([n,o],r)=>r?e.lineTo(n,o):e.moveTo(n,o)),e.stroke())}function Qv(e){const t=[0];for(let n=1;n<e.length;n++){const[o,r]=e[n-1],[s,i]=e[n];t.push(t[n-1]+Math.hypot(s-o,i-r))}return t}function Dw(e,t,n){let o=1;for(;o<t.length-1&&t[o]<n;)o++;const r=t[o-1],s=(n-r)/(t[o]-r||1),[i,a]=e[o-1],[c,u]=e[o];return[i+(c-i)*s,a+(u-a)*s]}function Oy(e,t,n,o){if(o<=n||e.length<2)return[];const r=[Dw(e,t,n)];for(let s=0;s<e.length;s++)t[s]>n&&t[s]<o&&r.push(e[s]);return r.push(Dw(e,t,o)),r}function rr(e,t,n,o){if(o<=.01)return[e];const r=[e[0]-t[0]*o,e[1]-t[1]*o],s=[r[0]+n[0]*o,r[1]+n[1]*o],i=[e[0]+n[0]*o,e[1]+n[1]*o],a=Math.atan2(r[1]-s[1],r[0]-s[0]);let c=Math.atan2(i[1]-s[1],i[0]-s[0]);for(;c-a>Math.PI;)c-=2*Math.PI;for(;a-c>Math.PI;)c+=2*Math.PI;const u=Math.max(6,Math.ceil(Math.abs(c-a)*o/2)),f=[];for(let d=0;d<=u;d++){const h=a+(c-a)*d/u;f.push([s[0]+Math.cos(h)*o,s[1]+Math.sin(h)*o])}return f}function kW(e,t){const[n,o]=e[0];if(e.length===2){const[s,i]=e[1];return[[n,o],[n+(s-n)*t,o+(i-o)*t]]}const r=Qv(e);return Oy(e,r,0,r[r.length-1]*t)}function Bw(e,t,n){const o=[];for(const[r,s]of e){const i=[r+t,s];if(i[0]<=n){if(o.push(i),i[0]===n)break;continue}const a=o[o.length-1];if(a){const c=(n-a[0])/(i[0]-a[0]);o.push([n,a[1]+(i[1]-a[1])*c])}break}return o}function Rw(e,t,n){const[o,r]=e[0],[s,i]=e[1],a=Math.hypot(s-o,i-r)||1;return s!==o?[[o+t,r]]:rr([o+t,r],[1,0],[0,(i-r)/a],Math.min(n,a))}function LW(e,t,n,o,r,s,i){const a=Math.min(o+je,t.boite.x1+r),c=Wf(e),u=[];for(let L=s;L<a;L+=3)u.push(L);for(const L of[e.xPente-c,e.xPente+c,e.xGoulot-c,e.xGoulot+c])L+r>s&&L+r<a&&u.push(L+r);u.push(a),u.sort((L,E)=>L-E);const f=e.xBouche+r,d=z(f-Math.max(s,e.xGoulot+c+r),0,6),{haut:h,bas:p}=t.enroule,m=[],g=[];let y=-1,b=-1;for(const L of u){const E=L-r;if(L>=f||E>=e.xBouche){y=m.length,b=g.length,m.push(...Rw(h,r,d),...Bw(h,r,a).slice(1)),g.push(...Rw(p,r,d),...Bw(p,r,a).slice(1));break}L>f-d||(m.push([L,Vf(e,n,E)]),g.push([L,Jf(e,n,E)]))}const M=e.xPente-c+r,v=L=>L>=Hp?L:0,A=v(z(M-s,0,i)),w=v(z(M-(a-i),0,i));return{haut:m,bas:g,xG:s,xD:a,rG:A,rD:w,nH:y<0?m.length:y,nB:b<0?g.length:b}}function EW(e,t,n,o,r,s,i){const a=u=>ak(t,u[0]-r,u[1]),c=t.grille?void 0:u=>Hq(t,u[0]-r,u[1]);return qq(SW(LW(e,t,n,o,r,s,i)),Hp,!0,void 0,a,c)}function SW(e){const{haut:t,bas:n,rG:o,rD:r}=e,s=(f,d)=>f.filter(([h],p)=>(p>=d||h>=e.xG+o-1e-6)&&h<=e.xD-r+1e-6),i=t[0],a=t[t.length-1],c=n[0],u=n[n.length-1];return[...rr(i,[0,-1],[1,0],o),...s(t,e.nH),...rr(a,[1,0],[0,1],r),...rr(u,[0,1],[-1,0],r),...s(n,e.nB).reverse(),...rr(c,[-1,0],[0,-1],o),rr(i,[0,-1],[1,0],o)[0]]}function PW(e,t,n){const o=-je,r=e+je,s=-je,i=t+je,a=Math.max(0,n-je),c=[[o,t/2],...rr([o,s],[0,-1],[1,0],a),...rr([r,s],[1,0],[0,1],a),[r,t/2]],u=Qv(c),f=u[u.length-1];return c.push(...rr([r,i],[0,1],[-1,0],a),...rr([o,i],[-1,0],[0,-1],a),[o,t/2]),{p:c,milieuD:f,demiCote:t/2+je-a+Math.PI*a/2}}function TW(e,t,n,o,r){const{p:s,milieuD:i,demiCote:a}=PW(t,n,o),c=Qv(s),u=c[c.length-1],f=(1-r)*a,d=[Oy(s,c,f,i-f),Oy(s,c,i+f,u-f)];for(const h of d)qs(e,h)}function DW(){const e=D("tawDedale"),t=D("tawCanvas")?.parentElement??null;if(!(e instanceof HTMLCanvasElement)||!t)return;const n=l.dlPlan,o=l.dlLab;if(!l.dlLock||!n||!o){e.style.display!=="none"&&(e.style.display="none"),Tw(t,!1);return}e.style.display="block";const r=CW(e,t);if(!r||!ta)return;Tw(t,!0);const s=ta,{width:i,height:a}=l;s.strokeStyle=J,s.lineWidth=r.trait,s.lineJoin="round",s.lineCap="round";const c=l.dlPhase,u=l.dlT,f=l.dlJeuT,d=Hf(),h=o.ploie,p=Math.max(0,r.rayon-je);if(c==="arrivee"){const m=ee(),g=Math.min(l.dlXG,n.xBouche+l.dlS);qs(s,EW(n,o,a,i,l.dlS,g,p));const y=m?1:Yf(n);for(const b of o.murs){const M=hk(y,b.rang);M<=.001||(s.globalAlpha=m?M:1,qs(s,kW(b.base,m?1:M).map(([v,A])=>[v+l.dlS,A])))}s.globalAlpha=1;return}if(c==="jeu"||c==="porte"){for(const m of m1(o,d,f))qs(s,m);for(const m of o.murs)qs(s,Fa(m.base,m.graine,d,f,h,10));return}if(c==="teleporte"){for(const g of l.dlDebris)qs(s,rk(g));const m=oe.sortie;Fw(s,i,a,r.rayon,(u-m.recadre)/(m.recadreFin-m.recadre));return}if(c==="effondre"){const m=[...m1(o,d,f).map((g,y)=>[g,o.contour[y].chute]),...o.murs.map(g=>[Fa(g.base,g.graine,d,f,h,10),g.graine])];if(u-oe.effondre<BW)for(const[g,y]of m)qs(s,x9(g,y));l.lives>0&&u>=ir.recadre&&Fw(s,i,a,r.rayon,(u-ir.recadre)/(ir.recadreFin-ir.recadre));return}}const BW=120;function Fw(e,t,n,o,r){const s=Yo(r/.45),i=Yo((r-.4)/.45),a=Math.max(0,o-je);if(i<=0&&s>0){const c=(t/2+je-a)*s;for(const u of[-je,n+je])qs(e,[[t/2-c,u],[t/2+c,u]])}i>0&&TW(e,t,n,o,i)}function x9(e,t){const n=Math.max(0,l.dlT-oe.effondre);if(n<=0)return e;const o=e.reduce((f,[d])=>f+d,0)/e.length,r=e.reduce((f,[,d])=>f+d,0)/e.length,s=(t-.5)*n*.05,i=(t-.5)*n*1.4,a=.5*.3*(.75+.5*t)*n*n,c=Math.cos(s),u=Math.sin(s);return e.map(([f,d])=>{const h=f-o,p=d-r;return[o+h*c-p*u+i,r+h*u+p*c+a]})}function RW(e){const t=l.dlLab,n=l.dlPhase;if(!t||!l.dlLock)return;if(n==="teleporte"){IW(e,t);return}let[o,r]=Ra(t,t.sortie),s=1,i=0;if(n==="arrivee"){o+=l.dlS;const m=l.dlPlan;s=ee()||!m?1:z(Yf(m)*1.5,0,1)}else n==="porte"?i=Yo((l.dlT/oe.porte-.35)/.65):n==="effondre"&&([o,r]=x9([[o,r]],.5)[0]);if(s<=.01)return;const a=ma(t),c=n==="jeu"||n==="porte"||n==="effondre",u=c?l.dlChrono:l.dlChronoMax,f=Math.ceil(u/60),d=c?u%60/60:0,h=f%2===0?J:et,p=h===J?et:J;e.save(),e.globalAlpha=s,e.fillStyle=h,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),d>0&&(e.fillStyle=p,e.beginPath(),e.moveTo(o,r),e.arc(o,r,a,-Math.PI/2,-Math.PI/2+(1-d)*Math.PI*2),e.closePath(),e.fill()),i<1&&(e.globalAlpha=s*(1-i),e.globalCompositeOperation="difference",e.fillStyle="#FFFFFF",e.font=`600 ${Math.round(a*1.05)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(f),o,r+.5),e.globalCompositeOperation="source-over"),i>0&&(e.globalAlpha=s*i,e.fillStyle=et,e.beginPath(),e.arc(o,r,a,0,6.2832),e.fill(),e.globalAlpha=s*(1-i),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(o,r,a+i*16,0,6.2832),e.stroke()),e.globalAlpha=s,e.strokeStyle=J,e.lineWidth=1.2,e.beginPath(),e.arc(o,r,a,0,6.2832),e.stroke(),e.restore()}const FW=Array.from({length:11},(e,t)=>{const n=o=>{const r=Math.sin(o*127.1+311.7)*43758.5453;return r-Math.floor(r)};return{a:-1.25+.25*t+(n(t)-.5)*.25,v:9+n(t+20)*10,r:1.1+n(t+40)*1.6}});function $W(e,t,n,o,r,s,i,a){if(!(o<=0)){if(e.save(),e.lineCap="round",s>0){e.strokeStyle=Ye,e.lineWidth=1;for(let c=0;c<3;c++){const u=r+c*2*Math.PI/3;for(let f=0;f<4;f++)e.globalAlpha=s*.8*(1-f/4),e.beginPath(),e.arc(t,n,o*(.62-.12*c),u-.3*(f+1),u-.3*f),e.stroke()}}e.globalAlpha=1,e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,o,0,6.2832),e.stroke(),e.restore()}}function IW(e,t){const n=l.dlT,o=oe.sortie,r=ee(),s=fk(t,l.height,n);if(e.save(),e.lineCap="round",s){const f=r?0:s.ici?.6*Yo(n/30):.7;$W(e,s.x,s.y,s.r,s.tourne,f,J,1.2)}const i=n>=o.efface+.8*(o.effaceFin-o.efface)&&n<o.effaceFin?{...qW(t),k:(o.effaceFin-n)/(.2*(o.effaceFin-o.efface))}:n>=o.revient&&n<o.revient+5?{x:ma(t)+6,y:l.height/2,k:1-(n-o.revient)/5}:null;i&&(e.globalAlpha=z(i.k,0,1),e.fillStyle=J,e.beginPath(),e.arc(i.x,i.y,1.6,0,6.2832),e.fill());const a=ma(t)+6,c=l.height/2,u=n-o.crache;if(u>=0&&u<26&&!r){const f=ma(t);u<14&&(e.globalAlpha=.7*(1-u/14),e.strokeStyle=J,e.lineWidth=1,e.beginPath(),e.arc(a,c,f*1.1+(1-(1-u/14)**3)*14,0,6.2832),e.stroke()),e.fillStyle=Ye;for(const d of FW){const h=f+2+d.v*(1-(1-z(u/18,0,1))**3);e.globalAlpha=.85*(1-u/26),e.beginPath(),e.arc(a+Math.cos(d.a)*h,c+Math.sin(d.a)*h,d.r*(1+u/30),0,6.2832),e.fill()}}if(n>=o.crache&&n<o.atterrit&&!r){const f=(n-o.crache)/(o.atterrit-o.crache);e.strokeStyle=Ye,e.lineWidth=1;for(let d=-1;d<=1;d++)e.globalAlpha=.6*(1-f),e.beginPath(),e.moveTo(l.birdX-8-4*Math.abs(d),l.birdY+d*3.5),e.lineTo(l.birdX-16-8*(1-f),l.birdY+d*3.5),e.stroke()}e.restore()}function qW(e){const[t,n]=Ra(e,e.sortie);return{x:t,y:n}}const _W=[[0,0,1],[.943,0,-.333],[-.471,.816,-.333],[-.471,-.816,-.333],[.6,.6,.53],[-.6,-.2,.77]];function OW(e,t,n,o,r,s){e.save(),e.globalAlpha=.16*s,e.fillStyle=J,e.beginPath(),e.ellipse(t+o*.35,n+o*.55,o*1.05,o*.8,0,0,6.2832),e.fill(),e.globalAlpha=1,e.fillStyle=J,e.beginPath(),e.arc(t,n,o,0,6.2832),e.fill(),e.fillStyle=Ye;const i=a=>r[a];for(const[a,c,u]of _W){const f=i(0)*a+i(1)*c+i(2)*u,d=i(3)*a+i(4)*c+i(5)*u,h=i(6)*a+i(7)*c+i(8)*u;h<=0||(e.globalAlpha=s*Math.min(1,h*1.6),e.beginPath(),e.ellipse(t+f*o*.82,n+d*o*.82,o*.24,o*.24*(.35+.65*h),Math.atan2(d,f),0,6.2832),e.fill())}e.globalAlpha=.85*s,e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(t-o*.36,n-o*.4,o*.3,o*.2,-.6,0,6.2832),e.fill(),e.restore()}const Uy=ir,Ny=Hs,Mn=(e,t)=>e[t];function UW(e,t){return ai.large*(1-t*(1-z((1-e)/.2,.35,1)))}const Qd=new Float32Array(Eo),jd=new Float32Array(Eo);function NW(e,t,n){const o=t.t;if(o>=Ny.retraitFin)return;const r=Mn(t.qx,0),s=Mn(t.qy,0),i=Mn(t.qx,Eo-1),a=Mn(t.qy,Eo-1),c=Math.hypot(i-r,a-s)||1,u=-(a-s)/c,f=(i-r)/c,d=o<Uy.accroche?1:gt((o-Ny.lache)/8);for(let p=0;p<Eo;p++){const m=p/(Eo-1),g=t.vib*Math.sin(Math.PI*m)*Math.sin(o*1.7+m*2);Qd[p]=Mn(t.qx,p)+u*g,jd[p]=Mn(t.qy,p)+f*g}const h=(p,m)=>{const g=Math.max(0,p-1),y=Math.min(Eo-1,p+1),b=Mn(Qd,y)-Mn(Qd,g),M=Mn(jd,y)-Mn(jd,g),v=Math.hypot(b,M)||1,A=m*UW(p/(Eo-1),d)/2;return[Mn(Qd,p)-M/v*A,Mn(jd,p)+b/v*A]};e.fillStyle=n,e.beginPath(),e.moveTo(...h(0,1));for(let p=1;p<Eo;p++)e.lineTo(...h(p,1));for(let p=Eo-1;p>=0;p--)e.lineTo(...h(p,-1));e.closePath(),e.fill()}function QW(e,t,n,o,r,s){e.strokeStyle=s,e.lineWidth=r,e.lineCap="round",e.beginPath(),e.ellipse(t.x,t.y,t.rx,t.ry,o,n?0:Math.PI,n?Math.PI:2*Math.PI),e.stroke()}function v9(e,t,n,o){if(t.t<Uy.accroche||t.t>=Ny.mue+Uy.efface)return;e.save(),e.globalAlpha*=1-cF(t.t);const r=Mn(t.qx,0)-t.vuX,s=Mn(t.qy,0)-t.vuY,i=Math.hypot(r,s)||1,a=r/i,c=s/i,u=Math.atan2(c,a)+Math.PI/2;for(const f of[-1.7,1.7])QW(e,{x:t.vuX+a*f,y:t.vuY+c*f,rx:5.7,ry:1.9},n,u,ai.large,o);e.restore()}function jW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,NW(e,t,n),v9(e,t,!1,n),e.restore())}function GW(e,t,n,o){!t.nee||t.a<=.005||(e.save(),e.globalAlpha=t.a*o,v9(e,t,!0,n),e.restore())}function zW(e,t,n,o){const r=document.createElement("canvas"),s=r.getContext("2d",{willReadFrequently:!0});if(!s)return[];s.font=t;const i=Math.ceil(s.measureText(e).width);r.width=i+4,r.height=Math.ceil(n*1.4+4),s.font=t,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#000",s.fillText(e,r.width/2,r.height/2);const a=s.getImageData(0,0,r.width,r.height).data,c=[];for(let u=o/2;u<r.height;u+=o)for(let f=o/2;f<r.width;f+=o)a[(Math.floor(u)*r.width+Math.floor(f))*4+3]>60&&c.push([f-r.width/2,u-r.height/2]);return c}const Gd=new Map;function VW(e){const t=`${e.police}|${e.texte}`;let n=Gd.get(t);return n||(n=Wk(zW(e.texte,e.police,e.corps,Math.max(2,e.corps*ps.pas))),Gd.size>8&&Gd.clear(),Gd.set(t,n)),n}const $w=(e,t)=>(e%t+t)%t,dc=8;function M9(e,t,n,o,r={dx:0,dy:0},s=!1){if(n<0)return;const i=ps,a=VW(t);if(!a.length)return;const c=Array.from({length:dc},()=>new Path2D),u=Array.from({length:dc},()=>new Path2D);for(const d of a){const{part:h,eclat:p,alpha:m}=tU(d,n,!1,s);if(m<=.01)continue;const g=t.x+d.tx,y=t.y+d.ty,b=o.x+d.u*o.w,M=o.y+d.v*o.h,v=g+(b-g)*h+Math.sin(h*Math.PI)*(d.v-.5)*40,A=y+(M-y)*h,w=h>0?o.x+$w(v+r.dx*h-o.x,o.w):v,L=h>0?o.y+$w(A+r.dy*h-o.y,o.h):A,E=.85+.15*Math.sin(n*5+d.phase),k=i.etoile.r*(.6+.8*d.taille)*h+i.eclat.r*p,P=(i.etoile.force*h+E*p)*m,S=Math.min(dc-1,Math.floor(P*dc));if(!(S<=0)&&(u[S].moveTo(w+k,L),u[S].arc(w,L,k,0,Math.PI*2),p>.05)){const T=i.eclat.halo*p;c[S].moveTo(w+T,L),c[S].arc(w,L,T,0,Math.PI*2)}}const f=_e.etoiles[0];for(let d=1;d<dc;d++){const h=(d+.5)/dc;e.fillStyle=`rgba(${f},${(h*i.eclat.force).toFixed(3)})`,e.fill(c[d]),e.fillStyle=`rgba(${f},${h.toFixed(3)})`,e.fill(u[d])}}let _u=null,Ou=null;function JW(e,t,n){const o=Qx(e,t);return{x:(ee()?0:-n*q*_.derive)+o.x,y:o.y}}function WW(e,t,n,o,r){if(ee())return;const s=Yx(),i=t.age*q,a=Math.round(s.lu/q),c=JW(t,n,t.age);(t.age<a||Ou?.tube!==t)&&(Ou={tube:t,...c}),!(i<s.lu)&&(_u?.tube!==t&&(_u={tube:t,texte:r()}),_u.texte&&M9(e,_u.texte,i-s.lu,o,{dx:c.x-Ou.x,dy:c.y-Ou.y}))}function HW(){_u=null,Ou=null}let Ah=null;function YW(e,t){const n={etoiles:[],ligne:[],lignes:[],demi:0,corps:t},o=document.createElement("canvas"),r=o.getContext("2d",{willReadFrequently:!0});if(!r)return n;const s=Xx({etape:e}).map(m=>m.texte),i=`800 ${t}px system-ui, -apple-system, sans-serif`;r.font=i;const a=s.map(m=>Math.ceil(r.measureText(m).width)),c=Math.max(...a),u=t*ns.interligne;o.width=c+4,o.height=Math.ceil(u*s.length+4),r.font=i,r.textAlign="left",r.textBaseline="middle",r.fillStyle="#000",s.forEach((m,g)=>r.fillText(m,2,2+u*(g+.5)));const f=r.getImageData(0,0,o.width,o.height).data,d=Math.max(2,t*ns.pas),h=[],p=[];for(let m=d/2;m<o.height;m+=d)for(let g=d/2;g<o.width;g+=d)f[(Math.floor(m)*o.width+Math.floor(g))*4+3]>128&&(h.push([g-o.width/2,m-o.height/2]),p.push(Math.min(s.length-1,Math.floor((m-2)/u))));return{etoiles:Wk(h),ligne:p,lignes:a.map((m,g)=>({g:2-o.width/2,d:2+m-o.width/2,y:2+u*(g+.5)-o.height/2})),demi:o.width/2,corps:t}}function XW(e,t){const n=Math.round(t.h*ns.corps),o=`${e}|${n}`;return Ah?.cle!==o&&(Ah={cle:o,texte:YW(e,n)}),Ah.texte}let _1=[],In=null;function KW(){return _1}const Iw=(e,t)=>(e%t+t)%t,Au=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},hc=8;function ZW(e,t,n,o,r,s){if(_1=[],!n){In=null;return}const i=ps,a=ns,c=ee(),u=o*q,f=n.repondu>=0?n.repondu*q:1/0,d=Qx(t,r),h={x:(c?0:-t.age*q*_.derive)+d.x,y:d.y};u<f||!In?In={tube:t,x:h.x,y:h.y,dx:0,dy:0}:In.tube!==t?Object.assign(In,{tube:t,x:h.x,y:h.y}):(In.dx+=h.x-In.x,In.dy+=h.y-In.y,In.x=h.x,In.y=h.y);const{dx:p,dy:m}=In,g=XW(n.etape,s);if(!g.etoiles.length)return;const{demi:y,corps:b}=g,M=Xx(n),v=Math.min(s.x+s.w*a.cote,s.x+s.w-y-12),A=s.y+s.h*a.hauteur,w=Xa(r),L=M.map((T,F)=>pU(n,F,o,c)),E=Array.from({length:hc},()=>new Path2D),k=Array.from({length:hc},()=>new Path2D);g.etoiles.forEach((T,F)=>{const B=L[g.ligne[F]];if(B<=0)return;const $=c?B:Au((B-T.allume*.75)/.25);let I=0;if(u>=f){const H=i.disperse*(1-i.ecart);I=c?1:Au((u-f-T.depart*i.disperse*i.ecart)/H)}if($<=.01)return;const R=1-I,N=p2(v+T.tx,A+T.ty,v,y,w.cx,w.cy,a.fuite),O=s.x+T.u*s.w,Y=s.y+T.v*s.h,W=N.x+(O-N.x)*I+Math.sin(I*Math.PI)*(T.v-.5)*40,te=N.y+(Y-N.y)*I,se=I>0?s.x+Iw(W+p*I-s.x,s.w):W,ge=I>0?s.y+Iw(te+m*I-s.y,s.h):te,V=.85+.15*Math.sin(u*5+T.phase),j=i.etoile.r*(.6+.8*T.taille)*I+i.eclat.r*N.s*R,X=(i.etoile.force*I+V*R)*$,G=Math.min(hc-1,Math.floor(X*hc));if(!(G<=0)&&(k[G].moveTo(se+j,ge),k[G].arc(se,ge,j,0,Math.PI*2),R>.05)){const H=i.eclat.halo*N.s*R;E[G].moveTo(se+H,ge),E[G].arc(se,ge,H,0,Math.PI*2)}});const P=tH(n),S=P&&u>=f?nH(_e.etoiles[0],s4(P,n.precedent),Au((u-f)/a.teinte)):_e.etoiles[0];for(let T=1;T<hc;T++){const F=(T+.5)/hc;e.fillStyle=`rgba(${S},${(F*i.eclat.force).toFixed(3)})`,e.fill(E[T]),e.fillStyle=`rgba(${S},${F.toFixed(3)})`,e.fill(k[T])}u>=f+i.disperse||M.forEach((T,F)=>{if(!T.reponse)return;const B=L[F];if(B<=0)return;const $=g.lignes[F],I=p2(v+$.g-a.ecart*b,A+$.y,v,y,w.cx,w.cy,a.fuite),R=p2(v+$.d,A+$.y,v,y,w.cx,w.cy,a.fuite),N=T.reponse===P;let O=B,Y=1;if(u>=f){const H=(u-f)/i.disperse;N?(Y=1+1.2*Math.sin(Math.min(1,H*2)*Math.PI*.5),O*=1-Au((H-.4)/.6)):O*=1-Au(H*3)}const W=c?1:1+.12*Math.sin(u*Math.PI*2*a.etoile.bat+F),te=Math.max(2.5,a.etoile.r*b*I.s)*W*Y,se=Math.max(8,a.etoile.halo*b*I.s)*W*Y,ge=s4(T.reponse,n.precedent);O>.01&&eH(e,I.x,I.y,te,se,ge,O);const V=b*a.interligne*Math.min(I.s,R.s),j=a.cible,X=Math.min(I.x-se,R.x)-j,G=Math.max(R.x,I.x+se)+j;_1.push({reponse:T.reponse,texte:T.texte,x:I.x,y:I.y,r:te,boite:{x:X,y:(I.y+R.y)/2-V/2,w:G-X,h:V},ouverte:B>=1&&!n.mode})})}function eH(e,t,n,o,r,s,i){const a=e.createRadialGradient(t,n,0,t,n,r),c=ns.etoile;a.addColorStop(0,`rgba(${s},${(c.force*i).toFixed(3)})`),a.addColorStop(.35,`rgba(${s},${(.35*c.force*i).toFixed(3)})`),a.addColorStop(1,`rgba(${s},0)`),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill();const u=r*c.long;e.strokeStyle=`rgba(${s},${(c.rayons*i).toFixed(3)})`,e.lineWidth=Math.max(.6,o*.18),e.lineCap="round",e.beginPath(),e.moveTo(t-u,n),e.lineTo(t+u,n),e.moveTo(t,n-u),e.lineTo(t,n+u),e.stroke(),e.fillStyle=`rgba(${_e.etoiles[0]},${i.toFixed(3)})`,e.beginPath(),e.arc(t,n,o,0,Math.PI*2),e.fill()}function tH(e){return e.mode?e.etape==="meme"?"meme":e.mode:null}function nH(e,t,n){const o=e.split(",").map(Number),r=t.split(",").map(Number);return o.map((s,i)=>Math.round(s+((r[i]??s)-s)*n)).join(",")}function oH(){Ah=null,_1=[],In=null}const qw=Math.PI*2,{trait:zd,juste:_w,faux:Ow}=le.couleurs;function Uw(e,t,n,o,r,s,i,a=1,c=1,u=1,f=!0){const d=t.pts[n],h=t.sols[n],p=cL(t,n,i),m=Math.max(2,Math.round(d.length*s)),g=e.globalAlpha;if(e.lineCap="round",e.lineJoin="round",f&&c>.002){e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],h);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*le.ombre*c,e.lineWidth=r*2.2,e.stroke(),e.beginPath();for(let w=0;w<m;w+=le.filsPas){const L=d[w];if(L.z-h<.4)continue;const[E,k]=p(L,h),[P,S]=p(L,L.z);e.moveTo(E,k),e.lineTo(P,S)}e.globalAlpha=g*le.fils*c,e.lineWidth=le.filsLarge,e.stroke()}e.strokeStyle=o,e.beginPath();for(let w=0;w<m;w++){const[L,E]=p(d[w],d[w].z);w?e.lineTo(L,E):e.moveTo(L,E)}e.globalAlpha=g*le.trainee*a,e.lineWidth=r*3.5*u,e.stroke(),e.globalAlpha=g*a,e.lineWidth=r*u,e.stroke();const[y,b]=p(d[0],d[0].z);e.globalAlpha=g*c,e.beginPath(),e.arc(y,b,r*1.6,0,qw),e.fillStyle=_e.fond,e.fill(),e.lineWidth=1.3,e.stroke();const M=d[m-1],[v,A]=p(M,M.z);e.globalAlpha=g*a,e.beginPath(),e.arc(v,A,r*1.2,0,qw),e.fillStyle=o,e.fill(),e.globalAlpha=g}function rH(e,t,n){const o=e.pts[t],r=o[o.length-1];return cL(e,t,n)(r,r.z)}function w9(e,t,n){const{x:o,y:r,w:s,h:i}=t;e.beginPath(),e.moveTo(o+n,r),e.arcTo(o+s,r,o+s,r+i,n),e.arcTo(o+s,r+i,o,r+i,n),e.arcTo(o,r+i,o,r,n),e.arcTo(o,r,o+s,r,n),e.closePath()}const[sH,iH,aH]=_e.fondRgb,cH=`rgba(${sH},${iH},${aH},${le.carte.fond})`;function Qy(e,t,n,o,r=!1,s=null,i=null){if(o<=0)return;const a=le.carte,c=e.globalAlpha;for(let u=t.pts.length-1;u>=0;u--){const f=nm(t,u,n);if(f.alpha<=0||f.boite.x+f.boite.w<n.x-f.boite.h)continue;const d=i?i(u):{part:1,alpha:1};if(d.alpha<=0)continue;const h=NU(t,u),p=s?s(u,f):0;if(p>=1)continue;const m=p>0?Math.pow(1-p,1.6):1,g=p>0?(1-p)*(1-p):1,y=p>0?1+(xe.page.bavure-1)*p:1,b=c*o*d.alpha*f.alpha;e.save(),r||e.translate((1-d.alpha)*n.w*a.arrivee,0),f.angle&&(e.translate(f.cx,f.cy),e.rotate(f.angle),e.translate(-f.cx,-f.cy)),w9(e,f.boite,a.rayon*f.s),e.globalAlpha=b*g,e.fillStyle=cH,e.fill();const M=h.tenu,v=M&&t.verdict>=0?h.faux?Ow:_w:null;e.strokeStyle=v??zd,e.globalAlpha=b*g*(M?a.bordPris:a.bord),e.lineWidth=M?1.6:1,e.stroke(),f.trace>0&&(e.save(),e.clip(),e.globalAlpha=b*h.alpha*f.trace,Uw(e,t,u,h.faux?Ow:zd,2.2,d.part,f,m,g,y),u===t.iVrai&&dL(t)&&(e.globalAlpha=b*f.trace,Uw(e,t,u,_w,3,UU(t,r),f,m,g,y,!1)),e.restore()),f.trace>0&&(uH(e,aL(f),M,v??zd,b*g*f.trace),lH(e,u+1,f,v??zd,b*g*f.trace)),e.restore()}e.globalAlpha=c}function lH(e,t,n,o,r){const s=le.carte.numero;e.globalAlpha=r*s.force,e.fillStyle=o,e.font=`600 ${Math.round(s.corps*n.s)}px ui-monospace,SFMono-Regular,Menlo,monospace`,e.textAlign="left",e.textBaseline="top",e.fillText(String(t),n.boite.x+s.marge*n.s,n.boite.y+s.marge*n.s)}function uH(e,t,n,o,r){const s=t.w/18;e.globalAlpha=r*(n?1:le.carte.bordPris*.85),e.strokeStyle=o,e.lineWidth=1.5*s,w9(e,t,3*s),e.stroke(),n&&(e.lineWidth=2.2*s,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t.x+4.5*s,t.y+9.5*s),e.lineTo(t.x+7.8*s,t.y+12.8*s),e.lineTo(t.x+13.5*s,t.y+5.5*s),e.stroke())}let Uu=null;function A9(e,t,n,o,r=!1){r||t.verdict<0||(Uu?.ch!==t&&(Uu={ch:t,texte:o()}),Uu.texte&&M9(e,Uu.texte,t.verdict*q,n,void 0,t.cache&&!Ms(t)))}function fH(){Uu=null}const dH=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},hH=8,pH=350,mH=.0015;function Ts(e,t,n){const o=document.createElement(e);return o.className=t,n!==void 0&&(o.textContent=n),o}function gH(e){const t=Ts("div","tc");t.style.visibility="hidden",t.inert=!0;const n=Ts("div","tc-tete"),o=Ts("div","tc-textes"),r=Ts("p","tc-question",RU),s=Ts("p","tc-verdict");s.setAttribute("role","status");const i=Ts("p","tc-aide");o.append(r,s,i);const a=Ts("button","btn tc-valider","Valider");a.type="button",n.append(o,a);const c=Ts("button","tc-case");c.type="button",c.setAttribute("role","checkbox"),c.setAttribute("aria-checked","false"),t.append(n,c),e.append(t);let u=null;c.addEventListener("click",()=>{u&&lL(u)}),a.addEventListener("click",()=>{u&&fL(u)});const f=new WeakMap,d=(g,y,b)=>{f.get(g)!==y&&(f.set(g,y),b())},h=(g,y)=>{g.style.visibility=y?"":"hidden"},p=new WeakMap,m=(g,y)=>{const b=Math.round(Math.max(0,Math.min(1,y))*100)/100;p.get(g)!==b&&(p.set(g,b),g.style.opacity=String(b),h(g,b>0))};return{racine:t,poser(g,y,b,M,v=""){u=g,d(t,`${y.x},${y.y},${y.w},${y.h},${b},${M}`,()=>{Object.assign(t.style,{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`,opacity:String(b),visibility:b>0?"":"hidden"}),t.inert=!M});const A=g.verdict>=0,w=Ms(g),L=A?g.verdict*q:-1,E=ee(),k=A?E?Math.max(0,1-L/ps.disperse):0:1;m(r,k);const P=le.question,S=A?E?L>=P.verdictDe?1:0:dH((L-P.verdictDe)/P.verdictEn):0,T=IU(g);d(s,T,()=>{s.textContent=T}),m(s,S);const F=A?v:"";d(i,F,()=>{i.textContent=F}),m(i,S);const B=uL(g);d(a,`${A},${B},${M}`,()=>{h(a,M&&!A),a.disabled=!B});const $=A?g.choisi===g.ici:g.coche===g.ici,I=g.bascule<0&&g.glisse===0,R=aL(nm(g,g.ici,y)),N=I?`${R.x-y.x},${R.y-y.y},${R.w}`:"part";d(c,`${$},${A},${w},${N}`,()=>{c.setAttribute("aria-checked",String($)),c.setAttribute("aria-label",`Tracé ${g.ici+1}`),c.disabled=A,h(c,I),I&&Object.assign(c.style,{left:`${R.x-y.x}px`,top:`${R.y-y.y}px`,width:`${R.w}px`,height:`${R.h}px`})})},mesurerQuestion(g){return Jk(r,g)},cacher(){u=null,d(t,"cachee",()=>{t.style.visibility="hidden",t.inert=!0})},retirer(){u=null,ie(t),t.remove()}}}function yH(e,t,n){const o=new Map;let r=null,s=null,i=0;const a=(m,g)=>{const y=e.getBoundingClientRect();return[m-y.left,g-y.top]},c=()=>{const[m,g]=[...o.values()],[y,b]=a((m[0]+g[0])/2,(m[1]+g[1])/2);return{d:Math.hypot(m[0]-g[0],m[1]-g[1]),x:y,y:b}},u=m=>{const g=qu(m);return[g.x+g.w/2,g.y+g.h/2]},f=m=>{const{ch:g,b:y,ouvert:b}=t();if(!(!g||!b)){if(e.setPointerCapture?.(m.pointerId),o.set(m.pointerId,[m.clientX,m.clientY]),o.size===2){const M=c(),[v,A]=u(y);r={d0:M.d,z0:g.zoom,px:g.pan.x,py:g.pan.y,cx:M.x-v,cy:M.y-A},s&&(s.glisse=!0),l4(g,0);return}s={x:m.clientX,y:m.clientY,px:g.pan.x,py:g.pan.y,t:performance.now(),glisse:!1,sens:null,dernierY:m.clientY}}},d=m=>{o.has(m.pointerId)&&o.set(m.pointerId,[m.clientX,m.clientY]);const{ch:g,b:y,ouvert:b}=t();if(!g||!b)return;if(r&&o.size>=2){const A=c(),[w,L]=u(y),E=r.z0*A.d/Math.max(r.d0,1);v1(g,E,{x:A.x-w-(r.cx-r.px)*E/r.z0,y:A.y-L-(r.cy-r.py)*E/r.z0});return}if(!s)return;const M=m.clientX-s.x,v=m.clientY-s.y;if(Math.hypot(M,v)>hH&&(s.glisse=!0),!!s.glisse){if(g.zoom>1.01){v1(g,g.zoom,{x:s.px+M,y:s.py+v});return}if(s.sens??=Math.abs(v)>Math.abs(M)?"tour":"cartes",s.sens==="cartes"){l4(g,M/qu(y).ecart);return}DU(g,(s.dernierY-m.clientY)/(qu(y).h*le.tour.parHauteur)),s.dernierY=m.clientY}},h=m=>{if(o.delete(m.pointerId),r){o.size<2&&(r=null),s=null;return}const g=s;o.size===0&&(s=null);const{ch:y,b,ouvert:M}=t();if(!g||!y||g.glisse&&g.sens==="tour")return;if(g.glisse){const L=Math.max(1,performance.now()-g.t)/1e3;PU(y,(m.clientX-g.x)/qu(b).ecart/L);return}if(m.type!=="pointerup"||o.size>0||!M||y.verdict>=0)return;const[v,A]=a(m.clientX,m.clientY);if(!SU(y,b,v,A))return;const w=performance.now();w-i<pH?(BU(y),i=0):i=w},p=m=>{const{ch:g,ouvert:y}=t();!g||!y||(m.preventDefault(),TU(g,Math.exp(-m.deltaY*mH)))};return e.addEventListener("pointerdown",f),e.addEventListener("pointermove",d),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),e.addEventListener("wheel",p,{passive:!1}),()=>{e.removeEventListener("pointerdown",f),e.removeEventListener("pointermove",d),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h),e.removeEventListener("wheel",p)}}const C9=.05;function O1(e,t,n=0,o=0,r=1,s){e.beginPath();for(const i of QL){if(i.h<=t||s?.(i.i))continue;const a=i.s/2+C9;e.rect(n+(i.x-a)*r,o+(i.y-a)*r,2*a*r,2*a*r)}e.clip()}function k9(e,t,n,o,r=C9,s){e.beginPath();for(let i=0;i<2;i++){const[a,c]=n[i],u=jL[i];for(let f=0;f<u.length;f++){const d=u[f];d.h<=t||s?.(i,f)||e.rect(a+(d.u-Ks/2)*o-r,c+(d.v-Ks/2)*o-r,Ks*o+2*r,Ks*o+2*r)}}e.clip()}function bH(e,t,n,o,r){if(t.echelle<=.01)return;const s=sm(o)*t.echelle,i=1.5*(1-.3*o)*t.echelle,a=s-i-.4*t.echelle;if(e.save(),r>ga){e.beginPath();for(const c of jL[n])c.h<=r||e.rect(t.x+(c.u-Ks/2)*s-.1,t.y+(c.v-Ks/2)*s-.1,Ks*s+.2,Ks*s+.2);e.clip()}e.fillStyle=et,e.beginPath(),e.arc(t.x,t.y,s,0,Math.PI*2),e.fill(),e.strokeStyle=J,e.lineWidth=Math.max(.5,.4*t.echelle),e.stroke(),e.fillStyle=J,e.beginPath(),e.arc(t.x+Math.cos(t.tour)*a,t.y+Math.sin(t.tour)*a,i,0,Math.PI*2),e.fill(),e.restore()}function L9(e,t,n,o,r,s,i,a=!1){const c=VN(t,a);if(!c.length)return;const u=s/375;e.save(),e.beginPath();for(const{q:f,k:d}of c){const h=f.s*r/2,p=n+f.x*r+Math.cos(f.an)*f.loin*u*d,m=o+f.y*r+Math.sin(f.an)*f.loin*u*d;e.rect(p-h,m-h,2*h,2*h)}e.fillStyle=J,e.fill(),e.globalAlpha*=ot.lisereA,e.lineWidth=ot.lisere,e.strokeStyle=i,e.stroke(),e.restore()}let Ch=null;function xH(e,t,n){const o=`${e.x}|${e.y}|${n}`;return Ch?.cle!==o&&(Ch={cle:o,ch:WN(e,t)}),Ch.ch}rd(()=>{Ch=null});let Tn=null,Qr=null,Nc=null,jy=null,m0=null;const kh=(e,t)=>({x:0,y:0,w:e,h:t});function E9(){const e=D("tawCanvas"),t=D("tawStage");if(!e||!t)return{x:0,y:0};const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();return{x:Math.round(n.left-o.left-t.clientLeft),y:Math.max(0,Math.round(n.top-o.top-t.clientTop))}}const S9=()=>E9().y;function P9(e,t){const{x:n,y:o}=E9();return{x:n,y:0,w:e,h:t+o}}const hf=(e,t)=>{const n=S9();return{x:0,y:-n,w:e,h:t+n}};function T9(){const e={rogne:G0(),rayonMax:1/0,zephyr:!0,lueur:1};return l.gcT<NN&&!ee()?{...e,balle:vH}:e}function vH(e,t,n,o,r){const s=l.gcT,i=o/as;L9(e,s,t,n,i,l.height,et);const a=Xg(s);if(!(a>=W0)){if(a<=ga){r();return}e.save(),O1(e,a,t,n,i),r(),e.restore()}}let wn=null;function MH(){const e=D("cassureFond"),t=U.largeur,n=U.hauteur;if(!e||!(t>0)||!(n>0))return null;if(!wn||wn.canvas!==e){const s=e.getContext("2d");if(!s)return null;wn={canvas:e,ctx:s,l:0,h:0,dpr:0}}const o=window.devicePixelRatio||1;(wn.l!==t||wn.h!==n||wn.dpr!==o)&&(e.width=Math.round(t*o),e.height=Math.round(n*o),wn.l=t,wn.h=n,wn.dpr=o);const{ctx:r}=wn;return r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,t,n),r}function D9(){wn&&(wn.canvas.width=0,wn.canvas.height=0,wn=null)}function wH(e,t){const n=l.gcTube,o=l.gcPhase,r=ee(),s=o==="effondrement"||o==="entree"||(o==="tube"||o==="choix")&&n&&rx(n.sortie,r).opacite>0;if(!n||!s){D9();return}const i=MH();if(!i)return;if(i.translate(U.origine.x,U.origine.y),o==="effondrement"||o==="entree"){AH(i,e,t);return}const a=i.globalAlpha;i.globalAlpha=a*iU(l.gcEssais,l.gcT,r),l.gcQuestion&&ZW(i,n,l.gcQuestion,l.gcT,kh(e,t),G0()),jg(i,n,kh(e,t),T9()),!l.gcQuestion&&Kk(l.gcEssais)&&WW(i,n,kh(e,t),G0(),()=>{const c=D("tawCanvas");return Qr&&c?Qr.mesurerAnnonce(c):null}),i.globalAlpha=a}rd(D9);function AH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return;const r=l.gcT,s=kh(t,n),i=e.globalAlpha;if(ee()){const T=Ho(r).entree;if(T<=0)return;e.globalAlpha=i*T,jg(e,o,s,T9()),e.globalAlpha=i;return}const a=SC(r);if(a<CH)return;const c=wl(r,!1),u=wl(Math.max(gs,r-IO),!1);if(!(c.r>.5)||!(u.r>.5))return;const f=Xa(s),d=c.r/_k(),h=G0(),p=Math.max(h.x,u.x-u.r),m=Math.max(h.y,u.y-u.r),g=Math.min(h.x+h.w,u.x+u.r),y=Math.min(h.y+h.h,u.y+u.r);if(!(g>p)||!(y>m))return;const b=(T,F)=>[f.cx+(T-c.x)/d,f.cy+(F-c.y)/d],[M,v]=b(p,m),[A,w]=b(g,y);e.save(),e.globalAlpha=i*a,e.translate(c.x,c.y),e.scale(d,d),e.translate(-f.cx,-f.cy),jg(e,o,s,{rogne:{x:M,y:v,w:A-M,h:w-v},rayonMax:u.r/d*(1+kH),zephyr:!1,lueur:eL(r)}),e.restore();const L=h.x-u.x,E=h.x+h.w-u.x,k=h.y-u.y,P=h.y+h.h-u.y;Math.max(Math.hypot(L,k),Math.hypot(E,k),Math.hypot(L,P),Math.hypot(E,P))<=u.r||(e.save(),e.globalCompositeOperation="destination-out",e.beginPath(),e.rect(p,m,g-p,y-m),e.arc(u.x,u.y,u.r,0,Math.PI*2,!0),e.fill(),e.restore())}const CH=.01,kH=.05;function LH(e){const t=D("lavisFond")?.clientHeight||l.height;return i1(e,t).y-U.origine.y}function EH(e,t,n){const o=l.gcChoix;if(l.gcPhase!=="retour"||!o)return;const r=bs();if(ee()){Qy(e,o,hf(t,n),Pg(r),!0);return}const i=D("lavisFond")?.clientHeight||l.height,a=U.origine.y,c=hf(t,n),u=s5(r,a+c.y+le.haut/2,i,!1);if(u<1&&l.gcTube){const f=e.globalAlpha;e.globalAlpha=f*(1-u),A9(e,o,c,B9),e.globalAlpha=f}Qy(e,o,c,1,!1,(f,d)=>s5(r,a+d.caseY,i,o.verdict>=0&&f===o.iVrai))}function SH(e,t){const n=l.gcChoix;if(!n)return null;const o=nm(n,n.iVrai,hf(e,t)),[r,s]=rH(n,n.iVrai,o);return{x:r,y:s}}let Gi={masque:"",stick:"",bandeau:""};function PH(e,t,n){if(l.gcPhase!=="retour")return;const o=bs(),r=ee(),s=l.gcChoix,i=D("tawCanvas");if(Tn&&s&&i){const u=LH(o),f=xe.page.masque,d=r?Pg(o)<=0:u-f>=n,h=S9();Tn.poser(s,P9(t,n),d?0:r?Math.round(Pg(o)*100)/100:1,!1);const p=r||d||u+h<=0?"":`linear-gradient(to bottom, transparent ${(u+h-f).toFixed(1)}px, #000 ${(u+h).toFixed(1)}px)`;p!==Gi.masque&&(Gi.masque=p,Tn.racine.style.maskImage=p,Tn.racine.style.setProperty("-webkit-mask-image",p))}const a=`${Math.round(o*60)}`;a!==Gi.bandeau&&(Gi.bandeau=a,VC((u,f)=>tI(u,f,o,r)));const c=(r?o>=BC.main?1:0:nI(o)).toFixed(2);if(c!==Gi.stick){Gi.stick=c;const u=D("tawStick");u&&(u.style.opacity=c==="1.00"?"":c)}}function TH(e,t,n){const o=l.gcTube;if(!o||l.gcPhase!=="tube"&&l.gcPhase!=="choix")return!1;const r=hf(t,n),s=l.gcChoix,i=ee();if(RH(),BH(Kk(l.gcEssais)?!l.gcQuestion&&!s?oU(o.age,i):0:null,aU(l.gcEssais,l.gcT,i)),!s)return Tn?.cacher(),!0;const a=AU(o,i);A9(e,s,r,B9,i),Qy(e,s,r,1,i,null,u=>CU(o,u,i));const c=D("tawCanvas");return c&&FH(c).poser(s,P9(t,n),a,Lh(),DH(s)),!0}function DH(e){const t=l.gcEssais;return!t||e.verdict<0||!Ms(e)?"":cU(t)}function B9(){const e=D("tawCanvas");return Tn&&e?Tn.mesurerQuestion(e):null}function BH(e,t){if(!(!Qr&&(e??0)<=0&&t.alpha<=0)){if(!Qr){const n=D("tawStage");if(!n)return;Qr=rU(n)}Qr.annonce(e),Qr.etiquette(t.texte,t.alpha)}}function RH(){const e=l.gcQuestion,t=KW(),n=D("tawCanvas");if(!e||!n||!t.length&&!Nc)return;if(!Nc){const u=document.createElement("div");u.className="tube-question",u.setAttribute("role","group"),(n.parentElement??document.body).append(u),Nc={racine:u,boutons:new Map,ecrit:""}}const o=Nc,r=l.phase==="play"&&l.gcPhase==="tube",s=n.offsetLeft,i=n.offsetTop,a=`${e.etape}|${r}|${t.map(u=>`${u.reponse}:${Math.round(u.boite.x)},${Math.round(u.boite.y)},${Math.round(u.boite.w)},${Math.round(u.boite.h)},${u.ouverte}`).join(";")}`;if(a===o.ecrit)return;o.ecrit=a,o.racine.setAttribute("aria-label",Xx(e)[0].texte);const c=new Set;for(const u of t){c.add(u.reponse);let f=o.boutons.get(u.reponse);if(!f){f=document.createElement("button"),f.type="button",f.className="tube-etoile";const d=u.reponse;f.addEventListener("click",h=>{h.stopPropagation(),yv(d)}),o.boutons.set(d,f),o.racine.append(f)}f.setAttribute("aria-label",u.texte),f.disabled=!(r&&u.ouverte),Object.assign(f.style,{left:`${Math.round(s+u.boite.x)}px`,top:`${Math.round(i+u.boite.y)}px`,width:`${Math.round(u.boite.w)}px`,height:`${Math.round(u.boite.h)}px`})}for(const[u,f]of o.boutons)c.has(u)||(f.remove(),o.boutons.delete(u))}function FH(e){return Tn||(Tn=gH(D("tawStage")??e.parentElement??document.body),jy=yH(e,()=>({ch:l.gcChoix,b:hf(l.width,l.height),ouvert:Lh()})),m0=t=>{const n=l.gcChoix;if(!(!n||!Lh())){if(t.key==="ArrowLeft"||t.key==="ArrowRight")qU(n,t.key==="ArrowRight"?1:-1);else if(t.key==="Enter")t.repeat||_U(n);else return;t.preventDefault(),t.stopPropagation()}},window.addEventListener("keydown",m0,!0),Tn.racine.addEventListener("click",t=>{Lh()||(t.preventDefault(),t.stopPropagation())},!0),Tn)}function Lh(){return l.phase==="play"&&l.gcPhase==="choix"&&!!l.gcChoix&&!!l.gcTube&&kU(l.gcTube)}function $H(){Tn?.retirer(),Tn=null,Nc?.racine.remove(),Nc=null,Qr?.retirer(),Qr=null,HW(),fH(),oH(),jy?.(),jy=null,m0&&window.removeEventListener("keydown",m0,!0),m0=null}function IH(){$H(),Gi={masque:"",stick:"",bandeau:""}}rd(IH);let x,Eh=null;function Co(e){return Eh??e}function qH(e){x=e}let Nw=!1,Qw=!1;function _H(e,t){if(e===Nw&&t===Qw)return;Nw=e,Qw=t;const n=x.canvas?.parentElement;n&&(n.classList.toggle("clignote",e),n.classList.toggle("pale",t))}function U1(e,t,n,o,r){x.beginPath(),x.moveTo(e+r,t),x.arcTo(e+n,t,e+n,t+o,r),x.arcTo(e+n,t+o,e,t+o,r),x.arcTo(e,t+o,e,t,r),x.arcTo(e,t,e+n,t,r),x.closePath()}function OH(e){const t=!!e.ar,n=()=>{t?x.stroke():x.fill()},o=e.y??0;if(e.t==="dot")x.beginPath(),x.arc(e.x,o,(e.s??0)*.5,0,7),n();else if(e.t==="square"){const r=e.s??0;U1(e.x-r/2,o-r/2,r,r,4),n()}else if(e.t==="diamond"){const r=(e.s??0)*.62;x.beginPath(),x.moveTo(e.x,o-r),x.lineTo(e.x+r,o),x.lineTo(e.x,o+r),x.lineTo(e.x-r,o),x.closePath(),n()}else{const r=e.w??0,s=e.h??0;U1(e.x-r/2,o-s/2,r,s,Math.min(r,s)/2),n()}}function R9(e,t,n){const o=[],r=[];for(let s=0;s<=n;s++){const i=s/n,[a,c]=e(i),[u,f]=e(Math.min(1,i+.01)),[d,h]=e(Math.max(0,i-.01)),p=-(f-h),m=u-d,g=Math.hypot(p,m)||1,y=t(i)/2;o.push([a+p/g*y,c+m/g*y]),r.push([a-p/g*y,c-m/g*y])}x.beginPath();for(const[s,i]of o.entries())s===0?x.moveTo(i[0],i[1]):x.lineTo(i[0],i[1]);for(let s=r.length-1;s>=0;s--){const i=r[s];i&&x.lineTo(i[0],i[1])}x.closePath(),x.fill()}function F9(e,t){const n=t*Math.PI/2-Math.PI/2,o=Math.cos(n),r=Math.sin(n);R9(s=>{const i=Math.sin(s*3)*1.2;return[o*e*1.1*s-r*i,r*e*1.1*s+o*i]},s=>e*.38*Math.pow(1-s,.8)+.4,24)}function $9(e,t){const n=t*Math.PI/2-Math.PI/4,o=Math.cos(n),r=Math.sin(n);R9(s=>[o*e*.5*s,r*e*.5*s],s=>e*.14*(1-s)+.3,8)}function Gy(e,t){x.fillStyle=e;for(let n=0;n<4;n++)F9(t,n);x.fillStyle=nd(e,.35);for(let n=0;n<4;n++)$9(t,n)}function UH(e,t,n){x.fillStyle=e,F9(t,n),x.fillStyle=nd(e,.35),$9(t,n)}function I9(e,t,n){x.beginPath(),x.moveTo(e,t-n),x.lineTo(e+n,t),x.lineTo(e,t+n),x.lineTo(e-n,t),x.closePath()}function NH(e){return l.injPhase!=="blink"||Math.floor((l.injT+12-4*e)/6)%2===1?1:.2}function zy(e,t){if(e.muet)return;const n=dg(e),o=(.3+.7*z((e.life??0)/Math.max(1,e.fuse??1),0,1))*il;x.save(),x.globalAlpha=o,x.strokeStyle=J,x.fillStyle=J,x.lineWidth=1.4,x.lineCap="round",n.forEach((r,s)=>{const i=Math.cos(r),a=Math.sin(r);x.globalAlpha=o*NH(s);const[c,u]=t(i,a),f=c+i*8,d=u+a*8;x.beginPath(),x.moveTo(c,u),x.lineTo(f,d),x.stroke();const h=-a,p=i;x.beginPath(),x.moveTo(f,d),x.lineTo(f-i*3+h*2.2,d-a*3+p*2.2),x.lineTo(f-i*3-h*2.2,d-a*3-p*2.2),x.closePath(),x.fill()}),x.restore()}function Vd(e){return e==="mote"?Ea:xi}function QH(e,t){const n=1+.06*Math.sin(t*1.6);return Math.max(0,e*.6*n-Tp/2)}function q9(e,t,n,o,r,s=Dp.lavis){TL(x,e,t,n,o,r,s)}function _9(e){const{couleur:t,alpha:n}=ch(e*Er.terniT,Kl);return{couleur:t,alpha:n,queue:nd(t,ai.encre),alphaQueue:n*ai.opacite}}function jH(){const e=l.porteur;if(!e)return;const{queue:t,alphaQueue:n}=_9(e.terni);jW(x,e,t,n)}function GH(){const e=l.porteur;if(!e)return;const{couleur:t,alpha:n,queue:o,alphaQueue:r}=_9(e.terni);GW(x,e,o,r),!(e.relais<0||e.a<=.005)&&(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.scale(e.sx,e.sy),x.globalAlpha=1,q9(0,0,e.largeur,t,e.a*n),x.restore())}function Vy(e){const t=e.y??0;if(e.t==="bomb"){const o=ed(e);return(r,s)=>[e.x+r*(o+2),t+s*(o+2)]}const n=td(e)+2;return(o,r)=>{const s=Math.min(n/Math.max(.001,Math.abs(o)),n/Math.max(.001,Math.abs(r)));return[e.x+o*s,t+r*s]}}function zH(e){const t=e.gc,n=fv(e),o=l.gcT,r=e.x-t.x0,s=ui(e)-t.y0;x.globalAlpha=n,x.fillStyle=e.t==="gate"?(e.flash??0)>0?La:Co(Ye):Co(J),x.beginPath();let i=!1;for(const a of t.eclats)a.avale>=0&&(i=!0),!(a.cache>=0&&a.cache<=o||a.avale>=0)&&jw(a.poly,r,s);x.fill();for(let a=i?va:0;a>0;a--){let c=0;for(const u of t.eclats)u.avale<0||O9(_N(u))!==a||(c||x.beginPath(),jw(u.poly,r,s),c++);c&&(x.globalAlpha=n*a/va,x.fill())}x.globalAlpha=n,il=n*OL(e),(e.t==="bomb"||e.t==="bombsq")&&il>0&&zy(e,Vy(e)),il=1,x.globalAlpha=1}const va=8;function O9(e){return Math.max(0,Math.min(va,Math.round(e*va)))}function jw(e,t,n){x.moveTo(e[0]+t,e[1]+n);for(let o=2;o<e.length;o+=2)x.lineTo(e[o]+t,e[o+1]+n);x.closePath()}let il=1,Nu=1;function Jy(e){const t=e.y??0;if(e.t==="gate"){x.fillStyle=(e.flash??0)>0?La:Co(Ye);const n=e.cy??0,o=e.half??0,r=e.gap??0,s=e.w??me;x.beginPath(),x.moveTo(e.x,n-o),x.lineTo(e.x+s,n-o),x.lineTo(e.x+s/2,n-r/2),x.closePath(),x.fill(),x.beginPath(),x.moveTo(e.x,n+o),x.lineTo(e.x+s,n+o),x.lineTo(e.x+s/2,n+r/2),x.closePath(),x.fill();return}if(e.t==="dislo"){const n=(e.ax??0)*(e.ec??0)*.5,o=(e.ay??0)*(e.ec??0)*.5;x.save(),x.translate(e.x-n,t-o),x.rotate(e.rotB??0),Gy(hn(Vd("dislo")),(e.rB??0)/.92),x.restore();return}if(e.t==="bcercle"){const n=e.terni===void 0?null:ch(e.terni,hn(xi),pr),o=n?n.couleur:hn(Vd("bcercle")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.fillStyle=o,x.beginPath(),x.arc(0,0,(e.s??0)*.5,0,7),x.fill(),x.restore(),x.globalAlpha=r;return}if(e.t==="betoile"){const n=e.terni===void 0?null:ch(e.terni,hn(xi),pr),o=n?n.couleur:hn(Vd("betoile")),r=x.globalAlpha;n&&(x.globalAlpha=r*n.alpha),x.save(),x.translate(e.x,t),x.rotate(e.rot0??0);const s=(e.s??0)*.5/.92;e.branche!==void 0?UH(o,s,e.branche):Gy(o,s),x.restore(),x.globalAlpha=r;return}if(e.t==="mote"){const{couleur:n,alpha:o}=e.terni===void 0?{couleur:hn(Vd("mote")),alpha:1}:ch(e.terni,hn(Ea)),r=x.globalAlpha;x.globalAlpha=r*o,x.beginPath(),e.arcL!==void 0?(x.strokeStyle=n,x.lineWidth=Tp,x.lineCap="round",x.arc(e.x,t,(e.s??0)*.5,e.arcA??0,(e.arcA??0)+e.arcL),x.stroke(),x.lineCap="butt"):(x.fillStyle=n,x.arc(e.x,t,(e.s??0)*.5,0,7),x.fill()),x.globalAlpha=r;return}if(e.t==="batt"){x.fillStyle=Co(Ye);const n=w8(e);x.beginPath(),x.moveTo(n[0],n[1]),x.lineTo(n[2],n[3]),x.lineTo(n[4],n[5]),x.closePath(),x.fill();return}if(e.t==="couloir"){x.fillStyle=Co(J);for(const{cote:n,rect:o}of ms(e,l.height)){const[r,s,i,a]=o,c=EL(e,n);x.fillRect(r+c,s,i-r,a-s)}return}if(e.t==="bomb"){x.fillStyle=Co(J),x.strokeStyle=Co(J),x.lineWidth=2;const n=ed(e);x.beginPath(),x.arc(e.x,t,n,0,7),w1(e)?x.stroke():x.fill(),zy(e,Vy(e));return}if(e.t==="bombsq"){x.fillStyle=Co(J),x.strokeStyle=Co(J),x.lineWidth=2;const n=td(e);U1(e.x-n,t-n,n*2,n*2,3),w1(e)?x.stroke():x.fill(),zy(e,Vy(e));return}if(e.t==="heart"){const n=e.rare?Ea:Kl,o=e.rare&&!ee()?Oz(e.battu??0):1,r=(e.s??0)*uv*o;q9(e.x,t,r,n,1,Dp.cueilli),e.rare&&(x.globalAlpha=.75*Nu,x.strokeStyle=nd(n,.35),x.lineWidth=.8,x.beginPath(),PL(x,e.x,t,r+nn.cerne),x.stroke()),x.globalAlpha=1;return}x.fillStyle=Co(J),x.strokeStyle=Co(J),x.lineWidth=2,OH(e)}function VH(e,t){return Math.sin(e*3+t*1.1)*.5+Math.sin(e*5-t*.7)*.3+Math.sin(e*8+t*1.7)*.2}function Gw(e,t,n,o,r){const i=[],a=[];for(let c=0;c<28;c++){const u=c/28*6.2832,f=n*(1+o*(.5+.5*VH(u,r)));i.push(e+Math.cos(u)*f),a.push(t+Math.sin(u)*f)}x.beginPath(),x.moveTo((i[27]+i[0])/2,(a[27]+a[0])/2);for(let c=0;c<28;c++){const u=(c+1)%28;x.quadraticCurveTo(i[c],a[c],(i[c]+i[u])/2,(a[c]+a[u])/2)}x.closePath()}const zw=new WeakMap;function JH(e){const t=zt()*rn.dessin,n=e.ring,o=e.fade;if(o<=0)return;const r=t*rn.halo;x.save(),x.translate(e.x,e.y),x.rotate(Math.sin(n*.23)*.3),x.scale(1.16+.1*Math.sin(n*.31),.86+.09*Math.cos(n*.27));const s=x.createRadialGradient(0,0,t*.55,0,0,r);s.addColorStop(0,`rgba(22,22,15,${(.9*o).toFixed(3)})`),s.addColorStop(.22,`rgba(22,22,15,${(.5*o).toFixed(3)})`),s.addColorStop(.55,`rgba(22,22,15,${(.17*o).toFixed(3)})`),s.addColorStop(1,"rgba(22,22,15,0)"),x.fillStyle=s,x.beginPath(),x.arc(0,0,r,0,6.2832),x.fill(),x.restore(),x.fillStyle=J;const i=t*DD+Sx()*rn.pouss;if(!e.dust){e.dust=[];for(let h=0;h<40;h++)e.dust.push({a:Math.random()*6.2832,r:t*1.4+Math.random()*(i-t*1.4),s:.5+Math.random()*1.1,v:.5+Math.random()*.9})}const a=(zw.get(e)??0)+1;zw.set(e,a);const c=Math.min(1,a/60),u=c*c*(3-2*c),f=t*1.4+(i-t*1.4)*u;for(const h of e.dust){if(h.r-=(.35+22/Math.max(t,h.r))*h.s*.55,h.a+=.9/Math.max(4,h.r*.16)*h.s,h.r<=t*.85&&(h.r=i,h.a=Math.random()*6.2832),h.r>f)continue;const p=Math.min(1,(h.r-t*.85)/(t*1.6)),m=Math.min(1,(f-h.r)/Math.max(8,t*1.2));x.globalAlpha=(.16+.5*(1-Math.min(1,h.r/i)))*p*m*u*o,x.beginPath(),x.arc(e.x+Math.cos(h.a)*h.r,e.y+Math.sin(h.a)*h.r*.84,h.v,0,6.2832),x.fill()}const d=1+.045*(.5+.5*Math.sin(n*1.6));x.globalAlpha=.32*o,Gw(e.x,e.y,t*d*1.26,.3,n*.9+1.7),x.fill(),x.globalAlpha=o,Gw(e.x,e.y,t*d,.22,n*.9),x.fill(),x.globalAlpha=1}function Vw(e,t,n,o,r=1){const s=1-r,i=3.5*(1-s);i>.55?(x.fillStyle=et,x.beginPath(),x.ellipse(e,t,3.5,i,0,0,7),x.fill(),x.fillStyle=J,x.beginPath(),x.ellipse(e+n,t+o*(1-s),1.5,1.5*(1-s*.85),0,0,7),x.fill()):(x.strokeStyle=J,x.lineWidth=1,x.beginPath(),x.moveTo(e-3,t),x.lineTo(e+3,t),x.stroke())}function U9(e,t,n=1){Vw(2,-5,e,t,n),Vw(2,5,e,t,n)}function WH(){x.strokeStyle=et,x.lineWidth=1.1,x.lineCap="round",x.lineJoin="round",x.beginPath();for(const e of[-5,5])x.moveTo(2-2.8,e+1.2),x.lineTo(2,e-1.3),x.lineTo(2+2.8,e+1.2);x.stroke()}function Jw(e,t,n,o,r,s,i,a,c,u,f){x.save(),x.translate(e,t),x.rotate(i),x.scale(a,a),x.globalAlpha=c,x.strokeStyle=J,x.lineWidth=1,x.lineJoin="round",x.fillStyle=V0(et,We.papier),U1(-n/2,-o/2,n,o,5),x.fill(),x.stroke();const d=u-e,h=f-t,p=Math.cos(-i),m=Math.sin(-i),g=Math.max(.3,a),y=xz(n,o,(d*p-h*m)/g,(d*m+h*p)/g);y&&(x.fillStyle=et,x.beginPath(),x.moveTo(y.bx-y.ex+y.rx,y.by-y.ey+y.ry),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex+y.rx,y.by+y.ey+y.ry),x.closePath(),x.fill(),x.beginPath(),x.moveTo(y.bx-y.ex,y.by-y.ey),x.lineTo(y.px,y.py),x.lineTo(y.bx+y.ex,y.by+y.ey),x.stroke()),x.font=jv(r),x.fillStyle=J,x.textAlign="left",x.textBaseline="middle";const b=x.measureText(u0[0]).width,M=x.measureText(u0[1]).width,v=-by(s,b,M,r)/2;for(const A of hz(s,b,M,r))x.fillText(u0[A.i],v+A.x,.5);x.restore()}function jv(e){return`600 ${e}px ui-monospace,SFMono-Regular,Menlo,monospace`}function HH(){if(l.apercu)return;const{bulles:e}=l.peur,t=ee(),n=t?yz(cm()):0;if(t?n===0:e.length===0)return;x.save(),x.font=jv(We.corps);const o=x.measureText(u0[0]).width,r=x.measureText(u0[1]).width;if(t){const s=by(n,o,r,We.corps)+2*bz,i=rS(l.birdX,l.birdY,s,l.width);Jw(i.x,i.y,s,i.h,We.corps,n,0,1,1,i.tx,i.ty)}else{const s=by(1,o,r,We.corps);for(const i of e){const a=gz(i,s,l.width,l.height);Jw(a.x,a.y,a.l,a.h,a.corps,1,a.rot,a.echelle,a.encre,i.x+4,i.y)}}x.restore()}function Ww(e,t,n,o,r,s,i){x.save(),x.translate(t,n),x.rotate(r),x.scale(s,s),x.globalAlpha=i,x.font=jv(o),x.textAlign="center",x.textBaseline="middle",x.strokeStyle=et,x.lineWidth=3,x.lineJoin="round",x.strokeText(e,0,.5),x.fillStyle=J,x.fillText(e,0,.5),x.restore()}function YH(){if(!l.apercu){if(ee()){const e=Ez(rS(l.birdX,l.birdY,0,l.width).h);e&&Ww(e.texte,e.x,e.y,$t.corps,0,1,1);return}for(const e of l.avale.chiffres){const t=Lz(e);Ww(sS(e.v),t.x,t.y,t.corps,t.rot,t.echelle,t.encre)}}}function XH(){const e=l.cueillette;if(!e||ee())return;const t=jz(e.age);t!==null&&Jy({t:"heart",x:e.x+(l.birdX-e.x)*t,y:e.y+(l.birdY-e.y)*t,s:e.s*(1-t),...e.rare?{rare:!0}:{}});const n=e.rare?Ea:Kl,o=Qz(e.age);for(const r of e.rare?Uz(e.age):o?[o]:[])x.strokeStyle=V0(n,r.encre),x.lineWidth=r.trait,x.beginPath(),x.arc(l.birdX,l.birdY,r.r,0,7),x.stroke()}const pc=[2,80,87],Sh=[40,171,186],KH=[74,145,159],pf=()=>zp(KH),Wy=[1,99,111],Hw=[24,102,113],N9=[15,109,122],ZH=[171,211,235],eY=[3,79,88],gn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${t})`,tY=18;function sn(e,t){const n=1/(vs()||1),o=Math.min(255,(pc[0]+(Sh[0]-pc[0])*e)*n),r=Math.min(255,(pc[1]+(Sh[1]-pc[1])*e)*n),s=Math.min(255,(pc[2]+(Sh[2]-pc[2])*e)*n);return`rgba(${o|0},${r|0},${s|0},${t.toFixed(3)})`}function Gv(e,t){return Math.sin(e*2+t*.9)*.42+Math.sin(e*3-t*1.3)*.28+Math.sin(e*5+t*.6)*.19+Math.sin(e*7-t*1.9)*.11}function ti(e,t,n,o,r=[],s=0){const a=[];for(let c=0;c<34;c++){const u=c/34*6.2832,[f,d]=r.length?kR(u,r,s):[0,0],h=e*(1+t*(.5+.5*Gv(u+o,n))*(1-f)+d);a.push([Math.cos(u)*h,Math.sin(u)*h])}return a}function N1(e,t,n){const o=e[t],r=e[n];return[(o[0]+r[0])/2,(o[1]+r[1])/2]}function ni(e,t=!0){const n=e.length,o=N1(e,n-1,0);t&&x.beginPath(),x.moveTo(o[0],o[1]);for(let r=0;r<n;r++){const s=(r+1)%n,i=N1(e,r,s),a=e[r];x.quadraticCurveTo(a[0],a[1],i[0],i[1])}x.closePath()}function Yw(e,t,n,o,r,s){const i=e.length;x.lineCap="round";for(let a=0;a<i;a++){const c=(a+1)%i,u=a/i*6.2832,f=z((.5+.5*Gv(u-n*1.7,t*1.4))*o,0,1),d=N1(e,a===0?i-1:a-1,a),h=N1(e,a,c),p=e[a];x.strokeStyle=sn(f,r*(.42+.58*f)),x.lineWidth=s*(.55+.95*f),x.beginPath(),x.moveTo(d[0],d[1]),x.quadraticCurveTo(p[0],p[1],h[0],h[1]),x.stroke()}}let R2=null;function nY(){const e=[];for(let t=0;t<34;t++)e.push({a:Math.random()*6.2832,r:.8+Math.random()*.3,v:(Math.random()<.5?-1:1)*(.004+Math.random()*.017),s:.5+Math.random()*1,ph:Math.random()*6.2832});return e}function oY(){if(l.bouOn){const e=l.bouPh,t=Z.r,n=Z.dur-l.bouT-(ee()?0:Z.ondeImplo),o=z(n/tY,0,1);let r=o*o*(3-2*o);const s=n>0?1+.4*Math.exp(-n/7):1;let i=1,a=0;if(l.bouT<=Z.endWin){const v=l.bouT/Z.endWin,A=3+Math.round(v*15),w=.92-.62*(1-v)*(1-v);r*=Math.floor(l.bouT/A)%2===0?1:w,i=.18+.82*v*v,a=(1-v)*.14}const c=l.birdX+(Math.random()-.5)*1.2,u=l.birdY+(Math.random()-.5)*1.2;x.save(),x.translate(c,u);const f=Math.sin(e*.21)*.22;x.rotate(f),x.scale(s*(1+.09*(.5+.5*Math.sin(e*.37))),s*(1+.09*(.5+.5*Math.cos(e*.29)))),x.lineJoin="round";const d=t*1.5,h=x.createRadialGradient(0,0,t*.32,0,0,d);h.addColorStop(0,gn(pf(),0)),h.addColorStop(.66,gn(pf(),(.06*r).toFixed(3))),h.addColorStop(.88,gn(Wy,(.18*r).toFixed(3))),h.addColorStop(1,gn(Wy,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,d,0,7),x.fill();const p=1+.05*(.5+.5*Math.sin(e*1.6)),m=e*.33,g=l.bouChocs,y=ti(t*p*1.06,.38+a,e*.62+1.7,-m*.7,g,f);x.fillStyle=sn(.06,.2*r),ni(y),ni(ti(t*.74,.3,e*.71+4.2,m*1.3),!1),x.fill("evenodd");const b=ti(t*p,.3+a,e*.85+.6,m,g,f),M=ti(t*.84,.24,e*1.05+2.4,-m*1.6,g,f);x.fillStyle=sn(.22,.42*r),ni(b),ni(M,!1),x.fill("evenodd"),Yw(b,e*.85,m,i,r,1.1),Yw(M,e*1.05,-m*1.6,i*.7,.4*r,.6),x.lineCap="round";for(let v=0;v<22;v++){const A=v/22*6.2832+m*.8,w=.5+.5*Gv(A,e*.7+v*.13),L=(.86+.04*Math.sin(e*.9+v))*t,E=L+(.1+.12*w)*t,k=.16*Math.sin(e*.6+v*1.7),P=z(w*i,0,1);x.strokeStyle=sn(P,(.1+.3*P)*r),x.lineWidth=.4+.5*w,x.beginPath(),x.moveTo(Math.cos(A)*L,Math.sin(A)*L);const S=A+k,T=(L+E)/2;x.quadraticCurveTo(Math.cos(S)*T,Math.sin(S)*T,Math.cos(A+k*.4)*E,Math.sin(A+k*.4)*E),x.stroke()}R2??=nY();for(const v of R2){v.a+=v.v*(1+.4*Math.sin(e*.5+v.ph));const A=v.r+.07*Math.sin(e*1.3+v.ph*2),w=z((A-.76)/.4,0,1)*i;x.fillStyle=sn(w,(.22+.55*w)*r),x.beginPath(),x.arc(Math.cos(v.a)*A*t,Math.sin(v.a)*A*t,v.s,0,7),x.fill()}x.restore()}else R2=null;dY(),pY(),mY(),yY()}function rY(e,t){const n=l.bouFond;if(n<=0)return;const o=l.bouOn&&!ee()?.85+.15*Math.sin(l.bouPh*1.6):1;x.fillStyle=gn(pf(),(.035*n).toFixed(3)),x.fillRect(0,0,e,t);const r=x.createRadialGradient(e/2,t/2,Math.min(e,t)*.3,e/2,t/2,Math.hypot(e,t)/2);r.addColorStop(0,gn(Hw,0)),r.addColorStop(1,gn(Hw,(.2*n*o).toFixed(3))),x.fillStyle=r,x.fillRect(0,0,e,t)}const sY={bleue:vi,rouge:Xl};function iY(){if(!ee())for(const e of l.nueeGrains){const t=e.cote==="bleue"?l.nueeBleue:l.nueeRouge;if(t<=0)continue;const n=Math.sin(Math.PI*(1-e.vie/e.vieMax));x.fillStyle=V0(hn(sY[e.cote]),Number((st.grainAlpha*t*n).toFixed(3))),x.beginPath(),x.arc(e.x,e.y,e.r,0,7),x.fill()}}function aY(){if(!l.bouOn||l.bouFond<.02)return null;const e=x.createRadialGradient(l.birdX,l.birdY,Z.r*.8,l.birdX,l.birdY,Z.chaleurR);return e.addColorStop(0,gn(Sh,.95)),e.addColorStop(.25,gn(pf(),.8)),e.addColorStop(.6,gn(Wy,.35)),e.addColorStop(1,gn(N9,0)),e}function cY(e){return e.t!=="heart"&&e.t!=="dislo"&&e.t!=="bcercle"&&e.t!=="betoile"&&e.t!=="mote"}function lY(e){const t=Z.chaleurR;if(e.t==="couloir"||e.t==="gate"){const n=e.w??me;return Math.abs(z(l.birdX,e.x,e.x+n)-l.birdX)<t}return Math.hypot(e.x-l.birdX,(e.y??0)-l.birdY)<t+20}function uY(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function fY(e){const t=e.bouFis;if(!t)return;const n=z((t.t+1)/Z.fisDur,0,1),o=e.w??me,r=uY(t.seed);if(x.save(),x.beginPath(),e.t==="couloir")for(const{rect:s}of ms(e,l.height)){const[i,a,c,u]=s;x.rect(i,a,c-i,u-a)}else{const s=e.cy??0,i=e.half??0,a=e.gap??0;x.moveTo(e.x,s-i),x.lineTo(e.x+o,s-i),x.lineTo(e.x+o/2,s-a/2),x.closePath(),x.moveTo(e.x,s+i),x.lineTo(e.x+o,s+i),x.lineTo(e.x+o/2,s+a/2),x.closePath()}x.clip(),x.lineCap="round",x.lineJoin="round";for(let s=0;s<7;s++){const i=s%2===0?-1:1,a=(40+r()*90)*n;let c=e.x+o/2+(r()-.5)*o*.4,u=t.y;const f=[[c,u]];for(let d=0;d<5;d++)u+=i*a/5*(.6+r()*.8),c=z(c+(r()-.5)*o*.7,e.x+1,e.x+o-1),f.push([c,u]);for(const[d,h,p]of[[3.4,.55,.35],[1.3,1,.95]])x.strokeStyle=sn(h,p),x.lineWidth=d,x.beginPath(),f.forEach(([m,g],y)=>y===0?x.moveTo(m,g):x.lineTo(m,g)),x.stroke()}x.restore()}function dY(){if(l.bouOnde<0||!l.bouOn||ee())return;const{birdX:e,birdY:t,width:n,height:o}=l,r=Math.max(Math.hypot(e,t),Math.hypot(n-e,t),Math.hypot(e,o-t),Math.hypot(n-e,o-t)),s=l.bouPh,i=Z.r;if(x.save(),x.translate(e,t),x.lineJoin="round",x.lineCap="round",l.bouOnde<Z.ondeImplo){const a=l.bouOnde/Z.ondeImplo,c=Math.pow(a,2.2),f=Math.max(e,n-e,t,o-t)*1.02*(1-c)+i*.6*c;if(ni(ti(f,.08,s*.9,s*.3)),x.strokeStyle=sn(.3+.7*a,.3+.5*a),x.lineWidth=.9+1.3*a,x.stroke(),a>.75){const d=(a-.75)/.25,h=x.createRadialGradient(0,0,0,0,0,i*1.3);h.addColorStop(0,gn(ZH,(.85*d).toFixed(3))),h.addColorStop(.5,gn(pf(),(.45*d).toFixed(3))),h.addColorStop(1,gn(N9,0)),x.fillStyle=h,x.beginPath(),x.arc(0,0,i*1.3,0,7),x.fill()}}else{const a=(l.bouOnde-Z.ondeImplo)/Z.ondeExplo,c=1-(1-a)*(1-a)*(1-a),u=i+(r*1.05-i)*c;ni(ti(u,.1,s*.9,s*.3)),x.fillStyle=sn(.4,.2*(1-a)*(1-a)),x.fill(),x.strokeStyle=sn(1-a*.6,.7*(1-a)),x.lineWidth=1+3*(1-a),x.stroke();const f=1-Math.pow(1-a*.82,3);ni(ti(i+(r-i)*f,.14,s*1.1+2,-s*.4)),x.strokeStyle=sn(.7,.35*(1-a)),x.lineWidth=.8,x.stroke()}x.restore()}function hY(e,t){if(e===0){I9(0,0,t);return}x.beginPath(),e===1?(x.moveTo(0,-t),x.lineTo(t*.9,t*.7),x.lineTo(-t*.9,t*.7),x.closePath()):x.rect(-t*.75,-t*.75,t*1.5,t*1.5)}function pY(){if(l.bouTroph.length){x.save();for(const e of l.bouTroph){const t=e.lache?z(e.life/30,0,1):1;t<=0||(x.save(),x.translate(e.x,e.y),x.rotate(e.rot),hY(e.forme,e.s),x.globalAlpha=t,x.fillStyle=J,x.fill(),x.fillStyle=sn(1,e.chaud*t),x.fill(),x.restore())}x.restore()}}function mY(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){const t=z(e.life/e.max,0,1);if(e.k!=="trait"){if(e.k==="etincelle"){x.strokeStyle=sn(1,t),x.lineWidth=1.2,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx*2,e.y-e.vy*2),x.stroke();continue}e.k==="cendre"?(x.globalAlpha=.4*Math.min(1,t*2),x.fillStyle=Ye):(x.globalAlpha=1,x.fillStyle=sn(t*t*(3-2*t),.9*Math.min(1,t*2))),x.beginPath(),x.arc(e.x,e.y,e.k==="braise"?e.s*(.45+.55*t):e.s,0,7),x.fill()}}x.globalAlpha=1,x.restore()}}function gY(){if(l.bouParts.length){x.save(),x.lineCap="round";for(const e of l.bouParts){if(e.k!=="trait")continue;const t=Math.min(1,(e.max-e.life)/6,e.life/10),n=(e.a??.12)*t;if(n<=.005)continue;const o=Math.hypot(e.vx,e.vy)||1;x.strokeStyle=e.rouge?gn(eY,n.toFixed(3)):`rgba(22,22,15,${n.toFixed(3)})`,x.lineWidth=.6+(e.a??.12)*2.5,x.beginPath(),x.moveTo(e.x,e.y),x.lineTo(e.x-e.vx/o*e.s,e.y-e.vy/o*e.s),x.stroke()}x.restore()}}function yY(){if(l.bouPop<0)return;const e=l.bouPop/T8,t=1-(1-e)*(1-e)*(1-e),n=Z.r+(l.bouPopR*1.05-Z.r)*t;x.save(),x.translate(l.bouPopX,l.bouPopY),x.lineJoin="round",e<.3&&(x.fillStyle=sn(.6,.22*(1-e/.3)),x.beginPath(),x.arc(0,0,n,0,7),x.fill()),ni(ti(n,.2,l.bouPop*.2,l.bouPop*.05)),x.strokeStyle=sn(1-e,(1-e)*.75),x.lineWidth=1+3*(1-e),x.stroke(),x.restore()}function bY(){const{braise:e}=l;if(!e)return;x.save();const t=hn(xi);x.fillStyle=t;const n=e.noir?[]:Ax(e,pr);for(const r of n)x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1;const o=e.trem!==void 0&&!ee()?sC(e.trem,pr):{dx:0,dy:0};if(x.translate(e.x+o.dx,e.y+o.dy),x.rotate(e.rot),e.noir){const{pas:r,c:s}=WL(e.s),i=r/2+.05;x.beginPath(),s.forEach((a,c)=>{HL(e,c)||x.rect(a.x-i,a.y-i,2*i,2*i)}),x.clip()}Gy(t,e.s),x.restore()}function xY(){const{relic:e}=l;if(!e)return;x.save();const t=hn(Ea);if(!l.injecting){x.fillStyle=t;for(const r of Ax(e))x.globalAlpha=r.a,x.beginPath(),x.arc(r.x,r.y,r.d,0,7),x.fill();x.globalAlpha=1}const n=e.trem!==void 0&&!ee()?sC(e.trem):{dx:0,dy:0};x.translate(e.x+n.dx,e.y+n.dy);const o=QH(e.s,e.bob);o>0&&(x.strokeStyle=t,x.lineWidth=Tp,x.beginPath(),x.arc(0,0,o,0,7),x.stroke()),x.restore()}function vY(){const{ondes:e,motesRejetees:t}=l;if(!(!e.length&&!t.length)){x.save();for(const n of e){const o=n.age/n.vie;x.strokeStyle=hn(n.teinte),x.lineWidth=1.2*(1-o),x.globalAlpha=n.a*(1-o),x.beginPath(),x.arc(n.x,n.y,n.r0+n.s*n.portee*Math.sqrt(o),0,7),x.stroke()}for(const n of t)x.fillStyle=hn(n.teinte),x.globalAlpha=n.a*Math.max(0,1-n.age/n.vie),x.beginPath(),x.arc(n.x,n.y,n.d,0,7),x.fill();x.restore()}}function MY(e){const t=e.s;return e.b?[[0,-t],[t*.9,t*.7],[-t*.9,t*.7]]:[[0,-t],[t,0],[0,t],[-t,0]]}function wY(){if(l.shards.length){x.save();for(const e of l.shards){let t=z(e.s/6,.25,1);if(e.a!==void 0&&(t*=z(e.a,0,1)),!(t<=.01)){x.save(),x.translate(e.x,e.y),x.rotate(e.rot),x.globalAlpha=t,x.beginPath();for(const[n,o]of MY(e).entries())n===0?x.moveTo(o[0],o[1]):x.lineTo(o[0],o[1]);x.closePath(),x.fillStyle=e.col?Bx(e.col):J,x.fill(),x.restore()}}x.restore()}}function AY(){if(l.pulses.length){x.save(),x.strokeStyle=J,x.lineWidth=1.5;for(const e of l.pulses){if(e.life<=0)continue;const t=e.life/G6;x.globalAlpha=(1-t)*.7,x.beginPath(),x.arc(l.width/2,l.height/2,12+t*80,0,7),x.stroke()}x.restore()}}function CY(e,t){if(e.length!==0){x.save(),x.fillStyle=t;for(const n of e)x.globalAlpha=z(z(n.fade,0,1)*.8*n.lum,0,1),x.beginPath(),x.arc(n.x,n.y,1.2,0,7),x.fill();x.globalAlpha=1,x.restore()}}let F2=!1;function kY(){x.globalAlpha=1;for(const e of TG(l.smoke)){const[t,n]=e.de,[o,r]=e.a,s=i=>L8(i.glycine??0,i.life/i.maxLife*IE(i)*E8(Ip,i.glycine??0));if(Math.hypot(o-t,r-n)<.5)x.fillStyle=s(e.arrets[0].s);else{const i=x.createLinearGradient(t,n,o,r);for(const{t:a,s:c}of e.arrets)i.addColorStop(a,s(c));x.fillStyle=i}x.beginPath(),e.bord.forEach(([i,a],c)=>c?x.lineTo(i,a):x.moveTo(i,a)),x.closePath(),x.fill()}}function LY(){const e=l.gcPhase;if(e!=="montee"&&e!=="effondrement"&&e!=="entree")return;const t=w$(l.gcT);if(t<=.01)return;const n=gl(Ar(),rs()),o=Ue.lisere.largeur;for(let r=va;r>0;r--)for(const s of[!1,!0]){let i=0;for(const a of l.obs)if(!(a.dead||ss(a)||a.gc?.sorte==="fendu"&&a.gc.eclats.length||a.tnS!==void 0&&a.tnS<1||a.tnR||(a.gc?O9(fv(a)):va)!==r||(!!a.ar||(a.t==="bomb"||a.t==="bombsq")&&w1(a))!==s)){for(const u of yN(a,l.height))if(!(u.length<6)){i||x.beginPath(),x.moveTo(u[0],u[1]);for(let f=2;f<u.length;f+=2)x.lineTo(u[f],u[f+1]);x.closePath(),i++}}i&&(x.globalAlpha=Ue.lisere.force*t*r/va,x.lineWidth=s?lv+2*o:2*o,x.strokeStyle=n,x.stroke())}x.globalAlpha=1}function Q9(e){if(l.apercu||l.spectateur)return;if(x.globalAlpha=l.injPhase==="blink"?e?1:.2:1,x.fillStyle=J,x.strokeStyle=J,x.lineWidth=1.5,l.injecting&&l.injPhase!=="blink"){x.globalAlpha=1;return}if(EY()||PY()){x.globalAlpha=1;return}const t=l.dlLock?l.dlEchelle:1;if(t<=.01){x.globalAlpha=1;return}if(t<1&&!F2){F2=!0,x.save(),x.translate(l.birdX,l.birdY),x.scale(t,t),x.translate(-l.birdX,-l.birdY),Q9(e),x.restore(),F2=!1;return}const n=r_();if(l.dlBoule>0||n>0){qY(l.dlBoule,n);return}let o=!1;if(l.stunTimer>0)o=Math.floor(l.smokeTimer/6)%2===1;else if(l.slowActive&&l.slowTimer<60){const v=Math.max(2,Math.round(l.slowTimer/5));o=Math.floor(l.smokeTimer/v)%2===1}const r=l.rebuildT>0?1-l.rebuildT/N6:1;if(l.rebuildT>0){x.save(),x.fillStyle=J;for(let v=0;v<11;v++){const A=v*.5712+r*.9,w=(1-r)*(30+v*13%18);x.globalAlpha=Math.min(1,r*1.4)*(1-r)*1.2;const L=2.2+v*7%5*.5;x.save(),x.translate(l.birdX+Math.cos(A)*w,l.birdY+Math.sin(A)*w),x.rotate(A+r*3),I9(0,0,L),x.fill(),x.restore()}x.restore()}x.save(),x.translate(l.birdX,l.birdY);const s=ou();if(x.rotate(s.rot),x.scale(s.sx,s.sy),l.rebuildT>0){const v=r-1,w=.55+.45*(1+2.70158*v*v*v+1.70158*v*v);x.scale(w,w),x.globalAlpha*=Math.min(1,r*1.9)}const i=ee(),a=l.gcPhase==="montee"?j9(l.gcT,i):0,c=l.gcPhase==="montee"?zv(l.gcT,i):0,u=l.gcPremier,f=l.gcT-qe.relais,d=l.gcPhase==="montee"&&u.noirZephyr.size>0,h=d?v=>(u.noirZephyr.get(v)??1/0)<=f:void 0,p=l.gcPhase==="montee"&&u.noirYeux.size>0,m=p?(v,A)=>(u.noirYeux.get(100*v+A)??1/0)<=f:void 0,g=a>ga||d;g&&(x.save(),O1(x,a,0,0,1,h));const y=Bz(s.rot,i);y?(x.beginPath(),xR(s.queue).forEach((v,A)=>{const[w,L]=y(v);A?x.lineTo(w,L):x.moveTo(w,L)}),x.closePath()):qp(x,s.queue),o?x.stroke():x.fill();const b=l.gcPhase==="montee"&&i?wC(l.gcT):0;if(b>.004&&!o){const v=x.globalAlpha;x.globalAlpha=v*b,x.lineWidth=jx,x.strokeStyle=gl(Ar(),rs()),x.stroke(),x.globalAlpha=v,x.strokeStyle=J,x.lineWidth=1.5}g&&x.restore();const M=c>ga||p;if(M){x.save();const v=l.gcPhase==="montee"?_0(l.gcT):0;k9(x,c,hv(v),sm(v),void 0,m)}if(l.stunTimer>0)x.strokeStyle=J,x.lineWidth=1.2,x.beginPath(),x.moveTo(-.5,-7.5),x.lineTo(4.5,-2.5),x.moveTo(-.5,-2.5),x.lineTo(4.5,-7.5),x.moveTo(-.5,2.5),x.lineTo(4.5,7.5),x.moveTo(-.5,7.5),x.lineTo(4.5,2.5),x.stroke();else{l.rebuildT>0&&(x.globalAlpha*=Math.max(0,(r-.58)/.42));const v=l.cueillette!==null&&Gz(l.cueillette.age),A=l.gcPhase==="montee",w=A?_0(l.gcT):KE(i);if(v)WH();else if(w>.01){const L=A?G9(wl(l.gcT,i),l.birdX,l.birdY,1,w):dz(...A1(l.lookX,l.lookY),i),E=y?(k,P)=>{const[S,T]=y([k,P],Qn.yeux);return[S-k,T-P]}:void 0;_f(x,Math.max(s.ouv,Math.min(1,w*3)),w*(A?1:We.yeux),L,E)}else{const[L,E]=A1(l.lookX,l.lookY);U9(L,E,s.ouv)}}M&&x.restore(),x.restore(),x.globalAlpha=1}function j9(e,t){return e<Ja?Xg(Math.max(0,e-qe.relais),t):Xg(e,t)}function zv(e,t){return e<Ja?x4(Math.max(0,e-qe.relais),t):x4(e,t)}function EY(){if(l.gcPhase!=="effondrement"&&l.gcPhase!=="entree")return!1;const e=ee(),t={x:l.birdX,y:l.birdY},n=Wx(e),o=Zx(l.gcT,t,n,e);if(!o)return!1;if(o.alpha<=0)return!0;if(o.croise)return o.roule<1&&$2(o,0,o.alpha*(1-o.roule)),o.roule>0&&$2(o,1,o.alpha*o.roule),!0;const r=l.gcT,s=gl(Ar(),rs());L9(x,r,o.x,o.y,o.echelle,l.height,s);const i=pv(r)>.01;return $2(o,o.roule,o.alpha,j9(r,!1),i),i&&SY(o,t,n),!0}function SY(e,t,n){const o=l.gcT,r=_0(o),s=ou(),i=1-e.roule,a=Math.cos(s.rot*i),c=Math.sin(s.rot*i),u=(1+(s.sx-1)*i)*e.echelle,f=(1+(s.sy-1)*i)*e.echelle,d=hv(r).map(([g,y])=>[e.x+g*u*a-y*f*c,e.y+g*u*c+y*f*a]),h=xH(t,n,qO()),p=XN(o,{x:e.x,y:e.y,echelle:e.echelle,peur:r},d,h);if(!p)return;const m=zv(o,!1);m>=W0||(x.save(),x.globalAlpha=e.alpha,p.forEach((g,y)=>bH(x,g,y,r,m)),x.restore())}function PY(){if(l.gcPhase!=="retour")return!1;const e=bs(),t={x:l.width/3,y:l.height*.5},n={x:l.birdX,y:l.birdY},o=ee()?eI(e,t,n):Z$(e,SH(l.width,l.height)??t,t,n);return o&&TY(o),!0}function TY(e){const t=ou();x.save(),x.globalAlpha=e.alpha,x.translate(e.x,e.y);let n=1;if(e.vol)x.rotate(t.rot),x.scale(t.sx,t.sy),qp(x,t.queue);else{const r=e.g;x.rotate(t.rot*r),x.scale(1+(t.sx-1)*r,1+(t.sy-1)*r),x.scale(e.echelle,e.echelle),n=e.echelle,wx(x,e.roule,as,t.queue)}x.fillStyle=J,x.fill();const o=e.reserve;if(o){if(o.fil>.002&&(x.globalAlpha=e.alpha*o.fil,x.lineWidth=(o.lisere+2*xe.reserve.filLarg)/n,x.strokeStyle=J,x.stroke()),o.liseA>.002&&o.lisere>.01){x.globalAlpha=e.alpha*o.liseA,x.lineWidth=o.lisere/n;const[r,s,i]=Ar();x.strokeStyle=`rgb(${Math.round(r)},${Math.round(s)},${Math.round(i)})`,x.stroke()}x.globalAlpha=e.alpha}if(e.vol){const[r,s]=A1(l.lookX,l.lookY);U9(r,s,t.ouv)}else _f(x,Math.max(t.ouv,Math.min(1,e.peur*3)),e.peur,[e.regard[0],e.regard[1]]);x.restore()}function $2(e,t,n,o=0,r=!1){if(o>=W0)return;const s=ou(),i=1-t;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(s.rot*i),x.scale(1+(s.sx-1)*i,1+(s.sy-1)*i),x.scale(e.echelle,e.echelle);const a=o>ga;a&&(x.save(),O1(x,o)),x.fillStyle=J,wx(x,t,as,s.queue),x.fill(),e.lisere>.004&&(x.globalAlpha=n*e.lisere,x.lineWidth=jx/e.echelle,x.strokeStyle=gl(Ar(),rs()),x.stroke(),x.globalAlpha=n),a&&x.restore();const c=e.croise||!l.gcTube?0:Ho(l.gcT).entree,u=_0(l.gcT),f=e.croise?0:zv(l.gcT,!1);c<1&&!r&&f<W0&&(x.globalAlpha=n*(1-c),f>ga&&(x.save(),k9(x,f,hv(u),sm(u))),_f(x,Math.max(s.ouv,Math.min(1,u*3)),u,G9({x:e.sx,y:e.sy},e.x,e.y,e.regard,u)),f>ga&&x.restore()),x.restore(),c>0&&l.gcTube&&(x.save(),x.globalAlpha=n*c,a&&O1(x,o,e.x,e.y,e.echelle),Bk(x,e.x,e.y,as*e.echelle,{balle:l.gcTube.balle,w:[0,0,0],contact:{dx:0,dy:1},lisere:gl(Ar(),rs()),liseA:e.lisere}),x.restore())}function G9(e,t,n,o,r){const[s,i]=A1(l.lookX,l.lookY),a=e.x-t,c=e.y-n,u=Math.hypot(a,c)||1;return ZE(s,i,a/u*o,c/u*o,r)}function Jd(e){const t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}const DY=[-2.05,-1.35,-.7,-.05,.6,1.25],BY=[-1.75,-.85,.25],RY=10,FY=8,$Y=60;function IY(e,t,n){if(n<=.02)return;const o=l.dlPeurT,r=e+4;x.save(),x.strokeStyle=J,x.lineCap="round",x.lineWidth=1,DY.forEach((s,i)=>{if((Math.floor(o/FY)+i)%2===1)return;const a=13+i%2*1.5;x.globalAlpha=.7*n,x.beginPath(),x.moveTo(r+Math.cos(s)*a,t+Math.sin(s)*a),x.lineTo(r+Math.cos(s)*(a+4),t+Math.sin(s)*(a+4)),x.stroke()}),x.lineWidth=.8,BY.forEach((s,i)=>{const a=$Y,c=(o+i*a/3)%a,u=c*30/a,f=9+u*.25,d=r+Math.cos(s)*f,h=t+Math.sin(s)*f+u*u*.03;x.globalAlpha=n*(1-c/a),x.fillStyle=et,x.beginPath(),x.moveTo(d,h-3),x.quadraticCurveTo(d+1.6,h-.6,d,h+1.3),x.quadraticCurveTo(d-1.6,h-.6,d,h-3),x.closePath(),x.fill(),x.stroke()}),x.restore()}function qY(e,t){const n=oe.boule,{tasse:o,tour:r,repli:s,yeux:i,rond:a,bond:c,rot:u,sx:f,sy:d}=rF(e),h=t*(1-o),p=l.dlPeurT,m=l.birdX+(Jd(p*1.3)-.5)*2.4*h,g=l.birdY-c+(Jd(p*1.7+9)-.5)*2.4*h,y=Math.floor(p/RY),b=Jd(y)*Math.PI*2,M=.55+.45*Jd(y+71),v=[l.lookX+(Math.cos(b)*M-l.lookX)*h,l.lookY+(Math.sin(b)*M-l.lookY)*h],A=Math.sin(Math.PI*a),w=f*(1+.22*A),L=d*(1-.18*A);if(sF(x,m,g,u,r,l.dlPhase==="teleporte"?-1:1),x.save(),x.translate(m,g),x.scale(w,L),x.rotate(u),x.fillStyle=J,wx(x,s,n),x.fill(),i>.01){x.save(),x.globalAlpha=i;const E=1-.45*s;x.scale(E,E),_f(x,1-o,h,v),x.restore()}x.restore(),IY(m,g,h),a>0&&OW(x,l.birdX,l.birdY,n*(1+.1*A),l.dlRot,a)}function bm(){const{width:e,height:t}=l;if(x.clearRect(0,0,e,t),wH(e,t),TH(x,e,t)){M5();return}EH(x,e,t),rY(e,t),gY(),iY(),HH();const n=l.injPhase==="blink"&&Math.floor(l.injT/6)%2===1;n&&(x.globalAlpha=.2),LY();const o=aY();for(const r of l.obs){if(r.dead||ss(r))continue;if(r.gc?.sorte==="fendu"&&r.gc.eclats.length){zH(r);continue}r.gc&&(Nu=fv(r),il=Nu*OL(r),x.globalAlpha=Nu);const s=r.tnS!==void 0&&r.tnS<1||!!r.tnR;if(s){const a=hx(r),c=px(r),u=r.tnS??1;x.save(),x.translate(a,c),x.rotate(r.tnR??0),x.scale(u,u),x.translate(-a,-c)}Jy(r);const i=r.bouChaud??0;if(i>0||o&&cY(r)&&lY(r)){const a=x.globalAlpha;i>0?(Eh=sn(i,1),x.globalAlpha=a*i):(Eh=o,x.globalAlpha=a*l.bouFond),Jy(r),Eh=null,x.globalAlpha=a}r.bouFis&&fY(r),s&&x.restore(),r.gc&&(Nu=1,il=1,x.globalAlpha=1)}x.globalAlpha=1;for(const r of l.eclatsFente)x.globalAlpha=z(r.life/Xe.eclatVie,0,1),x.fillStyle=J,x.fillRect(r.x-1.2,r.y-1.2,2.4,2.4);x.globalAlpha=1,l.tn&&JH(l.tn),l.slowActive&&(x.globalAlpha=.06,x.fillStyle=hn(vi),x.fillRect(0,0,e,t),x.globalAlpha=1),l.wipeFlash>0&&(x.fillStyle=`rgba(255,255,255,${l.wipeFlash/6*.85})`,x.fillRect(0,0,e,t)),_H(l.injPhase==="blink",l.injPhase==="blink"&&Math.floor((l.injT+9)/6)%2!==1),vY(),bY(),xY(),HJ(x),wY(),AY(),x.font="600 13px ui-monospace,SFMono-Regular,Menlo,monospace",x.textAlign="center";for(const r of l.floats)x.globalAlpha=z(r.life/42,0,1),x.fillStyle=r.col||zD,x.fillText(r.t,r.x,r.y);x.globalAlpha=1,x.textAlign="start",kY();for(const r of l.smoke){if(r.fil!==void 0)continue;const s=(r.r0??3)+(1-r.life/r.maxLife)*(r.gonfle??2),i=r.glycine??0;x.fillStyle=r.porte?La:r.pouvoir===void 0?gR(i):hn(zL(r.pouvoir));const a=r.bulle?CG(r):1,c=r.life/r.maxLife*a*E8(r.a??Ip,i);if(r.bulle){const u=PG(c,s),f=x.createRadialGradient(r.x,r.y,0,r.x,r.y,u.rayon);for(const[d,h]of u.arrets)f.addColorStop(d,L8(i,h));x.globalAlpha=1,x.fillStyle=f,x.beginPath(),x.arc(r.x,r.y,u.rayon,0,7),x.fill();continue}x.globalAlpha=c,x.beginPath(),x.arc(r.x,r.y,s,0,7),x.fill()}CY(l.slowMotes,hn(vi)),RW(x),jH(),XH(),YH(),QO(x,e,t),Q9(n),GH(),oY(),M5(),KQ(x,e,t),ej(),DW(),Dx(x,rs()),tj(x),PH(x,e,t)}const Xw=24,Kw=8;function _Y(e,t,n,o,r){const s=o*r;let i={x:t/3,y:n/2,champ:-1/0};const a=Pe+Xw,c=n-Pe-Xw;for(let u=t*.2;u<=t*.4;u+=Kw)for(let f=a;f<=c;f+=Kw){let d=1/0;for(const p of e)if(!p.dead&&(d=Math.min(d,OY(p,p.x-s,u,f,n,o)),d<=i.champ))break;const h=-.02*Math.abs(f-n/2);d+h>i.champ&&(i={x:u,y:f,champ:d+h})}return{x:i.x,y:i.y,champ:i.champ}}function OY(e,t,n,o,r,s){if(e.t==="couloir"){let a=1/0;for(const{rect:d}of ms({...e,x:t},r))a=Math.min(a,UY(n,o,d));const c=e.cy??0,u=(e.gap??0)/2-Pe,f=Math.max(0,Math.abs(o-c)-u);return t>n&&f>0&&(a=Math.min(a,t-n-f/ii*s)),a}if(e.t==="gate"){const a=e.cy??0,c=(e.gap??0)/2;return Math.min(Math.hypot(n-t,o-a+c),Math.hypot(n-t,o-a-c))-Pe}const i=Math.max(e.w??0,e.h??0,2*(e.s??0),16)/2;return Math.hypot(n-t,o-(e.y??0))-i-Pe}function UY(e,t,[n,o,r,s]){const i=Math.max(n-e,0,e-r),a=Math.max(o-t,0,t-s);return Math.hypot(i,a)-Pe}let Qi=null,Zw=null;function z9(){if(Qi)return Qi;const e=C("tawCanvas");return Qi=Yb(e,(t,n)=>{l.width=t,l.height=n,l.birdX=z(l.birdX,Pe,t-Pe),l.birdY=z(l.birdY,on+Pe,n-on-Pe)}),qH(Qi.ctx),l.width=Qi.width,l.height=Qi.height,Qi}const V9=LD(()=>J9());function NY(){const e=O6(),t=e?performance.now():0;bm(),e?.("vol",performance.now()-t)}function vo(){return Zw??=Fi({step:V9.pas,draw:NY}),Zw}const eA=["score","progress","souffle","flightFrames","dureePas","gatesPassed","couloirsPassed","dernierFendu","mult","slowGauge","wipeGauge","relicTimer","braiseTimer","tnTimer","dlTimer","svTimer"];function J9(){if(!l.apercu)return Ew();const e=eA.map(n=>l[n]),t=Ew();return eA.forEach((n,o)=>{l[n]=e[o]}),t}const QY=40;function jY(e){Hv({garderTenue:!0},!0),xm(),l.apercu=!0,e&&GY(e(l.width,l.height)),vo().start()}function GY({obs:e,allure:t}){l.obs=e.filter(o=>o.x>-80&&o.x<l.width+80),l.currentSpeed=t;let n=-1/0;for(const o of l.obs)n=Math.max(n,o.x+(o.w??0)),o.t==="couloir"&&o.x>l.width-70*t&&(l.couloirCD=70);l.spawnTimer=Math.max(l.spawnTimer,(n-l.width+QY)/t),bm()}function zY(e){if(!l.apercu)return;const t=_Y(l.obs,l.width,l.height,l.currentSpeed,e);l.birdX=t.x,l.birdY=t.y}function VY({garderTenue:e=!1}={}){l.apercu&&(l.apercu=!1,eP(),(si.actif||Jv!==null)&&($f(l,null),KS()),(!e||!b9())&&g9(),Wv(),Gp())}function Vv(e){const t=D("tawPauseBtn");t&&(t.classList.toggle("en-pause",e),t.setAttribute("aria-label",e?"Reprendre":"Pause"))}function W9(){l.injecting||l.apercu||l.phase!=="play"||(l.phase="paused",vo().stop(),ym(),D("tawPauseOverlay")?.classList.add("on"),Vv(!0))}function H9(){l.injecting||l.phase!=="paused"||(l.phase="play",D("tawPauseOverlay")?.classList.remove("on"),Vv(!1),vo().start())}function Hy(){l.injecting||l.apercu||(l.phase==="play"?W9():l.phase==="paused"&&H9())}function Pie(){return l.injecting||l.apercu||l.phase!=="play"?!1:(l.phase="paused",vo().stop(),ym(),!0)}function Tie(){l.phase==="paused"&&(l.phase="play",vo().start())}function Die(){return l.phase!=="paused"||(l.phase="play",J9(),bm(),l.phase!=="play")?!1:l.injecting?(vo().start(),!1):(l.phase="paused",!0)}function Bie(e){V9.regler(e)}let Jv=null;function Rie(e){Jv=e}function JY(){l.apercu||Rx()&&(l.slowActive=!0,l.slowTimer=nx,nz())}let Ph=0;const WY=["left","top","width","height"];function Y9(e){const t=e.offsetParent,n=e.getBoundingClientRect();if(!t||!(n.width>0))return!1;const o=t.getBoundingClientRect();return e.style.left=`${n.left-o.left-t.clientLeft}px`,e.style.top=`${n.top-o.top-t.clientTop}px`,e.style.width=`${n.width}px`,e.style.height=`${n.height}px`,!0}function X9(e){for(const t of WY)e.style.removeProperty(t)}function Q1(){Ph&&window.clearTimeout(Ph),Ph=0;const e=C("tawStage");e.classList.remove("part","revient"),X9(e)}function HY(){Q1();const e=C("tawStage"),t=()=>{Q1(),e.classList.remove("show"),xm()};if(!Y9(e))return t();e.classList.add("part");const n=Hb(e);if(!(n>1))return t();Ph=window.setTimeout(t,n)}let Th=0;function g0(){Th&&window.clearTimeout(Th),Th=0;const e=C("tawResult");e.classList.remove("part"),X9(e)}function YY(){g0();const e=C("tawResult"),t=e.classList.contains("show")&&Y9(e);if(e.classList.remove("show"),!t)return!1;e.classList.add("part");const n=Hb(e);return n>1?(Th=window.setTimeout(g0,n),!0):(g0(),!1)}const K9="distance",Z9="duree",tA={libre:"Vol terminé",jour:"Vol du jour"};function XY(){l.phase="over",l.live=!1,vo().stop(),$v(),am(),l.souffle=0;const e=Math.floor(l.score),t=D("tawFilet");if(C("tawScoreFinal").textContent=`Score ${e}`,si.actif){const n=si.finir(e);Jo("#tawResult .g-over-title").textContent=tA.jour,t&&(t.textContent=n?`Meilleur du jour : ${e}`:`Meilleur du jour ${si.resultat().meilleur}`)}else{const n=jm("zephyr",e);jm(K9,l.progress);const o=Math.floor(l.dureePas/Kn);jm(Z9,o),bt.noterVol({duree:o,score:e,distance:l.progress}),Jo("#tawResult .g-over-title").textContent=tA.libre,t&&(t.textContent=n?`Nouveau record : ${e}`:`Record ${t0("zephyr")}`)}HY(),g0(),C("tawResult").classList.add("show")}function xm(){D("tawStick")?.classList.remove("on"),D("tawPauseOverlay")?.classList.remove("on")}function Wv(){D("tawStick")?.classList.add("on")}function KY(){vo().stop(),su(),$v(),am(),Wb(null),K.jour(!1),l.apercu=!1,l.phase="idle",l.live=!1,ym(),Q1(),g0(),C("tawStage").classList.remove("show"),C("tawResult").classList.remove("show"),xm()}function eP(){const e=si.commencer();Wb(e??Jv),K.jour(e!==null),xD()}function ZY(){Wb(null)}function Hv({garderTenue:e=!1}={},t=!1){const n=YY();Q1();const o=C("tawStage");o.classList.add("show"),o.classList.toggle("revient",n);const r=z9();r.measure(),r.ctx.clearRect(0,0,r.width,r.height),su(),$v(),am(),t?ZY():eP(),rR(),VG(),LI(),u9(),KS(),l.phase="play",l.live=!0,(!e||!b9())&&g9(),gr("tawScore",0),gr("tawSouffle",0),jf(!1),Ai(),JC(),Wv(),D("tawPauseOverlay")?.classList.remove("on"),Vv(!1)}function tP(){vo().start()}function nP(e={}){Hv(e),tP()}function eX(){const e=C("tawCanvas").getBoundingClientRect();return{x:e.left+l.birdX,y:e.top+l.birdY}}function tX(){QJ(),bm()}function nX(){vo().stop(),l.phase="suspended"}function oX(e,t=0,n=0,o=e){KJ(),D("tiScoreSlot")?.classList.remove("on"),u9();const r=o?I6(l.mise,n):0;l.mise=0;const s=Math.floor(l.score);l.score+=r,l.souffle=0,e&&l.defisGagnes++,Ai(),l.relicTimer=j6,l.invulnTimer=80,l.stunTimer=0,l.rebuildT=0,$p(),PJ(l.birdX,l.birdY,t);const i=Math.round(Q6*60);l.tnTimer=Math.max(l.tnTimer,i),l.dlTimer=Math.max(l.dlTimer,i),l.svTimer=Math.max(l.svTimer,i),l.gcA=Math.max(l.gcA,l.flightFrames+i),C("tawStage").classList.add("show"),C("tawResult").classList.remove("show"),Wv(),vo().stop();const a=t>0?t:0;let c=!1;const u=()=>{c||(c=!0,l.phase="play",l.live=!0,vo().start())};let f=a<=0,d=!o;const h=()=>{f&&d&&u()};if(a>0&&setTimeout(()=>{f=!0,h()},a),e||(l.mult=1,jf(!1)),!o){Bu(0),gr("tawScore",Math.floor(l.score)),Ai(),h();return}l.phase="cashing",l.live=!1;const p=Math.floor(l.score),m=D("tawSouffle");Bu(r),m&&at.suivre(m);const g=t>0?Math.max(200,t-sV):1500,y=performance.now(),b=M=>{const v=Math.min(1,Math.max(0,(M-y)/g)),A=1-Math.pow(1-v,3);gr("tawScore",Math.round(s+(p-s)*A));const w=Math.round(r*(1-A));if(at.setValue(w),Bu(w),m&&at.suivre(m),v<1){requestAnimationFrame(b);return}gr("tawScore",p),at.setValue(0),Bu(0),at.home(()=>{d=!0,h()})};requestAnimationFrame(b)}let nA=!1;function rX(){if(nA)return;nA=!0,z9(),OC({onDeath:XY,onRelicCaptured:zJ,onStake:(t,n,o)=>{xm(),at.start(t,n),requestAnimationFrame(()=>at.toEl("tiScoreSlot")),n>1?at.porterFerveur(i9(t,n)):at.setMult(o)}}),mW({togglePause:Hy,activateSlow:JY,fireTirage:iW}),C("tawAgainBtn").addEventListener("click",()=>nP());const e=C("tawStage");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("revient")}),D("tawPauseBtn")?.addEventListener("click",t=>{t.preventDefault(),Hy()}),D("tawPauseOverlay")?.addEventListener("click",t=>{t.target instanceof Element&&t.target.closest("#tawPauseHome")||(t.preventDefault(),H9())}),Xb(()=>{l.phase==="play"&&W9()}),Gp()}function sX(e){l.gaugesHeld=e}const Ut={install:rX,start:nP,preparer:Hv,envol:tP,placeDeDepart:eX,apercu:jY,choisirDepart:zY,finApercu:VY,stop:KY,suspend:nX,togglePause:Hy,resumeFromInjection:oX,arreterSpectateur:su,holdGauges:sX,nameInfo:aW,hideName:tX,features:UC};function Dn(e){return e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}function Yy(e,t){const n=e.length,o=t.length;if(!n)return o;if(!o)return n;let r=new Array(o+1),s=new Array(o+1);for(let i=0;i<=o;i++)r[i]=i;for(let i=1;i<=n;i++){s[0]=i;for(let c=1;c<=o;c++){const u=r[c-1]+(e[i-1]===t[c-1]?0:1),f=r[c]+1,d=s[c-1]+1;s[c]=Math.min(u,f,d)}const a=r;r=s,s=a}return r[o]}function iX(e,t,n){return n?!!(Dn(e)===n||t.some(o=>Dn(o)===n)||n.length>=4&&(Yy(n,Dn(e))<=2||t.some(o=>{const r=Dn(o);return r.length>=4&&Yy(n,r)<=2}))):!1}function aX(e){try{const t=new Intl.Segmenter("fr",{granularity:"grapheme"});return Array.from(t.segment(e),n=>n.segment)}catch{return Array.from(e)}}function oP(e){return e&&e.charAt(0).toUpperCase()+e.slice(1)}const cX=5,lX=[{at:3,label:"EN SÉRIE"},{at:5,label:"IMPARABLE"},{at:8,label:"INTOUCHABLE"},{at:12,label:"COMBO MAX"}];function qi(e){return Math.max(1,Math.min(cX,e|0))}function uX(e,t){e&&(t!=null&&(e.textContent=String(t)),ka(e,"juice-pop"))}function fX(e,t,n){if(!e||!t)return;const o=e.getBoundingClientRect(),r=document.createElement("div");r.className=n?`juice-float ${n}`:"juice-float",r.textContent=t,r.style.left=`${o.left+o.width/2}px`,r.style.top=`${o.top+2}px`,document.body.appendChild(r),setTimeout(()=>r.remove(),820)}function Yv(e){return e?.querySelector(":scope > .juice-combo")??null}function cd(e,t,n=!1){if(!e)return;let o=Yv(e);if(!t||t<=1){if(o){o.classList.add("out");const s=o;setTimeout(()=>s.remove(),240)}return}o||(o=document.createElement("span"),o.className="juice-combo",e.appendChild(o)),o.classList.remove("out","warn","brk");const r=qi(t);o.dataset.tier=String(r>=5?4:r>=4?3:r>=2?2:1),o.textContent="",o.append("✦",Object.assign(document.createElement("b"),{textContent:`×${r}`})),ka(o,"bump"),n&&ka(o,"shake")}function rP(e,t){Yv(e)?.classList.toggle("warn",t)}function Za(e){const t=Yv(e);t&&(t.classList.add("brk"),setTimeout(()=>t.remove(),360))}function dX(e){if(K.active||!e)return;const t=document.createElement("div");t.className="juice-stamp",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),1100)}function ec(e){const t=e.combo??0,n=qi(t);if(e.scoreEl&&e.scoreValue!=null&&uX(e.scoreEl,e.scoreValue),e.host&&cd(e.host,t,e.perfect??!1),K.active)return;const o=e.anchor??e.scoreEl??null;let r="";e.gain&&(r=`+${e.gain}`),t>1&&(r=`${r?`${r} `:""}✦×${n}`);const s=e.tone??(e.perfect||n>=4?"good":"");r&&fX(o,r,s);const i=lX.find(a=>a.at===t);i&&dX(i.label)}let I2=null;function sP(){return I2??=Jb(()=>import("./drapeaux-CPi3PctS.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw I2=null,e}),I2}const hX=`[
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
`,sr=JSON.parse(hX),gX=JSON.parse(pX),yX=JSON.parse(mX);function iP(e){return gX[e]??null}function bX(e){return yX[e]??null}function Qu(e){return e!==""&&e!=="—"}function xX(e){return Qu(e)?e.split(" et "):[]}const oA={film:"ecran",série:"ecran","Jeu vidéo":"jeu","Personnage de dessin animé":"personnage"};function vX(e,t){return oA[e.kind]===oA[t.kind]}function rA(e,t){return Dn(e.title)===t||e.accepted.some(n=>Dn(n)===t)}function MX(e,t,n){return iX(e.title,e.accepted,t)?rA(e,t)?!0:!n.some(o=>o!==e&&rA(o,t)):!1}function tc(e,t){C(e).addEventListener("click",()=>{K.active||t()})}const j1=new Set;function aP(e){return j1.add(e),()=>j1.delete(e)}function Fie(e){for(const t of j1)e?t.figer():t.rendre()}function $ie(){for(const e of[...j1])e.ecouler()}function ld({fillId:e,duration:t,onExpire:n}){let o=0,r=0,s=0,i=!1,a=!1;function c(h){if(e){const p=D(e);p&&(p.style.width=`${h*100}%`)}K.showTime(h)}function u(){const h=Date.now()-r,p=Math.max(0,1-h/t);if(c(p),p<=0){f(),n();return}o=requestAnimationFrame(u)}function f(){o&&cancelAnimationFrame(o),o=0,i=!1,s=0}const d={start(h){f(),h&&(r=Date.now(),s=0,i=!0,c(1),o=requestAnimationFrame(u))},stop:f,pause(){!i||s||(s=Date.now(),o&&cancelAnimationFrame(o),o=0)},resume(){!i||!s||(r+=Date.now()-s,s=0,o=requestAnimationFrame(u))},remaining(){if(!i)return 1;const h=s||Date.now();return Math.max(0,1-(h-r)/t)}};return aP({figer(){!i||s||(d.pause(),a=!0)},rendre(){a&&(a=!1,d.resume())},ecouler(){i&&(a=!1,c(0),f(),n())}}),d}const q2=[["A","Z","E","R","T","Y","U","I","O","P"],["Q","S","D","F","G","H","J","K","L","M"]],wX=["1","2","3","4","5","6","7","8","9","0"],AX=["W","X","C","V","B","N","'","-"],Xv="⌫",sA="123",CX="ABC";function kX(e,t){return t===Xv?e.slice(0,-1):t===" "?e.length&&!e.endsWith(" ")?`${e} `:e:e+t.toLowerCase()}function mc(e,t){const n=document.createElement("button");return n.type="button",n.className=t?`g-touche ${t}`:"g-touche",n.dataset.k=e,n.textContent=e===" "?"espace":e,e===Xv&&n.setAttribute("aria-label","Effacer"),n}function Wd(e){const t=document.createElement("div");t.className="g-rangee";for(const n of e)t.appendChild(n);return t}function cP(e,t){const n=Wd(q2[0].map(c=>mc(c))),o=mc(sA,"large");e.append(n,Wd(q2[1].map(c=>mc(c))),Wd([...AX.map(c=>mc(c)),mc(Xv,"large")]),Wd([o,mc(" ","espace")]));let r=!1;const s=()=>{r=!r;const c=r?wX:q2[0];Array.from(n.children).forEach((u,f)=>{const d=c[f];u.dataset.k=d,u.textContent=d}),o.textContent=r?CX:sA};e.addEventListener("click",c=>{const u=c.target?.closest(".g-touche");if(!u||t.disabled)return;if(u===o){s();return}const f=u.dataset.k;if(f==null)return;const d=kX(t.value,f);d!==t.value&&(t.value=d,t.dispatchEvent(new Event("input",{bubbles:!0})))});const i=window.matchMedia(If),a=()=>{t.readOnly=i.matches,i.matches?t.setAttribute("inputmode","none"):t.removeAttribute("inputmode")};a(),i.addEventListener?.("change",a)}const LX="(orientation: landscape) and (max-height: 500px)",br={duree:620,retour:520,ecart:.45,flou:2.5,pigment:.2,listePart:240},lP=42,EX=24,al=e=>Math.min(1,Math.max(0,e)),Xy=e=>e*e*(3-2*e),uP=e=>1-(1-e)**3;function ca(e,t,n){const o=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return o-Math.floor(o)}function fP(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function dP(){return matchMedia(LX).matches}function SX(e,t,n,o=br.ecart){const r=Math.max(.2,1-o),s=n>1?(1-r)/(n-1):0;return al((e-t*s)/r)}function PX(e,t){const n=o=>{const r=e[o];return Math.hypot(t-r.x,lP-r.y)};return e.map((o,r)=>r).sort((o,r)=>n(o)-n(r))}function hP(e){return e.filter(t=>t.rayon>0).map(t=>`radial-gradient(circle ${t.rayon.toFixed(1)}px at ${t.x.toFixed(1)}px ${t.y.toFixed(1)}px, rgb(0 0 0 / 0%), rgb(0 0 0 / 20%) 50%, rgb(0 0 0 / 75%) 80%, #000)`).join(", ")}function pP(e,t){e.setProperty("-webkit-mask-image",t),e.setProperty("mask-image",t),e.setProperty("-webkit-mask-composite","source-in"),e.setProperty("mask-composite","intersect"),e.setProperty("mask-clip","no-clip")}function Kv(e){for(const t of["-webkit-mask-image","mask-image","-webkit-mask-composite","mask-composite","mask-clip"])e.removeProperty(t)}function TX(e){return e.attributeName==="style"&&e.target instanceof Element&&e.target.hasAttribute("data-eau")}function mP(e){let t=0,n=0,o=!1;const r=()=>{if(o){if(t>0){e.ecrire(t);return}n===0&&(e.rendre(),o=!1)}},s=c=>{t=n>t?Math.min(n,t+c/br.duree):Math.max(n,t-c/br.retour)},i=Fi({step(){return s(1e3/Kn),t!==n},draw:r}),a=c=>{n=c,fP()?(t=c,i.stop(),r()):t!==n&&i.start()};return{ouvrir(){dP()&&(o||(e.poser(),o=!0),a(1))},fermer(){o&&a(0)},oublier(){i.stop(),t=0,n=0,r()},enCours:()=>o,retourRestant:()=>o?Math.ceil(t*br.retour):0,pas(c){s(c),r()}}}function DX(e,t,n){const o=Math.max(3,Math.round(t/12));return Array.from({length:o},(r,s)=>({x:ca(e,s,1)*t,y:ca(e,s,2)*n,rayon:n*.5+ca(e,s,4)*n*.45,retard:ca(e,s,3)*.32}))}function BX(e,t){const{style:n}=e.el;if(t<=0){gP(e),e.el.dataset.eau="";return}if(n.setProperty("transition","none"),n.opacity=(1-Xy(al((t-.6)/.38))).toFixed(3),e.eau.style.opacity=(br.pigment*Math.sin(Math.PI*t)).toFixed(3),t>=1){n.removeProperty("filter"),Kv(n);return}n.filter=`blur(${(Xy(al(t*1.7))*br.flou).toFixed(2)}px)`,pP(n,hP(e.taches.map(o=>({x:o.x,y:o.y,rayon:o.rayon*uP(al((t-o.retard)/.62))}))))}function gP(e){const{style:t}=e.el;t.removeProperty("transition"),t.removeProperty("opacity"),t.removeProperty("filter"),Kv(t),e.eau.style.opacity="0",delete e.el.dataset.eau}function yP(e,t){let n=[];return mP({poser(){const o=e(),r=t(),s=r.map(i=>({x:i.offsetLeft+i.offsetWidth/2,y:i.offsetTop+i.offsetHeight/2}));n=PX(s,o.clientWidth).map(i=>{const a=r[i],c=s[i],u=document.createElement("i");u.className="eau-tache",u.dataset.eau="";const f=a.offsetWidth*.62+10,d=a.offsetHeight*.9+10;return u.style.left=`${c.x-f}px`,u.style.top=`${c.y-d}px`,u.style.width=`${f*2}px`,u.style.height=`${d*2}px`,u.style.opacity="0",o.appendChild(u),a.dataset.eau="",{el:a,eau:u,taches:DX(i,a.offsetWidth,a.offsetHeight)}})},ecrire(o){n.forEach((r,s)=>BX(r,SX(o,s,n.length)))},rendre(){for(const o of n)gP(o),o.eau.remove();n=[]}})}function RX(e,t,n=EX){const[o,r,s,i]=e,a=Math.max(s,i)/7,c=[];for(let f=0;f*a<i;f++)for(let d=0;d*a<s;d++){const h=o+(d+.3+ca(f,d,7)*.4)*a,p=r+(f+.3+ca(f,d,8)*.4)*a;t(h,p)&&c.push({x:h,y:p,i:c.length})}if(!c.length)return[{x:o+s/2,y:r+i/2,i:0}];const u=Math.ceil(c.length/n);return c.filter((f,d)=>d%u===0)}function FX(e){if(typeof Path2D!="function")return()=>!0;const t=document.createElement("canvas").getContext("2d");if(!t)return()=>!0;const n=new Path2D(e);return(o,r)=>t.isPointInPath(n,o,r)}function $X(e,t){let n=null,o=[];return mP({poser(){n=e();const r=t(),s=n?.querySelector("path")?.getAttribute("d");if(!n||!r||!s)return;const i=(n.getAttribute("viewBox")??"").split(/\s+/).map(Number),[a=0,c=0,u=1]=i,f=n.clientWidth||n.getBoundingClientRect().width,d=f/u,h=Math.max(r[2],r[3])/7*d,p=RX(r,FX(s)).map(b=>({...b,px:(b.x-a)*d,py:(b.y-c)*d})),m=p.map(b=>Math.hypot(f-b.px,lP-b.py)),g=Math.min(...m),y=Math.max(1,Math.max(...m)-g);o=p.map((b,M)=>({x:b.px,y:b.py,rayon:h*(.9+ca(b.i,M,9)*.7),d:(m[M]-g)/y})),n.dataset.eau=""},ecrire(r){if(!n)return;const s=Math.max(.2,1-br.ecart);n.style.opacity=(1-Xy(al((r-.68)/.3))).toFixed(3),n.style.setProperty("--eau",`${(br.pigment*160*Math.sin(Math.PI*r)).toFixed(1)}%`),pP(n.style,hP(o.map(i=>({x:i.x,y:i.y,rayon:i.rayon*uP(al((r-i.d*br.ecart)/s))}))))},rendre(){n&&(n.style.removeProperty("opacity"),n.style.removeProperty("--eau"),Kv(n.style),delete n.dataset.eau),n=null,o=[]}})}const G1=new WeakMap;function bP(e){const t=G1.get(e);t!==void 0&&clearTimeout(t),G1.delete(e)}function xP(e){bP(e),e.classList.remove("part"),e.classList.toggle("arrive",!e.classList.contains("show")),e.classList.add("show")}function vm(e,t=!1){bP(e);const n=e.classList.contains("show");if(e.classList.remove("show","arrive"),t||!n||!dP()||fP()){e.classList.remove("part"),ie(e);return}e.classList.add("part"),G1.set(e,setTimeout(()=>{G1.delete(e),e.classList.remove("part"),ie(e)},br.listePart))}const IX={marge:10,ecart:16,ecartMin:4,candidats:40,essais:900,voisins:3,lointain:2.5};function qX(e,t,n,o=Math.random){const r=IX,s=[],i=(u,f,d,h,p)=>s.every(m=>u+d+p<=m.x||m.x+m.w+p<=u||f+h+p<=m.y||m.y+m.h+p<=f),a=(u,f,d,h)=>{let p=0;for(const m of s){const g=Math.max(0,Math.min(u+d,m.x+m.w)-Math.max(u,m.x)),y=Math.max(0,Math.min(f+h,m.y+m.h)-Math.max(f,m.y));p+=g*y}return p},c=(u,f,d)=>{let h=1/0;for(const p of s){const m=Math.hypot(u+d.w/2-(p.x+p.w/2),f+d.h/2-(p.y+p.h/2)),g=Math.abs(p.rang-d.rang)<=r.voisins?1:r.lointain;h=Math.min(h,m*g)}return h};return e.map(u=>{let f=null,d=-1/0,h=0,p=r.ecart;for(let m=1;m<=r.essais&&h<r.candidats;m++){m%150===0&&!f&&(p=Math.max(r.ecartMin,p-3));const g=r.marge+o()*Math.max(1,t-u.w-2*r.marge),y=r.marge+o()*Math.max(1,n-u.h-2*r.marge);if(!i(g,y,u.w,u.h,p))continue;h++;const b=c(g,y,u);b>d&&(d=b,f={x:g,y})}if(!f){const m=Math.max(12,(t-u.w-2*r.marge)/6),g=Math.max(12,(n-u.h-2*r.marge)/6);let y=1/0;f={x:r.marge,y:r.marge};e:for(let b=r.marge;b<=n-u.h-r.marge;b+=g)for(let M=r.marge;M<=t-u.w-r.marge;M+=m){if(i(M,b,u.w,u.h,r.ecartMin)){f={x:M,y:b};break e}const v=a(M,b,u.w,u.h);v<y&&(y=v,f={x:M,y:b})}}return s.push({...f,w:u.w,h:u.h,rang:u.rang}),f})}const Hd=2e4,vP=45e3,iA=4e3,aA=.45,_X=2400,OX=2600,UX=3800,NX=2e3,QX=2400,jX=[0,.2,.4,.55,.7];let Mm=!1,zi=[],Xo=null,y0=0,Wr=0,Yn=!1,b0=0,Fr=0,x0=3,z1=0,_o=!1,dr=0,V1=!0,Zv=0,Je=!1,oi=[],J1=0,_s=0,Ky=[],wm=[],mf=0,Os=[];const W1=new Set,qa=yP(()=>C("stage"),()=>Os.filter(e=>e.el.classList.contains("in")).map(e=>e.el));function GX(e){return e==="info"?2200+Math.random()*1400:2600+Math.random()*1400}function zX(){const e=Je?jX[Math.min(4,Math.max(0,K.level-1))]:Math.min(1,Zv/8);return{cap:aA-(aA-.2)*e,start:iA+(8e3-iA)*e,flashMul:1-.35*e,finalWin:5e3-2e3*e}}function VX(){if(Je){const t=sr.filter(n=>n.tier===K.level);return jh("pixele",t.length?t:sr,n=>n.title)}zi.length||(zi=jt(sr.map((t,n)=>n)));let e=zi.pop();return Xo&&sr[e].title===Xo.title&&zi.length&&(zi.unshift(e),e=zi.pop()),sr[e]}function JX(e){const t=C("stage"),n=s=>s==="emoji"?1:2,o=e.map((s,i)=>({token:s,i})).sort((s,i)=>n(s.token.kind)-n(i.token.kind)),r=qX(o.map(({token:s,i})=>({w:s.el.offsetWidth,h:s.el.offsetHeight,rang:i})),t.clientWidth,t.clientHeight);o.forEach(({token:s},i)=>{const a=r[i];s.el.style.left=`${a.x}px`,s.el.style.top=`${a.y}px`})}const WX=/[a-z0-9\u00c0-\u024f]/i;function MP(e){return WX.test(e)}function HX(e){const t=[...e].map(MP),n=t.map((i,a)=>i?a:-1).filter(i=>i>=0),o=i=>i===0||!t[i-1],r=n.filter(o),s=jt(n.filter(i=>!o(i)));return r.concat(s)}function YX(e,t){return t>0&&e>=t?1:0}function XX(e){Ky=[...e].map(n=>({ch:n,letter:MP(n)})),wm=HX(e),mf=0;const t=C("amask");t.style.setProperty("--mask-n",String(Ky.length)),t.classList.remove("rate")}function Zy(){const e=new Set(wm.slice(0,mf)),t=C("amask");ie(t),Ky.forEach((n,o)=>{const r=document.createElement("span");n.letter?e.has(o)?(r.className="on",r.textContent=n.ch):(r.className="off",r.textContent="·"):n.ch===" "?r.className="sp":(r.className="off",r.textContent=n.ch),t.appendChild(r)})}function KX(e,t){Array.from(e.querySelectorAll(".flap")).forEach((o,r)=>{let s=0;const i=10+r*5,a=setInterval(()=>{s++,s>=i?(o.textContent=t[r]??"",clearInterval(a),W1.delete(a)):o.textContent=String(Math.floor(Math.random()*10))},60);W1.add(a)})}function wP(e,t){Array.from(e.querySelectorAll(".flap")).forEach((n,o)=>{n.textContent=t[o]??""})}function eM(){for(const e of W1)clearInterval(e);W1.clear()}function ZX(e){const t=document.createElement("span");t.className="flag";const n=bX(e);return n?(t.innerHTML=n,t):(sP().then(o=>{const r=o[e];if(!r){t.remove();return}const s=document.createElement("img");s.alt="",s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`,t.append(s)},()=>t.remove()),t)}function eK(e){const t=document.createElement("div");if(t.className=`tok ${e.kind}`,e.kind==="pal")for(const n of e.val){const o=document.createElement("span");o.style.background=n,t.appendChild(o)}else if(e.kind==="year")for(let n=0;n<e.val.length;n++){const o=document.createElement("span");o.className="flap",o.textContent="0",t.appendChild(o)}else if(e.kind==="motif")t.innerHTML=iP(e.val)??"";else if(e.kind==="pays")t.append(...xX(e.val).map(ZX),e.val);else{const n=e.val;t.textContent=e.kind==="info"||e.kind==="studio"?oP(n):n}return t}function v0(){Xo=VX();const e=Xo;cancelAnimationFrame(Wr),Yn=!0,C("result").textContent="",C("result").className="result";const t=C("answer");t.value="",t.disabled=!1,C("go").disabled=!1,C("go").textContent="Valider",_a(),qa.oublier(),t.focus(),XX(e.title),Zy();const n=aX(e.rebus),o=[e.genre,e.director,e.actor,e.composer,e.keyword].filter(Qu),r=[];n.forEach((y,b)=>{const M=n.length>1?_X*Math.pow(b/(n.length-1),1.7):0;r.push({kind:"emoji",val:y,at:M})}),r.push({kind:"pal",val:e.palette,at:OX}),Qu(e.year)&&r.push({kind:"year",val:e.year,at:UX}),Qu(e.studio)&&r.push({kind:"studio",val:e.studio,at:NX}),iP(e.title)&&r.push({kind:"motif",val:e.title,at:QX}),Qu(e.country)&&r.push({kind:"pays",val:e.country,at:0});for(const y of o)r.push({kind:"info",val:y,at:0});const s=900,i=Hd-6e3,a=jt(r);a.forEach((y,b)=>{y.at=Math.round(s+(i-s)*(a.length>1?b/(a.length-1):0))}),eM();const c=C("stage");ie(c),Os=[{kind:"categorie",val:oP(e.kind),at:0},...a].map(y=>{const b=eK(y);return c.appendChild(b),{...y,shown:!1,gone:!1,hideAt:0,el:b}}),JX(Os);const f=zX(),d=Je?0:Math.floor(wm.length*f.cap);let h=!1;y0=performance.now();let p=0,m=y0;const g=y=>{if(_s){m=y,Wr=requestAnimationFrame(g);return}const b=y-y0,M=Math.min(1,b/Hd),v=qa.enCours();v||(p+=y-m),m=y;let A=0;Je?A=AP(y):C("timebar").style.width=`${100-M*100}%`;const w=C("score").parentElement;if(rP(w,Yn&&(Je?A:M)>.82&&Fr>=2),!v)if(b>=Hd-f.finalWin){if(!h){h=!0;for(const k of Os)k.shown=!0,k.gone=!1,k.el.classList.add("in"),k.kind==="year"&&wP(k.el,k.val)}}else for(const k of Os)!k.shown&&p>=k.at&&(k.shown=!0,k.el.classList.add("in"),k.hideAt=p+GX(k.kind)*f.flashMul,k.kind==="year"&&KX(k.el,k.val)),k.shown&&!k.gone&&p>=k.hideAt&&(k.gone=!0,k.el.classList.remove("in"));const L=p-f.start,E=Je?YX(Os.filter(k=>k.shown).length,Os.length):L<=0?0:Math.min(d,Math.floor(d*Math.min(1,L/(Hd-f.start))));if(E>mf&&(mf=E,Zy()),Je?A>=1:M>=1){Dl(!1);return}Yn&&(Wr=requestAnimationFrame(g))};Wr=requestAnimationFrame(g)}function AP(e){const t=Math.min(1,(e-J1)/vP);return C("timebar").style.width=`${100-t*100}%`,K.showTime(1-t),t}function CP(e){!_s&&AP(e)>=1||(Wr=requestAnimationFrame(CP))}function cA(){if(dr=0,Je&&K.ecoule){_o=!0,C("go").disabled=!0,nb();return}v0()}function Dl(e){if(!Xo)return;const t=Xo;Yn=!1,cancelAnimationFrame(Wr);const n=e&&qa.enCours();_a(e);const o=e?0:qa.retourRestant();K.signaler(e?"manche-gagnee":"manche-ratee",e?null:C("answer")),e&&(bt.reconnaitre("pixele",t.title),bt.mesurer("pixele",Math.round(performance.now()-y0)));const r=C("score").parentElement;rP(r,!1);let s=!1;const i=C("answer");i.disabled=!0,e&&(i.value=""),C("go").disabled=e||Je,e||(C("go").textContent="Suivant"),eM();for(const a of n?[]:Os)a.shown=!0,a.gone=!1,a.el.classList.add("in"),a.kind==="year"&&wP(a.el,a.val);if(mf=wm.length,Zy(),C("amask").classList.toggle("rate",!e),Je||(C("timebar").style.width="0%"),e){Fr++;const c=100*(Je?1:qi(Fr));b0+=c,Zv++,Fr>z1&&(z1=Fr),ec({scoreEl:C("score"),scoreValue:b0,gain:c,host:r,combo:Fr,perfect:!0}),C("result").className="result bad",ie(C("result")),Je&&(oi.push(!0),tb(),es(oi)&&(_o=!0,C("go").disabled=!0,nb())),_o||(dr=setTimeout(cA,o+Al))}else Fr=0,Za(r),x0--,xs("aLives",x0,Je?Ft:3),C("result").className="result bad",ie(C("result")),Je?(oi.push(!1),tb(),s=es(oi)||K.ecoule,s||(dr=setTimeout(cA,o+cs))):s=x0<=0;C("score").textContent=String(b0),C("streak").textContent=String(Fr),Je&&!_o&&!s&&(Wr=requestAnimationFrame(CP)),s&&(_o=!0,C("go").disabled=!0,dr=setTimeout(()=>{dr=0,nb()},o+cs))}function eb(e){if(!Yn||!Xo)return;const t=Dn(e);if(t){if(MX(Xo,t,sr)){Dl(!0);return}Dl(!1)}}let hi=[],Po=-1;function _a(e=!1){vm(C("sug")),hi=[],Po=-1,e||qa.fermer()}function kP(){const e=C("sug");ie(e),hi.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===Po&&(o.className="hi"),o.textContent=t.title,e.appendChild(o)})}function tK(){const e=Dn(C("answer").value),t=Xo;if(!Yn||!t||e.length<1){_a();return}if(hi=sr.filter(n=>vX(n,t)&&Dn(n.title).includes(e)).slice(0,6),!hi.length){_a();return}Po=-1,kP(),xP(C("sug")),qa.ouvrir()}function lA(e){const t=hi[e];t&&(C("answer").value=t.title,_a(!0),eb(t.title))}function tb(){const e=D("aRemain");if(!e)return;if(!Je){e.style.display="none";return}const t=za(oi);e.textContent=Va(t),e.style.display="",K.showDiamonds(t)}function nb(){_o=!0,Yn=!1,cancelAnimationFrame(Wr),C("go").disabled=!0,C("answer").disabled=!0;const e=Je&&!K.ecoule&&Yl(oi);Ya("aOver",e);const t=C("aOverSub");ie(t),Je?(K.report(e),C("aOverScore").textContent=`${oi.filter(Boolean).length} / ${Ri}`,t.style.display="none"):(C("aOverScore").textContent=`Score ${b0}`,t.style.display="",t.append(`Série max ${z1}`)),Je||C("aPlay").classList.add("aend"),C("aOver").classList.add("show")}function LP(){dr&&clearTimeout(dr),dr=0}function EP(){LP(),Je=K.active,oi=[],b0=0,Fr=0,Zv=0,x0=Je?Ft:3,z1=0,_o=!1,C("score").textContent="0",C("streak").textContent="0",cd(C("score").parentElement,0),xs("aLives",x0,Je?Ft:3),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend"),C("go").disabled=!1,C("answer").disabled=!1,zi=[],Yn=!1,C("result").textContent="",C("result").className="result",tb()}function ob(){Mm=!0,EP(),V1=!1,C("aIntro").classList.remove("show"),C("aPlay").style.display="",J1=performance.now(),v0()}function nK(){Mm=!0,V1=!0,EP(),C("aPlay").style.display="none",C("aIntro").classList.add("show")}function oK(){LP(),Mm=!1,Yn=!1,cancelAnimationFrame(Wr),eM(),_a(),vm(C("sug"),!0),qa.oublier(),C("aOver").classList.remove("show"),C("aPlay").classList.remove("aend")}let uA=!1;function rK(){if(uA)return;uA=!0;const e=C("answer");e.addEventListener("input",tK),cP(C("aClavier"),e),C("sug").addEventListener("click",t=>{const n=t.target?.closest("div");n&&lA(Number(n.dataset.i))}),C("go").addEventListener("click",()=>{_o||V1||dr||(Yn?e.value.trim()?eb(e.value):Dl(!1):v0())}),C("aGoBtn").addEventListener("click",ob),tc("aOverAgain",ob),er(t=>{if(!Mm)return!1;if(dr)return t.key==="Enter";if(_o)return t.key==="Enter"?(t.preventDefault(),D("aOverAgain")?.click(),!0):!1;if(V1)return!1;const n=C("sug").classList.contains("show");return n&&(t.key==="ArrowDown"||t.key==="ArrowUp")?(t.preventDefault(),Po+=t.key==="ArrowDown"?1:-1,Po<0&&(Po=hi.length-1),Po>=hi.length&&(Po=0),e.value=hi[Po].title,kP(),!0):t.key==="Escape"?(_a(),!0):t.key!=="Enter"?!1:n&&Po>=0?(t.preventDefault(),lA(Po),!0):Yn?(e.value.trim()?eb(e.value):v0(),!0):(v0(),!0)},{section:"game",allowWhileTyping:!0})}function sK(){_o||!Yn||!Xo||Dl(!1)}function iK(){_o||!Yn||!Xo||Dl(!0)}aP({figer(){Je&&!_s&&(_s=performance.now())},rendre(){if(!_s)return;const e=performance.now()-_s;_s=0,y0+=e,J1+=e},ecouler(){if(!Je)return;_s=0,J1=performance.now()-vP-1}});const aK={key:"pixele",section:"game",hudSelector:".g-bande > .foot",againButtonId:"aOverAgain",open:nK,stop:oK,begin:ob,passer:sK,reussir:iK},ud=[{name:"Rouge",jeton:"--remi-rouge"},{name:"Orange",jeton:"--remi-orange"},{name:"Jaune",jeton:"--remi-jaune"},{name:"Vert",jeton:"--remi-vert"},{name:"Cyan",jeton:"--remi-cyan"},{name:"Bleu",jeton:"--remi-bleu"},{name:"Lavande",jeton:"--remi-lavande"},{name:"Violet",jeton:"--remi-violet"},{name:"Rose",jeton:"--remi-rose"},{name:"Marron",jeton:"--remi-marron"}],cK=ud.length,tM=3,SP=[[2,2,1e3],[2,2,1e3],[3,3,1e3],[3,3,1e3],[4,2,2e3],[4,2,2e3],[5,3,3e3],[5,3,3e3],[6,3,3e3],[6,3,3e3],[7,4,4e3],[7,4,4e3],[8,4,4e3],[8,4,4e3]],rb=SP.length,lK=[[2,4,4],[5,6,6],[7,8,8],[8,9,9],[9,10,10]],fA={2:"min(208px,58vw)",3:"min(270px,74vw)",4:"min(320px,86vw)"},uK=4e4;let ju=0,la=1,H1=tM,na=0,ct=!1,ri=[],Go=2,zs=2,Ma=[],us=[],Oo=0,lt="idle",PP=0;const Y1=new Set;function nM(e,t){const n=setTimeout(()=>{Y1.delete(n),e()},t);Y1.add(n)}function iu(){for(const e of Y1)clearTimeout(e);Y1.clear()}const Am=ld({fillId:"mtimeFill",duration:uK,onExpire:()=>{!ct||lt==="over"||ab(!1)}}),TP=e=>SP[Math.min(e,rb)-1];function fK(e){const t=TP(e)[2];return e<=rb?t:Math.max(2e3,Math.round(t*Math.pow(.92,e-rb)))}const dA=e=>25*e;function dK(e){const t=K.level,n=lK[t-1][Math.min(2,Math.max(0,e))],o=n<=4?2:n<=9?3:4;return[n,o,1e3*(t+1)]}function hK(e){return Rf([...Array(ud.length).keys()]).slice(0,e)}const _2=e=>`var(${ud[e].jeton})`;function sb(){const e=C("mhud");ie(e);const t=za(ri);if(ct){const o=document.createElement("span");o.className="a-remain",o.style.margin="0",o.textContent=Va(t),e.appendChild(o)}const n=document.createElement("span");n.className="g-lives",n.id="mLives",e.appendChild(n),xs("mLives",H1,ct?Ft:tM),ct&&K.showDiamonds(t)}function pK(){const e=C("mgrid");ie(e),e.style.gridTemplateColumns=`repeat(${zs},1fr)`,e.style.width=fA[zs]??fA[4];for(let t=0;t<Go;t++){const n=document.createElement("div");n.className="m-cell";const o=document.createElement("span");o.className="m-mark",n.appendChild(o),n.addEventListener("click",()=>{lt==="recall"&&(Oo=t,Si())}),e.appendChild(n)}}function Si(){Array.from(C("mgrid").children).forEach((t,n)=>{t.classList.remove("m-cur","m-right","m-wrong");const o=t.querySelector(".m-mark");if(o&&(o.textContent=""),lt==="observe"){t.style.backgroundColor=_2(Ma[n]);return}if(lt==="reveal"){t.style.backgroundColor=_2(Ma[n]),us[n]===Ma[n]?(t.classList.add("m-right"),o&&(o.textContent="✓")):(t.classList.add("m-wrong"),o&&(o.textContent="✕"));return}const r=us[n];t.style.backgroundColor=r>=0?_2(r):"transparent",lt==="recall"&&n===Oo&&t.classList.add("m-cur")})}function mK(){const e=C("mswatches");ie(e),ud.forEach((t,n)=>{const o=document.createElement("button");o.type="button",o.className="m-sw",o.setAttribute("aria-label",t.name);const r=document.createElement("span");r.className="m-dot",r.style.backgroundColor=`var(${t.jeton})`,o.append(r),o.addEventListener("click",()=>RP(n)),e.appendChild(o)})}function DP(e){for(const t of Xn("#mswatches button"))t.disabled=e}function ib(){iu();const e=ct?dK(Math.min(ri.length,2)):TP(la);Go=Math.min(e[0],cK),zs=e[1],Ma=hK(Go),us=new Array(Go).fill(-1),Oo=0,lt="idle",pK(),sb(),Si(),C("mrecall").classList.add("hidden"),C("mresult").classList.remove("show"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner")),nM(BP,950)}function BP(){if(C("mstartBtn").classList.add("hidden"),lt="observe",PP=performance.now(),Si(),ie(C("mbanner")),ct){const e=C("mstartBtn");e.textContent="Masquer",e.classList.remove("hidden");return}nM(Cm,fK(la))}function hA(){lt==="observe"&&(C("mstartBtn").classList.add("hidden"),Cm())}function Cm(){lt="recall",us=new Array(Go).fill(-1),Oo=0,C("mrecall").classList.remove("hidden"),C("mvalidBtn").disabled=!1,DP(!1),ie(C("mbanner")),Si()}function RP(e){lt==="recall"&&(us[Oo]=e,Oo=Math.min(Go-1,Oo+1),Si())}function X1(){if(lt!=="recall")return;lt="reveal",C("mvalidBtn").disabled=!0,DP(!0);let e=0;for(let r=0;r<Go;r++)us[r]===Ma[r]&&e++;Si();const t=e===Go;t&&bt.mesurer("memoire",Math.round(performance.now()-PP));const n=Ma.findIndex((r,s)=>us[s]!==r);K.signaler(t?"manche-gagnee":"manche-ratee",t?null:C("mgrid").children[n]??null);const o=C("mhud");if(t){ju++;const r=dA(la)*e*(ct?1:qi(ju));na+=r,C("mtotal").textContent=String(na),ec({scoreEl:C("mtotal"),scoreValue:na,gain:r,host:o,combo:ju,perfect:!0})}else ju=0,na+=dA(la)*e,C("mtotal").textContent=String(na),Za(o),H1--,sb();if(ct&&(ri.push(t),sb()),!t){const r=C("mbanner");ie(r);const s=document.createElement("b");s.textContent=`${e}/${Go}`,r.append(s," cases")}ct&&es(ri)&&Am.pause(),nM(()=>{if(ct){if(es(ri)){ab(Yl(ri));return}la++,ib();return}if(H1<=0){ab(!1);return}t&&la++,ib()},t?Al:cs)}function ab(e){iu(),Am.stop(),lt="over",ct||(C("mrecall").classList.add("hidden"),C("mstartBtn").classList.add("hidden"),ie(C("mbanner"))),Ya("mresult",e),ct?(K.report(e),C("mgain").textContent=`${ri.filter(Boolean).length} / ${Ri}`):C("mgain").textContent=`Total ${na} points`,C("mroundName").textContent="",ct||C("mPlay").classList.add("mend"),C("mresult").classList.add("show")}function FP(){iu(),ct=K.active,ri=[],la=ct?5:1,H1=ct?Ft:tM,na=0,ju=0,cd(C("mhud"),0),C("mtotal").textContent="0",C("mPlay").classList.remove("mend"),C("mPlay").classList.toggle("mdefi",ct),C("mresult").classList.remove("show"),mK(),C("mswatches").classList.remove("hidden"),ib(),Am.start(ct)}function gK(){C("mPlay").style.display="none",C("mTotalWrap").style.display="none",C("mIntro").classList.add("show")}function yK(){iu(),Am.stop(),lt="idle",C("mrecall").classList.add("hidden");const e=C("mswatches");e.classList.add("hidden"),ie(e),C("mresult").classList.remove("show"),C("mPlay").classList.remove("mend")}function $P(){C("mIntro").classList.remove("show"),C("mPlay").style.display="",FP()}let pA=!1;function bK(){pA||(pA=!0,C("mstartBtn").addEventListener("click",()=>{ct?hA():BP()}),C("mvalidBtn").addEventListener("click",X1),tc("mnextBtn",FP),C("mGoBtn").addEventListener("click",$P),er(e=>{if(ct&&lt==="observe"&&e.key==="Enter")return e.preventDefault(),e.stopPropagation(),hA(),!0;if(lt!=="recall")return!1;const t=e.key;if(t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight"){e.preventDefault();const n=Math.ceil(Go/zs);let o=Math.floor(Oo/zs),r=Oo%zs;t==="ArrowUp"&&(o=Math.max(0,o-1)),t==="ArrowDown"&&(o=Math.min(n-1,o+1)),t==="ArrowLeft"&&(r=Math.max(0,r-1)),t==="ArrowRight"&&(r=Math.min(zs-1,r+1));const s=o*zs+r;return s<Go&&(Oo=s),Si(),!0}if(t==="Enter")return e.preventDefault(),X1(),!0;if(t==="Backspace")return e.preventDefault(),us[Oo]=-1,Si(),!0;if(/^[0-9]$/.test(t)){const n=t==="0"?10:Number(t);return n<=ud.length&&(e.preventDefault(),RP(n-1)),!0}return!1},{section:"memoire"}))}function xK(){!ct||lt==="over"||lt==="reveal"||(iu(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&Cm(),X1())}function vK(){!ct||lt==="over"||lt==="reveal"||(iu(),C("mstartBtn").classList.add("hidden"),lt!=="recall"&&Cm(),us=[...Ma],X1())}const MK={key:"memoire",section:"memoire",hudSelector:".m-hud",againButtonId:"mnextBtn",open:gK,stop:yK,begin:$P,passer:xK,reussir:vK};let O2=null;function IP(){return O2??=Jb(()=>import("./countries-D8TvlVlT.js"),[],import.meta.url).then(e=>JSON.parse(e.default),e=>{throw O2=null,e}),O2}function wK(e){const t=new Map;for(const n of e){const o=t.get(n.tier);o?o.push(n):t.set(n.tier,[n])}return t}const AK=1.5,CK=1.04;function kK(e){const[t,n,o,r]=e,s=oM(e);return`${t+o/2-s/2} ${n+r/2-s/2} ${s} ${s}`}function oM(e){const[,,t,n]=e;return Math.max(Math.sqrt(t*n)*AK,Math.max(t,n)*CK)}const LK=.1,EK=.1,mA=new WeakMap;function qP(e){let t=mA.get(e);return t||(t=SK(e.d),mA.set(e,t)),t}function SK(e){const t=PK(e);if(t.length===0)return{d:e,vb:[0,0,0,0]};const n=Math.max(...t.map(c=>c.aire)),o=t.filter(c=>c.aire>=n*LK),r=gA(o.map(c=>c.boite)),s=BK(r),i=oM(r)*EK,a=t.filter(c=>o.includes(c)||RK(c.boite,s)||FK(c.boite,r)<=i);return{d:a.map(c=>c.d).join(" "),vb:gA(a.map(c=>c.boite))}}function PK(e){const t=[],n=/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;let o=0,r=0;for(const s of e.split(/(?=m)/i)){const i=(s.match(n)??[]).map(Number);if(i.length<2)continue;const a=s.startsWith("M");let c=(a?0:o)+(i[0]??0),u=(a?0:r)+(i[1]??0);o=c,r=u;const f=[[c,u]];for(let p=2;p+1<i.length;p+=2)c+=i[p]??0,u+=i[p+1]??0,f.push([c,u]);const d=i.slice(2).join(" "),h=/z\s*$/i.test(s);h||(o=c,r=u),t.push({d:`M${f[0]?.[0]},${f[0]?.[1]}${d?` l${d}`:""}${h?"z":""}`,boite:DK(f),aire:TK(f)})}return t}function TK(e){let t=0;for(let n=0;n<e.length;n++){const[o,r]=e[n]??[0,0],[s,i]=e[(n+1)%e.length]??[0,0];t+=o*i-s*r}return Math.abs(t/2)}function DK(e){const t=e.map(s=>s[0]),n=e.map(s=>s[1]),o=Math.min(...t),r=Math.min(...n);return[o,r,Math.max(...t)-o,Math.max(...n)-r]}function gA(e){const t=Math.min(...e.map(s=>s[0])),n=Math.min(...e.map(s=>s[1])),o=Math.max(...e.map(s=>s[0]+s[2])),r=Math.max(...e.map(s=>s[1]+s[3]));return[t,n,o-t,r-n]}function BK(e){const[t,n,o,r]=e,s=oM(e);return[t+o/2-s/2,n+r/2-s/2,s,s]}function RK(e,t){return e[0]>=t[0]&&e[1]>=t[1]&&e[0]+e[2]<=t[0]+t[2]&&e[1]+e[3]<=t[1]+t[3]}function FK(e,t){const n=Math.max(0,t[0]-(e[0]+e[2]),e[0]-(t[0]+t[2])),o=Math.max(0,t[1]-(e[1]+e[3]),e[1]-(t[1]+t[3]));return Math.hypot(n,o)}const _P=["contour","drapeau","capitale"],OP=new Set(["Algérie","Andorre","Brésil","Djibouti","Guatemala","Guinée-Bissau","Koweït","Luxembourg","Mexique","Monaco","Panama","République dominicaine","Saint-Marin","Salvador","Sao Tomé-et-Principe","Singapour","Tunisie","Vatican"]),$K=new Set(["Indonésie","Monaco","Nicaragua","Paraguay","République dominicaine","Roumanie","Salvador","Tchad"]);function IK(e){return _P.filter(t=>!(t==="capitale"&&OP.has(e.fr))&&!(t==="drapeau"&&$K.has(e.fr)))}function qK(){const e=new URLSearchParams(location.search).get("forme");return _P.find(t=>t===e)??null}function _K(e,t=Fe){const n=IK(e),o=qK();return o&&n.includes(o)?o:n[Math.min(n.length-1,Math.floor(t()*n.length))]}function OK(e,t){const n=[["continent",e.cont],["hémisphère",e.hemi==="N"?"Nord":"Sud"]];if(t==="capitale")return n;const o=["capitale",`commence par « ${e.cap.charAt(0)} »`];return OP.has(e.fr)?[...n,o]:[...n,o,["capitale",e.cap]]}const yA=2,UK=4;function NK(e,t,n){const o=Dn(e);if(!o)return null;const r=t.find(c=>Dn(c.fr)===o);if(r)return r;if(o.length<UK)return null;const s=c=>Yy(o,Dn(c.fr));if(n&&s(n)<=yA)return n;let i=null,a=yA+1;for(const c of t){const u=s(c);u<a&&(i=c,a=u)}return i}const rM=[1e3,750,500,300,150],QK=45e3,bA="http://www.w3.org/2000/svg";let Gu=0,an=null,Xr=0,ln=!1,Bl=0,M0=0,sM=[],xA=null,Rl=3,ua=0,bo=!1,Be=!1,Oa=[],Cr=!1,UP=0,fo=[],K1=new Map,NP={},cb=0;const Z1=new Set;function ep(e,t){const n=setTimeout(()=>{Z1.delete(n),e()},t);Z1.add(n)}function QP(){for(const e of Z1)clearTimeout(e);Z1.clear()}const iM=ld({fillId:"ctimeFill",duration:QK,onExpire:()=>jK()});function jK(){!Be||bo||!an||(ln=!0,bo=!0,C("canswer").disabled=!0,C("cgo").disabled=!0,Pi(),aM(an.fr,!0,!0),Za(Jo("#carte .g-hud")),ep(()=>{Cr||Lm()},cs))}function lb(){return Jo("#carte .g-hud")}function km(){C("cHudTotal").textContent=String(Bl),C("ctotal").textContent=String(Bl),xs("cLives",Rl,Be?Ft:3)}function jP(){const e=D("cRemain");if(!e)return;if(!Be){e.style.display="none",e.textContent="";return}const t=za(Oa);e.textContent=Va(t),e.style.display="block",K.showDiamonds(t)}function GK(e){return NK(e,fo,an)}function aM(e,t,n=!1){const o=C("cmask");ie(o),o.classList.toggle("rate",n),o.style.setProperty("--mask-n",String([...e].length));for(const r of e){const s=document.createElement("span");r===" "?s.className="sp":/[a-zA-ZÀ-ɏ]/.test(r)?t?(s.className="on",s.textContent=r):(s.className="off",s.textContent="·"):(s.className="off",s.textContent=r),o.appendChild(s)}}let jr=[],To=-1,GP=null;const fd=$X(()=>C("cshape").querySelector("svg"),()=>GP),dd=yP(()=>C("cshape"),()=>Array.from(C("cshape").querySelectorAll(".c-drapeau, .c-capitale")));function Pi(e=!1){vm(C("csug")),jr=[],To=-1,!e&&(fd.fermer(),dd.fermer())}function zP(){const e=C("csug");ie(e),jr.forEach((t,n)=>{const o=document.createElement("div");o.dataset.i=String(n),o.style.setProperty("--n",String(n)),n===To&&(o.className="hi"),o.textContent=t.fr,e.appendChild(o)})}function zK(){const e=Dn(C("canswer").value);if(!Be||ln||e.length<1){Pi();return}if(jr=fo.filter(t=>Dn(t.fr).includes(e)).slice(0,6),!jr.length){Pi();return}To=-1,zP(),xP(C("csug")),fd.ouvrir(),dd.ouvrir()}function Cu(e){if(!Be||ln)return;const t=GK(e);t&&cM(t===an)}function cM(e){Pi(e),ln=!0;const t=C("canswer");t.disabled=!0,e&&(t.value=""),C("cgo").disabled=!0,e?np(!0,rM[Xr]):(Rl--,km(),np(!1,0))}function VK(){const e=K1.get(K.level)??[];return jh("carte",e.length?e:fo,t=>t.fr)}function VP(){const e=C("cstages");ie(e);for(let o=0;o<5;o++){const r=document.createElement("i");o<=Xr&&(r.className="on"),e.appendChild(r)}const t=C("chint");ie(t);const n=document.createElement("b");n.textContent=String(rM[Xr]),t.append(n," pts en jeu")}function JK(e){const t=sM[e];if(!t)return;const n=document.createElement("div");n.className="c-clue";const o=document.createElement("span");o.className="k",o.textContent=t[0];const r=document.createElement("span");r.className="v",r.textContent=t[1],n.append(o,r),C("cclues").appendChild(n),requestAnimationFrame(()=>n.classList.add("in"))}function vA(e){const t=C("cchoices");ie(t);for(const n of e){const o=document.createElement("button");o.type="button",o.className="c-choice",o.textContent=n.fr,o.addEventListener("click",()=>ZK(n,o)),t.appendChild(o)}}function WK(){if(!an)return;const e=an;if(Be){const o=K1.get(e.tier)??[];let r=jt(o.filter(s=>s!==e)).slice(0,3);if(r.length<3){const s=jt(fo.filter(i=>i!==e&&!r.includes(i))).slice(0,3-r.length);r=r.concat(s)}vA(jt([e,...r]));return}const t=ua<=6?4:ua<=9?5:6;let n;if(ua<=3)n=jt((K1.get(e.tier)??[]).filter(o=>o!==e));else{let o=jt(fo.filter(r=>r!==e&&r.cont===e.cont));if(ua>=10){const r=o.filter(s=>s.hemi===e.hemi);r.length>=t-1&&(o=r)}n=o.concat(jt(fo.filter(r=>r!==e&&!o.includes(r))))}n.length<t-1&&(n=n.concat(jt(fo.filter(o=>o!==e&&!n.includes(o))))),vA(jt([e,...n.slice(0,t-1)]))}function HK(e){const t=qP(e),[n,o,r,s]=t.vb;GP=t.vb;let i;if(Be)i=kK(t.vb);else{const f=Math.max(r,s)*1.28;i=`${n+r/2-f/2} ${o+s/2-f/2} ${f} ${f}`}const a=C("cshape");ie(a);const c=document.createElementNS(bA,"svg");c.setAttribute("viewBox",i),c.setAttribute("preserveAspectRatio","xMidYMid meet"),c.setAttribute("role","img"),c.setAttribute("aria-label","Silhouette du pays à reconnaître");const u=document.createElementNS(bA,"path");u.setAttribute("d",t.d),c.appendChild(u),a.appendChild(c)}function YK(e){const t=C("cshape");ie(t);const n=document.createElement("img");n.className="c-drapeau",n.alt="Drapeau du pays à reconnaître",n.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(NP[e.fr]??"")}`,t.appendChild(n)}function XK(e){const t=C("cshape");ie(t);const n=document.createElement("div");n.className="c-capitale";const o=document.createElement("span");o.className="c-capitale-nom",o.textContent=e.cap;const r=e.cap.split(/[\s-]+/).map(s=>[...s].length);o.style.setProperty("--cap-n",String(Math.max(...r))),n.append(o),t.appendChild(n)}function KK(e,t){fd.oublier(),dd.oublier(),t==="drapeau"?YK(e):t==="capitale"?XK(e):HK(e)}function JP(){const e=C("cmoreBtn").parentElement;e&&(e.style.visibility=M0<sM.length?"":"hidden")}function tp(){if(ln=!1,Xr=0,M0=0,ua++,Be)an=VK();else do an=nB(fo);while(fo.length>1&&an.fr===xA);const e=an;xA=e.fr;const t=_K(e);if(sM=OK(e,t),KK(e,t),UP=performance.now(),ie(C("cclues")),VP(),Be){aM(e.fr,!1),Pi(),ie(C("cchoices"));const o=C("canswer");o.value="",o.disabled=!1,C("cgo").disabled=!1,ep(()=>{!Cr&&Be&&!ln&&o.focus()},60)}else WK();C("cresult").classList.remove("show");const n=C("cmoreBtn").parentElement;n&&(n.style.display=""),JP(),C("cnextBtn").textContent="Suivant",km()}function WP(){if(!(Xr>=4)){for(Xr++,VP();M0<Xr;)JK(M0),M0++;JP()}}function ZK(e,t){if(!ln){if(e===an){ln=!0,t.classList.add("right");for(const n of Array.from(C("cchoices").children))n!==t&&n.classList.add("dim"),n.disabled=!0;np(!0,rM[Xr]);return}t.classList.add("wrong"),t.disabled=!0,Rl--,km(),Rl<=0||Xr>=4?(ln=!0,np(!1,0)):WP()}}function np(e,t){if(!an)return;const n=an,o=e?0:Math.max(fd.retourRestant(),dd.retourRestant());if(K.signaler(e?"manche-gagnee":"manche-ratee"),e&&(bt.reconnaitre("carte",n.fr),bt.mesurer("carte",Math.round(performance.now()-UP))),!Be&&!e){const i=C("cmoreBtn").parentElement;i&&(i.style.display="none")}if(Be&&aM(n.fr,!0,!e),!e&&!Be)for(const i of Array.from(C("cchoices").children))i.textContent===n.fr&&i.classList.add("right"),i.disabled=!0;let r=t;if(e?Be||(Gu++,r=t*qi(Gu)):Gu=0,Bl+=r,km(),e?ec({scoreEl:C("cHudTotal"),scoreValue:Bl,gain:r,host:lb(),combo:Be?0:Gu,perfect:!0}):Za(lb()),Be){Oa.push(e),jP(),bo=es(Oa),ep(()=>{Cr||(bo?Lm():tp())},o+(e?Al:cs));return}if(e){ep(()=>{Cr||tp()},o+Al);return}C("cverdict").textContent="raté",C("canswerName").textContent=n.fr,C("canswerName").classList.add(JO);const s=C("cgain");ie(s),s.className="pts",Rl<=0&&(bo=!0,C("cnextBtn").textContent="Voir le score"),C("cresult").classList.add("show")}function Lm(){iM.stop(),QP(),Be||C("cresult").classList.remove("show");const e=Be&&!K.ecoule&&Yl(Oa);Ya("cOver",e),Be?(K.report(e),C("cOverScore").textContent=`${Oa.filter(Boolean).length} / ${Ri}`,ie(C("cOverSub"))):(C("cOverScore").textContent=`Total ${Bl} points`,C("cOverSub").textContent=`${ua} pays affrontés`),C("cOver").classList.add("show")}function ub(){Be=K.active,Oa=[],Cr=!1,Rl=Be?Ft:3,Bl=0,ua=0,bo=!1,Gu=0,C("cOver").classList.remove("show"),C("cPlay").classList.toggle("cdefi",Be),C("cTotalWrap").style.display=Be?"none":"",Pi();const e=C("canswer");e.value="",e.disabled=!1,C("cgo").disabled=!1,ie(C("cmask")),jP(),cd(lb(),0),tp(),iM.start(Be)}function HP(){return Promise.all([IP(),sP()]).then(([e,t])=>{fo.length||(fo=e,K1=wK(e),NP=t)})}function YP(){if(C("cIntro").classList.remove("show"),C("cPlay").style.display="",C("cTotalWrap").style.display="",fo.length){ub();return}const e=++cb;Be=K.active,Oa=[],an=null,bo=!1,Cr=!1,ln=!0,HP().then(()=>{e===cb&&!Cr&&!bo&&ub()},()=>{})}function eZ(){C("cPlay").style.display="none",C("cTotalWrap").style.display="none",C("cIntro").classList.add("show")}function tZ(){ln=!0,Cr=!0,cb++,Pi(),vm(C("csug"),!0),fd.oublier(),dd.oublier(),iM.stop(),QP(),C("cOver").classList.remove("show"),C("cresult").classList.remove("show")}let MA=!1;function nZ(){if(MA)return;MA=!0;const e=C("canswer");e.addEventListener("input",zK),cP(C("cClavier"),e),e.addEventListener("keydown",t=>{const n=t.key==="Enter"||t.key==="Go"||t.key==="Done",o=C("csug").classList.contains("show");if(o&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),t.stopPropagation(),To+=t.key==="ArrowDown"?1:-1,To<0&&(To=jr.length-1),To>=jr.length&&(To=0),e.value=jr[To].fr,zP();return}if(t.key==="Escape"){Pi(),t.stopPropagation();return}if(n&&(t.preventDefault(),t.stopPropagation(),!(!Be||Cr||ln))){if(o&&To>=0){const r=jr[To];e.value=r.fr,Cu(r.fr);return}Cu(e.value)}},!0),C("csug").addEventListener("click",t=>{const n=t.target?.closest("div");if(!n)return;const o=jr[Number(n.dataset.i)];o&&(e.value=o.fr,Cu(o.fr))}),C("cgo").addEventListener("click",()=>{Be&&Cu(e.value)}),C("cmoreBtn").addEventListener("click",()=>{ln||WP()}),C("cnextBtn").addEventListener("click",()=>{bo?Lm():tp()}),tc("cOverAgain",ub),C("cGoBtn").addEventListener("click",YP),er(t=>t.key!=="Enter"?!1:C("cOver").classList.contains("show")?(t.preventDefault(),C("cOverAgain").click(),!0):!Be||Cr||ln||t.target===e?!1:(t.preventDefault(),t.stopPropagation(),e.focus(),Cu(e.value),!0),{section:"carte",allowWhileTyping:!0})}function oZ(){if(!(!Be||bo)){if(!an){bo=!0,Lm();return}ln||cM(!1)}}function rZ(){!Be||bo||!an||ln||cM(!0)}const sZ={key:"carte",section:"carte",hudSelector:".g-hud",againButtonId:"cOverAgain",open:eZ,stop:tZ,begin:YP,passer:oZ,reussir:rZ},w0=[{name:"Rouge",jeton:"--arcane-rouge"},{name:"Bleu",jeton:"--arcane-bleu"},{name:"Vert",jeton:"--arcane-vert"},{name:"Jaune",jeton:"--arcane-jaune"},{name:"Violet",jeton:"--arcane-violet"},{name:"Orange",jeton:"--arcane-orange"},{name:"Rose",jeton:"--arcane-rose"}],XP=e=>`var(${e.jeton})`,KP=[{len:3,colors:4,repeats:!1,tries:5},{len:4,colors:5,repeats:!1,tries:6},{len:4,colors:6,repeats:!1,tries:6},{len:5,colors:6,repeats:!1,tries:7},{len:6,colors:7,repeats:!1,tries:9}];KP.map(e=>e.tries);const ZP=[{len:3,colors:5,repeats:!1,tries:6},{len:4,colors:5,repeats:!1,tries:7},{len:4,colors:6,repeats:!1,tries:7},{len:5,colors:6,repeats:!1,tries:8},{len:5,colors:7,repeats:!1,tries:9}],iZ=75e3;let zu=0,op=0,rp=0,Bt=3,Ti=5,wa=6,fb=!1,sp=[],Uo=[],Vn=[],Fn=!1,Fl=0,Em=!1,Pn=0,ip=3,fs=!1,Dt=!1,Aa=!1;const wA=e=>Fe()*e|0,Sm=ld({fillId:"ktimeFill",duration:iZ,onExpire:()=>{!Dt||fs||(Fn=!0,Aa=!1,fs=!0,Za(Jo("#code .g-hud")),lM(),fM())}});function lM(){const e=D("kRemain");if(!e)return;if(!Dt){e.style.display="none",e.textContent="";return}const t=za(fs?[Aa]:[],1);e.textContent=Va(t),e.style.display="",K.showDiamonds(t)}function db(){C("kHudTotal").textContent=String(Fl),C("ktotal").textContent=String(Fl);const e=D("kHudTotalWrap"),t=D("kLives");if(Dt){e&&(e.style.display="none"),t&&(t.style.display="none");return}e&&(e.style.display=""),t&&(t.style.display=""),xs("kLives",ip,3)}function aZ(){if(fb)return Array.from({length:Bt},()=>wA(Ti));const e=Array.from({length:Ti},(t,n)=>n);for(let t=e.length-1;t>0;t--){const n=wA(t+1),o=e[t];e[t]=e[n],e[n]=o}return e.slice(0,Bt)}function cZ(e){let t=0;const n=new Array(w0.length).fill(0),o=new Array(w0.length).fill(0);for(let s=0;s<Bt;s++)e[s]===sp[s]?t++:(n[sp[s]]++,o[e[s]]++);let r=0;for(let s=0;s<w0.length;s++)r+=Math.min(n[s],o[s]);return{ex:t,co:r}}function gf(e,t){const n=document.createElement("div");if(n.className=t?`k-peg ${t}`:"k-peg",e!=null&&e>=0){const o=w0[e];n.style.backgroundColor=XP(o),n.setAttribute("aria-label",o.name)}return n}function lZ(e,t){const n=document.createElement("div");n.className="k-fb";const o=[];for(let r=0;r<e;r++)o.push("ex");for(let r=0;r<t;r++)o.push("co");for(;o.length<Bt;)o.push("");for(const r of o){const s=document.createElement("i");r&&(s.className=r),n.appendChild(s)}return n.setAttribute("aria-label",`${e} bien placé, ${t} mal placé`),n}function uZ(){return Bt<=3?38:Bt===4?36:Bt===5?34:30}function fZ(){return Bt<=4?10:9}function AA(e){for(let t=0;t<Bt;t++){const n=Vn[t],o=n!=null?gf(n):gf(-1,"slot");t===Pn&&o.classList.add("sel"),o.addEventListener("click",()=>{Fn||(Pn=t,hd())}),e.appendChild(o)}}function hd(){const e=C("kboard");ie(e),Dt?(e.style.setProperty("--kpeg",`${uZ()}px`),e.style.setProperty("--kgap",`${fZ()}px`)):(e.style.removeProperty("--kpeg"),e.style.removeProperty("--kgap"));const t=C("kPlayArea");t.style.setProperty("--k-rangs",String(wa)),t.style.setProperty("--k-long",String(Bt)),t.style.setProperty("--k-couleurs",String(Ti));for(let o=0;o<wa;o++){const r=document.createElement("div");r.className="k-row";const s=document.createElement("div");s.className="k-num",s.textContent=String(o+1),r.appendChild(s);const i=document.createElement("div");if(i.className="k-pegs",o<Uo.length){const a=Uo[o];r.classList.add("done");for(const c of a.g)i.appendChild(gf(c));r.appendChild(i),r.appendChild(lZ(a.fb.ex,a.fb.co))}else if(o===Uo.length&&!Fn)r.classList.add("active"),AA(i),r.appendChild(i);else{for(let a=0;a<Bt;a++)i.appendChild(gf(-1,"empty"));r.appendChild(i)}e.appendChild(r)}const n=C("kcur");if(ie(n),!Fn&&Uo.length<wa){const o=document.createElement("div");o.className="k-pegs",AA(o),n.appendChild(o)}C("kokBtn").disabled=Fn||Vn.includes(null)||Vn.length!==Bt}function dZ(){const e=C("kpalette");ie(e);for(let t=0;t<Ti;t++){const n=w0[t],o=document.createElement("button");o.type="button",o.className="k-sw",o.style.backgroundColor=XP(n),o.title=n.name,o.setAttribute("aria-label",n.name),o.addEventListener("click",()=>e7(t)),e.appendChild(o)}}function CA(){for(let e=0;e<Bt;e++)if(Vn[e]==null)return e;return-1}function e7(e){if(Fn||e>=Ti||((Pn<0||Pn>=Bt)&&(Pn=CA()),Pn<0))return;Vn[Pn]=e;const t=CA();t>=0&&(Pn=t),hd()}function kA(){if(!Fn){if(Vn[Pn]!=null)Vn[Pn]=null;else for(let e=Pn-1;e>=0;e--)if(Vn[e]!=null){Vn[e]=null,Pn=e;break}hd()}}function LA(){if(Fn||Vn.includes(null))return;const e=Vn.map(o=>o),t=cZ(e);Uo.push({g:e,fb:t});const n=t.ex===Bt;Vn=new Array(Bt).fill(null),Pn=0,(n||Uo.length>=wa)&&uM(n),hd()}function t7(){const e=Dt?KP[Math.min(4,Math.max(0,K.level-1))]:ZP[op];Bt=e.len,Ti=e.colors,wa=e.tries,fb=e.repeats,!Dt&&rp>0&&(wa=Math.max(7,wa-rp)),sp=aZ(),Uo=[],Vn=new Array(Bt).fill(null),Pn=0,Fn=!1,C("kresult").classList.remove("show"),C("kplay").style.display="",C("knextBtn").textContent="Suivant";const t=C("kbanner");if(ie(t),!Dt){const n=document.createElement("b");n.textContent=String(Bt);const o=document.createElement("b");o.textContent=String(Ti),t.append(n," cases · ",o,fb?" couleurs · répétitions":" couleurs · sans répétition")}dZ(),hd(),Sm.start(Dt)}function uM(e){Sm.stop(),Fn=!0,K.signaler(e?"manche-gagnee":"manche-ratee",null,Ft),e&&bt.mesurer("code",Uo.length),Dt||(C("kplay").style.display="none");let t=e?Math.max(100,1e3-(Uo.length-1)*120):0;e?(zu++,t*=Dt?1:qi(zu)):zu=0,Fl+=t,db();const n=Jo("#code .g-hud");if(e?ec({scoreEl:C("kHudTotal"),scoreValue:Fl,gain:t,host:n,combo:Dt?0:zu,perfect:!0}):Za(n),Dt){Aa=e,fs=!0,lM(),fM();return}C("kverdict").textContent=e?`résolu en ${Uo.length} essai${Uo.length>1?"s":""}`:"perdu";const o=C("kcodeReveal");ie(o);for(const s of sp)o.appendChild(gf(s));const r=C("kgain");r.textContent=e?`+ ${t} points`:"le code est révélé",r.className=e?"pts win":"pts",e||(ip--,db()),e&&(op<ZP.length-1?op++:rp++),ip<=0&&(fs=!0,C("knextBtn").textContent="Voir le score"),C("kresult").classList.add("show")}function fM(){Sm.stop(),Dt||C("kresult").classList.remove("show"),Ya("kOver",Aa),Dt?(K.report(Aa),C("kOverScore").textContent=`${Aa?1:0} / 1`,C("kOverSub").textContent=""):(C("kOverScore").textContent=`Total ${Fl} points`,C("kOverSub").textContent=""),C("kOver").classList.add("show")}function n7(){Dt=K.active,Aa=!1,op=0,rp=0,Fl=0,ip=3,fs=!1,Em=!0,zu=0,C("kPlayArea").classList.toggle("kdefi",Dt),C("kOver").classList.remove("show"),cd(Jo("#code .g-hud"),0),lM(),db(),t7()}function o7(){C("kIntro").classList.remove("show"),C("kPlayArea").style.display="",n7(),C("kTotalWrap").style.display=Dt?"none":""}function hZ(){Em=!1;const e=C("kPlayArea");e.style.display="none",C("kTotalWrap").style.display="none",C("kIntro").classList.add("show")}function pZ(){Em=!1,Fn=!0,Sm.stop(),C("kOver").classList.remove("show"),C("kresult").classList.remove("show")}let EA=!1;function mZ(){EA||(EA=!0,C("keraseBtn").addEventListener("click",kA),C("kokBtn").addEventListener("click",LA),C("knextBtn").addEventListener("click",()=>{fs?fM():t7()}),tc("kOverAgain",n7),C("kGoBtn").addEventListener("click",o7),er(e=>!Em||Fn?!1:e.key>="1"&&e.key<="9"&&Number(e.key)<=Ti?(e7(Number(e.key)-1),!0):e.key==="Backspace"?(e.preventDefault(),kA(),!0):e.key==="Enter"?(LA(),!0):!1,{section:"code"}))}function gZ(){!Dt||Fn||fs||uM(!1)}function yZ(){!Dt||Fn||fs||uM(!0)}const bZ={key:"code",section:"code",hudSelector:".g-hud",againButtonId:"kOverAgain",open:hZ,stop:pZ,begin:o7,passer:gZ,reussir:yZ},xZ=["+","−","×","÷"],vZ=3,U2=["calcul","voles","symboles"],dM=[{addMax:20,termeMin:3,tableMin:2,tableMax:6,multMin:3,multMax:10,answer:8e3,trous:1,answerVoles:14e3,symboles:2,valMin:2,valMax:9,answerSymboles:18e3},{addMax:50,termeMin:6,tableMin:3,tableMax:10,multMin:3,multMax:10,answer:7500,trous:1,answerVoles:14e3,symboles:3,valMin:2,valMax:9,answerSymboles:2e4},{addMax:100,termeMin:12,tableMin:4,tableMax:12,multMin:4,multMax:10,answer:7e3,trous:2,answerVoles:18e3,symboles:3,valMin:3,valMax:12,answerSymboles:22e3},{addMax:200,termeMin:25,tableMin:6,tableMax:20,multMin:3,multMax:9,answer:7e3,trous:2,answerVoles:2e4,symboles:4,valMin:3,valMax:12,answerSymboles:26e3},{addMax:500,termeMin:60,tableMin:11,tableMax:30,multMin:3,multMax:9,answer:6500,trous:3,answerVoles:24e3,symboles:4,valMin:4,valMax:15,answerSymboles:28e3}],MZ=dM.length;function Pm(e){return dM[r7(e)-1]}function r7(e){return Math.min(MZ,Math.max(1,Math.floor(e)||1))}function wZ(e,t="calcul"){const n=Pm(e);return t==="voles"?n.answerVoles:t==="symboles"?n.answerSymboles:n.answer}function AZ(e){return Math.max(e.addMax,e.tableMax*e.multMax,e.multMax)}const s7=Math.max(...dM.map(e=>String(AZ(e)).length));function Ds(e,t){return Lo(Math.min(e,t),Math.max(e,t))}function hb(e,t){const n=Pm(e),o=Math.min(n.termeMin,Math.floor(n.addMax/2));switch(t){case"+":{const r=Ds(o,n.addMax-o),s=Ds(o,n.addMax-r);return{level:e,a:r,op:t,b:s,answer:r+s}}case"−":{const r=Ds(Math.min(2*o,n.addMax),n.addMax),s=Ds(o,r-o);return{level:e,a:r,op:t,b:s,answer:r-s}}case"×":{const r=Ds(n.tableMin,n.tableMax),s=Ds(n.multMin,n.multMax);return Lo(0,1)?{level:e,a:r,op:t,b:s,answer:r*s}:{level:e,a:s,op:t,b:r,answer:r*s}}case"÷":{const r=Ds(n.tableMin,n.tableMax),s=Ds(n.multMin,n.multMax);return{level:e,a:r*s,op:t,b:r,answer:s}}}}function i7(){let e=[];return()=>(e.length===0&&(e=jt(xZ)),e.pop())}function CZ(e){return`${e.a} ${e.op} ${e.b}`}const kZ=400,LZ=200;function a7(e,t,n){switch(t){case"+":return e+n;case"−":return e-n;case"×":return e*n;case"÷":return n!==0&&e%n===0?e/n:Number.NaN}}const N2=e=>String(e).split("").map(Number);function EZ(e,t,n){let o=0;const r=n.length;for(let s=0;s<10**r;s++){const i=e.map(h=>h.slice());let a=s,c=!0;for(let h=r-1;h>=0;h--){const[p,m]=n[h],g=a%10;a=Math.floor(a/10);const y=i[p];if(m===0&&g===0&&y.length>1){c=!1;break}y[m]=g}if(!c)continue;const[u,f,d]=i.map(h=>Number(h.join("")));if(a7(u,t,f)===d&&++o>1)return o}return o}function SA(e,t){const n=t.map((o,r)=>[e,r]);return jt(n).slice(0,Math.max(1,t.length-1))}function PA(e,t){const n=[N2(e.a),N2(e.b),N2(e.answer)],o=[SA(0,n[0]),SA(1,n[1])],r=jt([0,1]),s=[];for(let a=0;s.length<t&&a<3;a++)for(const c of r){const u=o[c]?.[a];s.length<t&&u&&s.push(u)}if(s.length<t||(s.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),EZ(n,e.op,s)!==1))return null;const i=s.map(([a,c])=>n[a]?.[c]).join("");return{calcul:e,chiffres:n,trous:s,reponse:i}}function SZ(e,t){const n=Pm(e).trous;for(let o=0;o<kZ;o++){const r=o<LZ?n:Lo(1,n),s=PA(hb(e,t),r);if(s)return s}for(;;){const o=PA(hb(e,t),1);if(o)return o}}function PZ(e){const[t,n,o]=e.chiffres.map((r,s)=>r.map((i,a)=>e.trous.some(([c,u])=>c===s&&u===a)?"▢":String(i)).join(""));return`${t} ${e.calcul.op} ${n} = ${o}`}const c7=["rond","triangle","carre","etoile"],TA=["+","−","×"],DA=999,TZ=400;function BA(e,t){let n=t[e.symboles[0]];return e.ops.forEach((o,r)=>{n=a7(n,o,t[e.symboles[r+1]])}),n}function DZ(e,t,n){const o=Array.from({length:e},()=>Lo(t,n));if(new Set(o).size<e&&n-t+1>=e)return null;const r=o[0],i=[[{symboles:[0,0],ops:["+"],resultat:2*r},{symboles:[0,0,0],ops:["+","+"],resultat:3*r},{symboles:[0,0],ops:["×"],resultat:r*r}][Lo(0,2)]];for(let b=1;b<e;b++){const M=Lo(0,b-1),v=TA[Lo(0,2)],A=Lo(0,1)?[b,M]:[M,b],w=BA({symboles:A,ops:[v]},o);if(!(w>=1)||w>DA)return null;i.push({symboles:A,ops:[v],resultat:w})}const a=(b,M,v)=>i.some(A=>A.symboles.length===2&&A.symboles.includes(b)&&A.symboles.includes(M)&&(!v||A.ops[0]===v)),c=[];for(let b=0;b<e;b++)for(let M=b+1;M<e;M++)(e===2||!a(b,M))&&c.push([b,M]);const u=c.filter(b=>b.includes(e-1)),f=u.length?u:c;if(!f.length)return null;const[d,h]=f[Lo(0,f.length-1)],p=TA.filter(b=>!a(d,h,b)),m=p[Lo(0,p.length-1)],g={symboles:Lo(0,1)?[d,h]:[h,d],ops:[m]},y=BA(g,o);return!(y>=0)||y>DA?null:{valeurs:o,formes:jt(c7).slice(0,e),indices:i,question:g,reponse:y}}function BZ(e){const t=Pm(e),n=Math.min(t.valMin,t.valMax),o=Math.max(t.valMin,t.valMax);for(let r=Math.min(t.symboles,c7.length);r>=2;r--)for(let s=0;s<TZ;s++){const i=DZ(r,n,o);if(i)return i}throw new Error(`Abaque : aucun symbole au niveau ${e}`)}const RZ={rond:"rond",triangle:"triangle",carre:"carré",etoile:"étoile"};function FZ(e){const t=o=>o.symboles.map((r,s)=>RZ[e.formes[r]]+(s<o.ops.length?` ${o.ops[s]}`:"")).join(" ");return[...e.indices.map(o=>`${t(o)} = ${o.resultat}`),`${t(e.question)} = ?`].join(" ; ")}function $Z(e,t,n){switch(e){case"calcul":{const o=hb(t,n());return{epreuve:e,calcul:o,reponse:String(o.answer)}}case"voles":{const o=SZ(t,n());return{epreuve:e,voles:o,reponse:o.reponse}}case"symboles":{const o=BZ(t);return{epreuve:e,symboles:o,reponse:String(o.reponse)}}}}function IZ(e,t){return e.epreuve==="voles"?e.voles.trous.length:t}function hM(e,t){return e.epreuve==="voles"?t.length===e.voles.trous.length:t!==""}function qZ(e,t){return e.epreuve==="voles"?t===e.reponse:t!==""&&Number(t)===Number(e.reponse)}function _Z(e){switch(e.epreuve){case"calcul":return CZ(e.calcul);case"voles":return PZ(e.voles);case"symboles":return FZ(e.symboles)}}const OZ=" ";function xr(e,t){const n=document.createElement("span");return t&&(n.className=t),n.textContent=e,n}function yf(e,t,n=!1){const o=xr(e||OZ,"co-trou");return n&&o.classList.add("large"),t!=="attente"&&o.classList.add(t),o}function l7(e,t,n){const o=n?yf(e.reponse,n,!0):yf(t,t?"plein":"ici",!0);return o.style.setProperty("--co-place",String(u7)),o}const u7=s7,ku="http://www.w3.org/2000/svg";function f7(e){const t=document.createElementNS(ku,"svg");t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("class","co-forme"),t.setAttribute("aria-hidden","true");let n;if(e==="rond")n=document.createElementNS(ku,"circle"),n.setAttribute("cx","10"),n.setAttribute("cy","10"),n.setAttribute("r","8.5");else if(e==="carre")n=document.createElementNS(ku,"rect"),n.setAttribute("x","2.5"),n.setAttribute("y","2.5"),n.setAttribute("width","15"),n.setAttribute("height","15"),n.setAttribute("rx","1.5");else if(e==="triangle")n=document.createElementNS(ku,"polygon"),n.setAttribute("points","10,1.5 19,18 1,18");else{n=document.createElementNS(ku,"polygon");const o=[];for(let r=0;r<10;r++){const s=r%2?4.2:9.6,i=-Math.PI/2+r*Math.PI/5;o.push(`${(10+s*Math.cos(i)).toFixed(2)},${(10.8+s*Math.sin(i)).toFixed(2)}`)}n.setAttribute("points",o.join(" "))}return t.appendChild(n),t}function d7(e){const t=xr("","co-calcul");return t.style.setProperty("--co-n",String(e)),t}function UZ(e,t,n){const o=e.chiffres.reduce((s,i)=>s+i.length,0),r=d7(o+6);return e.chiffres.forEach((s,i)=>{s.forEach((a,c)=>{const u=e.trous.findIndex(([f,d])=>f===i&&d===c);if(u<0)r.append(String(a));else if(n)r.append(yf(String(a),n));else{const f=t[u];r.append(yf(f??"",f!==void 0?"plein":u===t.length?"ici":"attente"))}}),i===0&&r.append(xr(` ${e.calcul.op} `,"co-op")),i===1&&r.append(xr(" = ","co-op"))}),r}function RA(e,t){const n=document.createElement("span");return n.className="co-groupe",t.symboles.forEach((o,r)=>{n.append(f7(e.formes[o]));const s=t.ops[r];s&&n.append(xr(s,"co-op"))}),n}function NZ(e,t,n){const o=e.symboles,r=document.createElement("div");r.className="co-systeme",r.classList.toggle("dense",o.indices.length>3);for(const a of o.indices)r.append(RA(o,a),xr("=","co-op"),xr(String(a.resultat),"co-nombre"));const s=document.createElement("span");s.className="co-nombre",s.append(l7(e,t,n)),r.append(RA(o,o.question),xr("=","co-op"),s);const i=document.createElement("div");return i.className="co-valeurs",i.classList.toggle("show",n!==null),o.formes.forEach((a,c)=>{const u=document.createElement("span");u.append(f7(a),` = ${o.valeurs[c]}`),i.append(u)}),r.append(i),r}function QZ(e,t,n,o){switch(ie(e),t.epreuve){case"calcul":{const r=t.calcul,s=d7(`${r.a}${r.b}`.length+6+u7);s.append(String(r.a),xr(` ${r.op} `,"co-op"),String(r.b),xr(" = ","co-op"),l7(t,n,o)),e.appendChild(s);return}case"voles":e.appendChild(UZ(t.voles,n,o));return;case"symboles":e.appendChild(NZ(t,n,o))}}function jZ(e,t,n){if(ie(e),t?.epreuve!=="voles"){e.textContent=n;return}t.voles.trous.forEach((o,r)=>{const s=n[r];e.append(yf(s??"",s!==void 0?"plein":r===n.length?"ici":"attente"))})}const GZ=120,FA=700,zZ=75e3;let Vu=0,Nt=!1,Ua=1,Tm=0,bf=3,It=!1,Na=[],pb=0,tt=null,Ko=!1,Dm=null,mb=0,h7=i7(),hr="",gb=0,pM=0;const ap=new Set;function Bm(e,t){const n=setTimeout(()=>{ap.delete(n),e()},t);return ap.add(n),n}function pd(){for(const e of ap)clearTimeout(e);ap.clear(),pi=null,Ju=null}const Rm=ld({duration:zZ,onExpire:()=>{Nt&&md(!1)}});function xf(){return C("co_frame")}function p7(){xf().classList.remove("on")}function mM(){if(!tt)return;const e=xf();QZ(e,tt,hr,Dm),e.setAttribute("aria-label",_Z(tt)),e.classList.add("on")}function m7(){const t=D("co_barFill")?.parentElement;t&&(t.style.visibility="hidden")}function g7(e,t,n=1){const o=D("co_barFill");if(!o)return;const r=o.parentElement;r&&(r.style.visibility=""),o.classList.toggle("commit",t),o.style.transition="none",o.style.width=`${100*n}%`,o.offsetWidth,o.style.transition=`width ${e}ms linear`,o.style.width="0%"}let pi=null,Ju=null,y7=0,b7=0,gM=0;function x7(e,t=e){It||(g7(e,!1,t>0?e/t:1),pi&&clearTimeout(pi),y7=t,b7=Date.now()+e,pi=Bm(()=>{Nt&&md(!1)},e))}function VZ(){pi&&(clearTimeout(pi),gM=Math.max(0,b7-Date.now())),pi=null}const JZ=["1","2","3","4","5","6","7","8","9","⌫","0","⏎"];function WZ(){C("co_pad").classList.remove("hidden"),C("co_entry").classList.remove("hidden");const e=C("co_keys");ie(e);for(const t of JZ){const n=document.createElement("button");n.type="button",n.className=t==="⌫"||t==="⏎"?"co-key soft":"co-key",n.textContent=t,n.setAttribute("aria-label",t==="⌫"?"effacer":t==="⏎"?"valider":t),n.addEventListener("click",()=>yb(t)),e.appendChild(n)}cp("")}function cp(e){hr=e,jZ(C("co_entry"),Nt?tt:null,e),tt&&xf().classList.contains("on")&&mM()}function yb(e){if(!(!Nt||Ko||!tt)){if(pM=performance.now(),e==="⏎"){hM(tt,hr)&&yM();return}if(e==="⌫")cp(hr.slice(0,-1));else if(hr.length<IZ(tt,s7))cp(hr+e);else return;HZ()}}function HZ(){if(Ju&&clearTimeout(Ju),Ju=null,!tt||!hM(tt,hr)){!pi&&!It&&Nt&&!Ko&&x7(Math.max(gM,1),y7);return}VZ(),g7(FA,!0),Ju=Bm(yM,FA)}function yM(){!Nt||Ko||!tt||md(qZ(tt,hr))}function bM(e){C("co_ask").textContent=e}function YZ(){const e=D("co_remain");if(!e)return;if(!It){e.style.display="none";return}const t=za(Na);e.textContent=Va(t),e.style.display="",K.showDiamonds(t)}function xM(){xs("co_lives",bf,It?Ft:3),YZ()}function v7(){if(!Nt)return;pd();const e=U2[It?Math.min(Na.length,U2.length-1):mb%U2.length];mb++;const t=$Z(e??"calcul",Ua,h7);tt=null,Ko=!1,Dm=null,p7(),bM(""),C("co_entry").classList.remove("right","wrong"),C("co_entry").classList.add("hidden"),C("co_pad").classList.add("hidden"),It||m7(),Bm(()=>XZ(t),GZ)}function XZ(e){Nt&&(tt=e,gb=performance.now(),pM=gb,gM=0,WZ(),mM(),x7(wZ(Ua,e.epreuve)))}function KZ(e){const t=C("co_entry");t.classList.toggle("right",e),t.classList.toggle("wrong",!e),!e&&tt&&(t.textContent=`${hr||"—"} → ${tt.reponse}`)}function md(e){if(!(!Nt||Ko)){Ko=!0,pd(),m7(),K.signaler(e?"manche-gagnee":"manche-ratee"),e&&bt.mesurer("compte",Math.round(pM-gb)),tt&&(Dm=e?"juste":"faux",KZ(e),mM());for(const t of Xn("#co_keys .co-key"))t.style.pointerEvents="none";if(bM(""),e){Vu++;const t=Ua*(It?1:qi(Vu));Tm+=t,It||pb++,ec({gain:t,anchor:C("co_stage"),combo:Vu,perfect:!0})}else Vu=0,bf--;It&&Na.push(e),xM(),It||(Ua=r7(1+Math.floor(pb/vZ))),Bm(()=>{if(!Nt)return;(It?es(Na)||K.ecoule:bf<=0)?ZZ():v7()},e?Al:cs)}}function ZZ(){Nt=!1,Rm.stop(),pd(),It||C("co_zone").classList.remove("show");const e=It&&!K.ecoule&&Yl(Na);Ya("co_result",e),It?(K.report(e),C("co_finalScore").textContent=`${Na.filter(Boolean).length} / ${Ri}`,C("co_finalLevel").textContent=""):(C("co_finalScore").textContent=`Score ${Tm}`,C("co_finalLevel").textContent=`Niveau ${Ua}`),C("co_result").classList.add("show")}function M7(){p7(),ie(xf()),xf().removeAttribute("aria-label"),bM(""),cp(""),C("co_pad").classList.add("hidden"),C("co_entry").classList.add("hidden"),C("co_entry").classList.remove("right","wrong"),ie(C("co_keys"))}function bb(){It=K.active,Na=[],pb=0,Ua=It?K.level:1,Tm=0,bf=It?Ft:3,Nt=!0,Vu=0,tt=null,Ko=!1,Dm=null,mb=0,h7=i7(),M7(),C("co_intro").classList.remove("show"),C("co_play").style.display="",C("co_result").classList.remove("show"),C("co_zone").classList.add("show"),xM(),Rm.start(It),v7()}function eee(){Nt=!1,Rm.stop(),pd(),C("co_play").style.display="none",C("co_intro").classList.add("show"),C("co_zone").classList.remove("show"),C("co_result").classList.remove("show"),M7(),Ua=1,Tm=0,bf=3,xM()}function tee(){Nt=!1,Rm.stop(),pd(),C("co_result").classList.remove("show")}let $A=!1;function nee(){$A||($A=!0,C("co_goBtn").addEventListener("click",bb),tc("co_againBtn",bb),er(e=>e.key==="Enter"||e.code==="NumpadEnter"?C("co_result").classList.contains("show")?(e.preventDefault(),C("co_againBtn").click(),!0):C("co_intro").classList.contains("show")?(e.preventDefault(),C("co_goBtn").click(),!0):Nt&&!Ko&&tt&&hM(tt,hr)?(e.preventDefault(),yM(),!0):!1:!Nt||Ko||!tt?!1:e.key==="Backspace"?(e.preventDefault(),yb("⌫"),!0):e.key.length===1&&e.key>="0"&&e.key<="9"?(e.preventDefault(),yb(e.key),!0):!1,{section:"compte"}))}function oee(){!Nt||Ko||!tt||md(!1)}function ree(){!Nt||Ko||!tt||md(!0)}const see={key:"compte",section:"compte",hudSelector:".co-hud",againButtonId:"co_againBtn",open:eee,stop:tee,begin:bb,passer:oee,reussir:ree},iee=""+new URL("and-p3RFIWQS.svg",import.meta.url).href,aee=""+new URL("aql-CTZjFbRS.svg",import.meta.url).href,cee=""+new URL("aur-DGMyxgQ-.svg",import.meta.url).href,lee=""+new URL("boo-BB2mtMGZ.svg",import.meta.url).href,uee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='38.6'%20y1='102.8'%20x2='70.4'%20y2='146.6'/%3e%3cline%20x1='79.4'%20y1='150.7'%20x2='116.3'%20y2='147.1'/%3e%3cline%20x1='125.2'%20y1='151.8'%20x2='150.4'%20y2='196.3'/%3e%3cline%20x1='157.9'%20y1='197.7'%20x2='200.0'%20y2='162.7'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M207.28,158.91%20Q207.28,158.91%20206.99,159.83%20Q206.71,160.74%20205.85,161.18%20Q205.00,161.61%20204.10,161.41%20Q203.20,161.20%20202.58,160.52%20Q201.97,159.84%20201.93,158.90%20Q201.89,157.95%20202.51,157.23%20Q203.14,156.51%20204.07,156.33%20Q205.01,156.14%20205.77,156.68%20Q206.53,157.23%20206.90,158.07Z'%20opacity='1.0'/%3e%3cpath%20d='M159.68,114.36%20Q159.68,114.36%20159.50,114.88%20Q159.32,115.41%20158.84,115.70%20Q158.36,115.99%20157.80,115.90%20Q157.24,115.81%20156.88,115.36%20Q156.52,114.92%20156.51,114.35%20Q156.50,113.78%20156.87,113.35%20Q157.25,112.92%20157.80,112.82%20Q158.36,112.71%20158.83,113.02%20Q159.30,113.33%20159.49,113.84Z'%20opacity='0.55'/%3e%3cpath%20d='M165.19,236.69%20Q165.19,236.69%20164.95,237.31%20Q164.72,237.94%20164.13,238.20%20Q163.55,238.46%20162.90,238.43%20Q162.25,238.40%20161.85,237.87%20Q161.45,237.35%20161.45,236.70%20Q161.46,236.05%20161.89,235.58%20Q162.33,235.11%20162.95,234.95%20Q163.58,234.78%20164.10,235.15%20Q164.63,235.53%20164.91,236.11Z'%20opacity='0.55'/%3e%3cpath%20d='M156.00,201.50%20Q156.00,201.50%20155.75,202.39%20Q155.49,203.28%20154.67,203.76%20Q153.85,204.25%20152.90,204.09%20Q151.95,203.94%20151.32,203.21%20Q150.69,202.47%20150.70,201.50%20Q150.71,200.53%20151.38,199.88%20Q152.06,199.23%20152.94,199.04%20Q153.83,198.84%20154.68,199.26%20Q155.53,199.68%20155.77,200.59Z'%20opacity='1.0'/%3e%3cpath%20d='M138.54,185.22%20Q138.54,185.22%20138.37,185.89%20Q138.20,186.57%20137.56,186.87%20Q136.93,187.16%20136.24,187.08%20Q135.55,187.00%20135.14,186.45%20Q134.72,185.90%20134.65,185.19%20Q134.59,184.49%20135.10,184.01%20Q135.61,183.54%20136.28,183.37%20Q136.94,183.20%20137.56,183.54%20Q138.17,183.88%20138.36,184.55Z'%20opacity='0.55'/%3e%3cpath%20d='M125.17,146.55%20Q125.17,146.55%20124.83,147.49%20Q124.50,148.43%20123.63,148.91%20Q122.76,149.39%20121.80,149.19%20Q120.85,148.99%20120.19,148.26%20Q119.54,147.54%20119.60,146.57%20Q119.65,145.60%20120.22,144.80%20Q120.79,144.01%20121.77,143.88%20Q122.75,143.75%20123.57,144.25%20Q124.39,144.76%20124.78,145.66Z'%20opacity='1.0'/%3e%3cpath%20d='M97.27,221.42%20Q97.27,221.42%2097.10,221.91%20Q96.93,222.40%2096.49,222.68%20Q96.04,222.95%2095.55,222.81%20Q95.06,222.66%2094.72,222.29%20Q94.39,221.92%2094.38,221.42%20Q94.36,220.91%2094.71,220.55%20Q95.05,220.19%2095.55,220.03%20Q96.04,219.88%2096.47,220.18%20Q96.90,220.47%2097.08,220.95Z'%20opacity='0.55'/%3e%3cpath%20d='M76.13,151.20%20Q76.13,151.20%2075.88,151.99%20Q75.63,152.79%2074.91,153.26%20Q74.18,153.73%2073.35,153.52%20Q72.52,153.31%2071.91,152.69%20Q71.31,152.08%2071.34,151.21%20Q71.37,150.34%2071.94,149.70%20Q72.50,149.06%2073.34,148.85%20Q74.19,148.63%2074.96,149.08%20Q75.73,149.53%2075.93,150.36Z'%20opacity='1.0'/%3e%3cpath%20d='M24.83,276.17%20Q24.83,276.17%2024.61,276.69%20Q24.39,277.22%2023.90,277.49%20Q23.42,277.76%2022.86,277.69%20Q22.30,277.62%2021.92,277.18%20Q21.54,276.75%2021.52,276.16%20Q21.51,275.57%2021.89,275.13%20Q22.28,274.69%2022.86,274.56%20Q23.44,274.44%2023.92,274.77%20Q24.40,275.11%2024.61,275.64Z'%20opacity='0.55'/%3e%3cpath%20d='M37.65,98.50%20Q37.65,98.50%2037.37,99.18%20Q37.10,99.86%2036.48,100.25%20Q35.85,100.63%2035.17,100.43%20Q34.48,100.23%2034.02,99.72%20Q33.55,99.20%2033.49,98.48%20Q33.43,97.75%2033.94,97.23%20Q34.44,96.71%2035.14,96.61%20Q35.83,96.52%2036.48,96.82%20Q37.12,97.12%2037.39,97.81Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",fee=""+new URL("cep-CP5yTxOM.svg",import.meta.url).href,dee=""+new URL("cma-SgeZsUSa.svg",import.meta.url).href,hee=""+new URL("crb-DKiiCnre.svg",import.meta.url).href,pee=""+new URL("cru-DY9Gb136.svg",import.meta.url).href,mee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M161.80,205.41%20Q161.80,205.41%20161.60,205.97%20Q161.40,206.53%20160.88,206.80%20Q160.36,207.08%20159.77,207.01%20Q159.18,206.93%20158.84,206.45%20Q158.50,205.97%20158.52,205.41%20Q158.55,204.85%20158.90,204.43%20Q159.25,204.00%20159.81,203.83%20Q160.37,203.67%20160.89,203.97%20Q161.41,204.27%20161.61,204.84Z'%20opacity='1.0'/%3e%3cpath%20d='M157.54,176.85%20Q157.54,176.85%20157.19,177.55%20Q156.84,178.25%20156.21,178.70%20Q155.58,179.15%20154.82,178.95%20Q154.07,178.76%20153.52,178.21%20Q152.96,177.65%20153.00,176.86%20Q153.04,176.07%20153.54,175.48%20Q154.04,174.88%20154.81,174.71%20Q155.58,174.53%20156.22,174.98%20Q156.86,175.43%20157.20,176.14Z'%20opacity='1.0'/%3e%3cpath%20d='M140.38,108.23%20Q140.38,108.23%20140.03,109.03%20Q139.67,109.84%20138.93,110.26%20Q138.19,110.68%20137.34,110.55%20Q136.49,110.41%20135.91,109.76%20Q135.33,109.11%20135.29,108.22%20Q135.26,107.32%20135.86,106.65%20Q136.45,105.98%20137.32,105.89%20Q138.18,105.81%20138.95,106.19%20Q139.73,106.57%20140.06,107.40Z'%20opacity='1.0'/%3e%3cpath%20d='M94.60,94.59%20Q94.60,94.59%2094.32,95.35%20Q94.04,96.11%2093.34,96.49%20Q92.64,96.87%2091.84,96.78%20Q91.03,96.68%2090.59,96.02%20Q90.14,95.36%2090.11,94.58%20Q90.09,93.81%2090.57,93.17%20Q91.05,92.53%2091.85,92.39%20Q92.65,92.24%2093.31,92.70%20Q93.96,93.15%2094.28,93.87Z'%20opacity='1.0'/%3e%3cpath%20d='M86.47,90.37%20Q86.47,90.37%2086.33,90.88%20Q86.20,91.39%2085.72,91.63%20Q85.24,91.87%2084.71,91.81%20Q84.18,91.74%2083.83,91.33%20Q83.48,90.91%2083.50,90.37%20Q83.51,89.84%2083.85,89.42%20Q84.19,89.01%2084.72,88.95%20Q85.24,88.88%2085.67,89.15%20Q86.10,89.42%2086.29,89.90Z'%20opacity='0.32'/%3e%3cpath%20d='M82.51,187.87%20Q82.51,187.87%2082.18,188.67%20Q81.84,189.47%2081.10,189.86%20Q80.36,190.25%2079.54,190.11%20Q78.73,189.96%2078.19,189.33%20Q77.65,188.70%2077.59,187.84%20Q77.53,186.99%2078.12,186.36%20Q78.71,185.74%2079.54,185.55%20Q80.38,185.36%2081.11,185.81%20Q81.84,186.27%2082.18,187.07Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",gee=""+new URL("cyg-ByKORlFA.svg",import.meta.url).href,yee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M152.10,194.96%20Q152.10,194.96%20151.91,195.52%20Q151.72,196.08%20151.20,196.36%20Q150.68,196.63%20150.12,196.53%20Q149.55,196.42%20149.21,195.97%20Q148.88,195.51%20148.81,194.94%20Q148.73,194.36%20149.15,193.95%20Q149.57,193.54%20150.12,193.43%20Q150.68,193.33%20151.15,193.63%20Q151.62,193.93%20151.86,194.45Z'%20opacity='1.0'/%3e%3cpath%20d='M141.80,132.14%20Q141.80,132.14%20141.64,132.55%20Q141.48,132.96%20141.10,133.20%20Q140.73,133.45%20140.27,133.38%20Q139.82,133.30%20139.54,132.95%20Q139.25,132.59%20139.23,132.13%20Q139.22,131.67%20139.54,131.36%20Q139.86,131.04%20140.29,130.95%20Q140.72,130.86%20141.10,131.08%20Q141.48,131.31%20141.64,131.72Z'%20opacity='0.32'/%3e%3cpath%20d='M132.33,133.65%20Q132.33,133.65%20132.10,134.26%20Q131.87,134.88%20131.30,135.19%20Q130.73,135.50%20130.07,135.44%20Q129.40,135.38%20129.04,134.83%20Q128.67,134.28%20128.63,133.63%20Q128.60,132.99%20129.00,132.46%20Q129.41,131.93%20130.08,131.81%20Q130.75,131.69%20131.29,132.07%20Q131.83,132.45%20132.08,133.05Z'%20opacity='1.0'/%3e%3cpath%20d='M127.09,10.05%20Q127.09,10.05%20126.95,10.45%20Q126.81,10.85%20126.44,11.03%20Q126.07,11.21%20125.66,11.15%20Q125.26,11.09%20124.97,10.78%20Q124.69,10.48%20124.69,10.05%20Q124.70,9.63%20124.98,9.32%20Q125.27,9.02%20125.66,8.96%20Q126.06,8.90%20126.43,9.09%20Q126.79,9.27%20126.94,9.66Z'%20opacity='0.32'/%3e%3cpath%20d='M122.77,109.12%20Q122.77,109.12%20122.55,109.69%20Q122.34,110.25%20121.82,110.58%20Q121.30,110.91%20120.68,110.82%20Q120.06,110.73%20119.62,110.25%20Q119.18,109.78%20119.26,109.15%20Q119.33,108.52%20119.69,108.00%20Q120.05,107.49%20120.67,107.42%20Q121.30,107.36%20121.86,107.64%20Q122.41,107.93%20122.59,108.52Z'%20opacity='1.0'/%3e%3cpath%20d='M105.30,124.69%20Q105.30,124.69%20105.11,125.16%20Q104.92,125.62%20104.49,125.87%20Q104.06,126.11%20103.57,126.02%20Q103.09,125.94%20102.78,125.55%20Q102.48,125.17%20102.46,124.68%20Q102.45,124.19%20102.78,123.85%20Q103.12,123.50%20103.59,123.36%20Q104.07,123.21%20104.48,123.49%20Q104.90,123.77%20105.10,124.23Z'%20opacity='1.0'/%3e%3cpath%20d='M90.66,105.04%20Q90.66,105.04%2090.51,105.36%20Q90.37,105.67%2090.08,105.86%20Q89.79,106.05%2089.45,105.97%20Q89.11,105.90%2088.90,105.64%20Q88.68,105.38%2088.66,105.03%20Q88.63,104.68%2088.87,104.42%20Q89.10,104.16%2089.45,104.08%20Q89.79,104.00%2090.08,104.20%20Q90.37,104.40%2090.51,104.72Z'%20opacity='1.0'/%3e%3cpath%20d='M91.05,105.03%20Q91.05,105.03%2090.88,105.52%20Q90.71,106.00%2090.27,106.24%20Q89.82,106.48%2089.31,106.42%20Q88.80,106.35%2088.43,105.96%20Q88.06,105.58%2088.07,105.03%20Q88.07,104.49%2088.45,104.13%20Q88.83,103.76%2089.33,103.62%20Q89.84,103.47%2090.31,103.74%20Q90.78,104.01%2090.91,104.52Z'%20opacity='0.32'/%3e%3c/g%3e%3c/svg%3e",bee=""+new URL("dra-LZKdBb7j.svg",import.meta.url).href,xee=""+new URL("gem-zopQtAPN.svg",import.meta.url).href,vee=""+new URL("her-BLqlKIsF.svg",import.meta.url).href,Mee=""+new URL("leo-DmMAJgJm.svg",import.meta.url).href,wee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3ccircle%20cx='150.1'%20cy='114.3'%20r='13.1'%20fill='url(%23lavis)'/%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='129.8'%20y1='125.9'%20x2='130.4'%20y2='108.1'/%3e%3cline%20x1='134.5'%20y1='105.7'%20x2='143.8'%20y2='110.8'/%3e%3cline%20x1='144.4'%20y1='118.9'%20x2='133.4'%20y2='127.7'/%3e%3cline%20x1='125.3'%20y1='132.2'%20x2='108.0'%20y2='138.4'/%3e%3cline%20x1='102.4'%20y1='144.6'%20x2='91.1'%20y2='191.3'/%3e%3cline%20x1='94.9'%20y1='194.7'%20x2='110.2'%20y2='189.5'/%3e%3cline%20x1='116.4'%20y1='182.8'%20x2='128.5'%20y2='135.2'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M199.32,148.72%20Q199.32,148.72%20199.13,149.20%20Q198.94,149.68%20198.50,149.95%20Q198.06,150.22%20197.55,150.12%20Q197.05,150.01%20196.69,149.63%20Q196.33,149.25%20196.34,148.72%20Q196.35,148.19%20196.69,147.79%20Q197.02,147.38%20197.54,147.28%20Q198.06,147.19%20198.52,147.45%20Q198.98,147.72%20199.15,148.22Z'%20opacity='0.55'/%3e%3cpath%20d='M154.34,114.35%20Q154.34,114.35%20153.83,115.68%20Q153.31,117.01%20152.09,117.74%20Q150.87,118.48%20149.50,118.16%20Q148.13,117.85%20147.13,116.83%20Q146.13,115.81%20146.32,114.42%20Q146.50,113.02%20147.33,111.96%20Q148.16,110.90%20149.49,110.71%20Q150.82,110.53%20152.00,111.16%20Q153.19,111.80%20153.76,113.07Z'%20opacity='1.0'/%3e%3cpath%20d='M131.92,102.75%20Q131.92,102.75%20131.76,103.16%20Q131.59,103.58%20131.22,103.83%20Q130.84,104.08%20130.42,103.95%20Q129.99,103.82%20129.69,103.50%20Q129.40,103.19%20129.40,102.75%20Q129.39,102.31%20129.69,101.99%20Q129.99,101.67%20130.41,101.55%20Q130.84,101.42%20131.23,101.66%20Q131.62,101.89%20131.77,102.32Z'%20opacity='0.55'/%3e%3cpath%20d='M131.81,103.52%20Q131.81,103.52%20131.70,103.98%20Q131.59,104.43%20131.17,104.66%20Q130.75,104.89%20130.30,104.77%20Q129.86,104.64%20129.54,104.32%20Q129.22,103.99%20129.25,103.53%20Q129.27,103.07%20129.55,102.71%20Q129.83,102.35%20130.29,102.25%20Q130.75,102.14%20131.15,102.40%20Q131.54,102.66%20131.68,103.09Z'%20opacity='1.0'/%3e%3cpath%20d='M131.15,130.60%20Q131.15,130.60%20131.01,131.10%20Q130.87,131.60%20130.39,131.81%20Q129.92,132.02%20129.43,131.95%20Q128.94,131.87%20128.60,131.50%20Q128.25,131.12%20128.29,130.62%20Q128.33,130.11%20128.62,129.69%20Q128.90,129.27%20129.42,129.20%20Q129.93,129.12%20130.38,129.38%20Q130.83,129.63%20130.99,130.12Z'%20opacity='1.0'/%3e%3cpath%20d='M117.03,187.80%20Q117.03,187.80%20116.85,188.45%20Q116.66,189.10%20116.06,189.41%20Q115.45,189.72%20114.78,189.63%20Q114.10,189.54%20113.64,189.02%20Q113.17,188.50%20113.22,187.81%20Q113.26,187.12%20113.68,186.58%20Q114.10,186.04%20114.78,185.92%20Q115.46,185.80%20116.03,186.18%20Q116.60,186.55%20116.81,187.17Z'%20opacity='1.0'/%3e%3cpath%20d='M105.13,139.96%20Q105.13,139.96%20104.91,140.45%20Q104.69,140.94%20104.25,141.24%20Q103.81,141.53%20103.27,141.43%20Q102.74,141.32%20102.43,140.90%20Q102.12,140.48%20102.06,139.95%20Q102.01,139.41%20102.39,139.03%20Q102.77,138.64%20103.28,138.56%20Q103.79,138.49%20104.29,138.70%20Q104.78,138.91%20104.96,139.44Z'%20opacity='1.0'/%3e%3cpath%20d='M105.01,44.48%20Q105.01,44.48%20104.80,45.03%20Q104.59,45.58%20104.08,45.87%20Q103.57,46.15%20102.99,46.06%20Q102.41,45.97%20102.06,45.51%20Q101.70,45.05%20101.72,44.48%20Q101.73,43.92%20102.09,43.48%20Q102.44,43.05%20103.00,42.94%20Q103.56,42.82%20104.06,43.12%20Q104.55,43.41%20104.78,43.94Z'%20opacity='0.55'/%3e%3cpath%20d='M92.10,196.48%20Q92.10,196.48%2091.83,197.20%20Q91.57,197.92%2090.90,198.27%20Q90.23,198.61%2089.48,198.51%20Q88.74,198.41%2088.32,197.80%20Q87.90,197.19%2087.83,196.45%20Q87.76,195.71%2088.29,195.21%20Q88.83,194.70%2089.52,194.57%20Q90.21,194.45%2090.90,194.74%20Q91.58,195.03%2091.84,195.75Z'%20opacity='1.0'/%3e%3cpath%20d='M55.11,107.34%20Q55.11,107.34%2054.93,107.81%20Q54.76,108.28%2054.33,108.55%20Q53.90,108.81%2053.41,108.70%20Q52.92,108.59%2052.63,108.21%20Q52.33,107.82%2052.32,107.34%20Q52.31,106.86%2052.63,106.51%20Q52.96,106.16%2053.43,106.02%20Q53.90,105.88%2054.34,106.14%20Q54.78,106.39%2054.94,106.87Z'%20opacity='0.55'/%3e%3cpath%20d='M47.30,120.50%20Q47.30,120.50%2047.09,120.98%20Q46.89,121.46%2046.44,121.69%20Q45.99,121.92%2045.50,121.83%20Q45.02,121.74%2044.66,121.38%20Q44.31,121.02%2044.33,120.50%20Q44.35,119.99%2044.68,119.61%20Q45.00,119.23%2045.51,119.09%20Q46.01,118.96%2046.45,119.25%20Q46.89,119.53%2047.09,120.01Z'%20opacity='0.55'/%3e%3c/g%3e%3c/svg%3e",Aee=""+new URL("ori-rvMasorS.svg",import.meta.url).href,Cee=""+new URL("peg-igrm_bNF.svg",import.meta.url).href,kee=""+new URL("per-C3XGuirF.svg",import.meta.url).href,Lee=""+new URL("sco-BktlK3CB.svg",import.meta.url).href,Eee=""+new URL("sgr-DvTFKHQh.svg",import.meta.url).href,See=""+new URL("tau-DXkeZqsR.svg",import.meta.url).href,Pee=""+new URL("uma-CazFfclM.svg",import.meta.url).href,Tee="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20300'%20width='240'%20height='300'%3e%3cdefs%3e%3cradialGradient%20id='lavis'%3e%3cstop%20offset='0'%20stop-color='%2316160f'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2316160f'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3cg%20stroke='%2316160f'%20stroke-width='1'%20stroke-linecap='round'%20opacity='0.6'%3e%3cline%20x1='109.1'%20y1='200.9'%20x2='91.9'%20y2='222.0'/%3e%3cline%20x1='92.6'%20y1='228.0'%20x2='142.1'%20y2='266.6'/%3e%3cline%20x1='148.9'%20y1='265.1'%20x2='162.1'%20y2='237.9'/%3e%3cline%20x1='159.7'%20y1='229.0'%20x2='116.0'%20y2='199.9'/%3e%3cline%20x1='109.5'%20y1='193.3'%20x2='79.2'%20y2='146.9'/%3e%3cline%20x1='76.5'%20y1='138.1'%20x2='75.4'%20y2='86.5'/%3e%3cline%20x1='76.2'%20y1='77.2'%20x2='84.2'%20y2='36.0'/%3e%3c/g%3e%3cg%20fill='%2316160f'%3e%3cpath%20d='M88.30,30.00%20Q88.30,30.00%2087.96,30.95%20Q87.61,31.89%2086.73,32.33%20Q85.85,32.77%2084.84,32.71%20Q83.83,32.65%2083.18,31.84%20Q82.52,31.03%2082.58,30.02%20Q82.64,29.01%2083.24,28.18%20Q83.83,27.35%2084.86,27.17%20Q85.89,26.98%2086.80,27.51%20Q87.70,28.04%2088.00,29.02Z'%20opacity='1.0'/%3e%3cpath%20d='M205.43,18.52%20Q205.43,18.52%20205.20,18.99%20Q204.96,19.45%20204.54,19.75%20Q204.12,20.05%20203.61,19.94%20Q203.09,19.82%20202.78,19.42%20Q202.47,19.02%20202.45,18.51%20Q202.44,18.00%20202.77,17.62%20Q203.11,17.24%20203.61,17.14%20Q204.11,17.05%20204.59,17.27%20Q205.08,17.49%20205.26,18.00Z'%20opacity='0.55'/%3e%3cpath%20d='M176.09,206.04%20Q176.09,206.04%20175.92,206.52%20Q175.75,207.01%20175.30,207.28%20Q174.86,207.55%20174.35,207.45%20Q173.84,207.34%20173.46,206.97%20Q173.08,206.59%20173.08,206.04%20Q173.07,205.49%20173.43,205.07%20Q173.79,204.65%20174.33,204.59%20Q174.86,204.52%20175.30,204.80%20Q175.73,205.08%20175.91,205.56Z'%20opacity='0.55'/%3e%3cpath%20d='M167.48,232.40%20Q167.48,232.40%20167.26,233.36%20Q167.03,234.32%20166.14,234.81%20Q165.26,235.30%20164.27,235.11%20Q163.29,234.92%20162.62,234.17%20Q161.95,233.42%20161.95,232.41%20Q161.96,231.39%20162.66,230.70%20Q163.36,230.01%20164.30,229.84%20Q165.23,229.67%20166.06,230.13%20Q166.90,230.60%20167.19,231.50Z'%20opacity='1.0'/%3e%3cpath%20d='M148.67,270.00%20Q148.67,270.00%20148.44,270.74%20Q148.22,271.49%20147.54,271.93%20Q146.86,272.36%20146.08,272.17%20Q145.30,271.98%20144.81,271.38%20Q144.32,270.77%20144.28,269.99%20Q144.25,269.20%20144.75,268.56%20Q145.24,267.92%20146.05,267.79%20Q146.86,267.66%20147.57,268.06%20Q148.29,268.46%20148.48,269.23Z'%20opacity='1.0'/%3e%3cpath%20d='M113.66,197.24%20Q113.66,197.24%20113.46,197.72%20Q113.25,198.21%20112.81,198.51%20Q112.37,198.80%20111.86,198.66%20Q111.35,198.52%20111.02,198.14%20Q110.68,197.75%20110.67,197.23%20Q110.66,196.71%20110.99,196.31%20Q111.33,195.90%20111.84,195.84%20Q112.35,195.78%20112.80,196.02%20Q113.25,196.27%20113.45,196.75Z'%20opacity='1.0'/%3e%3cpath%20d='M90.27,225.32%20Q90.27,225.32%2090.15,225.69%20Q90.03,226.05%2089.68,226.22%20Q89.34,226.38%2088.97,226.33%20Q88.60,226.28%2088.33,226.00%20Q88.06,225.72%2088.06,225.32%20Q88.06,224.92%2088.33,224.63%20Q88.59,224.35%2088.97,224.25%20Q89.35,224.16%2089.71,224.36%20Q90.06,224.56%2090.16,224.94Z'%20opacity='1.0'/%3e%3cpath%20d='M78.21,142.92%20Q78.21,142.92%2078.04,143.44%20Q77.87,143.97%2077.37,144.18%20Q76.87,144.40%2076.35,144.32%20Q75.84,144.25%2075.46,143.86%20Q75.09,143.47%2075.10,142.92%20Q75.11,142.37%2075.47,141.97%20Q75.83,141.57%2076.36,141.45%20Q76.89,141.32%2077.35,141.62%20Q77.81,141.91%2078.01,142.41Z'%20opacity='1.0'/%3e%3cpath%20d='M76.77,81.85%20Q76.77,81.85%2076.57,82.32%20Q76.37,82.79%2075.94,83.06%20Q75.52,83.33%2075.01,83.24%20Q74.51,83.15%2074.15,82.77%20Q73.80,82.38%2073.86,81.87%20Q73.91,81.37%2074.20,80.94%20Q74.49,80.52%2075.01,80.42%20Q75.53,80.31%2075.98,80.59%20Q76.44,80.86%2076.60,81.36Z'%20opacity='1.0'/%3e%3c/g%3e%3c/svg%3e",Dee=""+new URL("aboussimbel-Cjs2nTzo.webp",import.meta.url).href,Bee=""+new URL("alhambra-DKlWFD4W.webp",import.meta.url).href,Ree=""+new URL("angkor-B1l-VI5J.webp",import.meta.url).href,Fee=""+new URL("arc-BLNfLRON.webp",import.meta.url).href,$ee=""+new URL("basile-Dyhn1CA_.webp",import.meta.url).href,Iee=""+new URL("bigben-B9I549qq.webp",import.meta.url).href,qee=""+new URL("borobudur-BQYN-CC3.webp",import.meta.url).href,_ee=""+new URL("brandebourg-C8uMcvi9.webp",import.meta.url).href,Oee=""+new URL("carcassonne-DJ6uj4hQ.webp",import.meta.url).href,Uee=""+new URL("chambord-Be6UBpMn.webp",import.meta.url).href,Nee=""+new URL("chichen-Cit-ShW_.webp",import.meta.url).href,Qee=""+new URL("citeinterdite-DDccBYJe.webp",import.meta.url).href,jee=""+new URL("colisee-Cj0ywylR.webp",import.meta.url).href,Gee=""+new URL("djenne-C2SPUozS.webp",import.meta.url).href,zee=""+new URL("eiffel-ptAevI2J.webp",import.meta.url).href,Vee=""+new URL("gizeh-Ga-9tKHc.webp",import.meta.url).href,Jee=""+new URL("goldengate-CihkQTrD.webp",import.meta.url).href,Wee=""+new URL("himeji-DBnuCdeN.webp",import.meta.url).href,Hee=""+new URL("liberte-B9K4n_dE.webp",import.meta.url).href,Yee=""+new URL("machupicchu-Bba6Msvj.webp",import.meta.url).href,Xee=""+new URL("moais-BSkKNjwm.webp",import.meta.url).href,Kee=""+new URL("msm-Div1tLdA.webp",import.meta.url).href,Zee=""+new URL("muraille-BzUBHmJs.webp",import.meta.url).href,ete=""+new URL("neuschwanstein-Cu3hpKnM.webp",import.meta.url).href,tte=""+new URL("notredame-D2-2wKhj.webp",import.meta.url).href,nte=""+new URL("pantheon-DSOC_K8G.webp",import.meta.url).href,ote=""+new URL("parthenon-Dv0m1V22.webp",import.meta.url).href,rte=""+new URL("persepolis-C7rh2V7n.webp",import.meta.url).href,ste=""+new URL("petra-CFzRsHEU.webp",import.meta.url).href,ite=""+new URL("pise-BUIyD4M8.webp",import.meta.url).href,ate=""+new URL("pontcharles-BSOAej-Z.webp",import.meta.url).href,cte=""+new URL("pontdugard-D2oLi5_T.webp",import.meta.url).href,lte=""+new URL("potala-CvPwwRvy.webp",import.meta.url).href,ute=""+new URL("sagrada-CbwPLxke.webp",import.meta.url).href,fte=""+new URL("saintesophie-uKbXxWz2.webp",import.meta.url).href,dte=""+new URL("shwedagon-GG2252Am.webp",import.meta.url).href,hte=""+new URL("stonehenge-Dl1GUpws.webp",import.meta.url).href,pte=""+new URL("tajmahal-UArdbMLx.webp",import.meta.url).href,mte=""+new URL("templeduciel-BeD-EbWB.webp",import.meta.url).href,gte=""+new URL("towerbridge-6-AfrxCJ.webp",import.meta.url).href,yte=""+new URL("bach-BiERkv5b.webp",import.meta.url).href,bte=""+new URL("balzac-jWhpUnQs.webp",import.meta.url).href,xte=""+new URL("baudelaire-WbH9zdbb.webp",import.meta.url).href,vte=""+new URL("beethoven-CldrHB_O.webp",import.meta.url).href,Mte=""+new URL("berlioz-CTVO4Gc6.webp",import.meta.url).href,wte=""+new URL("bernhardt-B1CbyFEV.webp",import.meta.url).href,Ate=""+new URL("catherine2-DgOlQPzo.webp",import.meta.url).href,Cte=""+new URL("chopin-CHGmOpj5.webp",import.meta.url).href,kte=""+new URL("curie-CqbfzyFn.webp",import.meta.url).href,Lte=""+new URL("darwin-BHDgyJ1b.webp",import.meta.url).href,Ete=""+new URL("dumas-CMMQpfDs.webp",import.meta.url).href,Ste=""+new URL("eiffel-BhkitgDO.webp",import.meta.url).href,Pte=""+new URL("einstein-_klfukWw.webp",import.meta.url).href,Tte=""+new URL("elisabeth1-B9-qQ75z.webp",import.meta.url).href,Dte=""+new URL("freud-C11UYzIT.webp",import.meta.url).href,Bte=""+new URL("galilee-dv5Prsq7.webp",import.meta.url).href,Rte=""+new URL("hugo-YLY7wexV.webp",import.meta.url).href,Fte=""+new URL("lavoisier-BOH7hRDh.webp",import.meta.url).href,$te=""+new URL("lincoln-Cx_2RW-y.webp",import.meta.url).href,Ite=""+new URL("liszt-CuJRzHGm.webp",import.meta.url).href,qte=""+new URL("louis14-DvazXuSf.webp",import.meta.url).href,_te=""+new URL("lovelace-SWNihFmS.webp",import.meta.url).href,Ote=""+new URL("marie-antoinette-BGHzFSQL.webp",import.meta.url).href,Ute=""+new URL("marx-D6t7VABQ.webp",import.meta.url).href,Nte=""+new URL("mendeleiev-C8lU-BMD.webp",import.meta.url).href,Qte=""+new URL("mozart-BzfDD6LT.webp",import.meta.url).href,jte=""+new URL("napoleon-B14sxytP.webp",import.meta.url).href,Gte=""+new URL("newton-xZbeo0FV.webp",import.meta.url).href,zte=""+new URL("nightingale-QXoxiRF_.webp",import.meta.url).href,Vte=""+new URL("pasteur-Cr3K2WAI.webp",import.meta.url).href,Jte=""+new URL("rembrandt-aFDTmOkx.webp",import.meta.url).href,Wte=""+new URL("rousseau-BrqemSZ-.webp",import.meta.url).href,Hte=""+new URL("sand-B3KsF6Zz.webp",import.meta.url).href,Yte=""+new URL("shakespeare-B8Bu8lOa.webp",import.meta.url).href,Xte=""+new URL("sissi-CikQOGvU.webp",import.meta.url).href,Kte=""+new URL("tesla-D_6N9xZf.webp",import.meta.url).href,Zte=""+new URL("tolstoi-D7KRyTJc.webp",import.meta.url).href,ene=""+new URL("van-gogh-bS-yN5xk.webp",import.meta.url).href,tne=""+new URL("verne-DQJthu2o.webp",import.meta.url).href,nne=""+new URL("voltaire-DoXFVott.webp",import.meta.url).href,one=Object.assign({"../assets/constellations/and.svg":iee,"../assets/constellations/aql.svg":aee,"../assets/constellations/aur.svg":cee,"../assets/constellations/boo.svg":lee,"../assets/constellations/cas.svg":uee,"../assets/constellations/cep.svg":fee,"../assets/constellations/cma.svg":dee,"../assets/constellations/crb.svg":hee,"../assets/constellations/cru.svg":pee,"../assets/constellations/crv.svg":mee,"../assets/constellations/cyg.svg":gee,"../assets/constellations/del.svg":yee,"../assets/constellations/dra.svg":bee,"../assets/constellations/gem.svg":xee,"../assets/constellations/her.svg":vee,"../assets/constellations/leo.svg":Mee,"../assets/constellations/lyr.svg":wee,"../assets/constellations/ori.svg":Aee,"../assets/constellations/peg.svg":Cee,"../assets/constellations/per.svg":kee,"../assets/constellations/sco.svg":Lee,"../assets/constellations/sgr.svg":Eee,"../assets/constellations/tau.svg":See,"../assets/constellations/uma.svg":Pee,"../assets/constellations/umi.svg":Tee,"../assets/monuments/aboussimbel.webp":Dee,"../assets/monuments/alhambra.webp":Bee,"../assets/monuments/angkor.webp":Ree,"../assets/monuments/arc.webp":Fee,"../assets/monuments/basile.webp":$ee,"../assets/monuments/bigben.webp":Iee,"../assets/monuments/borobudur.webp":qee,"../assets/monuments/brandebourg.webp":_ee,"../assets/monuments/carcassonne.webp":Oee,"../assets/monuments/chambord.webp":Uee,"../assets/monuments/chichen.webp":Nee,"../assets/monuments/citeinterdite.webp":Qee,"../assets/monuments/colisee.webp":jee,"../assets/monuments/djenne.webp":Gee,"../assets/monuments/eiffel.webp":zee,"../assets/monuments/gizeh.webp":Vee,"../assets/monuments/goldengate.webp":Jee,"../assets/monuments/himeji.webp":Wee,"../assets/monuments/liberte.webp":Hee,"../assets/monuments/machupicchu.webp":Yee,"../assets/monuments/moais.webp":Xee,"../assets/monuments/msm.webp":Kee,"../assets/monuments/muraille.webp":Zee,"../assets/monuments/neuschwanstein.webp":ete,"../assets/monuments/notredame.webp":tte,"../assets/monuments/pantheon.webp":nte,"../assets/monuments/parthenon.webp":ote,"../assets/monuments/persepolis.webp":rte,"../assets/monuments/petra.webp":ste,"../assets/monuments/pise.webp":ite,"../assets/monuments/pontcharles.webp":ate,"../assets/monuments/pontdugard.webp":cte,"../assets/monuments/potala.webp":lte,"../assets/monuments/sagrada.webp":ute,"../assets/monuments/saintesophie.webp":fte,"../assets/monuments/shwedagon.webp":dte,"../assets/monuments/stonehenge.webp":hte,"../assets/monuments/tajmahal.webp":pte,"../assets/monuments/templeduciel.webp":mte,"../assets/monuments/towerbridge.webp":gte,"../assets/portraits/bach.webp":yte,"../assets/portraits/balzac.webp":bte,"../assets/portraits/baudelaire.webp":xte,"../assets/portraits/beethoven.webp":vte,"../assets/portraits/berlioz.webp":Mte,"../assets/portraits/bernhardt.webp":wte,"../assets/portraits/catherine2.webp":Ate,"../assets/portraits/chopin.webp":Cte,"../assets/portraits/curie.webp":kte,"../assets/portraits/darwin.webp":Lte,"../assets/portraits/dumas.webp":Ete,"../assets/portraits/eiffel.webp":Ste,"../assets/portraits/einstein.webp":Pte,"../assets/portraits/elisabeth1.webp":Tte,"../assets/portraits/freud.webp":Dte,"../assets/portraits/galilee.webp":Bte,"../assets/portraits/hugo.webp":Rte,"../assets/portraits/lavoisier.webp":Fte,"../assets/portraits/lincoln.webp":$te,"../assets/portraits/liszt.webp":Ite,"../assets/portraits/louis14.webp":qte,"../assets/portraits/lovelace.webp":_te,"../assets/portraits/marie-antoinette.webp":Ote,"../assets/portraits/marx.webp":Ute,"../assets/portraits/mendeleiev.webp":Nte,"../assets/portraits/mozart.webp":Qte,"../assets/portraits/napoleon.webp":jte,"../assets/portraits/newton.webp":Gte,"../assets/portraits/nightingale.webp":zte,"../assets/portraits/pasteur.webp":Vte,"../assets/portraits/rembrandt.webp":Jte,"../assets/portraits/rousseau.webp":Wte,"../assets/portraits/sand.webp":Hte,"../assets/portraits/shakespeare.webp":Yte,"../assets/portraits/sissi.webp":Xte,"../assets/portraits/tesla.webp":Kte,"../assets/portraits/tolstoi.webp":Zte,"../assets/portraits/van-gogh.webp":ene,"../assets/portraits/verne.webp":tne,"../assets/portraits/voltaire.webp":nne}),rne={portraits:{prefixe:"por-",dossier:"portraits"},monuments:{prefixe:"mon-",dossier:"monuments"},constellations:{prefixe:"cst-",dossier:"constellations"}},sne=(()=>{const e={};for(const[t,n]of Object.entries(one)){const o=/assets\/([^/]+)\/([^/]+)\.(webp|svg)$/.exec(t);o&&(e[`${o[1]}/${o[2]}`]={src:n,cadre:o[3]==="webp"})}return e})();function ine(e){const t=rne[e.famille];return t?`${t.dossier}/${e.id.slice(t.prefixe.length)}`:null}function ane(e){const t=ine(e);return t?sne[t]??null:null}function cne(e){return e==="monuments"?"Monument à reconnaître":e==="constellations"?"Constellation à reconnaître":"Portrait à reconnaître"}const w7=[{id:"sav-portee",famille:"savoirs",domaine:"Musique",niveau:1,question:"Combien de lignes compte la portée de la notation musicale moderne ?",bonne:"Cinq",fausses:["Quatre","Six","Sept"],explication:"La portée moderne a cinq lignes. Le chant grégorien, lui, s'écrit encore sur une portée de quatre."},{id:"sav-bechamel",famille:"savoirs",domaine:"Gastronomie",niveau:1,question:"Quelle sauce se prépare avec du lait lié par un roux blanc ?",bonne:"La béchamel",fausses:["Le velouté","La sauce espagnole","La hollandaise"],explication:"La béchamel est un roux blanc mouillé au lait. Le velouté se mouille d'un fond blanc, l'espagnole d'un fond brun."},{id:"sav-esperluette",famille:"savoirs",domaine:"Langue",niveau:2,question:"Quel signe appelle-t-on « esperluette » ?",bonne:"&",fausses:["@","§","#"],explication:"L'esperluette & se lit « et » ; on l'appelle aussi perluète ou « et commercial »."},{id:"sav-perihelie",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Comment appelle-t-on le point de l'orbite d'une planète le plus proche du Soleil ?",bonne:"Le périhélie",fausses:["L'aphélie","Le périgée","L'apogée"],explication:"Au périhélie, la planète est au plus près du Soleil, à l'aphélie au plus loin. Périgée et apogée se disent d'une orbite autour de la Terre."},{id:"sav-cogito",famille:"savoirs",domaine:"Philosophie",niveau:4,question:"Dans quel ouvrage, paru en 1637, Descartes écrit-il « Je pense, donc je suis » ?",bonne:"Discours de la méthode",fausses:["Méditations métaphysiques","Principes de la philosophie","Les Passions de l'âme"],explication:"La formule paraît en 1637 dans le Discours de la méthode, écrit en français ; les Méditations (1641) et les Principes (1644) viennent après."},{id:"sav-quinte",famille:"savoirs",domaine:"Musique",niveau:5,question:"Combien de demi-tons compte une quinte juste ?",bonne:"Sept",fausses:["Cinq","Six","Huit"],explication:"De do à sol, une quinte juste, on compte sept demi-tons ; la quarte juste en compte cinq."},{id:"nat-araignee",famille:"nature",domaine:"Zoologie",niveau:1,question:"Combien de pattes compte une araignée ?",bonne:"Huit",fausses:["Six","Dix","Douze"],explication:"L'araignée est un arachnide : elle a huit pattes, soit quatre paires. Les insectes n'en ont que six."},{id:"nat-cumulonimbus",famille:"nature",domaine:"Météorologie",niveau:2,question:"Quel nuage, souvent coiffé d'une enclume, donne les orages ?",bonne:"Le cumulonimbus",fausses:["Le cirrus","Le stratus","L'altocumulus"],explication:"Le cumulonimbus s'élève parfois jusqu'au sommet de la troposphère, où il s'étale en enclume ; c'est le nuage d'orage."},{id:"nat-levraut",famille:"nature",domaine:"Zoologie",niveau:2,question:"Comment appelle-t-on le petit du lièvre ?",bonne:"Le levraut",fausses:["Le lapereau","Le marcassin","L'ourson"],explication:"Le levraut est le petit du lièvre ; le lapereau celui du lapin, le marcassin celui du sanglier."},{id:"nat-granite",famille:"nature",domaine:"Géologie",niveau:3,question:"Laquelle de ces roches naît du refroidissement lent d'un magma en profondeur ?",bonne:"Le granite",fausses:["Le basalte","Le calcaire","Le marbre"],explication:"Le granite, roche plutonique, cristallise lentement en profondeur, d'où ses gros cristaux ; le basalte se fige vite en surface."},{id:"nat-akenes",famille:"nature",domaine:"Botanique",niveau:4,question:"Botaniquement, que sont les petits grains à la surface d'une fraise ?",bonne:"Des akènes",fausses:["Des sépales","Des étamines","Des stomates"],explication:"Chaque grain est un akène, le vrai fruit, qui renferme une graine ; la chair rouge est le réceptacle de la fleur, gonflé."},{id:"nat-champignons",famille:"nature",domaine:"Biologie",niveau:5,question:"Dans l'arbre du vivant, de quel groupe les vrais champignons sont-ils le plus proches ?",bonne:"Les animaux",fausses:["Les plantes","Les bactéries","Les algues vertes"],explication:"Les vrais champignons (eumycètes) sont, comme les animaux, des opisthocontes : ils sont plus proches des animaux que des plantes."},{id:"art-carats",famille:"arts",domaine:"Orfèvrerie",niveau:1,question:"Combien de carats titre l'or pur ?",bonne:"24",fausses:["18","22","32"],explication:"L'or pur fait 24 carats ; l'or à 18 carats en contient 18 parts sur 24, soit 750 millièmes."},{id:"art-kaolin",famille:"arts",domaine:"Céramique",niveau:2,question:"Quelle argile blanche est la base de la porcelaine dure ?",bonne:"Le kaolin",fausses:["La bentonite","La terre de Sienne","La marne"],explication:"Le kaolin, argile très blanche, forme le corps de la porcelaine dure, avec le feldspath (fondant) et le quartz."},{id:"art-empattements",famille:"arts",domaine:"Typographie",niveau:2,question:"En typographie, comment appelle-t-on les petits traits qui terminent les lettres de certaines polices ?",bonne:"Les empattements",fausses:["Les ligatures","Les approches","Les crénages"],explication:"Les empattements sont les petits traits qui terminent les lettres ; une police qui n'en a pas est dite « sans empattement »."},{id:"art-ame",famille:"arts",domaine:"Lutherie",niveau:3,question:"Quelle petite tige de bois, coincée dans le violon, relie la table au fond ?",bonne:"L'âme",fausses:["Le chevalet","La barre","Le sillet"],explication:"L'âme, tenue sans colle entre la table et le fond, transmet les vibrations ; la barre, collée sous la table, la renforce."},{id:"art-epicea",famille:"arts",domaine:"Lutherie",niveau:4,question:"Quel bois sert traditionnellement à la table d'harmonie du violon ?",bonne:"L'épicéa",fausses:["L'érable","L'ébène","Le buis"],explication:"La table est en épicéa ; le fond, les éclisses et le manche sont en érable, la touche en ébène."},{id:"art-nerfs",famille:"arts",domaine:"Reliure",niveau:5,question:"En reliure, comment appelle-t-on les cordelettes de couture qui forment des reliefs en travers du dos d'un livre ?",bonne:"Les nerfs",fausses:["Les tranchefiles","Les coiffes","Les mors"],explication:"Les nerfs sont les cordelettes ou lanières sur lesquelles on coud les cahiers ; ils saillent au dos. Les tranchefiles bordent le dos en tête et en queue."},{id:"met-tribord",famille:"metiers",domaine:"Marine",niveau:1,question:"Sur un navire, comment appelle-t-on le côté droit quand on regarde vers l'avant ?",bonne:"Tribord",fausses:["Bâbord","La poupe","La proue"],explication:"Tribord est à droite en regardant vers l'avant, bâbord à gauche. La proue est l'avant du navire, la poupe l'arrière."},{id:"met-parer",famille:"metiers",domaine:"Boucherie",niveau:2,question:"En boucherie, que fait-on quand on « pare » une pièce de viande ?",bonne:"On ôte nerfs et graisse",fausses:["On l'entoure de lard","On la pique de lardons","On la ficelle"],explication:"Parer, c'est ôter nerfs, graisse et peau en trop. L'entourer de lard, c'est la barder ; la piquer de lardons, la larder."},{id:"met-marcottage",famille:"metiers",domaine:"Jardinage",niveau:3,question:"Quelle technique fait s'enraciner une tige encore attachée à la plante mère ?",bonne:"Le marcottage",fausses:["Le bouturage","Le greffage","Le semis"],explication:"La marcotte n'est détachée qu'une fois enracinée ; la bouture, elle, est détachée avant de s'enraciner."},{id:"met-echappement",famille:"metiers",domaine:"Horlogerie",niveau:3,question:"Dans une montre mécanique, quel organe libère l'énergie du ressort par petites impulsions régulières ?",bonne:"L'échappement",fausses:["Le barillet","Le remontoir","La masse oscillante"],explication:"L'échappement libère le rouage pas à pas, au rythme du balancier ; le barillet, lui, contient le ressort."},{id:"met-mortaise",famille:"metiers",domaine:"Menuiserie",niveau:2,question:"Dans un assemblage à tenon et mortaise, quelle est la partie creusée ?",bonne:"La mortaise",fausses:["Le tenon","L'épaulement","L'arasement"],explication:"La mortaise est la cavité qui reçoit le tenon, la partie saillante de l'autre pièce."},{id:"met-panneresse",famille:"metiers",domaine:"Maçonnerie",niveau:4,question:"Dans un mur, comment appelle-t-on une pierre posée en long, qui montre sa longueur en façade ?",bonne:"Une panneresse",fausses:["Une boutisse","Un claveau","Une clé de voûte"],explication:"La panneresse montre sa longueur en façade ; la boutisse, posée en travers du mur, n'en montre que le bout."},{id:"met-tourbillon",famille:"metiers",domaine:"Horlogerie",niveau:5,question:"Quel dispositif horloger fait tourner échappement et balancier dans une cage pour compenser la pesanteur ?",bonne:"Le tourbillon",fausses:["Le quantième perpétuel","La répétition minutes","Le chronographe"],explication:"Breveté par Breguet en 1801, le tourbillon fait tourner échappement et balancier dans une cage, pour moyenner les écarts dus à la pesanteur."},{id:"reg-cavalier",famille:"regles",domaine:"Échecs",niveau:1,question:"Aux échecs, quelle pièce se déplace en L ?",bonne:"Le cavalier",fausses:["Le fou","La tour","La dame"],explication:"Le cavalier va de deux cases dans un sens puis d'une de côté ; il peut passer par-dessus les autres pièces."},{id:"reg-newton",famille:"regles",domaine:"Unités",niveau:2,question:"Quelle unité du Système international mesure une force ?",bonne:"Le newton",fausses:["Le joule","Le pascal","Le watt"],explication:"Le newton mesure une force ; le joule une énergie, le pascal une pression, le watt une puissance."},{id:"reg-gueules",famille:"regles",domaine:"Héraldique",niveau:3,question:"En héraldique, quelle couleur désigne le mot « gueules » ?",bonne:"Le rouge",fausses:["Le bleu","Le vert","Le noir"],explication:"Gueules est le rouge du blason ; l'azur est le bleu, le sinople le vert, le sable le noir."},{id:"reg-bissextile",famille:"regles",domaine:"Calendrier",niveau:3,question:"Dans le calendrier grégorien, une année séculaire comme 1900 n'est bissextile que si elle est divisible par…",bonne:"400",fausses:["100","200","300"],explication:"1900 n'était pas bissextile, 2000 l'était : une année séculaire ne l'est que si elle est divisible par 400."},{id:"reg-unites",famille:"regles",domaine:"Unités",niveau:4,question:"Combien d'unités de base compte le Système international d'unités ?",bonne:"Sept",fausses:["Cinq","Six","Neuf"],explication:"Mètre, kilogramme, seconde, ampère, kelvin, mole et candela : toutes les autres unités en dérivent."},{id:"reg-contrariete",famille:"regles",domaine:"Héraldique",niveau:5,question:"Sur un champ d'azur, quel émail la règle du blason interdit-elle pour une pièce ?",bonne:"Gueules",fausses:["Or","Argent","Hermine"],explication:"Pas de couleur sur couleur ni de métal sur métal : azur et gueules sont des couleurs ; or et argent, des métaux ; l'hermine, une fourrure."},{id:"sav-mercure",famille:"savoirs",domaine:"Astronomie",niveau:1,question:"Quelle planète est la plus proche du Soleil ?",bonne:"Mercure",fausses:["Vénus","Mars","La Terre"],explication:"Mercure est la première planète du Système solaire en partant du Soleil ; viennent ensuite Vénus, la Terre et Mars."},{id:"sav-alphabet",famille:"savoirs",domaine:"Langue",niveau:1,question:"Combien de lettres compte l'alphabet français ?",bonne:"26",fausses:["24","25","28"],explication:"L'alphabet français compte vingt-six lettres, de A à Z ; les lettres accentuées n'en font pas de nouvelles."},{id:"sav-colomb",famille:"savoirs",domaine:"Histoire",niveau:1,question:"En quelle année Christophe Colomb atteint-il l'Amérique pour la première fois ?",bonne:"1492",fausses:["1453","1515","1789"],explication:"Parti d'Espagne en août 1492, Christophe Colomb aborde une île des Bahamas le 12 octobre 1492."},{id:"sav-eiffel",famille:"savoirs",domaine:"Histoire",niveau:1,question:"Quel monument parisien a été construit pour l'Exposition universelle de 1889 ?",bonne:"La tour Eiffel",fausses:["L'Arc de triomphe","Le Sacré-Cœur","Le Panthéon"],explication:"La tour Eiffel a été élevée pour l'Exposition universelle de 1889, qui célébrait le centenaire de la Révolution."},{id:"sav-hexagone",famille:"savoirs",domaine:"Géométrie",niveau:1,question:"Combien de côtés compte un hexagone ?",bonne:"Six",fausses:["Cinq","Sept","Huit"],explication:"Un hexagone a six côtés et six angles ; le mot vient du grec hexagônos, « à six angles »."},{id:"nat-pacifique",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus grand océan du monde ?",bonne:"L'océan Pacifique",fausses:["L'océan Atlantique","L'océan Indien","L'océan Arctique"],explication:"Le Pacifique est le plus vaste des océans : il couvre à lui seul près du tiers de la surface de la Terre."},{id:"nat-dauphin",famille:"nature",domaine:"Zoologie",niveau:1,question:"Lequel de ces animaux marins est un mammifère ?",bonne:"Le dauphin",fausses:["Le requin","Le saumon","La tortue de mer"],explication:"Le dauphin respire de l'air par des poumons et allaite ses petits : c'est un mammifère, comme la baleine."},{id:"nat-photosynthese",famille:"nature",domaine:"Botanique",niveau:1,question:"Quel gaz les plantes absorbent-elles pour faire la photosynthèse ?",bonne:"Le dioxyde de carbone",fausses:["L'oxygène","L'azote","L'hélium"],explication:"À la lumière, les plantes vertes absorbent le dioxyde de carbone de l'air et rejettent de l'oxygène."},{id:"nat-dents",famille:"nature",domaine:"Corps humain",niveau:1,question:"Combien de dents compte la dentition complète d'un adulte, dents de sagesse comprises ?",bonne:"32",fausses:["28","30","36"],explication:"L'adulte a trente-deux dents définitives, dont les quatre dents de sagesse ; l'enfant a vingt dents de lait."},{id:"nat-loire",famille:"nature",domaine:"Géographie",niveau:1,question:"Quel est le plus long fleuve de France ?",bonne:"La Loire",fausses:["La Seine","Le Rhône","La Garonne"],explication:"Avec environ 1 000 km, la Loire est le plus long fleuve de France ; elle se jette dans l'Atlantique."},{id:"art-joconde",famille:"arts",domaine:"Peinture",niveau:1,question:"Qui a peint La Joconde ?",bonne:"Léonard de Vinci",fausses:["Michel-Ange","Raphaël","Botticelli"],explication:"La Joconde est l'œuvre de Léonard de Vinci, au début du XVIe siècle ; elle est au musée du Louvre."},{id:"art-guitare",famille:"arts",domaine:"Musique",niveau:1,question:"Combien de cordes compte une guitare classique ?",bonne:"Six",fausses:["Quatre","Cinq","Sept"],explication:"La guitare classique a six cordes, aujourd'hui en nylon."},{id:"art-miserables",famille:"arts",domaine:"Littérature",niveau:1,question:"Qui a écrit Les Misérables ?",bonne:"Victor Hugo",fausses:["Émile Zola","Alexandre Dumas","Honoré de Balzac"],explication:"Les Misérables, roman de Victor Hugo, paraît en 1862 ; on y suit Jean Valjean, Cosette et Gavroche."},{id:"art-penseur",famille:"arts",domaine:"Sculpture",niveau:1,question:"Quel sculpteur a créé Le Penseur ?",bonne:"Auguste Rodin",fausses:["Camille Claudel","Aristide Maillol","Auguste Bartholdi"],explication:"Le Penseur est d'Auguste Rodin ; il a d'abord été conçu pour La Porte de l'Enfer."},{id:"art-beethoven",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit la musique de l'hymne européen ?",bonne:"Ludwig van Beethoven",fausses:["Wolfgang Amadeus Mozart","Jean-Sébastien Bach","Frédéric Chopin"],explication:"L'hymne européen reprend le prélude de l'« Ode à la joie », quatrième mouvement de la Neuvième Symphonie de Beethoven."},{id:"reg-football",famille:"regles",domaine:"Football",niveau:1,question:"Au football, combien de joueurs chaque équipe compte-t-elle au plus sur le terrain ?",bonne:"Onze",fausses:["Neuf","Dix","Douze"],explication:"Chaque équipe aligne au plus onze joueurs, dont un gardien de but."},{id:"reg-stop",famille:"regles",domaine:"Code de la route",niveau:1,question:"En France, quelle forme a le panneau « Stop » ?",bonne:"Un octogone",fausses:["Un triangle","Un cercle","Un losange"],explication:"Le panneau « Stop » est un octogone rouge portant le mot STOP en blanc : il impose l'arrêt."},{id:"reg-echiquier",famille:"regles",domaine:"Échecs",niveau:1,question:"Combien de cases compte un échiquier ?",bonne:"64",fausses:["49","81","100"],explication:"L'échiquier a huit rangées de huit cases, soit soixante-quatre cases, claires et foncées en alternance."},{id:"reg-kilogramme",famille:"regles",domaine:"Unités",niveau:1,question:"Combien de grammes compte un kilogramme ?",bonne:"1 000",fausses:["100","500","10 000"],explication:"Le préfixe kilo- multiplie par mille : un kilogramme vaut mille grammes."},{id:"reg-essai",famille:"regles",domaine:"Rugby",niveau:1,question:"Au rugby à XV, combien de points rapporte un essai ?",bonne:"Cinq",fausses:["Trois","Quatre","Six"],explication:"Un essai vaut cinq points, et la transformation qui peut le suivre en ajoute deux."},{id:"sav-or-2",famille:"savoirs",domaine:"Chimie",niveau:2,question:"Quel est le symbole chimique de l'or ?",bonne:"Au",fausses:["Or","Ag","Go"],explication:"Le symbole de l'or, Au, vient de son nom latin, aurum ; Ag est celui de l'argent."},{id:"sav-palindrome-2",famille:"savoirs",domaine:"Langue",niveau:2,question:"Comment appelle-t-on un mot qui se lit de la même façon dans les deux sens, comme « radar » ?",bonne:"Un palindrome",fausses:["Une anagramme","Un homonyme","Un oxymore"],explication:"Un palindrome se lit pareil de gauche à droite et de droite à gauche ; une anagramme, elle, mélange les lettres d'un autre mot."},{id:"sav-roi-soleil-2",famille:"savoirs",domaine:"Histoire",niveau:2,question:"Quel roi de France fut surnommé le Roi-Soleil ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Louis XIV, roi de France de 1643 à 1715, avait choisi le soleil pour emblème."},{id:"sav-pi-2",famille:"savoirs",domaine:"Mathématiques",niveau:2,question:"Quelle lettre grecque désigne le rapport de la circonférence d'un cercle à son diamètre ?",bonne:"π (pi)",fausses:["φ (phi)","Σ (sigma)","Ω (oméga)"],explication:"Le nombre π, environ 3,14, est le rapport constant de la circonférence d'un cercle à son diamètre."},{id:"sav-jupiter-2",famille:"savoirs",domaine:"Astronomie",niveau:2,question:"Quelle est la plus grande planète du Système solaire ?",bonne:"Jupiter",fausses:["Saturne","Neptune","Uranus"],explication:"Jupiter, géante gazeuse, est la plus grande et la plus massive des planètes du Système solaire."},{id:"nat-chrysalide-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Entre la chenille et l'adulte, comment appelle-t-on le stade immobile du papillon ?",bonne:"La chrysalide",fausses:["Le têtard","L'imago","L'asticot"],explication:"La chrysalide est la nymphe du papillon : la chenille s'y transforme en adulte, qu'on appelle l'imago."},{id:"nat-coeur-2",famille:"nature",domaine:"Corps humain",niveau:2,question:"Combien de cavités compte le cœur humain ?",bonne:"Quatre",fausses:["Deux","Trois","Six"],explication:"Le cœur compte deux oreillettes, en haut, et deux ventricules, en bas."},{id:"nat-chlorophylle-2",famille:"nature",domaine:"Botanique",niveau:2,question:"Quel pigment donne leur couleur verte aux feuilles des plantes ?",bonne:"La chlorophylle",fausses:["Le carotène","La mélanine","L'hémoglobine"],explication:"La chlorophylle, pigment vert des plantes, capte la lumière nécessaire à la photosynthèse."},{id:"nat-stalactite-2",famille:"nature",domaine:"Géologie",niveau:2,question:"Dans une grotte, comment appelle-t-on la concrétion qui pend du plafond ?",bonne:"La stalactite",fausses:["La stalagmite","La moraine","Le menhir"],explication:"La stalactite descend de la voûte ; la stalagmite, elle, s'élève du sol."},{id:"nat-ornithorynque-2",famille:"nature",domaine:"Zoologie",niveau:2,question:"Lequel de ces mammifères pond des œufs ?",bonne:"L'ornithorynque",fausses:["Le kangourou","Le koala","Le tatou"],explication:"L'ornithorynque est un monotrème : un mammifère qui pond des œufs, puis allaite ses petits."},{id:"art-corbeau-2",famille:"arts",domaine:"Littérature",niveau:2,question:"Qui a écrit le vers « Maître Corbeau, sur un arbre perché » ?",bonne:"Jean de La Fontaine",fausses:["Charles Perrault","Molière","Pierre Corneille"],explication:"Ce vers ouvre « Le Corbeau et le Renard », la deuxième fable du premier livre des Fables de La Fontaine (1668)."},{id:"art-monet-2",famille:"arts",domaine:"Peinture",niveau:2,question:"Quel peintre a signé Impression, soleil levant, le tableau qui a donné son nom à l'impressionnisme ?",bonne:"Claude Monet",fausses:["Édouard Manet","Paul Cézanne","Edgar Degas"],explication:"Exposé en 1874, le tableau de Claude Monet inspira au critique Louis Leroy, par moquerie, le nom du mouvement."},{id:"art-saxophone-2",famille:"arts",domaine:"Musique",niveau:2,question:"Lequel de ces instruments, pourtant en métal, est classé parmi les bois ?",bonne:"Le saxophone",fausses:["La trompette","Le trombone","Le tuba"],explication:"Le saxophone, inventé par Adolphe Sax, produit le son par une anche, comme la clarinette : c'est un bois."},{id:"art-gothique-2",famille:"arts",domaine:"Architecture",niveau:2,question:"De quel style architectural relève la cathédrale Notre-Dame de Paris ?",bonne:"Gothique",fausses:["Roman","Baroque","Classique"],explication:"Bâtie sur l'île de la Cité, Notre-Dame de Paris est un chef-d'œuvre de l'art gothique."},{id:"reg-tennis-2",famille:"regles",domaine:"Sport",niveau:2,question:"Au tennis, dans un jeu, on compte les points 15, 30, puis…",bonne:"40",fausses:["35","45","50"],explication:"Dans un jeu, le premier point vaut 15, le deuxième 30 et le troisième 40."},{id:"reg-romain-2",famille:"regles",domaine:"Numération",niveau:2,question:"En chiffres romains, que vaut la lettre M ?",bonne:"1 000",fausses:["100","500","5 000"],explication:"En numération romaine, M vaut mille, D cinq cents et C cent."},{id:"reg-octet-2",famille:"regles",domaine:"Informatique",niveau:2,question:"Combien de bits compte un octet ?",bonne:"Huit",fausses:["Quatre","Dix","Seize"],explication:"Un octet est un groupe de huit bits."},{id:"reg-sos-2",famille:"regles",domaine:"Signaux",niveau:2,question:"En morse, quel signal de détresse s'écrit trois points, trois traits, trois points ?",bonne:"SOS",fausses:["Mayday","CQD","Pan-pan"],explication:"En morse, S s'écrit trois points et O trois traits ; SOS s'émet d'un seul tenant : ··· – – – ···."},{id:"sav-nantes-3",famille:"savoirs",domaine:"Histoire",niveau:3,question:"Quel roi de France a signé l'édit de Nantes en 1598 ?",bonne:"Henri IV",fausses:["Henri III","Louis XIII","Louis XIV"],explication:"Par l'édit de Nantes, Henri IV accorde aux protestants la liberté de culte, sous conditions. Louis XIV le révoque en 1685."},{id:"sav-potassium-3",famille:"savoirs",domaine:"Chimie",niveau:3,question:"Quel élément chimique a pour symbole K ?",bonne:"Le potassium",fausses:["Le krypton","Le calcium","Le phosphore"],explication:"Le symbole K vient de kalium, nom latin du potassium. Le krypton s'écrit Kr, le calcium Ca, le phosphore P."},{id:"sav-hyperbole-3",famille:"savoirs",domaine:"Langue",niveau:3,question:"Quelle figure de style exagère pour frapper l'esprit, comme « mourir de rire » ?",bonne:"L'hyperbole",fausses:["La litote","L'euphémisme","La métonymie"],explication:"L'hyperbole grossit l'expression. La litote et l'euphémisme, au contraire, disent moins pour suggérer davantage ou adoucir."},{id:"sav-hypotenuse-3",famille:"savoirs",domaine:"Géométrie",niveau:3,question:"Dans un triangle rectangle, comment appelle-t-on le côté opposé à l'angle droit ?",bonne:"L'hypoténuse",fausses:["La médiane","La bissectrice","La hauteur"],explication:"L'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long des trois côtés."},{id:"sav-titan-3",famille:"savoirs",domaine:"Astronomie",niveau:3,question:"Autour de quelle planète tourne Titan ?",bonne:"Saturne",fausses:["Jupiter","Uranus","Neptune"],explication:"Titan est le plus grand satellite de Saturne. Ganymède est celui de Jupiter, Triton celui de Neptune."},{id:"nat-bile-3",famille:"nature",domaine:"Corps humain",niveau:3,question:"Quel organe produit la bile ?",bonne:"Le foie",fausses:["La vésicule biliaire","Le pancréas","L'estomac"],explication:"La bile est fabriquée par le foie ; la vésicule biliaire la stocke entre les repas."},{id:"nat-pieuvre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Combien de cœurs possède une pieuvre ?",bonne:"Trois",fausses:["Un","Deux","Huit"],explication:"La pieuvre a trois cœurs : deux poussent le sang dans les branchies, le troisième l'envoie dans le reste du corps."},{id:"nat-etamine-3",famille:"nature",domaine:"Botanique",niveau:3,question:"Quelle partie de la fleur produit le pollen ?",bonne:"L'étamine",fausses:["Le pistil","Le sépale","Le pétale"],explication:"Le pollen se forme dans l'anthère, au sommet de l'étamine, l'organe mâle de la fleur. Le pistil en est l'organe femelle."},{id:"nat-ozone-3",famille:"nature",domaine:"Météorologie",niveau:3,question:"Dans quelle couche de l'atmosphère se trouve l'essentiel de l'ozone ?",bonne:"La stratosphère",fausses:["La troposphère","La mésosphère","La thermosphère"],explication:"Environ 90 % de l'ozone atmosphérique se trouve dans la stratosphère : c'est la couche d'ozone."},{id:"nat-salamandre-3",famille:"nature",domaine:"Zoologie",niveau:3,question:"Lequel de ces animaux est un amphibien ?",bonne:"La salamandre",fausses:["L'orvet","Le gecko","Le lézard vert"],explication:"La salamandre est un amphibien. L'orvet, malgré son allure de serpent, est un lézard sans pattes."},{id:"art-baudelaire-3",famille:"arts",domaine:"Littérature",niveau:3,question:"Quel poète a écrit Les Fleurs du mal ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Arthur Rimbaud","Stéphane Mallarmé"],explication:"Les Fleurs du mal paraissent en 1857 et valent à Baudelaire une condamnation pour outrage à la morale publique."},{id:"art-meduse-3",famille:"arts",domaine:"Peinture",niveau:3,question:"Quel peintre a réalisé Le Radeau de La Méduse ?",bonne:"Théodore Géricault",fausses:["Eugène Delacroix","Jacques-Louis David","Gustave Courbet"],explication:"Exposé au Salon de 1819, le tableau de Géricault montre les naufragés de la frégate La Méduse. Il est au Louvre."},{id:"art-sacre-3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit Le Sacre du printemps, créé à Paris en 1913 ?",bonne:"Igor Stravinsky",fausses:["Claude Debussy","Maurice Ravel","Sergueï Prokofiev"],explication:"Créé au théâtre des Champs-Élysées le 29 mai 1913, le ballet de Stravinsky fait scandale le soir de sa première."},{id:"art-transept-3",famille:"arts",domaine:"Architecture",niveau:3,question:"Dans une église, comment appelle-t-on le vaisseau transversal qui forme les bras de la croix ?",bonne:"Le transept",fausses:["L'abside","Le chœur","Le narthex"],explication:"Le transept sépare la nef du chœur et donne à l'église son plan en croix."},{id:"art-unites-3",famille:"arts",domaine:"Théâtre",niveau:3,question:"Quelle règle du théâtre classique veut une seule action, en un seul lieu, en une seule journée ?",bonne:"La règle des trois unités",fausses:["La bienséance","La vraisemblance","La catharsis"],explication:"Unité d'action, de lieu et de temps : Boileau la résume par « Qu'en un lieu, qu'en un jour, un seul fait accompli »."},{id:"reg-birdie-3",famille:"regles",domaine:"Golf",niveau:3,question:"Au golf, comment appelle-t-on un trou joué en un coup de moins que le par ?",bonne:"Un birdie",fausses:["Un bogey","Un eagle","Un albatros"],explication:"Un birdie, c'est un coup sous le par ; un eagle, deux ; un albatros, trois. Un bogey est un coup au-dessus."},{id:"reg-mega-3",famille:"regles",domaine:"Unités",niveau:3,question:"Quel préfixe du Système international multiplie une unité par un million ?",bonne:"Méga",fausses:["Giga","Kilo","Téra"],explication:"Méga (M) vaut 10⁶. Kilo vaut mille, giga un milliard, téra mille milliards."},{id:"reg-dames-3",famille:"regles",domaine:"Jeux",niveau:3,question:"Aux dames internationales, combien de cases compte le damier ?",bonne:"100",fausses:["81","96","121"],explication:"Le damier international compte cent cases, cinquante claires et cinquante foncées ; chaque joueur y a vingt pions."},{id:"reg-roque-3",famille:"regles",domaine:"Échecs",niveau:3,question:"Aux échecs, quel coup déplace à la fois le roi et une tour ?",bonne:"Le roque",fausses:["Le pat","La prise en passant","La promotion"],explication:"Au roque, le roi se déplace de deux cases vers une tour, puis cette tour passe de l'autre côté du roi."},{id:"sav-villers-cotterets-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quelle ordonnance de François Ier, en 1539, impose le français dans les actes de justice et les actes notariés ?",bonne:"L'ordonnance de Villers-Cotterêts",fausses:["L'édit de Nantes","L'édit de Fontainebleau","Le concordat de Bologne"],explication:"Promulguée par François Ier en 1539, l'ordonnance de Villers-Cotterêts impose l'usage du français dans les actes judiciaires et notariés."},{id:"sav-westphalie-4",famille:"savoirs",domaine:"Histoire",niveau:4,question:"Quels traités, signés en 1648, mettent fin à la guerre de Trente Ans ?",bonne:"Les traités de Westphalie",fausses:["Le traité d'Utrecht","Le traité de Ryswick","Le traité de Vervins"],explication:"Les traités de Westphalie, conclus à Münster et à Osnabrück en 1648, mettent fin, dans l'espace germanique, à la guerre de Trente Ans, commencée en 1618."},{id:"sav-kepler-4",famille:"savoirs",domaine:"Astronomie",niveau:4,question:"Quel astronome a énoncé les trois lois du mouvement des planètes autour du Soleil ?",bonne:"Johannes Kepler",fausses:["Galilée","Nicolas Copernic","Tycho Brahe"],explication:"Kepler a tiré ses trois lois des observations de Tycho Brahe : les planètes décrivent des ellipses dont le Soleil occupe un foyer."},{id:"sav-tungstene-4",famille:"savoirs",domaine:"Chimie",niveau:4,question:"Quel est le symbole chimique du tungstène ?",bonne:"W",fausses:["Ti","Ta","Tg"],explication:"Le tungstène a pour symbole W, de son autre nom, wolfram. Ti est le symbole du titane, Ta celui du tantale."},{id:"sav-fortiori-4",famille:"savoirs",domaine:"Langue",niveau:4,question:"Que signifie la locution latine « a fortiori » ?",bonne:"À plus forte raison",fausses:["Après coup","Avant toute expérience","Par la force"],explication:"« A fortiori » veut dire « à plus forte raison ». « Après coup » se dit « a posteriori »."},{id:"sav-icosaedre-4",famille:"savoirs",domaine:"Mathématiques",niveau:4,question:"Combien de faces compte un icosaèdre ?",bonne:"20",fausses:["8","12","24"],explication:"Un icosaèdre est un polyèdre à vingt faces ; l'icosaèdre régulier a vingt faces triangulaires."},{id:"nat-hypophyse-4",famille:"nature",domaine:"Anatomie",niveau:4,question:"Quelle petite glande, logée à la base du cerveau, commande de nombreuses autres glandes endocrines ?",bonne:"L'hypophyse",fausses:["La thyroïde","L'épiphyse","La glande surrénale"],explication:"L'hypophyse règle par ses hormones l'activité de la thyroïde, de la corticosurrénale et des glandes sexuelles."},{id:"nat-talc-4",famille:"nature",domaine:"Minéralogie",niveau:4,question:"Quel minéral, le plus tendre, occupe le premier rang de l'échelle de dureté de Mohs ?",bonne:"Le talc",fausses:["Le gypse","La calcite","Le quartz"],explication:"L'échelle de Mohs va du talc (1) au diamant (10) ; le gypse est 2, la calcite 3, le quartz 7."},{id:"nat-ovaire-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Au sens botanique, quelle partie de la fleur devient le fruit après la fécondation ?",bonne:"L'ovaire",fausses:["Le stigmate","Le sépale","Le pétale"],explication:"Après la fécondation, l'ovaire se transforme en fruit et les ovules qu'il contient en graines."},{id:"nat-caillette-4",famille:"nature",domaine:"Zoologie",niveau:4,question:"Chez les ruminants, quelle poche de l'estomac sécrète le suc gastrique ?",bonne:"La caillette",fausses:["La panse","Le bonnet","Le feuillet"],explication:"L'estomac des ruminants a quatre poches ; la caillette, la dernière, est l'estomac proprement dit : elle sécrète le suc gastrique."},{id:"nat-faine-4",famille:"nature",domaine:"Botanique",niveau:4,question:"Quel arbre donne les faines ?",bonne:"Le hêtre",fausses:["Le châtaignier","Le charme","Le noisetier"],explication:"La faine est le fruit du hêtre."},{id:"art-stendhal-4",famille:"arts",domaine:"Littérature",niveau:4,question:"Quel était le vrai nom de l'écrivain Stendhal ?",bonne:"Henri Beyle",fausses:["François-Marie Arouet","Aurore Dupin","Jean-Baptiste Poquelin"],explication:"Stendhal est le pseudonyme d'Henri Beyle. Arouet est Voltaire, Aurore Dupin George Sand, Poquelin Molière."},{id:"art-harpagon-4",famille:"arts",domaine:"Théâtre",niveau:4,question:"Dans quelle comédie de Molière Harpagon est-il le personnage principal ?",bonne:"L'Avare",fausses:["Le Misanthrope","Tartuffe","Le Bourgeois gentilhomme"],explication:"Harpagon est l'avare de la comédie de Molière, créée en 1668."},{id:"art-carmen-4",famille:"arts",domaine:"Musique",niveau:4,question:"Quel compositeur a écrit l'opéra Carmen ?",bonne:"Georges Bizet",fausses:["Charles Gounod","Jules Massenet","Giuseppe Verdi"],explication:"Carmen, opéra de Georges Bizet, a été créé à l'Opéra-Comique en 1875."},{id:"art-pei-4",famille:"arts",domaine:"Architecture",niveau:4,question:"Quel architecte a conçu la pyramide du Louvre ?",bonne:"Ieoh Ming Pei",fausses:["Jean Nouvel","Renzo Piano","Frank Gehry"],explication:"La pyramide du Louvre, inaugurée en 1989, est l'œuvre de l'architecte Ieoh Ming Pei."},{id:"art-fresque-4",famille:"arts",domaine:"Peinture",niveau:4,question:"Quelle technique de peinture murale se pratique sur un enduit encore frais ?",bonne:"La fresque",fausses:["La détrempe","La gouache","L'encaustique"],explication:"La fresque se peint sur un enduit frais : les pigments, délayés à l'eau, font corps avec lui en séchant."},{id:"reg-penalty-4",famille:"regles",domaine:"Football",niveau:4,question:"Au football à onze, à quelle distance du but se trouve le point de réparation ?",bonne:"11 mètres",fausses:["12 mètres","13 mètres","16 mètres"],explication:"Le point de réparation est à 11 mètres du milieu de la ligne de but, à égale distance des poteaux."},{id:"reg-en-passant-4",famille:"regles",domaine:"Échecs",niveau:4,question:"Aux échecs, qui seul peut être pris « en passant » ?",bonne:"Le pion",fausses:["Le cavalier","Le fou","La tour"],explication:"Seul un pion qui vient d'avancer de deux cases peut être pris en passant, par un pion adverse voisin, au coup suivant seulement, comme s'il n'avait avancé que d'une case."},{id:"reg-participe-4",famille:"regles",domaine:"Grammaire",niveau:4,question:"Avec l'auxiliaire « avoir », avec quoi le participe passé s'accorde-t-il ?",bonne:"Le complément d'objet direct placé avant",fausses:["Le sujet","Le complément d'objet direct placé après","Le complément d'objet indirect"],explication:"Avec « avoir », le participe passé s'accorde avec le complément d'objet direct quand celui-ci le précède : « les fleurs que j'ai cueillies »."},{id:"reg-mille-marin-4",famille:"regles",domaine:"Mesures",niveau:4,question:"Combien de mètres mesure un mille marin ?",bonne:"1 852",fausses:["1 500","1 609","2 000"],explication:"Le mille marin vaut 1 852 mètres ; un nœud, c'est un mille marin par heure."},{id:"reg-volley-4",famille:"regles",domaine:"Volley-ball",niveau:4,question:"Au volley-ball en salle, combien de touches une équipe a-t-elle au plus pour renvoyer le ballon, contre non compté ?",bonne:"Trois",fausses:["Deux","Quatre","Cinq"],explication:"Chaque équipe dispose de trois touches pour renvoyer le ballon, en plus du contact du contre."},{id:"sav-hapax-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Comment appelle-t-on un mot ou un emploi qui n'apparaît qu'une seule fois dans un corpus ?",bonne:"Un hapax",fausses:["Un néologisme","Un archaïsme","Un barbarisme"],explication:"Un hapax est un mot ou une forme dont on ne connaît qu'une seule occurrence dans un corpus donné."},{id:"sav-bouvines-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"En quelle année Philippe Auguste remporte-t-il la bataille de Bouvines ?",bonne:"1214",fausses:["1187","1302","1356"],explication:"Le 27 juillet 1214, à Bouvines, Philippe Auguste bat l'empereur Otton IV et ses alliés."},{id:"sav-verdun-5",famille:"savoirs",domaine:"Histoire",niveau:5,question:"Quel traité, en 843, partage l'empire carolingien entre les trois petits-fils de Charlemagne ?",bonne:"Le traité de Verdun",fausses:["Le traité de Troyes","Le traité d'Aix-la-Chapelle","Le traité de Saint-Clair-sur-Epte"],explication:"En 843, le traité de Verdun partage l'empire entre Lothaire, Louis le Germanique et Charles le Chauve."},{id:"sav-litote-5",famille:"savoirs",domaine:"Langue",niveau:5,question:"Quelle figure dit moins pour faire entendre plus, comme « Va, je ne te hais point » ?",bonne:"La litote",fausses:["L'hyperbole","L'anaphore","La métonymie"],explication:"La litote atténue l'expression pour en dire davantage : dans Le Cid, Chimène fait ainsi entendre à Rodrigue qu'elle l'aime."},{id:"sav-euclide-5",famille:"savoirs",domaine:"Mathématiques",niveau:5,question:"Quel mathématicien grec a donné son nom à l'algorithme qui calcule le plus grand commun diviseur de deux nombres ?",bonne:"Euclide",fausses:["Pythagore","Archimède","Thalès"],explication:"L'algorithme d'Euclide permet de trouver le plus grand commun diviseur (PGCD) de deux nombres entiers."},{id:"sav-avogadro-5",famille:"savoirs",domaine:"Physique",niveau:5,question:"Le nombre d'entités élémentaires contenues dans une mole porte le nom de quel savant ?",bonne:"Avogadro",fausses:["Boltzmann","Faraday","Planck"],explication:"Une mole contient exactement 6,022 140 76 × 10²³ entités élémentaires : c'est le nombre d'Avogadro."},{id:"nat-dioique-5",famille:"nature",domaine:"Botanique",niveau:5,question:"Comment dit-on d'une espèce végétale dont les fleurs mâles et les fleurs femelles poussent sur des pieds différents ?",bonne:"Dioïque",fausses:["Monoïque","Hermaphrodite","Épiphyte"],explication:"Une espèce dioïque porte ses fleurs mâles et ses fleurs femelles sur des pieds distincts ; chez une espèce monoïque, elles sont sur le même pied."},{id:"nat-marbre-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Quelle roche métamorphique naît de la transformation d'un calcaire ?",bonne:"Le marbre",fausses:["L'ardoise","Le gneiss","Le quartzite"],explication:"Le marbre est un calcaire (ou une dolomie) transformé par le métamorphisme ; le quartzite, lui, résulte du métamorphisme des grès."},{id:"nat-holometabole-5",famille:"nature",domaine:"Entomologie",niveau:5,question:"Comment dit-on d'un insecte à métamorphose complète, comme le papillon ?",bonne:"Holométabole",fausses:["Hémimétabole","Amétabole","Ovovivipare"],explication:"Chez l'insecte holométabole, la métamorphose est complète : œuf, larve, nymphe, adulte, et l'adulte est tout différent de la larve."},{id:"nat-moho-5",famille:"nature",domaine:"Géologie",niveau:5,question:"Comment appelle-t-on la limite entre la croûte terrestre et le manteau ?",bonne:"La discontinuité de Mohorovičić",fausses:["La discontinuité de Gutenberg","La discontinuité de Lehmann","La zone de Benioff"],explication:"La discontinuité de Mohorovičić, ou Moho, sépare la croûte du manteau ; celle de Gutenberg sépare le manteau du noyau."},{id:"nat-hematie-5",famille:"nature",domaine:"Biologie",niveau:5,question:"Chez l'être humain, lesquelles de ces cellules du sang n'ont plus de noyau une fois mûres ?",bonne:"Les globules rouges",fausses:["Les lymphocytes","Les monocytes","Les granulocytes"],explication:"Les globules rouges, ou hématies, perdent leur noyau en mûrissant ; les globules blancs (lymphocytes, monocytes, granulocytes) en ont un."},{id:"art-outremer-5",famille:"arts",domaine:"Peinture",niveau:5,question:"Quel pigment bleu les peintres anciens tiraient-ils du lapis-lazuli ?",bonne:"L'outremer",fausses:["Le bleu de Prusse","Le smalt","Le bleu de cobalt"],explication:"L'outremer naturel est extrait du lapis-lazuli ; le smalt est un verre coloré au cobalt, le bleu de Prusse un pigment de synthèse."},{id:"art-tragiques-5",famille:"arts",domaine:"Littérature",niveau:5,question:"Quel poète a écrit Les Tragiques, épopée des guerres de Religion ?",bonne:"Agrippa d'Aubigné",fausses:["Pierre de Ronsard","Joachim du Bellay","François de Malherbe"],explication:"Agrippa d'Aubigné, protestant, compose Les Tragiques sur les guerres de Religion ; l'œuvre paraît en 1616."},{id:"art-carpeaux-5",famille:"arts",domaine:"Sculpture",niveau:5,question:"Quel sculpteur a réalisé La Danse pour la façade de l'Opéra Garnier ?",bonne:"Jean-Baptiste Carpeaux",fausses:["Auguste Rodin","François Rude","Auguste Bartholdi"],explication:"Carpeaux sculpte La Danse pour la façade de l'Opéra de Charles Garnier ; l'original est aujourd'hui au musée d'Orsay."},{id:"art-corinthien-5",famille:"arts",domaine:"Architecture",niveau:5,question:"Quel ordre d'architecture antique se reconnaît à son chapiteau orné de feuilles d'acanthe ?",bonne:"Le corinthien",fausses:["Le dorique","L'ionique","Le toscan"],explication:"Le chapiteau corinthien est orné de feuilles d'acanthe ; celui du dorique est nu."},{id:"art-developpement-5",famille:"arts",domaine:"Musique",niveau:5,question:"Dans la forme sonate classique, comment appelle-t-on la partie centrale où les thèmes exposés sont travaillés et transformés ?",bonne:"Le développement",fausses:["L'exposition","La réexposition","La coda"],explication:"La forme sonate enchaîne l'exposition des thèmes, leur développement, puis la réexposition."},{id:"reg-cinquante-5",famille:"regles",domaine:"Échecs",niveau:5,question:"Aux échecs, après combien de coups de chaque camp sans prise ni mouvement de pion un joueur peut-il réclamer la nulle ?",bonne:"50",fausses:["25","30","40"],explication:"Selon les règles de la FIDE, la nulle peut être réclamée quand les cinquante derniers coups de chaque joueur se sont joués sans prise ni mouvement de pion."},{id:"reg-kilo-5",famille:"regles",domaine:"Radiocommunications",niveau:5,question:"Dans l'alphabet d'épellation radio international (OTAN, OACI), quel mot désigne la lettre K ?",bonne:"Kilo",fausses:["King","Kappa","Kansas"],explication:"L'alphabet d'épellation de l'OACI et de l'OTAN épelle K « Kilo », comme A « Alfa » et B « Bravo »."},{id:"reg-chelem-5",famille:"regles",domaine:"Bridge",niveau:5,question:"Au bridge, combien de levées un camp doit-il réaliser pour un petit chelem ?",bonne:"12",fausses:["10","11","13"],explication:"Le petit chelem, c'est douze levées sur treize ; le grand chelem, les treize."},{id:"reg-tarot-5",famille:"regles",domaine:"Jeux de cartes",niveau:5,question:"Combien de cartes compte le jeu de tarot français ?",bonne:"78",fausses:["52","54","64"],explication:"Le tarot français se joue avec 78 cartes, dont 21 atouts et l'Excuse."},{id:"reg-oeil-5",famille:"regles",domaine:"Orthographe",niveau:5,question:"Quel est le pluriel de « œil-de-bœuf », la petite fenêtre ronde ?",bonne:"Des œils-de-bœuf",fausses:["Des yeux-de-bœuf","Des œils-de-bœufs","Des yeux-de-bœufs"],explication:"Dans les noms composés comme œil-de-bœuf, le pluriel d'œil est « œils » : des œils-de-bœuf."},{id:"sav-diese-m1",famille:"savoirs",domaine:"Musique",niveau:1,question:"Quel signe, placé devant une note, a pour rôle de la hausser d'un demi-ton ?",bonne:"Le dièse",fausses:["Le bémol","Le bécarre","Le point d'orgue"],explication:"Le dièse hausse la note d'un demi-ton, le bémol l'abaisse d'un demi-ton, le bécarre annule l'un ou l'autre."},{id:"art-vivaldi-m1",famille:"arts",domaine:"Musique",niveau:1,question:"Quel compositeur a écrit Les Quatre Saisons ?",bonne:"Antonio Vivaldi",fausses:["Jean-Sébastien Bach","Georg Friedrich Haendel","Wolfgang Amadeus Mozart"],explication:"Les Quatre Saisons sont des concertos d'Antonio Vivaldi."},{id:"sav-ronde-m2",famille:"savoirs",domaine:"Musique",niveau:2,question:"Dans la notation musicale, combien de noires vaut une ronde ?",bonne:"Quatre",fausses:["Deux","Trois","Huit"],explication:"Une ronde vaut deux blanches, soit quatre noires."},{id:"art-flute-m2",famille:"arts",domaine:"Musique",niveau:2,question:"Quel compositeur a écrit l'opéra La Flûte enchantée ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Ludwig van Beethoven","Franz Schubert"],explication:"La Flûte enchantée, opéra en allemand de Mozart, a été créée à Vienne en 1791."},{id:"sav-crescendo-m3",famille:"savoirs",domaine:"Musique",niveau:3,question:"Quel terme italien demande de jouer de plus en plus fort ?",bonne:"Crescendo",fausses:["Decrescendo","Staccato","Legato"],explication:"Crescendo demande d'augmenter progressivement l'intensité ; decrescendo, de la diminuer."},{id:"art-bolero-m3",famille:"arts",domaine:"Musique",niveau:3,question:"Quel compositeur a écrit le Boléro, créé à l'Opéra de Paris en 1928 ?",bonne:"Maurice Ravel",fausses:["Claude Debussy","Erik Satie","Paul Dukas"],explication:"Le Boléro de Ravel, commandé par Ida Rubinstein, a été créé en ballet à l'Opéra de Paris en 1928."},{id:"sav-chromatique-m4",famille:"savoirs",domaine:"Musique",niveau:4,question:"Comment appelle-t-on la gamme qui procède uniquement par demi-tons ?",bonne:"La gamme chromatique",fausses:["La gamme diatonique","La gamme par tons","La gamme pentatonique"],explication:"La gamme chromatique compte douze demi-tons ; la gamme diatonique mêle tons et demi-tons."},{id:"art-cygne-m4",famille:"arts",domaine:"Musique",niveau:4,question:"Dans Le Carnaval des animaux de Saint-Saëns, quel instrument chante Le Cygne ?",bonne:"Le violoncelle",fausses:["Le violon","La flûte","La clarinette"],explication:"Le Cygne est une page pour violoncelle, accompagné à l'origine par deux pianos."},{id:"sav-dominante-m5",famille:"savoirs",domaine:"Musique",niveau:5,question:"Comment appelle-t-on le cinquième degré de la gamme diatonique ?",bonne:"La dominante",fausses:["La sous-dominante","La médiante","La sensible"],explication:"En do majeur, la dominante est le sol ; la médiante est le troisième degré, la sous-dominante le quatrième."},{id:"art-rameau-m5",famille:"arts",domaine:"Musique",niveau:5,question:"Quel compositeur a écrit Les Indes galantes, créées à Paris en 1735 ?",bonne:"Jean-Philippe Rameau",fausses:["Jean-Baptiste Lully","François Couperin","Marc-Antoine Charpentier"],explication:"Les Indes galantes, opéra-ballet de Rameau sur un livret de Fuzelier, ont été créées à l'Académie royale de musique en 1735."},{id:"por-napoleon",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Napoléon Bonaparte",fausses:["Talleyrand","Louis XVIII","Le maréchal Ney"],explication:"Peint par Jacques-Louis David, 1812."},{id:"por-einstein",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Albert Einstein",fausses:["Max Planck","Niels Bohr","Sigmund Freud"],explication:"Photographié par Underwood & Underwood, 1921."},{id:"por-hugo",famille:"portraits",domaine:"Littérature",niveau:1,question:"Qui est-ce ?",bonne:"Victor Hugo",fausses:["Jules Verne","Émile Zola","Alexandre Dumas"],explication:"Photographié par Étienne Carjat, 1876."},{id:"por-mozart",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Wolfgang Amadeus Mozart",fausses:["Joseph Haydn","Antonio Salieri","Franz Schubert"],explication:"Peint après sa mort par Barbara Krafft, 1819."},{id:"por-louis14",famille:"portraits",domaine:"Histoire",niveau:1,question:"Qui est-ce ?",bonne:"Louis XIV",fausses:["Louis XIII","Louis XV","Henri IV"],explication:"Peint par Hyacinthe Rigaud et son atelier, 1702."},{id:"por-curie",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Marie Curie",fausses:["Ada Lovelace","Florence Nightingale","Lise Meitner"],explication:"Portrait de la Fondation Nobel, prix de chimie 1911."},{id:"por-beethoven",famille:"portraits",domaine:"Musique",niveau:1,question:"Qui est-ce ?",bonne:"Ludwig van Beethoven",fausses:["Franz Schubert","Johannes Brahms","Frédéric Chopin"],explication:"Peint par Joseph Karl Stieler, 1820."},{id:"por-pasteur",famille:"portraits",domaine:"Sciences",niveau:1,question:"Qui est-ce ?",bonne:"Louis Pasteur",fausses:["Claude Bernard","Robert Koch","Joseph Lister"],explication:"Photographié par l'atelier Nadar."},{id:"por-lincoln",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Abraham Lincoln",fausses:["George Washington","Ulysses S. Grant","Thomas Jefferson"],explication:"Photographié par Alexander Gardner, 1863."},{id:"por-bach",famille:"portraits",domaine:"Musique",niveau:2,question:"Qui est-ce ?",bonne:"Jean-Sébastien Bach",fausses:["Georg F. Haendel","Antonio Vivaldi","Joseph Haydn"],explication:"Peint par Elias Gottlob Haussmann, vers 1746-1748."},{id:"por-darwin",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Charles Darwin",fausses:["Louis Pasteur","Gregor Mendel","Alfred R. Wallace"],explication:"Photographié par Herbert Rose Barraud, 1881."},{id:"por-shakespeare",famille:"portraits",domaine:"Littérature",niveau:2,question:"Qui est-ce ?",bonne:"William Shakespeare",fausses:["Molière","Miguel de Cervantes","Christopher Marlowe"],explication:"Gravé par Martin Droeshout, 1623."},{id:"por-freud",famille:"portraits",domaine:"Sciences",niveau:2,question:"Qui est-ce ?",bonne:"Sigmund Freud",fausses:["Carl Gustav Jung","Alfred Adler","Jean-Martin Charcot"],explication:"Photographié par Max Halberstadt, vers 1921."},{id:"por-van-gogh",famille:"portraits",domaine:"Peinture",niveau:2,question:"Qui est-ce ?",bonne:"Vincent van Gogh",fausses:["Paul Gauguin","Paul Cézanne","Claude Monet"],explication:"Autoportrait, 1889."},{id:"por-marx",famille:"portraits",domaine:"Philosophie",niveau:2,question:"Qui est-ce ?",bonne:"Karl Marx",fausses:["Friedrich Engels","Mikhaïl Bakounine","Pierre-Joseph Proudhon"],explication:"Photographié par John Mayall, 1875."},{id:"por-sissi",famille:"portraits",domaine:"Histoire",niveau:2,question:"Qui est-ce ?",bonne:"Sissi",fausses:["L'impératrice Eugénie","La reine Victoria","Charlotte de Belgique"],explication:"Peinte par Franz Xaver Winterhalter, 1865."},{id:"por-elisabeth1",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Élisabeth Ire",fausses:["Marie Stuart","Catherine de Médicis","Marie Tudor"],explication:"Peinte par un artiste inconnu (portrait Darnley), vers 1575."},{id:"por-marie-antoinette",famille:"portraits",domaine:"Histoire",niveau:3,question:"Qui est-ce ?",bonne:"Marie-Antoinette",fausses:["Joséphine de Beauharnais","Madame de Pompadour","Madame du Barry"],explication:"Peinte par Élisabeth Vigée Le Brun, 1783."},{id:"por-newton",famille:"portraits",domaine:"Sciences",niveau:3,question:"Qui est-ce ?",bonne:"Isaac Newton",fausses:["Galilée","Johannes Kepler","Gottfried Leibniz"],explication:"Peint par Godfrey Kneller, 1689."},{id:"por-chopin",famille:"portraits",domaine:"Musique",niveau:3,question:"Qui est-ce ?",bonne:"Frédéric Chopin",fausses:["Franz Liszt","Robert Schumann","Felix Mendelssohn"],explication:"Photographié par Louis-Auguste Bisson, vers 1849."},{id:"por-sand",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"George Sand",fausses:["Madame de Staël","Marie d'Agoult","Juliette Drouet"],explication:"Peinte par Auguste Charpentier, vers 1838."},{id:"por-baudelaire",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Charles Baudelaire",fausses:["Paul Verlaine","Gérard de Nerval","Arthur Rimbaud"],explication:"Photographié par Étienne Carjat, vers 1862."},{id:"por-verne",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Jules Verne",fausses:["H. G. Wells","Alexandre Dumas","Émile Zola"],explication:"Photographié par Félix Nadar."},{id:"por-balzac",famille:"portraits",domaine:"Littérature",niveau:3,question:"Qui est-ce ?",bonne:"Honoré de Balzac",fausses:["Gustave Flaubert","Stendhal","Victor Hugo"],explication:"Daguerréotype de Louis-Auguste Bisson, 1842."},{id:"por-voltaire",famille:"portraits",domaine:"Philosophie",niveau:4,question:"Qui est-ce ?",bonne:"Voltaire",fausses:["Jean-Jacques Rousseau","Denis Diderot","Montesquieu"],explication:"Peint par Nicolas de Largillierre, entre 1718 et 1724."},{id:"por-tolstoi",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Léon Tolstoï",fausses:["Fiodor Dostoïevski","Ivan Tourgueniev","Anton Tchekhov"],explication:"Peint par Ivan Kramskoï, 1873."},{id:"por-galilee",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Galilée",fausses:["Nicolas Copernic","Johannes Kepler","Tycho Brahe"],explication:"Attribué à Justus Sustermans, vers 1640."},{id:"por-tesla",famille:"portraits",domaine:"Sciences",niveau:4,question:"Qui est-ce ?",bonne:"Nikola Tesla",fausses:["Thomas Edison","Guglielmo Marconi","Alexander Graham Bell"],explication:"Photographié par Napoleon Sarony, vers 1890."},{id:"por-liszt",famille:"portraits",domaine:"Musique",niveau:4,question:"Qui est-ce ?",bonne:"Franz Liszt",fausses:["Niccolò Paganini","Hector Berlioz","Richard Wagner"],explication:"Photographié par l'atelier Nadar, 1886."},{id:"por-eiffel",famille:"portraits",domaine:"Ingénierie",niveau:4,question:"Qui est-ce ?",bonne:"Gustave Eiffel",fausses:["Ferdinand de Lesseps","Le baron Haussmann","Fulgence Bienvenüe"],explication:"Photographié par l'atelier Nadar, 1888."},{id:"por-dumas",famille:"portraits",domaine:"Littérature",niveau:4,question:"Qui est-ce ?",bonne:"Alexandre Dumas",fausses:["Eugène Sue","Théophile Gautier","Honoré de Balzac"],explication:"Photographié par Nadar, 1855."},{id:"por-rembrandt",famille:"portraits",domaine:"Peinture",niveau:4,question:"Qui est-ce ?",bonne:"Rembrandt",fausses:["Johannes Vermeer","Pierre Paul Rubens","Frans Hals"],explication:"Autoportrait, 1659."},{id:"por-nightingale",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Florence Nightingale",fausses:["Clara Barton","Mary Seacole","Ada Lovelace"],explication:"Photographiée par Henry Hering."},{id:"por-catherine2",famille:"portraits",domaine:"Histoire",niveau:5,question:"Qui est-ce ?",bonne:"Catherine II",fausses:["Marie-Thérèse d'Autriche","Élisabeth de Russie","Marie-Antoinette"],explication:"Peinte d'après Alexandre Roslin, années 1780."},{id:"por-lovelace",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Ada Lovelace",fausses:["Mary Shelley","Mary Somerville","Florence Nightingale"],explication:"Aquarelle attribuée à Alfred Edward Chalon, vers 1840."},{id:"por-bernhardt",famille:"portraits",domaine:"Théâtre",niveau:5,question:"Qui est-ce ?",bonne:"Sarah Bernhardt",fausses:["Réjane","Eleonora Duse","Rachel Félix"],explication:"Photographiée par Nadar, vers 1864."},{id:"por-mendeleiev",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Dmitri Mendeleïev",fausses:["Alexandre Boutlerov","Ivan Pavlov","Lothar Meyer"],explication:"Peint à l'aquarelle par Ilia Répine, 1885."},{id:"por-lavoisier",famille:"portraits",domaine:"Sciences",niveau:5,question:"Qui est-ce ?",bonne:"Antoine Lavoisier",fausses:["Joseph Priestley","Claude Berthollet","Henry Cavendish"],explication:"Peint par Jacques-Louis David, avec son épouse, 1788."},{id:"por-rousseau",famille:"portraits",domaine:"Philosophie",niveau:5,question:"Qui est-ce ?",bonne:"Jean-Jacques Rousseau",fausses:["Denis Diderot","Voltaire","Jean d'Alembert"],explication:"Pastel de Maurice Quentin de La Tour, réplique de son portrait du Salon de 1753."},{id:"por-berlioz",famille:"portraits",domaine:"Musique",niveau:5,question:"Qui est-ce ?",bonne:"Hector Berlioz",fausses:["Charles Gounod","Georges Bizet","Camille Saint-Saëns"],explication:"Photographié par Pierre Petit, 1863."},{id:"cst-ori",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Orion",fausses:["La Grande Ourse","Cassiopée","Le Scorpion"],explication:"Le Chasseur : ses trois étoiles alignées forment le Baudrier."},{id:"cst-uma",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Grande Ourse",fausses:["La Petite Ourse","Orion","Cassiopée"],explication:"Sept de ses étoiles forment la Grande Casserole, aussi appelée le Grand Chariot."},{id:"cst-cas",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Cassiopée",fausses:["Orion","La Grande Ourse","Le Lion"],explication:"Ses cinq étoiles principales dessinent un W."},{id:"cst-cru",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"La Croix du Sud",fausses:["Orion","Cassiopée","Le Scorpion"],explication:"La plus petite des 88 constellations ; c'est une constellation du ciel austral."},{id:"cst-sco",famille:"constellations",domaine:"Astronomie",niveau:1,question:"Quelle est cette constellation ?",bonne:"Le Scorpion",fausses:["Le Sagittaire","Le Lion","Orion"],explication:"Son étoile la plus brillante est Antarès, une supergéante rouge."},{id:"cst-umi",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"La Petite Ourse",fausses:["La Grande Ourse","Le Dragon","Cassiopée"],explication:"Le bout de sa queue est l'étoile Polaire."},{id:"cst-cyg",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Cygne",fausses:["La Croix du Sud","L'Aigle","La Lyre"],explication:"Son étoile la plus brillante, Deneb, est l'un des trois sommets du Triangle d'été."},{id:"cst-leo",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Lion",fausses:["La Vierge","Le Cancer","Le Taureau"],explication:"Son étoile la plus brillante est Régulus."},{id:"cst-tau",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Le Taureau",fausses:["Le Bélier","Orion","Les Gémeaux"],explication:"Son étoile la plus brillante est Aldébaran ; l'amas des Pléiades est dans ses limites."},{id:"cst-gem",famille:"constellations",domaine:"Astronomie",niveau:2,question:"Quelle est cette constellation ?",bonne:"Les Gémeaux",fausses:["Le Cancer","Le Taureau","Le Cocher"],explication:"Ses deux étoiles les plus brillantes portent le nom des jumeaux de la mythologie, Castor et Pollux."},{id:"cst-peg",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Pégase",fausses:["Andromède","Le Verseau","Céphée"],explication:"Trois de ses étoiles et une d'Andromède forment le Grand Carré."},{id:"cst-sgr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Le Sagittaire",fausses:["Le Scorpion","Le Capricorne","Le Verseau"],explication:"Le centre de notre galaxie se trouve dans sa direction."},{id:"cst-lyr",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"La Lyre",fausses:["L'Aigle","Le Cygne","Hercule"],explication:"Son étoile la plus brillante est Véga."},{id:"cst-aql",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"L'Aigle",fausses:["Le Cygne","La Lyre","Le Dauphin"],explication:"Son étoile la plus brillante est Altaïr."},{id:"cst-and",famille:"constellations",domaine:"Astronomie",niveau:3,question:"Quelle est cette constellation ?",bonne:"Andromède",fausses:["Pégase","Persée","Cassiopée"],explication:"Elle abrite la galaxie d'Andromède, la galaxie géante la plus proche de la nôtre."},{id:"cst-per",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Persée",fausses:["Andromède","Le Cocher","Cassiopée"],explication:"Les étoiles filantes des Perséides semblent venir de sa direction."},{id:"cst-boo",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Bouvier",fausses:["La Couronne boréale","Hercule","La Vierge"],explication:"Son étoile la plus brillante est Arcturus."},{id:"cst-aur",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Cocher",fausses:["Persée","Les Gémeaux","Le Taureau"],explication:"Son étoile la plus brillante est Capella."},{id:"cst-dra",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Le Dragon",fausses:["La Petite Ourse","Céphée","Le Serpent"],explication:"Il serpente entre la Grande Ourse et la Petite Ourse."},{id:"cst-her",famille:"constellations",domaine:"Astronomie",niveau:4,question:"Quelle est cette constellation ?",bonne:"Hercule",fausses:["Le Bouvier","Ophiuchus","La Lyre"],explication:"Elle abrite l'amas globulaire M13."},{id:"cst-cep",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Céphée",fausses:["Cassiopée","Le Dragon","La Girafe"],explication:"Elle a donné leur nom aux céphéides, des étoiles variables, d'après Delta Cephei."},{id:"cst-crb",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"La Couronne boréale",fausses:["La Couronne australe","Le Dauphin","La Flèche"],explication:"Ses étoiles principales dessinent un arc de cercle."},{id:"cst-del",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Dauphin",fausses:["La Flèche","Le Petit Cheval","L'Aigle"],explication:"Une petite constellation boréale, au sud du Cygne."},{id:"cst-cma",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Grand Chien",fausses:["Le Petit Chien","Orion","La Licorne"],explication:"Son étoile la plus brillante, Sirius, est la plus brillante du ciel nocturne."},{id:"cst-crv",famille:"constellations",domaine:"Astronomie",niveau:5,question:"Quelle est cette constellation ?",bonne:"Le Corbeau",fausses:["La Coupe","La Vierge","L'Hydre"],explication:"Ses quatre étoiles principales dessinent un quadrilatère, au sud de la Vierge."},{id:"mon-eiffel",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour Eiffel",fausses:["La tour de Pise","Big Ben","L'Empire State Building"],explication:"À Paris, élevée pour l'Exposition universelle de 1889."},{id:"mon-liberte",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La statue de la Liberté",fausses:["Le Christ Rédempteur","La Petite Sirène","Le Manneken-Pis"],explication:"À New York, offerte par la France aux États-Unis et inaugurée en 1886."},{id:"mon-colisee",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Colisée",fausses:["Le Parthénon","Les arènes de Nîmes","Le Panthéon de Rome"],explication:"Le plus grand amphithéâtre de la Rome antique, inauguré en 80."},{id:"mon-gizeh",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Les pyramides de Gizeh",fausses:["Chichén Itzá","La pyramide du Louvre","Les temples d'Abou Simbel"],explication:"La grande pyramide, celle de Khéops, est la seule des Sept Merveilles du monde antique encore debout."},{id:"mon-tajmahal",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Le Taj Mahal",fausses:["La mosquée Bleue d'Istanbul","L'Alhambra","Le palais du Potala"],explication:"À Agra, mausolée de marbre blanc élevé par l'empereur Shah Jahan pour son épouse."},{id:"mon-pise",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"La tour de Pise",fausses:["Big Ben","La tour Eiffel","Le campanile de Saint-Marc"],explication:"Le clocher de la cathédrale de Pise, penché depuis sa construction."},{id:"mon-bigben",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"Big Ben",fausses:["La tour de Pise","La tour de Londres","Le campanile de Saint-Marc"],explication:"La tour de l'horloge du palais de Westminster, à Londres ; Big Ben est le nom de sa grande cloche."},{id:"mon-arc",famille:"monuments",domaine:"Monuments",niveau:1,question:"Quel est ce monument ?",bonne:"L'Arc de triomphe",fausses:["La porte de Brandebourg","L'arc de Constantin","La Grande Arche de la Défense"],explication:"À Paris, place Charles-de-Gaulle ; la tombe du Soldat inconnu est sous sa voûte."},{id:"mon-sagrada",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Sagrada Família",fausses:["La cathédrale de Cologne","Notre-Dame de Paris","La cathédrale de Milan"],explication:"À Barcelone, basilique d'Antoni Gaudí ; le chantier commence en 1882 et Gaudí le dirige dès 1883."},{id:"mon-msm",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Mont-Saint-Michel",fausses:["La cité de Carcassonne","Rocamadour","Le château de Chambord"],explication:"Une abbaye sur un îlot rocheux, à la limite de la Normandie et de la Bretagne."},{id:"mon-muraille",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"La Grande Muraille",fausses:["Le mur d'Hadrien","La Cité interdite","Le Machu Picchu"],explication:"En Chine ; une suite de murailles bâties au fil des siècles pour défendre le nord de l'empire."},{id:"mon-parthenon",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Parthénon",fausses:["Le Panthéon de Rome","La Maison carrée de Nîmes","Le Colisée"],explication:"Le temple d'Athéna sur l'Acropole d'Athènes, au Ve siècle avant notre ère."},{id:"mon-machupicchu",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le Machu Picchu",fausses:["Petra","Angkor Vat","Chichén Itzá"],explication:"Une cité inca dans les Andes, au Pérou."},{id:"mon-notredame",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Notre-Dame de Paris",fausses:["Le Sacré-Cœur","La cathédrale de Chartres","La Sainte-Chapelle"],explication:"Cathédrale gothique sur l'île de la Cité, à Paris."},{id:"mon-goldengate",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Le pont du Golden Gate",fausses:["Le pont de Brooklyn","Tower Bridge","Le pont du port de Sydney"],explication:"À San Francisco, pont suspendu ouvert en 1937."},{id:"mon-towerbridge",famille:"monuments",domaine:"Monuments",niveau:2,question:"Quel est ce monument ?",bonne:"Tower Bridge",fausses:["Le pont de Brooklyn","Le pont Charles","Le pont du Golden Gate"],explication:"À Londres, pont basculant sur la Tamise, ouvert en 1894."},{id:"mon-stonehenge",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Stonehenge",fausses:["Les alignements de Carnac","Newgrange","Les moaïs de l'île de Pâques"],explication:"Un cercle de pierres dressées de la préhistoire, dans le sud de l'Angleterre."},{id:"mon-basile",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"La cathédrale Saint-Basile",fausses:["La cathédrale du Christ-Sauveur","Sainte-Sophie","Le palais d'Hiver"],explication:"À Moscou, sur la place Rouge, achevée au XVIe siècle sous Ivan le Terrible."},{id:"mon-alhambra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"L'Alhambra",fausses:["L'Alcazar de Séville","La mosquée de Cordoue","Le palais du Potala"],explication:"À Grenade, palais et forteresse des souverains nasrides."},{id:"mon-angkor",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Angkor Vat",fausses:["Borobudur","Le temple du Ciel","La pagode Shwedagon"],explication:"Au Cambodge, temple khmer élevé au XIIe siècle par Suryavarman II, chef-d'œuvre de l'art d'Angkor."},{id:"mon-petra",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Petra",fausses:["Les temples d'Abou Simbel","Persépolis","Palmyre"],explication:"En Jordanie, cité nabatéenne aux façades taillées dans le grès."},{id:"mon-pantheon",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le Panthéon de Rome",fausses:["Le Parthénon","Le Colisée","La Maison carrée de Nîmes"],explication:"Un temple romain couvert d'une coupole, percée en son sommet d'un oculus."},{id:"mon-neuschwanstein",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le château de Neuschwanstein",fausses:["Le château de Chambord","Le château de Pierrefonds","Le château de Hohenzollern"],explication:"En Bavière, bâti pour le roi Louis II ; les travaux commencent en 1868."},{id:"mon-pontdugard",famille:"monuments",domaine:"Monuments",niveau:3,question:"Quel est ce monument ?",bonne:"Le pont du Gard",fausses:["Le viaduc de Millau","Le pont Valentré","Le pont d'Avignon"],explication:"Un pont-aqueduc romain à trois étages, dans le Gard."},{id:"mon-chichen",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Chichén Itzá",fausses:["Teotihuacan","Tikal","Les pyramides de Gizeh"],explication:"Au Mexique, cité maya ; sa grande pyramide, le temple de Kukulcán, est appelée El Castillo."},{id:"mon-moais",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les moaïs de l'île de Pâques",fausses:["Les alignements de Carnac","Le Sphinx de Gizeh","Les têtes olmèques"],explication:"Des statues monumentales taillées par les Rapa Nui, sur l'île de Pâques, au Chili."},{id:"mon-saintesophie",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Sainte-Sophie",fausses:["La cathédrale Saint-Basile","Le Taj Mahal","La basilique Saint-Pierre de Rome"],explication:"À Istanbul, basilique byzantine du VIe siècle, devenue mosquée."},{id:"mon-chambord",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Le château de Chambord",fausses:["Le château de Versailles","Le château de Chenonceau","Le château de Fontainebleau"],explication:"Le plus grand des châteaux de la Loire, voulu par François Ier."},{id:"mon-citeinterdite",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La Cité interdite",fausses:["Le temple du Ciel","Le palais du Potala","Le château de Himeji"],explication:"À Pékin, le palais des empereurs de Chine sous les Ming et les Qing."},{id:"mon-brandebourg",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La porte de Brandebourg",fausses:["L'Arc de triomphe","La porte d'Alcalá","L'arc de Constantin"],explication:"À Berlin, porte néoclassique surmontée d'un quadrige."},{id:"mon-aboussimbel",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"Les temples d'Abou Simbel",fausses:["Petra","Le temple de Karnak","Les pyramides de Gizeh"],explication:"En Égypte, temples creusés dans la roche sous Ramsès II, découpés et remontés plus haut pour échapper aux eaux du barrage d'Assouan."},{id:"mon-carcassonne",famille:"monuments",domaine:"Monuments",niveau:4,question:"Quel est ce monument ?",bonne:"La cité de Carcassonne",fausses:["Le Mont-Saint-Michel","Les remparts d'Ávila","Le château de Chambord"],explication:"Une cité médiévale fortifiée, dans l'Aude, entourée d'une double enceinte."},{id:"mon-borobudur",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Borobudur",fausses:["Angkor Vat","Prambanan","Bagan"],explication:"Sur l'île de Java, en Indonésie, un grand temple bouddhique."},{id:"mon-persepolis",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Persépolis",fausses:["Palmyre","Pasargades","Petra"],explication:"En Iran, l'une des capitales de l'empire perse achéménide, fondée par Darius Ier."},{id:"mon-djenne",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La grande mosquée de Djenné",fausses:["La grande mosquée de Kairouan","La Koutoubia","La mosquée Hassan-II"],explication:"Au Mali, une grande mosquée bâtie en terre, au cœur de la ville ancienne de Djenné."},{id:"mon-potala",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le palais du Potala",fausses:["La Cité interdite","Le monastère de Taktsang","Le temple du Ciel"],explication:"À Lhassa, au Tibet, ancienne résidence des dalaï-lamas."},{id:"mon-shwedagon",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"La pagode Shwedagon",fausses:["Borobudur","Le Wat Arun","Le temple d'Or d'Amritsar"],explication:"À Rangoun, en Birmanie, un stupa couvert d'or."},{id:"mon-templeduciel",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le temple du Ciel",fausses:["La Cité interdite","Le palais d'Été","Le Pavillon d'or de Kyoto"],explication:"À Pékin, où l'empereur priait pour de bonnes récoltes."},{id:"mon-himeji",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le château de Himeji",fausses:["Le Pavillon d'or de Kyoto","La Cité interdite","Le temple du Ciel"],explication:"Au Japon, surnommé le château du Héron blanc."},{id:"mon-pontcharles",famille:"monuments",domaine:"Monuments",niveau:5,question:"Quel est ce monument ?",bonne:"Le pont Charles",fausses:["Le Ponte Vecchio","Le pont des Chaînes","Le pont Neuf de Paris"],explication:"À Prague, pont gothique sur la Vltava, bordé de statues."}];function lne(e,t,n=w7){const o=une(),r=o?n.filter(c=>c.famille===o):n,s=r.filter(c=>c.niveau===e),i=s.length?s:r;if(o)return jh("pansophie",i,c=>c.id);const a=i.filter(c=>c.famille!==t);return jh("pansophie",a.length?a:i,c=>c.id)}function une(){const e=new URLSearchParams(location.search).get("famille");return w7.find(t=>t.famille===e)?.famille??null}function fne(e){const t=[e.bonne,...e.fausses];for(let n=t.length-1;n>0;n--){const o=Math.min(n,Math.floor(Fe()*(n+1)));[t[n],t[o]]=[t[o],t[n]]}return t}const dne=3,hne=5,pne=45e3;let Cs=!1,Bn=!1,$l=1,gd=3,vM=0,Wu=0,Il=[],xb=0,ql=null,Qa=!1,vb=null,A7=0;const lp=new Set;function mne(e,t){const n=setTimeout(()=>{lp.delete(n),e()},t);lp.add(n)}function yd(){for(const e of lp)clearTimeout(e);lp.clear()}const au=ld({duration:pne,onExpire:()=>{Cs&&!Qa&&bd(null)}});function gne(){const e=C("pa_remain");if(!Bn){e.style.display="none";return}const t=za(Il);e.textContent=Va(t),e.style.display="",K.showDiamonds(t)}function MM(){xs("pa_lives",gd,Bn?Ft:3),gne()}function wM(){return Xn("#pa_props .pa-prop")}function C7(e){const t=e?ane(e):null,n=t?.cadre===!0;C("pa_play").classList.toggle("avec-portrait",t!==null),C("pa_portrait").classList.toggle("encadre",n),C("pa_question").classList.toggle("sr-only",n);const o=C("pa_visage");if(!e||!t){o.removeAttribute("src");return}o.src=t.src,o.alt=cne(e.famille)}function k7(){if(!Cs)return;yd();const e=lne($l,vb);ql=e,vb=e.famille,Qa=!1,C("pa_question").textContent=e.question,C7(e);const t=C("pa_props");ie(t),fne(e).forEach((n,o)=>{const r=document.createElement("button");r.type="button",r.className="pa-prop",r.textContent=n,r.dataset.i=String(o+1),r.addEventListener("click",()=>bd(r)),t.append(r)}),A7=performance.now(),au.resume()}function bd(e){if(!Cs||Qa||!ql)return;Qa=!0,au.pause();const t=ql,n=e!==null&&e.textContent===t.bonne;let o=null;for(const r of wM())r.disabled=!0,r.textContent===t.bonne?(r.classList.add("juste"),o=r):r===e?r.classList.add("faux"):r.classList.add("eteinte");if(K.signaler(n?"manche-gagnee":"manche-ratee",n?null:o),n&&bt.mesurer("pansophie",Math.round(performance.now()-A7)),n){Wu++;const r=$l*(Bn?1:qi(Wu));vM+=r,Bn||xb++,ec({gain:r,anchor:C("pa_lecture"),combo:Wu,perfect:!0})}else Wu=0,gd--;Bn&&Il.push(n),MM(),Bn||($l=Math.min(hne,1+Math.floor(xb/dne))),mne(yne,n?Al:cs)}function yne(){if(!Cs||!Qa)return;(Bn?es(Il)||K.ecoule:gd<=0)?bne():k7()}function bne(){Cs=!1,au.stop(),yd();const e=Bn&&!K.ecoule&&Yl(Il);Ya("pa_result",e),Bn?(K.report(e),C("pa_finalScore").textContent=`${Il.filter(Boolean).length} / ${Ri}`,C("pa_finalLevel").textContent=""):(C("pa_finalScore").textContent=`Score ${vM}`,C("pa_finalLevel").textContent=`Niveau ${$l}`),C("pa_result").classList.add("show")}function L7(){C("pa_question").textContent="",ie(C("pa_props")),C7(null)}function Mb(){yd(),Bn=K.active,$l=Bn?K.level:1,gd=Bn?Ft:3,vM=0,Wu=0,Il=[],xb=0,ql=null,Qa=!1,vb=null,Cs=!0,L7(),C("pa_intro").classList.remove("show"),C("pa_play").style.display="",C("pa_result").classList.remove("show"),MM(),au.start(Bn),k7()}function xne(){Cs=!1,au.stop(),yd(),C("pa_play").style.display="none",C("pa_intro").classList.add("show"),C("pa_result").classList.remove("show"),L7(),$l=1,gd=3,Bn=!1,MM()}function vne(){Cs=!1,au.stop(),yd(),C("pa_result").classList.remove("show")}function Mne(){bd(null)}function wne(){if(!ql)return;const e=wM().find(t=>t.textContent===ql?.bonne)??null;e&&bd(e)}let IA=!1;function Ane(){IA||(IA=!0,C("pa_goBtn").addEventListener("click",Mb),tc("pa_againBtn",Mb),er(e=>{if(e.key==="Enter"||e.code==="NumpadEnter")return C("pa_result").classList.contains("show")?(e.preventDefault(),C("pa_againBtn").click(),!0):C("pa_intro").classList.contains("show")?(e.preventDefault(),C("pa_goBtn").click(),!0):!1;if(!Cs||Qa||!/^[1-4]$/.test(e.key))return!1;const t=wM().find(n=>n.dataset.i===e.key);return t?(e.preventDefault(),bd(t),!0):!1},{section:"pansophie"}))}const Cne={key:"pansophie",section:"pansophie",hudSelector:".pa-hud",againButtonId:"pa_againBtn",open:xne,stop:vne,begin:Mb,passer:Mne,reussir:wne},Ae={duree:3200,vitesse:.26,anneaux:3,ecart:205,decroit:.7,amorti:.24,encre:.18,trait:1,affine:.13,traitMin:.7,reflets:.6,filet:2.2,clapotis:{anneaux:2,part:.6,ecart:.8},flex:1.5,tau:140,rais:960,cases:96,contour:192,cadre:{creux:1.5,course:200,battement:280,tenue:380,largeur:14,fin:450,maille:4}},kne=-Math.SQRT1_2,Lne=-Math.SQRT1_2,Hu=Ae.vitesse*Ae.duree+1;function Ene(e,t,n,o,r){let s=t,i=n,a=o,c=r;const u={x:[s],y:[i],s:[0],ux:[],uy:[],b:[],coups:[],bords:[]};let f=0,d=0;for(let h=0;h<90&&f<Hu;h++){let p=1/0,m=1/0;a>1e-9?p=(e.w-s)/a:a<-1e-9&&(p=-s/a),c>1e-9?m=(e.h-i)/c:c<-1e-9&&(m=-i/c);let g=Math.min(p,m),y=!1;const b=s-e.cx,M=i-e.cy,v=b*a+M*c,A=b*b+M*M-e.R*e.R;if(v<0&&A>-.001){const w=v*v-A;if(w>0){const L=-v-Math.sqrt(w);L>1e-6&&L<g&&(g=L,y=!0)}}if(u.ux.push(a),u.uy.push(c),u.b.push(d),f+g>=Hu){g=Hu-f,u.x.push(s+a*g),u.y.push(i+c*g),u.s.push(Hu);break}if(s+=a*g,i+=c*g,f+=g,u.x.push(s),u.y.push(i),u.s.push(f),y){const w=(s-e.cx)/e.R,L=(i-e.cy)/e.R,E=a*w+c*L;a-=2*E*w,c-=2*E*L,u.coups.push({s:f,ang:Math.atan2(L,w),b:d})}else{const w=p<=g+1e-6?a>0?1:3:c>0?2:0;u.bords.push({s:f,x:s,y:i,b:d,cote:w}),p<=g+1e-6&&(a=-a),m<=g+1e-6&&(c=-c)}d++}return u}function E7(e,t=Ae.rais){const n=[];let o=1/0;for(let r=0;r<t;r++){const s=2*Math.PI*r/t,i=Ene(e,e.cx+e.R*Math.cos(s),e.cy+e.R*Math.sin(s),Math.cos(s),Math.sin(s)),a=i.coups[0];a&&a.s<o&&(o=a.s),n.push(i)}return{scene:e,rais:n,retour:o}}function Sne(e,t,n){const o=e.s,r=o.length-1;if(t<0||t>o[r])return!1;let s=0;for(;s<r-1&&o[s+1]<=t;)s++;const i=o[s],a=o[s+1]-i,c=a>0?(t-i)/a:0,u=e.x[s],f=e.y[s];return n.x=u+(e.x[s+1]-u)*c,n.y=f+(e.y[s+1]-f)*c,n.ux=e.ux[s],n.uy=e.uy[s],n.b=e.b[s],!0}function S7(e){return e<0||e>=Ae.duree?0:Math.pow(1-e/Ae.duree,1.6)}function P7(e){const t=Ae.clapotis;return[{delai:0,nb:Ae.anneaux,ecart:Ae.ecart,amp0:1,k0:0},{delai:e.retour/Ae.vitesse,nb:t.anneaux,ecart:Ae.ecart*t.ecart,amp0:t.part*(1-Ae.amorti),k0:2}]}function T7(e,t){const n=S7(t);if(n<=0)return[];const o=[],r=Ae.vitesse;for(const s of P7(e))if(Number.isFinite(s.delai))for(let i=0;i<s.nb;i++){const a=t-s.delai-i*s.ecart;if(a<0)continue;const c=r*a;if(c>Hu)continue;const u=Ae.encre*s.amp0*Math.pow(Ae.decroit,i)*n;if(u<.004)continue;const f=Math.max(Ae.traitMin,Ae.trait*(1-Ae.affine*(i+s.k0)));o.push({d:c,amp:u,w:f})}return o}function Pne(e,t,n){const o=e.rais,r=o.length,s=2*Math.PI/r,i=1-Ae.amorti,a=o.map(()=>({x:0,y:0,ux:0,uy:0,b:0})),c=new Uint8Array(r);for(const{d:u,amp:f,w:d}of T7(e,t)){for(let m=0;m<r;m++)c[m]=Sne(o[m],u,a[m])?1:0;const h=Math.max(1.5,(e.scene.R+u)*s),p=Math.max(18,h*4);for(let m=0;m<r;m++){const g=(m+1)%r;if(!c[m]||!c[g])continue;const y=a[m],b=a[g],M=Math.hypot(b.x-y.x,b.y-y.y);if(M>p)continue;let v=f*Math.pow(i,Math.min(y.b,b.b));v*=Math.min(1,Math.sqrt(h/Math.max(M,.001)));const A=y.ux*kne+y.uy*Lne;if(v*=1-Ae.reflets*.5*A,A>.15){const w=Ae.filet;n(!0,d*.9,Math.min(1,Ae.reflets*A*Math.min(1,f*2.6)),y.x-y.ux*w,y.y-y.uy*w,b.x-b.ux*w,b.y-b.uy*w)}n(!1,d,v,y.x,y.y,b.x,b.y)}}}function Tne(e,t){const n=Ae.cases,o=Ae.tau,r=Ae.vitesse,s=1-Ae.amorti,i=new Float64Array(n),a=e.rais.length/n*.2;let c=!0;for(const{d:f,amp:d}of T7(e,t))for(const h of e.rais)for(const p of h.coups){const m=f-p.s;if(m<0)break;const g=m/r;if(g>3*o)continue;const y=d*Math.pow(s,p.b)*Math.sin(Math.PI*g/o)*Math.exp(-g/o)/a,b=Math.floor((p.ang+Math.PI)/(2*Math.PI)*n)%n;i[b]=i[b]+y,c=!1}if(c)return null;const u=new Float64Array(n);for(let f=0;f<3;f++){for(let d=0;d<n;d++)u[d]=(i[(d+n-1)%n]+2*i[d]+i[(d+1)%n])/4;i.set(u)}for(let f=0;f<n;f++)i[f]=Math.max(-1.5,Math.min(1.5,i[f]/(Ae.encre*.3)))*Ae.flex;return i}function Dne(e,t){if(!e)return 0;const n=e.length,o=((t+Math.PI)/(2*Math.PI)*n+n)%n,r=Math.floor(o)%n,s=(r+1)%n,i=o-Math.floor(o);return e[r]*(1-i)+e[s]*i}function Bne(e,t,n){const o=e.w+t,r=e.h+t,s=Math.max(.01,n-t/2),i=o-2*s,a=r-2*s,c=Math.PI*s/2,u=2*i+2*a+4*c,f=Math.round(u/Ae.cadre.maille),d=u/f,h=new Float32Array(f),p=new Float32Array(f),m=new Float32Array(f),g=new Float32Array(f),y=(w,L,E,k,P)=>{h[w]=L-t/2,p[w]=E-t/2,m[w]=k,g[w]=P},b=(w,L,E,k)=>y(w,L+s*Math.cos(k),E+s*Math.sin(k),-Math.cos(k),-Math.sin(k)),M=[i,c,a,c,i,c,a,c];for(let w=0;w<f;w++){let L=w*d,E=0;for(;E<7&&L>=M[E];)L-=M[E++];E===0?y(w,s+L,0,0,1):E===1?b(w,o-s,s,-Math.PI/2+L/s):E===2?y(w,o,s+L,-1,0):E===3?b(w,o-s,r-s,L/s):E===4?y(w,o-s-L,r,0,-1):E===5?b(w,s,r-s,Math.PI/2+L/s):E===6?y(w,0,r-s-L,1,0):b(w,s,s,Math.PI+L/s)}const v=(w,L,E)=>w<s?-c*(s-w)/s:w>L-s?E+c*(w-(L-s))/s:w-s;return{n:f,pas:d,x:h,y:p,nx:m,ny:g,indice:w=>{const L=w.x+t/2,E=w.y+t/2,k=w.cote===0?v(L,o,i):w.cote===1?i+c+v(E,r,a):w.cote===2?i+a+2*c+v(o-L,o,i):2*i+a+3*c+v(r-E,r,a);return(Math.round(k/u*f)%f+f)%f}}}const Lu=1e3/240;function Rne(e,t){const n=Ae.cadre,{n:o,pas:r}=t,s=Math.ceil(Ae.duree/Lu),i=new Float32Array((s+1)*o),a=1-Ae.amorti,c=Math.max(.6,n.largeur/2/r),u=Math.ceil(3*c),f=[];for(let w=-u;w<=u;w++)f.push(Math.exp(-w*w/(2*c*c)));for(const w of P7(e))if(Number.isFinite(w.delai))for(let L=0;L<w.nb;L++){const E=w.amp0*Math.pow(Ae.decroit,L),k=w.delai+L*w.ecart;for(const P of e.rais)for(const S of P.bords){const T=k+S.s/Ae.vitesse;if(T>=Ae.duree)break;const F=Math.round(T/Lu)*o,B=t.indice(S),$=E*S7(T)*Math.pow(a,S.b);for(let I=-u;I<=u;I++){const R=F+(B+I+o)%o;i[R]=i[R]+$*f[I+u]}}}const d=Lu/1e3,h=n.course*n.course,p=2*Math.PI/(n.battement/1e3),m=d/(n.tenue/1e3);let g=new Float32Array(o),y=new Float32Array(o),b=new Float32Array(o);const M=Math.floor(s/2)+1,v=new Float32Array(M*o);let A=1e-9;for(let w=1;w<=s;w++){for(let S=0;S<o;S++){const T=y[S],F=(y[(S+o-1)%o]-2*T+y[(S+1)%o])/(r*r);b[S]=(2*T-g[S]*(1-m)+d*d*(h*F-p*p*T))/(1+m)+i[(w-1)*o+S]*d}const L=Math.min(1,Math.max(0,(Ae.duree-w*Lu)/n.fin)),E=L*L*(3-2*L),k=w%2===0;for(let S=0;S<o;S++){const T=b[S]*E;Math.abs(T)>A&&(A=Math.abs(T)),k&&(v[w/2*o+S]=T)}const P=g;g=y,y=b,b=P}for(let w=0;w<v.length;w++)v[w]=v[w]/A*n.creux;return{n:o,pas:Lu*2,lignes:M,table:v}}function Fne(e,t,n){const o=Math.max(0,Math.min(e.lignes-1,t/e.pas)),r=Math.min(e.lignes-2,Math.floor(o)),s=o-r;for(let i=0;i<e.n;i++)n[i]=e.table[r*e.n+i]*(1-s)+e.table[(r+1)*e.n+i]*s}let A0=0,Dh=!1;function D7(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function AM(){Dh=!1,D("pecho")?.parentElement?.classList.remove("sur-echo")}function B7(){A0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(A0),A0=0;const e=D("pecho");e?.getContext("2d")?.clearRect(0,0,e.width,e.height),D("psquare")?.classList.remove("sur-echo"),AM()}function R7(){const e=D("pecho"),t=D("psquare"),n=e?.parentElement;if(!e||!t||!n)return null;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!(o.width>0)||!(r.width>0))return null;const s=e.clientWidth||o.width,i=e.clientHeight||o.height,a=s/o.width,c=n.clientWidth?(s-n.clientWidth)/2:0,u=n.clientHeight?(i-n.clientHeight)/2:0,f={w:s-2*c,h:i-2*u,cx:(r.left+r.width/2-o.left)*a-c,cy:(r.top+r.height/2-o.top)*a-u,R:r.width/2*a};return{cv:e,rond:t,cadre:n,boite:o,sq:r,w:s,h:i,k:a,mx:c,my:u,scene:f}}let Yd=null;function F7(e,t,n){const o=getComputedStyle(t),r=parseFloat(o.borderTopWidth)||1.5,s=parseFloat(o.borderTopLeftRadius)||10,i=[e.w,e.h,e.cx,e.cy,e.R,r,s].map(Math.round).join("|");if(Yd?.cle===i)return Yd;const a=Bne(e,r,s);return Yd={cle:i,contour:a,ondulation:Rne(n??E7(e),a)},Yd}function $ne(){if(D7())return;const e=R7();e&&F7(e.scene,e.cadre)}function Ine(){if(B7(),D7())return!1;const e=R7();if(!e)return!1;const{cv:t,rond:n,cadre:o,boite:r,sq:s,w:i,h:a,k:c,mx:u,my:f}=e,d=t.getContext("2d");if(!d)return!1;const h=E7(e.scene),{contour:p,ondulation:m}=F7(e.scene,o,h),g=new Float32Array(p.n),y=getComputedStyle(n),b=y.borderTopColor,M=parseFloat(y.borderTopWidth)||1.5,v=getComputedStyle(o),A=v.borderTopColor,w=parseFloat(v.borderTopWidth)||1.5,L=y.getPropertyValue("--voile-fond").trim()||"rgb(251 251 249)";n.classList.add("sur-echo"),o.classList.add("sur-echo"),Dh=!0;const E=window.devicePixelRatio||1;t.width=Math.round(i*E),t.height=Math.round(a*E);const k=()=>{d.beginPath();for(let B=0;B<p.n;B++){const $=g[B],I=p.x[B]+p.nx[B]*$,R=p.y[B]+p.ny[B]*$;B===0?d.moveTo(I,R):d.lineTo(I,R)}d.closePath()},P=new Map,S=(B,$,I,R,N,O,Y)=>{if(I<.004)return;const W=Math.min(1,Math.round(I*48)/48);if(W<=0)return;const te=`${B?1:0}|${$.toFixed(2)}|${W}`;let se=P.get(te);se||(se={papier:B,w:$,a:W,pts:[]},P.set(te,se)),se.pts.push(R,N,O,Y)},T=performance.now(),F=()=>{const B=performance.now()-T;if(d.setTransform(E,0,0,E,0,0),d.clearRect(0,0,i,a),B>=Ae.duree){A0=0,n.classList.remove("sur-echo"),AM();return}d.setTransform(E,0,0,E,u*E,f*E),d.save(),Dh&&(Fne(m,B,g),k(),d.clip()),P.clear(),Pne(h,B,S),d.lineCap="butt",d.lineJoin="round";for(const te of P.values()){d.strokeStyle=te.papier?pn(L,te.a):pn(b,te.a),d.lineWidth=te.w,d.beginPath();const se=te.pts;let ge=NaN,V=NaN;for(let j=0;j<se.length;j+=4)(se[j]!==ge||se[j+1]!==V)&&d.moveTo(se[j],se[j+1]),ge=se[j+2],V=se[j+3],d.lineTo(ge,V);d.stroke()}d.restore(),Dh&&(k(),d.strokeStyle=pn(A,1),d.lineWidth=w,d.stroke());const $=n.getBoundingClientRect(),I=$.width/s.width||1,R=($.left+$.width/2-r.left)*c-u,N=($.top+$.height/2-r.top)*c-f,O=($.width-M*I)/2*c,Y=Tne(h,B),W=Ae.contour;d.beginPath();for(let te=0;te<=W;te++){const se=-Math.PI+2*Math.PI*te/W,ge=O-Dne(Y,se)*I;te===0?d.moveTo(R+ge*Math.cos(se),N+ge*Math.sin(se)):d.lineTo(R+ge*Math.cos(se),N+ge*Math.sin(se))}d.closePath(),d.strokeStyle=pn(b,1),d.lineWidth=M*I*c,d.stroke(),A0=requestAnimationFrame(F)};return F(),!0}const qne=[[2e3,3200],[3400,5e3],[5200,6800]],qA=[{blind:!1,tol:1250},{blind:!1,tol:1e3},{blind:!0,tol:1e3},{blind:!0,tol:750},{blind:!0,tol:500}];let up="A",ds=0,vr="idle";function kr(e){vr=e,C("pstage").dataset.phase=e}let _A=0,_l=3,Kr=0,qt=!1,Yu=1,Vi=0,Bh=0,ja=[],wb=[];const fp=new Set;function CM(e,t){const n=setTimeout(()=>{fp.delete(n),e()},t);fp.add(n)}let Rh=null;function $7(e,t){kM(),Rh=setInterval(e,t)}function kM(){Rh!==null&&(clearInterval(Rh),Rh=null)}function ks(){for(const e of fp)clearTimeout(e);fp.clear(),kM()}function _ne(){if(qt){const e=qA[K.level-1]??qA[0],t=wb[Math.min(wb.length-1,Kr)]??[3e3,5e3];return{blind:e.blind,mul:1,tol:e.tol,lo:t[0],hi:t[1]}}return Kr<=1?{blind:!1,mul:1,tol:0,lo:1e3,hi:8e3}:Kr<=3?{blind:!1,mul:.8,tol:0,lo:1e3,hi:8e3}:{blind:!0,mul:.8,tol:0,lo:800,hi:1e4}}function One(){const e=D("pRemain");if(!e)return;if(!qt){e.style.display="none",e.textContent="";return}const t=za(ja);e.textContent=Va(t),e.style.display="",K.showDiamonds(t)}function LM(){C("pHudRounds").textContent=String(Kr);const e=D("pHudRoundsWrap");e&&(e.style.display=qt?"none":""),xs("pLives",_l,qt?Ft:3),One()}function I7(){Ine()||ka(C("pwave"),"go")}function Une(){ka(C("psquare"),"pulse")}function cl(e){return(e/1e3).toFixed(2).replace(".",",")}function EM(){ks(),kr("countdown");const e=_ne();up=e.blind?"B":"A",Yu=e.mul,Vi=e.tol,ds=e.lo+Math.floor(Fe()*(e.hi-e.lo+1)),C("pstart").style.display="none",C("pHud").style.display="",C("presult").classList.remove("show"),C("pstage").classList.add("show"),C("psquare").classList.remove("pulse"),C("pinstr").textContent=qt?"":e.blind?"Prépare-toi · à l'aveugle":"Prépare-toi";let t=3;C("pnum").textContent=String(t),$7(()=>{t--,t>=1?(C("pnum").textContent=String(t),$ne()):(kM(),Nne())},qt?1e3:760)}function Nne(){kr("target"),C("pinstr").textContent="",C("psquare").classList.remove("pulse"),C("pnum").textContent=up==="A"?cl(0):"",I7();const e=Date.now();up==="A"&&$7(()=>{const t=Date.now()-e;t<ds&&(C("pnum").textContent=cl(t))},40),CM(Qne,ds)}function Qne(){ks(),kr("wait"),up==="A"&&(C("pnum").textContent=cl(ds)),Une(),CM(()=>{C("pnum").textContent="",kr("ready")},600)}function OA(){if(vr==="ready")kr("running"),C("pnum").textContent="",I7(),_A=Date.now();else if(vr==="running")kr("result"),SM(Date.now()-_A);else return!1;return!0}function jne(e,t){const n=C("prows");ie(n);const o=document.createElement("div");o.className=`p-verdict ${e?"good":"bad"}`,o.textContent=e?"Réussi":"Manqué";const r=document.createElement("div");r.className="p-gauge";const s=document.createElement("div");s.className="p-gauge-track";for(const a of["p-gauge-band","p-gauge-mid"]){const c=document.createElement("div");c.className=a,s.appendChild(c)}const i=document.createElement("div");i.className=e?"p-gauge-mark":"p-gauge-mark miss",s.appendChild(i),r.append(s),n.append(o,r),i.offsetWidth,requestAnimationFrame(()=>{i.style.left=`${t}%`})}function Gne(e,t,n,o){const r=C("prows");ie(r);const s=document.createElement("div");s.className=t?`p-verdict ${t}`:"p-verdict",s.textContent=e;const i=o>0?"+":o<0?"−":"",a=o>0?" ↑":o<0?" ↓":"",c=document.createElement("div");c.className="p-detail",c.textContent=`cible ${cl(ds)} s · toi ${cl(n)} s · écart ${i}${cl(Math.abs(o))} s${a}`,r.append(s,c)}function SM(e){ks();const t=e-ds,n=Math.abs(t)/ds;let o,r="";if(Vi>0){const i=Math.abs(t);i<=Vi*.2?(o="Parfait",r="good"):i<=Vi*.4?(o="Excellent",r="good"):i<=Vi*.7?o="Bien":i<=Vi?o="Presque":o="Loin"}else n<=.04*Yu?(o="Parfait",r="good"):n<=.08*Yu?(o="Excellent",r="good"):n<=.15*Yu?o="Bien":n<=.25*Yu?o="Presque":o="Loin";Kr++;const s=o!=="Loin";if(K.signaler(s?"manche-gagnee":"manche-ratee"),s&&bt.mesurer("parfait",Math.abs(t)),s?(Bh++,ec({scoreEl:C("pHudRounds"),scoreValue:Kr,host:C("pHud"),combo:qt?0:Bh,anchor:C("psquare"),perfect:o==="Parfait",tone:"good"})):(Bh=0,_l--,Za(C("pHud"))),qt&&ja.push(s),LM(),qt){const i=Vi*2,a=Math.max(1.5,Math.min(98.5,50+t/i*50));jne(s,a)}else Gne(o,r,e,t);if(C("pstage").classList.remove("show"),C("presult").classList.add("show"),C("pinstr").textContent="",qt){CM(()=>{es(ja)?q7():EM()},cs);return}C("pnextBtn").textContent=_l<=0?"Voir le score":"Suivant"}function q7(){ks(),AM(),qt||C("presult").classList.remove("show");const e=qt&&Yl(ja);Ya("pOver",e),qt?(K.report(e),C("pOverScore").textContent=`${ja.filter(Boolean).length} / ${Ri}`):C("pOverScore").textContent=`${Kr} instants saisis`,C("pOver").classList.add("show")}function zne(){ks(),kr("idle"),_l=3,Kr=0,ja=[],LM(),C("pHud").style.display="none",C("pOver").classList.remove("show"),C("pstart").style.display="",C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pnum").textContent="",C("pinstr").textContent="",C("psquare").classList.remove("pulse")}function Vne(){ks(),B7(),kr("idle"),C("pstage").classList.remove("show"),C("presult").classList.remove("show"),C("pOver").classList.remove("show"),C("pHud").style.display="none",C("pstart").style.display="",C("pnum").textContent="",C("pinstr").textContent="",C("parfait").classList.remove("pdefi")}function Ab(){qt=K.active,ja=[],_l=qt?Ft:3,Kr=0,Bh=0,wb=jt(qne),C("parfait").classList.toggle("pdefi",qt),LM(),EM()}let UA=!1;function Jne(){UA||(UA=!0,C("pgoBtn").addEventListener("click",Ab),C("pnextBtn").addEventListener("click",()=>{_l<=0?q7():EM()}),tc("pOverAgain",()=>{C("pOver").classList.remove("show"),Ab()}),Jo("#parfait .g-cadre").addEventListener("pointerdown",e=>{e.target instanceof Element&&e.target.closest("button")||OA()&&e.preventDefault()}),er(e=>e.key!=="Enter"&&e.key!==" "&&e.code!=="Space"||vr!=="ready"&&vr!=="running"?!1:(e.preventDefault(),OA(),!0),{section:"parfait",allowWhileTyping:!0}),Xb(()=>{vr!=="idle"&&ks()}))}function Wne(){!qt||vr==="idle"||vr==="result"||(ks(),kr("result"),SM(ds*3))}function Hne(){!qt||vr==="idle"||vr==="result"||(ks(),kr("result"),SM(ds))}const Yne={key:"parfait",section:"parfait",hudSelector:".g-hud",againButtonId:"pOverAgain",open:zne,stop:Vne,begin:Ab,passer:Wne,reussir:Hne},Xne=.995,Cb=e=>parseFloat(e)||0;function dp(e,t){for(const n of Array.from(e.children)){const o=getComputedStyle(n);if(o.position==="absolute"||o.position==="fixed")continue;if(o.display==="contents"){dp(n,t);continue}const r=n.getBoundingClientRect();r.height<=0||(r.top<t.haut&&(t.haut=r.top),r.bottom>t.bas&&(t.bas=r.bottom),n.scrollHeight>n.clientHeight&&dp(n,t))}return t}function Kne(e){const t=getComputedStyle(e),n=e.getBoundingClientRect().top+Cb(t.borderTopWidth),{bas:o}=dp(e,{haut:1/0,bas:n});return o>n?o-n+Cb(t.paddingBottom):0}function Zne(e){const t=e.clientHeight;if(t<=0)return 0;const n=e.parentElement;return t+(n?Cb(getComputedStyle(n).paddingBottom):0)}function eoe(e,t){const n=e.getBoundingClientRect(),{haut:o,bas:r}=dp(e,{haut:1/0,bas:-1/0});if(!(r>o))return n.height/2;const s=(o+r)/2-n.top;return(n.height/2-s*t)/(1-t)}function toe(e){let t=0;return()=>{e.style.transform="",e.style.transformOrigin="",e.style.justifyContent="flex-start";const n=Zne(e),o=Kne(e);if(e.style.justifyContent="",n<=0||o<=0){t=0;return}t=Math.max(t,o);const r=n/t;if(r>=Xne)return;const s=Math.round(eoe(e,r)*10)/10||0;e.style.transformOrigin=`50% ${s}px`,e.style.transform=`scale(${r.toFixed(4)})`}}let NA=!1;function noe(){if(NA)return;NA=!0;const e=Xn(".g-cadre > .g-plateau");if(!e.length)return;const t=n=>{const o=toe(n);let r=!1;const s=()=>{r||(r=!0,requestAnimationFrame(()=>{r=!1,o()}))},i=a=>a.target===n&&a.attributeName==="style";new MutationObserver(a=>{a.every(c=>i(c)||TX(c))||s()}).observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]}),new ResizeObserver(s).observe(n),o()};for(const n of e)t(n)}const En={longueur:34,epais:2,poids:3e3,air:2.5,brise:90,segments:9,noeud:1.25},ji=1/240,QA=.25,ooe=12;class _7{grains=[];t=0;get vide(){return this.grains.length===0}pendre(t,n,o=1){const r=En.longueur*o/En.segments;this.reprendre(Array.from({length:En.segments+1},(s,i)=>({x:0,y:i*r})),t,n)}reprendre(t,n,o){this.grains=t.map(r=>({x:n.x+r.x,y:n.y+r.y,px:n.x+r.x,py:n.y+r.y})),this.t=o}avancer(t,n,o=1,r=!0){if(this.vide){this.pendre(n(t),t,o);return}for(t-this.t>QA&&(this.t=t-QA);this.t+ji<=t;)this.t+=ji,this.pas(n(this.t),o,r)}pas(t,n,o){const r=this.grains,s=En.segments,i=En.longueur*n/s,a=Math.max(0,1-En.air*ji),c=this.t;r[0].x=r[0].px=t.x,r[0].y=r[0].py=t.y;for(let u=1;u<=s;u++){const f=r[u],d=(f.x-f.px)*a,h=(f.y-f.py)*a,p=o?En.brise*n*(u/s)*(.8*Math.sin(c*.63+1.3)+.6*Math.sin(c*1.7-u*.35)):0;f.px=f.x,f.py=f.y,f.x+=d+p*ji*ji,f.y+=h+En.poids*n*ji*ji}for(let u=0;u<ooe;u++)for(let f=0;f<s;f++){const d=r[f],h=r[f+1],p=h.x-d.x,m=h.y-d.y,g=Math.hypot(p,m)||1e-6,y=(g-i)/g;f===0?(h.x-=p*y,h.y-=m*y):(d.x+=p*y*.5,d.y+=m*y*.5,h.x-=p*y*.5,h.y-=m*y*.5)}}points(){return this.grains.map(({x:t,y:n})=>({x:t,y:n}))}relatifs(t,n=1){return this.grains.map(({x:o,y:r})=>({x:(o-t.x)/n,y:(r-t.y)/n}))}}const Bs=e=>Math.round(e*100)/100;function O7(e){if(e.length<2)return"";const t=e;let n=`M${Bs(t[0].x)} ${Bs(t[0].y)}`;for(let r=1;r<t.length-1;r++){const s={x:(t[r].x+t[r+1].x)/2,y:(t[r].y+t[r+1].y)/2};n+=`Q${Bs(t[r].x)} ${Bs(t[r].y)} ${Bs(s.x)} ${Bs(s.y)}`}const o=t[t.length-1];return`${n}L${Bs(o.x)} ${Bs(o.y)}`}function roe(e,t,n,o){if(t.length<2||typeof Path2D>"u")return;const r=t[t.length-1];e.save(),e.strokeStyle=o,e.fillStyle=o,e.lineWidth=En.epais*n,e.lineCap="round",e.lineJoin="round",e.stroke(new Path2D(O7(t))),e.beginPath(),e.arc(r.x,r.y,En.epais*En.noeud*n,0,2*Math.PI),e.fill(),e.restore()}const Qc={descente:1,galbeCol:.5,galbeEcrit:.8,marge:.15},Fh={tenu:0,souplesse:.5,suit:1.4},Xu=[12,18.5],soe=12-2.6,so={trait:1,tranche:.7,ecrit:.6},hp=new WeakSet,kb=(e,t)=>{const n=[e,[e[0]+(t[0]-e[0])/3,e[1]+(t[1]-e[1])/3],[e[0]+(t[0]-e[0])*2/3,e[1]+(t[1]-e[1])*2/3],t];return hp.add(n),n},Xd=([e,t])=>[24-e,t],PM=e=>{const t=[Xd(e[0]),Xd(e[1]),Xd(e[2]),Xd(e[3])];return hp.has(e)&&hp.add(t),t},ioe=[[12,16.2],[10,15.1],[6.5,14.9],[2.6,15.5]],jA=[ioe,kb([2.6,15.5],[2.6,20]),[[2.6,20],[6.5,19.4],[10,19.6],[12,20.8]],kb([12,20.8],[12,16.2])],GA=[kb([2.6,20],[2.6,21.6]),[[2.6,20.8],[6.5,20.2],[10,20.4],[12,21.6]],[[2.6,21.6],[6.5,21],[10,21.2],[12,22.4]]],pp=[[[4.3,16.48],[5.7,16.32],[8.7,16.36],[10.5,16.72]],[[4.3,17.58],[5.5,17.42],[8,17.45],[9.6,17.73]],[[4.3,18.68],[5.3,18.56],[6.6,18.56],[7.8,18.6]]],zA=[PM(pp[0]),[[13.5,17.82],[15,17.48],[17.2,17.42],[18.6,17.5]],[[13.5,18.92],[14.5,18.7],[15.5,18.62],[16.4,18.61]]],aoe=[[12,20.8],[12,22.4]],coe=["M5.9 2.2C6 7.6 11 11.2 11.6 11.2H12.4C13 11.2 18 7.6 18.1 2.2","M5.4 2.2H18.6","M5.98 3.2H18.02","M7.83 7.78C6.43 7.18 3.9 5.58 3.9 1.6C3.9 0.4 4.8 -0.1 5.6 0.2C6.2 0.4 6.1 1.3 5.5 1.4","M16.17 7.78C17.57 7.18 20.1 5.58 20.1 1.6C20.1 0.4 19.2 -0.1 18.4 0.2C17.8 0.4 17.9 1.3 18.5 1.4","M12 11.2V12.25","M10.6 12.7a1.4 0.45 0 1 0 2.8 0a1.4 0.45 0 1 0-2.8 0","M12 13.15V14.4","M11.4 14.4H12.6"],U7=(e,t)=>{const n=1-t,o=n*n*n,r=3*n*n*t,s=3*n*t*t,i=t*t*t;return[o*e[0][0]+r*e[1][0]+s*e[2][0]+i*e[3][0],o*e[0][1]+r*e[1][1]+s*e[2][1]+i*e[3][1]]},loe=(e,t)=>{const n=1-t,o=r=>3*n*n*(e[1][r]-e[0][r])+6*n*t*(e[2][r]-e[1][r])+3*t*t*(e[3][r]-e[2][r]);return[o(0),o(1)]},N7=e=>e*e*(3-2*e),VA=e=>Math.max(0,Math.min(1,e));function Q2(e,t){const n=[];for(const o of e){const r=hp.has(o)?1:16;for(let s=n.length?1:0;s<=r;s++)n.push(U7(o,s/r))}return t&&n.pop(),n}function Q7(e){const t=VA(Math.abs(e-Xu[0])/soe);return N7(VA((t-Fh.tenu)/(1-Fh.tenu)))**Fh.souplesse}function j7([e,t],n){if(n===0)return[e,t];const o=n*Math.PI/180,r=e-Xu[0],s=t-Xu[1],i=Math.cos(o),a=Math.sin(o);return[Xu[0]+r*i-s*a,Xu[1]+r*a+s*i]}const j2=(e,t)=>j7(e,t*Q7(e[0]));function uoe(){const e=pp[0],t=e[3],n=loe(e,1),o=Math.hypot(n[0],n[1]),r=[11.4,14.4+Qc.descente];return[r,[r[0],r[1]+Qc.galbeCol],[t[0]+n[0]/o*Qc.galbeEcrit,t[1]+n[1]/o*Qc.galbeEcrit],t]}const G7=uoe(),foe=PM(G7);function JA(e,t){const n=t*Q7(e[3][0]),o=[];for(let r=0;r<=24;r++){const s=r/24;o.push(j7(U7(e,s),n*s**Fh.suit))}return o}function z7(e,t){const n=(c,u,f=!1)=>({pts:Q2(c,f).map(d=>j2(d,e)),k:u,ferme:f}),o=(c,u,f=!1)=>({pts:Q2(c.map(PM),f).map(d=>j2(d,-t)),k:u,ferme:f}),r=(c,u)=>({pts:Q2([c],!1).map(f=>j2(f,-t)),k:u,ferme:!1}),s=[n(jA,so.trait,!0),o(jA,so.trait,!0),...GA.map(c=>n([c],so.tranche)),...GA.map(c=>o([c],so.tranche)),...pp.slice(1).map(c=>n([c],so.ecrit)),...zA.slice(1).map(c=>r(c,so.ecrit))],i=JA(G7,e),a=JA(foe,-t);return{pages:s,ecrits:[n([pp[0]],so.ecrit),r(zA[0],so.ecrit)],bords:[i,a],gomme:[...i.slice().reverse(),...a]}}function V7(e,t,n){const o=[],r=[],s=e.length-1;return e.forEach((i,a)=>{const c=e[Math.max(0,a-1)],u=e[Math.min(s,a+1)],f=u[0]-c[0],d=u[1]-c[1],h=Math.hypot(f,d)||1,p=(t+(n-t)*N7(a/s))/2;o.push([i[0]-d/h*p,i[1]+f/h*p]),r.push([i[0]+d/h*p,i[1]-f/h*p])}),[...o,...r.reverse()]}const WA=e=>Math.round(e*1e3)/1e3;function Gr(e,t=!1){return"M"+e.map(n=>`${WA(n[0])} ${WA(n[1])}`).join("L")+(t?"Z":"")}const $r={taille:56,soufflePeriode:2.4,pages:2.4,periode:2.8,premierReflet:.4,refletDuree:.9,refletEcart:.3,refletLong:.14},HA=[{de:.22,a:.84,l:1},{de:.12,a:.72,l:1},{de:.08,a:.86,l:.8}],YA=1.5*24/$r.taille,XA=[12,22.4],doe=e=>e<=0?0:e>=1?1:e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,hoe=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function KA(e,t=!1){const n={dy:0,aile:0,reflets:HA.map(()=>null)};if(t||e<0)return n;const o=Math.sin(2*Math.PI*e/$r.soufflePeriode)*hoe(0,.8,e);n.dy=-3*o,n.aile=$r.pages*o;const r=e-$r.premierReflet;if(r>=0){const s=r%$r.periode;HA.forEach((i,a)=>{const c=(s-a*$r.refletEcart)/$r.refletDuree;c>=0&&c<1&&(n.reflets[a]={debut:i.de+doe(c)*(i.a-i.de),long:$r.refletLong*i.l})})}return n}let Lb=!1,ZA=0,Kd=!1;const Zd=new _7;let $h=null;function poe(e){const t=D("accueilCarnet");if(!t)return;const n=e.dy*24/$r.taille;t.querySelector(".coupe-corps")?.setAttribute("transform",`translate(0 ${n})`),moe(t,e.aile),t.querySelectorAll(".coupe-reflet").forEach((o,r)=>{const s=e.reflets[r];o.style.opacity=s?"1":"0",s&&(o.style.strokeDasharray=`0 ${s.debut} ${s.long} 2`)})}let e6=0;function moe(e,t){if(t===e6)return;e6=t;const n=z7(t,t),o=e.querySelectorAll(".coupe-page");n.pages.forEach((i,a)=>o[a]?.setAttribute("d",Gr(i.pts,i.ferme)));const r=e.querySelectorAll(".coupe-ecrit-pied");n.ecrits.forEach((i,a)=>r[a]?.setAttribute("d",Gr(i.pts)));const s=e.querySelectorAll(".coupe-pied");n.bords.forEach((i,a)=>s[a]?.setAttribute("d",Gr(V7(i,YA,YA*so.ecrit),!0))),e.querySelector(".coupe-gomme")?.setAttribute("d",Gr(n.gomme,!0))}function goe(e){const t=D("accueilCarnet"),n=e[e.length-1];if(!t||!n)return;const o=24/48,r=e.map(a=>({x:XA[0]+a.x*o,y:XA[1]+a.y*o})),s=t.querySelector(".coupe-ficelle");s?.setAttribute("d",O7(r)),s?.setAttribute("stroke-width",String(En.epais*o));const i=t.querySelector(".coupe-noeud");i?.setAttribute("cx",String(r[r.length-1].x)),i?.setAttribute("cy",String(r[r.length-1].y)),i?.setAttribute("r",String(En.epais*En.noeud*o))}function yoe(e){$h=e}function boe(e,t){if(e&&!Lb&&(ZA=t,Kd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,$h&&!Kd?Zd.reprendre($h,{x:0,y:0},0):Zd.pendre({x:0,y:0},0),$h=null),Lb=e,!e)return;const n=(t-ZA)/1e3;poe(KA(n,Kd)),Kd||Zd.avancer(n,o=>({x:0,y:KA(o).dy})),goe(Zd.points())}function xoe(){Lb=!1}const zo={largeur:9.5,hauteur:16.5,trait:.6,pied:.75,sousMot:4,ouverture:60,perspective:.19,nuit:.16,fuiteX:.5,fuiteY:.55,poignee:2.2,poigneeEpais:.7,poigneeY:.51,decalage:210,sautSurPlace:3,dureeSurPlace:220,appui:80,ecrasement:.4,etirement:.17,pas:9,hauteurPas:2.5,dureePas:190,sortie:6.5,descente:7,dureeDescente:120,devant:3,enjambee:1.5,dureeSeuil:220,profondeur:10,chemin:40,dureeFond:420,fermeture:220,claque:12,tenue:700,reouverture:500,revient:3,periode:1e4,premier:3e3},J7="http://www.w3.org/2000/svg",voe="retour",Eu="RETOUR",Ga=11,t6=1.3,Moe=.2*11,woe=[3.7,13,22.1,32.1,42.5,52.5],Aoe=56.2,W7=e=>e*e*(3-2*e),n6=e=>1-(1-e)**3,jc=e=>Math.max(0,Math.min(1,e)),Eb=e=>e*Math.PI/180;function Coe(e,t,n,o,r){if(n>=t)return`M${t} ${o}H${e}V${r}H${t}Z`;const s=Math.max(e,n);return`M${s} ${o}H${e}V${r}H${s}`}function koe(){return Math.min(zo.largeur,zo.largeur*(1-Math.cos(Eb(zo.ouverture))))}function o6(e,t){const n=zo,o=Math.max(e,n.largeur+n.trait),r=o/2,s=r-e/2,i=r-n.largeur/2,a=Ga+n.sousMot,c=a+n.hauteur;return{large:o,lettres:t.map(u=>s+u),bout:s-n.sortie,x0:i,xR:i+n.largeur,yT:a,yB:c,yS:c-n.pied,vx:i+n.fuiteX*koe(),vy:a+n.fuiteY*n.hauteur}}function Loe(e,t){const n=zo,o=[];let r=0;const s=p=>{o.push({genre:"appui",p,t:r,d:n.appui}),r+=n.appui},i=(p,m,g,y)=>{s(p),o.push({genre:"bond",a:p,b:m,h:g,t:r,d:y}),r+=y},a={x:e.lettres[t],y:Ga};i(a,a,n.sautSurPlace,n.dureeSurPlace);const c=a.x-e.bout,u=Math.max(1,Math.round(c/n.pas));let f=a;for(let p=1;p<=u;p+=1){const m={x:a.x-c*p/u,y:Ga};i(f,m,n.hauteurPas,n.dureePas),f=m}const d={x:e.x0-n.devant,y:e.yS},h={x:e.vx,y:e.yS};return i(f,d,n.descente,n.dureeDescente),i(d,h,n.enjambee,n.dureeSeuil),s(h),o.push({genre:"fond",t:r,d:n.dureeFond}),{etapes:o,duree:r+n.dureeFond}}function Eoe(e,t,n,o){const r=zo;if(o<0)return{x:e.lettres[t],y:Ga,sx:1,sy:1,opacite:1,dedans:!1};const s=(i,a)=>i>e.x0&&a>e.yT;for(const i of n.etapes){if(o>=i.t+i.d)continue;const a=jc((o-i.t)/Math.max(1,i.d));if(i.genre==="appui"){const f=Math.sin(Math.PI*a);return{x:i.p.x,y:i.p.y,sx:1+r.ecrasement*.6*f,sy:1-r.ecrasement*f,opacite:1,dedans:s(i.p.x,i.p.y)}}if(i.genre==="bond"){const f=i.a.x+(i.b.x-i.a.x)*a,d=i.a.y+(i.b.y-i.a.y)*a-i.h*4*a*(1-a),h=r.etirement*Math.sin(Math.PI*a);return{x:f,y:d,sx:1-h*.5,sy:1+h,opacite:1,dedans:s(f,d)}}const c=r.chemin*a**1.4,u=r.profondeur/(r.profondeur+c);return{x:e.vx,y:e.vy+(e.yS-e.vy)*u,sx:u,sy:u,opacite:1-W7(jc((c-r.chemin*.45)/(r.chemin*.55))),dedans:!0}}return{x:e.vx,y:e.vy,sx:0,sy:0,opacite:0,dedans:!0}}function Ku(e){return{angle:zo.ouverture,lettres:e.lettres.map(t=>({x:t,y:Ga,sx:1,sy:1,opacite:1,dedans:!1}))}}function H7(e){return Math.max(...e.map((t,n)=>n*zo.decalage+t.duree))}function Soe(e){const t=zo;return H7(e)+t.fermeture*1.9+t.tenue+t.reouverture}function Poe(e,t,n){const o=zo,r=H7(t),s=r+o.fermeture,i=s+o.fermeture*.9,a=i+o.tenue,c=a+o.reouverture;if(n<0||n>=c)return Ku(e);if(n<r)return{angle:o.ouverture,lettres:t.map((f,d)=>Eoe(e,d,f,n-d*o.decalage))};if(n<a){const f=e.lettres.map(d=>({x:d,y:Ga,sx:1,sy:1,opacite:0,dedans:!1}));return n<s?{angle:o.ouverture*(1-jc((n-r)/o.fermeture)**2),lettres:f}:n<i?{angle:o.claque*Math.sin(Math.PI*jc((n-s)/(i-s))),lettres:f}:{angle:0,lettres:f}}const u=jc((n-a)/o.reouverture);return{angle:o.ouverture*n6(u),lettres:e.lettres.map(f=>({x:f,y:Ga-o.revient*(1-n6(u)),sx:1,sy:1,opacite:W7(jc(u*1.4-.25)),dedans:!1}))}}function Ao(e,t){const n=document.createElementNS(J7,e);return n.setAttribute("class",t),n}function Rs(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const Toe=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}};function Doe(e){const t=zo;ie(e),e.setAttribute("aria-label",voe);const n=document.createElementNS(J7,"svg");n.setAttribute("class","porte-retour"),n.setAttribute("aria-hidden","true");const o=Ao("clipPath",""),r="porteRetourCoupe";o.id=r;const s=Ao("rect","");o.append(s);const i=Ao("rect","porte-embrasure"),a=Ao("g","porte-lettres"),c=Ao("g","porte-lettres");c.setAttribute("clip-path",`url(#${r})`);const u=[...Eu].map(P=>{const S=Ao("text","porte-lettre");return S.textContent=P,S}),f=Ao("path","porte-trait"),d=Ao("path","porte-trait"),h=Ao("circle","porte-poignee"),p=Ao("line","porte-bec");i.setAttribute("fill-opacity",String(t.nuit)),f.setAttribute("stroke-width",String(t.trait)),d.setAttribute("stroke-width",String(t.trait)),n.append(o,i,a,c,f,d,h,p),e.append(n);let m=woe,g=Aoe;function y(){const P=Ao("text","porte-lettre porte-mesure");n.append(P);const S=F=>(P.textContent=F,P.getComputedTextLength?.()??0),T=S(Eu);if(T>0){const F=Number.parseFloat(getComputedStyle(P).letterSpacing),B=Number.isFinite(F)?F:Moe;g=T-B,m=[...Eu].map(($,I)=>S(Eu.slice(0,I))+(S(Eu[I])-B)/2)}P.remove()}let b=o6(g,m),M=[],v=0;function A(){b=o6(g,m),M=b.lettres.map((T,F)=>Loe(b,F)),v=Soe(M);const P=t.perspective*t.largeur*Math.sin(Eb(t.ouverture)),S=b.yB+P+t.trait;Rs(n,{viewBox:`0 0 ${b.large} ${S}`,width:b.large*t6,height:S*t6})}function w(P){const{x0:S,xR:T,yT:F,yB:B}=b,$=Eb(P.angle),I=T-t.largeur*Math.cos($),R=t.perspective*t.largeur*Math.sin($),N=Math.max(0,Math.min(I,T)-S);Rs(i,{x:S,y:F,width:N,height:t.hauteur}),Rs(s,{x:S-30,y:F-3,width:N+30,height:t.hauteur+6}),Rs(d,{d:`M${T} ${F}L${T} ${B}L${I} ${B+R}L${I} ${F-R}Z`}),Rs(f,{d:Coe(S,T,I,F,B)});const O=Math.abs(T-I)/t.largeur,Y=.2,W=I+(T-I)*Y,te=F-R*(1-Y),se=te+(B+R*(1-Y)-te)*t.poigneeY,ge=O>=.2;Rs(h,{cx:W,cy:se,r:t.poigneeEpais*.75,opacity:ge?1:0}),Rs(p,{x1:W,y1:se,x2:W+(Math.sign(T-I)||1)*t.poignee*O,y2:se,"stroke-width":t.poigneeEpais,opacity:ge?1:0}),u.forEach((V,j)=>{const X=P.lettres[j],G=X.dedans?c:a;V.parentNode!==G&&G.append(V),Rs(V,{transform:`translate(${X.x} ${X.y}) scale(${X.sx} ${X.sy})`,opacity:X.opacite})})}let L=0,E=!1;const k=Fi({step(){L+=1},draw(){const P=L*1e3/Kn-t.premier,S=P<0?-1:P%t.periode,T=S<0||S>=v;T&&E||(E=T,w(T?Ku(b):Poe(b,M,S)))}});return A(),w(Ku(b)),{demarrer(){y(),A(),w(Ku(b)),L=0,E=!0,!Toe()&&!k.running&&k.start()},arreter(){k.stop(),w(Ku(b))}}}const mp="http://www.w3.org/2000/svg",vf=" ",Zr={stats:"carnetStats",films:"carnetFilms",pays:"carnetPays",jour:"carnetJour"},Boe={stats:"Stats",films:"Titres",pays:"Pays",jour:"Vol du jour"},Zu={haut:82,pas:8,rayon:21,coeur:14.5,bord:27,grains:22,largeur:340};let mi=!1,Mf=null,Ol="pixele",Us=null,fa="",TM=null,Y7=()=>{};function ce(e,t,n){const o=document.createElement(e);return t&&(o.className=t),n!==void 0&&(o.textContent=n),o}function Su(e,t,n){const o=document.createElementNS(mp,e);o.setAttribute("class",t);for(const[r,s]of Object.entries(n))o.setAttribute(r,String(s));return o}const Rn=(e,t=0)=>e.toLocaleString("fr-FR",{minimumFractionDigits:t,maximumFractionDigits:t}),Di=(e,t,n)=>`${Rn(e)} ${e>1?n:t}`;function gp(e,t,n){const o=ce("p","carnet-legende");return o.append(ce("b","",t),n),e.append(o),o}const Roe=[["duree","Plus long vol"],["distance","Plus longue distance"],["score","Meilleur score"]];function Foe(e,t){const n=Math.floor(t/60),o=String(t%60).padStart(n?2:1,"0");n&&e.append(String(n),ce("small","","min")),e.append(o,ce("small","","s"))}const $oe=e=>e>=60?`${Math.floor(e/60)} min ${String(e%60).padStart(2,"0")} s`:`${e} s`;function Ioe(){const e=ce("div","carnet-vol"),t={duree:t0(Z9),score:t0("zephyr"),distance:t0(K9)},n=bt.dernierVol;for(const[o,r]of Roe){const s=t[o],i=ce("div","carnet-vol-case");i.append(ce("div","carnet-etq",r));const a=ce("div",s>0?"carnet-grand":"carnet-grand rien");if(s<=0?a.textContent="—":o==="duree"?Foe(a,s):o==="distance"?a.append(Rn(s),ce("small","","m")):a.textContent=Rn(s),i.append(a),s>0&&n){const c=n[o],u=c>=s,f=ce("div",u?"carnet-suite battu":"carnet-suite"),d=ce("div","carnet-jauge");d.setAttribute("aria-hidden","true");const h=ce("i","");h.style.width=`${Math.min(1,c/s)*100}%`,d.append(h);const p=o==="duree"?$oe(c):o==="distance"?`${Rn(c)} m`:Rn(c);f.append(d,ce("div","carnet-dernier",u?"record battu au dernier vol":`dernier vol${vf}: ${p}`)),i.append(f)}e.append(i)}return e}function qoe(){const{n:e,nuls:t}=bt.vols;if(e===0)return null;const n=`sur${vf}${Rn(e)}`,o=t===0?`aucun vol fini à 0 ${n}`:`${Rn(t)} vol${t>1?"s":""} ${n} fini${t>1?"s":""} à 0`;return ce("div","carnet-nuls",o)}function X7(e,t,n=!1){const o=ce("button","carnet-plus");o.type="button",o.dataset.feuille=e,o.setAttribute("aria-label",`Ouvrir : ${t}`);const r=ce("i","carnet-croix");return r.setAttribute("aria-hidden","true"),o.append(r),n&&o.append(ce("span","carnet-etq",t)),o.addEventListener("click",s=>{s.stopPropagation(),e==="pays"&&fa&&(fa="",yp()),DM(e),C("carnetFermer").focus({preventScroll:!0})}),o}function K7(){const e=new Map(sr.map(t=>[t.title,t.year==="—"?"":t.year]));return{titres:bt.reconnus("pixele").filter(t=>e.has(t)),annees:e}}function _oe(e){if(e==="pixele"){const t=K7().titres.length;return["films",t>0?Di(t,"titre","titres"):"titres"]}if(e==="carte"){const t=bt.reconnus("carte").length;return["pays",t>0?Di(t,"pays","pays"):"pays"]}return null}const Ooe=e=>e.gagnes>0?"v":e.joues>0?"t":"n";function Uoe(){const e=ce("div","carnet-liste");for(const t of fl){const n=bt.niveaux(t),o=ce("div",t===Ol?"carnet-jeu ouvert":"carnet-jeu");o.dataset.jeu=t;const r=ce("button","carnet-jeu-nom",Ry[t]);r.type="button",r.setAttribute("aria-pressed",String(t===Ol));const s=n.filter(u=>u.gagnes>0).length;r.setAttribute("aria-label",`${Ry[t]}, ${Di(s,"niveau validé","niveaux validés")} sur ${n.length}`);const i=ce("span","carnet-jeu-tete");i.append(r);const a=_oe(t);a&&i.append(X7(a[0],a[1]));const c=ce("span","carnet-pts");c.setAttribute("aria-hidden","true");for(const u of n)c.append(ce("i",Ooe(u)));o.append(i,c),o.addEventListener("click",()=>joe(t)),e.append(o)}return e}function Noe(e,t){const{haut:n,rayon:o,bord:r}=Zu,s=2*Math.PI*o,i=t/e.length,a=u=>[(u+.5)*i,n-o-4-u*Zu.pas],c=document.createElementNS(mp,"svg");c.setAttribute("viewBox",`0 0 ${t} ${n}`),c.setAttribute("role","img"),c.setAttribute("aria-label","Les cinq niveaux");for(let u=0;u+1<e.length;u++){const[f,d]=a(u),[h,p]=a(u+1),m=Math.hypot(h-f,p-d),g=(h-f)/m,y=(p-d)/m,b=(e[u]?.gagnes??0)>0&&(e[u+1]?.gagnes??0)>0;c.append(Su("line",b?"carnet-lien fait":"carnet-lien",{x1:f+g*r,y1:d+y*r,x2:h-g*r,y2:p-y*r}))}return e.forEach((u,f)=>{const[d,h]=a(f);if(u.joues===0)c.append(Su("circle","carnet-piste jamais",{cx:d,cy:h,r:o,"stroke-dasharray":`0.1 ${s/Zu.grains-.1}`}));else{const m=u.gagnes>0;c.append(Su("circle",m?"carnet-piste valide":"carnet-piste",{cx:d,cy:h,r:o})),m&&c.append(Su("circle","carnet-coeur",{cx:d,cy:h,r:Zu.coeur}))}const p=Su("text",u.gagnes>0?"carnet-chiffre":"carnet-chiffre gris",{x:d,y:h+.5});p.textContent=String(f+1),c.append(p)}),c}function Z7(){const e=D("carnetMontee");e&&(ie(e),e.append(Noe(bt.niveaux(Ol),e.clientWidth||Zu.largeur)))}const Pu=e=>`moy. ${Rn(e/1e3,1)}${vf}s`,Qoe={pixele:Pu,memoire:Pu,carte:Pu,compte:Pu,pansophie:Pu,code:e=>`${Rn(e,1)} ${e<2?"essai":"essais"}`,parfait:e=>`±${vf}${Rn(e/1e3,2)}${vf}s`};function eT(){const e=C("carnetDetail");ie(e);const t=ce("div","carnet-anneaux");t.id="carnetMontee";const n=ce("div","carnet-chiffres");for(const o of bt.niveaux(Ol)){const r=ce("div","carnet-chiffre-niveau");o.gagnes>0&&(r.append(ce("span","",Di(o.joues,"joué","joués")),ce("span","",Di(o.gagnes,"validé","validés"))),o.moyenne!==null&&r.append(ce("b","",Qoe[Ol](o.moyenne)))),n.append(r)}e.append(t,n),Z7()}function joe(e){Ol=e;for(const t of Xn(".carnet-jeu",C(Zr.stats))){const n=t.dataset.jeu===e;t.classList.toggle("ouvert",n),t.querySelector(".carnet-jeu-nom")?.setAttribute("aria-pressed",String(n))}eT()}function Goe(){const e=C(Zr.stats);ie(e);const t=ce("div","carnet-sous-vol"),n=qoe();n&&t.append(n),t.append(X7("jour","vol du jour",!0));const o=ce("div","carnet-tete-vol");o.append(Ioe(),t);const r=ce("div","carnet-jeux"),s=ce("div","carnet-detail");s.id="carnetDetail",r.append(Uoe(),s),e.append(o,r),eT()}function zoe(){const e=C(Zr.films);ie(e);const{titres:t,annees:n}=K7();if(t.length===0){gp(e,"Aucun titre",` reconnu sur ${Rn(sr.length)}`),e.append(ce("p","carnet-vide","Les titres reconnus dans Oracle s’écrivent ici."));return}gp(e,Di(t.length,"titre","titres"),`${t.length>1?" reconnus":" reconnu"} sur ${Rn(sr.length)}`);const o=ce("div","carnet-films");for(const r of t.slice().reverse()){const s=ce("div","carnet-film");s.append(ce("span","carnet-titre",r),ce("span","carnet-an",n.get(r))),o.append(s)}e.append(o)}function Voe(e){const t=qP(e),[n,o,r,s]=t.vb,i=Math.max(r,s),a=document.createElementNS(mp,"svg");a.setAttribute("viewBox",`${n+r/2-i/2} ${o+s/2-i/2} ${i} ${i}`),a.setAttribute("aria-hidden","true");const c=document.createElementNS(mp,"path");return c.setAttribute("d",t.d),a.append(c),a}function yp(){const e=C(Zr.pays);ie(e);const t=new Set(bt.reconnus("carte")),n=Us?Us.filter(i=>t.has(i.fr)).length:t.size,o=Us?` sur ${Rn(Us.length)}`:"",r=n>0?gp(e,Di(n,"pays","pays"),`${n>1?" reconnus":" reconnu"}${o}`):gp(e,"Aucun pays",` reconnu${o}`);if(fa&&t.has(fa)&&r.append(` · ${fa}`),!Us)return;const s=ce("div","carnet-pays carnet-corps");for(const i of Us){if(!t.has(i.fr)){const c=ce("div","carnet-case");c.append(ce("span","carnet-point")),s.append(c);continue}const a=ce("button","carnet-case");a.type="button",a.setAttribute("aria-label",i.fr),a.append(Voe(i)),a.addEventListener("click",()=>{fa=i.fr;const c=e.scrollTop;yp(),e.scrollTop=c}),s.append(a)}e.append(s)}function Joe(){const e=C(Zr.jour);ie(e);const t=ce("div","carnet-jour"),n=si.resultat(),o=ce("div","carnet-ligne");n.essais===0?o.append(ce("span","","pas encore volé aujourd’hui")):o.append(n.meilleur>0?`Meilleur du jour ${Rn(n.meilleur)}`:"Aucun vol fini",ce("span","",` · ${Di(n.essais,"essai","essais")}`));const r=ce("button","btn carnet-voler","Voler");r.type="button",r.addEventListener("click",()=>{bp(),si.armer(),Y7()}),t.append(ce("div","carnet-date",new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})),o,r),e.append(t)}function DM(e,t=!0){const n=Zr[e??"stats"],o=Zr[Mf??"stats"],r=C(n);if(!(n===o&&r.classList.contains("ouverte"))){C("carnet").style.setProperty("--sens",e?"1":"-1");for(const s of Object.values(Zr)){const i=C(s);i.classList.toggle("part",t&&s===o&&s!==n),s!==n&&i.classList.remove("ouverte")}t&&r.offsetWidth,r.classList.add("ouverte"),r.scrollTop=0,Mf=e,C("carnetTitre").textContent=Boe[e??"stats"]}}function r6(){const e=Mf;e&&(DM(null),C(Zr.stats).querySelector(`.carnet-plus[data-feuille="${e}"]`)?.focus({preventScroll:!0}))}function Woe(){return mi}function BM(e){boe(e,performance.now()),D("accueilCarnet")?.classList.toggle("on",e)}function Hoe(){const e=D("carnet");mi||!e||(mi=!0,fa="",Goe(),zoe(),yp(),Joe(),Us||IP().then(t=>{Us=t,mi&&yp()},()=>{}),DM(null,!1),e.classList.add("ouvert"),e.setAttribute("aria-hidden","false"),TM?.demarrer(),D("home")?.classList.add("feuillete"),e.focus({preventScroll:!0}))}function bp(e=!1){if(!mi)return;mi=!1;const t=D("carnet");t?.classList.remove("ouvert"),t?.setAttribute("aria-hidden","true"),D("home")?.classList.remove("feuillete"),TM?.arreter(),xoe(),e&&D("accueilCarnet")?.focus({preventScroll:!0})}function Yoe(e){Y7=e;const t=C("accueilCarnet");t.addEventListener("click",n=>{n.stopPropagation(),t.classList.contains("on")&&Hoe()}),TM=Doe(C("carnetFermer")),C("carnetFermer").addEventListener("click",()=>{Mf?r6():bp(!0)}),window.addEventListener("resize",()=>{mi&&Z7()}),er(n=>!mi||n.key!=="Escape"?!1:(Mf?r6():bp(!0),!0),{section:"home",priority:1})}const eh={fenetre:450,appui:120,lent:400};function s6(e){let t=0,n=0;for(const o of e)t+=o.p.pitch,n+=o.p.roll;return{pitch:t/e.length,roll:n/e.length}}class Xoe{ecart={pitch:0,roll:0};mesures=[];lent=null;dernier=null;ajouter(t,n){const o=this.dernier===null?0:Math.max(0,Math.min(100,n-this.dernier));for(this.dernier=n,this.mesures.push({t:n,p:t});this.mesures.length>1&&n-this.mesures[0].t>eh.fenetre*2;)this.mesures.shift();const r=this.lent===null?1:1-Math.exp(-o/eh.lent);this.lent=this.lent?{pitch:this.lent.pitch+(t.pitch-this.lent.pitch)*r,roll:this.lent.roll+(t.roll-this.lent.roll)*r}:{...t},this.ecart={pitch:t.pitch-this.lent.pitch,roll:t.roll-this.lent.roll}}reference(t){const n=this.mesures.filter(r=>r.t<=t),o=n.filter(r=>r.t>=t-eh.fenetre&&r.t<=t-eh.appui);return o.length?s6(o):n.length?s6(n):null}}const Ih=3e3,tT=1.2,Sb=60,Fs=20,qr=.75,wf=42*qr,nT=23*qr;function Koe(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Zoe=(()=>{const e=Koe(7),t=[],n=6;let o=[];const r=()=>{if(o.length===0){o=Array.from({length:n},(s,i)=>i);for(let s=n-1;s>0;s--){const i=Math.floor(e()*(s+1));[o[s],o[i]]=[o[i]??0,o[s]??0]}}return((o.pop()??0)+e())/n};for(let s=40;s<Ih-20;){const i=e();let a=0;if(i<.14)t.push({t:"gate",x:s,y:.3+e()*.4,gap:50+e()*40}),a=wf/qr;else if(i<.4)t.push({t:"dot",x:s,y:r(),s:(9+e()*14)*qr});else if(i<.6)t.push({t:"square",x:s,y:r(),s:(9+e()*14)*qr});else if(i<.8)t.push({t:"diamond",x:s,y:r(),s:(9+e()*14)*qr});else{const c=(25+e()*33)*qr,u=(9+e()*9)*qr;t.push(e()<.5?{t:"bar",x:s,y:r(),w:c,h:u}:{t:"bar",x:s,y:r(),w:u,h:c})}s+=32+e()*30+a}return t})();function ere(e,t){return((e.x-t)%Ih+Ih)%Ih-Sb}function oT(e,t){const n=[];for(const o of Zoe){const r=ere(o,e);r<-Sb||r>t+Sb||n.push({...o,x:r})}return n}function i6(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function a6(e,t,n,o){for(const r of oT(o,t)){const s=r.x,i=r.y*n;if(r.t==="gate"){const a=r.gap/2+nT;e.fillStyle=Ye;for(const c of[-1,1])e.beginPath(),e.moveTo(s,i+c*a),e.lineTo(s+wf,i+c*a),e.lineTo(s+wf/2,i+c*r.gap/2),e.closePath(),e.fill()}else{if(e.fillStyle=J,r.t==="dot")e.beginPath(),e.arc(s,i,r.s/2,0,7);else if(r.t==="square")i6(e,s-r.s/2,i-r.s/2,r.s,r.s,4*qr);else if(r.t==="diamond"){const a=r.s*.62;e.beginPath(),e.moveTo(s,i-a),e.lineTo(s+a,i),e.lineTo(s,i+a),e.lineTo(s-a,i),e.closePath()}else r.t==="bar"&&i6(e,s-r.w/2,i-r.h/2,r.w,r.h,Math.min(r.w,r.h)/2);e.fill()}}}const gc=.5;class tre{constructor(t){this.cv=t}dessiner(t,n,o,r,s,i="droit"){if(this.cv.style.opacity=String(s),s<=.005||t<=0||n<=0)return;const a=this.cv.getContext("2d");if(!a)return;const c=Math.ceil((t+2*Fs)*gc),u=Math.ceil((n+2*Fs)*gc);(this.cv.width!==c||this.cv.height!==u)&&(this.cv.width=c,this.cv.height=u),a.setTransform(gc,0,0,gc,Fs*gc,Fs*gc),a.globalAlpha=1,a.clearRect(-Fs,-Fs,t+2*Fs,n+2*Fs),!(r<=.005)&&(a.globalAlpha=r,i==="couche"?(a.transform(0,1,-1,0,t,0),a6(a,n,t,o)):a6(a,t,n,o),a.globalAlpha=1)}cacher(){this.cv.style.opacity="0"}}const Oe=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ul=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Nl=e=>{const t=Math.max(0,Math.min(1,e));return t<.5?4*t*t*t:1-(-2*t+2)**3/2},nre=e=>{const t=Math.max(0,Math.min(1,e))-1;return 1+2.2*t*t*t+1.2*t*t};function rT(){return{dx:0,dy:0,saut:0,sx:1,sy:1,rot:0,queue:0,ouv:1,peur:0,regard:[1,0],rieur:!1}}const ho={descente:56,remontee:38,pose:40},xd=(()=>{let e=0;const t={};for(const n of Object.keys(ho))t[n]=e,e+=ho[n];return t.fin=e,t})(),ore=xd.fin,c6=440,l6=22,rre=.82;function sT(e,t){const n=xd,o=-t*rre;if(e<n.remontee){const r=e/ho.descente;return c6+(o-c6)*Math.sin(Math.PI/2*r)}if(e<n.pose){const r=(e-n.remontee)/ho.remontee;return o+(l6-o)*Nl(r)}if(e<n.fin){const r=(e-n.pose)/ho.pose;return l6*(1-Nl(r))-5*Math.sin(Math.PI*r)*(1-r)}return 0}function sre(e,t){const n=rT(),o=xd;if(n.saut=sT(e,t),e<o.remontee){const r=e/ho.descente,s=Oe((r-.45)/.55);n.rot=.18*(1-s)-.3*s,n.sy=1+.1*(1-s)-.04*s,n.sx=1-.05*(1-s)+.06*s,n.peur=.35*(1-s),n.regard=s<.5?[.3,1]:[.6,-.6],n.queue=(1.2+2*s)*Math.sin(e*(.45+.35*s))}else if(e<o.pose){const r=(e-o.remontee)/ho.remontee,s=Math.sin(Math.PI*r);n.rot=-.3+.3*Oe(r),n.sy=.96+.04*Oe(r/.3)+.08*s,n.sx=2-n.sy,n.regard=r<.6?[.5,-.8]:[.8,.3],n.queue=1.6*Math.sin(e*.5)*(1-r)+.6*Math.sin(e*.2)}else if(e<o.fin){const r=(e-o.pose)/ho.pose,s=1-Oe(r);n.rot=.06*Math.sin(r*Math.PI*2)*s,n.sy=1+.04*Math.sin(Math.PI*r)*s,n.sx=2-n.sy,n.regard=r<.5?[.8,.3]:[1,0],n.queue=.6*Math.sin(e*.2)*s}return n}function ire(e,t){const n=xd,o=[],r=sT(e,t);if(e<n.pose){const s=1/(1+Math.max(0,r+t)/70),i=e<n.remontee?Oe(e/ho.descente*1.6):1-Oe((e-n.remontee)/ho.remontee*1.6);o.push([t,s,i])}if(e>=n.remontee){const s=(e-n.remontee)/(ho.remontee+ho.pose);o.push([0,1/(1+Math.max(0,r)/70),Oe((s-.4)/.6)])}return o}const yc=[[0,[1,0]],[50,[.3,-1]],[118,[1,.35]],[180,[-.8,.2]],[232,[.5,1]],[290,[1,-.3]],[345,[.35,.25]]];function are(e){const t=(e%400+400)%400;let n=0;for(;n+1<yc.length&&yc[n+1][0]<=t;)n++;const o=yc[(n+yc.length-1)%yc.length][1],[r,s]=yc[n],i=Oe((t-r)/6);return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i]}function u6(e){return e>=0&&e<9?Math.abs(e-4.5)/4.5:1}const Pb=170,iT=300,qh=34;function cre(e,t){const n=Math.sin(e*2*Math.PI/80),o={dx:0,dy:3.5*Math.sin(e*2*Math.PI/156),saut:0,sx:1+.025*n,sy:1-.025*n,rot:.06*Math.sin(e*2*Math.PI/222+1)-.06*Math.sin(1),queue:.9*Math.sin(e*.11)*(.55+.45*Math.sin(e*.013)),ouv:Math.min(u6(e%197),u6(e%431-14)),peur:0,regard:are(e),rieur:!1};if(t&&e>=Pb){const r=(e-Pb)%iT;if(r<10){const s=Oe(r/10);o.sy*=1-.16*s,o.sx*=1+.1*s}else if(r<qh){const s=(r-10)/24,i=Math.cos(Math.PI*s);o.saut=96*s*(1-s),o.sy*=1+.12*i,o.sx*=1-.06*i,o.rot-=.14*Math.sin(Math.PI*s),o.regard=[.6,-.6]}else if(r<qh+10){const s=Math.sin(Math.PI*(r-qh)/10);o.sy*=1-.14*s,o.sx*=1+.1*s}}return o}const Cn={trace:24,fleche:30,flecheTrace:16,rotation:62,rotationDuree:34,flecheFin:112,rappel:162,rappelPeriode:110},RM=Math.PI/2;function lre(e){return-RM*nre((e-Cn.rotation)/Cn.rotationDuree)}const ure=!1;function aT(e,t){return 0}function fre(e){const t=(n,o)=>({k:Ul(n/Cn.flecheTrace),alpha:1-Oe((n-o)/14)});if(e>=Cn.fleche&&e<Cn.flecheFin+14)return t(e-Cn.fleche,Cn.flecheFin-Cn.fleche);if(e>=Cn.rappel){const n=(e-Cn.rappel)%Cn.rappelPeriode;if(n<56)return t(n,42)}return{k:0,alpha:0}}function cT(e){return e===270||e===-90?1:-1}const Ji={toursMax:1,oiseau:1,dureeMin:54,dureeMax:84,freinage:3};function lT(e,t=Math.random){const n=()=>({tours:Math.min(Ji.toursMax,Math.floor(t()*(Ji.toursMax+1)))+.25,duree:Math.round(Ji.dureeMin+t()*(Ji.dureeMax-Ji.dureeMin))});return{oiseau:{...n(),tours:Ji.oiseau},lettres:Array.from({length:e},n)}}function dre(e){return 1-(1-Math.max(0,Math.min(1,e)))**Ji.freinage}function uT(e,t,n=.25){return t*n*4*RM*(1-dre(e))}const fT={ecart:5};function hre(e){return Math.max(0,...e.lettres.map((t,n)=>n*fT.ecart+t.duree))}function pre(e,t,n,o){return uT((t-e*fT.ecart)/o.duree,n,o.tours)}const Tb=34;function mre(e,t,n){return(e+t*RM)*(1-Nl(n/Tb))}const gre=34;function yre(e,t,n){if(!(n||!(t>=0&&t<gre))){if(t<7){const o=Ul(t/7);e.sy*=1-.22*o,e.sx*=1+.14*o}else if(t<24){const o=(t-7)/17;e.saut+=72*o*(1-o),e.sy*=1+.1*Math.cos(Math.PI*o)}else{const o=Math.sin(Math.PI*(t-24)/10);e.sy*=1-.1*o,e.sx*=1+.07*o}t>=3&&t<30&&(e.rieur=!0)}}const xp=60;function bre(e){return e===null||e<=0?1:1-2*Oe((e-10)/35)}function FM(e,t){return t.h>0?e.h/t.h:1}function xre(e,t,n,o){const r=FM(t,n),s=o>0,i=d=>(d-t.w/2)/r+n.w/2,a=d=>(d-t.h/2)/r+n.h/2,c=d=>s?t.w-d:d,u=d=>s?t.h-d:d,f=[];for(const d of oT(e,t.w)){const h=d.y*t.h;if(d.t==="gate"){const p=s?c(d.x+wf):d.x;f.push({t:"gate",x:i(p),w:wf/r,cy:a(u(h)),gap:d.gap/r,half:(d.gap/2+nT)/r,scored:!1,flash:0})}else d.t==="bar"?f.push({t:"bar",x:i(c(d.x)),y:a(u(h)),w:d.w/r,h:d.h/r}):f.push({t:d.t,x:i(c(d.x)),y:a(u(h)),s:d.s/r})}return f}function vre(e,t){return tT/FM(e,t)}function Mre(e,t,n){const o=FM(t,n),r=(s,i)=>s+(i-s)*e;return{echelle:r(o,1),cx:r(t.w/2,n.x+n.w/2),cy:r(t.h/2,n.y+n.h/2)}}function wre(e){return Nl(e/xp)}function Are(e){return Oe((e-xp*.4)/(xp*.6))}const Et={entre:.3,touche:2.8,cote:1,ecart:40,battements:4,ailes:38,freinage:45,balance:10,maladresse:1};function dT(){const e=Et.touche-Et.entre,t=Et.touche,n=t+.32,o=n+.3,r=o+.38;return{entre:Et.entre,plane:Et.entre+e*.38,freine:Et.entre+e*.68,touche:t,saut:n,reTouche:o,repos:r,fin:r+.4}}const hT=(22.4-12)/24,eo=(e,t,n)=>{const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)};function G2(e,t){const n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let o=0;for(;e[o+1][0]<t;)o++;const r=p=>p===0||p===n-1?0:(e[p+1][1]-e[p-1][1])/(e[p+1][0]-e[p-1][0]),[s,i]=e[o],[a,c]=e[o+1],u=a-s,f=(t-s)/u,d=f*f,h=d*f;return i*(2*h-3*d+1)+r(o)*u*(h-2*d+f)+c*(-2*h+3*d)+r(o+1)*u*(h-d)}function th(e,t){const n=e.length-1,o=Math.max(0,Math.min(1,t))*n,r=Math.min(n-1,Math.floor(o)),s=o-r,i=h=>e[Math.max(0,Math.min(n,h))],[a,c,u,f]=[i(r-1),i(r),i(r+1),i(r+2)],d=h=>.5*(2*c[h]+(-a[h]+u[h])*s+(2*a[h]-5*c[h]+4*u[h]-f[h])*s*s+(-a[h]+3*c[h]-3*u[h]+f[h])*s*s*s);return[d(0),d(1)]}function f6(e){const t=Et.cote,n=e.taille/2,o=e.cible.x,r=Math.max(e.nom.droite+n+10,o+140),s=Math.max(n+4,Math.min(e.w-n-4,r)),i=t>0?e.oiseau.droite+Et.ecart+n:e.oiseau.gauche-Et.ecart-n,a={x:e.cible.x+8*Et.maladresse*t,y:e.cible.y};return{aCote:a,cles:[[s+6*t,-e.taille],[s,e.nom.haut+15],[i+18*t,e.oiseau.haut-10],[i,(e.oiseau.haut+e.oiseau.bas)/2+25],[o+(i-o)*.5,Math.max(e.oiseau.bas+10,a.y-34)],[a.x,a.y]]}}function Cre(e){return[[e.entre,Et.battements],[e.plane-.06,Et.battements],[e.plane+.06,1.4],[e.freine-.06,1.4],[e.freine+.06,4.4],[e.touche,4.4],[e.touche+.1,3.4],[e.saut+.1,3.4],[e.reTouche,3],[e.repos,1]]}function kre(e){return[[e.entre,Et.ailes],[e.plane-.06,Et.ailes],[e.plane+.1,2],[e.freine-.06,2],[e.freine+.08,Et.freinage],[e.touche-.02,0],[e.touche+.08,0],[e.saut-.04,0],[e.saut+.04,24],[e.reTouche-.04,20],[e.reTouche+.08,0]]}function Lre(e){return[[e.entre,10],[e.plane-.06,10],[e.plane+.12,22],[e.freine-.06,20],[e.freine+.08,18],[e.touche-.02,16],[e.touche+.07,-8],[e.touche+.22,3],[e.saut-.04,3],[e.saut+.06,14],[e.reTouche-.02,12],[e.reTouche+.07,-5],[e.reTouche+.22,2],[e.repos,0]]}const bc=1/240;class Ere{constructor(t){this.scene=t}horaire=dT();signature="";phases=[];parcours=[];longueurs=[];ficelle=new _7;relayee=!1;get k(){return this.scene.taille/48}attache(t){const n=this.etat(Math.max(t,this.horaire.entre));return{x:n.x,y:n.y+hT*this.scene.taille}}avancerFicelle(t){const n=this.horaire;t<n.entre||this.ficelle.avancer(Math.min(t,n.fin),o=>this.attache(o),this.k)}relaisFicelle(){return this.relayee||this.ficelle.vide?null:(this.relayee=!0,this.avancerFicelle(this.horaire.fin),this.ficelle.relatifs(this.attache(this.horaire.fin),this.k))}table(){const t=JSON.stringify(this.scene);if(t===this.signature)return;this.signature=t;const n=this.horaire,o=Cre(n),r=Math.ceil((n.fin-n.entre)/bc)+2,s=[],i=[];let a=0,c=0;for(let m=0;m<r;m++){const g=n.entre+m*bc;s.push(a),i.push(c);const y=Math.max(0,-Math.cos(a));let b=0;g<n.plane?b=1+.55*y:g<n.freine?b=1-.25*eo(n.plane,n.freine,g):g<n.touche&&(b=.75*Math.pow(1-(g-n.freine)/(n.touche-n.freine),.9)*(1-.6*y)),c+=b*bc,a+=2*Math.PI*G2(o,g)*bc}const u=i[Math.round((n.touche-n.entre)/bc)]||1;this.phases=s,this.parcours=i.map(m=>Math.min(1,m/u));const{cles:f}=f6(this.scene),d=[0];let h=th(f,0);for(let m=1;m<=400;m++){const g=th(f,m/400);d.push(d[m-1]+Math.hypot(g[0]-h[0],g[1]-h[1])),h=g}const p=d[400]||1;this.longueurs=d.map(m=>m/p)}parametre(t){const n=this.longueurs;if(t<=0)return 0;if(t>=1)return 1;let o=0,r=n.length-1;for(;r-o>1;){const i=o+r>>1;n[i]<t?o=i:r=i}const s=(t-n[o])/(n[r]-n[o]||1);return(o+s)/(n.length-1)}lire(t,n){const o=(n-this.horaire.entre)/bc;if(o<=0)return t[0]??0;const r=Math.min(t.length-2,Math.floor(o)),s=o-r;return t[r]+(t[r+1]-t[r])*s}etat(t){const n=this.horaire;if(t<n.entre)return null;this.table();const o=this.scene,{cles:r,aCote:s}=f6(o),i=Et.maladresse,a=(t-n.entre)/(n.touche-n.entre),c=a>=1?1:this.parametre(this.lire(this.parcours,t));let[u,f]=th(r,c);const d=th(r,Math.min(1,c+.01))[0]-u,h=this.lire(this.phases,t);let p=G2(kre(n),t);t>n.freine+.08&&t<n.touche&&(p=Et.freinage*Math.pow(1-(t-n.freine)/(n.touche-n.freine),.9));let m=G2(Lre(n),t)+p*Math.sin(h);const g=i*26*eo(n.touche-.02,n.touche+.06,t)*(1-eo(n.saut-.14,n.saut-.02,t));let y=m+g,b=0,M=1,v=1;if(a<1){const A=.18-.1*eo(n.freine-.05,n.freine+.15,t);f+=A*p*Math.sin(h),b=Math.max(-8,Math.min(8,d*2))*(1-eo(n.freine-.1,n.freine+.1,t)),b+=-13*eo(n.freine-.06,n.freine+.2,t)*(1-eo(n.touche-.1,n.touche,t));const w=eo(n.plane-.05,n.plane+.15,t)*(1-eo(n.freine-.15,n.freine,t))*eo(o.nom.bas+20,o.nom.bas+110,f),L=2*Math.PI*(t-n.plane)/1.4;u+=Et.balance*Math.sin(L)*w,b+=7*Math.cos(L)*w,y+=5*Math.cos(L)*w,m-=5*Math.cos(L)*w}else{const A=(k,P)=>t>=k?P*Math.exp(-(t-k)/.08)*Math.cos((t-k)*30):0,w=A(n.touche,.14)+A(n.reTouche,.08);v=1-w,M=1+.6*w;const L=(k,P,S)=>t>=k?P*Math.exp(-(t-k)/.28)*Math.sin((t-k)*S):0;if(b=L(n.touche,-11*i,13)+L(n.reTouche,Et.cote*4*i,15),t<n.saut)u=s.x,f=s.y;else if(t<n.reTouche){const k=(t-n.saut)/(n.reTouche-n.saut);u=s.x+(o.cible.x-s.x)*k*k*(3-2*k),f=o.cible.y-9*i*4*k*(1-k)}else u=o.cible.x,f=o.cible.y;const E=eo(n.repos,n.fin,t);b*=1-E,M=1+(M-1)*(1-E),v=1+(v-1)*(1-E)}if(y=Math.max(-35,Math.min(70,y)),m=Math.max(-35,Math.min(70,m)),t>=n.repos){const A=eo(n.repos,n.fin,t);y*=1-A,m*=1-A}return{x:u,y:f,rot:b,ex:M,ey:v,aG:y,aD:m,fini:t>=n.fin}}}let d6=null;function Sre(){return typeof Path2D>"u"?null:(d6??=coe.map(e=>new Path2D(e)),d6)}let xc=null;function Pre(e){return xc??=document.createElement("canvas"),(xc.width!==e.width||xc.height!==e.height)&&(xc.width=e.width,xc.height=e.height),xc.getContext("2d")}function Tre(e,t,n,o,r){const s=Sre();if(!s||t.fini)return;const i=Pre(e.canvas);if(!i)return;const a=n/24,c=o/a,u=A=>{A.strokeStyle=r,A.fillStyle=r,A.lineCap="round",A.lineJoin="round",A.translate(t.x,t.y+hT*n),A.rotate(t.rot*Math.PI/180),A.scale(t.ex*a,t.ey*a),A.translate(-12,-22.4)},f=e.getTransform(),d=1.3*n*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)),h=f.a*t.x+f.c*t.y+f.e,p=f.b*t.x+f.d*t.y+f.f,m=Math.max(0,Math.floor(h-d)),g=Math.max(0,Math.floor(p-d)),y=Math.min(i.canvas.width,Math.ceil(h+d))-m,b=Math.min(i.canvas.height,Math.ceil(p+d))-g;if(y<=0||b<=0)return;i.setTransform(1,0,0,1,0,0),i.clearRect(m,g,y,b),i.setTransform(f),i.save(),u(i);const M=z7(t.aG,t.aD);for(const A of M.pages)i.lineWidth=c*A.k,i.stroke(new Path2D(Gr(A.pts,A.ferme)));i.lineWidth=c*so.tranche,i.stroke(new Path2D(Gr(aoe))),i.globalCompositeOperation="destination-out";const v=new Path2D(Gr(M.gomme,!0));i.lineWidth=c+2*Qc.marge,i.fill(v),i.stroke(v),i.restore(),i.globalCompositeOperation="source-over",e.save(),e.setTransform(1,0,0,1,0,0),e.drawImage(i.canvas,m,g,y,b,m,g,y,b),e.restore(),e.save(),u(e),e.lineWidth=c*so.ecrit;for(const A of M.ecrits)e.stroke(new Path2D(Gr(A.pts)));for(const A of M.bords)e.fill(new Path2D(Gr(V7(A,c,c*so.ecrit),!0)));e.translate(0,Qc.descente),e.lineWidth=c;for(const A of s)e.stroke(A);e.restore()}const ao={texte:"ZÉPHYR",taille:46,esp:.34,poids:200},Dre='system-ui, -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif',Bre=44,pT=30,mT=34,gT=9;(ao.texte.length-1)*gT+pT+mT;function Rre(e,t){return`${e.poids} ${t}px ${Dre}`}function yT(e,t,n){e.font=Rre(t,n);let o=0;for(const r of t.texte)o+=e.measureText(r).width;return o+t.esp*n*(t.texte.length-1)}function h6(e,t,n,o,r){const s=yT(e,n,o);let i=t-s/2,a=0;for(const c of n.texte){const u=e.measureText(c).width;if(a===r)return{x:i,w:u};i+=u+n.esp*o,a++}return{x:i,w:0}}function p6(e,t,n,o,r,s,i,a){if(i<=.005)return;const c=yT(e,o,r);let u=t-c/2;e.save(),e.textBaseline="alphabetic",e.textAlign="left",e.lineJoin="round",e.lineCap="round";let f=0;for(const d of o.texte){const h=s-f*gT,p=Math.max(0,Math.min(1,h/Bre)),m=Math.max(0,Math.min(1,(h-pT)/mT)),g=m*m*(3-2*m),y=e.measureText(d).width,b=a?.(f)??0,M=u,v=()=>{p>0&&g<1&&(e.setLineDash([p*r*5,9999]),e.globalAlpha=i*(1-g)*.9,e.strokeStyle=J,e.lineWidth=.7,e.strokeText(d,M,n)),g>0&&(e.setLineDash([]),e.globalAlpha=i*g,e.fillStyle=J,e.fillText(d,M,n))};if(e.save(),b!==0){const A=r*.36;e.translate(u+y/2,n-A),e.rotate(b),e.translate(-(u+y/2),-(n-A))}v(),e.restore(),u+=y+o.esp*r,f++}e.restore()}const zr=3,Af=20,m6=Af+xd.remontee,Ql=Af+ore,z2=dT().fin*60,bT=Ql-30,Fre=12,$re=72,xT=60,Ire=40,qre=90,Ne={elan:12,pose:58,titre:[2,40],titreReel:28,voile:[10,50],cadre:[34,78],bande:46,fin:80};let gi=null,Lr=null,Db=null,vT=0,ae=0,ve="repos",De=!1,vp=0;const Rt=1/0;let jl=Rt,Gl=Rt,Zo=Rt,C0=-1,Mp=0,MT=Math.random,Ca=lT([...ao.texte].length,MT),Cf=0,wp=0,V2=null,Vo=Rt,Fm=Rt,vd=Rt,Md=Rt,Ap=Rt,$m=!1,Cp=null,Nn=null,yi=null,po=null,$o={x:0,y:0},kf=!1,Lf=!1,jn=null,k0=!1,mo=!1,$M=Rt,Im=0,_h=1,Bb=0,L0=null,Ef=!1,bi=null,Sf=!1;function hs(){return typeof matchMedia=="function"&&matchMedia(If).matches}function _re(){if(!mo)return null;if(bi)return bi.hautCadre;const e=document.querySelector("#taw .g-cadre")?.getBoundingClientRect();return e&&e.height>0?e.top:null}const Ore=56;function yn(){const e=Lr?.width??0,t=Lr?.height??0,n=t>e,o=t/2,r=_re();return{w:e,h:t,cx:e/2,cy:o,port:n,titreY:r!==null?r+Ore:Math.max(46,o-(n?180:150)),titreEch:!n&&t<500?.82:1,texteY:o+(n?150:112),sous:n?104:102}}function wT(e){return e.h/2-11*zr-(e.port?56:22)}function AT(e){const t=D("accueilCarnet")?.querySelector("svg");if(!Lr||!t)return null;const n=Lr.ctx,o=ao.taille*e.titreEch,r=h6(n,e.cx,ao,o,0),s=h6(n,e.cx,ao,o,[...ao.texte].length-1),i=n.measureText("Z").actualBoundingBoxAscent||o*.72,a=t.getBoundingClientRect(),c=D("accueilCanvas")?.getBoundingClientRect()??{left:0,top:0},u=11*zr;return{nom:{gauche:r.x,droite:s.x+s.w,haut:e.titreY-i,bas:e.titreY},oiseau:{gauche:e.cx-u,droite:e.cx+u,haut:e.cy-u,bas:e.cy+u},cible:{x:a.left+a.width/2-c.left,y:a.top+a.height/2-c.top},taille:a.width||48,w:e.w}}function g6(e,t){if(!De&&e<Af)return null;let n=t.cx,o=t.cy,r=zr,s;De?s=rT():e<Ql?s=sre(e-Af,wT(t)):s=cre(e-Ql,ve==="repos"),n+=s.dx,De||yre(s,e-jl,hs());let i=0;if(e>=Gl&&e<Zo){const h=e-Gl;i=aT();const p=(h-Cn.rotation)/Cn.rotationDuree;!De&&p>0&&p<1&&(s.regard=[.3,.9])}const a=e-Zo;if(a>=0&&!De&&ure){i=mre(Mp,C0,a);const h=Math.abs(Mp+C0*(Math.PI/2));if(h>.1&&a<Tb){const p=a/Tb;s.saut+=26*(h/Math.PI)*Math.sin(Math.PI*p),s.peur=Math.max(s.peur,.4*(1-Oe(p*1.4)))}}else if(a>=0&&!De&&a<Ca.oiseau.duree){const h=a/Ca.oiseau.duree;i=uT(h,C0,Ca.oiseau.tours),s.ouv=Math.min(s.ouv,.25+.75*Oe((h-.75)/.25))}ve==="calibre"&&e>=Vo&&(n+=$o.x,o+=$o.y,s.regard=[.45,.3],s.peur=Math.max(s.peur,.25*Math.min(1,Math.hypot($o.x,$o.y)/12)));const c=e-vd;!De&&c>=0&&c<xT&&(c<14?s.rot+=.3*Math.sin(Math.PI*c/14):c<26&&(s.rot+=.18*Math.sin(Math.PI*(c-14)/12)),c>=2&&c<30&&(s.rieur=!0));let u=1;const f=e-Md;if(f>=0&&Nn)if(f<Ne.elan){const h=Oe(f/Ne.elan);s.sy*=1-.16*h,s.sx*=1+.1*h,s.rot-=.1*h,s.regard=[1,0]}else{const h=Math.min(1,(f-Ne.elan)/(Ne.pose-Ne.elan)),p=Nl(h);n=Nn.de.x+(Nn.vers.x-Nn.de.x)*p,o=Nn.de.y+(Nn.vers.y-Nn.de.y)*p,r=zr+(1-zr)*p,s.saut=34*Math.sin(Math.PI*h)*(1-h*.3),s.dy*=1-h,s.rot=-.18*Math.sin(Math.PI*h)+s.rot*(1-h),s.regard=[1,0],s.sx=1+.12*Math.sin(Math.PI*h),s.sy=1-.08*Math.sin(Math.PI*h),s.queue*=1-h,s.peur=0,s.ouv=1,u=1-Oe(h*2)}let d=o+s.dy*(r/zr)-s.saut*(r/zr)+10*r*(1-s.sy);if(i!==0){const h=n-s.dx,[p,m]=[n-h,d-o],[g,y]=[Math.cos(i),Math.sin(i)];n=h+p*g-m*y,d=o+p*y+m*g;const b=Math.abs(Math.atan2(Math.sin(i),Math.cos(i)));u*=Math.max(0,1-b/.8)}return{x:n,y:d,tour:i,base:o,s:r,o:s,ombre:u}}function Ure(e,t,n=1){e.save(),e.globalAlpha=n,e.translate(t.x,t.y),e.rotate(t.tour+t.o.rot),e.scale(t.s*t.o.sx,t.s*t.o.sy),e.fillStyle=J,qp(e,t.o.queue),e.fill(),t.o.rieur?vR(e):_f(e,t.o.ouv,t.o.peur,t.o.regard),e.restore()}function Nre(e,t,n){if(t.ombre<=0)return;const o=ae-Af;if(!De&&o>=0&&ae<Ql){for(const[i,a,c]of ire(o,wT(n)))c<=0||(e.save(),e.globalAlpha=.11*a*c,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,t.base+i+11*t.s+3,25*a,3.6*a,0,0,7),e.fill(),e.restore());return}const r=t.base+11*t.s+3,s=1/(1+t.o.saut/70);e.save(),e.globalAlpha=.11*s*t.ombre,e.fillStyle=J,e.beginPath(),e.ellipse(t.x,r,25*s*(t.s/zr),3.6*s*(t.s/zr),0,0,7),e.fill(),e.restore()}function Qre(){const e=[],t=Math.min(jl,ae);for(let n=Ql+Pb+qh;n<t;n+=iT)e.push([n,.45]);return hs()||e.push([jl+24,.35]),e}function jre(e,t){const n=t.base+11*t.s+3;for(const[o,r]of Qre()){const s=ae-o;if(!(s>=0&&s<=22))continue;const i=s/22;e.save(),e.fillStyle=Ye;for(let a=0;a<6;a++){const c=a%2?1:-1,u=a>>1;e.globalAlpha=.55*r*(1-i),e.beginPath(),e.arc(t.x+c*(16+u*9+26*Ul(i)*(.6+u*.3)),n-2-6*Ul(i)*(1+u*.4),(1.4+u*.7)*(1+i*.6),0,7),e.fill()}e.restore()}}function Gre(e,t,n,o,r,s){e.beginPath(),e.moveTo(t+s,n),e.arcTo(t+o,n,t+o,n+r,s),e.arcTo(t+o,n+r,t,n+r,s),e.arcTo(t,n+r,t,n,s),e.arcTo(t,n,t+o,n,s),e.closePath()}function zre(e,t){if(ae<Gl)return;const n=(1-Cf)*(1-Math.min(1,Math.max(0,ae-Zo)/10));if(n<=0)return;const o=ae-Gl,r=De?-Math.PI/2:lre(o),s=118,i=196;e.save(),e.translate(t.cx,t.cy),e.rotate(r),e.globalAlpha=.5*n,e.strokeStyle=J,e.lineWidth=1,e.lineCap="round";const a=De?1:Math.min(1,o/Cn.trace);if(e.setLineDash([a*640,9999]),Gre(e,-s/2,-i/2,s,i,20),e.stroke(),e.setLineDash([]),e.globalAlpha=.5*n*(De?1:Oe((o-18)/8)),e.beginPath(),e.moveTo(-12,-i/2+11),e.lineTo(12,-i/2+11),e.stroke(),e.restore(),ae>=Zo)return;const c=De?{k:1,alpha:1}:fre(o),u=n*c.alpha;if(u<=.01||c.k<=0)return;const f=128,d=.55,h=d-.85*c.k;e.save(),e.globalAlpha=.55*u,e.strokeStyle=J,e.fillStyle=J,e.lineWidth=1,e.lineCap="round",e.beginPath(),e.arc(t.cx,t.cy,f,d,h,!0),e.stroke(),e.translate(t.cx+f*Math.cos(h),t.cy+f*Math.sin(h)),e.rotate(h-Math.PI/2),e.globalAlpha=.55*u*Oe((c.k-.6)/.4),e.beginPath(),e.moveTo(0,0),e.lineTo(-7,-3.2),e.lineTo(-7,3.2),e.closePath(),e.fill(),e.restore()}function Vre(e,t){if(ve==="calibre"&&ae>=Vo){const r=ae-Vo;for(const s of[0,12]){const i=(r-s)%90;if(i<0||i>50)continue;const a=i/50;e.save(),e.globalAlpha=.3*(1-a)*(s?.6:1),e.strokeStyle=J,e.lineWidth=.8,e.beginPath(),e.arc(t.cx,t.cy,50+34*Ul(a),0,7),e.stroke(),e.restore()}return}const o=ae-vd;if(o>=0&&o<26){const r=o/26;e.save(),e.globalAlpha=1-Oe(r),e.strokeStyle=J,e.lineWidth=1.5*(1-r)+.4,e.beginPath(),e.arc(t.cx,t.cy,62+12*Ul(r),0,7),e.stroke(),e.restore()}}function Jre(e,t){const n=Nn?.cadre;if(!n)return;const o=Oe(t/.5),r=Oe((t-.4)/.5);if(o<=0)return;const s=n.bord/2,i=n.x+s,a=n.y+s,c=n.w-n.bord,u=n.h-n.bord,f=Math.max(0,n.r-s);e.save(),e.strokeStyle=J,e.lineWidth=n.bord,e.lineCap="round";const d=(c/2-f)*o,h=i+c/2;e.beginPath();for(const p of[a,a+u])e.moveTo(h-d,p),e.lineTo(h+d,p);if(e.stroke(),r>0){const p=(u/2-f)*r;e.beginPath();for(const[m,g]of[[i+f,-1],[i+c-f,1]])e.moveTo(m,a),e.arc(m,a+f,f,-Math.PI/2,g<0?Math.PI:0,g<0),e.lineTo(m+g*f,a+f+p),e.moveTo(m,a+u),e.arc(m,a+u-f,f,Math.PI/2,g<0?Math.PI:0,g>0),e.lineTo(m+g*f,a+u-f-p);e.stroke()}e.restore()}let Gc=0,y6=-1;function CT(e){Math.abs(e-y6)<.004||(y6=e,document.documentElement.style.setProperty("--voile-accueil",e.toFixed(3)))}function b6(e,t,n){Gc=1-(1-Gc)*(1-.16*n),e.save(),e.globalAlpha=.16*n,e.fillStyle="rgb(251,251,249)",e.fillRect(0,0,t.w,t.h);const o=Math.max(t.w,t.h)*.5,r=e.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,o);r.addColorStop(0,"rgba(251,251,249,0.82)"),r.addColorStop(.55,"rgba(251,251,249,0.55)"),r.addColorStop(1,"rgba(251,251,249,0)"),e.globalAlpha=n,e.fillStyle=r,e.fillRect(0,0,t.w,t.h),e.restore()}function IM(){if(!Lr)return;const e=Lr.ctx,t=yn();e.clearRect(0,0,t.w,t.h),Gc=0;const n=ae-Md;let o=n>=0?1-Oe((n-Ne.voile[0])/(Ne.voile[1]-Ne.voile[0])):1;if(mo){o=Math.min(o,1-Oe((ae-Fm)/qre));const i=1-Oe((ae-$M)/30);i>.005&&o>0&&(e.save(),e.globalAlpha=i*o,Gc=1-(1-Gc)*(1-i*o),e.fillStyle=et,e.fillRect(0,0,t.w,t.h),e.restore()),o>0&&b6(e,t,o),Db?.cacher()}else{const i=De?1:Oe(ae/50);Ef=t.port&&hs(),Db?.dessiner(t.w,t.h,Im,i*.85,o,Ef?"couche":"droit"),o>0&&b6(e,t,o)}n>=0&&!mo&&Jre(e,(n-Ne.cadre[0])/(Ne.cadre[1]-Ne.cadre[0]));const r=jn&&n<0?jn.etat(ae/60):null;if(De||ae>=m6){const i=ao.taille*t.titreEch;if(n<Ne.titre[0]||!Nn?.titre)n<Ne.titre[0]&&p6(e,t.cx,t.titreY,ao,i,De?1/0:ae-m6,k0?0:1,Wre());else{const a=Nl((n-Ne.titre[0])/(Ne.titre[1]-Ne.titre[0])),c=Nn.titre,u={...ao,esp:ao.esp+(c.esp-ao.esp)*a};p6(e,t.cx+(c.cx-t.cx)*a,t.titreY+(c.base-t.titreY)*a,u,i+(c.taille-i)*a,1/0,k0?0:1-Oe((a-.7)/.3))}}const s=g6(ae,t);if(s&&kf===!1){if(Nre(e,s,t),n<0&&jre(e,s),zre(e,t),Vre(e,t),n>=Ne.elan&&n<Ne.pose+12){e.save(),e.fillStyle=Ye;for(let i=1;i<=5;i++){const a=g6(ae-i*3,t);a&&(e.globalAlpha=.35*(1-i/6)*(1-Oe((n-Ne.elan-30)/28)),e.beginPath(),e.arc(a.x-12*a.s,a.y+(i%2?2:-2)*a.s,(1+a.s*.9)*(1-i/8),0,7),e.fill())}e.restore()}Ure(e,s)}r&&jn&&!r.fini&&!k0&&(roe(e,jn.ficelle.points(),jn.scene.taille/48,J),Tre(e,r,jn.scene.taille,1.5,J)),CT(Gc)}function Wre(){const e=ae-Zo;if(!(De||!(e>=0)||e>hre(Ca)))return t=>pre(t,e,C0,Ca.lettres[t])}let Rb="";function kT(e){const t=D("accueilMot");if(!t)return;let n="",o="";ve==="tourne"?n="Tourne ton téléphone":ve==="calibre"&&ae>=Vo?(n="Calibre ton téléphone",o="Appuie sur l’écran"):ve==="note"&&(n="C’est noté"),t.classList.toggle("attend",ve==="calibre"&&!De&&ae-Vo<Ire);const r=`${n}|${o}`;if(t.style.top=`${Math.round(e.texteY)}px`,r===Rb)return;Rb=r;const[s,i]=[t.querySelector(".l1"),t.querySelector(".l2")];n&&(s&&(s.textContent=n),i&&(i.textContent=o)),t.classList.toggle("on",n!=="")}function Hre(){if(yn().port&&hs()){LT();return}ET()}function LT(){ve="tourne",Gl=ae,Fm=Rt,Zo=Rt,Cf=wp=0,V2=null,L0=null,po?.(),po=$m?y9(e=>{if(ve!=="tourne")return;V2??=e.roll,L0=e.roll-V2;const t=Math.abs(L0);wp=Math.max(0,Math.min(1,(t-12)/30))}):null}function ET(){if(!$m||Sf){Ib(v6());return}ve="calibre",Vo=ae+v6(),Fm=Vo,yi=new Xoe,Ap=Rt,po?.(),po=y9((e,t)=>{ve!=="calibre"||!yi||ae<Vo||(yi.ajouter(e,t),Ap=ae)})}function ST(e){if(!gi||!Lr||ve==="depart"||ve==="parti")return;const t=!De&&hs()&&!e.port;if(t&&!mo){const n=Ef;Ef=!1;const o=cT(FT());gi.ouvrirApercu(n?(r,s)=>Yre(e,o,r,s):void 0),mo=!0,$M=n?-Rt:ae,D("taw")?.classList.add("apercu","entree-titre"),TT()}else!t&&mo&&(qm(),D("taw")?.classList.remove("apercu","entree-titre"),gi.fermerApercu(),mo=!1)}function x6(e,t,n){const o=document.querySelector(e)?.getBoundingClientRect();return o&&o.height>0?new DOMRect(o.left-t,o.top-n,o.width,o.height):null}function Yre(e,t,n,o){const r=D("accueilCanvas")?.getBoundingClientRect(),[s,i]=r?[r.left,r.top]:[0,0],a={w:e.w,h:e.h},c=x6("#tawCanvas",s,i),u=x6("#taw .g-cadre",s,i),f={x:c?c.x:(a.w-n)/2,y:c?c.y:(a.h-o)/2,w:n,h:o};return bi={t:ae,ecran:a,canevas:f,origine:{x:f.x-(u?u.x:f.x)+n/2,y:f.y-(u?u.y:f.y)+o/2},hautCadre:u?u.y+i:null},{obs:xre(Im,a,f,t),allure:vre(a,f)}}const qM=()=>document.querySelector("#taw .g-cadre"),PT=()=>document.querySelector("#taw .g-bande");function TT(){if(!bi)return;const e=ae-bi.t,t=qM(),n=PT();if(e>=xp||!t){qm();return}const{canevas:o,ecran:r,origine:s}=bi,i=wre(e),a=Mre(i,r,o),c=Are(e);D("taw")?.classList.add("liaison"),t.style.transformOrigin=`${s.x}px ${s.y}px`,t.style.transform=`translate(${a.cx-(o.x+o.w/2)}px, ${a.cy-(o.y+o.h/2)}px) scale(${a.echelle})`,t.style.borderColor=`color-mix(in srgb, var(--ink) ${(c*100).toFixed(1)}%, transparent)`,t.style.borderRadius=`calc(var(--cadre-r) * ${(i/a.echelle).toFixed(4)})`,n&&(n.style.opacity=String(c))}function qm(){bi=null,D("taw")?.classList.remove("liaison");const e=qM();if(e)for(const n of["transform","transformOrigin","borderColor","borderRadius"])e.style[n]="";const t=PT();t&&(t.style.opacity="")}function Xre(e){const t=qM();if(!bi||!t)return e();const n=t.style.transform;t.style.transform="";try{return e()}finally{t.style.transform=n}}function Kre(){const e=Math.max(0,ae-Bb);if(Bb=ae,De)return;const t=ve==="tourne"&&$m?bre(L0):1;_h+=(t-_h)*.3,Im+=tT*_h*e}let Fb=!1;function DT(e){const t=Fb&&!e.port;Fb=e.port,!(!t||!hs())&&(ve==="repos"||ve==="demande"||ve==="tourne")&&BT()}function BT(){Mp=ve==="tourne"?aT():0,Zo=ae,C0=cT(FT()),Ca=lT([...ao.texte].length,MT)}function v6(){return Zo===Rt?0:Math.max(0,Zo+Ca.oiseau.duree+Fre-ae)}function RT(e){k0=hs()&&!e.port&&ve!=="repos"&&ve!=="demande"}function $b(){Kre(),DT(yn()),ST(yn()),TT(),Lf&&ve==="repos"&&ae>=bT&&kp();const e=yn();if(ve==="demande")Cp!==null&&(De||hs()||ae-jl>=24)&&Hre();else if(ve==="tourne")Cf+=(wp-Cf)*.3,e.port||(Zo===Rt&&BT(),po?.(),po=null,ET());else if(ve==="calibre"&&yi){if(e.port&&hs()){LT();return}const t=yi.ecart,n={x:Math.max(-18,Math.min(18,t.roll*2.2)),y:Math.max(-18,Math.min(18,t.pitch*2.2))};$o={x:$o.x+(n.x-$o.x)*.3,y:$o.y+(n.y-$o.y)*.3},ae-Vo>$re&&Ap===Rt&&(po?.(),po=null,Ib())}else if(ve==="note")ae-vd>=(De?20:xT)&&Ib();else if(ve==="depart"){const t=ae-Md,n=D("taw");mo&&t>=Ne.voile[0]&&n?.classList.remove("apercu"),t>=Ne.titreReel&&n?.classList.remove("entree-titre"),t>=Ne.bande&&n?.classList.remove("entree-bande"),t>=Ne.pose&&!kf&&(kf=!0,mo?Ut.finApercu({garderTenue:Sf}):Ut.envol()),t>=Ne.cadre[1]&&n?.classList.remove("entree-cadre"),t>=Ne.fin&&$T()}}function FT(){if(typeof screen<"u"&&screen.orientation)return screen.orientation.angle;const e=window.orientation;return typeof e=="number"?e:void 0}function Zre(){if(ve!=="calibre"||!yi||ae<Vo)return;const e=yi.reference(performance.now());e&&dW(e),Sf=!0,po?.(),po=null,ve="note",vd=ae,$o={x:0,y:0}}function Ib(e=0){if(!gi)return;if(ve="depart",Md=ae+e,mo){Ut.choisirDepart(Ne.pose+e),D("taw")?.classList.add("entree","entree-titre"),D("home")?.classList.add("depart"),Nn=Xre(M6);return}if(De){gi.ouvrirVol(Sf),Ut.envol(),kf=!0,$T();return}D("taw")?.classList.add("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.add("depart"),gi.ouvrirVol(Sf),Nn=M6()}function M6(){const e=yn(),t=Ut.placeDeDepart();let n=null;const o=document.querySelector("#taw .g-head h2");if(o?.firstChild){const i=document.createRange();i.selectNodeContents(o);const a=typeof i.getBoundingClientRect=="function"?i.getBoundingClientRect():o.getBoundingClientRect(),c=getComputedStyle(o),u=parseFloat(c.fontSize)||15,f=parseFloat(c.letterSpacing)||0;a.width>0&&(n={cx:a.left+(a.width-f)/2,base:a.top+a.height/2+.35*u,taille:u,esp:f/u})}let r=null;const s=document.querySelector("#taw .g-cadre");if(s){const i=s.getBoundingClientRect(),a=getComputedStyle(s);i.width>0&&(r={x:i.left,y:i.top,w:i.width,h:i.height,r:parseFloat(a.borderTopLeftRadius)||0,bord:parseFloat(a.borderTopWidth)||1.5})}return{de:{x:e.cx,y:e.cy},vers:t,titre:n,cadre:r}}function $T(){ve="parti",CT(0),qm(),mo=!1,D("taw")?.classList.remove("apercu"),cancelAnimationFrame(vp),po?.(),po=null,D("taw")?.classList.remove("entree","entree-titre","entree-bande","entree-cadre"),D("home")?.classList.remove("depart"),gi?.fermerAccueil()}function IT(e){if(ve==="parti"||(ae=De?ae+1:(e-vT)/1e3*60,$b(),ve==="parti"))return;if(RT(yn()),jn&&ae<z2&&(jn.scene=AT(yn())??jn.scene),jn?.avancerFicelle(ae/60),jn&&ae>=z2){const n=jn.relaisFicelle();n&&yoe(n)}IM(),kT(yn());const t=D("accueilJouer");t&&(t.disabled=ve!=="repos"),BM(ve==="repos"&&!Lf&&(De||ae>=Math.max(Ql,z2))),vp=requestAnimationFrame(IT)}function kp(){if(!(ve!=="repos"||Woe())){if(BM(!1),!De&&ae<bT){Lf=!0,q1();return}Lf=!1,jl=ae,ve="demande",Cp=null,q1().then(e=>{$m=e,Cp=e,De&&$b()}),De&&$b()}}function ese(){if(!Lr)return;Lr.measure(),Fb=yn().port,cancelAnimationFrame(vp),De=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,vT=performance.now(),ae=0,ve="repos",jl=Gl=Zo=Vo=Fm=vd=Md=Rt,Cf=wp=0,Mp=0,k0=!1,Ap=Rt,Cp=null,Nn=null,yi=null,kf=!1,Lf=!1,mo=!1,$M=Rt,qm(),Im=0,_h=1,Bb=0,L0=null,Ef=!1,D("taw")?.classList.remove("apercu"),$o={x:0,y:0},Rb="",D("accueilMot")?.classList.remove("on"),si.quitter(),bp();const e=De?null:AT(yn());jn=e?new Ere(e):null,BM(De),IM(),vp=requestAnimationFrame(IT)}function tse(e){gi=e,Db=new tre(C("accueilFond")),Lr=Yb(C("accueilCanvas"),()=>{ve!=="parti"&&(ST(yn()),RT(yn()),DT(yn()),IM(),kT(yn()))}),C("home").addEventListener("click",kp),C("home").addEventListener("pointerdown",Zre),er(t=>t.key!=="Enter"&&t.key!==" "||t.target instanceof HTMLButtonElement?!1:(kp(),!0),{section:"home"})}const nse=new Set(["parfait"]),ose=8e3;let zl=null,E0=0,to=null;function qT(){return zl?D(zl.section):null}function _T(){return!!qT()?.querySelector(".g-over.show")}function rse(){to?.classList.remove("on")}function sse(){if(E0=0,!zl||_T())return;const e=qT()?.querySelector(".g-cadre");e&&(to||(to=document.createElement("button"),to.type="button",to.className="link g-passe",to.textContent="Je passe",to.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),ise()})),to.parentElement!==e&&e.appendChild(to),to.offsetWidth,to.classList.add("on"))}function ise(){const e=zl;!e||_T()||e.passer()}function ase(e){_M(),!nse.has(e.key)&&(zl=e,E0=setTimeout(sse,ose))}function _M(){E0&&clearTimeout(E0),E0=0,rse(),to?.remove(),zl=null}const Lp=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function cse(e,t){if(t<0)return null;const[n,o,r,s,i,a,c]=e.h,u=dt.vie[0]+(dt.vie[1]-dt.vie[0])*r;if(t>u)return null;const f=t/1e3,d=e.x-e.ox,h=e.y-e.oy,p=Math.hypot(d,h)||1,m=dt.force*(.55+.9*s)*(.6+Math.min(1,p/90)*.6),g=Math.atan2(h,d)+(i-.5)*.9,y=Math.cos(g)*m,b=Math.sin(g)*m-(dt.monte[0]+(dt.monte[1]-dt.monte[0])*a),M=dt.frein,v=dt.gravite/M,A=1-Math.exp(-M*f),w=Math.sin(f*(5+4*c)+o*20)*dt.flotte*Lp(f*2),L=t/u;return{x:e.x+y*A/M+w,y:e.y+v*f+(b-v)*A/M,rot:i*6+f*(6+10*a)*(c<.5?-1:1),bascule:Math.cos(f*(9+8*r)+n*10),alpha:L<.75?1:1-(L-.75)/.25}}const lse=dt.effrite+dt.vie[1],use={cote:150,haut:140,bas:260};let Oh=null;function qb(){Oh?.boucle.stop(),Oh?.cv.remove(),Oh=null}function fse(){return zh.map(e=>Bx(e,1))}function dse(e,t){return dt.effrite*Lp(e+(t-.5)*.25)}function hse(e,t){const n=Lp(e/(t*dt.vert));return{vire:n*n*(3-2*n),installe:Lp(e/dt.installe)}}const pse=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function mse(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function gse(e){if(qb(),mse())return!1;const t=yL(e,use);if(!t)return!1;const{c:n,dpr:o,cw:r,lu:s,xs:i,ys:a,haut:c,bas:u,gauche:f,droite:d}=t,h=(f+d)/2/o,p=(c+u)/2/o,m=[];for(let S=0;S<i.length;S++)m.push(a[S]*r+i[S]);const{morceaux:g}=uS(s,r,t.ch,m,{forme:"papier",petite:dt.petit*o,grande:dt.grand*o,long:dt.long},Math.random),y=dS(s,r,m,t);if(!y||!g.length)return!1;let b=1;for(const S of g)b=Math.max(b,Math.hypot(S.cx/o-h,(S.cy/o-p)*2));const M=fS(g),v=fse(),A=g.map((S,T)=>{const F=S.cx/o,B=S.cy/o,$=[0,0,0,0,0,0,0].map(()=>Math.random()),I=v[Math.floor(Math.random()*v.length)]??"#16160F";return{p:{x:F,y:B,ox:h,oy:p,h:$},m:S,place:M.places[T]??{x:0,y:0},depart:dse(Math.hypot(F-h,(B-p)*2)/b,Math.random()),teinte:I,papier:S.pixels.length>=o*o,parti:!1}}),w=xy(s,r,g,M),L=xy(s,r,g,M,S=>pse(A[S]?.teinte??"#16160F"));if(!w||!L)return!1;let E=0;const k=()=>{n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.cw,t.ch),n.drawImage(y.cv,y.x,y.y);for(const S of A){const T=cse(S.p,E-S.depart);if(!T)continue;const F=dt.vie[0]+(dt.vie[1]-dt.vie[0])*S.p.h[2],{vire:B,installe:$}=hse(E-S.depart,F),I=S.m,R=I.x1-I.x0+1,N=I.y1-I.y0+1,O=R/o,Y=N/o,W=I.x0/o-S.p.x,te=I.y0/o-S.p.y;if(n.setTransform(o,0,0,o,0,0),n.translate(T.x,T.y),n.rotate(T.rot*$),n.scale(1,1-(1-Math.max(.12,Math.abs(T.bascule)))*$),B<1&&(n.globalAlpha=T.alpha*(1-B),n.drawImage(w,S.place.x,S.place.y,R,N,W,te,O,Y)),!(B<=0))if(S.papier){n.globalAlpha=T.alpha*B*(1-B),n.drawImage(L,S.place.x,S.place.y,R,N,W,te,O,Y),n.globalAlpha=T.alpha*B,n.fillStyle=S.teinte;const se=I.long?2:3,ge=I.long?4.5:3,V=O+(se-O)*B,j=Y+(ge-Y)*B;n.fillRect(-V/2,-j/2,V,j)}else n.globalAlpha=T.alpha*B,n.drawImage(L,S.place.x,S.place.y,R,N,W,te,O,Y)}n.globalAlpha=1},P=Fi({step(){E+=1e3/Kn;for(const S of A)S.parti||E<S.depart||(S.parti=!0,y.retirer(S.m));return E<lse?!0:(qb(),!1)},draw:k});return bL(t,"zconfettis"),k(),Oh={boucle:P,cv:t.cv},P.start(),!0}const yse=420,w6=280,bse=50,_m=380,OM=160,vc=560,OT=180,UT=OM+20+_m,J2=UT+OT,Ns=OM+20+_m,_b=yse,xse=380,W2=170,Tu=1900,NT="rgba(22,22,15,0.08)",QT="var(--slow)",jT="var(--bouclier)",nc=new Map,Ob=new Map;let xo=null,GT=null;function vse(e,t){for(const n of e)nc.set(n.key,n);GT=t}function Ub(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function UM(){D("defiBanner")?.classList.remove("on")}let Vs=null,Vl=!1,S0=null,Qs=null,NM="0%",Ep="0%",Nb=0;function Mse(){Vl&&Om();const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();if(!(n.width>0)||(e.classList.remove("ready"),t.classList.remove("ready"),S0=e.parentElement,!S0))return;Qs=document.createElement("div"),Qs.dataset.zspacer="1",Qs.style.height=`${o.bottom-n.top}px`,Qs.style.width="100%",Qs.style.pointerEvents="none",S0.insertBefore(Qs,e);const r=(c,u,f)=>{c.style.position="fixed",c.style.zIndex="70",c.style.margin="0",c.style.left=`${u.left}px`,c.style.top=`${u.top}px`,c.style.width=`${u.width}px`,c.style.height=`${u.height}px`,c.style.borderRadius=f,c.style.overflow="hidden",c.style.background=NT};r(e,n,"3px 0 0 3px"),r(t,o,"0 3px 3px 0"),Nb=n.width;const s=D("tawSlowFill"),i=D("tawWipeFill"),a=c=>c&&(c.style.width||getComputedStyle(c).width)||"0%";NM=a(s),Ep=a(i),s&&(s.style.height="100%",s.style.background=QT),i&&(i.style.height="100%",i.style.background=jT,i.style.marginLeft="auto"),document.body.append(e,t),Vs=e,Vl=!0,Ut.holdGauges(!0)}function Om(){if(Vl){const e=s=>{if(s)for(const i of["position","zIndex","left","top","width","height","margin","transition","transform","opacity","visibility","background","backgroundColor","borderRadius","overflow"])s.style.removeProperty(i.replace(/[A-Z]/g,a=>`-${a.toLowerCase()}`))},t=D("tawSlowBar"),n=D("tawWipeBar");e(t),e(n);const o=[["tawSlowFill",NM],["tawWipeFill",Ep]];for(const[s,i]of o){const a=D(s);a&&(a.style.transition="",a.style.background="",a.style.backgroundColor="",a.style.marginLeft="",a.style.width=i,a.style.height="")}const r=D("tawStage")?.querySelector(".g-bande")??S0;if(r){const s=r.querySelector(".taw-hud"),i=s?.parentElement===r?s.nextSibling:r.firstChild;t&&r.insertBefore(t,i),n&&r.insertBefore(n,i)}Qs?.remove()}D("zTimebar")?.remove(),Ut.holdGauges(!1),Vs=null,Vl=!1,S0=null,Qs=null}let mt=null,Gn=null,e0=null,ll=null;function wse(){const e=D("tawStage")?.querySelector(".taw-hud"),t=D("tawScore"),n=D("tawLives");if(!e||!t||!n)return;const o=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.getBoundingClientRect();o.width>0&&(Um(),mt=document.createElement("div"),mt.id="zHud",mt.style.left=`${o.left}px`,mt.style.top=`${o.top}px`,mt.style.width=`${o.width}px`,mt.style.height=`${o.height}px`,Gn=t.cloneNode(!0),Gn.removeAttribute("id"),Gn.removeAttribute("aria-live"),Gn.style.left=`${r.left+r.width/2-o.left}px`,e0=n.cloneNode(!0),e0.removeAttribute("id"),e0.style.left=`${s.left+s.width/2-o.left}px`,mt.append(Gn,e0),document.body.appendChild(mt),document.body.classList.add("zhud"),ll=e,e.style.visibility="hidden")}let QM=!1,P0=null;function Ase(){const e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--paire-ecart"));return Number.isFinite(e)?e:19}function Pf(){if(!QM||!mt||!Gn)return;const e=parseFloat(mt.style.left)||0,t=parseFloat(mt.style.top)||0,n=e+(parseFloat(mt.style.width)||0)/2,o=Gn.getBoundingClientRect().width,r=at.bloc(),s=r?r.getBoundingClientRect().width:0,i=r?Ase():0,a=s+i+o;Gn.style.left=`${n+a/2-o/2-e}px`,r&&at.placer(n-a/2+s/2,t)}function Cse(){if(jM(),!(!mt||!Gn)){if(QM=!0,typeof ResizeObserver=="function"){P0=new ResizeObserver(()=>Pf()),P0.observe(Gn);const e=at.bloc();e&&P0.observe(e)}Pf()}}function jM(){P0?.disconnect(),P0=null,QM=!1}function kse(){const e=ll,t=mt;$se(),e&&(e.style.transition="none",e.style.opacity="0",e.style.visibility="",e.offsetWidth,e.style.transition=`opacity ${W2}ms ease`,e.style.opacity="1"),t&&(t.style.transition=`opacity ${W2}ms ease`,t.style.opacity="0"),ll=null,window.setTimeout(()=>{Um(),e&&(e.style.transition="",e.style.opacity="")},W2)}function Um(){jM(),D("zHud")?.remove(),document.body.classList.remove("zhud"),ll&&(ll.style.visibility=""),ll=null,mt=null,Gn=null,e0=null}function GM(){return xo?nc.get(xo)??null:null}function zM(){const e=GM();return e?!!D(e.section)?.querySelector(".g-over.show"):!1}function Qb(e){if(!Vs||!xo||zM())return;const t=GM();if(!t)return;const n=D(t.section),o=n?.querySelector(".g-timebar")??n?.querySelector(".o-timebar")??null;if(!o)return;const r=o.getBoundingClientRect();r.width>0&&(e?(Vs.style.transition="top .30s cubic-bezier(.42,0,.18,1)",Vs.offsetWidth):Vs.style.transition="none",Vs.style.top=`${r.top}px`)}function jb(e){if(!mt||!xo||zM())return;const t=GM();if(!t)return;const n=D(t.section)?.querySelector(t.hudSelector);if(!n)return;const o=n.getBoundingClientRect();o.width>0&&(e?(mt.style.transition="top .30s cubic-bezier(.42,0,.18,1)",mt.offsetWidth):mt.style.transition="none",mt.style.top=`${o.top}px`,Pf())}function A6(){Qb(!1),jb(!1)}function C6(e){return e.filter(t=>t==="plein").length}function k6(e,t){ie(e),t.forEach((n,o)=>{o>0&&e.append(" ");const r=document.createElement("span");r.className=`joyau ${n}`,r.textContent=n==="vide"?"◇":"◆",e.append(r)})}function Lse(e){return Array.from(e.querySelectorAll(".joyau")).map(t=>t.classList.contains("plein")?"plein":t.classList.contains("rate")?"rate":"vide")}function Ese(e){e.classList.remove("eclair"),e.offsetWidth,e.classList.add("eclair")}const Sse={diamonds(e){if(!Gn)return;const t=Gn;if(t.classList.contains("dia")){const n=C6(Lse(t));k6(t,e),C6(e)>n&&Ese(t),Pf();return}t.style.opacity="0",setTimeout(()=>{t.classList.add("dia"),k6(t,e),t.style.opacity="1",Pf()},170)},entame(e){at.entamer(e)},time(e){const t=Vs?.firstElementChild;t&&(t.style.width=`${Math.max(0,Math.min(1,e))*100}%`)},verdict(e){(e||K.miseGardee)&&at.acquire(),Vse()}};function Pse(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="opacity 340ms ease, transform 340ms ease",e.style.opacity="0",e.style.transform="translateY(-7px)")}function Tse(e,t,n){if(t.textAlign!=="left"&&t.textAlign!=="start")return e.left+e.width/2;const o=document.createElement("div");o.textContent=n,Object.assign(o.style,{position:"fixed",visibility:"hidden",whiteSpace:"nowrap",fontFamily:t.fontFamily,fontSize:t.fontSize,fontWeight:t.fontWeight,letterSpacing:t.letterSpacing,textIndent:t.textIndent,textTransform:t.textTransform}),document.body.appendChild(o);const r=o.getBoundingClientRect().width;return o.remove(),e.left+r/2}function Dse(){const e=Ut.nameInfo(),t=D("taw")?.querySelector(".g-head h2");if(!e||!t)return null;const n=t.getBoundingClientRect();if(!(n.width>0))return null;const o=getComputedStyle(t),r=document.createElement("div");r.className="zmorph-title",r.textContent=e.txt,r.style.fontFamily=o.fontFamily||e.fam,r.style.textTransform=o.textTransform||"uppercase",r.style.fontWeight=e.weight,r.style.fontSize=`${e.fs}px`,r.style.letterSpacing=e.track,r.style.textIndent=e.track,r.style.left=`${e.x}px`,r.style.top=`${e.y}px`,document.body.appendChild(r),Ut.hideName(),r.offsetWidth;const s="cubic-bezier(.42,0,.16,1)";return r.style.transition=[`left ${vc}ms ${s}`,`top ${vc}ms ${s}`,`font-size ${vc}ms ${s}`,`letter-spacing ${vc}ms ${s}`,`text-indent ${vc}ms ${s}`,`font-weight ${vc}ms ${s}`].join(", "),r.style.left=`${Tse(n,o,e.txt)}px`,r.style.top=`${n.top+n.height/2}px`,r.style.fontSize=o.fontSize||"15px",r.style.fontWeight=o.fontWeight||"600",r.style.letterSpacing=o.letterSpacing||"0.34em",r.style.textIndent=o.textIndent||"0.34em",r}function Bse(){const e=D("tawLives");e&&Xn(".heart",e).forEach((t,n)=>{const o=90+n*bse;t.style.transition=[`transform ${w6}ms cubic-bezier(.42,0,.2,1) ${o}ms`,`opacity ${w6}ms ease ${o}ms`].join(", "),t.style.transform="scale(.7)",t.style.opacity="0"})}function Rse(){const e=D("tawSlowBar"),t=D("tawWipeBar");if(!e||!t)return;e.classList.remove("ready"),t.classList.remove("ready");const n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r="cubic-bezier(.42,0,.18,1)",s=OM+20+_m;for(const[i,a]of[[e,D("tawSlowFill")],[t,D("tawWipeFill")]])i.style.transition=`background-color ${s}ms ease`,i.style.backgroundColor="var(--line)",a&&(a.style.transition=`background-color ${s*.7}ms ease, width ${s}ms ${r}`,a.style.backgroundColor="var(--ink)",a.style.width="100%");setTimeout(()=>{e.style.transition="none",e.style.width=`${o.right-n.left}px`,e.style.borderRadius="3px";const i=D("tawSlowFill");i&&(i.style.transition="width .25s linear",i.style.width="100%"),t.style.visibility="hidden"},s)}function Fse(){const e=D("tawSlowBar"),t=D("tawWipeBar"),n=D("tawSlowFill"),o=D("tawWipeFill");if(!e||!t||!n||!o)return;const r="cubic-bezier(.42,0,.18,1)",s=e.getBoundingClientRect().width,i=Nb>0?Nb:s/2,a=Math.min(s,n.getBoundingClientRect().width),c=i>0?Math.min(1,a/i)*100:0,u=i>0?Math.max(0,(a-i)/i)*100:0;for(const f of[e,t,n,o])f.style.transition="none";e.style.width=`${i}px`,e.style.borderRadius="3px 0 0 3px",n.style.width=`${c}%`,t.style.visibility="",t.style.opacity="1",t.style.transform="none",o.style.marginLeft="0%",o.style.width=`${u}%`,t.offsetWidth;for(const f of[e,t])f.style.transition=`background-color ${Ns}ms ease`,f.style.backgroundColor=NT;n.style.transition=`background-color ${Ns}ms ease, width ${Ns}ms ${r}`,n.style.backgroundColor=QT,n.style.width=NM,o.style.transition=[`background-color ${Ns*.6}ms ease`,`width ${Ns}ms ${r}`,`margin-left ${Ns}ms ${r}`].join(", "),o.style.backgroundColor=jT,o.style.width=Ep,o.style.marginLeft=`calc(100% - ${Ep})`}function $se(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition="none",t.style.transform="scale(.7)",t.style.opacity="0"}function Ise(){const e=D("tawLives");if(e)for(const t of Xn(".heart",e))t.style.transition=[`transform ${_b}ms cubic-bezier(.42,0,.2,1)`,`opacity ${_b*.6}ms ease`].join(", "),t.style.transform="",t.style.opacity=""}function qse(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.classList.remove("ready"),t.style.transition=`opacity ${_m}ms ease`,t.offsetWidth,t.style.opacity="0")}}function _se(){for(const e of["tawSlowBar","tawWipeBar"]){const t=D(e);t&&(t.style.transition=`opacity ${Ns}ms ease`,t.style.opacity="1")}}function Jl(){const e=D("taw")?.querySelector(".g-head h2");e&&(e.style.transition="",e.style.opacity="",e.style.transform="");const t=D("tawLives");if(t)for(const o of Xn(".heart",t))o.style.transition="",o.style.transform="",o.style.opacity="";for(const o of["tawSlowBar","tawWipeBar","tawSlowFill","tawWipeFill","tawCanvas"]){if(Vl&&o!=="tawCanvas")continue;const r=D(o);r&&(r.style.transition="",r.style.transform="",r.style.opacity="",r.style.height="",r.style.backgroundColor="")}const n=D("taw");n&&(n.style.transition="",n.style.opacity="",n.classList.remove("zfade"));for(const o of Xn(".zmorph-title"))o.remove()}let Gb=null;function zT(e="taw"){Tf();const t=D(e)?.querySelector(".g-cadre");if(!t)return;const n=t.getBoundingClientRect();if(!(n.width>0))return;const o=document.createElement("div");o.className="zcadre",o.style.left=`${n.left}px`,o.style.top=`${n.top}px`,o.style.width=`${n.width}px`,o.style.height=`${n.height}px`,document.body.appendChild(o),Gb=o}function Tf(){Gb?.remove(),Gb=null}let zb=null;function Ose(e,t,n){if(VM(),!e||!t||!(t.width>0))return;const o=Use(e);if(o.style.left=`${t.left}px`,o.style.top=`${t.top}px`,o.style.width=`${t.width}px`,o.style.height=`${t.height}px`,document.body.appendChild(o),zb=o,n?gse(o):pS(o,"meles","zbulles")){o.style.visibility="hidden";return}Array.from(o.children).forEach((r,s)=>{r.style.setProperty("--rang",String(s))}),o.offsetWidth,o.style.transition=`background-color ${xse}ms ease`,o.style.backgroundColor="transparent",o.classList.add("evapore")}function Use(e){const t=e.cloneNode(!0);t.removeAttribute("id");for(const n of Xn("[id]",t))n.removeAttribute("id");for(const n of Xn("button",t))n.remove();return t.className="zover",kI(t),t}function VM(){zb?.remove(),zb=null}function Nse(){Om(),Um(),Tf(),VM(),Jl(),document.body.classList.remove("zdefi")}let zc=null;const Qse="(orientation: landscape) and (max-height: 500px)";function jse(e){const t=nc.get(e);if(!t)return;if(JM(),mt){Cse();return}const n=D(t.section)?.querySelector(".g-head h2");if(!n)return;zc=document.createElement("div"),zc.className="zscore-slot",n.insertAdjacentElement("afterend",zc);const o=zc,r=at.origine();window.matchMedia(Qse).matches&&r&&Object.assign(o.style,{position:"fixed",left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:"18px",margin:"0"}),requestAnimationFrame(()=>at.toEl(o))}function JM(){jM(),zc?.remove(),zc=null}function Gse(e){if(Ob.has(e.key))return;const t=D(e.againButtonId);Ob.set(e.key,{onClick:()=>e.begin(),label:t?.textContent??"Rejouer"})}function VT(e){const t=nc.get(e),n=Ob.get(e);if(!t||!n)return;const o=D(t.againButtonId);o&&(o.textContent=n.label,o.classList.remove("btn-retour"),o.style.display="",o.onclick=null)}function zse(e,t=1){const n=nc.get(e),o=GT;if(!n||!o)return;xo=n.key,Gse(n);const r=D(n.againButtonId);r&&(r.onclick=u=>{u.preventDefault(),HM()},r.style.display="none"),Bi("defi"),K.begin(n.key,t),bt.ramasser(n.key,t),K.setPresenter(Sse),document.body.classList.add("zdefi"),UM();const s=D("taw"),i=()=>{s&&(s.style.transition="",s.style.opacity=""),K.setInjecting(!0),o(n.key),K.setInjecting(!1),n.begin(),ase(n);const u=D(n.section);u&&!Ub()&&(u.classList.remove("zin"),u.offsetWidth,u.classList.add("zin"),setTimeout(()=>u.classList.remove("zin"),360)),jse(n.key),requestAnimationFrame(()=>{Qb(!0),jb(!0)}),setTimeout(()=>{Qb(!1),jb(!1)},430)};if(Ub()){i();return}Df(!0),setTimeout(()=>Df(!1),J2+480),Mse(),zT(),RV(),Pse();const a=Dse();Bse(),n.key==="parfait"?qse():Rse();const c=D("tawCanvas");c&&(c.style.transition="opacity 300ms ease 100ms",c.style.opacity="0"),setTimeout(()=>{wse(),s&&(s.style.transition=`opacity ${OT}ms ease`,s.style.opacity="0")},UT),setTimeout(Tf,J2+380),setTimeout(()=>{i(),a?(a.style.transition=`${a.style.transition}, opacity 280ms ease`,a.style.opacity="0",setTimeout(Jl,320)):setTimeout(Jl,120)},J2)}let T0=0;function WM(){T0&&window.clearTimeout(T0),T0=0}function Vse(){WM(),T0=window.setTimeout(()=>{T0=0,HM()},wI)}function Df(e){document.body.classList.toggle("zbascule",e)}let Sp=!1,Vb=[];function Jse(){for(const e of Vb)clearTimeout(e);Vb=[],Sp=!1}function HM(){if(WM(),!xo||Sp)return;const e=xo,t=nc.get(e),n=t?D(t.section)?.querySelector(".g-over.show")??null:null,o=n?.getBoundingClientRect()??null;_M(),t?.stop(),VT(e);const r=K.erreurs,s=K.miseGardee,i=K.end();if(bt.clore(i&&r===0),K.setPresenter(null),UM(),Ub()||!Vl){Tf(),L6(e,i,0,r,s),Om(),Um(),Jl();return}Sp=!0,Df(!0),zT(t?.section),Ose(n,o,i),L6(e,i,Tu,r,s),Jl(),kse(),Vb=[window.setTimeout(()=>{e==="parfait"?_se():Fse()},Tu-Ns),window.setTimeout(Ise,Tu-_b),window.setTimeout(()=>Wse(),Tu),window.setTimeout(Tf,Tu+380)]}function L6(e,t,n,o=0,r=t){const s=nc.get(e),i=s?D(s.section):null;i&&(i.style.transition="",i.style.opacity=""),document.body.classList.remove("zdefi");for(const a of["home","game","memoire","carte","code","compte","parfait","pansophie"]){const c=D(a);c&&(a==="home"?c.style.display="none":c.classList.remove("show"))}if(C("taw").classList.add("show"),!r){const a=n>0?Math.max(0,n-bS):0;a>0?window.setTimeout(()=>at.evaporate(),a):at.evaporate()}JM(),xo=null,Ut.resumeFromInjection(t,n,o,r)}function Wse(){Sp=!1,Df(!1),Om(),VM(),Jl()}function Hse(){Jse(),oV(),qb(),Ut.arreterSpectateur(),WM(),Df(!1),_M(),Nse(),at.kill(),JM(),xo&&(VT(xo),xo=null),K.end(),bt.clore(!1),K.setPresenter(null),UM()}let E6=!1;function Yse(){E6||(E6=!0,XU(),window.addEventListener("resize",A6),window.addEventListener("scroll",A6,{passive:!0}),er(e=>e.key!=="Enter"||!xo||!zM()?!1:(e.preventDefault(),e.stopPropagation(),HM(),!0),{section:null,priority:100,allowWhileTyping:!0}))}const Nm=[aK,MK,sZ,bZ,see,Yne,Cne],YM=["home","taw",...Nm.map(e=>e.section)],JT={home:"Zéphyr",taw:"Zéphyr — Déclic",game:"Oracle — Déclic",memoire:"Réminiscence — Déclic",carte:"Méridien — Déclic",code:"Arcane — Déclic",compte:"Abaque — Déclic",parfait:"Clepsydre — Déclic",pansophie:"Pansophie — Déclic"};function Xse(){for(const e of YM){const t=D(e);t&&(e==="home"?t.style.display="none":t.classList.remove("show"))}}function Qm(){Kse();for(const e of Nm)e.stop();K.injecting?Ut.suspend():(Ut.stop(),at.kill())}function WT(e){Xse(),e==="home"?C("home").style.display="":C(e).classList.add("show"),document.title=JT[e]??"Déclic"}function Uh(){Hse(),Qm(),WT("home"),ese()}let D0=0;function Kse(){D0&&window.clearTimeout(D0),D0=0,Jo("main").classList.remove("cede")}function Zse(){if(D0)return;const e=Jo("main");if(K.injecting||document.body.classList.contains("zbascule"))return Uh();e.classList.remove("monte"),e.classList.add("cede");const t=Hb(e);if(!(t>1))return Uh();D0=window.setTimeout(()=>{Uh(),e.classList.add("monte")},t)}function eie(e){Qm();for(const t of YM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Ut.preparer({garderTenue:e})}function tie(e){Qm();for(const t of YM)t!=="home"&&D(t)?.classList.remove("show");C("taw").classList.add("show"),Ut.apercu(e)}function nie(){Ut.stop(),C("taw").classList.remove("show")}function oie(){C("home").style.display="none",document.title=JT.taw??"Déclic"}function rie(e){const t=Nm.find(n=>n.key===e);t&&(Qm(),WT(t.section),t.begin())}function sie(){tse({ouvrirVol:eie,ouvrirApercu:tie,fermerApercu:nie,fermerAccueil:oie}),vse(Nm,rie);for(const t of["tawBackBtn","tawPauseHome","tawResultHome","backBtn","mbackBtn","cbackBtn","kbackBtn","co_backBtn","pbackBtn","pa_backBtn"])D(t)?.addEventListener("click",Zse);const e=Jo("main");e.addEventListener("animationend",t=>{t.target===e&&e.classList.remove("monte")})}let _r=null,H2=null;function iie(e){if(!dG()||jO())return;const t=D("tawCanvas");if(!t)return;const n=t.getBoundingClientRect(),o=e.getBoundingClientRect();U.origine.x=n.left+t.clientLeft-o.left,U.origine.y=n.top+t.clientTop-o.top}function aie(e){let t=0,n=0,o=0,r=0;for(let s=0;s+3<e.length;s+=4)e[s+3]<128||(t+=e[s],n+=e[s+1],o+=e[s+2],r++);return r?`rgb(${Math.round(t/r)} ${Math.round(n/r)} ${Math.round(o/r)})`:null}function cie(e,t,n){const o=e-1;return!(t>0)||!(n>0)?Math.max(0,o):Math.max(0,Math.min(o,Math.round(t*n)-1))}const HT=30,lie=3;let S6=HT,P6="",T6=null;function uie(e,t){return!e||e.length!==t.length?!0:t.some((n,o)=>Math.abs(n-e[o])>=lie)}function fie(e){if(++S6<HT)return;const t=e.canvas;if(!t||t.width<1||t.height<1)return;const n=document.documentElement.clientHeight,o=[...hG(),n,t.width,t.height];if(!uie(T6,o)||zR())return;S6=0;let r=null;try{const s=Math.min(t.width,64),i=t.clientHeight>0?t.height/t.clientHeight:1,a=cie(t.height,n,i);r=aie(e.getImageData(Math.floor((t.width-s)/2),a,s,1).data)}catch{return}r&&(T6=o,r!==P6&&(P6=r,document.documentElement.style.setProperty("--lavis-bas",r)))}function Y2(){if(_r){iie(_r.ctx.canvas);const e=O6(),t=e?performance.now():0;xG(_r.ctx,_r.width,_r.height),e?.("lavis",performance.now()-t),GO(),fie(_r.ctx)}$I()}function die(){if(H2)return;const e=C("lavisFond");_r=Yb(e,(t,n)=>{U.largeur=t,U.hauteur=n,Y2()}),U.largeur=_r.width,U.hauteur=_r.height,uy(),document.addEventListener("visibilitychange",()=>{document.hidden||uy()}),H2=Fi({step:eG,draw:Y2}),H2.start(),Y2()}const hie=8,pie=90;function mie(e){if(!e.autonome)return 0;const t=e.portrait?Math.max(e.largeur,e.hauteur):Math.min(e.largeur,e.hauteur),n=Math.round(t-e.vue);return n>=hie&&n<=pie?n:0}function gie(){return{autonome:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,portrait:matchMedia("(orientation: portrait)").matches,largeur:screen.width,hauteur:screen.height,vue:innerHeight}}function D6(e=gie()){document.documentElement.classList.toggle("ampute",mie(e)>0)}let B6=!1;function yie(){B6||(B6=!0,D6(),window.addEventListener("resize",()=>D6()))}function bie(){eD(),Ut.install(),rK(),bK(),nZ(),mZ(),nee(),Ane(),Jne(),OC({onLaunch:zse}),Ut.features.relics=!0,Yse(),noe(),die(),yie(),sie(),Yoe(kp),Uh(),document.documentElement.classList.add("pret"),HP().catch(()=>{})}bie();Jb(()=>import("./essai-DhflJw_D.js"),[],import.meta.url).then(e=>e.installEssai());export{H3 as A,K3 as B,Ue as C,RG as D,KF as E,FG as F,fl as G,C1 as H,xie as I,ux as J,fc as K,Ai as L,Ha as M,Ry as N,fx as O,nP as P,vie as Q,Die as R,Kn as S,Sie as T,kie as U,co as V,Aie as a,Cie as b,HF as c,r1 as d,K as e,Pie as f,Fie as g,Tie as h,Eie as i,ie as j,VQ as k,Lie as l,Mie as m,XF as n,lC as o,wie as p,Nm as q,Bie as r,Rie as s,Ra as t,kp as u,D as v,l as w,$Q as x,$ie as y,HM as z};
